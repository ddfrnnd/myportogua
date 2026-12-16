"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Layers, X } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { getProjectImages } from "@/lib/project-media";
import { ProjectItem, ThemeMode } from "@/types/os";
import { WindowTabBar, windowButtonClass } from "@/components/os/WindowUI";
import ProjectImage from "@/components/ui/ProjectImage";
import { PhotosGalleryIcon } from "@/components/os/MacIcons";

interface GalleryAppProps {
  theme: ThemeMode;
  onOpenProjectCase: (projectId: string) => void;
}

export default function GalleryApp({
  theme,
  onOpenProjectCase,
}: GalleryAppProps) {
  const { profile, projects } = usePortfolio();
  const [filter, setFilter] = useState<string>("All");
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);
  const isDark = theme === "dark";

  const selectedImages = useMemo(
    () => (selected ? getProjectImages(selected) : []),
    [selected]
  );
  const safeSlideIdx = Math.min(
    slideIdx,
    Math.max(0, selectedImages.length - 1)
  );
  const activeInspectorImage =
    selectedImages[safeSlideIdx] ?? selected?.image ?? "";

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

  // Close inspector lightbox on Escape and support ArrowLeft/ArrowRight
  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        setSelected(null);
      } else if (e.key === "ArrowLeft" && selectedImages.length > 1) {
        e.preventDefault();
        goInspectorSlide(safeSlideIdx - 1);
      } else if (e.key === "ArrowRight" && selectedImages.length > 1) {
        e.preventDefault();
        goInspectorSlide(safeSlideIdx + 1);
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [selected, selectedImages.length, safeSlideIdx, goInspectorSlide]);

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
      {/* Pill Filter Tabs */}
      <WindowTabBar
        tabs={[
          { id: "All", label: "All Shots" },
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
          className={`flex-1 min-h-0 rounded-[10px] overflow-y-auto os-scroll border p-4 @3xl:p-5 ${
            isDark
              ? "bg-[#15161B] border-white/[0.08]"
              : "bg-[#F5F5F7] border-black/[0.06]"
          }`}
        >
          <div className="max-w-6xl mx-auto w-full space-y-4">
          {/* Beyond The Canvas Header with Photos Icon */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 flex-shrink-0 drop-shadow-sm">
              <PhotosGalleryIcon />
            </div>
            <div className="min-w-0">
              <h2 className="text-[14px] font-semibold tracking-[-0.015em] leading-tight">
                Beyond The Canvas
              </h2>
              <p
                className={`text-[12px] mt-0.5 ${
                  isDark ? "text-slate-400" : "text-[#636366]"
                }`}
              >
                Experiments, visual explorations, and curated snapshots of Dede&apos;s work.
              </p>
            </div>
          </div>

          {/* Curated Natural-Ratio Visual Grid */}
          <div className="columns-1 @xl:columns-2 @4xl:columns-3 gap-3 @4xl:gap-4">
            {items.map((project, idx) => {
              const photoCount = getProjectImages(project).length;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => {
                    setSelected(project);
                    setSlideIdx(0);
                  }}
                  className={`os-focus break-inside-avoid mb-3 @4xl:mb-4 group text-left rounded-[12px] overflow-hidden border transition-[border-color,transform] duration-150 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer block w-full ${
                    isDark
                      ? "bg-[#1C1D24] border-white/[0.08] hover:border-white/20"
                      : "bg-white border-black/[0.07] hover:border-black/20"
                  }`}
                >
                  <div
                    className={`w-full overflow-hidden relative ${
                      isDark ? "bg-[#121319]" : "bg-[#F4F6FA]"
                    }`}
                  >
                    <ProjectImage
                      src={project.image}
                      alt={project.title}
                      eager={idx < 3}
                      sizes="(max-width: 768px) 96vw, 640px"
                      className="block w-full h-auto max-h-[380px] object-contain transition-transform duration-150 group-hover:scale-[1.02]"
                    />
                    {photoCount > 1 && (
                      <span
                        aria-label={`${photoCount} foto`}
                        className="absolute top-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10.5px] font-semibold tabular-nums bg-slate-950/72 text-white backdrop-blur-md"
                      >
                        <Layers size={10} aria-hidden="true" />
                        <span>{photoCount}</span>
                      </span>
                    )}
                  </div>
                  <div className="p-3 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold truncate">
                        {project.title}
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
                      className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: project.accent }}
                    />
                  </div>
                </button>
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

      {/* Lightbox Inspector */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, pointerEvents: "none" as const }}
            transition={{ duration: 0.16 }}
            onClick={() => setSelected(null)}
            className="absolute inset-0 z-20 bg-slate-950/82 backdrop-blur-md p-4 md:p-6 flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between gap-3 text-white">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-[14px] font-semibold truncate">
                    {selected.title}
                  </p>
                  {selectedImages.length > 1 && (
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold tabular-nums bg-white/15 flex-shrink-0">
                      {safeSlideIdx + 1} / {selectedImages.length}
                    </span>
                  )}
                </div>
                <p className="text-[11.5px] text-slate-300 truncate">
                  {selected.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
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
                alt={`${selected.title} ${safeSlideIdx + 1}`}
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
                className="flex items-center justify-center gap-2 max-w-full overflow-x-auto os-scroll py-0.5"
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
              {selected.liveUrl && (
                <a
                  href={selected.liveUrl}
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
                  const id = selected.id;
                  setSelected(null);
                  onOpenProjectCase(id);
                }}
                className={windowButtonClass("primary", "dark")}
              >
                Open Case Study
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
