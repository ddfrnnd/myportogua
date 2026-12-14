"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Dribbble,
  Instagram,
  Linkedin,
  Moon,
  RotateCcw,
  SlidersHorizontal,
  Sun,
  X,
  LayoutGrid,
  Sparkles,
} from "lucide-react";
import { AppId, ThemeMode } from "@/types/os";
import { usePortfolio } from "@/context/PortfolioContext";

interface MenuBarProps {
  theme: ThemeMode;
  activeApp: AppId | null;
  catEnabled: boolean;
  onToggleTheme: () => void;
  onOpenApp: (id: AppId) => void;
  onResetLayout: () => void;
  onCloseAll: () => void;
  onToggleCat: () => void;
}

const QUICK_MENU: { label: string; appId: AppId }[] = [
  { label: "Projects", appId: "projects" },
  { label: "About", appId: "about" },
  { label: "Terminal", appId: "terminal" },
  { label: "Resume", appId: "resume" },
  { label: "Contact", appId: "contact" },
];

function formatNow() {
  const now = new Date();
  const dateStr = now.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
  const timeStr = now.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
  return `${dateStr}  ${timeStr}`;
}

function subscribeClock(callback: () => void) {
  const timer = setInterval(callback, 15_000);
  return () => clearInterval(timer);
}

