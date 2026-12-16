"use client";

import React, { useEffect, useRef } from "react";
import {
  getOptimizedPortraitUrl,
  isPreblurredDefaultPortrait,
} from "@/lib/image-utils";
import { ThemeMode } from "@/types/os";

interface StudioPortraitWallpaperProps {
  portrait: string;
  theme: ThemeMode;
}

/** Tiny tiled static grain texture (rasterized once on GPU, zero per-frame feTurbulence recompute) */
const STATIC_GRAIN_BG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)'/%3E%3C/svg%3E")`;

/**
 * Editorial Studio Portrait Wallpaper.
 * Zero framer-motion dependency: pure CSS gradients + native rAF desktop cursor parallax
 * that automatically sleeps when settled (and never attaches on mobile touch screens).
 */
export default function StudioPortraitWallpaper({
  portrait,
  theme,
}: StudioPortraitWallpaperProps) {
  const isDark = theme === "dark";
  const layerRef = useRef<HTMLDivElement>(null);
  const preblurred = isPreblurredDefaultPortrait(portrait);
  const optimizedPortrait = getOptimizedPortraitUrl(portrait);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");
    if (reduced.matches || !finePointer.matches) return;

    const layerEl = layerRef.current;
    if (layerEl) {
      layerEl.style.willChange = "transform";
    }

    let targetX = 0;
    let targetY = 0;
    let currX = 0;
    let currY = 0;
    let rafId = 0;

    const tick = () => {
      rafId = 0;
      currX += (targetX - currX) * 0.1;
      currY += (targetY - currY) * 0.1;
      if (layerRef.current) {
        layerRef.current.style.transform = `translate3d(${currX.toFixed(2)}px, ${currY.toFixed(2)}px, 0)`;
      }
      if (Math.abs(targetX - currX) > 0.08 || Math.abs(targetY - currY) > 0.08) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const wake = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      targetX = ((e.clientX / w) * 2 - 1) * 10;
      targetY = ((e.clientY / h) * 2 - 1) * 6;
      wake();
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
      wake();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      if (rafId) cancelAnimationFrame(rafId);
      if (layerEl) {
        layerEl.style.willChange = "auto";
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{ contain: "strict" }}
      className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none"
    >
      {/* 1. Seamless Neutral Studio Cyclorama Backdrop + Built-in Soft Ambient Key-Light */}
      <div
        className={`absolute inset-0 transition-opacity duration-200 ${
          isDark ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "radial-gradient(ellipse 48% 54% at 50% 42%, rgba(148,163,184,0.16) 0%, rgba(96,165,250,0.06) 34%, transparent 66%), radial-gradient(ellipse 86% 80% at 50% 42%, #242936 0%, #14171F 54%, #0A0C11 100%)",
        }}
      />
      <div
        className={`absolute inset-0 transition-opacity duration-200 ${
          isDark ? "opacity-0" : "opacity-100"
        }`}
        style={{
          background:
            "radial-gradient(ellipse 46% 52% at 50% 40%, rgba(255,255,255,0.62) 0%, rgba(232,236,243,0.22) 38%, transparent 68%), radial-gradient(ellipse 86% 80% at 50% 42%, #E4E7ED 0%, #D5D9E1 52%, #C4C9D3 100%)",
        }}
      />

      {/* 2. Centered Transparent Cutout Portrait (CSS background so Googlebot-Image never picks this blurred vertical cutout as the Search thumbnail) */}
      <div
        ref={layerRef}
        className="absolute inset-0 flex items-end justify-center"
      >
        <div
          className={`relative h-[86vh] sm:h-[94vh] md:h-[100vh] aspect-[2/3] -mb-[4vh] flex items-end justify-center ${
            preblurred ? "" : "studio-cutout-mask"
          }`}
        >
          <div
            role="presentation"
            style={{
              backgroundImage: `url("${optimizedPortrait.replace(/["\\]/g, "\\$&")}")`,
              backgroundSize: "contain",
              backgroundPosition: "bottom center",
              backgroundRepeat: "no-repeat",
            }}
            className={`w-full h-full transition-opacity duration-200 ${
              preblurred
                ? isDark
                  ? "opacity-[0.68]"
                  : "opacity-[0.94]"
                : isDark
                  ? "blur-[7.5px] brightness-[0.74] contrast-[1.04] saturate-[0.88] opacity-[0.9]"
                  : "blur-[6.5px] brightness-[1.02] contrast-[1.01] saturate-[0.94] opacity-[0.94]"
            }`}
          />
        </div>
      </div>

      {/* 3. Subtle Outer Studio Vignette */}
      <div
        className={`absolute inset-0 transition-opacity duration-200 ${
          isDark
            ? "bg-[radial-gradient(ellipse_at_50%_48%,transparent_44%,rgba(8,10,15,0.48)_78%,rgba(6,8,12,0.74)_100%)]"
            : "bg-[radial-gradient(ellipse_at_50%_48%,transparent_46%,rgba(192,198,210,0.28)_80%,rgba(176,183,196,0.5)_100%)]"
        }`}
      />

      {/* 4. Lightweight Static Tiled Film Grain (desktop only to keep mobile GPU compositing fast) */}
      <div
        className={`hidden lg:block absolute inset-0 transition-opacity duration-200 ${
          isDark ? "opacity-[0.045]" : "opacity-[0.03]"
        }`}
        style={{
          backgroundImage: STATIC_GRAIN_BG,
          backgroundRepeat: "repeat",
          backgroundSize: "120px 120px",
        }}
      />
    </div>
  );
}
