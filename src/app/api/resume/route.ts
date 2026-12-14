import fs from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { getPortfolioContent } from "@/lib/supabase";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_SERVE_BYTES = 15 * 1024 * 1024; // 15 MB safety cap

function isPrivateHostname(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (
    host === "localhost" ||
    host === "0.0.0.0" ||
    host === "::1" ||
    host.endsWith(".local") ||
    host.endsWith(".internal")
  ) {
    return true;
  }
  if (/^127\./.test(host) || /^10\./.test(host) || /^192\.168\./.test(host)) {
    return true;
  }
  if (/^169\.254\./.test(host)) return true;
  const match172 = host.match(/^172\.(\d+)\./);
  if (match172) {
    const second = Number(match172[1]);
    if (second >= 16 && second <= 31) return true;
  }
  return false;
}

function extractGoogleDriveFileId(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl);
    if (!/(^|\.)drive\.google\.com$/i.test(parsed.hostname)) return null;
    const pathMatch = parsed.pathname.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (pathMatch) return pathMatch[1];
    const idParam = parsed.searchParams.get("id");
    if (idParam && /^[a-zA-Z0-9_-]+$/.test(idParam)) return idParam;
  } catch {
    return null;
  }
  return null;
}

function hasPdfSignature(buf: Buffer): boolean {
  if (buf.length < 5) return false;
  return buf
    .subarray(0, Math.min(buf.length, 1024))
    .toString("latin1")
    .includes("%PDF-");
}

function buildPdfHeaders(filename: string, download: boolean): Headers {
  const headers = new Headers();
  headers.set("Content-Type", "application/pdf");
  headers.set(
    "Content-Disposition",
    `${download ? "attachment" : "inline"}; filename="${filename}"`
  );
  headers.set("Cache-Control", "public, max-age=60, stale-while-revalidate=300");
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("X-Frame-Options", "SAMEORIGIN");
  headers.set("Content-Security-Policy", "frame-ancestors 'self'");
  return headers;
}

export async function GET(request: Request) {
  const content = await getPortfolioContent();
  const resumeUrl = content.profile.resumeUrl?.trim() || "";

  if (!resumeUrl) {
    return NextResponse.json(
      { error: "Dokumen Resume PDF belum diunggah di Backoffice." },
      { status: 404 }
    );
  }

  const reqUrl = new URL(request.url);
  const download = reqUrl.searchParams.get("download") === "1";
  const safeName =
    (content.profile.name || "Resume")
      .replace(/[^a-zA-Z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "Resume";
  const filename = `${safeName}-Resume.pdf`;

  // 1. Local PDF inside /public
  if (resumeUrl.startsWith("/")) {
    if (resumeUrl.includes("\0") || resumeUrl.includes("..")) {
      return NextResponse.json({ error: "Path PDF tidak valid." }, { status: 400 });
    }
    const publicRoot = path.resolve(process.cwd(), "public");
    const targetPath = path.resolve(publicRoot, resumeUrl.slice(1));
    if (!targetPath.startsWith(`${publicRoot}${path.sep}`)) {
      return NextResponse.json({ error: "Path PDF tidak diizinkan." }, { status: 403 });
    }

    try {
      const buf = await fs.readFile(targetPath);
      if (buf.length === 0 || buf.length > MAX_SERVE_BYTES || !hasPdfSignature(buf)) {
        return NextResponse.json(
          { error: "File lokal bukan dokumen PDF yang valid." },
          { status: 415 }
        );
      }
      return new NextResponse(new Uint8Array(buf), {
        status: 200,
        headers: buildPdfHeaders(filename, download),
      });
    } catch {
      return NextResponse.json(
        { error: "File Resume PDF lokal tidak ditemukan." },
        { status: 404 }
      );
    }
  }

  // 2. Google Drive link fallback redirect
  const driveId = extractGoogleDriveFileId(resumeUrl);
  if (driveId) {
    const target = download
      ? `https://drive.google.com/uc?export=download&id=${driveId}`
      : `https://drive.google.com/file/d/${driveId}/preview`;
    return NextResponse.redirect(target, 302);
  }

  // 3. Remote HTTPS PDF (Supabase Storage or direct HTTPS PDF URL)
  let parsed: URL;
  try {
    parsed = new URL(resumeUrl);
  } catch {
    return NextResponse.json({ error: "URL Resume PDF tidak valid." }, { status: 400 });
  }

  if (parsed.protocol !== "https:" || isPrivateHostname(parsed.hostname)) {
    return NextResponse.json(
      { error: "URL Resume PDF harus menggunakan HTTPS publik." },
      { status: 400 }
    );
  }

  try {
    const upstream = await fetch(parsed.toString(), {
      cache: "no-store",
      redirect: "follow",
    });

    if (!upstream.ok) {
      return NextResponse.json(
        { error: "Gagal mengambil dokumen Resume PDF dari storage." },
        { status: 502 }
      );
    }

    const contentLength = Number(upstream.headers.get("content-length") || "0");
    if (contentLength > MAX_SERVE_BYTES) {
      return NextResponse.json(
        { error: "Ukuran dokumen Resume PDF melebihi batas 15 MB." },
        { status: 413 }
      );
    }

    const arrayBuffer = await upstream.arrayBuffer();
    const buf = Buffer.from(arrayBuffer);
    const upstreamType = upstream.headers.get("content-type")?.toLowerCase() || "";

    if (
      buf.length === 0 ||
      buf.length > MAX_SERVE_BYTES ||
      (!upstreamType.includes("pdf") && !hasPdfSignature(buf))
    ) {
      return NextResponse.json(
        { error: "Dokumen pada URL tersebut bukan file PDF yang valid." },
        { status: 415 }
      );
    }

    return new NextResponse(new Uint8Array(buf), {
      status: 200,
      headers: buildPdfHeaders(filename, download),
    });
  } catch {
    return NextResponse.json(
      { error: "Terjadi kesalahan saat memuat dokumen Resume PDF." },
      { status: 502 }
    );
  }
}
