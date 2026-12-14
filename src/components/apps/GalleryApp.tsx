"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { ProjectItem, ThemeMode } from "@/types/os";
import { GrasioTabBar, macButtonClass } from "@/components/os/GrasioUI";
import OptimizedImage from "@/components/ui/OptimizedImage";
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
  const isDark = theme === "dark";

  // Close inspector lightbox on Escape before letting DesktopOS close the window
  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        setSelected(null);
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [selected]);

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
      {/* Grasio Pill Filter Tabs */}
      <GrasioTabBar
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
          {/* Grasio Beyond The Canvas Header with Apple Photos Icon */}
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

          {/* Curated Visual Grid */}
          <div className="grid grid-cols-1 @xl:grid-cols-2 @4xl:grid-cols-3 gap-3 @4xl:gap-4">
            <AnimatePresence mode="popLayout">
            {items.map((project, idx) => (
              <motion.button
                key={project.id}
                type="button"
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.16, delay: Math.min(idx * 0.025, 0.12) }}
                onClick={() => setSelected(project)}
                className={`os-focus group text-left rounded-[12px] overflow-hidden border transition-[border-color,transform] duration-150 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer flex flex-col ${
                  idx === 0 && effectiveFilter === "All" ? "@xl:col-span-2" : ""
                } ${
                  isDark
                    ? "bg-[#1C1D24] border-white/[0.08] hover:border-white/20"
                    : "bg-white border-black/[0.07] hover:border-black/20"
                }`}
              >
                <div
                  className={`w-full overflow-hidden relative bg-[#F4F6FA] ${
                    idx === 0 && effectiveFilter === "All"
                      ? "aspect-[16/9] max-h-[360px]"
                      : "aspect-[16/10]"
                  }`}
                >
                  <OptimizedImage
                    src={project.image}
                    alt={project.title}
                    sizes="(max-width: 768px) 92vw, 460px"
                    className="object-cover transition-transform duration-150 group-hover:scale-[1.03]"
                  />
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
              </motion.button>
            ))}
            </AnimatePresence>
          </div>
          </div>
        </div>

        {/* Grasio Signature Bottom-Right Button Row (See on Dribbble + Open Framer Site) */}
        <div className="pt-2.5 flex items-center justify-end gap-2">
          <a
            href={profile.socials.dribbble}
            target="_blank"
            rel="noopener noreferrer"
            className={macButtonClass("secondary", theme)}
          >
            See on Dribbble
          </a>
          <a
            href={profile.socials.framer}
            target="_blank"
            rel="noopener noreferrer"
            className={macButtonClass("primary", theme)}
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
                <p className="text-[14px] font-semibold truncate">
                  {selected.title}
                </p>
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
              className="flex-1 min-h-0 flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selected.image}
                alt={selected.title}
                decoding="async"
                className="max-w-full max-h-full rounded-xl shadow-2xl object-contain"
              />
            </div>

            <div
              className="flex items-center justify-end gap-2"
              onClick={(e) => e.stopPropagation()}
            >
              {selected.liveUrl && (
                <a
                  href={selected.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={macButtonClass("secondary", "dark")}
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
                className={macButtonClass("primary", "dark")}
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
