import { NextResponse } from "next/server";
import { getPortfolioContent } from "@/lib/supabase";
import { extractSpotifyUserFromProfile } from "@/lib/spotify";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export interface SpotifyProfileApiResponse {
  userId: string;
  displayName: string;
  avatarUrl: string | null;
  description: string | null;
  profileUrl: string;
  source: "spotify-og" | "fallback";
}

function decodeHtmlEntities(raw: string): string {
  return raw
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, num) => String.fromCharCode(Number(num)))
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) =>
      String.fromCharCode(parseInt(hex, 16))
    );
}

function extractMetaContent(html: string, attrName: string): string | null {
  const escaped = attrName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const patterns = [
    new RegExp(
      `<meta[^>]+(?:property|name)=["']${escaped}["'][^>]+content=["']([^"']*)["'][^>]*>`,
      "i"
    ),
    new RegExp(
      `<meta[^>]+content=["']([^"']*)["'][^>]+(?:property|name)=["']${escaped}["'][^>]*>`,
      "i"
    ),
  ];

  for (const re of patterns) {
    const match = html.match(re);
    if (match?.[1]) {
      const value = decodeHtmlEntities(match[1].trim());
      if (value) return value;
    }
  }
  return null;
}

export async function GET() {
  const content = await getPortfolioContent();
  const parsedUser = extractSpotifyUserFromProfile(content.profile);

  if (!parsedUser) {
    return NextResponse.json(
      { error: "Link profil Spotify belum diatur di Backoffice." },
      { status: 404 }
    );
  }

  const fallbackPayload: SpotifyProfileApiResponse = {
    userId: parsedUser.id,
    displayName: content.profile.name || parsedUser.id,
    avatarUrl: null,
    description: "Spotify Profile",
    profileUrl: parsedUser.openUrl,
    source: "fallback",
  };

  try {
    const res = await fetch(parsedUser.openUrl, {
      headers: {
        // Crawler UA lets Spotify return SSR Open Graph metadata (name, avatar, description) without API keys
        "User-Agent":
          "facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)",
        Accept: "text/html,application/xhtml+xml",
        "Accept-Language": "en-US,en;q=0.9",
      },
      cache: "no-store",
    });

    if (!res.ok) {
      return NextResponse.json(fallbackPayload, {
        headers: { "Cache-Control": "public, s-maxage=120, stale-while-revalidate=600" },
      });
    }

    const html = await res.text();
    const ogTitle =
      extractMetaContent(html, "og:title") ??
      extractMetaContent(html, "twitter:title");
    const ogImage =
      extractMetaContent(html, "og:image") ??
      extractMetaContent(html, "twitter:image");
    const ogDesc =
      extractMetaContent(html, "og:description") ??
      extractMetaContent(html, "twitter:description") ??
      extractMetaContent(html, "description");

    const isGenericShell =
      !ogTitle || /^spotify(\s*[–-]\s*web player)?$/i.test(ogTitle);

    const safeAvatar =
      ogImage && /^https:\/\//i.test(ogImage) ? ogImage : null;

    const payload: SpotifyProfileApiResponse = {
      userId: parsedUser.id,
      displayName: isGenericShell ? fallbackPayload.displayName : ogTitle,
      avatarUrl: safeAvatar,
      description:
        ogDesc && !/^listen on spotify/i.test(ogDesc)
          ? ogDesc
          : `User · ${isGenericShell ? parsedUser.id : ogTitle}`,
      profileUrl: parsedUser.openUrl,
      source: isGenericShell && !safeAvatar ? "fallback" : "spotify-og",
    };

    return NextResponse.json(payload, {
      headers: {
        "Cache-Control": "public, s-maxage=600, stale-while-revalidate=3600",
      },
    });
  } catch {
    return NextResponse.json(fallbackPayload, {
      headers: { "Cache-Control": "public, s-maxage=120, stale-while-revalidate=600" },
    });
  }
}
