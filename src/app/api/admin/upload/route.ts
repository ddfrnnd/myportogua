import crypto from "crypto";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getSupabaseAdminClient, PORTFOLIO_MEDIA_BUCKET } from "@/lib/supabase";

export const runtime = "nodejs";

type AllowedImageMime =
  | "image/png"
  | "image/jpeg"
  | "image/webp"
  | "image/gif"
  | "image/avif";

type AllowedUploadMime = AllowedImageMime | "application/pdf";

const ALLOWED_IMAGE_MIMES = new Set<string>([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
  "image/avif",
]);

const ALL_BUCKET_MIME_TYPES: AllowedUploadMime[] = [
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
  "image/avif",
  "application/pdf",
];

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB
const MAX_PDF_BYTES = 10 * 1024 * 1024; // 10 MB

function detectPdfMime(buf: Buffer): "application/pdf" | null {
  if (buf.length < 5) return null;
  // Per PDF spec, %PDF- header must appear within the first 1024 bytes
  const head = buf.subarray(0, Math.min(buf.length, 1024)).toString("latin1");
  return head.includes("%PDF-") ? "application/pdf" : null;
}

function detectImageMime(buf: Buffer): AllowedImageMime | null {
  if (buf.length < 12) return null;

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    return "image/png";
  }

  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return "image/jpeg";
  }

  // GIF87a / GIF89a
  const gifHeader = buf.subarray(0, 6).toString("ascii");
  if (gifHeader === "GIF87a" || gifHeader === "GIF89a") {
    return "image/gif";
  }

  // WEBP: RIFF....WEBP
  if (
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return "image/webp";
  }

  // AVIF: ISO Base Media File Format with 'ftyp' box containing 'avif' or 'avis'
  if (buf.subarray(4, 8).toString("ascii") === "ftyp") {
    const brandWindow = buf
      .subarray(8, Math.min(buf.length, 32))
      .toString("ascii");
    if (brandWindow.includes("avif") || brandWindow.includes("avis")) {
      return "image/avif";
    }
  }

  return null;
}

function extensionForMime(mime: AllowedUploadMime): string {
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
    case "application/pdf":
      return "pdf";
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
  const isResumeUpload = rawFolder === "resume";

  if (!(file instanceof File)) {
    return NextResponse.json(
      {
        error: isResumeUpload
          ? "File PDF tidak ditemukan."
          : "File gambar tidak ditemukan.",
      },
      { status: 400 }
    );
  }

  if (isResumeUpload) {
    if (file.type && file.type !== "application/pdf") {
      return NextResponse.json(
        { error: "Format dokumen tidak didukung. Gunakan file PDF (.pdf)." },
        { status: 400 }
      );
    }
    if (file.size === 0 || file.size > MAX_PDF_BYTES) {
      return NextResponse.json(
        { error: "Ukuran file PDF harus lebih dari 0 B dan maksimal 10 MB." },
        { status: 400 }
      );
    }
  } else {
    if (file.type && !ALLOWED_IMAGE_MIMES.has(file.type)) {
      return NextResponse.json(
        {
          error:
            "Format gambar tidak didukung. Gunakan PNG, JPG, WEBP, GIF, atau AVIF.",
        },
        { status: 400 }
      );
    }
    if (file.size === 0 || file.size > MAX_IMAGE_BYTES) {
      return NextResponse.json(
        { error: "Ukuran file harus lebih dari 0 B dan maksimal 5 MB." },
        { status: 400 }
      );
    }
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  const detectedMime: AllowedUploadMime | null = isResumeUpload
    ? detectPdfMime(buffer)
    : detectImageMime(buffer);

  if (!detectedMime) {
    return NextResponse.json(
      {
        error: isResumeUpload
          ? "Isi file tidak valid sebagai dokumen PDF (%PDF-)."
          : "Isi file tidak cocok dengan format gambar valid (PNG, JPG, WEBP, GIF, atau AVIF).",
      },
      { status: 400 }
    );
  }

  const folder =
    typeof rawFolder === "string" &&
    ["projects", "portrait", "resume", "uploads"].includes(rawFolder)
      ? rawFolder
      : "uploads";

  const baseName =
    file.name
      .replace(/\.[^/.]+$/, "")
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40) || (isResumeUpload ? "resume" : "image");

  const ext = extensionForMime(detectedMime);
  const suffix = crypto.randomBytes(4).toString("hex");
  const storagePath = `${folder}/${Date.now()}-${baseName}-${suffix}.${ext}`;

  const uploadOptions = {
    contentType: detectedMime,
    cacheControl: "31536000",
    upsert: false,
  };

  let { error } = await client.storage
    .from(PORTFOLIO_MEDIA_BUCKET)
    .upload(storagePath, buffer, uploadOptions);

  // Auto-sync existing bucket MIME types & 10 MB limit when uploading a PDF for the first time
  if (
    error &&
    isResumeUpload &&
    /mime|type|size|exceeded|limit|unsupported|not allowed|invalid/i.test(
      error.message
    )
  ) {
    const { error: bucketErr } = await client.storage.updateBucket(
      PORTFOLIO_MEDIA_BUCKET,
      {
        public: true,
        fileSizeLimit: MAX_PDF_BYTES,
        allowedMimeTypes: ALL_BUCKET_MIME_TYPES,
      }
    );
    if (!bucketErr) {
      const retry = await client.storage
        .from(PORTFOLIO_MEDIA_BUCKET)
        .upload(storagePath, buffer, uploadOptions);
      error = retry.error;
    }
  }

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
