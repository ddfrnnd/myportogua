import { NextResponse } from "next/server";
import {
  createContactMessage,
  updateContactMessageEmailStatus,
} from "@/lib/contact-messages";
import { sendContactNotification } from "@/lib/mailer";
import {
  getPortfolioContent,
  isSupabaseAdminConfigured,
} from "@/lib/supabase";

export const runtime = "nodejs";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, number[]>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (rateBuckets.size > 500) {
    for (const [key, timestamps] of rateBuckets.entries()) {
      const fresh = timestamps.filter((ts) => now - ts < RATE_WINDOW_MS);
      if (fresh.length === 0) rateBuckets.delete(key);
      else rateBuckets.set(key, fresh);
    }
  }

  const prev = rateBuckets.get(ip) ?? [];
  const recent = prev.filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateBuckets.set(ip, recent);
  return false;
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: "Format payload pesan tidak valid." },
      { status: 400 }
    );
  }

  // Honeypot field — bots often fill hidden inputs; pretend success quietly.
  const honeypot = typeof body.website === "string" ? body.website.trim() : "";
  if (honeypot.length > 0) {
    return NextResponse.json({
      ok: true,
      id: 0,
      emailStatus: "skipped",
    });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email =
    typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const scope =
    typeof body.scope === "string" && body.scope.trim()
      ? body.scope.trim().slice(0, 80)
      : "General Inquiry";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json(
      { error: "Nama harus diisi antara 2 sampai 120 karakter." },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    return NextResponse.json(
      { error: "Masukkan alamat email yang valid." },
      { status: 400 }
    );
  }

  if (message.length < 5 || message.length > 4000) {
    return NextResponse.json(
      { error: "Pesan harus diisi antara 5 sampai 4000 karakter." },
      { status: 400 }
    );
  }

  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        error:
          "Terlalu banyak pesan dalam waktu singkat. Coba lagi beberapa menit lagi.",
      },
      { status: 429 }
    );
  }

  if (!isSupabaseAdminConfigured()) {
    return NextResponse.json(
      {
        error:
          "Layanan pesan belum terhubung ke database. Silakan hubungi langsung melalui LinkedIn.",
      },
      { status: 503 }
    );
  }

  try {
    const saved = await createContactMessage({ name, email, scope, message });

    let toEmail = process.env.CONTACT_TO_EMAIL?.trim() || "";
    if (!toEmail) {
      try {
        const content = await getPortfolioContent();
        toEmail = content.profile.email?.trim() || "";
      } catch {
        toEmail = "";
      }
    }

    const emailResult = await sendContactNotification({
      name,
      email,
      scope,
      message,
      toEmail,
      messageId: saved.id,
    });

    if (emailResult.status !== "skipped" || emailResult.error) {
      await updateContactMessageEmailStatus(
        saved.id,
        emailResult.status,
        emailResult.error ?? null
      );
    }

    return NextResponse.json(
      {
        ok: true,
        id: saved.id,
        emailStatus: emailResult.status,
      },
      { status: 201 }
    );
  } catch (err) {
    const errMsg =
      err instanceof Error ? err.message : "Gagal menyimpan pesan Anda.";
    return NextResponse.json({ error: errMsg }, { status: 500 });
  }
}
