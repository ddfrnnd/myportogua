"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, Moon, Sun } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { AppId, ThemeMode, WindowId } from "@/types/os";
import GlassSurface from "@/components/ui/GlassSurface";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { AppleRocketEmote, AppleWaveEmote } from "./AppleEmotes";
import {
  AboutProfileIcon,
  FinderProjectsIcon,
  GitHubAppIcon,
  MailAppIcon,
  NotesResumeIcon,
  PhotosGalleryIcon,
  SpotifyAppIcon,
  TerminalAppIcon,
  TrashBinIcon,
} from "./MacIcons";

interface MobileOSProps {
  theme: ThemeMode;
  activeApp: WindowId | null;
  activeAppTitle: string;
  unreadMail: boolean;
  onToggleTheme: () => void;
  onOpenApp: (id: AppId, projectId?: string) => void;
  onCloseApp: () => void;
  renderAppContent: (id: WindowId) => React.ReactNode;
}

export default function MobileOS({
  theme,
  activeApp,
  activeAppTitle,
  unreadMail,
  onToggleTheme,
  onOpenApp,
  onCloseApp,
  renderAppContent,
}: MobileOSProps) {
  const { profile, projects } = usePortfolio();
  const isDark = theme === "dark";

  const quickApps: { id: AppId; label: string; icon: React.ReactNode }[] = [
    { id: "about", label: "About", icon: <AboutProfileIcon /> },
    { id: "terminal", label: "Terminal", icon: <TerminalAppIcon /> },
    { id: "resume", label: "Resume", icon: <NotesResumeIcon /> },
    { id: "gallery", label: "Gallery", icon: <PhotosGalleryIcon /> },
    { id: "music", label: "Spotify", icon: <SpotifyAppIcon /> },
    { id: "github", label: "GitHub", icon: <GitHubAppIcon /> },
    { id: "projects", label: "Projects", icon: <FinderProjectsIcon /> },
    { id: "contact", label: "Mail", icon: <MailAppIcon /> },
    { id: "trash", label: "Ideas", icon: <TrashBinIcon /> },
  ];

  return (
    <main
      aria-label={`${profile.name} Portfolio`}
      className="md:hidden relative z-20 h-full w-full flex flex-col pt-9 pb-28 px-4 overflow-y-auto os-scroll"
    >
      <h1 className="sr-only">
        {profile.name} — {profile.role}
      </h1>

      {/* iOS Availability Notification Card */}
      <button
        type="button"
        onClick={() => onOpenApp("contact")}
        className={`os-focus w-full text-left rounded-[18px] p-3 flex items-center gap-3 backdrop-blur-xl border mb-5 cursor-pointer ${
          isDark
            ? "bg-[#1C1E26]/90 text-white border-white/14 shadow-xl"
            : "bg-white/90 text-slate-900 border-white/85 shadow-[0_14px_32px_-8px_rgba(15,23,42,0.16)]"
        }`}
      >
        <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center" aria-hidden="true">
          <AppleWaveEmote className="w-9 h-9" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-semibold leading-tight flex items-center gap-1 truncate">
            <span>Hi, I&apos;m open for any project!</span>
            <AppleRocketEmote className="w-3.5 h-3.5 flex-shrink-0" />
          </p>
          <p
            className={`text-[11.5px] truncate mt-0.5 ${
              isDark ? "text-slate-300" : "text-slate-700"
            }`}
          >
            {profile.role} · {profile.location}
          </p>
        </div>
        <ArrowUpRight size={15} className="opacity-75 flex-shrink-0" aria-hidden="true" />
      </button>

      {/* iOS-Style App Grid */}
      <div className="grid grid-cols-4 gap-3.5 mb-6">
        {quickApps.map((app) => (
          <button
            key={app.id}
            type="button"
            onClick={() => onOpenApp(app.id)}
            aria-label={
              app.id === "contact" && unreadMail
                ? `${app.label} (1 unread message)`
                : app.label
            }
            className="os-focus flex flex-col items-center gap-1.5 cursor-pointer active:scale-95 transition-transform"
          >
            <div
              className={`relative w-14 h-14 ${
                app.id === "music" || app.id === "github"
                  ? "rounded-full"
                  : "rounded-[14px]"
              } shadow-lg`}
            >
              {app.icon}
              {app.id === "contact" && unreadMail && (
                <span
                  aria-hidden="true"
                  className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#C81E1E] text-white text-[9.5px] font-bold flex items-center justify-center ring-2 ring-white"
                >
                  1
                </span>
              )}
            </div>
            <span
              className={`px-1.5 py-0.5 rounded-[5px] text-[11px] font-semibold leading-tight truncate max-w-full ${
                isDark
                  ? "text-white bg-black/50 desktop-label-dark"
                  : "text-slate-900 bg-white/85 ring-1 ring-black/[0.06] shadow-[0_1px_3px_rgba(0,0,0,0.08)]"
              }`}
            >
              {app.label}
            </span>
          </button>
        ))}
      </div>

      {/* Featured Project Previews */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between px-0.5">
          <h2
            className={`px-2.5 py-0.5 rounded-full text-[11.5px] font-bold uppercase tracking-[0.06em] ${
              isDark
                ? "text-white bg-black/50"
                : "text-slate-900 bg-white/85 ring-1 ring-black/[0.06]"
            }`}
          >
            Selected Projects
          </h2>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
            className={`os-focus inline-flex items-center gap-1 px-2.5 py-1 min-h-[28px] rounded-full text-[11px] font-semibold backdrop-blur-md border cursor-pointer ${
              isDark
                ? "bg-black/60 border-white/15 text-white"
                : "bg-white/90 border-slate-900/12 text-slate-900"
            }`}
          >
            {isDark ? <Sun size={12} aria-hidden="true" /> : <Moon size={12} aria-hidden="true" />}
            <span>{isDark ? "Light" : "Dark"}</span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {projects.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onOpenApp("projects", project.id)}
              className={`os-focus text-left rounded-2xl overflow-hidden border cursor-pointer active:scale-[0.98] transition-transform ${
                isDark
                  ? "bg-[#151822]/92 border-white/14 text-white shadow-lg"
                  : "bg-white/94 border-slate-900/10 text-slate-900 shadow-md"
              }`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F4F6FA]">
                <OptimizedImage
                  src={project.image}
                  alt={project.title}
                  priority={idx < 2}
                  sizes="(max-width: 768px) 46vw, 200px"
                  className="object-cover"
                />
              </div>
              <div className="p-2.5">
                <p className="text-[12px] font-bold truncate">
                  {project.shortName}
                </p>
                <p
                  className={`text-[11px] truncate ${
                    isDark ? "text-slate-300" : "text-slate-700"
                  }`}
                >
                  {project.category}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Floating Mobile Dock with Liquid GlassSurface */}
      <div className="fixed bottom-3 inset-x-4 z-[850] flex justify-center pointer-events-none">
        <nav
          aria-label="Quick dock"
          className="pointer-events-auto relative h-16 px-4 rounded-[22px] flex items-center"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 rounded-[22px]"
          >
            <GlassSurface
              width="100%"
              height="100%"
              borderRadius={22}
              blur={20}
              backgroundOpacity={isDark ? 0.24 : 0.16}
              saturation={isDark ? 1.85 : 1.95}
            />
          </div>
          <div className="relative z-10 flex items-center gap-4">
            {(
              [
                { id: "projects", label: "Open Projects", icon: <FinderProjectsIcon /> },
                { id: "about", label: "Open About Me", icon: <AboutProfileIcon /> },
                { id: "terminal", label: "Open Terminal", icon: <TerminalAppIcon /> },
                { id: "contact", label: "Open Mail", icon: <MailAppIcon /> },
              ] as { id: AppId; label: string; icon: React.ReactNode }[]
            ).map((dockItem) => (
              <button
                key={dockItem.id}
                type="button"
                onClick={() => onOpenApp(dockItem.id)}
                aria-label={dockItem.label}
                className="os-focus w-11 h-11 rounded-[12px] active:scale-90 transition-transform cursor-pointer drop-shadow-[0_4px_10px_rgba(0,0,0,0.24)]"
              >
                {dockItem.icon}
              </button>
            ))}
          </div>
        </nav>
      </div>

      {/* Full-Screen iOS App Sheet when an app is open */}
      <AnimatePresence>
        {activeApp && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 34 }}
            className={`fixed inset-0 top-8 z-[890] flex flex-col rounded-t-2xl overflow-hidden shadow-2xl border-t ${
              isDark
                ? "bg-[#15171E] text-slate-100 border-white/12"
                : "bg-white text-slate-900 border-slate-900/12"
            }`}
          >
            <div
              className={`h-12 px-3 flex items-center justify-between border-b flex-shrink-0 ${
                isDark
                  ? "bg-[#1D202A] border-white/8"
                  : "bg-[#F5F6F8] border-slate-900/8"
              }`}
            >
              <button
                type="button"
                onClick={onCloseApp}
                className="inline-flex items-center gap-1 text-[13px] font-semibold text-blue-500 cursor-pointer px-1.5 py-1"
              >
                <ChevronLeft size={17} />
                <span>Desktop</span>
              </button>
              <span className="text-[13px] font-bold truncate">
                {activeAppTitle}
              </span>
              <span className="w-16" />
            </div>
            <div className="@container flex-1 min-h-0 flex flex-col overflow-hidden">
              {renderAppContent(activeApp)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
