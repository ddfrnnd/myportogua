"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { Plus } from "lucide-react";
import { ThemeMode } from "@/types/os";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const PILL_TRANSITION =
  "transform 280ms cubic-bezier(0.32, 0.72, 0, 1), width 280ms cubic-bezier(0.32, 0.72, 0, 1), opacity 140ms ease-out";

/**
 * Segmented pill tab bar used inside application windows.
 * Uses a single persistent GPU-composited sliding pill inside an inner `w-max`
 * track so horizontal scrolling on mobile (even with 15+ tabs) never clips,
 * jitters, or fights React renders.
 */
export function WindowTabBar<T extends string>({
  tabs,
  activeTab,
  onSelect,
  theme,
  layoutGroupId,
  onAddClick,
  addLabel = "Add tab",
}: {
  tabs: { id: T; label: string; badge?: string | number }[];
  activeTab: T;
  onSelect: (id: T) => void;
  theme: ThemeMode;
  layoutGroupId: string;
  onAddClick?: () => void;
  addLabel?: string;
}) {
  const isDark = theme === "dark";
  const scrollRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const tabRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const positionedRef = useRef(false);
  const prevActiveRef = useRef<T>(activeTab);

  const syncPill = useCallback(
    (animate: boolean) => {
      const pill = pillRef.current;
      const btn = tabRefs.current.get(activeTab);
      if (!pill || !btn) return;
      const left = btn.offsetLeft;
      const width = btn.offsetWidth;
      if (width <= 0) return;

      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const shouldAnimate = animate && positionedRef.current && !reduced;

      pill.style.transition = shouldAnimate ? PILL_TRANSITION : "none";
      pill.style.transform = `translate3d(${left}px, 0, 0)`;
      pill.style.width = `${width}px`;
      pill.style.opacity = "1";
      positionedRef.current = true;
    },
    [activeTab]
  );

  // Sync sliding pill before paint on activeTab or tab list changes
  useIsomorphicLayoutEffect(() => {
    const changed = prevActiveRef.current !== activeTab;
    prevActiveRef.current = activeTab;
    syncPill(changed);

    // Smoothly center the selected tab if the tablist overflows horizontally on mobile
    if (changed) {
      const list = scrollRef.current;
      const btn = tabRefs.current.get(activeTab);
      if (list && btn && list.scrollWidth > list.clientWidth + 2) {
        const targetLeft =
          btn.offsetLeft - (list.clientWidth - btn.offsetWidth) / 2;
        const maxScroll = list.scrollWidth - list.clientWidth;
        const clamped = Math.max(0, Math.min(maxScroll, targetLeft));
        const reduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        list.scrollTo({
          left: clamped,
          behavior: reduced ? "auto" : "smooth",
        });
      }
    }
  }, [activeTab, tabs, syncPill]);

  // Keep pill aligned across viewport resizes, orientation flips, and late webfont swaps
  useEffect(() => {
    const track = trackRef.current;
    const scroller = scrollRef.current;
    if (!track && !scroller) return;

    const ro = new ResizeObserver(() => syncPill(false));
    if (track) ro.observe(track);
    if (scroller) ro.observe(scroller);

    let cancelled = false;
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) syncPill(false);
      });
    }

    return () => {
      cancelled = true;
      ro.disconnect();
    };
  }, [syncPill]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (tabs.length <= 1) return;
    const currIdx = tabs.findIndex((t) => t.id === activeTab);
    if (currIdx < 0) return;

    let nextIdx = -1;
    if (e.key === "ArrowRight") nextIdx = (currIdx + 1) % tabs.length;
    else if (e.key === "ArrowLeft")
      nextIdx = (currIdx - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = tabs.length - 1;

    if (nextIdx >= 0 && tabs[nextIdx]) {
      e.preventDefault();
      const nextId = tabs[nextIdx].id;
      onSelect(nextId);
      tabRefs.current.get(nextId)?.focus();
    }
  };

  return (
    <div
      data-tab-group={layoutGroupId}
      className="flex items-center gap-2 px-2.5 pt-2.5 lg:pt-0 pb-2 flex-shrink-0"
    >
      <div
        ref={scrollRef}
        className={`flex-1 min-w-0 rounded-full overflow-x-auto no-scrollbar touch-pan-x ${
          isDark
            ? "bg-[#2C2D35] ring-1 ring-white/[0.06]"
            : "bg-[#E6E6EA] ring-1 ring-black/[0.04]"
        }`}
      >
        <div
          ref={trackRef}
          role="tablist"
          onKeyDown={handleKeyDown}
          className="relative flex items-center min-w-full w-max p-[3px]"
        >
          {/* Persistent GPU-composited sliding pill inside full-width inner track */}
          <span
            ref={pillRef}
            aria-hidden="true"
            style={{
              opacity: 0,
              willChange: "transform, width",
            }}
            className={`pointer-events-none absolute left-0 top-[3px] bottom-[3px] rounded-full z-0 ${
              isDark
                ? "bg-[#424450] shadow-[0_1px_3px_rgba(2,6,23,0.45),inset_0_1px_0_rgba(255,255,255,0.1)]"
                : "bg-white shadow-[0_1px_3px_rgba(15,23,42,0.12),0_0.5px_1px_rgba(15,23,42,0.06)]"
            }`}
          />

          {tabs.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  if (el) tabRefs.current.set(tab.id, el);
                  else tabRefs.current.delete(tab.id);
                }}
                type="button"
                role="tab"
                aria-selected={isActive}
                tabIndex={isActive ? 0 : -1}
                onClick={() => onSelect(tab.id)}
                className={`os-focus relative z-10 flex-1 shrink-0 min-w-fit min-h-[34px] px-3.5 py-1.5 rounded-full text-[12.5px] tracking-[-0.01em] transition-[color,opacity] duration-200 cursor-pointer whitespace-nowrap touch-manipulation [-webkit-tap-highlight-color:transparent] inline-flex items-center justify-center gap-1.5 ${
                  isActive
                    ? isDark
                      ? "text-white"
                      : "text-[#1D1D1F]"
                    : isDark
                      ? "text-[#A1A1AA] hover:text-white active:opacity-70"
                      : "text-[#52525B] hover:text-[#1D1D1F] active:opacity-70"
                }`}
              >
                {/* Reserve semibold width invisibly so switching tabs never shifts sibling labels */}
                <span className="inline-grid place-items-center">
                  <span
                    aria-hidden="true"
                    className="col-start-1 row-start-1 invisible font-semibold select-none"
                  >
                    {tab.label}
                  </span>
                  <span
                    className={`col-start-1 row-start-1 ${
                      isActive ? "font-semibold" : "font-medium"
                    }`}
                  >
                    {tab.label}
                  </span>
                </span>
                {tab.badge !== undefined && (
                  <span
                    className={`tabular-nums px-1.5 py-0.5 rounded-full text-[10px] font-semibold leading-none transition-colors duration-200 ${
                      isActive
                        ? isDark
                          ? "bg-white/15 text-white"
                          : "bg-slate-900/[0.07] text-[#1D1D1F]"
                        : isDark
                          ? "bg-white/[0.08] text-slate-300"
                          : "bg-black/[0.06] text-[#52525B]"
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {onAddClick && (
        <button
          type="button"
          onClick={onAddClick}
          aria-label={addLabel}
          title={addLabel}
          className={`os-focus w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-[background-color,color,transform] duration-150 active:scale-[0.95] cursor-pointer touch-manipulation ${
            isDark
              ? "bg-[#2C2D35] hover:bg-[#3A3C46] text-slate-300 hover:text-white ring-1 ring-white/[0.07]"
              : "bg-[#E6E6EA] hover:bg-[#DADAE0] text-[#3A3A3C] hover:text-black"
          }`}
        >
          <Plus size={15} strokeWidth={2.1} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

/** Primary Blue (#007AFF) & Neutral Grey (#ECECEF) window action buttons */
export function windowButtonClass(
  variant: "primary" | "secondary",
  theme: ThemeMode
): string {
  const isDark = theme === "dark";
  if (variant === "primary") {
    return "os-focus inline-flex items-center justify-center gap-1.5 px-4 min-h-[36px] py-1.5 rounded-[8px] text-[13px] font-semibold tracking-[-0.01em] bg-[#007AFF] hover:bg-[#0069E0] active:bg-[#0058C4] active:scale-[0.98] text-white shadow-[0_1px_2px_rgba(0,122,255,0.38),inset_0_1px_0_rgba(255,255,255,0.22)] transition-[background-color,transform] duration-150 cursor-pointer touch-manipulation";
  }
  return isDark
    ? "os-focus inline-flex items-center justify-center gap-1.5 px-4 min-h-[36px] py-1.5 rounded-[8px] text-[13px] font-medium tracking-[-0.01em] bg-[#2D2F38] hover:bg-[#383A46] active:bg-[#252730] active:scale-[0.98] text-slate-100 ring-1 ring-white/10 transition-[background-color,transform] duration-150 cursor-pointer touch-manipulation"
    : "os-focus inline-flex items-center justify-center gap-1.5 px-4 min-h-[36px] py-1.5 rounded-[8px] text-[13px] font-medium tracking-[-0.01em] bg-[#EAEAEF] hover:bg-[#DFDFE6] active:bg-[#D5D5DE] active:scale-[0.98] text-[#1D1D1F] transition-[background-color,transform] duration-150 cursor-pointer touch-manipulation";
}
