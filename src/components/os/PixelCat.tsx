"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ThemeMode } from "@/types/os";
import { AppleCatEmote } from "./AppleEmotes";

interface PixelCatProps {
  theme: ThemeMode;
  enabled: boolean;
  onToggle: () => void;
}

const CAT_LINES = [
  "nya~",
  "drag any icon!",
  "try `neofetch` in Terminal",
  "hire Dede!",
  "purr... zzz",
];

/** Playful MyOS-inspired desktop pixel cat companion + bottom-left toggle pill */
export default function PixelCat({ theme, enabled, onToggle }: PixelCatProps) {
  const isDark = theme === "dark";
  const [pos, setPos] = useState({ x: 320, y: 460 });
  const [facingLeft, setFacingLeft] = useState(false);
  const [sleeping, setSleeping] = useState(true);
  const [frame, setFrame] = useState(0);
  const [bubble, setBubble] = useState<string | null>(null);

  const targetRef = useRef({ x: 320, y: 460 });
  const posRef = useRef({ x: 320, y: 460 });
  const bubbleIdxRef = useRef(0);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: MouseEvent) => {
      targetRef.current = {
        x: Math.min(Math.max(40, e.clientX - 24), window.innerWidth - 72),
        y: Math.min(Math.max(56, e.clientY - 12), window.innerHeight - 115),
      };
    };

    window.addEventListener("mousemove", handleMove);

    let rafId = 0;
    let tick = 0;

    const step = () => {
      tick += 1;
      const dx = targetRef.current.x - posRef.current.x;
      const dy = targetRef.current.y - posRef.current.y;
      const dist = Math.hypot(dx, dy);

      if (dist > 64) {
        const speed = Math.min(2.6, dist * 0.032);
        posRef.current = {
          x: posRef.current.x + (dx / dist) * speed,
          y: posRef.current.y + (dy / dist) * speed,
        };
        setFacingLeft(dx < -1);
        setSleeping(false);
        if (tick % 10 === 0) {
          setFrame((f) => (f + 1) % 2);
        }
        setPos({ ...posRef.current });
      } else {
        setSleeping(true);
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  const handlePetClick = () => {
    const line = CAT_LINES[bubbleIdxRef.current % CAT_LINES.length];
    bubbleIdxRef.current += 1;
    setBubble(line);
    setTimeout(() => {
      setBubble((curr) => (curr === line ? null : curr));
    }, 2400);
  };

  return (
    <>
      {/* Wandering Pixel Cat Layer */}
      <AnimatePresence>
        {enabled && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            onClick={handlePetClick}
            aria-label="Pet the desktop cat"
            style={{
              left: pos.x,
              top: pos.y,
            }}
            className="fixed z-[540] hidden md:flex flex-col items-center cursor-pointer bg-transparent border-0 p-0 select-none"
          >
            <AnimatePresence>
              {bubble && (
                <motion.span
                  initial={{ opacity: 0, y: 6, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4 }}
                  className={`mb-1 px-2 py-0.5 rounded-lg text-[10.5px] font-semibold whitespace-nowrap shadow-md border ${
                    isDark
                      ? "bg-[#191C26]/95 text-white border-white/15"
                      : "bg-white/95 text-slate-900 border-slate-900/12"
                  }`}
                >
                  {bubble}
                </motion.span>
              )}
            </AnimatePresence>

            {/* Crisp Pixel Art Cat (SVG geometric pixels, crispEdges) */}
            <svg
              width="44"
              height="38"
              viewBox="0 0 22 19"
              shapeRendering="crispEdges"
              style={{ transform: facingLeft ? "scaleX(-1)" : undefined }}
              className="drop-shadow-[0_4px_8px_rgba(0,0,0,0.45)]"
              aria-hidden="true"
            >
              {/* Halo accent like MyOS cat */}
              <rect x="7" y="1" width="7" height="1" fill="#38BDF8" />
              <rect x="6" y="2" width="1" height="1" fill="#FDE047" />
              <rect x="14" y="2" width="1" height="1" fill="#FDE047" />
              <rect x="7" y="3" width="7" height="1" fill="#FDE047" />

              {/* Ears */}
              <rect x="6" y="5" width="2" height="2" fill="#0F172A" />
              <rect x="13" y="5" width="2" height="2" fill="#0F172A" />
              <rect x="7" y="6" width="1" height="1" fill="#FDA4AF" />
              <rect x="13" y="6" width="1" height="1" fill="#FDA4AF" />

              {/* Head & Body outline */}
              <rect x="5" y="7" width="11" height="7" fill="#0F172A" />
              <rect x="6" y="7" width="9" height="6" fill="#F8FAFC" />

              {/* Tail */}
              <rect x="3" y={sleeping ? 10 : 8 + frame} width="2" height="4" fill="#0F172A" />
              <rect x="4" y={sleeping ? 11 : 9 + frame} width="1" height="2" fill="#F8FAFC" />

              {/* Eyes (closed when napping, bright when walking) */}
              {sleeping ? (
                <>
                  <rect x="8" y="10" width="2" height="1" fill="#0F172A" />
                  <rect x="12" y="10" width="2" height="1" fill="#0F172A" />
                </>
              ) : (
                <>
                  <rect x="8" y="9" width="1" height="2" fill="#0F172A" />
                  <rect x="13" y="9" width="1" height="2" fill="#0F172A" />
                </>
              )}

              {/* Cute pink nose */}
              <rect x="10" y="11" width="2" height="1" fill="#FB7185" />

              {/* Paws */}
              <rect x={sleeping ? 6 : 6 + frame} y="14" width="3" height="2" fill="#0F172A" />
              <rect x={sleeping ? 12 : 13 - frame} y="14" width="3" height="2" fill="#0F172A" />
              <rect x={sleeping ? 7 : 7 + frame} y="14" width="1" height="1" fill="#F8FAFC" />
              <rect x={sleeping ? 13 : 14 - frame} y="14" width="1" height="1" fill="#F8FAFC" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Bottom-left MyOS-style Easter Egg Toggle Pill */}
      <div className="fixed bottom-[90px] xl:bottom-4 left-4 z-[850] hidden md:flex items-center">
        <button
          type="button"
          role="switch"
          aria-checked={enabled}
          onClick={onToggle}
          className={`os-focus flex items-center gap-2.5 pl-3.5 pr-2 py-1.5 rounded-full backdrop-blur-2xl text-[12px] font-medium transition-all cursor-pointer border ${
            isDark
              ? "bg-[#151821]/68 border-white/14 text-white/90 hover:bg-[#1C202C]/82"
              : "bg-white/75 border-slate-900/12 text-slate-800 hover:bg-white/92 shadow-sm"
          }`}
        >
          <AppleCatEmote className="w-4 h-4 flex-shrink-0" />
          <span>You like cats?</span>
          <span
            className={`w-9 h-5 rounded-full p-0.5 flex items-center transition-colors ${
              enabled
                ? "bg-[#34C759]"
                : isDark
                  ? "bg-white/18"
                  : "bg-slate-900/18"
            }`}
          >
            <motion.span
              layout
              transition={{ type: "spring", stiffness: 500, damping: 32 }}
              className={`w-4 h-4 rounded-full bg-white shadow-sm ${
                enabled ? "translate-x-4" : "translate-x-0"
              }`}
            />
          </span>
        </button>
      </div>
    </>
  );
}
