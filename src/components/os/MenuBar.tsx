"use client";

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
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
  viewportMode?: "ssr" | "desktop" | "mobile";
  activeApp: AppId | null;
  catEnabled: boolean;
  onToggleTheme: () => void;
  onOpenApp: (id: AppId) => void;
  onPrefetchApp?: (id: AppId) => void;
  onResetLayout: () => void;
  onCloseAll: () => void;
  onToggleCat: () => void;
}

const QUICK_MENU: { label: string; appId: AppId }[] = [
  { label: "Project Explore", appId: "gallery" },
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
  viewportMode = "ssr",
  activeApp,
  catEnabled,
  onToggleTheme,
  onOpenApp,
  onPrefetchApp,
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
  const [menuPhase, setMenuPhase] = useState<"closed" | "open" | "closing">("closed");
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const menuOpen = menuPhase === "open";
  const menuMounted = menuPhase !== "closed";

  const closeMenu = useCallback((restoreFocus = false) => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setMenuPhase((curr) => {
      if (curr === "closed") return curr;
      closeTimerRef.current = window.setTimeout(() => {
        setMenuPhase("closed");
        closeTimerRef.current = null;
      }, 110);
      return "closing";
    });
    if (restoreFocus) {
      triggerRef.current?.focus();
    }
  }, []);

  const toggleMenu = useCallback(() => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setMenuPhase((curr) => {
      if (curr === "open") {
        closeTimerRef.current = window.setTimeout(() => {
          setMenuPhase("closed");
          closeTimerRef.current = null;
        }, 110);
        return "closing";
      }
      return "open";
    });
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        closeMenu();
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        closeMenu(true);
        return;
      }
      if (
        e.key === "ArrowDown" ||
        e.key === "ArrowUp" ||
        e.key === "Home" ||
        e.key === "End"
      ) {
        const items = dropdownRef.current?.querySelectorAll<HTMLElement>(
          '[role="menuitem"]'
        );
        if (!items || items.length === 0) return;
        e.preventDefault();
        const activeIdx = Array.from(items).indexOf(
          document.activeElement as HTMLElement
        );
        let nextIdx = 0;
        if (e.key === "ArrowDown") {
          nextIdx = activeIdx < 0 ? 0 : (activeIdx + 1) % items.length;
        } else if (e.key === "ArrowUp") {
          nextIdx =
            activeIdx <= 0 ? items.length - 1 : (activeIdx - 1) % items.length;
        } else if (e.key === "End") {
          nextIdx = items.length - 1;
        }
        items[nextIdx]?.focus();
      }
    };
    window.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown, true);
    return () => {
      window.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown, true);
    };
  }, [menuOpen, closeMenu]);

  const isDark = theme === "dark";
  const barHeightClass =
    viewportMode === "desktop"
      ? "h-8 px-4"
      : viewportMode === "mobile"
        ? "h-10 px-3"
        : "h-10 lg:h-8 px-3 lg:px-4";
  const quickMenuClass =
    viewportMode === "desktop"
      ? "flex"
      : viewportMode === "mobile"
        ? "hidden"
        : "hidden lg:flex";
  const themeBtnSizeClass =
    viewportMode === "desktop"
      ? "p-1.5 min-w-[32px] min-h-[32px]"
      : viewportMode === "mobile"
        ? "p-2 min-w-[36px] min-h-[36px]"
        : "p-2 lg:p-1.5 min-w-[36px] min-h-[36px] lg:min-w-[32px] lg:min-h-[32px]";

  const mobileAppOpen = viewportMode === "mobile" && activeApp !== null;

  return (
    <header
      className={`fixed top-0 inset-x-0 ${barHeightClass} z-[9000] flex items-center justify-between text-[12px] font-medium transition-colors duration-200 border-b ${
        mobileAppOpen
          ? isDark
            ? "bg-[#15171E] text-white/95 border-white/10"
            : "bg-[#F5F6F8] text-slate-900 border-slate-900/8"
          : isDark
            ? "backdrop-blur-md lg:backdrop-blur-2xl bg-black/45 text-white/92 border-white/10"
            : "backdrop-blur-md lg:backdrop-blur-2xl bg-white/65 text-slate-900 border-slate-900/8"
      }`}
    >
      {/* Left: Brand & App Menu */}
      <div className="flex items-center gap-1 h-full" ref={menuRef}>
        <div className="relative h-full flex items-center">
          <button
            ref={triggerRef}
            type="button"
            onClick={toggleMenu}
            className={`os-focus flex items-center gap-2 px-2 h-full min-h-[34px] md:min-h-[32px] rounded-md transition-[background-color,transform] duration-150 active:scale-[0.98] cursor-pointer ${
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

          {menuMounted && (
            <div
              ref={dropdownRef}
              role="menu"
              className={`absolute left-0 top-full mt-1.5 w-56 rounded-xl p-1.5 backdrop-blur-2xl border ${
                menuPhase === "closing"
                  ? "opacity-0 pointer-events-none transition-opacity duration-100 ease-in"
                  : "opacity-100"
              } ${
                isDark
                  ? "bg-[#171921]/95 border-white/14 text-slate-100 shadow-[0_24px_48px_-12px_rgba(2,6,23,0.78),0_8px_20px_-6px_rgba(2,6,23,0.5)]"
                  : "bg-white/95 border-slate-900/12 text-slate-800 shadow-[0_20px_44px_-12px_rgba(15,23,42,0.22),0_6px_16px_-4px_rgba(15,23,42,0.1)]"
              }`}
            >
              <button
                type="button"
                role="menuitem"
                onPointerEnter={() => onPrefetchApp?.("about")}
                onClick={() => {
                  onOpenApp("about");
                  closeMenu();
                }}
                className="os-focus w-full flex items-center gap-2.5 px-2.5 min-h-[32px] py-1.5 rounded-lg text-left text-[12px] cursor-pointer transition-colors duration-100 hover:bg-blue-600 hover:text-white"
              >
                <Sparkles size={13} aria-hidden="true" />
                <span>About Me</span>
              </button>
              <button
                type="button"
                role="menuitem"
                onPointerEnter={() => onPrefetchApp?.("gallery")}
                onClick={() => {
                  onOpenApp("gallery");
                  closeMenu();
                }}
                className="os-focus w-full flex items-center gap-2.5 px-2.5 min-h-[32px] py-1.5 rounded-lg text-left text-[12px] cursor-pointer transition-colors duration-100 hover:bg-blue-600 hover:text-white"
              >
                <LayoutGrid size={13} aria-hidden="true" />
                <span>Project Explore</span>
              </button>

              <div
                className={`my-1.5 h-px ${
                  isDark ? "bg-white/10" : "bg-slate-900/10"
                }`}
              />

              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  onToggleTheme();
                  closeMenu();
                }}
                className="os-focus w-full flex items-center justify-between px-2.5 min-h-[32px] py-1.5 rounded-lg text-left text-[12px] cursor-pointer transition-colors duration-100 hover:bg-blue-600 hover:text-white"
              >
                <span className="flex items-center gap-2.5">
                  {isDark ? (
                    <Sun size={13} aria-hidden="true" />
                  ) : (
                    <Moon size={13} aria-hidden="true" />
                  )}
                  Switch to {isDark ? "Light" : "Dark"} Mode
                </span>
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  onToggleCat();
                  closeMenu();
                }}
                className="os-focus w-full flex items-center justify-between px-2.5 min-h-[32px] py-1.5 rounded-lg text-left text-[12px] cursor-pointer transition-colors duration-100 hover:bg-blue-600 hover:text-white"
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
                role="menuitem"
                onClick={() => {
                  onResetLayout();
                  closeMenu();
                }}
                className="os-focus w-full flex items-center gap-2.5 px-2.5 min-h-[32px] py-1.5 rounded-lg text-left text-[12px] cursor-pointer transition-colors duration-100 hover:bg-blue-600 hover:text-white"
              >
                <RotateCcw size={13} aria-hidden="true" />
                <span>Clean Up Desktop Icons</span>
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  onCloseAll();
                  closeMenu();
                }}
                className="os-focus w-full flex items-center gap-2.5 px-2.5 min-h-[32px] py-1.5 rounded-lg text-left text-[12px] cursor-pointer transition-colors duration-100 hover:bg-blue-600 hover:text-white"
              >
                <X size={13} aria-hidden="true" />
                <span>Close All Windows</span>
              </button>

              <div
                className={`my-1.5 h-px ${
                  isDark ? "bg-white/10" : "bg-slate-900/10"
                }`}
              />

              <Link
                href="/admin"
                role="menuitem"
                onClick={() => closeMenu()}
                className="os-focus w-full flex items-center gap-2.5 px-2.5 min-h-[32px] py-1.5 rounded-lg text-left text-[12px] cursor-pointer transition-colors duration-100 hover:bg-blue-600 hover:text-white"
              >
                <SlidersHorizontal size={13} aria-hidden="true" />
                <span>Backoffice CMS</span>
              </Link>
            </div>
          )}
        </div>

        <nav
          aria-label="Desktop quick menu"
          className={`${quickMenuClass} items-center gap-0.5 ml-1 h-full`}
        >
          {QUICK_MENU.map((item) => {
            const isActive = activeApp === item.appId;
            return (
              <button
                key={item.appId}
                type="button"
                onClick={() => onOpenApp(item.appId)}
                onPointerEnter={() => onPrefetchApp?.(item.appId)}
                onFocus={() => onPrefetchApp?.(item.appId)}
                className={`os-focus h-8 px-2.5 rounded-md transition-[background-color,color,transform] duration-150 active:scale-[0.97] cursor-pointer ${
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
      <div className="flex items-center gap-1.5 md:gap-2 h-full">
        <div className="hidden sm:flex items-center gap-0.5 h-full">
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className={`os-focus w-8 h-8 flex items-center justify-center rounded-md transition-[background-color,color,transform] duration-150 active:scale-[0.95] ${
              isDark
                ? "text-white/75 hover:text-white hover:bg-white/10"
                : "text-slate-600 hover:text-slate-950 hover:bg-slate-900/8"
            }`}
          >
            <Linkedin size={13} strokeWidth={2} aria-hidden="true" />
          </a>
          <a
            href={profile.socials.dribbble}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Dribbble"
            className={`os-focus w-8 h-8 flex items-center justify-center rounded-md transition-[background-color,color,transform] duration-150 active:scale-[0.95] ${
              isDark
                ? "text-white/75 hover:text-white hover:bg-white/10"
                : "text-slate-600 hover:text-slate-950 hover:bg-slate-900/8"
            }`}
          >
            <Dribbble size={13} strokeWidth={2} aria-hidden="true" />
          </a>
          <a
            href={profile.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className={`os-focus w-8 h-8 flex items-center justify-center rounded-md transition-[background-color,color,transform] duration-150 active:scale-[0.95] ${
              isDark
                ? "text-white/75 hover:text-white hover:bg-white/10"
                : "text-slate-600 hover:text-slate-950 hover:bg-slate-900/8"
            }`}
          >
            <Instagram size={13} strokeWidth={2} aria-hidden="true" />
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
          className={`os-focus ${themeBtnSizeClass} flex items-center justify-center rounded-md transition-[background-color,transform] duration-150 active:scale-95 cursor-pointer ${
            isDark
              ? "text-white/85 hover:text-white hover:bg-white/10"
              : "text-slate-700 hover:text-slate-950 hover:bg-slate-900/8"
          }`}
        >
          {isDark ? (
            <Sun size={15} className="lg:w-[13px] lg:h-[13px]" aria-hidden="true" />
          ) : (
            <Moon size={15} className="lg:w-[13px] lg:h-[13px]" aria-hidden="true" />
          )}
        </button>

        <span className="tabular-nums text-[11.5px] font-medium tracking-[-0.01em] whitespace-nowrap min-w-[118px] text-right">
          {clockText || "Sun, 13 Dec  3:30 PM"}
        </span>
      </div>
    </header>
  );
}
