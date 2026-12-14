"use client";

import React, { useState } from "react";
import { ExternalLink, Loader2 } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { SpotifyAppIcon } from "@/components/os/MacIcons";
import { ThemeMode } from "@/types/os";

interface MusicAppProps {
  theme: ThemeMode;
}

type SpotifyEntityType =
  | "playlist"
  | "track"
  | "album"
  | "artist"
  | "episode"
  | "show";

interface ParsedSpotifyResource {
  type: SpotifyEntityType;
  id: string;
  openUrl: string;
}

const VALID_TYPES = new Set<SpotifyEntityType>([
  "playlist",
  "track",
  "album",
  "artist",
  "episode",
  "show",
]);

function parseSpotifyInput(raw: string | undefined): ParsedSpotifyResource | null {
  const input = (raw ?? "").trim();
  if (!input) return null;

  // Support Spotify URI format: spotify:playlist:...
  const uriMatch = input.match(
    /^spotify:(playlist|track|album|artist|episode|show):([a-zA-Z0-9]{10,40})$/i
  );
  if (uriMatch) {
    const type = uriMatch[1].toLowerCase() as SpotifyEntityType;
    const id = uriMatch[2];
    return {
      type,
      id,
      openUrl: `https://open.spotify.com/${type}/${id}`,
    };
  }

  try {
    const normalized = /^https?:\/\//i.test(input) ? input : `https://${input}`;
    const url = new URL(normalized);
    if (!/(^|\.)open\.spotify\.com$/i.test(url.hostname)) {
      return null;
    }

    // Strip optional locale segment (/intl-id/...) or /embed prefix
    const segments = url.pathname.split("/").filter(Boolean);
    const cleaned = segments.filter(
      (seg) => seg.toLowerCase() !== "embed" && !/^intl-[a-z-]+$/i.test(seg)
    );

    if (cleaned.length < 2) return null;
    const type = cleaned[0].toLowerCase() as SpotifyEntityType;
    const id = cleaned[1];

    if (!VALID_TYPES.has(type) || !/^[a-zA-Z0-9]{10,40}$/.test(id)) {
      return null;
    }

    return {
      type,
      id,
      openUrl: `https://open.spotify.com/${type}/${id}`,
    };
  } catch {
    return null;
  }
}

export default function MusicApp({ theme }: MusicAppProps) {
  const { profile } = usePortfolio();
  const isDark = theme === "dark";
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);

  const parsed = parseSpotifyInput(profile.spotifyUrl);

  if (!parsed) {
    return (
      <div className="flex-1 min-h-0 px-2.5 pb-2.5 flex flex-col">
        <div
          className={`flex-1 min-h-0 rounded-[10px] border flex flex-col items-center justify-center text-center p-6 gap-3 ${
            isDark
              ? "bg-[#121212] border-white/[0.08]"
              : "bg-[#F5F5F7] border-black/[0.07]"
          }`}
        >
          <div className="w-12 h-12 drop-shadow-sm">
            <SpotifyAppIcon />
          </div>
          <div className="space-y-1 max-w-xs">
            <p className="text-[14px] font-semibold tracking-[-0.015em]">
              Belum ada playlist Spotify
            </p>
            <p
              className={`text-[12px] leading-relaxed ${
                isDark ? "text-slate-400" : "text-[#636366]"
              }`}
            >
              Atur link playlist, album, atau lagu Spotify Anda melalui
              Backoffice{" "}
              <span className="font-mono font-semibold">/admin</span> di bagian
              Profil &amp; Bio.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const embedSrc = `https://open.spotify.com/embed/${parsed.type}/${parsed.id}?utm_source=generator${
    isDark ? "&theme=0" : ""
  }`;

  const isIframeLoading = loadedSrc !== embedSrc;

  return (
    <div className="flex-1 min-h-0 px-2.5 pb-2.5 flex flex-col">
      <div
        className={`flex-1 min-h-0 rounded-[10px] border flex flex-col overflow-hidden ${
          isDark
            ? "bg-[#121212] border-white/[0.08]"
            : "bg-[#F5F5F7] border-black/[0.07]"
        }`}
      >
        {/* Compact Spotify Header Bar */}
        <div
          className={`px-3 py-2 border-b flex items-center justify-between gap-2 flex-shrink-0 ${
            isDark
              ? "bg-[#18181B] border-white/[0.07]"
              : "bg-white/85 border-black/[0.06]"
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2 h-2 rounded-full bg-[#1ED760] flex-shrink-0 shadow-[0_0_8px_rgba(30,215,96,0.65)]" />
            <span
              className={`text-[11.5px] font-medium truncate ${
                isDark ? "text-slate-300" : "text-slate-600"
              }`}
            >
              {profile.name}&apos;s Spotify
            </span>
          </div>

          <a
            href={parsed.openUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`os-focus inline-flex items-center gap-1 px-2.5 min-h-[30px] py-1 rounded-full text-[11px] font-semibold flex-shrink-0 transition-[background-color,transform] duration-150 active:scale-[0.96] ${
              isDark
                ? "bg-[#1DB954]/16 text-[#1ED760] hover:bg-[#1DB954]/26"
                : "bg-[#1DB954]/14 text-[#128A3C] hover:bg-[#1DB954]/24"
            }`}
          >
            <span>Open Spotify</span>
            <ExternalLink size={10.5} aria-hidden="true" />
          </a>
        </div>

        {/* Official Spotify Embed Player */}
        <div className="relative flex-1 min-h-[352px] w-full">
          {isIframeLoading && (
            <div
              className={`absolute inset-0 flex flex-col items-center justify-center gap-2 text-[12px] ${
                isDark
                  ? "bg-[#121212] text-slate-400"
                  : "bg-[#F5F5F7] text-slate-500"
              }`}
            >
              <Loader2 size={18} className="animate-spin text-[#1ED760]" />
              <span>Loading Spotify player…</span>
            </div>
          )}
          <iframe
            key={embedSrc}
            title={`${profile.name} — Spotify`}
            src={embedSrc}
            width="100%"
            height="100%"
            allowFullScreen
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            onLoad={() => setLoadedSrc(embedSrc)}
            className={`w-full h-full border-0 transition-opacity duration-300 ${
              isIframeLoading ? "opacity-0" : "opacity-100"
            }`}
          />
        </div>
      </div>
    </div>
  );
}
