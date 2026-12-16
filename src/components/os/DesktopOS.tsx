"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { FileText, Folder } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import {
  AppId,
  DesktopItemConfig,
  ProfileData,
  ProjectItem,
  ThemeMode,
  WindowId,
  WindowState,
} from "@/types/os";
import MenuBar from "./MenuBar";
import DesktopIcon from "./DesktopIcon";
import MobileOS from "./MobileOS";
import StudioPortraitWallpaper from "./StudioPortraitWallpaper";
import { GitHubAppIcon, SpotifyAppIcon } from "./MacIcons";

const NotificationBanner = dynamic(() => import("./NotificationBanner"), {
  ssr: false,
});
const MacDock = dynamic(() => import("./MacDock"), { ssr: false });
const PixelCat = dynamic(() => import("./PixelCat"), { ssr: false });
const OSWindow = dynamic(() => import("./OSWindow"), { ssr: false });
const OSWindowStack = dynamic(
  () => import("./OSWindow").then((m) => m.OSWindowStack),
  { ssr: false }
);

function AppWindowFallback() {
  return (
    <div className="flex-1 min-h-0 px-2.5 pb-2.5 flex flex-col">
      <div className="flex-1 min-h-0 rounded-[10px] border border-current/10 p-4 space-y-3 animate-pulse">
        <div className="h-5 w-40 rounded-md bg-current/10" />
        <div className="h-32 w-full rounded-[10px] bg-current/[0.06]" />
        <div className="grid grid-cols-2 gap-3">
          <div className="h-20 rounded-[10px] bg-current/[0.06]" />
          <div className="h-20 rounded-[10px] bg-current/[0.06]" />
        </div>
      </div>
    </div>
  );
}

const APP_LOADERS: Record<AppId, () => Promise<unknown>> = {
  projects: () => import("@/components/apps/ProjectsApp"),
  about: () => import("@/components/apps/AboutApp"),
  terminal: () => import("@/components/apps/TerminalApp"),
  resume: () => import("@/components/apps/ResumeApp"),
  gallery: () => import("@/components/apps/GalleryApp"),
  music: () => import("@/components/apps/MusicApp"),
  github: () => import("@/components/apps/GitHubApp"),
  contact: () => import("@/components/apps/ContactApp"),
  trash: () => import("@/components/apps/TrashApp"),
};

const prefetchedChunks = new Set<string>();

function prefetchAppChunk(id: AppId) {
  const resolvedId: AppId = id === "projects" ? "gallery" : id;
  if (!prefetchedChunks.has("os-window")) {
    prefetchedChunks.add("os-window");
    void import("./OSWindow");
  }
  if (!prefetchedChunks.has(resolvedId)) {
    prefetchedChunks.add(resolvedId);
    void APP_LOADERS[resolvedId]();
    if (resolvedId === "trash") {
      void fetch("/api/bin-ideas").catch(() => {});
    }
  }
}

const ProjectsApp = dynamic(() => import("@/components/apps/ProjectsApp"), {
  ssr: false,
  loading: AppWindowFallback,
});
const AboutApp = dynamic(() => import("@/components/apps/AboutApp"), {
  ssr: false,
  loading: AppWindowFallback,
});
const TerminalApp = dynamic(() => import("@/components/apps/TerminalApp"), {
  ssr: false,
  loading: AppWindowFallback,
});
const ResumeApp = dynamic(() => import("@/components/apps/ResumeApp"), {
  ssr: false,
  loading: AppWindowFallback,
});
const GalleryApp = dynamic(() => import("@/components/apps/GalleryApp"), {
  ssr: false,
  loading: AppWindowFallback,
});
const MusicApp = dynamic(() => import("@/components/apps/MusicApp"), {
  ssr: false,
  loading: AppWindowFallback,
});
const GitHubApp = dynamic(() => import("@/components/apps/GitHubApp"), {
  ssr: false,
  loading: AppWindowFallback,
});
const ContactApp = dynamic(() => import("@/components/apps/ContactApp"), {
  ssr: false,
  loading: AppWindowFallback,
});
const TrashApp = dynamic(() => import("@/components/apps/TrashApp"), {
  ssr: false,
  loading: AppWindowFallback,
});

