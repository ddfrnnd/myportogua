"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useDragControls, useMotionValue } from "framer-motion";
import { Minus, Plus, X } from "lucide-react";
import { ThemeMode, WindowState } from "@/types/os";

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
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const savedDragRef = useRef({ x: 0, y: 0 });
  const prevMaximizedRef = useRef(win.isMaximized);
  const [controlsHovered, setControlsHovered] = useState(false);
  const [viewport, setViewport] = useState({ w: 1440, h: 900 });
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
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const clampedWidth = Math.min(
    win.defaultSize.width,
    Math.max(360, viewport.w - 48)
  );
  const clampedHeight = Math.min(
    win.defaultSize.height,
    Math.max(360, viewport.h - 140)
  );
  const clampedX = Math.min(
    Math.max(16, win.defaultPos.x),
    Math.max(16, viewport.w - clampedWidth - 16)
  );
  const clampedY = Math.min(
    Math.max(42, win.defaultPos.y),
    Math.max(42, viewport.h - clampedHeight - 96)
  );

  return (
    <motion.section
      role="dialog"
      aria-label={win.title}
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
          : { opacity: 1, scale: 1, pointerEvents: "auto" as const }
      }
      exit={{ opacity: 0, scale: 0.94 }}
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
      className={`rounded-[16px] overflow-hidden flex flex-col select-text transition-shadow duration-200 ${
        isDark
          ? "bg-[#1E1F25] text-[#F5F5F7] mac-window-shadow-dark"
          : "bg-white text-[#1D1D1F] mac-window-shadow-light"
      } ${!isFocused && !win.isMinimized ? "opacity-[0.97]" : ""}`}
    >
      {/* Grasio-Style macOS Window Titlebar: Traffic Lights + Left-Aligned Title */}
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
          {/* Authentic macOS Traffic Lights */}
          <div
            className="flex items-center gap-[7px] flex-shrink-0"
            onMouseEnter={() => setControlsHovered(true)}
            onMouseLeave={() => setControlsHovered(false)}
            onPointerDown={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={`Close ${win.title}`}
              className="w-[12px] h-[12px] rounded-full bg-[#FF5F57] ring-[0.5px] ring-black/15 flex items-center justify-center cursor-pointer"
            >
              {controlsHovered && (
                <X size={8} strokeWidth={3} className="text-[#4D0000]" />
              )}
            </button>
            <button
              type="button"
              onClick={onMinimize}
              aria-label={`Minimize ${win.title}`}
              className="w-[12px] h-[12px] rounded-full bg-[#FEBC2E] ring-[0.5px] ring-black/15 flex items-center justify-center cursor-pointer"
            >
              {controlsHovered && (
                <Minus size={8} strokeWidth={3} className="text-[#5C3A00]" />
              )}
            </button>
            <button
              type="button"
              onClick={onToggleMaximize}
              aria-label={
                win.isMaximized
                  ? `Restore ${win.title}`
                  : `Maximize ${win.title}`
              }
              className="w-[12px] h-[12px] rounded-full bg-[#28C840] ring-[0.5px] ring-black/15 flex items-center justify-center cursor-pointer"
            >
              {controlsHovered && (
                <Plus size={8} strokeWidth={3} className="text-[#004D0F]" />
              )}
            </button>
          </div>

          {/* Left-Aligned Title right next to traffic lights (exact Grasio style) */}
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
