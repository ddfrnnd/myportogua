"use client";

import React, { useMemo, useState } from "react";
import Image, { type ImageLoaderProps } from "next/image";
import {
  BrandIconKey,
  buildBrandfetchFallbackUrl,
  getBrandfetchClientId,
  getSvglsIcon,
} from "@/lib/svgls";
import { ThemeMode } from "@/types/os";

export interface BrandLogoProps {
  /** Primary SVG icon key fetched via sujjeee/svgls (falls back to Brandfetch if missing in svgl) */
  icon: BrandIconKey;
  /** Accessible brand name & monogram fallback label */
  name: string;
  /** Display size in CSS pixels */
  size?: number;
  /** Current app theme for automatic light/dark SVG selection */
  theme?: ThemeMode;
  /** Optional accent hex color override for monogram fallback */
  accent?: string;
  /** Extra classes for the outer wrapper */
  className?: string;
  /** Whether to show subtle macOS squircle framing around icons */
  framed?: boolean;
}

function getMonogram(name: string): string {
  const cleaned = name.replace(/[^a-zA-Z0-9\s]/g, " ").trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

function BrandMonogram({
  name,
  size,
  accent,
  theme,
  className = "",
}: {
  name: string;
  size: number;
  accent?: string;
  theme: ThemeMode;
  className?: string;
}) {
  const isDark = theme === "dark";
  const fontSize = Math.max(9, Math.round(size * 0.38));
  const radiusClass =
    size >= 30 ? "rounded-[9px]" : size >= 20 ? "rounded-[6px]" : "rounded-[4px]";

  return (
    <span
      role="img"
      aria-label={`${name} monogram`}
      style={{
        width: size,
        height: size,
        fontSize,
        backgroundColor: accent
          ? `${accent}${isDark ? "2b" : "1c"}`
          : isDark
            ? "rgba(255,255,255,0.1)"
            : "rgba(0,0,0,0.06)",
        color: accent ?? (isDark ? "#E5E7EB" : "#1D1D1F"),
      }}
      className={`inline-flex items-center justify-center flex-shrink-0 font-bold tracking-tight select-none ${radiusClass} ring-1 ${
        isDark ? "ring-white/12" : "ring-black/[0.08]"
      } ${className}`}
    >
      {getMonogram(name)}
    </span>
  );
}

function BrandfetchFallbackImage({
  domain,
  name,
  size,
  theme,
  accent,
  framed,
  className,
}: {
  domain: string;
  name: string;
  size: number;
  theme: ThemeMode;
  accent: string;
  framed: boolean;
  className: string;
}) {
  const [failed, setFailed] = useState(false);
  const isDark = theme === "dark";
  const hasClientId = getBrandfetchClientId().length > 0;

  const loader = useMemo(() => {
    return ({ src, width }: ImageLoaderProps) =>
      buildBrandfetchFallbackUrl(src, Math.max(size * 2, width));
  }, [size]);

  if (!hasClientId || failed) {
    return (
      <BrandMonogram
        name={name}
        size={size}
        accent={accent}
        theme={theme}
        className={className}
      />
    );
  }

  const radiusClass =
    size >= 30 ? "rounded-[9px]" : size >= 20 ? "rounded-[6px]" : "rounded-[4px]";

  return (
    <span
      style={{ width: size, height: size }}
      className={`inline-flex items-center justify-center flex-shrink-0 overflow-hidden select-none ${radiusClass} ${
        framed
          ? isDark
            ? "bg-white/[0.07] ring-1 ring-white/[0.12]"
            : "bg-white ring-1 ring-black/[0.07] shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
          : ""
      } ${className}`}
    >
      <Image
        loader={loader}
        src={domain}
        alt={`${name} logo`}
        width={size}
        height={size}
        referrerPolicy="strict-origin-when-cross-origin"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover"
      />
    </span>
  );
}

/**
 * Brand icon component:
 * 1. Primary: Local SVGs from /public/svgs (via https://github.com/sujjeee/svgls)
 * 2. Fallback: Brandfetch Logo API only when an icon is unavailable in svgl (e.g. Construct 2)
 * 3. Final fallback: Styled macOS monogram
 */
export function BrandLogo({
  icon,
  name,
  size = 24,
  theme = "light",
  accent,
  className = "",
  framed = true,
}: BrandLogoProps) {
  const isDark = theme === "dark";
  const meta = getSvglsIcon(icon, theme);

  if (!meta.src) {
    if (meta.fallbackDomain) {
      return (
        <BrandfetchFallbackImage
          key={`${meta.fallbackDomain}-${theme}`}
          domain={meta.fallbackDomain}
          name={name}
          size={size}
          theme={theme}
          accent={accent ?? meta.accent}
          framed={framed}
          className={className}
        />
      );
    }

    return (
      <BrandMonogram
        name={name}
        size={size}
        accent={accent ?? meta.accent}
        theme={theme}
        className={className}
      />
    );
  }

  const radiusClass =
    size >= 30 ? "rounded-[9px]" : size >= 20 ? "rounded-[6px]" : "rounded-[4px]";

  const padding = framed && !meta.fullBleed ? (size >= 28 ? 5 : size >= 20 ? 3.5 : 2) : 0;
  const imgSize = Math.max(12, Math.round(size - padding * 2));

  return (
    <span
      style={{ width: size, height: size, padding }}
      className={`inline-flex items-center justify-center flex-shrink-0 overflow-hidden select-none ${radiusClass} ${
        framed
          ? isDark
            ? "bg-white/[0.07] ring-1 ring-white/[0.12]"
            : "bg-white ring-1 ring-black/[0.07] shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
          : ""
      } ${className}`}
    >
      <Image
        src={meta.src}
        alt={`${name} logo`}
        width={imgSize}
        height={imgSize}
        unoptimized
        className={`w-full h-full ${meta.fullBleed ? "object-cover" : "object-contain"}`}
      />
    </span>
  );
}

export interface BrandMarqueeItem {
  name: string;
  icon: BrandIconKey;
  role?: string;
  accent?: string;
}

/**
 * Seamless horizontal brand strip using local svgls SVGs.
 * Automatically pauses on hover and respects prefers-reduced-motion.
 */
export function BrandLogoMarquee({
  items,
  theme,
}: {
  items: BrandMarqueeItem[];
  theme: ThemeMode;
}) {
  const isDark = theme === "dark";
  const track = [...items, ...items];

  return (
    <div className="bf-marquee-fade w-full overflow-hidden py-1">
      <div className="bf-marquee">
        <div className="bf-marquee-track flex w-max items-center gap-2">
          {track.map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              title={item.role ? `${item.name} — ${item.role}` : item.name}
              className={`inline-flex items-center gap-2 px-2.5 py-1.5 rounded-[10px] border flex-shrink-0 transition-colors ${
                isDark
                  ? "bg-[#1C1D24] border-white/[0.08] text-slate-200 hover:border-white/20"
                  : "bg-white border-black/[0.06] text-[#1D1D1F] hover:border-black/15 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
              }`}
            >
              <BrandLogo
                icon={item.icon}
                name={item.name}
                size={18}
                theme={theme}
                accent={item.accent}
              />
              <span className="text-[11.5px] font-medium whitespace-nowrap">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
