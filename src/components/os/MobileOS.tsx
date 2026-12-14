"use client";

import React from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { AppId, ThemeMode, WindowId } from "@/types/os";
import GlassSurface from "@/components/ui/GlassSurface";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { AppleRocketEmote, AppleWaveEmote } from "./AppleEmotes";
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

interface MobileOSProps {
  theme: ThemeMode;
  activeApp: WindowId | null;
  activeAppTitle: string;
  unreadMail: boolean;
  onOpenApp: (id: AppId, projectId?: string) => void;
  onCloseApp: () => void;
  renderAppContent: (id: WindowId) => React.ReactNode;
}

interface MobileQuickItem {
  id: string;
  label: string;
  appId?: AppId;
  href?: string;
  circular?: boolean;
  icon: React.ReactNode;
}

export default function MobileOS({
  theme,
  activeApp,
  activeAppTitle,
  unreadMail,
  onOpenApp,
  onCloseApp,
  renderAppContent,
}: MobileOSProps) {
  const { profile, projects } = usePortfolio();
  const isDark = theme === "dark";

  // Clean 4×2 grid (zero orphan row): Row 1 = Portfolio & Work, Row 2 = Social, Code & Lab
  const quickApps: MobileQuickItem[] = [
    { id: "about", label: "About", appId: "about", icon: <AboutProfileIcon /> },
    { id: "resume", label: "Resume", appId: "resume", icon: <NotesResumeIcon /> },
    { id: "gallery", label: "Gallery", appId: "gallery", icon: <PhotosGalleryIcon /> },
    { id: "projects", label: "Projects", appId: "projects", icon: <FinderProjectsIcon /> },
    { id: "music", label: "Spotify", appId: "music", circular: true, icon: <SpotifyAppIcon /> },
    { id: "github", label: "GitHub", appId: "github", circular: true, icon: <GitHubAppIcon /> },
    {
      id: "instagram",
      label: "Instagram",
      href: profile.socials.instagram,
      icon: <InstagramAppIcon />,
    },
    { id: "trash", label: "Ideas", appId: "trash", icon: <TrashBinIcon /> },
  ];

  const dockItems: {
    id: AppId;
    label: string;
    badge?: number;
    icon: React.ReactNode;
  }[] = [
    { id: "projects", label: "Open Projects", icon: <FinderProjectsIcon /> },
    { id: "about", label: "Open About Me", icon: <AboutProfileIcon /> },
    { id: "terminal", label: "Open Terminal", icon: <TerminalAppIcon /> },
    {
      id: "contact",
      label: unreadMail ? "Open Mail (1 unread message)" : "Open Mail",
      badge: unreadMail ? 1 : 0,
      icon: <MailAppIcon />,
    },
  ];

  return (
    <main
      aria-label={`${profile.name} Portfolio`}
      className="md:hidden relative z-20 h-full w-full flex flex-col pt-14 pb-[calc(6.5rem+env(safe-area-inset-bottom))] px-4 overflow-y-auto os-scroll"
    >
      <h1 className="sr-only">
        {profile.name} — {profile.role}
      </h1>

      {/* iOS Availability Notification Card */}
      <button
        type="button"
        onClick={() => onOpenApp("contact")}
        className={`os-focus w-full text-left rounded-[18px] p-3 flex items-center gap-3 backdrop-blur-xl border mb-5 cursor-pointer active:scale-[0.98] transition-transform duration-150 ${
          isDark
            ? "bg-[#1C1E26]/90 text-white border-white/14 shadow-[0_14px_30px_-8px_rgba(2,6,23,0.65)]"
            : "bg-white/92 text-slate-900 border-white/85 shadow-[0_14px_32px_-8px_rgba(15,23,42,0.14)]"
        }`}
      >
        <div
          className="flex-shrink-0 w-10 h-10 flex items-center justify-center"
          aria-hidden="true"
        >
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
        <ArrowUpRight
          size={15}
          className="opacity-75 flex-shrink-0"
          aria-hidden="true"
        />
      </button>

      {/* iOS-Style 4×2 App Grid */}
      <div className="grid grid-cols-4 gap-x-3 gap-y-4 mb-6">
        {quickApps.map((app) => {
          const inner = (
            <>
              <div
                className={`relative w-14 h-14 ${
                  app.circular ? "rounded-full" : "rounded-[14px]"
                } shadow-[0_10px_20px_-6px_rgba(15,23,42,0.28)]`}
              >
                {app.icon}
              </div>
              <span
                className={`px-1.5 py-0.5 rounded-[5px] text-[11px] font-semibold leading-tight truncate max-w-full ${
                  isDark
                    ? "text-white bg-black/50 desktop-label-dark"
                    : "text-slate-900 bg-white/85 ring-1 ring-black/[0.06] shadow-[0_1px_3px_rgba(15,23,42,0.08)]"
                }`}
              >
                {app.label}
              </span>
            </>
          );

          if (app.href) {
            return (
              <a
                key={app.id}
                href={app.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={app.label}
                className="os-focus flex flex-col items-center gap-1.5 rounded-xl active:scale-95 transition-transform duration-150"
              >
                {inner}
              </a>
            );
          }

          return (
            <button
              key={app.id}
              type="button"
              onClick={() => app.appId && onOpenApp(app.appId)}
              aria-label={app.label}
              className="os-focus flex flex-col items-center gap-1.5 rounded-xl cursor-pointer active:scale-95 transition-transform duration-150"
            >
              {inner}
            </button>
          );
        })}
      </div>

      {/* Featured Project Previews */}
      <section aria-label="Selected Projects" className="space-y-3">
        <div className="flex items-center justify-between px-0.5">
          <h2
            className={`px-2.5 py-1 rounded-full text-[11.5px] font-bold uppercase tracking-[0.06em] ${
              isDark
                ? "text-white bg-black/50"
                : "text-slate-900 bg-white/88 ring-1 ring-black/[0.06]"
            }`}
          >
            Selected Projects
          </h2>
          <button
            type="button"
            onClick={() => onOpenApp("projects")}
            className={`os-focus inline-flex items-center gap-0.5 px-3 min-h-[34px] rounded-full text-[11.5px] font-semibold border cursor-pointer active:scale-[0.97] transition-transform duration-150 ${
              isDark
                ? "bg-black/55 border-white/15 text-white"
                : "bg-white/90 border-slate-900/12 text-slate-900"
            }`}
          >
            <span>View all</span>
            <ChevronRight size={13} aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {projects.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onOpenApp("projects", project.id)}
              className={`os-focus text-left rounded-2xl overflow-hidden border cursor-pointer active:scale-[0.98] transition-transform duration-150 ${
                isDark
                  ? "bg-[#151822]/92 border-white/14 text-white shadow-[0_12px_24px_-8px_rgba(2,6,23,0.65)]"
                  : "bg-white/94 border-slate-900/10 text-slate-900 shadow-[0_10px_22px_-8px_rgba(15,23,42,0.14)]"
              }`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F4F6FA]">
                <OptimizedImage
                  src={project.image}
                  alt={project.title}
                  eager={idx < 2}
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
      </section>

      {/* Bottom Floating Mobile Dock with Liquid GlassSurface (concentric padding + safe-area) */}
      <div className="fixed bottom-[calc(0.75rem+env(safe-area-inset-bottom))] inset-x-4 z-[850] flex justify-center pointer-events-none">
        <nav
          aria-label="Quick dock"
          className="pointer-events-auto relative h-16 px-3 rounded-[22px] flex items-center"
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
          <div className="relative z-10 flex items-center gap-3.5">
            {dockItems.map((dockItem) => (
              <button
                key={dockItem.id}
                type="button"
                onClick={() => onOpenApp(dockItem.id)}
                aria-label={dockItem.label}
                className="os-focus relative w-11 h-11 rounded-[12px] active:scale-95 transition-transform duration-150 cursor-pointer drop-shadow-[0_4px_10px_rgba(15,23,42,0.22)]"
              >
                {dockItem.icon}
                {dockItem.badge && dockItem.badge > 0 ? (
                  <span
                    aria-hidden="true"
                    className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#C81E1E] text-white text-[9.5px] font-bold flex items-center justify-center ring-2 ring-white"
                  >
                    {dockItem.badge}
                  </span>
                ) : null}
              </button>
            ))}
          </div>
        </nav>
      </div>

      {/* Dimmed Backdrop + Full-Screen iOS App Sheet when an app is open */}
      {activeApp && (
        <>
          <div
            aria-hidden="true"
            onClick={onCloseApp}
            className="fixed inset-0 top-10 z-[885] bg-slate-950/38 backdrop-blur-[2px] mobile-backdrop-enter"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeAppTitle}
            className={`fixed inset-0 top-12 z-[890] flex flex-col rounded-t-[20px] overflow-hidden shadow-[0_-16px_44px_-12px_rgba(15,23,42,0.35)] border-t pb-[env(safe-area-inset-bottom)] mobile-sheet-enter ${
              isDark
                ? "bg-[#15171E] text-slate-100 border-white/14"
                : "bg-white text-slate-900 border-slate-900/10"
            }`}
          >
            {/* Subtle iOS Sheet Grabber */}
            <div
              aria-hidden="true"
              className={`pt-2 pb-0.5 flex justify-center flex-shrink-0 ${
                isDark ? "bg-[#1D202A]" : "bg-[#F5F6F8]"
              }`}
            >
              <span
                className={`w-9 h-1 rounded-full ${
                  isDark ? "bg-white/22" : "bg-slate-900/16"
                }`}
              />
            </div>

            <div
              className={`h-11 px-3 flex items-center justify-between border-b flex-shrink-0 ${
                isDark
                  ? "bg-[#1D202A] border-white/8"
                  : "bg-[#F5F6F8] border-slate-900/8"
              }`}
            >
              <button
                type="button"
                onClick={onCloseApp}
                className="os-focus inline-flex items-center gap-0.5 text-[13.5px] font-semibold text-[#007AFF] cursor-pointer px-2 -ml-1 min-h-[40px] min-w-[68px] rounded-lg active:scale-[0.97] transition-transform duration-150"
              >
                <ChevronLeft size={18} aria-hidden="true" />
                <span>Home</span>
              </button>
              <span className="text-[13.5px] font-bold truncate px-2">
                {activeAppTitle}
              </span>
              <span className="w-[68px] flex-shrink-0" />
            </div>

            <div className="@container flex-1 min-h-0 flex flex-col overflow-hidden">
              {renderAppContent(activeApp)}
            </div>
          </div>
        </>
      )}
    </main>
  );
}
