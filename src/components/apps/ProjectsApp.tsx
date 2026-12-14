"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Maximize2, X } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { AppId, ProjectItem, ThemeMode } from "@/types/os";
import { GrasioTabBar, macButtonClass } from "@/components/os/GrasioUI";
import { BrandLogo } from "@/components/ui/BrandLogo";
import OptimizedImage from "@/components/ui/OptimizedImage";

interface ProjectsAppProps {
  theme: ThemeMode;
  selectedProjectId: string;
  onSelectProject: (id: string) => void;
  onOpenApp: (id: AppId) => void;
  /** Show multi-project switcher tabs (true in Projects Finder, false when opened directly from desktop) */
  showProjectTabs?: boolean;
}

export default function ProjectsApp({
  theme,
  selectedProjectId,
  onSelectProject,
  onOpenApp,
  showProjectTabs = true,
}: ProjectsAppProps) {
  const { projects } = usePortfolio();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isDark = theme === "dark";

  const activeProject: ProjectItem | undefined =
    projects.find((p) => p.id === selectedProjectId) ?? projects[0];

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [activeProject?.id]);

  // Close lightbox on Escape before letting DesktopOS close the window
  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        setLightboxOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [lightboxOpen]);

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
      {/* Grasio-Style Pill Project Tabs right under Titlebar (hidden for dedicated single-project windows) */}
      {showProjectTabs && (
        <GrasioTabBar
          tabs={projectTabs}
          activeTab={activeProject.id}
          onSelect={onSelectProject}
          theme={theme}
          layoutGroupId="projects"
        />
      )}

      {/* Grasio-Style Inset Rounded Case Study Viewport (concentric with 20px window) */}
      <div className="flex-1 min-h-0 px-2.5 pb-2.5 flex flex-col">
        <div
          ref={scrollContainerRef}
          className={`flex-1 min-h-0 rounded-[10px] overflow-y-auto os-scroll border ${
            isDark
              ? "bg-[#15161B] border-white/[0.08]"
              : "bg-[#F5F5F7] border-black/[0.06]"
          }`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.12 }}
              className="max-w-6xl mx-auto w-full p-3.5 @3xl:p-5 space-y-4 @4xl:space-y-5"
            >
              {/* Showcase Image + Summary Banner (side-by-side when maximized!) */}
              <div className="grid grid-cols-1 @5xl:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] gap-4 items-stretch">
                {/* Full-Width Showcase Image Frame (Grasio style) */}
                <div
                  className={`group relative rounded-[10px] overflow-hidden border ${
                    isDark
                      ? "bg-[#0F1014] border-white/[0.08]"
                      : "bg-white border-black/[0.06]"
                  }`}
                >
                  <div className="relative aspect-[16/9] max-h-[420px] w-full h-full overflow-hidden flex items-center justify-center bg-[#F4F6FA]">
                    <OptimizedImage
                      src={activeProject.image}
                      alt={activeProject.title}
                      sizes="(max-width: 768px) 92vw, 860px"
                      className="object-cover transition-transform duration-150 group-hover:scale-[1.015]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Enlarge project preview"
                    className="os-focus absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-3 min-h-[32px] py-1.5 rounded-[8px] text-[11.5px] font-medium bg-slate-950/72 hover:bg-slate-950/88 text-white backdrop-blur-md transition-[background-color,transform] duration-150 active:scale-[0.97] cursor-pointer"
                  >
                    <Maximize2 size={12} aria-hidden="true" />
                    <span>Enlarge</span>
                  </button>
                </div>

                {/* Grasio-Style Summary Banner Card */}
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

              {/* Grasio-Style PROJECT INFORMATION Strip */}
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
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Grasio Signature Bottom-Right Button Row */}
        <div className="pt-2.5 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => onOpenApp("contact")}
            className={macButtonClass("secondary", theme)}
          >
            Discuss Similar Project
          </button>
          {activeProject.liveUrl ? (
            <a
              href={activeProject.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={macButtonClass("primary", theme)}
            >
              Live Website
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onOpenApp("gallery")}
              className={macButtonClass("primary", theme)}
            >
              Design Explore
            </button>
          )}
        </div>
      </div>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, pointerEvents: "none" as const }}
            transition={{ duration: 0.16 }}
            onClick={() => setLightboxOpen(false)}
            className="absolute inset-0 z-30 bg-slate-950/82 backdrop-blur-md flex items-center justify-center p-5"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close enlarged preview"
              className="os-focus absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-[background-color,transform] duration-150 active:scale-[0.95] cursor-pointer"
            >
              <X size={16} aria-hidden="true" />
            </button>
            <img
              src={activeProject.image}
              alt={activeProject.title}
              decoding="async"
              onClick={(e) => e.stopPropagation()}
              className="max-w-full max-h-full rounded-xl shadow-2xl object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