export default function MenuBar({
  theme,
  activeApp,
  catEnabled,
  onToggleTheme,
  onOpenApp,
  onResetLayout,
  onCloseAll,
  onToggleCat,
}: MenuBarProps) {
  const { profile } = usePortfolio();
  const clockText = useSyncExternalStore(
    subscribeClock,
    formatNow,
    () => "Sun, 13 Dec  3:30 PM"
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("mousedown", handleClickOutside);
    return () => window.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isDark = theme === "dark";

  return (
    <header
      className={`fixed top-0 inset-x-0 h-8 px-3 md:px-4 z-[9000] flex items-center justify-between text-[12px] font-medium backdrop-blur-2xl transition-colors duration-300 border-b ${
        isDark
          ? "bg-black/45 text-white/92 border-white/10"
          : "bg-white/65 text-slate-900 border-slate-900/8"
      }`}
    >
      {/* Left: Brand & App Menu */}
      <div className="flex items-center gap-1" ref={menuRef}>
        <div className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`os-focus flex items-center gap-2 px-2 py-0.5 rounded-md transition-colors cursor-pointer ${
              menuOpen
                ? isDark
                  ? "bg-white/15"
                  : "bg-slate-900/10"
                : isDark
                  ? "hover:bg-white/10"
                  : "hover:bg-slate-900/6"
            }`}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
          >
            <span
              className={`w-4 h-4 rounded-[5px] flex items-center justify-center text-[9px] font-extrabold tracking-tight ${
                isDark
                  ? "bg-white text-slate-950"
                  : "bg-slate-900 text-white"
              }`}
            >
              DF
            </span>
            <span className="font-semibold tracking-[-0.01em]">
              {profile.name}
            </span>
          </button>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -4, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.98 }}
                transition={{ duration: 0.14 }}
                role="menu"
                className={`absolute left-0 top-full mt-1.5 w-56 rounded-xl p-1.5 backdrop-blur-2xl border shadow-2xl ${
                  isDark
                    ? "bg-[#171921]/95 border-white/14 text-slate-100"
                    : "bg-white/95 border-slate-900/12 text-slate-800"
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    onOpenApp("about");
                    setMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-left text-[12px] cursor-pointer transition-colors ${
                    isDark ? "hover:bg-blue-600 hover:text-white" : "hover:bg-blue-600 hover:text-white"
                  }`}
                >
                  <Sparkles size={13} />
                  <span>About Me</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onOpenApp("projects");
                    setMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-left text-[12px] cursor-pointer transition-colors hover:bg-blue-600 hover:text-white"
                >
                  <LayoutGrid size={13} />
                  <span>View Projects</span>
                </button>

                <div
                  className={`my-1.5 h-px ${
                    isDark ? "bg-white/10" : "bg-slate-900/10"
                  }`}
                />

                <button
                  type="button"
                  onClick={() => {
                    onToggleTheme();
                    setMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-left text-[12px] cursor-pointer transition-colors hover:bg-blue-600 hover:text-white"
                >
                  <span className="flex items-center gap-2.5">
                    {isDark ? <Sun size={13} /> : <Moon size={13} />}
                    Switch to {isDark ? "Light" : "Dark"} Mode
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onToggleCat();
                    setMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-left text-[12px] cursor-pointer transition-colors hover:bg-blue-600 hover:text-white"
                >
                  <span>Desktop Cat Companion</span>
                  <span className="text-[10px] opacity-75">
                    {catEnabled ? "ON" : "OFF"}
                  </span>
                </button>

                <div
                  className={`my-1.5 h-px ${
                    isDark ? "bg-white/10" : "bg-slate-900/10"
                  }`}
                />

                <button
                  type="button"
                  onClick={() => {
                    onResetLayout();
                    setMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-left text-[12px] cursor-pointer transition-colors hover:bg-blue-600 hover:text-white"
                >
                  <RotateCcw size={13} />
                  <span>Clean Up Desktop Icons</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onCloseAll();
                    setMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-left text-[12px] cursor-pointer transition-colors hover:bg-blue-600 hover:text-white"
                >
                  <X size={13} />
                  <span>Close All Windows</span>
                </button>

                <div
                  className={`my-1.5 h-px ${
                    isDark ? "bg-white/10" : "bg-slate-900/10"
                  }`}
                />

                <Link
                  href="/admin"
                  onClick={() => setMenuOpen(false)}
                  className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-left text-[12px] cursor-pointer transition-colors hover:bg-blue-600 hover:text-white"
                >
                  <SlidersHorizontal size={13} />
                  <span>Backoffice CMS</span>
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <nav
          aria-label="Desktop quick menu"
          className="hidden md:flex items-center gap-0.5 ml-1"
        >
          {QUICK_MENU.map((item) => {
            const isActive = activeApp === item.appId;
            return (
              <button
                key={item.appId}
                type="button"
                onClick={() => onOpenApp(item.appId)}
                className={`os-focus px-2.5 py-0.5 rounded-md transition-colors cursor-pointer ${
                  isActive
                    ? isDark
                      ? "bg-white/16 text-white"
                      : "bg-slate-900/10 text-slate-950 font-semibold"
                    : isDark
                      ? "text-white/75 hover:bg-white/10 hover:text-white"
                      : "text-slate-700 hover:bg-slate-900/6 hover:text-slate-950"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Right: Socials, Theme Switch, Live Date & Time */}
      <div className="flex items-center gap-2.5 md:gap-3">
        <div className="hidden sm:flex items-center gap-1.5">
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className={`os-focus p-1 rounded transition-colors ${
              isDark
                ? "text-white/75 hover:text-white hover:bg-white/10"
                : "text-slate-600 hover:text-slate-950 hover:bg-slate-900/8"
            }`}
          >
            <Linkedin size={13} strokeWidth={2} />
          </a>
          <a
            href={profile.socials.dribbble}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Dribbble"
            className={`os-focus p-1 rounded transition-colors ${
              isDark
                ? "text-white/75 hover:text-white hover:bg-white/10"
                : "text-slate-600 hover:text-slate-950 hover:bg-slate-900/8"
            }`}
          >
            <Dribbble size={13} strokeWidth={2} />
          </a>
          <a
            href={profile.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className={`os-focus p-1 rounded transition-colors ${
              isDark
                ? "text-white/75 hover:text-white hover:bg-white/10"
                : "text-slate-600 hover:text-slate-950 hover:bg-slate-900/8"
            }`}
          >
            <Instagram size={13} strokeWidth={2} />
          </a>
        </div>

        <span
          className={`hidden sm:inline-block h-3.5 w-px ${
            isDark ? "bg-white/18" : "bg-slate-900/15"
          }`}
        />

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
          className={`os-focus p-1.5 min-w-[26px] min-h-[26px] flex items-center justify-center rounded transition-colors cursor-pointer ${
            isDark
              ? "text-white/85 hover:text-white hover:bg-white/10"
              : "text-slate-700 hover:text-slate-950 hover:bg-slate-900/8"
          }`}
        >
          {isDark ? <Sun size={13} aria-hidden="true" /> : <Moon size={13} aria-hidden="true" />}
        </button>

        <span className="tabular-nums text-[11.5px] font-medium tracking-[-0.01em] whitespace-nowrap">
          {clockText || "Sun, 13 Dec  3:30 PM"}
        </span>
      </div>
    </header>
  );
}