function buildBaseWindows(profile: ProfileData): Record<AppId, WindowState> {
  return {
    projects: {
      id: "projects",
      title: "Projects",
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 100,
      defaultPos: { x: 180, y: 86 },
      defaultSize: { width: 960, height: 610 },
    },
    about: {
      id: "about",
      title: "About Me",
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 100,
      defaultPos: { x: 240, y: 78 },
      defaultSize: { width: 760, height: 590 },
    },
    terminal: {
      id: "terminal",
      title: `${profile.shortName} — skill package@2.6 — 86×30`,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 100,
      defaultPos: { x: 295, y: 96 },
      defaultSize: { width: 740, height: 520 },
    },
    resume: {
      id: "resume",
      title: `Resume.pdf — ${profile.name}`,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 100,
      defaultPos: { x: 200, y: 68 },
      defaultSize: { width: 840, height: 640 },
    },
    gallery: {
      id: "gallery",
      title: "Project Explore",
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 100,
      defaultPos: { x: 210, y: 72 },
      defaultSize: { width: 840, height: 590 },
    },
    music: {
      id: "music",
      title: "Spotify",
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 100,
      defaultPos: { x: 490, y: 105 },
      defaultSize: { width: 440, height: 530 },
    },
    github: {
      id: "github",
      title: `GitHub — @${(profile.githubUsername || "ddfrnnd").replace(/^@/, "")}`,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 100,
      defaultPos: { x: 220, y: 74 },
      defaultSize: { width: 820, height: 595 },
    },
    contact: {
      id: "contact",
      title: `New Message — ${profile.name}`,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 100,
      defaultPos: { x: 340, y: 88 },
      defaultSize: { width: 620, height: 560 },
    },
    trash: {
      id: "trash",
      title: "Bin of Ideas — sites that make work easier",
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 100,
      defaultPos: { x: 185, y: 74 },
      defaultSize: { width: 880, height: 590 },
    },
  };
}

function buildInitialWindows(
  profile: ProfileData,
  projects: ProjectItem[]
): Record<WindowId, WindowState> {
  const base = buildBaseWindows(profile);
  const projectWindows: Record<WindowId, WindowState> = projects.reduce(
    (acc, project, idx) => {
      const winId: WindowId = `project:${project.id}`;
      acc[winId] = {
        id: winId,
        title: project.title,
        isOpen: false,
        isMinimized: false,
        isMaximized: false,
        zIndex: 100,
        defaultPos: { x: 170 + (idx % 6) * 28, y: 74 + (idx % 6) * 20 },
        defaultSize: { width: 920, height: 610 },
      };
      return acc;
    },
    {} as Record<WindowId, WindowState>
  );

  return {
    ...base,
    ...projectWindows,
  };
}

const APP_IDS: AppId[] = [
  "projects",
  "about",
  "terminal",
  "resume",
  "gallery",
  "music",
  "github",
  "contact",
  "trash",
];

