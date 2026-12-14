"use client";

import React, { useEffect, useId } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ThemeMode } from "@/types/os";

interface GrasioPortraitWallpaperProps {
  portrait: string;
  theme: ThemeMode;
}

/**
 * Grasio Justin–inspired Studio Editorial Portrait Wallpaper.
 * Seamless feathered portrait centered in a neutral studio canvas with subtle
 * cursor depth parallax, soft studio key-light, and photographic film grain.
 */
export default function GrasioPortraitWallpaper({
  portrait,
  theme,
}: GrasioPortraitWallpaperProps) {
  const isDark = theme === "dark";
  const uid = useId();
  const grainFilter = `grasio-grain-${uid}`;

  // Zero-rerender spring cursor tracking for subtle Apple Depth / studio parallax
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 70, damping: 28, mass: 1.1 });
  const smoothY = useSpring(rawY, { stiffness: 70, damping: 28, mass: 1.1 });

  const portraitX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const portraitY = useTransform(smoothY, [-1, 1], [-8, 8]);
  const lightX = useTransform(smoothX, [-1, 1], [36, -36]);
  const lightY = useTransform(smoothY, [-1, 1], [24, -24]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");
    if (reduced.matches || !finePointer.matches) return;

    const onPointerMove = (e: PointerEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      rawX.set((e.clientX / w) * 2 - 1);
      rawY.set((e.clientY / h) * 2 - 1);
    };

    const onPointerLeave = () => {
      rawX.set(0);
      rawY.set(0);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [rawX, rawY]);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none"
    >
      {/* 1. Seamless Neutral Studio Cyclorama Backdrop */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          isDark ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "radial-gradient(ellipse 86% 80% at 50% 42%, #242936 0%, #14171F 54%, #0A0C11 100%)",
        }}
      />
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          isDark ? "opacity-0" : "opacity-100"
        }`}
        style={{
          background:
            "radial-gradient(ellipse 86% 80% at 50% 42%, #E4E7ED 0%, #D5D9E1 52%, #C4C9D3 100%)",
        }}
      />

      {/* 2. Subtle Moving Studio Ambient Key-Light / Rim-Light Behind Cutout */}
      <motion.div
        style={{ x: lightX, y: lightY }}
        className="absolute inset-0 flex items-center justify-center will-change-transform"
      >
        <div
          className={`w-[54vw] max-w-[740px] h-[64vh] -translate-y-[6vh] rounded-full blur-[86px] transition-all duration-700 ${
            isDark
              ? "bg-[radial-gradient(circle,rgba(148,163,184,0.22)_0%,rgba(96,165,250,0.09)_46%,transparent_72%)]"
              : "bg-[radial-gradient(circle,rgba(255,255,255,0.72)_0%,rgba(232,236,243,0.28)_50%,transparent_72%)]"
          }`}
        />
      </motion.div>

      {/* 3. Centered Transparent Cutout Portrait (Heavy Dreamy Grasio Out-of-Focus Silhouette) */}
      <motion.div
        style={{ x: portraitX, y: portraitY }}
        className="absolute inset-0 flex items-end justify-center will-change-transform"
      >
        <div className="relative h-[86vh] sm:h-[94vh] md:h-[100vh] aspect-[2/3] -mb-[4vh] grasio-cutout-mask flex items-end justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={portrait}
            alt=""
            className={`h-full w-full object-contain object-bottom transition-all duration-700 ${
              isDark
                ? "blur-[7.5px] brightness-[0.74] contrast-[1.04] saturate-[0.88] opacity-[0.9]"
                : "blur-[6.5px] brightness-[1.02] contrast-[1.01] saturate-[0.94] opacity-[0.94]"
            }`}
            draggable={false}
          />
        </div>
      </motion.div>

      {/* 4. Subtle Outer Studio Vignette */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          isDark
            ? "bg-[radial-gradient(ellipse_at_50%_48%,transparent_44%,rgba(8,10,15,0.48)_78%,rgba(6,8,12,0.74)_100%)]"
            : "bg-[radial-gradient(ellipse_at_50%_48%,transparent_46%,rgba(192,198,210,0.28)_80%,rgba(176,183,196,0.5)_100%)]"
        }`}
      />

      {/* 5. Fine Photographic Studio Film Grain */}
      <svg
        className={`absolute inset-0 w-full h-full mix-blend-overlay transition-opacity duration-500 ${
          isDark ? "opacity-[0.048]" : "opacity-[0.032]"
        }`}
      >
        <filter id={grainFilter}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.78"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${grainFilter})`} />
      </svg>
    </div>
  );
}
