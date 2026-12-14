"use client";

import React, { useEffect, useId } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ThemeMode } from "@/types/os";

interface AuroraWallpaperProps {
  theme: ThemeMode;
}

const AMBIENT_MOTES = [
  { left: "12%", top: "24%", size: 6, delay: "0s", duration: "7.5s" },
  { left: "26%", top: "68%", size: 8, delay: "-2.2s", duration: "9.2s" },
  { left: "41%", top: "32%", size: 5, delay: "-4.1s", duration: "8.4s" },
  { left: "58%", top: "74%", size: 7, delay: "-1.5s", duration: "10.5s" },
  { left: "71%", top: "22%", size: 6, delay: "-3.6s", duration: "8.8s" },
  { left: "84%", top: "56%", size: 8, delay: "-5.2s", duration: "9.6s" },
  { left: "49%", top: "52%", size: 5, delay: "-2.8s", duration: "7.8s" },
  { left: "18%", top: "82%", size: 6, delay: "-6.0s", duration: "10.2s" },
];

/**
 * macOS Sequoia / Sonoma–inspired Liquid Aurora Mesh Wallpaper.
 * Dynamic flowing ribbons + seamless SVG light waves + floating bokeh motes + interactive cursor glow & parallax.
 */
export default function AuroraWallpaper({ theme }: AuroraWallpaperProps) {
  const isDark = theme === "dark";
  const uid = useId();
  const waveGrad1 = `aurora-w1-${uid}`;
  const waveGrad2 = `aurora-w2-${uid}`;
  const waveStroke1 = `aurora-s1-${uid}`;
  const waveStroke2 = `aurora-s2-${uid}`;
  const grainFilter = `aurora-grain-${uid}`;

  // Normalized cursor coordinates [-1, 1] + pixel spotlight — zero React re-renders
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const pointerPxX = useMotionValue(-600);
  const pointerPxY = useMotionValue(-600);

  const smoothX = useSpring(rawX, { stiffness: 95, damping: 24, mass: 0.9 });
  const smoothY = useSpring(rawY, { stiffness: 95, damping: 24, mass: 0.9 });
  const spotX = useSpring(pointerPxX, { stiffness: 120, damping: 26 });
  const spotY = useSpring(pointerPxY, { stiffness: 120, damping: 26 });

  // Dual-depth parallax layers
  const backX = useTransform(smoothX, [-1, 1], [-28, 28]);
  const backY = useTransform(smoothY, [-1, 1], [-20, 20]);
  const frontX = useTransform(smoothX, [-1, 1], [42, -42]);
  const frontY = useTransform(smoothY, [-1, 1], [28, -28]);
  const waveX = useTransform(smoothX, [-1, 1], [-18, 18]);
  const waveY = useTransform(smoothY, [-1, 1], [-14, 14]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");
    if (reduced.matches || !finePointer.matches) return;

    const onPointerMove = (e: PointerEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      rawX.set((e.clientX / w) * 2 - 1);
      rawY.set((e.clientY / h) * 2 - 1);
      pointerPxX.set(e.clientX - 240);
      pointerPxY.set(e.clientY - 240);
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
  }, [rawX, rawY, pointerPxX, pointerPxY]);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none"
    >
      {/* 1. Base Studio / Night Sky Canvas */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          isDark ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "radial-gradient(ellipse 95% 85% at 50% 35%, #121C35 0%, #090F20 55%, #040712 100%)",
        }}
      />
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          isDark ? "opacity-0" : "opacity-100"
        }`}
        style={{
          background:
            "radial-gradient(ellipse 95% 85% at 50% 30%, #F4F8FF 0%, #E2ECFA 52%, #D4E0F4 100%)",
        }}
      />

      {/* 2. Deep Background Aurora Mesh Layer (Crisper, Richer & Faster Motion) */}
      <motion.div
        style={{ x: backX, y: backY }}
        className="absolute -inset-24 will-change-transform"
      >
        {/* Ribbon A — Vivid Cerulean / Cobalt Sweep */}
        <div
          className={`aurora-blob-1 absolute -top-[14%] -left-[8%] w-[68vw] max-w-[960px] h-[54vh] min-h-[340px] rounded-[46%_54%_60%_40%/48%_42%_58%_52%] blur-[54px] md:blur-[76px] transition-all duration-700 ${
            isDark
              ? "opacity-75 bg-gradient-to-br from-[#0EA5E9] via-[#2563EB] to-[#4338CA]"
              : "opacity-80 bg-gradient-to-br from-[#38BDF8] via-[#60A5FA] to-[#818CF8]"
          }`}
        />

        {/* Ribbon B — Vibrant Coral Sunset / Magenta Counter-Wave */}
        <div
          className={`aurora-blob-2 absolute -bottom-[14%] -right-[6%] w-[66vw] max-w-[920px] h-[52vh] min-h-[340px] rounded-[58%_42%_46%_54%/52%_58%_42%_48%] blur-[58px] md:blur-[80px] transition-all duration-700 ${
            isDark
              ? "opacity-60 bg-gradient-to-tl from-[#F97316]/90 via-[#EC4899]/80 to-[#6366F1]"
              : "opacity-75 bg-gradient-to-tl from-[#FB923C] via-[#FB7185] to-[#A78BFA]"
          }`}
        />
      </motion.div>

      {/* 3. Foreground Liquid Aurora Ribbons (Counter-Parallax) */}
      <motion.div
        style={{ x: frontX, y: frontY }}
        className="absolute -inset-24 will-change-transform"
      >
        {/* Ribbon C — Electric Sequoia Teal / Emerald Stream */}
        <div
          className={`aurora-blob-3 absolute top-[20%] left-[20%] w-[56vw] max-w-[820px] h-[42vh] min-h-[280px] rounded-[42%_58%_52%_48%/56%_44%_56%_44%] blur-[52px] md:blur-[72px] transition-all duration-700 ${
            isDark
              ? "opacity-70 bg-gradient-to-r from-[#06B6D4] via-[#10B981] to-[#3B82F6]"
              : "opacity-72 bg-gradient-to-r from-[#2DD4BF] via-[#38BDF8] to-[#818CF8]"
          }`}
        />

        {/* Ribbon D — Warm Lower-Left Glow Sweeping Behind the Glass Dock */}
        <div
          className={`aurora-blob-1 absolute bottom-[2%] left-[12%] w-[48vw] max-w-[680px] h-[34vh] min-h-[230px] rounded-full blur-[54px] md:blur-[76px] transition-all duration-700 ${
            isDark
              ? "opacity-58 bg-gradient-to-tr from-[#8B5CF6] via-[#0EA5E9] to-[#34D399]/80"
              : "opacity-68 bg-gradient-to-tr from-[#FDE047]/80 via-[#F472B6]/65 to-[#38BDF8]/80"
          }`}
        />
      </motion.div>

      {/* 4. Interactive Cursor Spotlight Halo */}
      <motion.div
        style={{ x: spotX, y: spotY }}
        className={`absolute top-0 left-0 w-[480px] h-[480px] rounded-full blur-[72px] will-change-transform transition-colors duration-700 ${
          isDark
            ? "bg-[radial-gradient(circle,rgba(56,189,248,0.28)_0%,rgba(16,185,129,0.14)_45%,transparent_72%)]"
            : "bg-[radial-gradient(circle,rgba(255,255,255,0.68)_0%,rgba(56,189,248,0.22)_46%,transparent_74%)]"
        }`}
      />

      {/* 5. Seamless Horizontally Flowing Silk Light Ribbons (Clearly Visible Organic Motion) */}
      <motion.div
        style={{ x: waveX, y: waveY }}
        className="absolute inset-0 overflow-hidden will-change-transform"
      >
        {/* Wave Track 1 — Lower Ribbon Flowing Left */}
        <div className="aurora-wave-track absolute inset-y-0 left-0 flex w-[200%] h-full">
          {[0, 1].map((idx) => (
            <svg
              key={`w1-${idx}`}
              viewBox="0 0 1440 900"
              preserveAspectRatio="none"
              className="w-1/2 h-full flex-shrink-0"
            >
              <defs>
                <linearGradient
                  id={`${waveGrad1}-${idx}`}
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop
                    offset="0%"
                    stopColor={isDark ? "#38BDF8" : "#FFFFFF"}
                    stopOpacity={isDark ? "0.34" : "0.58"}
                  />
                  <stop
                    offset="48%"
                    stopColor={isDark ? "#10B981" : "#38BDF8"}
                    stopOpacity={isDark ? "0.2" : "0.24"}
                  />
                  <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
                </linearGradient>
                <linearGradient
                  id={`${waveStroke1}-${idx}`}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop
                    offset="0%"
                    stopColor={isDark ? "#38BDF8" : "#FFFFFF"}
                    stopOpacity={isDark ? "0.55" : "0.85"}
                  />
                  <stop
                    offset="50%"
                    stopColor={isDark ? "#34D399" : "#7DD3FC"}
                    stopOpacity={isDark ? "0.7" : "0.75"}
                  />
                  <stop
                    offset="100%"
                    stopColor={isDark ? "#38BDF8" : "#FFFFFF"}
                    stopOpacity={isDark ? "0.55" : "0.85"}
                  />
                </linearGradient>
              </defs>
              <path
                d="M0 540 C 240 380, 480 380, 720 540 C 960 700, 1200 700, 1440 540 L 1440 900 L 0 900 Z"
                fill={`url(#${waveGrad1}-${idx})`}
              />
              <path
                d="M0 540 C 240 380, 480 380, 720 540 C 960 700, 1200 700, 1440 540"
                fill="none"
                stroke={`url(#${waveStroke1}-${idx})`}
                strokeWidth="2.5"
              />
            </svg>
          ))}
        </div>

        {/* Wave Track 2 — Upper Ribbon Flowing Right */}
        <div className="aurora-wave-track-reverse absolute inset-y-0 left-0 flex w-[200%] h-full">
          {[0, 1].map((idx) => (
            <svg
              key={`w2-${idx}`}
              viewBox="0 0 1440 900"
              preserveAspectRatio="none"
              className="w-1/2 h-full flex-shrink-0"
            >
              <defs>
                <linearGradient
                  id={`${waveGrad2}-${idx}`}
                  x1="0%"
                  y1="100%"
                  x2="0%"
                  y2="0%"
                >
                  <stop
                    offset="0%"
                    stopColor={isDark ? "#A855F7" : "#FFFFFF"}
                    stopOpacity={isDark ? "0.24" : "0.48"}
                  />
                  <stop
                    offset="55%"
                    stopColor={isDark ? "#0EA5E9" : "#F472B6"}
                    stopOpacity={isDark ? "0.14" : "0.16"}
                  />
                  <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
                </linearGradient>
                <linearGradient
                  id={`${waveStroke2}-${idx}`}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop
                    offset="0%"
                    stopColor={isDark ? "#818CF8" : "#FFFFFF"}
                    stopOpacity={isDark ? "0.42" : "0.7"}
                  />
                  <stop
                    offset="50%"
                    stopColor={isDark ? "#F472B6" : "#FDA4AF"}
                    stopOpacity={isDark ? "0.52" : "0.65"}
                  />
                  <stop
                    offset="100%"
                    stopColor={isDark ? "#818CF8" : "#FFFFFF"}
                    stopOpacity={isDark ? "0.42" : "0.7"}
                  />
                </linearGradient>
              </defs>
              <path
                d="M0 320 C 240 450, 480 450, 720 320 C 960 190, 1200 190, 1440 320 L 1440 0 L 0 0 Z"
                fill={`url(#${waveGrad2}-${idx})`}
              />
              <path
                d="M0 320 C 240 450, 480 450, 720 320 C 960 190, 1200 190, 1440 320"
                fill="none"
                stroke={`url(#${waveStroke2}-${idx})`}
                strokeWidth="2"
              />
            </svg>
          ))}
        </div>
      </motion.div>

      {/* 6. Soft Floating Ambient Bokeh Motes */}
      <div className="absolute inset-0 overflow-hidden">
        {AMBIENT_MOTES.map((mote, i) => (
          <span
            key={i}
            className={`aurora-mote absolute rounded-full blur-[1px] ${
              isDark
                ? "bg-sky-200/80 shadow-[0_0_16px_4px_rgba(56,189,248,0.45)]"
                : "bg-white/95 shadow-[0_0_16px_4px_rgba(255,255,255,0.85)]"
            }`}
            style={{
              left: mote.left,
              top: mote.top,
              width: mote.size,
              height: mote.size,
              animationDelay: mote.delay,
              animationDuration: mote.duration,
            }}
          />
        ))}
      </div>

      {/* 7. Subtle Edge Vignette (Dark only so Light stays bright & luminous) */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          isDark
            ? "opacity-100 bg-[radial-gradient(ellipse_at_50%_45%,transparent_38%,rgba(4,7,18,0.46)_100%)]"
            : "opacity-100 bg-[radial-gradient(ellipse_at_50%_45%,transparent_55%,rgba(148,163,184,0.16)_100%)]"
        }`}
      />

      {/* 8. Ultra-Fine Anti-Banding Film Grain Overlay */}
      <svg
        className={`absolute inset-0 w-full h-full mix-blend-overlay transition-opacity duration-500 ${
          isDark ? "opacity-[0.055]" : "opacity-[0.04]"
        }`}
      >
        <filter id={grainFilter}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.72"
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
