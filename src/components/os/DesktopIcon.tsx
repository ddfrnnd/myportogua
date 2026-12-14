"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { DesktopItemConfig, ThemeMode } from "@/types/os";
import OptimizedImage from "@/components/ui/OptimizedImage";
import {
  AboutProfileIcon,
  GitHubAppIcon,
  PhotosGalleryIcon,
  SpotifyAppIcon,
  TerminalAppIcon,
} from "./MacIcons";

interface DesktopIconProps {
  item: DesktopItemConfig;
  theme: ThemeMode;
  dragConstraints: React.RefObject<HTMLDivElement | null>;
  isSelected: boolean;
  layoutKey: number;
  onSelect: () => void;
  onActivate: () => void;
}

/** Grasio-style miniature macOS PDF resume paper preview */
function ResumeDocumentThumbnail() {
  return (
    <div className="w-[74px] h-[96px] rounded-[6px] bg-white p-2 flex flex-col justify-between text-left select-none overflow-hidden ring-1 ring-black/10 shadow-[0_14px_28px_-8px_rgba(15,23,42,0.28)]">
      <div className="space-y-1">
        <div className="h-1.5 w-10 bg-slate-800 rounded-full mx-auto" />
        <div className="h-1 w-12 bg-slate-300 rounded-full mx-auto" />
        <div className="h-px w-full bg-slate-200 my-1.5" />
        <div className="space-y-1 pt-0.5">
          <div className="h-1 w-7 bg-blue-500/80 rounded-full" />
          <div className="h-1 w-full bg-slate-200 rounded-full" />
          <div className="h-1 w-11/12 bg-slate-200 rounded-full" />
          <div className="h-1 w-9/12 bg-slate-200 rounded-full" />
        </div>
        <div className="space-y-1 pt-1.5">
          <div className="h-1 w-8 bg-slate-700/80 rounded-full" />
          <div className="h-1 w-full bg-slate-200 rounded-full" />
          <div className="h-1 w-10/12 bg-slate-200 rounded-full" />
          <div className="h-1 w-8/12 bg-slate-200 rounded-full" />
        </div>
      </div>
      <div className="flex items-center justify-between pt-1 border-t border-slate-100">
        <span className="text-[6px] font-bold tracking-tight text-slate-400">CV</span>
        <span className="text-[6px] font-semibold text-blue-600">PDF</span>
      </div>
    </div>
  );
}

export default function DesktopIcon({
  item,
  theme,
  dragConstraints,
  isSelected,
  layoutKey,
  onSelect,
  onActivate,
}: DesktopIconProps) {
  const pointerDownPos = useRef<{ x: number; y: number } | null>(null);
  const wasDragged = useRef(false);
  const isDark = theme === "dark";

  const renderAppIcon = () => {
    switch (item.iconKey) {
      case "about":
        return <AboutProfileIcon />;
      case "terminal":
        return <TerminalAppIcon />;
      case "music":
        return <SpotifyAppIcon />;
      case "github":
        return <GitHubAppIcon />;
      case "gallery":
        return <PhotosGalleryIcon />;
      default:
        return <AboutProfileIcon />;
    }
  };

  return (
    <motion.div
      key={`${item.id}-${layoutKey}`}
      drag
      dragConstraints={dragConstraints}
      dragElastic={0.08}
      dragMomentum={false}
      onDragStart={() => {
        wasDragged.current = true;
      }}
      onPointerDown={(e) => {
        pointerDownPos.current = { x: e.clientX, y: e.clientY };
        wasDragged.current = false;
        onSelect();
      }}
      onPointerUp={(e) => {
        if (!pointerDownPos.current) return;
        const dx = Math.abs(e.clientX - pointerDownPos.current.x);
        const dy = Math.abs(e.clientY - pointerDownPos.current.y);
        if (dx < 6 && dy < 6 && !wasDragged.current) {
          onActivate();
        }
        pointerDownPos.current = null;
      }}
      whileHover={{ scale: 1.05, y: -2 }}
      whileDrag={{ scale: 1.07, zIndex: 35 }}
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
      style={{
        left: `${item.xPct}%`,
        top: `${item.yPct}%`,
      }}
      role="button"
      tabIndex={0}
      aria-label={`Open ${item.label}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onActivate();
        }
      }}
      className="os-focus absolute flex flex-col items-center gap-1.5 cursor-grab active:cursor-grabbing group z-10 rounded-xl p-1.5"
    >
      {item.kind === "project" && item.thumbnail ? (
        /* Authentic Grasio-style macOS Preview desktop file thumbnail */
        <div
          className={`relative w-[124px] h-[80px] rounded-[8px] overflow-hidden bg-white transition-all duration-200 ${
            isSelected
              ? "ring-[2.5px] ring-[#007AFF] shadow-[0_14px_30px_rgba(0,0,0,0.34)]"
              : isDark
                ? "ring-1 ring-white/22 shadow-[0_14px_28px_-6px_rgba(0,0,0,0.68)] group-hover:ring-white/45"
                : "ring-1 ring-black/10 shadow-[0_12px_26px_-8px_rgba(15,23,42,0.24)] group-hover:ring-black/20"
          }`}
        >
          <OptimizedImage
            src={item.thumbnail}
            alt={item.label}
            sizes="140px"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            draggable={false}
          />
        </div>
      ) : item.iconKey === "resume" ? (
        <div
          className={`rounded-[7px] transition-all duration-200 ${
            isSelected ? "ring-[2.5px] ring-[#007AFF]" : ""
          }`}
        >
          <ResumeDocumentThumbnail />
        </div>
      ) : (
        /* Authentic macOS / iOS glossy app icon */
        <div
          className={`w-[62px] h-[62px] ${
            item.iconKey === "music" || item.iconKey === "github"
              ? "rounded-full"
              : "rounded-[15px]"
          } transition-all duration-200 ${
            isSelected
              ? "ring-[2.5px] ring-[#007AFF] shadow-[0_14px_28px_rgba(0,0,0,0.35)]"
              : isDark
                ? "shadow-[0_14px_26px_-6px_rgba(0,0,0,0.65)]"
                : "shadow-[0_12px_24px_-8px_rgba(15,23,42,0.25)]"
          }`}
        >
          {renderAppIcon()}
        </div>
      )}

      {/* High-legibility macOS Finder file label */}
      <span
        className={`px-2 py-0.5 rounded-[6px] text-[11.5px] font-semibold tracking-[-0.01em] leading-tight text-center max-w-[138px] truncate transition-colors ${
          isSelected
            ? "bg-[#007AFF] text-white shadow-sm"
            : isDark
              ? "text-white desktop-label-dark group-hover:bg-white/14"
              : "text-slate-900 bg-white/80 ring-1 ring-black/[0.06] shadow-[0_1px_4px_rgba(0,0,0,0.08)] group-hover:bg-white/95"
        }`}
      >
        {item.label}
      </span>
    </motion.div>
  );
}
