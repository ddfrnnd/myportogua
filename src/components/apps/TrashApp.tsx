"use client";

import React, { useState } from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { ThemeMode } from "@/types/os";
import { macButtonClass } from "@/components/os/GrasioUI";
import { BrandLogo } from "@/components/ui/BrandLogo";

interface TrashAppProps {
  theme: ThemeMode;
}

export default function TrashApp({ theme }: TrashAppProps) {
  const { trashIdeas } = usePortfolio();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [emptyNotice, setEmptyNotice] = useState(false);
  const isDark = theme === "dark";
  const safeIdx = Math.min(selectedIdx, Math.max(0, trashIdeas.length - 1));
  const selected = trashIdeas[safeIdx];

  if (!selected) {
    return (
      <div className="flex-1 min-h-0 flex items-center justify-center p-6 text-center">
        <p className="text-[13px] opacity-70">Bin of Ideas is completely empty.</p>
      </div>
    );
  }

  return (
    <div className="flex-1 min-h-0 px-2.5 pb-2.5 flex flex-col">
      {/* Inset Rounded Finder Trash Sheet (concentric with 20px window) */}
      <div
        className={`flex-1 min-h-0 rounded-[10px] overflow-hidden border flex flex-col @xl:flex-row ${
          isDark
            ? "bg-[#15161B] border-white/[0.08]"
            : "bg-[#F5F5F7] border-black/[0.06]"
        }`}
      >
        {/* File List */}
        <div
          className={`flex-1 overflow-y-auto os-scroll p-3 space-y-1 border-b @xl:border-b-0 @xl:border-r ${
            isDark ? "border-white/[0.08]" : "border-black/[0.06]"
          }`}
        >
          {trashIdeas.map((item, idx) => {
            const active = idx === safeIdx;
            return (
              <button
                key={`${item.name}-${idx}`}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`os-focus w-full px-3 py-2.5 rounded-[10px] flex items-center justify-between gap-3 text-left transition-[background-color,color,transform] duration-150 active:scale-[0.99] cursor-pointer ${
                  active
                    ? "bg-[#007AFF] text-white shadow-sm"
                    : isDark
                      ? "text-slate-200 hover:bg-white/6"
                      : "text-[#1D1D1F] hover:bg-black/[0.05]"
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <BrandLogo
                    icon={item.icon}
                    name={item.brandName}
                    size={24}
                    theme={active ? "dark" : theme}
                    accent={item.accent}
                  />
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-mono font-medium truncate">
                      {item.name}
                    </p>
                    <p
                      className={`text-[11px] ${
                        active
                          ? "text-white/80"
                          : isDark
                            ? "text-slate-400"
                            : "text-[#636366]"
                      }`}
                    >
                      {item.type} · {item.deletedAt}
                    </p>
                  </div>
                </div>
                <span
                  className={`text-[11px] tabular-nums flex-shrink-0 ${
                    active ? "text-white/85" : "opacity-60"
                  }`}
                >
                  {item.size}
                </span>
              </button>
            );
          })}
        </div>

        {/* Quick Look Inspector */}
        <div
          className={`w-full @xl:w-[240px] @3xl:w-[310px] @5xl:w-[380px] p-4 @3xl:p-5 flex flex-col justify-between gap-4 ${
            isDark ? "bg-[#1B1C22]" : "bg-white"
          }`}
        >
          <div className="space-y-3">
            <BrandLogo
              icon={selected.icon}
              name={selected.brandName}
              size={40}
              theme={theme}
              accent={selected.accent}
            />
            <div>
              <p className="text-[12.5px] font-mono font-semibold break-all">
                {selected.name}
              </p>
              <p
                className={`text-[11px] mt-0.5 tabular-nums ${
                  isDark ? "text-slate-400" : "text-[#636366]"
                }`}
              >
                {selected.type} · {selected.size}
              </p>
            </div>
            <p
              className={`text-[12.5px] leading-relaxed ${
                isDark ? "text-slate-300" : "text-[#48484A]"
              }`}
            >
              {selected.note}
            </p>
          </div>
          <p
            className={`text-[11px] ${
              isDark ? "text-slate-500" : "text-[#8E8E93]"
            }`}
          >
            {emptyNotice
              ? "Too good to permanently delete."
              : "Behind every shipped UI are dozens of explorations."}
          </p>
        </div>
      </div>

      {/* Grasio Bottom-Right Action Row */}
      <div className="pt-2.5 flex items-center justify-between gap-3">
        <span
          className={`tabular-nums text-[11.5px] ${
            isDark ? "text-slate-400" : "text-[#636366]"
          }`}
        >
          {emptyNotice
            ? "Bin protected — keeping these creative sparks!"
            : `${trashIdeas.length} items in Bin of Ideas`}
        </span>
        <button
          type="button"
          onClick={() => setEmptyNotice(true)}
          className={macButtonClass("secondary", theme)}
        >
          Empty Bin
        </button>
      </div>
    </div>
  );
}
