"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useDragControls,
  useIsPresent,
  useMotionValue,
} from "framer-motion";
import { Minus, Plus, X } from "lucide-react";
import { ThemeMode, WindowState } from "@/types/os";

/** Shared AnimatePresence wrapper exported in the same chunk as OSWindow */
export function OSWindowStack({ children }: { children: React.ReactNode }) {
  return <AnimatePresence>{children}</AnimatePresence>;
}

interface OSWindowProps {
  win: WindowState;
  theme: ThemeMode;
  isFocused: boolean;
  dragConstraints: React.RefObject<HTMLDivElement | null>;
  titleIcon?: React.ReactNode;
  headerTitle?: React.ReactNode;
  headerRight?: React.ReactNode;
  children: React.ReactNode;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onToggleMaximize: () => void;
}

export default function OSWindow({
  win,
  theme,
  isFocused,
  dragConstraints,
  titleIcon,
  headerTitle,
  headerRight,
  children,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
}: OSWindowProps) {
  const dragControls = useDragControls();
  const isPresent = useIsPresent();
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const savedDragRef = useRef({ x: 0, y: 0 });
  const prevMaximizedRef = useRef(win.isMaximized);
  const [viewport, setViewport] = useState(() =>
    typeof window !== "undefined"
      ? { w: window.innerWidth, h: window.innerHeight }
      : { w: 1440, h: 900 }
  );
  const isDark = theme === "dark";

  // Reset drag offset to (0, 0) on maximize and restore it cleanly on unmaximize
  useEffect(() => {
    if (win.isMaximized && !prevMaximizedRef.current) {
      savedDragRef.current = { x: dragX.get(), y: dragY.get() };
      dragX.set(0);
      dragY.set(0);
    } else if (!win.isMaximized && prevMaximizedRef.current) {
      dragX.set(savedDragRef.current.x);
      dragY.set(savedDragRef.current.y);
    }
    prevMaximizedRef.current = win.isMaximized;
  }, [win.isMaximized, dragX, dragY]);

  useEffect(() => {
    const update = () =>
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const maxAvailableWidth = Math.max(320, viewport.w - 32);
  const maxAvailableHeight = Math.max(280, viewport.h - 136);
  const clampedWidth = Math.min(win.defaultSize.width, maxAvailableWidth);
  const clampedHeight = Math.min(win.defaultSize.height, maxAvailableHeight);
  const clampedX = Math.min(
    Math.max(16, win.defaultPos.x),
    Math.max(16, viewport.w - clampedWidth - 16)
  );
  const clampedY = Math.min(
    Math.max(40, win.defaultPos.y),
    Math.max(40, viewport.h - clampedHeight - 92)
  );

  return (
    <motion.section
      role="dialog"
      aria-label={win.title}
      aria-hidden={win.isMinimized || undefined}
      drag={!win.isMaximized}
      dragControls={dragControls}
      dragListener={false}
      dragMomentum={false}
      dragElastic={0.04}
      dragConstraints={dragConstraints}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={
        win.isMinimized
          ? { opacity: 0, scale: 0.65, pointerEvents: "none" as const }
          : {
              opacity: 1,
              scale: 1,
              pointerEvents: isPresent ? ("auto" as const) : ("none" as const),
            }
      }
      exit={{
        opacity: 0,
        scale: 0.94,
        pointerEvents: "none" as const,
        transition: { duration: 0.16, ease: "easeIn" },
      }}
      transition={{ type: "spring", stiffness: 400, damping: 32 }}
      onPointerDown={onFocus}
      style={
        win.isMaximized
          ? {
              x: dragX,
              y: dragY,
              zIndex: win.zIndex,
              position: "fixed",
              top: 38,
              left: 12,
              right: 12,
              bottom: 88,
              width: "auto",
              height: "auto",
            }
          : {
              x: dragX,
              y: dragY,
              zIndex: win.zIndex,
              position: "fixed",
              top: clampedY,
              left: clampedX,
              width: clampedWidth,
              height: clampedHeight,
            }
      }
      className={`rounded-[20px] overflow-hidden flex flex-col select-text transition-opacity duration-150 ${
        isDark
          ? "bg-[#1E1F25] text-[#F5F5F7] mac-window-shadow-dark"
          : "bg-white text-[#1D1D1F] mac-window-shadow-light"
      } ${!isFocused && !win.isMinimized ? "opacity-[0.97]" : ""}`}
    >
      {/* Window Titlebar: Traffic Lights + Left-Aligned Title */}
      <div
        onPointerDown={(e) => {
          onFocus();
          if (!win.isMaximized) {
            dragControls.start(e);
          }
        }}
        onDoubleClick={onToggleMaximize}
        className={`h-[42px] px-3.5 flex items-center justify-between gap-3 flex-shrink-0 select-none ${
          win.isMaximized ? "cursor-default" : "cursor-grab active:cursor-grabbing"
        } ${isDark ? "bg-[#1E1F25]" : "bg-white"}`}
      >
        <div className="flex items-center gap-3 min-w-0 flex-1">
          {/* Authentic macOS Traffic Lights with expanded invisible hit area */}
          <div
            className="group/controls flex items-center gap-[9px] flex-shrink-0"
            onPointerDown={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={`Close ${win.title}`}
              className="os-focus relative w-[12px] h-[12px] rounded-full bg-[#FF5F57] ring-[0.5px] ring-slate-950/15 flex items-center justify-center cursor-pointer transition-transform duration-150 active:scale-[0.95] after:content-[''] after:absolute after:-inset-y-[10px] after:-inset-x-[4px] after:rounded-full"
            >
              <X
                size={8}
                strokeWidth={3}
                aria-hidden="true"
                className="text-[#4D0000] opacity-0 group-hover/controls:opacity-100 group-focus-within/controls:opacity-100 transition-opacity duration-150"
              />
            </button>
            <button
              type="button"
              onClick={onMinimize}
              aria-label={`Minimize ${win.title}`}
              className="os-focus relative w-[12px] h-[12px] rounded-full bg-[#FEBC2E] ring-[0.5px] ring-slate-950/15 flex items-center justify-center cursor-pointer transition-transform duration-150 active:scale-[0.95] after:content-[''] after:absolute after:-inset-y-[10px] after:-inset-x-[4px] after:rounded-full"
            >
              <Minus
                size={8}
                strokeWidth={3}
                aria-hidden="true"
                className="text-[#5C3A00] opacity-0 group-hover/controls:opacity-100 group-focus-within/controls:opacity-100 transition-opacity duration-150"
              />
            </button>
            <button
              type="button"
              onClick={onToggleMaximize}
              aria-label={
                win.isMaximized
                  ? `Restore ${win.title}`
                  : `Maximize ${win.title}`
              }
              className="os-focus relative w-[12px] h-[12px] rounded-full bg-[#28C840] ring-[0.5px] ring-slate-950/15 flex items-center justify-center cursor-pointer transition-transform duration-150 active:scale-[0.95] after:content-[''] after:absolute after:-inset-y-[10px] after:-inset-x-[4px] after:rounded-full"
            >
              <Plus
                size={8}
                strokeWidth={3}
                aria-hidden="true"
                className="text-[#004D0F] opacity-0 group-hover/controls:opacity-100 group-focus-within/controls:opacity-100 transition-opacity duration-150"
              />
            </button>
          </div>

          {/* Left-Aligned Title right next to traffic lights */}
          <div className="flex items-center gap-2 min-w-0">
            {titleIcon && <span className="flex-shrink-0">{titleIcon}</span>}
            {headerTitle ?? (
              <span
                className={`text-[13px] font-semibold truncate tracking-[-0.015em] ${
                  isDark ? "text-[#F5F5F7]" : "text-[#1D1D1F]"
                }`}
              >
                {win.title}
              </span>
            )}
          </div>
        </div>

        {/* Optional subtle right header action */}
        {headerRight && (
          <div
            className="flex items-center gap-2 flex-shrink-0"
            onPointerDown={(e) => e.stopPropagation()}
          >
            {headerRight}
          </div>
        )}
      </div>

      {/* Window Body — @container enables true window-size responsive layouts when maximized */}
      <div className="@container flex-1 min-h-0 flex flex-col overflow-hidden">
        {children}
      </div>
    </motion.section>
  );
}