export default function DesktopOS() {
  const { profile, projects, desktopItems } = usePortfolio();

  const [theme, setTheme] = useState<ThemeMode>("light");
  const [windows, setWindows] = useState<Record<WindowId, WindowState>>(() =>
    buildInitialWindows(profile, projects)
  );
  const topZRef = useRef(110);
  const [focusedWindow, setFocusedWindow] = useState<WindowId | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    projects[0]?.id ?? ""
  );
  const [selectedDesktopId, setSelectedDesktopId] = useState<string | null>(
    null
  );
  const [layoutKey, setLayoutKey] = useState(0);
  const [notifVisible, setNotifVisible] = useState(true);
  const [unreadMail, setUnreadMail] = useState(true);
  const [catEnabled, setCatEnabled] = useState(false);
  const [viewportMode, setViewportMode] = useState<"ssr" | "desktop" | "mobile">("ssr");
  const isDesktop = viewportMode === "desktop";
  const showDesktopShell = viewportMode !== "mobile";
  const showMobileShell = viewportMode !== "desktop";

  const desktopRef = useRef<HTMLDivElement>(null);

  // Require both desktop width (>=1024px) and comfortable height (>=540px) so phones in landscape
  // and portrait tablets stay in the touch-optimized Mobile/iPadOS shell without icon overlap.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (min-height: 540px)");
    const sync = () => {
      setViewportMode(mq.matches ? "desktop" : "mobile");
      if (mq.matches) {
        setLayoutKey((k) => k + 1);
      }
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Sync theme attribute on <html> for scrollbar & selection tokens
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const openApp = useCallback(
    (id: AppId, projectId?: string) => {
      // Unify generic "projects" triggers into Project Explore ("gallery");
      // keep direct project:<id> windows for individual project cards/thumbnails.
      const targetWinId: WindowId =
        (id === "projects" || id === "gallery") && projectId
          ? `project:${projectId}`
          : id === "projects"
            ? "gallery"
            : id;

      if (projectId) {
        setSelectedProjectId(projectId);
      }
      if (id === "contact") {
        setUnreadMail(false);
      }
      topZRef.current += 1;
      const nextZ = topZRef.current;
      setWindows((prev) => {
        const existing = prev[targetWinId];
        if (existing) {
          return {
            ...prev,
            [targetWinId]: {
              ...existing,
              isOpen: true,
              isMinimized: false,
              zIndex: nextZ,
            },
          };
        }

        // Support opening newly added CMS project windows dynamically
        if (projectId) {
          const proj = projects.find((p) => p.id === projectId);
          if (proj) {
            return {
              ...prev,
              [targetWinId]: {
                id: targetWinId,
                title: proj.title,
                isOpen: true,
                isMinimized: false,
                isMaximized: false,
                zIndex: nextZ,
                defaultPos: { x: 190, y: 84 },
                defaultSize: { width: 920, height: 610 },
              },
            };
          }
        }
        return prev;
      });
      setFocusedWindow(targetWinId);
    },
    [projects]
  );

  const focusWindow = useCallback((id: WindowId) => {
    topZRef.current += 1;
    const nextZ = topZRef.current;
    setWindows((prev) => {
      const target = prev[id];
      if (!target) return prev;
      return {
        ...prev,
        [id]: { ...target, zIndex: nextZ, isMinimized: false },
      };
    });
    setFocusedWindow(id);
  }, []);

  const closeWindow = useCallback((id: WindowId) => {
    setWindows((prev) => {
      const target = prev[id];
      if (!target) return prev;
      return {
        ...prev,
        [id]: {
          ...target,
          isOpen: false,
          isMinimized: false,
          isMaximized: false,
        },
      };
    });
    setFocusedWindow((curr) => (curr === id ? null : curr));
  }, []);

  const minimizeWindow = useCallback((id: WindowId) => {
    setWindows((prev) => {
      const target = prev[id];
      if (!target) return prev;
      return {
        ...prev,
        [id]: { ...target, isMinimized: true },
      };
    });
    setFocusedWindow((curr) => (curr === id ? null : curr));
  }, []);

  const toggleMaximizeWindow = useCallback((id: WindowId) => {
    setWindows((prev) => {
      const target = prev[id];
      if (!target) return prev;
      return {
        ...prev,
        [id]: { ...target, isMaximized: !target.isMaximized },
      };
    });
  }, []);

  const closeAllWindows = useCallback(() => {
    setWindows((prev) => {
      const next = { ...prev };
      (Object.keys(next) as WindowId[]).forEach((key) => {
        next[key] = {
          ...next[key],
          isOpen: false,
          isMinimized: false,
          isMaximized: false,
        };
      });
      return next;
    });
    setFocusedWindow(null);
  }, []);

  // Keyboard Escape closes the currently focused window (unless an inner overlay handled it)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented) return;
      if (e.key === "Escape" && focusedWindow) {
        closeWindow(focusedWindow);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [focusedWindow, closeWindow]);

  const resolvedDesktopItems: DesktopItemConfig[] = useMemo(() => {
    return desktopItems.map((item) => {
      if (item.kind === "project" && item.projectId) {
        const linked = projects.find((p) => p.id === item.projectId);
        if (linked && !item.thumbnail) {
          return { ...item, thumbnail: linked.image };
        }
      }
      return item;
    });
  }, [desktopItems, projects]);

  const activeProject =
    projects.find((p) => p.id === selectedProjectId) ?? projects[0];

  const anyProjectWindowOpen = projects.some(
    (p) => windows[`project:${p.id}`]?.isOpen
  );

  const openAppsMap = APP_IDS.reduce((acc, key) => {
    acc[key] =
      key === "gallery"
        ? Boolean(windows.gallery?.isOpen) ||
          Boolean(windows.projects?.isOpen) ||
          anyProjectWindowOpen
        : Boolean(windows[key]?.isOpen);
    return acc;
  }, {} as Record<AppId, boolean>);

  const focusedMenuApp: AppId | null = focusedWindow
    ? focusedWindow.startsWith("project:") || focusedWindow === "projects"
      ? "gallery"
      : (focusedWindow as AppId)
    : null;

  const renderWindowContent = (id: WindowId) => {
    if (id.startsWith("project:")) {
      const projId = id.slice("project:".length);
      return (
        <ProjectsApp
          theme={theme}
          selectedProjectId={projId}
          onSelectProject={setSelectedProjectId}
          onOpenApp={(target) => openApp(target)}
          showProjectTabs={false}
        />
      );
    }

    switch (id) {
      case "projects":
        return (
          <ProjectsApp
            theme={theme}
            selectedProjectId={selectedProjectId}
            onSelectProject={setSelectedProjectId}
            onOpenApp={(target) => openApp(target)}
            showProjectTabs
          />
        );
      case "about":
        return <AboutApp theme={theme} onOpenApp={(target) => openApp(target)} />;
      case "terminal":
        return (
          <TerminalApp
            theme={theme}
            onOpenApp={openApp}
            onToggleTheme={toggleTheme}
            onToggleCat={() => setCatEnabled((c) => !c)}
          />
        );
      case "resume":
        return <ResumeApp theme={theme} />;
      case "gallery":
        return (
          <GalleryApp
            theme={theme}
            onOpenApp={(target) => openApp(target)}
          />
        );
      case "music":
        return <MusicApp theme={theme} />;
      case "github":
        return <GitHubApp theme={theme} />;
      case "contact":
        return <ContactApp theme={theme} />;
      case "trash":
        return <TrashApp theme={theme} />;
    }
  };

  const isDark = theme === "dark";

  return (
    <div
      className={`relative h-dvh w-screen overflow-hidden select-none transition-colors duration-200 ${
        isDark ? "bg-[#121418] text-white" : "bg-[#D9DCE1] text-slate-900"
      }`}
    >
      {/* Editorial Studio Portrait Wallpaper (seamless cutout + subtle optical parallax) */}
      <StudioPortraitWallpaper portrait={profile.portrait} theme={theme} />

      {/* Top macOS Menu Bar */}
      <MenuBar
        theme={theme}
        viewportMode={viewportMode}
        activeApp={focusedMenuApp}
        catEnabled={catEnabled}
        onToggleTheme={toggleTheme}
        onOpenApp={(id) => openApp(id)}
        onPrefetchApp={prefetchAppChunk}
        onResetLayout={() => setLayoutKey((k) => k + 1)}
        onCloseAll={closeAllWindows}
        onToggleCat={() => setCatEnabled((c) => !c)}
      />

      {/* Desktop Top-Left Studio Caption */}
      {showDesktopShell && (
        <div
          className={`fixed top-12 left-5 z-[15] ${
            viewportMode === "ssr" ? "hidden lg:block" : "block"
          } pointer-events-none max-w-[270px] transition-colors ${
            isDark
              ? "text-white/75 desktop-label-dark"
              : "text-slate-800/85 desktop-label-light"
          }`}
        >
          <p className="text-[12px] font-semibold tracking-[-0.01em]">
            {profile.role}
          </p>
          <p className="text-[11px] opacity-80 mt-0.5 leading-snug">
            {profile.location} · Drag icons or click any app
          </p>
        </div>
      )}

      {/* Top-Right Availability Notification Banner (desktop only) */}
      {isDesktop && (
        <NotificationBanner
          theme={theme}
          visible={notifVisible}
          onOpenContact={() => openApp("contact")}
          onPrefetchContact={() => prefetchAppChunk("contact")}
          onDismiss={() => setNotifVisible(false)}
        />
      )}

      {/* DESKTOP CANVAS (lg+ & h>=540) — SSR-rendered for instant desktop paint, unmounted on mobile/tablet after hydration */}
      {showDesktopShell && (
        <main
          ref={desktopRef}
          onMouseDown={(e) => {
            if (e.target === desktopRef.current) {
              setSelectedDesktopId(null);
            }
          }}
          className={`${
            viewportMode === "ssr" ? "hidden lg:block" : "block"
          } relative w-full h-full pt-8 pb-24`}
          aria-label={`${profile.name} Portfolio`}
        >
          <h1 className="sr-only">
            {profile.name} — {profile.role}
          </h1>
          {/* Curated Draggable Desktop Icons & Project Previews */}
          {resolvedDesktopItems.map((item) => (
            <DesktopIcon
              key={item.id}
              item={item}
              theme={theme}
              dragConstraints={desktopRef}
              isSelected={selectedDesktopId === item.id}
              layoutKey={layoutKey}
              onSelect={() => setSelectedDesktopId(item.id)}
              onPrefetch={() => prefetchAppChunk(item.appId)}
              onActivate={() => openApp(item.appId, item.projectId)}
            />
          ))}

          {/* Floating Multi-Window Layer wrapped in AnimatePresence for smooth close exits */}
          {isDesktop && (
            <OSWindowStack>
              {(Object.values(windows) as WindowState[])
                .filter((w) => w.isOpen)
                .map((win) => (
                  <OSWindow
                    key={win.id}
                    win={win}
                    theme={theme}
                    isFocused={focusedWindow === win.id}
                    dragConstraints={desktopRef}
                    titleIcon={
                      win.id === "terminal" ? (
                        <Folder
                          size={15}
                          aria-hidden="true"
                          className="text-[#38BDF8] fill-[#38BDF8]"
                        />
                      ) : win.id === "resume" ? (
                        <FileText
                          size={15}
                          aria-hidden="true"
                          className="text-[#FF3B30]"
                        />
                      ) : win.id === "music" ? (
                        <SpotifyAppIcon className="w-4 h-4" />
                      ) : win.id === "github" ? (
                        <GitHubAppIcon className="w-4 h-4" />
                      ) : undefined
                    }
                    headerTitle={
                      win.id === "projects" && activeProject ? (
                        <span
                          className={`text-[13px] font-semibold truncate tracking-[-0.015em] ${
                            isDark ? "text-[#F5F5F7]" : "text-[#1D1D1F]"
                          }`}
                        >
                          {activeProject.title}
                        </span>
                      ) : undefined
                    }
                    onFocus={() => focusWindow(win.id)}
                    onClose={() => closeWindow(win.id)}
                    onMinimize={() => minimizeWindow(win.id)}
                    onToggleMaximize={() => toggleMaximizeWindow(win.id)}
                  >
                    {renderWindowContent(win.id)}
                  </OSWindow>
                ))}
            </OSWindowStack>
          )}
        </main>
      )}

      {/* MOBILE / IPADOS ADAPTATION (< lg or short landscape) — SSR-rendered for instant mobile LCP, unmounted on desktop after hydration */}
      {showMobileShell && (
        <MobileOS
          theme={theme}
          isSsrShell={viewportMode === "ssr"}
          activeApp={
            viewportMode === "mobile" &&
            focusedWindow &&
            windows[focusedWindow]?.isOpen
              ? focusedWindow
              : null
          }
          activeAppTitle={
            focusedWindow && windows[focusedWindow]
              ? windows[focusedWindow].title
              : ""
          }
          unreadMail={unreadMail}
          onOpenApp={openApp}
          onPrefetchApp={prefetchAppChunk}
          onCloseApp={() => focusedWindow && closeWindow(focusedWindow)}
          renderAppContent={renderWindowContent}
        />
      )}

      {/* Playful Cat Companion & Bottom-Left Toggle (desktop only) */}
      {isDesktop && (
        <PixelCat
          theme={theme}
          enabled={catEnabled}
          onToggle={() => setCatEnabled((c) => !c)}
        />
      )}

      {/* Bottom-Right Subtle Signature Pill (wide desktop only) */}
      {isDesktop && (
        <div className="fixed bottom-4 right-4 z-[50] hidden xl:flex items-center">
          <button
            type="button"
            onClick={() => openApp("about")}
            onPointerEnter={() => prefetchAppChunk("about")}
            onFocus={() => prefetchAppChunk("about")}
            className={`os-focus flex items-center gap-2 px-3 min-h-[32px] py-1.5 rounded-full backdrop-blur-2xl text-[11.5px] font-semibold transition-[background-color,transform] duration-150 active:scale-[0.98] cursor-pointer border ${
              isDark
                ? "bg-[#151821]/68 border-white/14 text-white/85 hover:bg-[#1C202C]/85"
                : "bg-white/75 border-slate-900/12 text-slate-800 hover:bg-white/92 shadow-sm"
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>{profile.name} · Portfolio</span>
          </button>
        </div>
      )}

      {/* Bottom-Center Authentic macOS Magnification Dock + Theme Switch */}
      {isDesktop && (
        <MacDock
          theme={theme}
          openApps={openAppsMap}
          unreadMail={unreadMail}
          onOpenApp={(id) => openApp(id)}
          onPrefetchApp={prefetchAppChunk}
          onToggleTheme={toggleTheme}
        />
      )}
    </div>
  );
}
