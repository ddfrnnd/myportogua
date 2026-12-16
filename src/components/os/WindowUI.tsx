"use client";

import React from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { ThemeMode } from "@/types/os";

/** Segmented pill tab bar used inside application windows */
export function WindowTabBar<T extends string>({
  tabs,
  activeTab,
  onSelect,
  theme,
  layoutGroupId,
  onAddClick,
  addLabel = "Add tab",
}: {
  tabs: { id: T; label: string }[];
  activeTab: T;
  onSelect: (id: T) => void;
  theme: ThemeMode;
  layoutGroupId: string;
  onAddClick?: () => void;
  addLabel?: string;
}) {
  const isDark = theme === "dark";

  return (
    <div className="flex items-center gap-2 px-2.5 pt-2.5 lg:pt-0 pb-2 flex-shrink-0">
      <div
        role="tablist"
        className={`flex-1 min-w-0 flex items-center p-[3px] rounded-full overflow-x-auto os-scroll ${
          isDark
            ? "bg-[#2C2D35] ring-1 ring-white/[0.06]"
            : "bg-[#E6E6EA] ring-1 ring-black/[0.04]"
        }`}
      >
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelect(tab.id)}
              className={`os-focus relative flex-1 shrink-0 min-w-fit min-h-[34px] px-3.5 py-1.5 rounded-full text-[12.5px] font-medium tracking-[-0.01em] transition-[color,transform] duration-150 active:scale-[0.98] cursor-pointer whitespace-nowrap ${
                isActive
                  ? isDark
                    ? "text-white font-semibold"
                    : "text-[#1D1D1F] font-semibold"
                  : isDark
                    ? "text-[#A1A1AA] hover:text-white"
                    : "text-[#52525B] hover:text-[#1D1D1F]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId={`window-tab-${layoutGroupId}`}
                  transition={{ type: "spring", stiffness: 500, damping: 36 }}
                  className={`absolute inset-0 rounded-full -z-0 ${
                    isDark
                      ? "bg-[#424450] shadow-[0_1px_3px_rgba(2,6,23,0.45),inset_0_1px_0_rgba(255,255,255,0.1)]"
                      : "bg-white shadow-[0_1px_3px_rgba(15,23,42,0.12),0_0.5px_1px_rgba(15,23,42,0.06)]"
                  }`}
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {onAddClick && (
        <button
          type="button"
          onClick={onAddClick}
          aria-label={addLabel}
          title={addLabel}
          className={`os-focus w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-[background-color,color,transform] duration-150 active:scale-[0.95] cursor-pointer ${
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
    return "os-focus inline-flex items-center justify-center gap-1.5 px-4 min-h-[36px] py-1.5 rounded-[8px] text-[13px] font-semibold tracking-[-0.01em] bg-[#007AFF] hover:bg-[#0069E0] active:bg-[#0058C4] active:scale-[0.98] text-white shadow-[0_1px_2px_rgba(0,122,255,0.38),inset_0_1px_0_rgba(255,255,255,0.22)] transition-[background-color,transform] duration-150 cursor-pointer";
  }
  return isDark
    ? "os-focus inline-flex items-center justify-center gap-1.5 px-4 min-h-[36px] py-1.5 rounded-[8px] text-[13px] font-medium tracking-[-0.01em] bg-[#2D2F38] hover:bg-[#383A46] active:bg-[#252730] active:scale-[0.98] text-slate-100 ring-1 ring-white/10 transition-[background-color,transform] duration-150 cursor-pointer"
    : "os-focus inline-flex items-center justify-center gap-1.5 px-4 min-h-[36px] py-1.5 rounded-[8px] text-[13px] font-medium tracking-[-0.01em] bg-[#EAEAEF] hover:bg-[#DFDFE6] active:bg-[#D5D5DE] active:scale-[0.98] text-[#1D1D1F] transition-[background-color,transform] duration-150 cursor-pointer";
}
