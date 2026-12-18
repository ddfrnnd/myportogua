"use client";

import React, { useMemo, useState } from "react";
import Image, { type ImageLoaderProps } from "next/image";
import {
  BrandIconKey,
  SVGLS_ICONS,
  buildBrandfetchFallbackUrl,
  buildFaviconFallbackUrl,
  extractDomain,
  findSvglKeyByDomain,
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
            : "rgba(15,23,42,0.06)",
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
  const hasClientId = getBrandfetchClientId().length > 0;
  const [stage, setStage] = useState<"brandfetch" | "favicon" | "monogram">(
    hasClientId ? "brandfetch" : "favicon"
  );
  const isDark = theme === "dark";

  const loader = useMemo(() => {
    return ({ src, width }: ImageLoaderProps) =>
      buildBrandfetchFallbackUrl(src, Math.max(size * 2, width));
  }, [size]);

  const faviconUrl = useMemo(
    () => buildFaviconFallbackUrl(domain, Math.max(64, size * 2)),
    [domain, size]
  );

  if (stage === "monogram" || (stage === "favicon" && !faviconUrl)) {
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

  const isFaviconStage = stage === "favicon";
  const padding = isFaviconStage && framed ? (size >= 28 ? 4 : 2.5) : 0;

  return (
    <span
      style={{ width: size, height: size, padding }}
      className={`inline-flex items-center justify-center flex-shrink-0 overflow-hidden select-none ${radiusClass} ${
        framed
          ? isDark
            ? "bg-white/[0.08] ring-1 ring-white/[0.12]"
            : "bg-white ring-1 ring-slate-900/[0.08] shadow-[0_1px_2px_rgba(15,23,42,0.06)]"
          : ""
      } ${className}`}
    >
      {stage === "brandfetch" ? (
        <Image
          loader={loader}
          src={domain}
          alt={`${name} logo`}
          width={size}
          height={size}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          onError={() => setStage("favicon")}
          className="w-full h-full object-cover"
        />
      ) : (
        <Image
          src={faviconUrl}
          alt={`${name} logo`}
          width={size}
          height={size}
          loading="lazy"
          unoptimized
          referrerPolicy="no-referrer"
          onError={() => setStage("monogram")}
          className="w-full h-full object-contain"
        />
      )}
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
            : "bg-white ring-1 ring-slate-900/[0.08] shadow-[0_1px_2px_rgba(15,23,42,0.06)]"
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

export interface ReferenceLogoProps {
  /** Optional explicit local SVGL icon override; omit to auto-resolve from URL */
  icon?: BrandIconKey;
  /** Reference URL or domain used for SVGL domain match & Brandfetch Logo API */
  url?: string;
  /** Display name for alt text & monogram fallback */
  name: string;
  size?: number;
  theme?: ThemeMode;
  accent?: string;
  className?: string;
  framed?: boolean;
}

/**
 * Smart brand logo for curated references & bookmarks:
 * 1. Explicit SVGL icon override (if set by admin)
 * 2. Exact local SVGL SVG matched by domain (e.g. svgl.app, figma.com, github.com)
 * 3. Brandfetch Logo API CDN by domain (mobbin.com, cosmos.so, godly.website, lucide.dev, etc.)
 * 4. High-res site favicon fallback when Brandfetch has no entry
 * 5. Styled monogram fallback
 */
export function ReferenceLogo({
  icon,
  url,
  name,
  size = 32,
  theme = "light",
  accent = "#007aff",
  className = "",
  framed = true,
}: ReferenceLogoProps) {
  if (icon && SVGLS_ICONS[icon]) {
    return (
      <BrandLogo
        icon={icon}
        name={name}
        size={size}
        theme={theme}
        accent={accent}
        className={className}
        framed={framed}
      />
    );
  }

  const matchedSvgl = findSvglKeyByDomain(url);
  if (matchedSvgl) {
    return (
      <BrandLogo
        icon={matchedSvgl}
        name={name}
        size={size}
        theme={theme}
        accent={accent}
        className={className}
        framed={framed}
      />
    );
  }

  const domain = extractDomain(url);
  if (domain) {
    return (
      <BrandfetchFallbackImage
        key={`${domain}-${theme}`}
        domain={domain}
        name={name}
        size={size}
        theme={theme}
        accent={accent}
        framed={framed}
        className={className}
      />
    );
  }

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
              className={`inline-flex items-center gap-2 px-2.5 py-1.5 rounded-[10px] border flex-shrink-0 transition-colors duration-150 ${
                isDark
                  ? "bg-[#1C1D24] border-white/[0.08] text-slate-200 hover:border-white/20"
                  : "bg-white border-slate-900/[0.07] text-[#1D1D1F] hover:border-slate-900/15 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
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
