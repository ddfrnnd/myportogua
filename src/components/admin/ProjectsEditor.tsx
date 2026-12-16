"use client";

import React, { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  LayoutGrid,
  Monitor,
  Plus,
  Trash2,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { createDesktopItemForProject } from "@/lib/desktop-layout";
import { getProjectImages } from "@/lib/project-media";
import { SVGLS_ICONS } from "@/lib/svgls";
import type {
  DesktopItemConfig,
  ProjectItem,
  ProjectTechItem,
  ThemeMode,
} from "@/types/os";
import {
  AdminDisclosure,
  AdminSectionCard,
  AdminSegmentedTabs,
  BrandIconPicker,
  ChipListEditor,
  FieldLabel,
  ProjectGalleryManager,
  adminBtnClass,
  inputClass,
} from "./AdminPrimitives";

interface ProjectsEditorProps {
  projects: ProjectItem[];
  desktopItems: DesktopItemConfig[];
  onChange: (
    nextProjects: ProjectItem[],
    nextDesktopItems?: DesktopItemConfig[]
  ) => void;
  onOpenDesktopLayout: (projectId: string) => void;
  theme: ThemeMode;
  supabaseReady: boolean;
  onNotify: (type: "success" | "error", msg: string) => void;
}

type ProjectSubTab = "info" | "photos" | "story" | "tech";

function slugifyId(text: string): string {
  return (
    text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || `project-${Date.now().toString(36)}`
  );
}

const CATEGORY_PRESETS = [
  "Web Design",
  "Mobile Design",
  "Android App",
  "2D Game",
  "Design System",
  "AI Product",
];

export default function ProjectsEditor({
  projects,
  desktopItems,
  onChange,
  onOpenDesktopLayout,
  theme,
  supabaseReady,
  onNotify,
}: ProjectsEditorProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [subTab, setSubTab] = useState<ProjectSubTab>("info");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [expandedTechIdx, setExpandedTechIdx] = useState<number | null>(null);
  const isDark = theme === "dark";

  const safeIdx = Math.min(selectedIndex, Math.max(0, projects.length - 1));
  const active = projects[safeIdx];

  const findDesktopPin = (projectId: string) =>
    desktopItems.find(
      (item) => item.kind === "project" && item.projectId === projectId
    );

  const activeDesktopPin = active ? findDesktopPin(active.id) : undefined;
  const activePhotoCount = active ? getProjectImages(active).length : 0;

  const selectProject = (idx: number) => {
    setSelectedIndex(idx);
    setConfirmDelete(false);
    setExpandedTechIdx(null);
  };

  const updateProject = (patch: Partial<ProjectItem>) => {
    if (!active) return;
    const prevId = active.id;
    const prevShortName = active.shortName;
    const nextProjects = projects.map((p, idx) =>
      idx === safeIdx ? { ...p, ...patch } : p
    );

    const touchesDesktop =
      patch.id !== undefined ||
      patch.image !== undefined ||
      patch.shortName !== undefined;

    if (
      touchesDesktop &&
      desktopItems.some((d) => d.kind === "project" && d.projectId === prevId)
    ) {
      const nextDesktop = desktopItems.map((d) => {
        if (d.kind === "project" && d.projectId === prevId) {
          const shouldSyncLabel =
            patch.shortName !== undefined &&
            (d.label === prevShortName || !d.label.trim());
          return {
            ...d,
            ...(patch.id !== undefined ? { projectId: patch.id } : {}),
            ...(patch.image !== undefined ? { thumbnail: patch.image } : {}),
            ...(shouldSyncLabel ? { label: patch.shortName! } : {}),
          };
        }
        return d;
      });
      onChange(nextProjects, nextDesktop);
      return;
    }

    onChange(nextProjects);
  };

  const toggleActiveOnDesktop = () => {
    if (!active) return;
    if (activeDesktopPin) {
      const nextDesktop = desktopItems.filter(
        (d) => !(d.kind === "project" && d.projectId === active.id)
      );
      onChange(projects, nextDesktop);
      onNotify(
        "success",
        `"${active.shortName || "Project"}" disembunyikan dari layar utama Desktop.`
      );
    } else {
      const newPin = createDesktopItemForProject(active, desktopItems);
      onChange(projects, [...desktopItems, newPin]);
      onNotify(
        "success",
        `"${active.shortName || "Project"}" dipasang ke layar utama Desktop.`
      );
    }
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
    const nextProjects = [...projects, newProj];
    const newPin = createDesktopItemForProject(newProj, desktopItems);
    onChange(nextProjects, [...desktopItems, newPin]);
    selectProject(nextProjects.length - 1);
    setSubTab("info");
    onNotify(
      "success",
      `Project baru dibuat & otomatis dipasang di layar utama Desktop.`
    );
  };

  const duplicateActive = () => {
    if (!active) return;
    const copy: ProjectItem = {
      ...structuredClone(active),
      id: `${active.id}-copy-${Date.now().toString(36).slice(-3)}`,
      shortName: `${active.shortName} Copy`,
      title: `${active.title} (Copy)`,
    };
    const next = [...projects];
    next.splice(safeIdx + 1, 0, copy);
    onChange(next);
    selectProject(safeIdx + 1);
    onNotify("success", `Project "${active.shortName}" berhasil diduplikat.`);
  };

  const deleteActive = () => {
    if (!active) return;
    const removed = active;
    const nextProjects = projects.filter((_, i) => i !== safeIdx);
    const hasLinkedPin = desktopItems.some(
      (d) => d.kind === "project" && d.projectId === removed.id
    );

    if (hasLinkedPin) {
      const nextDesktop = desktopItems.filter(
        (d) => !(d.kind === "project" && d.projectId === removed.id)
      );
      onChange(nextProjects, nextDesktop);
    } else {
      onChange(nextProjects);
    }

    selectProject(Math.max(0, safeIdx - 1));
    onNotify(
      "success",
      hasLinkedPin
        ? `Project "${removed.shortName}" beserta shortcut desktop-nya dihapus.`
        : `Project "${removed.shortName}" dihapus.`
    );
  };

  const moveActive = (dir: -1 | 1) => {
    const target = safeIdx + dir;
    if (target < 0 || target >= projects.length) return;
    const next = [...projects];
    const [moved] = next.splice(safeIdx, 1);
    next.splice(target, 0, moved);
    onChange(next);
    setSelectedIndex(target);
  };

  const updateFeature = (
    fIdx: number,
    patch: Partial<{ title: string; detail: string }>
  ) => {
    if (!active) return;
    updateProject({
      features: active.features.map((f, i) =>
        i === fIdx ? { ...f, ...patch } : f
      ),
    });
  };

  const updateTech = (tIdx: number, patch: Partial<ProjectTechItem>) => {
    if (!active) return;
    updateProject({
      techStack: active.techStack.map((t, i) =>
        i === tIdx ? { ...t, ...patch } : t
      ),
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[248px_minmax(0,1fr)] gap-5 items-start">
      {/* Calm Slim Project Selector */}
      <aside
        className={`rounded-[16px] border p-3 space-y-2.5 lg:sticky lg:top-[76px] ${
          isDark
            ? "bg-[#1A1B21] border-white/[0.08]"
            : "bg-white border-slate-900/[0.07] shadow-[0_1px_2px_rgba(15,23,42,0.03),0_8px_20px_-10px_rgba(15,23,42,0.06)]"
        }`}
      >
        <div className="flex items-center justify-between gap-2 px-1">
          <span className="text-[12.5px] font-semibold tabular-nums">
            Daftar ({projects.length})
          </span>
          <button
            type="button"
            onClick={addProject}
            className={adminBtnClass("primary", theme, true)}
          >
            <Plus size={13} aria-hidden="true" />
            <span>Baru</span>
          </button>
        </div>

        <div className="flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-x-visible lg:max-h-[68vh] lg:overflow-y-auto os-scroll pb-1 lg:pb-0">
          {projects.map((proj, idx) => {
            const isSelected = idx === safeIdx;
            const isPinned = Boolean(findDesktopPin(proj.id));
            const photoCount = getProjectImages(proj).length;
            return (
              <button
                key={`${proj.id}-${idx}`}
                type="button"
                onClick={() => selectProject(idx)}
                className={`os-focus flex-shrink-0 w-[200px] lg:w-full rounded-[11px] p-2 border text-left flex items-center gap-2.5 cursor-pointer transition-[background-color,border-color,transform] duration-150 active:scale-[0.98] ${
                  isSelected
                    ? isDark
                      ? "bg-[#007AFF]/18 border-[#007AFF]/50"
                      : "bg-[#007AFF]/[0.08] border-[#007AFF]/40"
                    : isDark
                      ? "bg-transparent border-transparent hover:bg-white/[0.05]"
                      : "bg-transparent border-transparent hover:bg-slate-900/[0.04]"
                }`}
              >
                <div
                  className={`relative w-12 h-9 rounded-[7px] overflow-hidden flex items-center justify-center flex-shrink-0 border ${
                    isDark
                      ? "bg-[#111217] border-white/10"
                      : "bg-[#F2F3F7] border-slate-900/10"
                  }`}
                >
                  {proj.image && (
                    <img
                      src={proj.image}
                      alt={proj.shortName}
                      className="block max-w-full max-h-full w-auto h-auto object-contain"
                    />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <p
                      className={`text-[12.5px] font-semibold truncate ${
                        isSelected
                          ? isDark
                            ? "text-white"
                            : "text-[#007AFF]"
                          : ""
                      }`}
                    >
                      {proj.shortName || "Untitled"}
                    </p>
                    {isPinned && (
                      <Monitor
                        size={11}
                        aria-label="Tampil di layar utama Desktop"
                        className={`flex-shrink-0 ${
                          isDark ? "text-sky-400" : "text-sky-600"
                        }`}
                      />
                    )}
                  </div>
                  <p
                    className={`text-[11px] truncate tabular-nums ${
                      isDark ? "text-slate-400" : "text-[#636366]"
                    }`}
                  >
                    {proj.category}
                    {photoCount > 1 ? ` · ${photoCount} foto` : ` · ${proj.year}`}
                  </p>
                </div>
              </button>
            );
          })}

          {projects.length === 0 && (
            <div className="p-4 text-center text-[12px] opacity-65 w-full">
              Belum ada project. Klik <strong>Baru</strong> untuk menambahkan.
            </div>
          )}
        </div>
      </aside>

      {/* Focused Single-Project Workspace */}
      {active ? (
        <div className="space-y-4 min-w-0">
          {/* Active Project Header + Sub-Tabs */}
          <AdminSectionCard theme={theme}>
            <div className="flex items-start justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`w-14 h-10 rounded-[9px] overflow-hidden border flex items-center justify-center flex-shrink-0 ${
                    isDark
                      ? "bg-[#111217] border-white/10"
                      : "bg-[#F2F3F7] border-slate-900/10"
                  }`}
                >
                  {active.image && (
                    <img
                      src={active.image}
                      alt={active.shortName}
                      className="block max-w-full max-h-full w-auto h-auto object-contain"
                    />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-[15.5px] font-bold tracking-[-0.02em] truncate">
                      {active.shortName || "Untitled Project"}
                    </h2>
                    {active.liveUrl && (
                      <a
                        href={active.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="os-focus inline-flex items-center gap-1 text-[11.5px] font-medium text-[#007AFF] hover:underline"
                      >
                        <span>Live</span>
                        <ExternalLink size={11} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                  <p
                    className={`text-[12px] truncate tabular-nums ${
                      isDark ? "text-slate-400" : "text-[#636366]"
                    }`}
                  >
                    {active.category} · {active.year} · {activePhotoCount} foto
                  </p>
                </div>
              </div>

              {/* Single Clean Toolbar for Active Project */}
              <div className="flex items-center gap-1 flex-wrap">
                {confirmDelete ? (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={deleteActive}
                      className={adminBtnClass("danger", theme, true)}
                    >
                      <Trash2 size={12} aria-hidden="true" />
                      <span>Konfirmasi Hapus</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(false)}
                      className={adminBtnClass("ghost", theme, true)}
                    >
                      Batal
                    </button>
                  </div>
                ) : (
                  <>
                    <button
                      type="button"
                      disabled={safeIdx === 0}
                      onClick={() => moveActive(-1)}
                      aria-label="Naikkan urutan project"
                      title="Naikkan urutan"
                      className={adminBtnClass("ghost", theme, true)}
                    >
                      <ArrowUp size={13} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      disabled={safeIdx === projects.length - 1}
                      onClick={() => moveActive(1)}
                      aria-label="Turunkan urutan project"
                      title="Turunkan urutan"
                      className={adminBtnClass("ghost", theme, true)}
                    >
                      <ArrowDown size={13} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={duplicateActive}
                      aria-label="Duplikat project"
                      title="Duplikat project"
                      className={adminBtnClass("ghost", theme, true)}
                    >
                      <Copy size={13} aria-hidden="true" />
                      <span className="hidden sm:inline">Duplikat</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(true)}
                      aria-label="Hapus project"
                      title="Hapus project"
                      className={adminBtnClass("danger", theme, true)}
                    >
                      <Trash2 size={13} aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>
            </div>

            <div
              className={`pt-3 border-t ${
                isDark ? "border-white/[0.07]" : "border-slate-900/[0.06]"
              }`}
            >
              <AdminSegmentedTabs<ProjectSubTab>
                ariaLabel="Bagian editor project"
                activeTab={subTab}
                onChange={setSubTab}
                theme={theme}
                tabs={[
                  { id: "info", label: "Info & Desktop" },
                  { id: "photos", label: "Foto", badge: activePhotoCount },
                  {
                    id: "story",
                    label: "Case Study",
                    badge: active.features.length,
                  },
                  {
                    id: "tech",
                    label: "Tech & Tags",
                    badge: active.techStack.length,
                  },
                ]}
              />
            </div>
          </AdminSectionCard>

          {/* TAB 1: Info Dasar & Pin Desktop */}
          {subTab === "info" && (
            <AdminSectionCard
              title="Informasi Utama & Layar Desktop"
              description="Atur visibilitas di layar utama Desktop dan identitas utama project."
              theme={theme}
            >
              {/* Direct Desktop Pin Toggle */}
              <div
                className={`rounded-[12px] border p-3.5 flex items-center justify-between gap-3 flex-wrap transition-colors duration-150 ${
                  activeDesktopPin
                    ? isDark
                      ? "bg-[#0EA5E9]/10 border-[#0EA5E9]/30"
                      : "bg-sky-50/75 border-sky-500/25"
                    : isDark
                      ? "bg-[#14151B] border-white/[0.07]"
                      : "bg-[#F7F7FA] border-slate-900/[0.06]"
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    aria-hidden="true"
                    className={`w-8 h-8 rounded-[9px] flex items-center justify-center flex-shrink-0 ${
                      activeDesktopPin
                        ? "bg-[#007AFF] text-white shadow-xs"
                        : isDark
                          ? "bg-white/[0.07] text-slate-400"
                          : "bg-slate-900/[0.06] text-slate-500"
                    }`}
                  >
                    <Monitor size={15} />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[12.5px] font-semibold">
                        Tampilkan di Layar Utama Desktop
                      </span>
                      {activeDesktopPin && (
                        <span
                          className={`text-[10.5px] font-mono font-semibold tabular-nums px-2 py-0.5 rounded-full ${
                            isDark
                              ? "bg-sky-500/20 text-sky-200"
                              : "bg-sky-500/12 text-sky-800"
                          }`}
                        >
                          X {activeDesktopPin.xPct}% · Y {activeDesktopPin.yPct}%
                        </span>
                      )}
                    </div>
                    <p
                      className={`text-[11.5px] ${
                        isDark ? "text-slate-400" : "text-[#636366]"
                      }`}
                    >
                      {activeDesktopPin
                        ? "Thumbnail & slug otomatis tersinkron ke icon Desktop."
                        : "Aktifkan untuk memasang shortcut project ini di layar Desktop."}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 flex-shrink-0">
                  {activeDesktopPin && (
                    <button
                      type="button"
                      onClick={() => onOpenDesktopLayout(active.id)}
                      className={adminBtnClass("secondary", theme, true)}
                    >
                      <LayoutGrid size={12} aria-hidden="true" />
                      <span>Atur Posisi</span>
                    </button>
                  )}
                  <button
                    type="button"
                    role="switch"
                    aria-checked={Boolean(activeDesktopPin)}
                    aria-label="Tampilkan project ini di layar utama Desktop"
                    onClick={toggleActiveOnDesktop}
                    className={`os-focus relative inline-flex h-7 w-12 items-center rounded-full p-0.5 cursor-pointer transition-colors duration-200 active:scale-[0.96] ${
                      activeDesktopPin
                        ? "bg-[#34C759]"
                        : isDark
                          ? "bg-white/15"
                          : "bg-slate-900/15"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`inline-block h-6 w-6 rounded-full bg-white shadow-[0_1px_3px_rgba(15,23,42,0.22)] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        activeDesktopPin ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Essential 6 Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <FieldLabel label="Nama Singkat" hint="Icon & tab" theme={theme} />
                  <input
                    type="text"
                    value={active.shortName}
                    onChange={(e) =>
                      updateProject({ shortName: e.target.value })
                    }
                    className={inputClass(theme)}
                  />
                </div>
                <div>
                  <FieldLabel label="Kategori" theme={theme} />
                  <input
                    type="text"
                    list="project-categories-datalist"
                    value={active.category}
                    onChange={(e) =>
                      updateProject({ category: e.target.value })
                    }
                    className={inputClass(theme)}
                  />
                  <datalist id="project-categories-datalist">
                    {CATEGORY_PRESETS.map((c) => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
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
                    onChange={(e) =>
                      updateProject({ subtitle: e.target.value })
                    }
                    className={inputClass(theme)}
                  />
                </div>
                <div>
                  <FieldLabel label="Tahun" theme={theme} />
                  <input
                    type="text"
                    value={active.year}
                    onChange={(e) => updateProject({ year: e.target.value })}
                    placeholder="2026"
                    className={inputClass(theme)}
                  />
                </div>
                <div>
                  <FieldLabel
                    label="Live Website URL"
                    hint="Opsional"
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

              {/* Progressive Disclosure for Secondary Metadata */}
              <AdminDisclosure
                title="Metadata Tambahan"
                summary={`Slug: ${active.id} · Client: ${active.client || "—"} · Role: ${active.role || "—"} · Durasi: ${active.duration || "—"}`}
                theme={theme}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <FieldLabel
                      label="ID Unik (Slug)"
                      hint="Link desktop & terminal"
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
                        Auto
                      </button>
                    </div>
                  </div>

                  <div>
                    <FieldLabel label="Warna Aksen" theme={theme} />
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        aria-label="Pilih warna aksen project"
                        value={
                          /^#[0-9a-fA-F]{6}$/.test(active.accent)
                            ? active.accent
                            : "#0ea5e9"
                        }
                        onChange={(e) =>
                          updateProject({ accent: e.target.value })
                        }
                        className={`os-focus w-10 h-[38px] lg:h-[36px] rounded-[9px] border cursor-pointer bg-transparent p-0.5 flex-shrink-0 ${
                          isDark ? "border-white/12" : "border-slate-900/12"
                        }`}
                      />
                      <input
                        type="text"
                        value={active.accent}
                        onChange={(e) =>
                          updateProject({ accent: e.target.value })
                        }
                        className={`${inputClass(theme)} font-mono`}
                      />
                    </div>
                  </div>

                  <div>
                    <FieldLabel label="Client" theme={theme} />
                    <input
                      type="text"
                      value={active.client}
                      onChange={(e) =>
                        updateProject({ client: e.target.value })
                      }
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
                      onChange={(e) =>
                        updateProject({ duration: e.target.value })
                      }
                      placeholder="3 weeks"
                      className={inputClass(theme)}
                    />
                  </div>
                </div>
              </AdminDisclosure>
            </AdminSectionCard>
          )}

          {/* TAB 2: Galeri Multi-Foto */}
          {subTab === "photos" && (
            <AdminSectionCard
              title="Galeri Foto Project"
              description="Tambahkan sebanyak mungkin screenshot atau mockup. Foto #1 otomatis tampil sebagai Cover di Desktop & Mobile."
              theme={theme}
            >
              <ProjectGalleryManager
                coverImage={active.image}
                gallery={active.gallery}
                onChange={(nextCover, nextGallery) =>
                  updateProject({
                    image: nextCover,
                    gallery: nextGallery.length > 0 ? nextGallery : undefined,
                  })
                }
                theme={theme}
                supabaseReady={supabaseReady}
                onNotify={onNotify}
              />
            </AdminSectionCard>
          )}

          {/* TAB 3: Case Study & Key Features */}
          {subTab === "story" && (
            <div className="space-y-4">
              <AdminSectionCard
                title="Narasi Case Study"
                description="Ceritakan konteks, tantangan, dan solusi project secara ringkas."
                theme={theme}
              >
                <div className="space-y-4">
                  <div>
                    <FieldLabel label="Overview" theme={theme} />
                    <textarea
                      rows={3}
                      value={active.overview}
                      onChange={(e) =>
                        updateProject({ overview: e.target.value })
                      }
                      className={inputClass(theme)}
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                        onChange={(e) =>
                          updateProject({ vision: e.target.value })
                        }
                        className={inputClass(theme)}
                      />
                    </div>
                    <div>
                      <FieldLabel
                        label="Problem Framing / Challenges"
                        theme={theme}
                      />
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
                title={`Key Features (${active.features.length})`}
                description="Poin fitur unggulan yang muncul di halaman detail project."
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
                    <Plus size={13} aria-hidden="true" />
                    <span>Tambah Fitur</span>
                  </button>
                }
                theme={theme}
              >
                <div className="space-y-2.5">
                  {active.features.length === 0 && (
                    <p className="text-[12px] opacity-65 text-center py-4">
                      Belum ada poin fitur. Klik <strong>Tambah Fitur</strong>.
                    </p>
                  )}
                  {active.features.map((feat, fIdx) => (
                    <div
                      key={fIdx}
                      className={`p-3 rounded-[11px] border space-y-2 ${
                        isDark
                          ? "bg-[#14151B] border-white/[0.07]"
                          : "bg-[#F7F7FA] border-slate-900/[0.06]"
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
                          <Trash2 size={13} aria-hidden="true" />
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
            </div>
          )}

          {/* TAB 4: Tech Stack & Tags */}
          {subTab === "tech" && (
            <AdminSectionCard
              title={`Tech Stack & Tags (${active.techStack.length})`}
              description="Klik Edit pada item untuk mengganti nama, peran, atau logo brand SVG."
              action={
                <button
                  type="button"
                  onClick={() => {
                    const nextIdx = active.techStack.length;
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
                    });
                    setExpandedTechIdx(nextIdx);
                  }}
                  className={adminBtnClass("secondary", theme, true)}
                >
                  <Plus size={13} aria-hidden="true" />
                  <span>Tambah Tech</span>
                </button>
              }
              theme={theme}
            >
              <div className="space-y-2">
                {active.techStack.length === 0 && (
                  <p className="text-[12px] opacity-65 text-center py-4">
                    Belum ada tech stack. Klik <strong>Tambah Tech</strong>.
                  </p>
                )}
                {active.techStack.map((tech, tIdx) => {
                  const isExpanded = expandedTechIdx === tIdx;
                  return (
                    <div
                      key={tIdx}
                      className={`rounded-[11px] border ${
                        isDark
                          ? "bg-[#14151B] border-white/[0.07]"
                          : "bg-[#F7F7FA] border-slate-900/[0.06]"
                      }`}
                    >
                      <div className="px-3 py-2 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <BrandLogo
                            icon={tech.icon}
                            name={tech.name || "Tech"}
                            size={24}
                            theme={theme}
                            accent={tech.accent}
                          />
                          <div className="min-w-0">
                            <p className="text-[12.5px] font-semibold truncate">
                              {tech.name || "Tech Item"}
                            </p>
                            <p
                              className={`text-[11px] truncate ${
                                isDark ? "text-slate-400" : "text-[#636366]"
                              }`}
                            >
                              {tech.role || "Peran belum diisi"}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 flex-shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedTechIdx(isExpanded ? null : tIdx)
                            }
                            className={adminBtnClass("secondary", theme, true)}
                          >
                            {isExpanded ? (
                              <ChevronUp size={12} aria-hidden="true" />
                            ) : (
                              <ChevronDown size={12} aria-hidden="true" />
                            )}
                            <span>{isExpanded ? "Tutup" : "Edit"}</span>
                          </button>
                          <button
                            type="button"
                            aria-label={`Hapus ${tech.name}`}
                            onClick={() => {
                              updateProject({
                                techStack: active.techStack.filter(
                                  (_, i) => i !== tIdx
                                ),
                              });
                              if (expandedTechIdx === tIdx) {
                                setExpandedTechIdx(null);
                              }
                            }}
                            className={adminBtnClass("danger", theme, true)}
                          >
                            <Trash2 size={12} aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      {isExpanded && (
                        <div
                          className={`px-3 pb-3 pt-3 border-t grid grid-cols-1 sm:grid-cols-3 gap-3 ${
                            isDark
                              ? "border-white/[0.07] bg-[#181920]"
                              : "border-slate-900/[0.06] bg-white"
                          }`}
                        >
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
                      )}
                    </div>
                  );
                })}
              </div>

              <div
                className={`pt-4 border-t ${
                  isDark ? "border-white/[0.07]" : "border-slate-900/[0.06]"
                }`}
              >
                <ChipListEditor
                  label="Tags Project"
                  hint={`${active.tags.length} tag`}
                  items={active.tags}
                  onChange={(tags) => updateProject({ tags })}
                  placeholder="Contoh: HealthTech, Responsive..."
                  theme={theme}
                />
              </div>
            </AdminSectionCard>
          )}
        </div>
      ) : (
        <AdminSectionCard title="Belum ada project" theme={theme}>
          <button
            type="button"
            onClick={addProject}
            className={adminBtnClass("primary", theme)}
          >
            <Plus size={14} aria-hidden="true" />
            <span>Buat Project Pertama</span>
          </button>
        </AdminSectionCard>
      )}
    </div>
  );
}
