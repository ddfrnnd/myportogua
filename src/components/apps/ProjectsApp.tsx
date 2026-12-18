"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { getProjectImages } from "@/lib/project-media";
import { AppId, ProjectItem, ThemeMode } from "@/types/os";
import { WindowTabBar, windowButtonClass } from "@/components/os/WindowUI";
import { BrandLogo } from "@/components/ui/BrandLogo";
import ProjectImage from "@/components/ui/ProjectImage";

interface ProjectsAppProps {
  theme: ThemeMode;
  selectedProjectId: string;
  onSelectProject: (id: string) => void;
  onOpenApp: (id: AppId) => void;
  /** Show multi-project switcher tabs (false when opened from Project Explore or dedicated desktop window) */
  showProjectTabs?: boolean;
  /** Optional inline back handler when rendered inside Project Explore */
  onBackToExplore?: () => void;
}

export default function ProjectsApp({
  theme,
  selectedProjectId,
  onSelectProject,
  onOpenApp,
  showProjectTabs = true,
  onBackToExplore,
}: ProjectsAppProps) {
  const { projects } = usePortfolio();
  const [lightboxPhase, setLightboxPhase] = useState<
    "closed" | "open" | "closing"
  >("closed");
  const lightboxCloseTimerRef = useRef<number | null>(null);
  const [slideState, setSlideState] = useState<{
    projectId: string;
    index: number;
  }>({ projectId: "", index: 0 });
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const swipeStartXRef = useRef<number | null>(null);
  const isDark = theme === "dark";

  const openLightbox = useCallback(() => {
    if (lightboxCloseTimerRef.current) {
      window.clearTimeout(lightboxCloseTimerRef.current);
      lightboxCloseTimerRef.current = null;
    }
    setLightboxPhase("open");
  }, []);

  const closeLightbox = useCallback(() => {
    if (lightboxPhase !== "open") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLightboxPhase("closed");
      return;
    }
    setLightboxPhase("closing");
    lightboxCloseTimerRef.current = window.setTimeout(() => {
      lightboxCloseTimerRef.current = null;
      setLightboxPhase("closed");
    }, 160);
  }, [lightboxPhase]);

  useEffect(() => {
    return () => {
      if (lightboxCloseTimerRef.current) {
        window.clearTimeout(lightboxCloseTimerRef.current);
      }
    };
  }, []);

  const activeProject: ProjectItem | undefined =
    projects.find((p) => p.id === selectedProjectId) ?? projects[0];

  const projectImages = useMemo(
    () => (activeProject ? getProjectImages(activeProject) : []),
    [activeProject]
  );

  const activeSlideIndex =
    activeProject && slideState.projectId === activeProject.id
      ? Math.min(slideState.index, Math.max(0, projectImages.length - 1))
      : 0;

  const currentImage =
    projectImages[activeSlideIndex] ?? activeProject?.image ?? "";

  const goToSlide = useCallback(
    (nextIndex: number) => {
      if (!activeProject || projectImages.length <= 1) return;
      const wrapped =
        ((nextIndex % projectImages.length) + projectImages.length) %
        projectImages.length;
      setSlideState({ projectId: activeProject.id, index: wrapped });
    },
    [activeProject, projectImages.length]
  );

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [activeProject?.id]);

  // Lightbox Escape & ArrowLeft/ArrowRight navigation
  useEffect(() => {
    if (lightboxPhase !== "open") return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        closeLightbox();
      } else if (e.key === "ArrowLeft" && projectImages.length > 1) {
        e.preventDefault();
        goToSlide(activeSlideIndex - 1);
      } else if (e.key === "ArrowRight" && projectImages.length > 1) {
        e.preventDefault();
        goToSlide(activeSlideIndex + 1);
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [
    lightboxPhase,
    projectImages.length,
    activeSlideIndex,
    goToSlide,
    closeLightbox,
  ]);

  if (!activeProject) {
    return (
      <div className="flex-1 min-h-0 flex items-center justify-center p-6 text-center">
        <p className="text-[13px] opacity-70">
          Belum ada project yang ditampilkan. Tambahkan melalui Backoffice CMS.
        </p>
      </div>
    );
  }

  const projectTabs = projects.map((p) => ({
    id: p.id,
    label: p.shortName,
  }));

  return (
    <div className="flex-1 min-h-0 flex flex-col relative">
      {/* Inline back header when opened from Project Explore */}
      {onBackToExplore && (
        <div className="flex items-center justify-between gap-2 px-2.5 pt-2.5 lg:pt-0 pb-2 flex-shrink-0">
          <button
            type="button"
            onClick={onBackToExplore}
            className={`os-focus inline-flex items-center gap-1.5 px-3 min-h-[34px] rounded-full text-[12.5px] font-semibold transition-[background-color,transform] duration-150 active:scale-[0.97] cursor-pointer touch-manipulation ${
              isDark
                ? "bg-[#2C2D35] hover:bg-[#3A3C46] text-white ring-1 ring-white/[0.07]"
                : "bg-[#E6E6EA] hover:bg-[#DADAE0] text-[#1D1D1F]"
            }`}
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Project Explore</span>
          </button>
          <span
            className={`text-[12px] font-medium truncate px-1 ${
              isDark ? "text-slate-400" : "text-[#636366]"
            }`}
          >
            {activeProject.category} · {activeProject.year}
          </span>
        </div>
      )}

      {/* Pill Project Tabs right under Titlebar (hidden for dedicated single-project windows) */}
      {showProjectTabs && !onBackToExplore && (
        <WindowTabBar
          tabs={projectTabs}
          activeTab={activeProject.id}
          onSelect={onSelectProject}
          theme={theme}
          layoutGroupId="projects"
        />
      )}

      {/* Inset Rounded Case Study Viewport (concentric with 20px window) */}
      <div
        className={`flex-1 min-h-0 px-2.5 pb-2.5 ${
          showProjectTabs || onBackToExplore ? "" : "pt-2.5 lg:pt-0"
        } flex flex-col`}
      >
        <div
          ref={scrollContainerRef}
          className={`flex-1 min-h-0 rounded-[10px] overflow-y-auto overscroll-y-contain touch-pan-y os-scroll border ${
            isDark
              ? "bg-[#15161B] border-white/[0.08]"
              : "bg-[#F5F5F7] border-black/[0.06]"
          }`}
        >
          <div
            key={activeProject.id}
            className="tab-panel-enter max-w-6xl mx-auto w-full p-3.5 @3xl:p-5 space-y-4 @4xl:space-y-5"
          >
              {/* Showcase Image Carousel + Summary Banner (side-by-side when maximized!) */}
              <div className="grid grid-cols-1 @5xl:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] gap-4 items-start">
                {/* Natural-Proportion Showcase Image Frame + Multi-Photo Controls */}
                <div className="space-y-2 min-w-0">
                  <div
                    onTouchStart={(e) => {
                      swipeStartXRef.current = e.touches[0]?.clientX ?? null;
                    }}
                    onTouchEnd={(e) => {
                      if (
                        swipeStartXRef.current === null ||
                        projectImages.length <= 1
                      ) {
                        return;
                      }
                      const dx =
                        (e.changedTouches[0]?.clientX ??
                          swipeStartXRef.current) - swipeStartXRef.current;
                      swipeStartXRef.current = null;
                      if (dx < -40) goToSlide(activeSlideIndex + 1);
                      else if (dx > 40) goToSlide(activeSlideIndex - 1);
                    }}
                    className={`group relative rounded-[10px] overflow-hidden border ${
                      isDark
                        ? "bg-[#121319] border-white/[0.08]"
                        : "bg-[#F4F6FA] border-black/[0.06]"
                    }`}
                  >
                    <div className="relative w-full overflow-hidden flex items-center justify-center">
                      <ProjectImage
                        key={currentImage}
                        src={currentImage}
                        alt={`${activeProject.title}${
                          projectImages.length > 1
                            ? ` (${activeSlideIndex + 1}/${projectImages.length})`
                            : ""
                        }`}
                        eager
                        quality={90}
                        sizes="(max-width: 768px) 96vw, 1200px"
                        className="block w-full h-auto max-h-[500px] object-contain mx-auto transition-transform duration-150 group-hover:scale-[1.01]"
                      />
                    </div>

                    {projectImages.length > 1 && (
                      <>
                        <span
                          aria-live="polite"
                          className="absolute top-2.5 left-2.5 z-10 px-2.5 py-1 rounded-full text-[11px] font-semibold tabular-nums bg-slate-950/78 text-white"
                        >
                          {activeSlideIndex + 1} / {projectImages.length}
                        </span>

                        <button
                          type="button"
                          onClick={() => goToSlide(activeSlideIndex - 1)}
                          aria-label="Foto sebelumnya"
                          className="os-focus absolute left-2.5 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-slate-950/76 hover:bg-slate-950/90 text-white flex items-center justify-center transition-[background-color,transform] duration-150 active:scale-[0.93] cursor-pointer touch-manipulation"
                        >
                          <ChevronLeft size={17} aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          onClick={() => goToSlide(activeSlideIndex + 1)}
                          aria-label="Foto berikutnya"
                          className="os-focus absolute right-2.5 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-slate-950/76 hover:bg-slate-950/90 text-white flex items-center justify-center transition-[background-color,transform] duration-150 active:scale-[0.93] cursor-pointer touch-manipulation"
                        >
                          <ChevronRight size={17} aria-hidden="true" />
                        </button>
                      </>
                    )}

                    <button
                      type="button"
                      onClick={openLightbox}
                      aria-label="Enlarge project preview"
                      className="os-focus absolute bottom-2.5 right-2.5 z-10 inline-flex items-center gap-1.5 px-3 min-h-[32px] py-1.5 rounded-[8px] text-[11.5px] font-medium bg-slate-950/78 hover:bg-slate-950/92 text-white transition-[background-color,transform] duration-150 active:scale-[0.97] cursor-pointer touch-manipulation"
                    >
                      <Maximize2 size={12} aria-hidden="true" />
                      <span>Enlarge</span>
                    </button>
                  </div>

                  {/* Thumbnail Filmstrip when project has multiple images */}
                  {projectImages.length > 1 && (
                    <div
                      role="tablist"
                      aria-label="Galeri foto project"
                      className="flex items-center gap-2 overflow-x-auto os-scroll py-0.5"
                    >
                      {projectImages.map((imgUrl, idx) => {
                        const isActiveThumb = idx === activeSlideIndex;
                        return (
                          <button
                            key={`${imgUrl}-${idx}`}
                            type="button"
                            role="tab"
                            aria-selected={isActiveThumb}
                            aria-label={`Lihat foto ${idx + 1} dari ${projectImages.length}`}
                            onClick={() => goToSlide(idx)}
                            className={`os-focus relative flex-shrink-0 rounded-[7px] overflow-hidden border cursor-pointer transition-[opacity,transform,box-shadow] duration-150 active:scale-[0.96] ${
                              isActiveThumb
                                ? "ring-2 ring-[#007AFF] border-transparent opacity-100"
                                : isDark
                                  ? "border-white/10 opacity-65 hover:opacity-100"
                                  : "border-slate-900/10 opacity-70 hover:opacity-100"
                            }`}
                          >
                            <ProjectImage
                              src={imgUrl}
                              alt={`${activeProject.shortName} preview ${idx + 1}`}
                              sizes="120px"
                              className="block h-12 w-auto max-w-[96px] object-contain"
                            />
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Summary Banner Card */}
                <div
                  className={`rounded-[10px] p-4 @4xl:p-5 flex flex-col justify-center space-y-2.5 border ${
                    isDark
                      ? "bg-[#1E1F26] border-white/[0.07]"
                      : "bg-[#EAEAEF]/85 border-black/[0.05]"
                  }`}
                >
                  <span
                    className={`tabular-nums inline-flex self-start items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                      isDark
                        ? "bg-white/[0.08] text-slate-200"
                        : "bg-white/80 text-[#3A3A3C]"
                    }`}
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: activeProject.accent }}
                    />
                    {activeProject.category} · {activeProject.year}
                  </span>
                  <h2 className="text-[16px] @3xl:text-[18px] @5xl:text-[21px] font-bold tracking-[-0.02em] leading-snug">
                    {activeProject.title}
                  </h2>
                  <p
                    className={`text-[13px] @4xl:text-[13.5px] leading-relaxed ${
                      isDark ? "text-slate-300" : "text-[#3A3A3C]"
                    }`}
                  >
                    {activeProject.overview}
                  </p>
                </div>
              </div>

              {/* PROJECT INFORMATION Strip */}
              <div
                className={`rounded-[10px] p-4 border space-y-3 ${
                  isDark
                    ? "bg-[#1B1C22] border-white/[0.07]"
                    : "bg-white border-black/[0.06]"
                }`}
              >
                <p
                  className={`text-[11px] font-bold uppercase tracking-[0.06em] ${
                    isDark ? "text-slate-400" : "text-[#636366]"
                  }`}
                >
                  Project Information
                </p>
                <div className="grid grid-cols-2 @2xl:grid-cols-4 gap-3 text-[12.5px]">
                  <div>
                    <span className="block text-[11px] opacity-60">Client</span>
                    <span className="font-semibold">{activeProject.client}</span>
                  </div>
                  <div>
                    <span className="block text-[11px] opacity-60">Duration</span>
                    <span className="font-semibold tabular-nums">
                      {activeProject.duration}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] opacity-60">Category</span>
                    <span className="font-semibold">{activeProject.category}</span>
                  </div>
                  <div>
                    <span className="block text-[11px] opacity-60">Role</span>
                    <span className="font-semibold">{activeProject.role}</span>
                  </div>
                </div>

                {/* Project Tech Stack powered by svgls */}
                {activeProject.techStack.length > 0 && (
                  <div
                    className={`pt-3 border-t space-y-2 ${
                      isDark ? "border-white/[0.07]" : "border-black/[0.06]"
                    }`}
                  >
                    <p
                      className={`text-[10.5px] font-bold uppercase tracking-[0.06em] ${
                        isDark ? "text-slate-400" : "text-[#636366]"
                      }`}
                    >
                      Tech Stack
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {activeProject.techStack.map((tech) => (
                        <div
                          key={`${activeProject.id}-${tech.name}`}
                          className={`inline-flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-[9px] border ${
                            isDark
                              ? "bg-[#15161B] border-white/[0.08]"
                              : "bg-[#F8F8FA] border-black/[0.06]"
                          }`}
                        >
                          <BrandLogo
                            icon={tech.icon}
                            name={tech.name}
                            size={22}
                            theme={theme}
                            accent={tech.accent}
                          />
                          <div className="leading-tight">
                            <span className="block text-[11.5px] font-semibold">
                              {tech.name}
                            </span>
                            <span
                              className={`block text-[10px] ${
                                isDark ? "text-slate-400" : "text-[#636366]"
                              }`}
                            >
                              {tech.role}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Case Study Narrative Cards (Approach / Vision / Challenges / Solution) */}
              <div className="grid grid-cols-1 @xl:grid-cols-2 @5xl:grid-cols-4 gap-3">
                {[
                  { label: "APPROACH", text: activeProject.approach },
                  { label: "VISION", text: activeProject.vision },
                  { label: "PROBLEM FRAMING", text: activeProject.challenges },
                  { label: "SOLUTION", text: activeProject.solution },
                ].map((section) => (
                  <div
                    key={section.label}
                    className={`rounded-[10px] p-4 border space-y-1.5 ${
                      isDark
                        ? "bg-[#1B1C22] border-white/[0.07]"
                        : "bg-white border-black/[0.06]"
                    }`}
                  >
                    <p
                      className={`text-[10.5px] font-bold uppercase tracking-[0.06em] ${
                        isDark ? "text-slate-400" : "text-[#636366]"
                      }`}
                    >
                      {section.label}
                    </p>
                    <p
                      className={`text-[12.5px] leading-relaxed ${
                        isDark ? "text-slate-300" : "text-[#3A3A3C]"
                      }`}
                    >
                      {section.text}
                    </p>
                  </div>
                ))}
              </div>

              {/* Detailed Key Features */}
              <div
                className={`rounded-[10px] p-4 border space-y-2.5 ${
                  isDark
                    ? "bg-[#1B1C22] border-white/[0.07]"
                    : "bg-white border-black/[0.06]"
                }`}
              >
                <p
                  className={`text-[10.5px] font-bold uppercase tracking-[0.06em] ${
                    isDark ? "text-slate-400" : "text-[#636366]"
                  }`}
                >
                  Key Features
                </p>
                <div className="grid grid-cols-1 @3xl:grid-cols-2 gap-2.5">
                  {activeProject.features.map((feat) => (
                    <div key={feat.title} className="flex items-start gap-2.5">
                      <CheckCircle2
                        size={15}
                        className="flex-shrink-0 mt-0.5 text-[#007AFF]"
                      />
                      <p className="text-[12.5px] leading-relaxed">
                        <span className="font-semibold">{feat.title}:</span>{" "}
                        <span
                          className={isDark ? "text-slate-300" : "text-[#48484A]"}
                        >
                          {feat.detail}
                        </span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>
          </div>
        </div>

        {/* Bottom-Right Action Bar */}
        <div className="pt-2.5 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => onOpenApp("contact")}
            className={windowButtonClass("secondary", theme)}
          >
            Discuss Similar Project
          </button>
          {activeProject.liveUrl ? (
            <a
              href={activeProject.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={windowButtonClass("primary", theme)}
            >
              Live Website
            </a>
          ) : onBackToExplore ? (
            <button
              type="button"
              onClick={onBackToExplore}
              className={windowButtonClass("primary", theme)}
            >
              All Works
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onOpenApp("gallery")}
              className={windowButtonClass("primary", theme)}
            >
              Project Explore
            </button>
          )}
        </div>
      </div>

      {/* Lightbox Overlay (symmetric GPU CSS enter/exit, zero framer-motion bundle) */}
      {lightboxPhase !== "closed" && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
          onClick={closeLightbox}
          onTouchStart={(e) => {
            swipeStartXRef.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (
              swipeStartXRef.current === null ||
              projectImages.length <= 1
            ) {
              return;
            }
            const dx =
              (e.changedTouches[0]?.clientX ?? swipeStartXRef.current) -
              swipeStartXRef.current;
            swipeStartXRef.current = null;
            if (dx < -40) goToSlide(activeSlideIndex + 1);
            else if (dx > 40) goToSlide(activeSlideIndex - 1);
          }}
          className={`absolute inset-0 z-30 bg-slate-950/88 backdrop-blur-md flex flex-col items-center justify-between gap-3 p-4 md:p-5 ${
            lightboxPhase === "closing"
              ? "mobile-backdrop-exit pointer-events-none"
              : "mobile-backdrop-enter"
          }`}
        >
            <div className="w-full flex items-center justify-between gap-3 text-white">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-[13px] font-semibold truncate">
                  {activeProject.title}
                </span>
                {projectImages.length > 1 && (
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold tabular-nums bg-white/15 flex-shrink-0">
                    {activeSlideIndex + 1} / {projectImages.length}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close enlarged preview"
                className="os-focus w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-[background-color,transform] duration-150 active:scale-[0.95] cursor-pointer flex-shrink-0"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            <div
              className="relative flex-1 min-h-0 w-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {projectImages.length > 1 && (
                <button
                  type="button"
                  onClick={() => goToSlide(activeSlideIndex - 1)}
                  aria-label="Foto sebelumnya"
                  className="os-focus absolute left-1 md:left-2 z-10 w-10 h-10 rounded-full bg-white/15 hover:bg-white/28 text-white backdrop-blur-md flex items-center justify-center transition-[background-color,transform] duration-150 active:scale-[0.93] cursor-pointer"
                >
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
              )}

              <img
                src={currentImage}
                alt={`${activeProject.title} ${activeSlideIndex + 1}`}
                decoding="async"
                className="max-w-full max-h-full rounded-xl shadow-[0_28px_64px_-14px_rgba(2,6,23,0.75)] object-contain"
              />

              {projectImages.length > 1 && (
                <button
                  type="button"
                  onClick={() => goToSlide(activeSlideIndex + 1)}
                  aria-label="Foto berikutnya"
                  className="os-focus absolute right-1 md:right-2 z-10 w-10 h-10 rounded-full bg-white/15 hover:bg-white/28 text-white backdrop-blur-md flex items-center justify-center transition-[background-color,transform] duration-150 active:scale-[0.93] cursor-pointer"
                >
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              )}
            </div>

            {projectImages.length > 1 && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-2 max-w-full overflow-x-auto os-scroll py-0.5"
              >
                {projectImages.map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl}-lb-${idx}`}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    aria-label={`Pilih foto ${idx + 1}`}
                    className={`os-focus flex-shrink-0 rounded-[7px] overflow-hidden cursor-pointer transition-[opacity,transform] duration-150 active:scale-[0.95] ${
                      idx === activeSlideIndex
                        ? "ring-2 ring-[#0A84FF] opacity-100"
                        : "opacity-55 hover:opacity-95"
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt=""
                      className="block h-11 w-auto max-w-[84px] object-contain"
                    />
                  </button>
                ))}
              </div>
          )}
        </div>
      )}
    </div>
  );
}
