"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Folder } from "lucide-react";
import { DESKTOP_ITEMS, PROFILE, PROJECTS } from "@/data/portfolio";
import { AppId, ThemeMode, WindowId, WindowState } from "@/types/os";
import MenuBar from "./MenuBar";
import NotificationBanner from "./NotificationBanner";
import DesktopIcon from "./DesktopIcon";
import MacDock from "./MacDock";
import OSWindow from "./OSWindow";
import PixelCat from "./PixelCat";
import MobileOS from "./MobileOS";
import ProjectsApp from "@/components/apps/ProjectsApp";
import AboutApp from "@/components/apps/AboutApp";
import TerminalApp from "@/components/apps/TerminalApp";
import ResumeApp from "@/components/apps/ResumeApp";
import GalleryApp from "@/components/apps/GalleryApp";
import MusicApp from "@/components/apps/MusicApp";
import ContactApp from "@/components/apps/ContactApp";
import TrashApp from "@/components/apps/TrashApp";

const INITIAL_WINDOWS: Record<AppId, WindowState> = {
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
    title: "ddfrnnd — skill package@2.6 — 86×30",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 100,
    defaultPos: { x: 295, y: 96 },
    defaultSize: { width: 740, height: 520 },
  },
  resume: {
    id: "resume",
    title: "Resume — Dede Fernanda.notes",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 100,
    defaultPos: { x: 215, y: 84 },
    defaultSize: { width: 800, height: 560 },
  },
  gallery: {
    id: "gallery",
    title: "Design Explore",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 100,
    defaultPos: { x: 210, y: 72 },
    defaultSize: { width: 840, height: 590 },
  },
  music: {
    id: "music",
    title: "Studio Radio",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 100,
    defaultPos: { x: 520, y: 150 },
    defaultSize: { width: 410, height: 420 },
  },
  contact: {
    id: "contact",
    title: "New Message — Dede Fernanda",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 100,
    defaultPos: { x: 340, y: 88 },
    defaultSize: { width: 620, height: 560 },
  },
  trash: {
    id: "trash",
    title: "Bin of Ideas",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 100,
    defaultPos: { x: 310, y: 120 },
    defaultSize: { width: 680, height: 430 },
  },
};

const INITIAL_PROJECT_WINDOWS: Record<WindowId, WindowState> = PROJECTS.reduce(
  (acc, project, idx) => {
    const winId: WindowId = `project:${project.id}`;
    acc[winId] = {
      id: winId,
      title: project.title,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 100,
      defaultPos: { x: 170 + idx * 28, y: 74 + idx * 20 },
      defaultSize: { width: 920, height: 610 },
    };
    return acc;
  },
  {} as Record<WindowId, WindowState>
);

const ALL_INITIAL_WINDOWS: Record<WindowId, WindowState> = {
  ...INITIAL_WINDOWS,
  ...INITIAL_PROJECT_WINDOWS,
};

