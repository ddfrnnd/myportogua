"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  Maximize2,
  X,
} from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { getProjectImages } from "@/lib/project-media";
import { AppId, ProjectItem, ThemeMode } from "@/types/os";
import { WindowTabBar, windowButtonClass } from "@/components/os/WindowUI";
import ProjectImage from "@/components/ui/ProjectImage";
import { PhotosGalleryIcon } from "@/components/os/MacIcons";
import ProjectsApp from "./ProjectsApp";

interface GalleryAppProps {
  theme: ThemeMode;
  onOpenApp: (id: AppId) => void;
}

/**
 * Unified Design Explore & Projects Showcase.
 * Combines category-filtered visual exploration with inline full Case Study view
 * and zero-framer-motion GPU transitions for instant 60+ FPS mobile interaction.
 */
export default function GalleryApp({ theme, onOpenApp }: GalleryAppProps) {
  const { profile, projects } = usePortfolio();
  const [filter, setFilter] = useState<string>("All");
  const [activeCaseId, setActiveCaseId] = useState<string | null>(null);
  const [lightboxProject, setLightboxProject] = useState<ProjectItem | null>(
    null
  );
  const [slideIdx, setSlideIdx] = useState(0);
  const isDark = theme === "dark";

  const selectedImages = useMemo(
    () => (lightboxProject ? getProjectImages(lightboxProject) : []),
    [lightboxProject]
  );
  const safeSlideIdx = Math.min(
    slideIdx,
    Math.max(0, selectedImages.length - 1)
  );
  const activeInspectorImage =
    selectedImages[safeSlideIdx] ?? lightboxProject?.image ?? "";

  const goInspectorSlide = useCallback(
    (next: number) => {
      if (selectedImages.length <= 1) return;
      setSlideIdx(
        ((next % selectedImages.length) + selectedImages.length) %
          selectedImages.length
      );
    },
    [selectedImages.length]
  );

  // Escape closes lightbox first, then returns from Case Study back to Design Explore grid
  useEffect(() => {
    if (!lightboxProject && !activeCaseId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxProject) {
        if (e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          setLightboxProject(null);
        } else if (e.key === "ArrowLeft" && selectedImages.length > 1) {
          e.preventDefault();
          goInspectorSlide(safeSlideIdx - 1);
        } else if (e.key === "ArrowRight" && selectedImages.length > 1) {
          e.preventDefault();
          goInspectorSlide(safeSlideIdx + 1);
        }
      } else if (activeCaseId && e.key === "Escape" && !e.defaultPrevented) {
        e.preventDefault();
        e.stopPropagation();
        setActiveCaseId(null);
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [
    lightboxProject,
    activeCaseId,
    selectedImages.length,
    safeSlideIdx,
    goInspectorSlide,
  ]);

  // Inline full Case Study view when a project card is clicked
  if (activeCaseId) {
    return (
      <ProjectsApp
        theme={theme}
        selectedProjectId={activeCaseId}
        onSelectProject={setActiveCaseId}
        onOpenApp={onOpenApp}
        showProjectTabs={false}
        onBackToExplore={() => setActiveCaseId(null)}
      />
    );
  }

  const categories = Array.from(
    new Set(projects.map((p) => p.category).filter(Boolean))
  );
  const effectiveFilter =
    filter === "All" || categories.includes(filter) ? filter : "All";

  const items =
    effectiveFilter === "All"
      ? projects
      : projects.filter((p) => p.category === effectiveFilter);

  return (
    <div className="flex-1 min-h-0 flex flex-col relative">
      {/* Silky GPU Pill Category Filter Tabs */}
      <WindowTabBar
        tabs={[
          { id: "All", label: "All Projects" },
          ...categories.map((cat) => ({ id: cat, label: cat })),
        ]}
        activeTab={effectiveFilter}
        onSelect={setFilter}
        theme={theme}
        layoutGroupId="gallery"
      />

      {/* Inset Rounded Content Frame (concentric with 20px window) */}
      <div className="flex-1 min-h-0 px-2.5 pb-2.5 flex flex-col">
        <div
          className={`flex-1 min-h-0 rounded-[10px] overflow-y-auto overscroll-y-contain os-scroll border p-4 @3xl:p-5 ${
            isDark
              ? "bg-[#15161B] border-white/[0.08]"
              : "bg-[#F5F5F7] border-black/[0.06]"
          }`}
        >
          <div className="max-w-6xl mx-auto w-full space-y-4">
            {/* Design Explore Header with Photos Icon */}
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 flex-shrink-0 drop-shadow-sm">
                  <PhotosGalleryIcon />
                </div>
                <div className="min-w-0">
                  <h2 className="text-[14px] font-semibold tracking-[-0.015em] leading-tight">
                    Design Explore
                  </h2>
                  <p
                    className={`text-[12px] mt-0.5 ${
                      isDark ? "text-slate-400" : "text-[#636366]"
                    }`}
                  >
                    Selected case studies, UI explorations, and shipped products — tap any card for details.
                  </p>
                </div>
              </div>
              <span
                className={`tabular-nums px-2.5 py-1 rounded-full text-[11px] font-semibold flex-shrink-0 ${
                  isDark
                    ? "bg-white/[0.08] text-slate-300"
                    : "bg-slate-900/[0.06] text-[#52525B]"
                }`}
              >
                {items.length} {items.length === 1 ? "project" : "projects"}
              </span>
            </div>

            {/* Zero-CLS Uniform Grid with Razor-Sharp AVIF/WebP Previews */}
            <div
              key={effectiveFilter}
              className="tab-panel-enter grid grid-cols-1 @xl:grid-cols-2 @4xl:grid-cols-3 gap-3 @4xl:gap-4"
            >
              {items.map((project, idx) => {
                const photoCount = getProjectImages(project).length;
                return (
                  <div
                    key={project.id}
                    style={{ contain: "layout style paint" }}
                    className={`group relative flex flex-col rounded-[12px] overflow-hidden border transition-[border-color,transform] duration-150 hover:-translate-y-0.5 ${
                      isDark
                        ? "bg-[#1C1D24] border-white/[0.08] hover:border-white/20"
                        : "bg-white border-black/[0.07] hover:border-black/20"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveCaseId(project.id)}
                      className="os-focus text-left flex flex-col flex-1 cursor-pointer active:scale-[0.99] transition-transform duration-150 touch-manipulation"
                    >
                      <div
                        className={`relative w-full aspect-[16/10] overflow-hidden ${
                          isDark ? "bg-[#121319]" : "bg-[#F4F6FA]"
                        }`}
                      >
                        <ProjectImage
                          src={project.image}
                          alt={project.title}
                          fill
                          eager={idx < 3}
                          quality={85}
                          sizes="(max-width: 768px) 92vw, (max-width: 1200px) 46vw, 360px"
                          className="object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                        />
                        {photoCount > 1 && (
                          <span
                            aria-label={`${photoCount} foto`}
                            className="absolute top-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10.5px] font-semibold tabular-nums bg-slate-950/72 text-white backdrop-blur-md"
                          >
                            <Layers size={10} aria-hidden="true" />
                            <span>{photoCount}</span>
                          </span>
                        )}
                      </div>

                      <div className="p-3 flex items-center justify-between gap-2 flex-1">
                        <div className="min-w-0">
                          <p className="text-[13px] font-semibold truncate">
                            {project.shortName}
                          </p>
                          <p
                            className={`tabular-nums text-[11.5px] truncate mt-0.5 ${
                              isDark ? "text-slate-400" : "text-[#636366]"
                            }`}
                          >
                            {project.category} · {project.year}
                          </p>
                        </div>
                        <span
                          className={`inline-flex items-center gap-0.5 text-[11.5px] font-semibold flex-shrink-0 ${
                            isDark ? "text-[#60A5FA]" : "text-[#007AFF]"
                          }`}
                        >
                          <span>Case</span>
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </span>
                      </div>
                    </button>

                    {/* Quick Lightbox Preview Trigger */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setLightboxProject(project);
                        setSlideIdx(0);
                      }}
                      aria-label={`Quick zoom ${project.shortName}`}
                      title="Quick preview"
                      className="os-focus absolute top-2 right-2 z-10 w-8 h-8 rounded-full bg-slate-950/65 hover:bg-slate-950/85 text-white backdrop-blur-md flex items-center justify-center transition-[background-color,transform] duration-150 active:scale-[0.94] cursor-pointer touch-manipulation"
                    >
                      <Maximize2 size={13} aria-hidden="true" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom-Right Action Bar (Dribbble + Framer Site) */}
        <div className="pt-2.5 flex items-center justify-end gap-2">
          <a
            href={profile.socials.dribbble}
            target="_blank"
            rel="noopener noreferrer"
            className={windowButtonClass("secondary", theme)}
          >
            See on Dribbble
          </a>
          <a
            href={profile.socials.framer}
            target="_blank"
            rel="noopener noreferrer"
            className={windowButtonClass("primary", theme)}
          >
            Open Framer Site
          </a>
        </div>
      </div>

      {/* Quick Lightbox Inspector (GPU CSS fade, zero framer-motion) */}
      {lightboxProject && (
        <div
          onClick={() => setLightboxProject(null)}
          className="mobile-backdrop-enter absolute inset-0 z-20 bg-slate-950/86 backdrop-blur-md p-4 md:p-6 flex flex-col justify-between gap-4"
        >
          <div className="flex items-center justify-between gap-3 text-white">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-[14px] font-semibold truncate">
                  {lightboxProject.title}
                </p>
                {selectedImages.length > 1 && (
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold tabular-nums bg-white/15 flex-shrink-0">
                    {safeSlideIdx + 1} / {selectedImages.length}
                  </span>
                )}
              </div>
              <p className="text-[11.5px] text-slate-300 truncate">
                {lightboxProject.subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setLightboxProject(null)}
              aria-label="Close inspector"
              className="os-focus w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-[background-color,transform] duration-150 active:scale-[0.95] cursor-pointer flex-shrink-0"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>

          <div
            className="relative flex-1 min-h-0 flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {selectedImages.length > 1 && (
              <button
                type="button"
                onClick={() => goInspectorSlide(safeSlideIdx - 1)}
                aria-label="Foto sebelumnya"
                className="os-focus absolute left-1 md:left-2 z-10 w-10 h-10 rounded-full bg-white/15 hover:bg-white/28 text-white backdrop-blur-md flex items-center justify-center transition-[background-color,transform] duration-150 active:scale-[0.93] cursor-pointer"
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
            )}

            <img
              src={activeInspectorImage}
              alt={`${lightboxProject.title} ${safeSlideIdx + 1}`}
              decoding="async"
              className="max-w-full max-h-full rounded-xl shadow-2xl object-contain"
            />

            {selectedImages.length > 1 && (
              <button
                type="button"
                onClick={() => goInspectorSlide(safeSlideIdx + 1)}
                aria-label="Foto berikutnya"
                className="os-focus absolute right-1 md:right-2 z-10 w-10 h-10 rounded-full bg-white/15 hover:bg-white/28 text-white backdrop-blur-md flex items-center justify-center transition-[background-color,transform] duration-150 active:scale-[0.93] cursor-pointer"
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            )}
          </div>

          {selectedImages.length > 1 && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-center gap-2 max-w-full overflow-x-auto no-scrollbar py-0.5"
            >
              {selectedImages.map((imgUrl, idx) => (
                <button
                  key={`${imgUrl}-gal-${idx}`}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  aria-label={`Lihat foto ${idx + 1}`}
                  className={`os-focus flex-shrink-0 rounded-[7px] overflow-hidden cursor-pointer transition-[opacity,transform] duration-150 active:scale-[0.95] ${
                    idx === safeSlideIdx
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

          <div
            className="flex items-center justify-end gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            {lightboxProject.liveUrl && (
              <a
                href={lightboxProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={windowButtonClass("secondary", "dark")}
              >
                Live Website
              </a>
            )}
            <button
              type="button"
              onClick={() => {
                const id = lightboxProject.id;
                setLightboxProject(null);
                setActiveCaseId(id);
              }}
              className={windowButtonClass("primary", "dark")}
            >
              Open Case Study
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
