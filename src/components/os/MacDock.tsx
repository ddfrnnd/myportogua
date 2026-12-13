"use client";

import React, { useRef, useState } from "react";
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
import { PROFILE } from "@/data/portfolio";
import {
  AboutProfileIcon,
  FigmaAppIcon,
  FinderProjectsIcon,
  FramerAppIcon,
  InstagramAppIcon,
  MailAppIcon,
  MusicAppIcon,
  NotesResumeIcon,
  PhotosGalleryIcon,
  TerminalAppIcon,
  TrashBinIcon,
} from "./MacIcons";

interface MacDockProps {
  theme: ThemeMode;
  openApps: Record<AppId, boolean>;
  unreadMail: boolean;
  onOpenApp: (id: AppId) => void;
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
  onClick,
}: {
  item: DockItemSpec;
  mouseX: MotionValue<number>;
  isOpen: boolean;
  isDark: boolean;
  onClick?: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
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
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileTap={{ scale: 0.9, y: -3 }}
      className="relative flex items-center justify-center cursor-pointer will-change-transform"
    >
      {/* Authentic macOS Dock Tooltip */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.94 }}
            transition={{ duration: 0.12 }}
            className={`pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-[8px] text-[11.5px] font-medium tracking-[-0.01em] whitespace-nowrap shadow-lg border ${
              isDark
                ? "bg-[#23252E]/96 text-white border-white/14"
                : "bg-white/96 text-slate-900 border-black/10"
            }`}
          >
            {item.label}
            <span
              className={`absolute left-1/2 -bottom-1 -translate-x-1/2 w-2 h-2 rotate-45 border-r border-b ${
                isDark
                  ? "bg-[#23252E] border-white/14"
                  : "bg-white border-black/10"
              }`}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Glossy App Icon */}
      <div className="w-full h-full drop-shadow-[0_6px_12px_rgba(0,0,0,0.26)]">
        {item.icon}
      </div>

      {/* iOS/macOS Red Notification Badge */}
      {item.badge && item.badge > 0 ? (
        <span className="absolute -top-1 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#FF3B30] text-white text-[10.5px] font-bold flex items-center justify-center shadow-md ring-2 ring-white/85">
          {item.badge}
        </span>
      ) : null}

      {/* Running app dot */}
      <span
        className={`absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full transition-all duration-200 ${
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
  onToggleTheme,
}: MacDockProps) {
  const mouseX = useMotionValue(Infinity);
  const isDark = theme === "dark";

  const mainApps: DockItemSpec[] = [
    {
      id: "projects",
      label: "Projects",
      appId: "projects",
      icon: <FinderProjectsIcon />,
    },
    {
      id: "framer",
      label: "Framer",
      href: PROFILE.socials.framer,
      icon: <FramerAppIcon />,
    },
    {
      id: "figma",
      label: "Figma & Dribbble",
      href: PROFILE.socials.dribbble,
      icon: <FigmaAppIcon />,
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
      label: "Studio Radio",
      appId: "music",
      icon: <MusicAppIcon />,
    },
    {
      id: "instagram",
      label: "Instagram",
      href: PROFILE.socials.instagram,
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
    <div className="fixed bottom-3.5 inset-x-0 z-[880] hidden md:flex justify-center pointer-events-none px-4">
      <nav
        aria-label="Applications Dock"
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className={`pointer-events-auto h-[66px] px-3 pb-2.5 pt-2 rounded-[22px] backdrop-blur-2xl flex items-end gap-1.5 lg:gap-2 transition-colors duration-300 ${
          isDark ? "mac-dock-dark" : "mac-dock-light"
        }`}
      >
        {mainApps.map((app) => (
          <DockIconButton
            key={app.id}
            item={app}
            mouseX={mouseX}
            isOpen={app.appId ? openApps[app.appId] : false}
            isDark={isDark}
            onClick={() => app.appId && onOpenApp(app.appId)}
          />
        ))}

        {/* Vertical macOS Dock Separator */}
        <div
          className={`self-center h-9 w-px mx-1 ${
            isDark ? "bg-white/18" : "bg-black/14"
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
            className={`os-focus relative w-[52px] h-[30px] rounded-full p-[3px] transition-colors duration-300 cursor-pointer flex items-center ${
              isDark
                ? "bg-[#3A3A3C] ring-1 ring-white/15"
                : "bg-[#34C759] ring-1 ring-black/8"
            }`}
          >
            <motion.span
              layout
              transition={{ type: "spring", stiffness: 520, damping: 34 }}
              className={`w-[24px] h-[24px] rounded-full bg-white shadow-[0_2px_6px_rgba(0,0,0,0.22)] flex items-center justify-center ${
                isDark ? "translate-x-0" : "translate-x-[22px]"
              }`}
            >
              {isDark ? (
                <Moon size={13} className="text-slate-800" strokeWidth={2.4} />
              ) : (
                <Sun size={13.5} className="text-slate-900" strokeWidth={2.3} />
              )}
            </motion.span>
          </button>
        </div>
      </nav>
    </div>
  );
}