export default function DesktopOS() {
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [windows, setWindows] = useState<Record<WindowId, WindowState>>(
    ALL_INITIAL_WINDOWS
  );
  const topZRef = useRef(110);
  const [focusedWindow, setFocusedWindow] = useState<WindowId | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<string>(PROJECTS[0].id);
  const [selectedDesktopId, setSelectedDesktopId] = useState<string | null>(null);
  const [layoutKey, setLayoutKey] = useState(0);
  const [notifVisible, setNotifVisible] = useState(true);
  const [unreadMail, setUnreadMail] = useState(true);
  const [catEnabled, setCatEnabled] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);

  const desktopRef = useRef<HTMLDivElement>(null);

  // Track desktop breakpoint so Framer Motion dragConstraints never measures a hidden 0x0 container
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => {
      setIsDesktop(mq.matches);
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
      const targetWinId: WindowId =
        id === "projects" && projectId ? `project:${projectId}` : id;

      if (projectId) {
        setSelectedProjectId(projectId);
      }
      if (id === "contact") {
        setUnreadMail(false);
      }
      topZRef.current += 1;
      const nextZ = topZRef.current;
      setWindows((prev) => {
        const target = prev[targetWinId];
        if (!target) return prev;
        return {
          ...prev,
          [targetWinId]: {
            ...target,
            isOpen: true,
            isMinimized: false,
            zIndex: nextZ,
          },
        };
      });
      setFocusedWindow(targetWinId);
    },
    []
  );

  const focusWindow = useCallback((id: WindowId) => {
    topZRef.current += 1;
    const nextZ = topZRef.current;
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], zIndex: nextZ, isMinimized: false },
    }));
    setFocusedWindow(id);
  }, []);

  const closeWindow = useCallback((id: WindowId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], isOpen: false, isMinimized: false, isMaximized: false },
    }));
    setFocusedWindow((curr) => (curr === id ? null : curr));
  }, []);

  const minimizeWindow = useCallback((id: WindowId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], isMinimized: true },
    }));
    setFocusedWindow((curr) => (curr === id ? null : curr));
  }, []);

  const toggleMaximizeWindow = useCallback((id: WindowId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], isMaximized: !prev[id].isMaximized },
    }));
  }, []);

  const closeAllWindows = useCallback(() => {
    setWindows((prev) => {
      const next = { ...prev };
      (Object.keys(next) as WindowId[]).forEach((key) => {
        next[key] = { ...next[key], isOpen: false, isMinimized: false, isMaximized: false };
      });
      return next;
    });
    setFocusedWindow(null);
  }, []);

  // Keyboard Escape closes the currently focused window
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && focusedWindow) {
        closeWindow(focusedWindow);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [focusedWindow, closeWindow]);

  const activeProject =
    PROJECTS.find((p) => p.id === selectedProjectId) ?? PROJECTS[0];

  const anyProjectWindowOpen = PROJECTS.some(
    (p) => windows[`project:${p.id}`]?.isOpen
  );

  const openAppsMap = (Object.keys(INITIAL_WINDOWS) as AppId[]).reduce(
    (acc, key) => {
      acc[key] =
        key === "projects"
          ? windows.projects.isOpen || anyProjectWindowOpen
          : windows[key].isOpen;
      return acc;
    },
    {} as Record<AppId, boolean>
  );

  const focusedMenuApp: AppId | null = focusedWindow
    ? focusedWindow.startsWith("project:")
      ? "projects"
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
            onOpenProjectCase={(projId) => openApp("projects", projId)}
          />
        );
      case "music":
        return <MusicApp theme={theme} />;
      case "contact":
        return <ContactApp theme={theme} />;
      case "trash":
        return <TrashApp theme={theme} />;
    }
  };

  const isDark = theme === "dark";

  return (
    <div
      className={`relative h-screen w-screen overflow-hidden transition-colors duration-500 ${
        isDark ? "bg-[#121418] text-white" : "bg-[#D9DCE1] text-slate-900"
      }`}
    >
      {/* Grasio-Style Blurred Studio Portrait Backdrop (using Dede Fernanda's real photo) */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Seamless neutral studio backdrop gradient */}
        <div
          className={`absolute inset-0 transition-opacity duration-500 ${
            isDark
              ? "bg-[radial-gradient(ellipse_at_50%_40%,#242832_0%,#15171D_56%,#0C0D11_100%)]"
              : "bg-[radial-gradient(ellipse_at_50%_42%,#E8EAEF_0%,#D8DBE0_54%,#C9CDD4_100%)]"
          }`}
        />

        {/* Centered optical-blur personal portrait melting seamlessly into studio backdrop */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative h-[106vh] aspect-[2/3] grasio-portrait-mask flex items-center justify-center">
            <img
              src={PROFILE.portrait}
              alt=""
              className={`h-full w-full object-cover object-top transition-all duration-700 ${
                isDark
                  ? "blur-[10px] scale-[1.04] brightness-[0.42] contrast-[1.16] saturate-[0.82] opacity-90"
                  : "blur-[9px] scale-[1.04] brightness-[1.01] contrast-[0.98] opacity-95"
              }`}
              draggable={false}
            />
          </div>
        </div>

        {/* Soft radial studio airbrush melt matching backdrop color */}
        <div
          className={`absolute inset-0 transition-opacity duration-500 ${
            isDark
              ? "bg-[radial-gradient(ellipse_at_50%_46%,transparent_24%,rgba(18,20,24,0.68)_54%,#121418_78%)]"
              : "bg-[radial-gradient(ellipse_at_50%_46%,transparent_26%,rgba(216,219,224,0.52)_56%,#D8DBE0_82%)]"
          }`}
        />
      </div>

      {/* Top macOS Menu Bar */}
      <MenuBar
        theme={theme}
        activeApp={focusedMenuApp}
        catEnabled={catEnabled}
        onToggleTheme={toggleTheme}
        onOpenApp={(id) => openApp(id)}
        onResetLayout={() => setLayoutKey((k) => k + 1)}
        onCloseAll={closeAllWindows}
        onToggleCat={() => setCatEnabled((c) => !c)}
      />

      {/* Desktop Top-Left Studio Caption (Grasio Justin inspired quiet presence) */}
      <div
        className={`fixed top-12 left-5 z-[20] hidden md:block pointer-events-none max-w-[270px] transition-colors ${
          isDark
            ? "text-white/75 desktop-label-dark"
            : "text-slate-800/85 desktop-label-light"
        }`}
      >
        <p className="text-[12px] font-semibold tracking-[-0.01em]">
          {PROFILE.role}
        </p>
        <p className="text-[11px] opacity-80 mt-0.5 leading-snug">
          Brebes, ID · Drag icons or click any app
        </p>
      </div>

      {/* Top-Right macOS Availability Notification Banner */}
      <NotificationBanner
        theme={theme}
        visible={notifVisible}
        onOpenContact={() => openApp("contact")}
        onDismiss={() => setNotifVisible(false)}
      />

      {/* DESKTOP CANVAS (md+) — only mounts when viewport >= 768px so drag constraints never clamp to 0x0 */}
      {isDesktop && (
        <main
          ref={desktopRef}
          onMouseDown={(e) => {
            if (e.target === desktopRef.current) {
              setSelectedDesktopId(null);
            }
          }}
          className="hidden md:block relative z-10 w-full h-full pt-8 pb-24"
          aria-label="Interactive Portfolio Desktop"
        >
          {/* Curated Draggable Desktop Icons & Project Previews */}
          {DESKTOP_ITEMS.map((item) => (
            <DesktopIcon
              key={item.id}
              item={item}
              theme={theme}
              dragConstraints={desktopRef}
              isSelected={selectedDesktopId === item.id}
              layoutKey={layoutKey}
              onSelect={() => setSelectedDesktopId(item.id)}
              onActivate={() => openApp(item.appId, item.projectId)}
            />
          ))}

          {/* Floating Multi-Window Layer */}
          <AnimatePresence>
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
                        className="text-[#38BDF8] fill-[#38BDF8]"
                      />
                    ) : undefined
                  }
                  headerTitle={
                    win.id === "projects" ? (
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
          </AnimatePresence>
        </main>
      )}

      {/* MOBILE / IPADOS ADAPTATION (< md) */}
      {!isDesktop && (
        <MobileOS
          theme={theme}
          activeApp={
            focusedWindow && windows[focusedWindow]?.isOpen ? focusedWindow : null
          }
          activeAppTitle={focusedWindow ? windows[focusedWindow].title : ""}
          unreadMail={unreadMail}
          onToggleTheme={toggleTheme}
          onOpenApp={openApp}
          onCloseApp={() => focusedWindow && closeWindow(focusedWindow)}
          renderAppContent={renderWindowContent}
        />
      )}

      {/* Playful MyOS-style Cat Companion & Bottom-Left Toggle */}
      <PixelCat
        theme={theme}
        enabled={catEnabled}
        onToggle={() => setCatEnabled((c) => !c)}
      />

      {/* Bottom-Right Subtle Signature Pill */}
      <div className="fixed bottom-4 right-4 z-[850] hidden xl:flex items-center">
        <button
          type="button"
          onClick={() => openApp("about")}
          className={`os-focus flex items-center gap-2 px-3 py-1.5 rounded-full backdrop-blur-2xl text-[11.5px] font-semibold transition-all cursor-pointer border ${
            isDark
              ? "bg-[#151821]/68 border-white/14 text-white/85 hover:bg-[#1C202C]/85"
              : "bg-white/75 border-slate-900/12 text-slate-800 hover:bg-white/92 shadow-sm"
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span>DedeOS · 2026</span>
        </button>
      </div>

      {/* Bottom-Center Authentic macOS Magnification Dock + Theme Switch */}
      <MacDock
        theme={theme}
        openApps={openAppsMap}
        unreadMail={unreadMail}
        onOpenApp={(id) => openApp(id)}
        onToggleTheme={toggleTheme}
      />
    </div>
  );
}
