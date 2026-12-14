"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, Moon, Sun } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { AppId, ThemeMode, WindowId } from "@/types/os";
import GlassSurface from "@/components/ui/GlassSurface";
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
    <div className="md:hidden relative z-20 h-full w-full flex flex-col pt-9 pb-28 px-4 overflow-y-auto os-scroll">
      {/* iOS Availability Notification Card */}
      <button
        type="button"
        onClick={() => onOpenApp("contact")}
        className={`os-focus w-full text-left rounded-[18px] p-3 flex items-center gap-3 backdrop-blur-2xl border mb-5 cursor-pointer ${
          isDark
            ? "bg-[#1C1E26]/84 text-white border-white/14 shadow-xl"
            : "bg-white/84 text-slate-900 border-white/80 shadow-[0_14px_32px_-8px_rgba(15,23,42,0.16)]"
        }`}
      >
        <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center">
          <AppleWaveEmote className="w-9 h-9" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-semibold leading-tight flex items-center gap-1 truncate">
            <span>Hi, I&apos;m open for any project!</span>
            <AppleRocketEmote className="w-3.5 h-3.5 flex-shrink-0" />
          </p>
          <p
            className={`text-[11.5px] truncate mt-0.5 ${
              isDark ? "text-slate-300" : "text-slate-600"
            }`}
          >
            {profile.role} · {profile.location}
          </p>
        </div>
        <ArrowUpRight size={15} className="opacity-70 flex-shrink-0" />
      </button>

      {/* iOS-Style App Grid */}
      <div className="grid grid-cols-4 gap-3.5 mb-6">
        {quickApps.map((app) => (
          <button
            key={app.id}
            type="button"
            onClick={() => onOpenApp(app.id)}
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
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[9px] font-bold flex items-center justify-center ring-2 ring-white">
                  1
                </span>
              )}
            </div>
            <span
              className={`text-[11px] font-medium truncate max-w-full ${
                isDark
                  ? "text-white desktop-label-dark"
                  : "text-slate-900 desktop-label-light"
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
            className={`text-[12px] font-bold uppercase tracking-[0.06em] ${
              isDark
                ? "text-white/85 desktop-label-dark"
                : "text-slate-800 desktop-label-light"
            }`}
          >
            Selected Projects
          </h2>
          <button
            type="button"
            onClick={onToggleTheme}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold backdrop-blur-md border cursor-pointer ${
              isDark
                ? "bg-black/45 border-white/15 text-white"
                : "bg-white/75 border-slate-900/12 text-slate-800"
            }`}
          >
            {isDark ? <Sun size={12} /> : <Moon size={12} />}
            <span>{isDark ? "Light" : "Dark"}</span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {projects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onOpenApp("projects", project.id)}
              className={`os-focus text-left rounded-2xl overflow-hidden backdrop-blur-xl border cursor-pointer active:scale-[0.98] transition-transform ${
                isDark
                  ? "bg-[#151822]/82 border-white/14 text-white shadow-lg"
                  : "bg-white/85 border-slate-900/10 text-slate-900 shadow-md"
              }`}
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#F4F6FA]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-2.5">
                <p className="text-[12px] font-bold truncate">
                  {project.shortName}
                </p>
                <p
                  className={`text-[10.5px] truncate ${
                    isDark ? "text-slate-400" : "text-slate-500"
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
        <div className="pointer-events-auto relative h-16 px-4 rounded-[22px] flex items-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 rounded-[22px]"
          >
            <GlassSurface
              width="100%"
              height="100%"
              renderer="mirror"
              borderRadius={22}
              borderWidth={0.09}
              brightness={50}
              opacity={0.93}
              blur={11}
              displace={2.6}
              distortionScale={-140}
              redOffset={0}
              greenOffset={10}
              blueOffset={20}
              backgroundOpacity={isDark ? 0.24 : 0.16}
              saturation={isDark ? 1.8 : 1.9}
              style={{ colorScheme: isDark ? "dark" : "light" }}
            />
          </div>
          <div data-glass-lens="" className="relative z-10 flex items-center gap-4">
            {(
              [
                { id: "projects", icon: <FinderProjectsIcon /> },
                { id: "about", icon: <AboutProfileIcon /> },
                { id: "terminal", icon: <TerminalAppIcon /> },
                { id: "contact", icon: <MailAppIcon /> },
              ] as { id: AppId; icon: React.ReactNode }[]
            ).map((dockItem) => (
              <button
                key={dockItem.id}
                type="button"
                onClick={() => onOpenApp(dockItem.id)}
                aria-label={`Open ${dockItem.id}`}
                className="w-11 h-11 rounded-[12px] active:scale-90 transition-transform cursor-pointer drop-shadow-[0_4px_10px_rgba(0,0,0,0.24)]"
              >
                {dockItem.icon}
              </button>
            ))}
          </div>
        </div>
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
    </div>
  );
}
