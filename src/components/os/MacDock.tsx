"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  MotionValue,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { AppId, ThemeMode } from "@/types/os";
import { usePortfolio } from "@/context/PortfolioContext";
import GlassSurface from "@/components/ui/GlassSurface";
import {
  AboutProfileIcon,
  FinderProjectsIcon,
  GitHubAppIcon,
  InstagramAppIcon,
  MailAppIcon,
  NotesResumeIcon,
  PhotosGalleryIcon,
  SpotifyAppIcon,
  TerminalAppIcon,
  TrashBinIcon,
} from "./MacIcons";

interface MacDockProps {
  theme: ThemeMode;
  openApps: Record<AppId, boolean>;
  unreadMail: boolean;
  onOpenApp: (id: AppId) => void;
  onPrefetchApp?: (id: AppId) => void;
  onToggleTheme: () => void;
}

interface DockItemSpec {
  id: string;
  label: string;
  appId?: AppId;
  href?: string;
  badge?: number;
  icon: React.ReactNode;
}

function DockIconButton({
  item,
  mouseX,
  isOpen,
  isDark,
  isHovered,
  skipTooltipEnter,
  onHoverStart,
  onHoverEnd,
  onPrefetch,
  onClick,
}: {
  item: DockItemSpec;
  mouseX: MotionValue<number>;
  isOpen: boolean;
  isDark: boolean;
  isHovered: boolean;
  skipTooltipEnter: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onPrefetch?: () => void;
  onClick?: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const centerXRef = useRef(0);

  // Cache resting icon centerX on mount & viewport resize to avoid per-frame layout reads
  useEffect(() => {
    const measure = () => {
      if (!ref.current || mouseX.get() !== Infinity) return;
      const rect = ref.current.getBoundingClientRect();
      centerXRef.current = rect.left + rect.width / 2;
    };
    const raf = requestAnimationFrame(measure);
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
    };
  }, [mouseX]);

  const distance = useTransform(mouseX, (val) => {
    if (val === Infinity) return Infinity;
    if (centerXRef.current === 0 && ref.current) {
      const rect = ref.current.getBoundingClientRect();
      centerXRef.current = rect.left + rect.width / 2;
    }
    return val - centerXRef.current;
  });

  const widthSync = useTransform(distance, [-135, 0, 135], [46, 68, 46]);
  const width = useSpring(widthSync, {
    mass: 0.14,
    stiffness: 230,
    damping: 17,
  });

  const content = (
    <motion.div
      ref={ref}
      style={{ width, height: width }}
      onMouseEnter={() => {
        onHoverStart();
        onPrefetch?.();
      }}
      onMouseLeave={onHoverEnd}
      whileTap={{ scale: 0.95, y: -2 }}
      className="relative flex items-center justify-center cursor-pointer will-change-transform"
    >
      {/* Authentic macOS Dock Tooltip — symmetric exit & instant swap when scrubbing dock */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={skipTooltipEnter ? false : { opacity: 0, y: 5, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 5, scale: 0.96 }}
            transition={{ duration: 0.12 }}
            className={`pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-[8px] text-[11.5px] font-medium tracking-[-0.01em] whitespace-nowrap shadow-lg border ${
              isDark
                ? "bg-[#23252E]/96 text-white border-white/14"
                : "bg-white/96 text-slate-900 border-slate-900/10"
            }`}
          >
            {item.label}
            <span
              aria-hidden="true"
              className={`absolute left-1/2 -bottom-1 -translate-x-1/2 w-2 h-2 rotate-45 border-r border-b ${
                isDark
                  ? "bg-[#23252E] border-white/14"
                  : "bg-white border-slate-900/10"
              }`}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Glossy App Icon */}
      <div className="w-full h-full drop-shadow-[0_6px_12px_rgba(15,23,42,0.26)]">
        {item.icon}
      </div>

      {/* iOS/macOS Red Notification Badge */}
      {item.badge && item.badge > 0 ? (
        <span className="tabular-nums absolute -top-1 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#FF3B30] text-white text-[10.5px] font-bold flex items-center justify-center shadow-md ring-2 ring-white/85">
          {item.badge}
        </span>
      ) : null}

      {/* Running app dot */}
      <span
        className={`absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full transition-[opacity,transform] duration-150 ${
          isOpen
            ? isDark
              ? "bg-white opacity-95 scale-100"
              : "bg-slate-800 opacity-85 scale-100"
            : "opacity-0 scale-0"
        }`}
      />
    </motion.div>
  );

  if (item.href) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={item.label}
        onFocus={onHoverStart}
        onBlur={onHoverEnd}
        className="os-focus rounded-2xl flex items-end"
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      onFocus={() => {
        onHoverStart();
        onPrefetch?.();
      }}
      onBlur={onHoverEnd}
      aria-label={item.label}
      className="os-focus rounded-2xl flex items-end bg-transparent border-0 p-0"
    >
      {content}
    </button>
  );
}

