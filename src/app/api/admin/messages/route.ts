import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  listContactMessages,
  markAllContactMessagesRead,
} from "@/lib/contact-messages";
import { getConfiguredEmailProvider } from "@/lib/mailer";

export const runtime = "nodejs";

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const result = await listContactMessages();
  return NextResponse.json({
    ...result,
    emailProvider: getConfiguredEmailProvider(),
  });
}

export async function POST(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { action?: unknown } = {};
  try {
    body = (await request.json()) as { action?: unknown };
  } catch {
    return NextResponse.json(
      { error: "Request body tidak valid." },
      { status: 400 }
    );
  }

  if (body.action !== "mark_all_read") {
    return NextResponse.json(
      { error: "Aksi tidak dikenali." },
      { status: 400 }
    );
  }

  try {
    await markAllContactMessagesRead();
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Gagal menandai semua pesan sebagai sudah dibaca.",
      },
      { status: 500 }
    );
  }
}
