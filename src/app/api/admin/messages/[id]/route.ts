import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  deleteContactMessage,
  setContactMessageRead,
} from "@/lib/contact-messages";

export const runtime = "nodejs";

function parseId(raw: string): number | null {
  if (!/^\d+$/.test(raw)) return null;
  const num = Number(raw);
  return Number.isSafeInteger(num) && num > 0 ? num : null;
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id: rawId } = await context.params;
  const id = parseId(rawId);
  if (!id) {
    return NextResponse.json(
      { error: "ID pesan tidak valid." },
      { status: 400 }
    );
  }

  let body: { is_read?: unknown } = {};
  try {
    body = (await request.json()) as { is_read?: unknown };
  } catch {
    return NextResponse.json(
      { error: "Payload tidak valid." },
      { status: 400 }
    );
  }

  if (typeof body.is_read !== "boolean") {
    return NextResponse.json(
      { error: "Field is_read harus berupa boolean." },
      { status: 400 }
    );
  }

  try {
    const updated = await setContactMessageRead(id, body.is_read);
    return NextResponse.json({ ok: true, message: updated });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Gagal memperbarui status pesan.",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id: rawId } = await context.params;
  const id = parseId(rawId);
  if (!id) {
    return NextResponse.json(
      { error: "ID pesan tidak valid." },
      { status: 400 }
    );
  }

  try {
    await deleteContactMessage(id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : "Gagal menghapus pesan.",
      },
      { status: 500 }
    );
  }
}
