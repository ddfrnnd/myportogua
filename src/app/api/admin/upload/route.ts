import crypto from "crypto";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getSupabaseAdminClient, PORTFOLIO_MEDIA_BUCKET } from "@/lib/supabase";

export const runtime = "nodejs";

const ALLOWED_MIME_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
  "image/avif",
]);

const MAX_BYTES = 5 * 1024 * 1024; // 5 MB

function extensionForMime(mime: string): string {
  switch (mime) {
    case "image/png":
      return "png";
    case "image/jpeg":
      return "jpg";
    case "image/webp":
      return "webp";
    case "image/gif":
      return "gif";
    case "image/avif":
      return "avif";
    default:
      return "png";
  }
}

export async function POST(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const client = getSupabaseAdminClient();
  if (!client) {
    return NextResponse.json(
      {
        error:
          "Supabase Storage belum dikonfigurasi. Isi NEXT_PUBLIC_SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY terlebih dahulu.",
      },
      { status: 503 }
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { error: "Form data tidak valid." },
      { status: 400 }
    );
  }

  const file = formData.get("file");
  const rawFolder = formData.get("folder");

  if (!(file instanceof File)) {
    return NextResponse.json(
      { error: "File gambar tidak ditemukan." },
      { status: 400 }
    );
  }

  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    return NextResponse.json(
      {
        error:
          "Format gambar tidak didukung. Gunakan PNG, JPG, WEBP, GIF, atau AVIF.",
      },
      { status: 400 }
    );
  }

  if (file.size > MAX_BYTES) {
    return NextResponse.json(
      { error: "Ukuran file melebihi batas maksimal 5 MB." },
      { status: 400 }
    );
  }

  const folder =
    typeof rawFolder === "string" &&
    ["projects", "portrait", "uploads"].includes(rawFolder)
      ? rawFolder
      : "uploads";

  const baseName = file.name
    .replace(/\.[^/.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40) || "image";

  const ext = extensionForMime(file.type);
  const suffix = crypto.randomBytes(4).toString("hex");
  const storagePath = `${folder}/${Date.now()}-${baseName}-${suffix}.${ext}`;

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const { error } = await client.storage
    .from(PORTFOLIO_MEDIA_BUCKET)
    .upload(storagePath, buffer, {
      contentType: file.type,
      cacheControl: "31536000",
      upsert: false,
    });

  if (error) {
    const hint = error.message.toLowerCase().includes("bucket")
      ? " (Pastikan SQL di supabase/schema.sql sudah dijalankan di Supabase SQL Editor.)"
      : "";
    return NextResponse.json(
      { error: `${error.message}${hint}` },
      { status: 500 }
    );
  }

  const { data: publicData } = client.storage
    .from(PORTFOLIO_MEDIA_BUCKET)
    .getPublicUrl(storagePath);

  return NextResponse.json({
    ok: true,
    url: publicData.publicUrl,
    path: storagePath,
  });
}
