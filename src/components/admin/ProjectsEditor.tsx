"use client";

import React, { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Copy,
  ExternalLink,
  Plus,
  Trash2,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { SVGLS_ICONS } from "@/lib/svgls";
import type { ProjectItem, ProjectTechItem, ThemeMode } from "@/types/os";
import {
  AdminSectionCard,
  BrandIconPicker,
  ChipListEditor,
  FieldLabel,
  ImageUploaderField,
  adminBtnClass,
  inputClass,
} from "./AdminPrimitives";

interface ProjectsEditorProps {
  projects: ProjectItem[];
  onChange: (next: ProjectItem[]) => void;
  theme: ThemeMode;
  supabaseReady: boolean;
  onNotify: (type: "success" | "error", msg: string) => void;
}

function slugifyId(text: string): string {
  return (
    text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || `project-${Date.now().toString(36)}`
  );
}

const CATEGORY_PRESETS = ["Web Design", "Mobile Design", "2D Game", "Design System", "AI Product"];

export default function ProjectsEditor({
  projects,
  onChange,
  theme,
  supabaseReady,
  onNotify,
}: ProjectsEditorProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const isDark = theme === "dark";

  const safeIdx = Math.min(selectedIndex, Math.max(0, projects.length - 1));
  const active = projects[safeIdx];

  const updateProject = (patch: Partial<ProjectItem>) => {
    if (!active) return;
    const next = projects.map((p, idx) =>
      idx === safeIdx ? { ...p, ...patch } : p
    );
    onChange(next);
  };

  const addProject = () => {
    const num = projects.length + 1;
    const newProj: ProjectItem = {
      id: `project-${Date.now().toString(36)}`,
      shortName: `Project ${num}`,
      title: `Project ${num} — Case Study`,
      subtitle: "Deskripsi singkat satu baris untuk showcase card",
      category: "Web Design",
      client: "Personal / Client",
      duration: "3 weeks",
      year: new Date().getFullYear().toString(),
      role: "UI/UX Designer",
      image: "/img/heal.png",
      accent: "#007aff",
      overview: "",
      approach: "",
      vision: "",
      challenges: "",
      solution: "",
      features: [
        {
          title: "Fitur Utama",
          detail: "Jelaskan nilai utama dari fitur ini.",
        },
      ],
      tags: ["Web Design"],
      techStack: [
        { name: "Figma", icon: "figma", role: "UI/UX Design", accent: "#a855f7" },
      ],
    };
    const next = [...projects, newProj];
    onChange(next);
    setSelectedIndex(next.length - 1);
  };

  const duplicateProject = (idx: number) => {
    const src = projects[idx];
    if (!src) return;
    const copy: ProjectItem = {
      ...structuredClone(src),
      id: `${src.id}-copy-${Date.now().toString(36).slice(-3)}`,
      shortName: `${src.shortName} Copy`,
      title: `${src.title} (Copy)`,
    };
    const next = [...projects];
    next.splice(idx + 1, 0, copy);
    onChange(next);
    setSelectedIndex(idx + 1);
  };

  const deleteProject = (idx: number) => {
    const next = projects.filter((_, i) => i !== idx);
    onChange(next);
    setSelectedIndex(Math.max(0, idx - 1));
  };

  const moveProject = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= projects.length) return;
    const next = [...projects];
    const [moved] = next.splice(idx, 1);
    next.splice(target, 0, moved);
    onChange(next);
    setSelectedIndex(target);
  };

  const updateFeature = (
    fIdx: number,
    patch: Partial<{ title: string; detail: string }>
  ) => {
    if (!active) return;
    const nextFeatures = active.features.map((f, i) =>
      i === fIdx ? { ...f, ...patch } : f
    );
    updateProject({ features: nextFeatures });
  };

  const updateTech = (tIdx: number, patch: Partial<ProjectTechItem>) => {
    if (!active) return;
    const nextTech = active.techStack.map((t, i) =>
      i === tIdx ? { ...t, ...patch } : t
    );
    updateProject({ techStack: nextTech });
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[270px_minmax(0,1fr)] gap-4 items-start">
      {/* Master List */}
      <aside
        className={`rounded-[14px] border p-3 space-y-2.5 xl:sticky xl:top-20 ${
          isDark
            ? "bg-[#1B1C22] border-white/[0.08]"
            : "bg-white border-black/[0.07] shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
        }`}
      >
        <div className="flex items-center justify-between gap-2 px-1">
          <span className="text-[12.5px] font-semibold">
            Daftar Project ({projects.length})
          </span>
          <button
            type="button"
            onClick={addProject}
            className={adminBtnClass("primary", theme, true)}
          >
            <Plus size={13} />
            <span>Baru</span>
          </button>
        </div>

        <div className="space-y-1.5 max-h-[62vh] overflow-y-auto os-scroll pr-0.5">
          {projects.map((proj, idx) => {
            const isSelected = idx === safeIdx;
            return (
              <div
                key={`${proj.id}-${idx}`}
                className={`group rounded-[10px] p-2 border transition-colors cursor-pointer ${
                  isSelected
                    ? isDark
                      ? "bg-[#007AFF]/20 border-[#007AFF]/50"
                      : "bg-[#007AFF]/10 border-[#007AFF]/40"
                    : isDark
                      ? "bg-[#14151B] border-white/[0.06] hover:border-white/15"
                      : "bg-[#F8F8FA] border-black/[0.05] hover:border-black/15"
                }`}
                onClick={() => setSelectedIndex(idx)}
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-12 h-9 rounded-[6px] overflow-hidden bg-slate-200 flex-shrink-0 border border-black/10">
                    {proj.image && (
                      <img
                        src={proj.image}
                        alt={proj.shortName}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      {proj.shortName || "Untitled"}
                    </p>
                    <p
                      className={`text-[11px] truncate ${
                        isDark ? "text-slate-400" : "text-[#636366]"
                      }`}
                    >
                      {proj.category} · {proj.year}
                    </p>
                  </div>
                </div>

                {/* Quick Reorder / Duplicate / Delete Controls */}
                <div className="flex items-center justify-end gap-1 mt-2 pt-1.5 border-t border-current/8">
                  <button
                    type="button"
                    title="Pindah ke atas"
                    disabled={idx === 0}
                    onClick={(e) => {
                      e.stopPropagation();
                      moveProject(idx, -1);
                    }}
                    className="p-1 rounded hover:bg-black/10 disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowUp size={12} />
                  </button>
                  <button
                    type="button"
                    title="Pindah ke bawah"
                    disabled={idx === projects.length - 1}
                    onClick={(e) => {
                      e.stopPropagation();
                      moveProject(idx, 1);
                    }}
                    className="p-1 rounded hover:bg-black/10 disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowDown size={12} />
                  </button>
                  <button
                    type="button"
                    title="Duplikat"
                    onClick={(e) => {
                      e.stopPropagation();
                      duplicateProject(idx);
                    }}
                    className="p-1 rounded hover:bg-black/10 cursor-pointer"
                  >
                    <Copy size={12} />
                  </button>
                  <button
                    type="button"
                    title="Hapus project"
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteProject(idx);
                    }}
                    className="p-1 rounded text-rose-500 hover:bg-rose-500/15 cursor-pointer"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            );
          })}

          {projects.length === 0 && (
            <div className="p-4 text-center text-[12px] opacity-65">
              Belum ada project. Klik <strong>Baru</strong> untuk menambahkan.
            </div>
          )}
        </div>
      </aside>

      {/* Detail Editor */}
      {active ? (
        <div className="space-y-4 min-w-0">
          <AdminSectionCard
            title={`Detail Project: ${active.shortName || "Untitled"}`}
            description="Mengatur thumbnail, metadata case study, dan link live demo."
            action={
              active.liveUrl ? (
                <a
                  href={active.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={adminBtnClass("ghost", theme, true)}
                >
                  <span>Buka Live URL</span>
                  <ExternalLink size={12} />
                </a>
              ) : null
            }
            theme={theme}
          >
            <ImageUploaderField
              label="Thumbnail / Cover Showcase (16:9)"
              value={active.image}
              onChange={(url) => updateProject({ image: url })}
              folder="projects"
              theme={theme}
              supabaseReady={supabaseReady}
              onNotify={onNotify}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <div>
                <FieldLabel
                  label="Nama Singkat (Tab & Mobile Card)"
                  theme={theme}
                />
                <input
                  type="text"
                  value={active.shortName}
                  onChange={(e) => updateProject({ shortName: e.target.value })}
                  className={inputClass(theme)}
                />
              </div>
              <div>
                <FieldLabel
                  label="ID Unik (Slug)"
                  hint="Untuk link desktop & terminal"
                  theme={theme}
                />
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    value={active.id}
                    onChange={(e) => updateProject({ id: e.target.value })}
                    className={`${inputClass(theme)} font-mono`}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      updateProject({ id: slugifyId(active.shortName) })
                    }
                    className={adminBtnClass("secondary", theme, true)}
                  >
                    Slug
                  </button>
                </div>
              </div>

              <div className="sm:col-span-2">
                <FieldLabel label="Judul Lengkap Case Study" theme={theme} />
                <input
                  type="text"
                  value={active.title}
                  onChange={(e) => updateProject({ title: e.target.value })}
                  className={inputClass(theme)}
                />
              </div>

              <div className="sm:col-span-2">
                <FieldLabel label="Subtitle Singkat" theme={theme} />
                <input
                  type="text"
                  value={active.subtitle}
                  onChange={(e) => updateProject({ subtitle: e.target.value })}
                  className={inputClass(theme)}
                />
              </div>

              <div>
                <FieldLabel label="Kategori" theme={theme} />
                <input
                  type="text"
                  list="project-categories-datalist"
                  value={active.category}
                  onChange={(e) => updateProject({ category: e.target.value })}
                  className={inputClass(theme)}
                />
                <datalist id="project-categories-datalist">
                  {CATEGORY_PRESETS.map((c) => (
                    <option key={c} value={c} />
                  ))}
                </datalist>
              </div>

              <div>
                <FieldLabel label="Warna Aksen" theme={theme} />
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={
                      /^#[0-9a-fA-F]{6}$/.test(active.accent)
                        ? active.accent
                        : "#0ea5e9"
                    }
                    onChange={(e) => updateProject({ accent: e.target.value })}
                    className="w-10 h-9 rounded-[8px] border border-black/10 cursor-pointer bg-transparent p-0.5"
                  />
                  <input
                    type="text"
                    value={active.accent}
                    onChange={(e) => updateProject({ accent: e.target.value })}
                    className={`${inputClass(theme)} font-mono`}
                  />
                </div>
              </div>

              <div>
                <FieldLabel label="Client" theme={theme} />
                <input
                  type="text"
                  value={active.client}
                  onChange={(e) => updateProject({ client: e.target.value })}
                  className={inputClass(theme)}
                />
              </div>

              <div>
                <FieldLabel label="Role" theme={theme} />
                <input
                  type="text"
                  value={active.role}
                  onChange={(e) => updateProject({ role: e.target.value })}
                  className={inputClass(theme)}
                />
              </div>

              <div>
                <FieldLabel label="Durasi" theme={theme} />
                <input
                  type="text"
                  value={active.duration}
                  onChange={(e) => updateProject({ duration: e.target.value })}
                  placeholder="3 weeks"
                  className={inputClass(theme)}
                />
              </div>

              <div>
                <FieldLabel label="Tahun" theme={theme} />
                <input
                  type="text"
                  value={active.year}
                  onChange={(e) => updateProject({ year: e.target.value })}
                  placeholder="2025"
                  className={inputClass(theme)}
                />
              </div>

              <div className="sm:col-span-2">
                <FieldLabel
                  label="Live Website URL"
                  hint="Kosongkan jika hanya case study"
                  theme={theme}
                />
                <input
                  type="url"
                  value={active.liveUrl ?? ""}
                  onChange={(e) =>
                    updateProject({
                      liveUrl: e.target.value.trim() || undefined,
                    })
                  }
                  placeholder="https://..."
                  className={inputClass(theme)}
                />
              </div>
            </div>
          </AdminSectionCard>

          <AdminSectionCard
            title="Cerita Case Study"
            description="Ditampilkan pada kartu ringkasan, Approach, Vision, Problem Framing, dan Solution."
            theme={theme}
          >
            <div className="space-y-3.5">
              <div>
                <FieldLabel label="Overview" theme={theme} />
                <textarea
                  rows={3}
                  value={active.overview}
                  onChange={(e) => updateProject({ overview: e.target.value })}
                  className={inputClass(theme)}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <FieldLabel label="Approach" theme={theme} />
                  <textarea
                    rows={3}
                    value={active.approach}
                    onChange={(e) =>
                      updateProject({ approach: e.target.value })
                    }
                    className={inputClass(theme)}
                  />
                </div>
                <div>
                  <FieldLabel label="Vision" theme={theme} />
                  <textarea
                    rows={3}
                    value={active.vision}
                    onChange={(e) => updateProject({ vision: e.target.value })}
                    className={inputClass(theme)}
                  />
                </div>
                <div>
                  <FieldLabel label="Problem Framing / Challenges" theme={theme} />
                  <textarea
                    rows={3}
                    value={active.challenges}
                    onChange={(e) =>
                      updateProject({ challenges: e.target.value })
                    }
                    className={inputClass(theme)}
                  />
                </div>
                <div>
                  <FieldLabel label="Solution" theme={theme} />
                  <textarea
                    rows={3}
                    value={active.solution}
                    onChange={(e) =>
                      updateProject({ solution: e.target.value })
                    }
                    className={inputClass(theme)}
                  />
                </div>
              </div>
            </div>
          </AdminSectionCard>

          <AdminSectionCard
            title="Key Features"
            description="Poin-poin fitur utama yang disorot pada halaman detail project."
            action={
              <button
                type="button"
                onClick={() =>
                  updateProject({
                    features: [
                      ...active.features,
                      { title: "", detail: "" },
                    ],
                  })
                }
                className={adminBtnClass("secondary", theme, true)}
              >
                <Plus size={13} />
                <span>Tambah Fitur</span>
              </button>
            }
            theme={theme}
          >
            <div className="space-y-2.5">
              {active.features.map((feat, fIdx) => (
                <div
                  key={fIdx}
                  className={`p-3 rounded-[10px] border space-y-2 ${
                    isDark
                      ? "bg-[#14151B] border-white/[0.07]"
                      : "bg-[#F8F8FA] border-black/[0.06]"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={feat.title}
                      onChange={(e) =>
                        updateFeature(fIdx, { title: e.target.value })
                      }
                      placeholder="Judul fitur..."
                      className={inputClass(theme)}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        updateProject({
                          features: active.features.filter(
                            (_, i) => i !== fIdx
                          ),
                        })
                      }
                      className={adminBtnClass("danger", theme, true)}
                      aria-label="Hapus fitur"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={feat.detail}
                    onChange={(e) =>
                      updateFeature(fIdx, { detail: e.target.value })
                    }
                    placeholder="Penjelasan singkat fitur..."
                    className={inputClass(theme)}
                  />
                </div>
              ))}
            </div>
          </AdminSectionCard>

          <AdminSectionCard
            title="Tech Stack & Tags"
            description="Logo brand otomatis dirender dari koleksi SVG lokal di setiap project."
            action={
              <button
                type="button"
                onClick={() =>
                  updateProject({
                    techStack: [
                      ...active.techStack,
                      {
                        name: "Figma",
                        icon: "figma",
                        role: "UI Design",
                        accent: "#a855f7",
                      },
                    ],
                  })
                }
                className={adminBtnClass("secondary", theme, true)}
              >
                <Plus size={13} />
                <span>Tambah Tech</span>
              </button>
            }
            theme={theme}
          >
            <div className="space-y-3">
              {active.techStack.map((tech, tIdx) => (
                <div
                  key={tIdx}
                  className={`p-3 rounded-[10px] border space-y-2.5 ${
                    isDark
                      ? "bg-[#14151B] border-white/[0.07]"
                      : "bg-[#F8F8FA] border-black/[0.06]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <BrandLogo
                        icon={tech.icon}
                        name={tech.name || "Tech"}
                        size={22}
                        theme={theme}
                        accent={tech.accent}
                      />
                      <span className="text-[12.5px] font-semibold">
                        {tech.name || "Tech Item"}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updateProject({
                          techStack: active.techStack.filter(
                            (_, i) => i !== tIdx
                          ),
                        })
                      }
                      className={adminBtnClass("danger", theme, true)}
                    >
                      <Trash2 size={12} />
                      <span>Hapus</span>
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <div>
                      <FieldLabel label="Nama Tool" theme={theme} />
                      <input
                        type="text"
                        value={tech.name}
                        onChange={(e) =>
                          updateTech(tIdx, { name: e.target.value })
                        }
                        className={inputClass(theme)}
                      />
                    </div>
                    <div>
                      <FieldLabel label="Peran" theme={theme} />
                      <input
                        type="text"
                        value={tech.role}
                        onChange={(e) =>
                          updateTech(tIdx, { role: e.target.value })
                        }
                        placeholder="Web Framework"
                        className={inputClass(theme)}
                      />
                    </div>
                    <BrandIconPicker
                      label="Logo SVG"
                      value={tech.icon}
                      theme={theme}
                      onChange={(icon) => {
                        if (!icon) return;
                        updateTech(tIdx, {
                          icon,
                          accent: SVGLS_ICONS[icon].accent,
                        });
                      }}
                    />
                  </div>
                </div>
              ))}

              <div className="pt-2">
                <ChipListEditor
                  label="Tags Project"
                  items={active.tags}
                  onChange={(tags) => updateProject({ tags })}
                  placeholder="Contoh: HealthTech, Responsive..."
                  theme={theme}
                />
              </div>
            </div>
          </AdminSectionCard>
        </div>
      ) : (
        <AdminSectionCard title="Belum ada project" theme={theme}>
          <button
            type="button"
            onClick={addProject}
            className={adminBtnClass("primary", theme)}
          >
            <Plus size={14} />
            <span>Buat Project Pertama</span>
          </button>
        </AdminSectionCard>
      )}
    </div>
  );
}
