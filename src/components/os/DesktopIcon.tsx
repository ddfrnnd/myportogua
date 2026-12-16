"use client";

import React, { useEffect, useRef, useState } from "react";
import { DesktopItemConfig, ThemeMode } from "@/types/os";
import ProjectImage from "@/components/ui/ProjectImage";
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
  onPrefetch?: () => void;
  onActivate: () => void;
}

/** Miniature PDF resume paper preview */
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
  onPrefetch,
  onActivate,
}: DesktopIconProps) {
  const elRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef({ x: 0, y: 0 });
  const dragStartRef = useRef<{
    pointerId: number;
    clientX: number;
    clientY: number;
    originX: number;
    originY: number;
    minX: number;
    maxX: number;
    minY: number;
    maxY: number;
  } | null>(null);
  const wasDraggedRef = useRef(false);
  const [dragging, setDragging] = useState(false);
  const isDark = theme === "dark";

  // Reset dragged position whenever layoutKey increments (Reset Layout / viewport change)
  useEffect(() => {
    offsetRef.current = { x: 0, y: 0 };
    if (elRef.current) {
      elRef.current.style.transform = "";
    }
  }, [layoutKey]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    onSelect();
    wasDraggedRef.current = false;

    const el = elRef.current;
    const container = dragConstraints.current;
    let minX = -2000;
    let maxX = 2000;
    let minY = -2000;
    let maxY = 2000;

    if (el && container) {
      const cRect = container.getBoundingClientRect();
      const eRect = el.getBoundingClientRect();
      const baseLeft = eRect.left - offsetRef.current.x;
      const baseTop = eRect.top - offsetRef.current.y;
      minX = cRect.left + 8 - baseLeft;
      maxX = cRect.right - eRect.width - 8 - baseLeft;
      minY = cRect.top + 8 - baseTop;
      maxY = cRect.bottom - eRect.height - 8 - baseTop;
    }

    dragStartRef.current = {
      pointerId: e.pointerId,
      clientX: e.clientX,
      clientY: e.clientY,
      originX: offsetRef.current.x,
      originY: offsetRef.current.y,
      minX,
      maxX,
      minY,
      maxY,
    };

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore pointer capture failure
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = dragStartRef.current;
    if (!start || start.pointerId !== e.pointerId) return;
    const dx = e.clientX - start.clientX;
    const dy = e.clientY - start.clientY;
    if (!wasDraggedRef.current && Math.hypot(dx, dy) < 6) return;

    if (!wasDraggedRef.current) {
      wasDraggedRef.current = true;
      setDragging(true);
    }

    const nextX = Math.min(start.maxX, Math.max(start.minX, start.originX + dx));
    const nextY = Math.min(start.maxY, Math.max(start.minY, start.originY + dy));
    offsetRef.current = { x: nextX, y: nextY };
    if (elRef.current) {
      elRef.current.style.transform = `translate3d(${nextX}px, ${nextY}px, 0)`;
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = dragStartRef.current;
    if (!start || start.pointerId !== e.pointerId) return;
    dragStartRef.current = null;

    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // ignore
    }

    if (wasDraggedRef.current) {
      setDragging(false);
      if (elRef.current) {
        const { x, y } = offsetRef.current;
        elRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
    } else {
      onActivate();
    }
  };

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
    <div
      ref={elRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerEnter={onPrefetch}
      onFocus={onPrefetch}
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
      className={`os-focus absolute cursor-grab active:cursor-grabbing group rounded-xl p-1.5 touch-none ${
        dragging ? "z-[35]" : "z-10"
      }`}
    >
      {/* Separate interaction layer so drag translate3d never overrides hover/active/settle transforms */}
      <div
        className={`flex flex-col items-center gap-1.5 will-change-transform transition-transform duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
          dragging
            ? "scale-[1.04]"
            : "group-hover:scale-[1.04] group-hover:-translate-y-0.5 group-active:scale-[0.97]"
        }`}
      >
        {item.kind === "project" && item.thumbnail ? (
          /* Desktop project preview thumbnail — hugs natural image proportions */
          <div
            className={`relative rounded-[8px] overflow-hidden inline-flex items-center justify-center ${
              isDark ? "bg-[#151720]" : "bg-white"
            } ${
              isSelected
                ? "ring-[2.5px] ring-[#007AFF] shadow-[0_14px_30px_rgba(15,23,42,0.34)]"
                : isDark
                  ? "ring-1 ring-white/22 shadow-[0_14px_28px_-6px_rgba(2,6,23,0.68)] group-hover:ring-white/45"
                  : "ring-1 ring-slate-900/10 shadow-[0_12px_26px_-8px_rgba(15,23,42,0.24)] group-hover:ring-slate-900/20"
            }`}
          >
            <ProjectImage
              src={item.thumbnail}
              alt={item.label}
              sizes="160px"
              quality={75}
              className="block w-auto h-auto max-w-[122px] max-h-[92px] xl:max-w-[136px] xl:max-h-[102px] transition-transform duration-150 group-hover:scale-[1.03]"
              draggable={false}
            />
          </div>
        ) : item.iconKey === "resume" ? (
          <div
            className={`rounded-[7px] ${
              isSelected ? "ring-[2.5px] ring-[#007AFF]" : ""
            }`}
          >
            <ResumeDocumentThumbnail />
          </div>
        ) : (
          /* Glossy app icon */
          <div
            className={`w-[56px] h-[56px] xl:w-[62px] xl:h-[62px] ${
              item.iconKey === "music" || item.iconKey === "github"
                ? "rounded-full"
                : "rounded-[15px]"
            } ${
              isSelected
                ? "ring-[2.5px] ring-[#007AFF] shadow-[0_14px_28px_rgba(15,23,42,0.35)]"
                : isDark
                  ? "shadow-[0_14px_26px_-6px_rgba(2,6,23,0.65)]"
                  : "shadow-[0_12px_24px_-8px_rgba(15,23,42,0.25)]"
            }`}
          >
            {renderAppIcon()}
          </div>
        )}

        {/* High-legibility Finder file label */}
        <span
          className={`px-2 py-0.5 rounded-[6px] text-[11.5px] font-semibold tracking-[-0.01em] leading-tight text-center max-w-[138px] truncate transition-colors duration-150 ${
            isSelected
              ? "bg-[#007AFF] text-white shadow-sm"
              : isDark
                ? "text-white desktop-label-dark group-hover:bg-white/14"
                : "text-slate-900 bg-white/80 ring-1 ring-slate-900/[0.06] shadow-[0_1px_4px_rgba(15,23,42,0.08)] group-hover:bg-white/95"
          }`}
        >
          {item.label}
        </span>
      </div>
    </div>
  );
}
