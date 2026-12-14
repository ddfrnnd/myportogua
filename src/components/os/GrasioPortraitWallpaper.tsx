"use client";

import React, { useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ThemeMode } from "@/types/os";
import OptimizedImage from "@/components/ui/OptimizedImage";

interface GrasioPortraitWallpaperProps {
  portrait: string;
  theme: ThemeMode;
}

/** Tiny tiled static grain texture (rasterized once on GPU, zero per-frame feTurbulence recompute) */
const STATIC_GRAIN_BG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)'/%3E%3C/svg%3E")`;

/**
 * Grasio Justin–inspired Studio Editorial Portrait Wallpaper.
 * GPU-lightweight compositing: smooth radial gradients (no giant blur filters),
 * static tiled grain, and subtle spring cursor parallax on the portrait layer.
 */
export default function GrasioPortraitWallpaper({
  portrait,
  theme,
}: GrasioPortraitWallpaperProps) {
  const isDark = theme === "dark";

  // Zero-rerender spring cursor tracking for subtle Apple Depth / studio parallax
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 65, damping: 28, mass: 1.1 });
  const smoothY = useSpring(rawY, { stiffness: 65, damping: 28, mass: 1.1 });

  const portraitX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const portraitY = useTransform(smoothY, [-1, 1], [-6, 6]);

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
      style={{ contain: "strict" }}
      className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none"
    >
      {/* 1. Seamless Neutral Studio Cyclorama Backdrop + Built-in Soft Ambient Key-Light */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          isDark ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "radial-gradient(ellipse 48% 54% at 50% 42%, rgba(148,163,184,0.16) 0%, rgba(96,165,250,0.06) 34%, transparent 66%), radial-gradient(ellipse 86% 80% at 50% 42%, #242936 0%, #14171F 54%, #0A0C11 100%)",
        }}
      />
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          isDark ? "opacity-0" : "opacity-100"
        }`}
        style={{
          background:
            "radial-gradient(ellipse 46% 52% at 50% 40%, rgba(255,255,255,0.62) 0%, rgba(232,236,243,0.22) 38%, transparent 68%), radial-gradient(ellipse 86% 80% at 50% 42%, #E4E7ED 0%, #D5D9E1 52%, #C4C9D3 100%)",
        }}
      />

      {/* 2. Centered Transparent Cutout Portrait (Dreamy Grasio Out-of-Focus Silhouette) */}
      <motion.div
        style={{ x: portraitX, y: portraitY }}
        className="absolute inset-0 flex items-end justify-center will-change-transform"
      >
        <div className="relative h-[86vh] sm:h-[94vh] md:h-[100vh] aspect-[2/3] -mb-[4vh] grasio-cutout-mask flex items-end justify-center">
          <OptimizedImage
            src={portrait}
            alt=""
            priority
            quality={75}
            sizes="(max-width: 768px) 66vw, 48vw"
            className={`object-contain object-bottom transition-[filter,opacity] duration-500 ${
              isDark
                ? "blur-[7.5px] brightness-[0.74] contrast-[1.04] saturate-[0.88] opacity-[0.9]"
                : "blur-[6.5px] brightness-[1.02] contrast-[1.01] saturate-[0.94] opacity-[0.94]"
            }`}
            draggable={false}
          />
        </div>
      </motion.div>

      {/* 3. Subtle Outer Studio Vignette */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          isDark
            ? "bg-[radial-gradient(ellipse_at_50%_48%,transparent_44%,rgba(8,10,15,0.48)_78%,rgba(6,8,12,0.74)_100%)]"
            : "bg-[radial-gradient(ellipse_at_50%_48%,transparent_46%,rgba(192,198,210,0.28)_80%,rgba(176,183,196,0.5)_100%)]"
        }`}
      />

      {/* 4. Lightweight Static Tiled Film Grain */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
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