export default function MacDock({
  theme,
  openApps,
  unreadMail,
  onOpenApp,
  onPrefetchApp,
  onToggleTheme,
}: MacDockProps) {
  const { profile } = usePortfolio();
  const mouseX = useMotionValue(Infinity);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [dockWarm, setDockWarm] = useState(false);
  const isDark = theme === "dark";

  const mainApps: DockItemSpec[] = [
    {
      id: "projects",
      label: "Projects",
      appId: "projects",
      icon: <FinderProjectsIcon />,
    },
    {
      id: "terminal",
      label: "My Terminal",
      appId: "terminal",
      icon: <TerminalAppIcon />,
    },
    {
      id: "gallery",
      label: "Design Explore",
      appId: "gallery",
      icon: <PhotosGalleryIcon />,
    },
    {
      id: "resume",
      label: "Resume",
      appId: "resume",
      icon: <NotesResumeIcon />,
    },
    {
      id: "contact",
      label: "Mail Me",
      appId: "contact",
      badge: unreadMail ? 1 : 0,
      icon: <MailAppIcon />,
    },
    {
      id: "music",
      label: "Spotify",
      appId: "music",
      icon: <SpotifyAppIcon />,
    },
    {
      id: "github",
      label: "GitHub",
      appId: "github",
      icon: <GitHubAppIcon />,
    },
    {
      id: "instagram",
      label: "Instagram",
      href: profile.socials.instagram,
      icon: <InstagramAppIcon />,
    },
    {
      id: "about",
      label: "About Me",
      appId: "about",
      icon: <AboutProfileIcon />,
    },
  ];

  return (
    <div className="fixed bottom-3.5 inset-x-0 z-[8800] hidden md:flex justify-center pointer-events-none px-4">
      <nav
        aria-label="Applications Dock"
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => {
          mouseX.set(Infinity);
          setHoveredId(null);
          setDockWarm(false);
        }}
        className="pointer-events-auto relative h-[68px] px-3.5 pb-2.5 pt-2 rounded-[24px] flex items-end"
      >
        {/* Liquid Glass Surface Backdrop (separate layer so magnified icons & tooltips never clip) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 rounded-[24px]"
        >
          <GlassSurface
            width="100%"
            height="100%"
            borderRadius={24}
            blur={20}
            backgroundOpacity={isDark ? 0.24 : 0.16}
            saturation={isDark ? 1.85 : 1.95}
          />
        </div>

        {/* Interactive Dock Foreground (excluded from glass mirror via data-glass-lens) */}
        <div
          data-glass-lens=""
          className="relative z-10 flex items-end gap-1.5 lg:gap-2"
        >
          {mainApps.map((app) => (
            <DockIconButton
              key={app.id}
              item={app}
              mouseX={mouseX}
              isOpen={app.appId ? openApps[app.appId] : false}
              isDark={isDark}
              isHovered={hoveredId === app.id}
              skipTooltipEnter={dockWarm}
              onHoverStart={() => {
                setHoveredId(app.id);
                setDockWarm(true);
              }}
              onHoverEnd={() =>
                setHoveredId((curr) => (curr === app.id ? null : curr))
              }
              onPrefetch={
                app.appId ? () => onPrefetchApp?.(app.appId!) : undefined
              }
              onClick={() => app.appId && onOpenApp(app.appId)}
            />
          ))}

          {/* Vertical macOS Dock Separator */}
          <div
            className={`self-center h-9 w-px mx-1 ${
              isDark ? "bg-white/22" : "bg-slate-900/16"
            }`}
          />

          {/* Bin of Ideas (macOS Trash) */}
          <DockIconButton
            item={{
              id: "trash",
              label: "Bin of Ideas",
              appId: "trash",
              icon: <TrashBinIcon />,
            }}
            mouseX={mouseX}
            isOpen={openApps.trash}
            isDark={isDark}
            isHovered={hoveredId === "trash"}
            skipTooltipEnter={dockWarm}
            onHoverStart={() => {
              setHoveredId("trash");
              setDockWarm(true);
            }}
            onHoverEnd={() =>
              setHoveredId((curr) => (curr === "trash" ? null : curr))
            }
            onPrefetch={() => onPrefetchApp?.("trash")}
            onClick={() => onOpenApp("trash")}
          />

          {/* Authentic iOS / macOS Green Light/Dark Appearance Switch (Grasio signature) */}
          <div className="self-center pl-1 pr-0.5">
            <button
              type="button"
              role="switch"
              aria-checked={!isDark}
              aria-label={isDark ? "Switch to light appearance" : "Switch to dark appearance"}
              onClick={onToggleTheme}
              title={isDark ? "Light appearance" : "Dark appearance"}
              className={`os-focus relative w-[52px] h-[32px] rounded-full p-[3px] transition-[background-color,transform] duration-200 active:scale-[0.96] cursor-pointer flex items-center ${
                isDark
                  ? "bg-[#3A3A3C] ring-1 ring-white/15"
                  : "bg-[#34C759] ring-1 ring-slate-900/8"
              }`}
            >
              <span
                className={`w-[26px] h-[26px] rounded-full bg-white shadow-[0_2px_6px_rgba(15,23,42,0.22)] flex items-center justify-center transition-transform duration-200 ${
                  isDark ? "translate-x-0" : "translate-x-[20px]"
                }`}
              >
                {isDark ? (
                  <Moon size={13} className="text-slate-800" strokeWidth={2.4} aria-hidden="true" />
                ) : (
                  <Sun size={13.5} className="text-slate-900" strokeWidth={2.3} aria-hidden="true" />
                )}
              </span>
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
}
