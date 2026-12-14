"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { ThemeMode } from "@/types/os";
import { AppleRocketEmote, AppleWaveEmote } from "./AppleEmotes";

interface NotificationBannerProps {
  theme: ThemeMode;
  visible: boolean;
  onOpenContact: () => void;
  onPrefetchContact?: () => void;
  onDismiss: () => void;
}

export default function NotificationBanner({
  theme,
  visible,
  onOpenContact,
  onPrefetchContact,
  onDismiss,
}: NotificationBannerProps) {
  const isDark = theme === "dark";

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          initial={{ opacity: 0, x: 32, scale: 0.96 }}
          animate={{
            opacity: 1,
            x: 0,
            scale: 1,
            transition: { type: "spring", stiffness: 380, damping: 32, delay: 0.2 },
          }}
          exit={{
            opacity: 0,
            x: 32,
            scale: 0.96,
            pointerEvents: "none" as const,
            transition: { duration: 0.16, ease: "easeIn" },
          }}
          className="fixed top-11 right-4 z-[40] hidden md:block group"
          aria-label="Availability notification"
        >
          {/* Authentic macOS Notification dismiss circle with expanded invisible hit area */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDismiss();
            }}
            aria-label="Dismiss notification"
            className={`os-focus absolute -top-2 -left-2 w-6 h-6 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 transition-[opacity,color,transform] duration-150 active:scale-[0.95] cursor-pointer shadow-md border after:content-[''] after:absolute after:-inset-2 after:rounded-full ${
              isDark
                ? "bg-[#2A2C34] text-slate-300 border-white/15 hover:text-white"
                : "bg-white text-slate-600 border-slate-900/10 hover:text-slate-950"
            }`}
          >
            <X size={11} strokeWidth={2.6} aria-hidden="true" />
          </button>

          {/* Grasio Justin × macOS Sequoia Notification Card */}
          <button
            type="button"
            onClick={onOpenContact}
            onPointerEnter={onPrefetchContact}
            onFocus={onPrefetchContact}
            className={`os-focus w-[348px] text-left rounded-[18px] px-3.5 py-3 flex items-center gap-3 backdrop-blur-2xl transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.99] cursor-pointer ${
              isDark
                ? "bg-[#1C1E26]/86 text-white border border-white/14 shadow-[0_18px_42px_-10px_rgba(2,6,23,0.72)]"
                : "bg-white/84 text-slate-900 border border-white/75 shadow-[0_16px_38px_-10px_rgba(15,23,42,0.18),0_0_0_0.75px_rgba(15,23,42,0.07)]"
            }`}
          >
            {/* Glossy Apple iOS Waving Hand Emote */}
            <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center">
              <AppleWaveEmote className="w-9 h-9 drop-shadow-sm" />
            </div>

            {/* Notification copy */}
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[13px] font-semibold tracking-[-0.015em] leading-tight flex items-center gap-1 truncate">
                  <span>Hi, I&apos;m open for any project!</span>
                  <AppleRocketEmote className="w-3.5 h-3.5 flex-shrink-0" />
                </p>
                <span
                  className={`text-[11px] flex-shrink-0 ${
                    isDark ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  now
                </span>
              </div>
              <p
                className={`text-[12px] leading-snug mt-0.5 line-clamp-2 ${
                  isDark ? "text-slate-300" : "text-slate-600"
                }`}
              >
                You can contact me anytime through the email icon or click here
              </p>
            </div>
          </button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
