import { NextResponse } from "next/server";
import {
  attachAdminSessionCookie,
  isAdminAuthenticated,
  isAdminPasswordConfigured,
  verifyAdminPassword,
} from "@/lib/admin-auth";
import {
  isSupabaseAdminConfigured,
  isSupabasePublicConfigured,
} from "@/lib/supabase";

export const runtime = "nodejs";

const LOGIN_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const LOGIN_MAX_FAILURES = 5;
const failedLoginBuckets = new Map<string, number[]>();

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

function getRecentFailures(ip: string, now: number): number[] {
  if (failedLoginBuckets.size > 500) {
    for (const [key, timestamps] of failedLoginBuckets.entries()) {
      const fresh = timestamps.filter((ts) => now - ts < LOGIN_WINDOW_MS);
      if (fresh.length === 0) failedLoginBuckets.delete(key);
      else failedLoginBuckets.set(key, fresh);
    }
  }
  const recent = (failedLoginBuckets.get(ip) ?? []).filter(
    (ts) => now - ts < LOGIN_WINDOW_MS
  );
  if (recent.length === 0) failedLoginBuckets.delete(ip);
  else failedLoginBuckets.set(ip, recent);
  return recent;
}

function recordLoginFailure(ip: string, now: number): void {
  const recent = getRecentFailures(ip, now);
  recent.push(now);
  failedLoginBuckets.set(ip, recent);
}

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  // Only expose internal configuration status to already-authenticated admins
  if (!authenticated) {
    return NextResponse.json(
      { authenticated: false },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  return NextResponse.json(
    {
      authenticated: true,
      passwordConfigured: isAdminPasswordConfigured(),
      supabasePublicConfigured: isSupabasePublicConfigured(),
      supabaseAdminConfigured: isSupabaseAdminConfigured(),
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(request: Request) {
  if (!isAdminPasswordConfigured()) {
    return NextResponse.json(
      {
        error:
          "ADMIN_PASSWORD belum diatur di .env.local atau Environment Variables Vercel.",
      },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  const now = Date.now();
  const ip = getClientIp(request);
  const recentFailures = getRecentFailures(ip, now);

  if (recentFailures.length >= LOGIN_MAX_FAILURES) {
    const oldest = recentFailures[0] ?? now;
    const retryAfterSec = Math.max(
      1,
      Math.ceil((LOGIN_WINDOW_MS - (now - oldest)) / 1000)
    );
    return NextResponse.json(
      {
        error:
          "Terlalu banyak percobaan login gagal. Coba lagi dalam beberapa menit.",
      },
      {
        status: 429,
        headers: {
          "Cache-Control": "no-store",
          "Retry-After": String(retryAfterSec),
        },
      }
    );
  }

  let body: { password?: unknown } = {};
  try {
    body = (await request.json()) as { password?: unknown };
  } catch {
    return NextResponse.json(
      { error: "Request body tidak valid." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  const password = typeof body.password === "string" ? body.password : "";
  if (!verifyAdminPassword(password)) {
    recordLoginFailure(ip, now);
    // Slight constant delay to deter automated guessing
    await new Promise((resolve) => setTimeout(resolve, 250));
    return NextResponse.json(
      { error: "Password salah. Cek kembali ADMIN_PASSWORD Anda." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  failedLoginBuckets.delete(ip);
  const res = NextResponse.json(
    { ok: true },
    { headers: { "Cache-Control": "no-store" } }
  );
  attachAdminSessionCookie(res);
  return res;
}
