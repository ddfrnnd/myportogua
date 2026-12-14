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

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  return NextResponse.json({
    authenticated,
    passwordConfigured: isAdminPasswordConfigured(),
    supabasePublicConfigured: isSupabasePublicConfigured(),
    supabaseAdminConfigured: isSupabaseAdminConfigured(),
  });
}

export async function POST(request: Request) {
  if (!isAdminPasswordConfigured()) {
    return NextResponse.json(
      {
        error:
          "ADMIN_PASSWORD belum diatur di .env.local atau Environment Variables Vercel.",
      },
      { status: 503 }
    );
  }

  let body: { password?: unknown } = {};
  try {
    body = (await request.json()) as { password?: unknown };
  } catch {
    return NextResponse.json(
      { error: "Request body tidak valid." },
      { status: 400 }
    );
  }

  const password = typeof body.password === "string" ? body.password : "";
  if (!verifyAdminPassword(password)) {
    return NextResponse.json(
      { error: "Password salah. Cek kembali ADMIN_PASSWORD Anda." },
      { status: 401 }
    );
  }

  const res = NextResponse.json({ ok: true });
  attachAdminSessionCookie(res);
  return res;
}
