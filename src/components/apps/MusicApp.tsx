"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Check, Copy, ExternalLink, Loader2, UserRound } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { SpotifyAppIcon } from "@/components/os/MacIcons";
import {
  extractSpotifyUserFromProfile,
  parseSpotifyInput,
} from "@/lib/spotify";
import type { SpotifyProfileApiResponse } from "@/app/api/spotify/route";
import { ThemeMode } from "@/types/os";

interface MusicAppProps {
  theme: ThemeMode;
}

export default function MusicApp({ theme }: MusicAppProps) {
  const { profile } = usePortfolio();
  const isDark = theme === "dark";
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const [spotifyProfile, setSpotifyProfile] =
    useState<SpotifyProfileApiResponse | null>(null);
  const [loadedProfileId, setLoadedProfileId] = useState<string | null>(null);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [copiedProfile, setCopiedProfile] = useState(false);

  const mainResource = useMemo(
    () => parseSpotifyInput(profile.spotifyUrl),
    [profile.spotifyUrl]
  );
  const profileResource = useMemo(
    () =>
      extractSpotifyUserFromProfile({
        spotifyProfileUrl: profile.spotifyProfileUrl,
        spotifyUrl: profile.spotifyUrl,
      }),
    [profile.spotifyProfileUrl, profile.spotifyUrl]
  );

  const embedResource = mainResource?.kind === "embed" ? mainResource : null;
  const profileUserId = profileResource?.id ?? null;

  useEffect(() => {
    if (!profileUserId) return;

    let cancelled = false;
    fetch("/api/spotify")
      .then(async (res) => {
        if (!res.ok) return null;
        return (await res.json()) as SpotifyProfileApiResponse;
      })
      .then((json) => {
        if (cancelled) return;
        setSpotifyProfile(json);
        setAvatarFailed(false);
        setLoadedProfileId(profileUserId);
      })
      .catch(() => {
        if (cancelled) return;
        setSpotifyProfile(null);
        setLoadedProfileId(profileUserId);
      });

    return () => {
      cancelled = true;
    };
  }, [profileUserId]);

  const isProfileLoading = Boolean(
    profileUserId && loadedProfileId !== profileUserId
  );

  const activeProfileData =
    profileUserId && spotifyProfile?.userId === profileUserId
      ? spotifyProfile
      : null;

  const displayName = activeProfileData?.displayName || profile.name;
  const avatarUrl =
    !avatarFailed && activeProfileData?.avatarUrl
      ? activeProfileData.avatarUrl
      : null;
  const profileDescription =
    activeProfileData?.description || `Spotify Profile · ${profile.name}`;

  const handleCopyProfileLink = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedProfile(true);
      setTimeout(() => setCopiedProfile(false), 2000);
    } catch {
      setCopiedProfile(false);
    }
  };

  // Case 1: Nothing configured yet
  if (!embedResource && !profileResource) {
    return (
      <div className="flex-1 min-h-0 px-2.5 pb-2.5 pt-2.5 lg:pt-0 flex flex-col">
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
              Belum ada link Spotify
            </p>
            <p
              className={`text-[12px] leading-relaxed ${
                isDark ? "text-slate-400" : "text-[#636366]"
              }`}
            >
              Atur link profil (<span className="font-mono">/user/...</span>),
              playlist, album, atau lagu Spotify Anda melalui Backoffice{" "}
              <span className="font-mono font-semibold">/admin</span> di bagian
              Profil &amp; CV → CV &amp; Integrasi.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Case 2: Spotify User Profile card only (no embed playlist/track configured)
  if (!embedResource && profileResource) {
    const showShortHandle =
      profileResource.id.length <= 24 && !/^31[a-z0-9]{20,}$/i.test(profileResource.id);

    return (
      <div className="flex-1 min-h-0 px-2.5 pb-2.5 pt-2.5 lg:pt-0 flex flex-col">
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
                {displayName}&apos;s Spotify
              </span>
            </div>

            <a
              href={profileResource.openUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`os-focus inline-flex items-center gap-1 px-3 min-h-[32px] py-1 rounded-full text-[11px] font-semibold flex-shrink-0 transition-[background-color,transform] duration-150 active:scale-[0.96] ${
                isDark
                  ? "bg-[#1DB954]/16 text-[#1ED760] hover:bg-[#1DB954]/26"
                  : "bg-[#1DB954]/14 text-[#128A3C] hover:bg-[#1DB954]/24"
              }`}
            >
              <span>Open Spotify</span>
              <ExternalLink size={10.5} aria-hidden="true" />
            </a>
          </div>

          {/* Spotify Profile Hero Card */}
          <div className="relative flex-1 min-h-[340px] overflow-y-auto os-scroll flex flex-col items-center justify-center p-6 text-center">
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 top-0 h-44 ${
                isDark
                  ? "bg-gradient-to-b from-[#1DB954]/26 via-[#1DB954]/8 to-transparent"
                  : "bg-gradient-to-b from-[#1DB954]/18 via-[#1DB954]/6 to-transparent"
              }`}
            />

            <div className="relative z-10 flex flex-col items-center max-w-[300px] w-full space-y-4">
              {/* Avatar */}
              <div
                className={`relative w-24 h-24 rounded-full overflow-hidden ring-2 flex items-center justify-center ${
                  isDark
                    ? "bg-[#1E1F24] ring-[#1ED760]/45 shadow-[0_16px_34px_-10px_rgba(2,6,23,0.72)]"
                    : "bg-white ring-[#1DB954]/35 shadow-[0_14px_30px_-10px_rgba(15,23,42,0.18)]"
                }`}
              >
                {isProfileLoading ? (
                  <Loader2
                    size={22}
                    aria-hidden="true"
                    className="animate-spin text-[#1ED760]"
                  />
                ) : avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt={displayName}
                    referrerPolicy="no-referrer"
                    onError={() => setAvatarFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-14 h-14">
                    <SpotifyAppIcon />
                  </div>
                )}
              </div>

              {/* Profile Meta */}
              <div className="space-y-1.5 min-w-0 w-full">
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold uppercase tracking-[0.06em] ${
                    isDark
                      ? "bg-[#1DB954]/16 text-[#1ED760]"
                      : "bg-[#1DB954]/14 text-[#128A3C]"
                  }`}
                >
                  <UserRound size={11} aria-hidden="true" />
                  <span>Spotify Profile</span>
                </span>

                <h2 className="text-[20px] font-bold tracking-[-0.02em] leading-tight truncate">
                  {displayName}
                </h2>

                <p
                  className={`text-[12px] leading-relaxed ${
                    isDark ? "text-slate-400" : "text-[#636366]"
                  }`}
                >
                  {showShortHandle
                    ? `@${profileResource.id} · ${profileDescription}`
                    : profileDescription}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-2 w-full pt-1">
                <a
                  href={profileResource.openUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="os-focus w-full inline-flex items-center justify-center gap-2 px-4 min-h-[38px] py-2 rounded-full bg-[#1ED760] hover:bg-[#1FDF64] active:bg-[#19C455] text-[#09120C] text-[13px] font-bold tracking-[-0.01em] shadow-[0_6px_20px_-6px_rgba(30,215,96,0.55)] transition-[background-color,transform] duration-150 active:scale-[0.98]"
                >
                  <span>Open Profile on Spotify</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => handleCopyProfileLink(profileResource.openUrl)}
                  className={`os-focus w-full inline-flex items-center justify-center gap-1.5 px-4 min-h-[36px] py-1.5 rounded-full text-[12.5px] font-medium border transition-[background-color,transform] duration-150 active:scale-[0.98] cursor-pointer ${
                    isDark
                      ? "bg-white/[0.06] hover:bg-white/[0.11] border-white/10 text-slate-200"
                      : "bg-white hover:bg-slate-100 border-black/[0.08] text-[#1D1D1F]"
                  }`}
                >
                  {copiedProfile ? (
                    <>
                      <Check
                        size={13.5}
                        aria-hidden="true"
                        className="text-[#1ED760]"
                      />
                      <span>Profile Link Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13.5} aria-hidden="true" />
                      <span>Copy Profile Link</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Case 3 & 4: Official Spotify Embed Player (with optional Profile Strip on top if profileResource exists!)
  const embedSrc = `https://open.spotify.com/embed/${embedResource!.type}/${embedResource!.id}?utm_source=generator${
    isDark ? "&theme=0" : ""
  }`;
  const isIframeLoading = loadedSrc !== embedSrc;

  return (
    <div className="flex-1 min-h-0 px-2.5 pb-2.5 pt-2.5 lg:pt-0 flex flex-col">
      <div
        className={`flex-1 min-h-0 rounded-[10px] border flex flex-col overflow-hidden ${
          isDark
            ? "bg-[#121212] border-white/[0.08]"
            : "bg-[#F5F5F7] border-black/[0.07]"
        }`}
      >
        {/* Spotify Header Bar — shows live Profile Strip when spotifyProfileUrl is also configured */}
        {profileResource ? (
          <div
            className={`px-3 py-2 border-b flex items-center justify-between gap-2.5 flex-shrink-0 ${
              isDark
                ? "bg-[#18181B] border-white/[0.07]"
                : "bg-white/90 border-black/[0.06]"
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className={`w-8 h-8 rounded-full overflow-hidden ring-1 flex items-center justify-center flex-shrink-0 ${
                  isDark
                    ? "bg-[#22242C] ring-[#1ED760]/40"
                    : "bg-[#EFEFF4] ring-[#1DB954]/30"
                }`}
              >
                {avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt={displayName}
                    referrerPolicy="no-referrer"
                    onError={() => setAvatarFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-5 h-5">
                    <SpotifyAppIcon />
                  </div>
                )}
              </div>
              <div className="min-w-0 leading-tight">
                <p className="text-[12px] font-semibold truncate">
                  {displayName}
                </p>
                <p
                  className={`text-[10.5px] truncate ${
                    isDark ? "text-slate-400" : "text-[#636366]"
                  }`}
                >
                  Spotify Profile
                </p>
              </div>
            </div>

            <a
              href={profileResource.openUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="os-focus inline-flex items-center gap-1 px-3 min-h-[32px] py-1 rounded-full text-[11px] font-semibold flex-shrink-0 bg-[#1ED760] hover:bg-[#1FDF64] text-[#09120C] transition-[background-color,transform] duration-150 active:scale-[0.96]"
            >
              <span>Follow</span>
              <ExternalLink size={10.5} aria-hidden="true" />
            </a>
          </div>
        ) : (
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
              href={embedResource!.openUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`os-focus inline-flex items-center gap-1 px-3 min-h-[32px] py-1 rounded-full text-[11px] font-semibold flex-shrink-0 transition-[background-color,transform] duration-150 active:scale-[0.96] ${
                isDark
                  ? "bg-[#1DB954]/16 text-[#1ED760] hover:bg-[#1DB954]/26"
                  : "bg-[#1DB954]/14 text-[#128A3C] hover:bg-[#1DB954]/24"
              }`}
            >
              <span>Open Spotify</span>
              <ExternalLink size={10.5} aria-hidden="true" />
            </a>
          </div>
        )}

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
              <Loader2
                size={18}
                aria-hidden="true"
                className="animate-spin text-[#1ED760]"
              />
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
            className={`w-full h-full border-0 transition-opacity duration-200 ${
              isIframeLoading ? "opacity-0" : "opacity-100"
            }`}
          />
        </div>
      </div>
    </div>
  );
}
