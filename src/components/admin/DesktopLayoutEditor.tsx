"use client";

import React, { useState } from "react";
import { Plus, RefreshCw, Trash2 } from "lucide-react";
import type {
  AppId,
  DesktopItemConfig,
  ProjectItem,
  ThemeMode,
} from "@/types/os";
import {
  AdminSectionCard,
  FieldLabel,
  adminBtnClass,
  inputClass,
} from "./AdminPrimitives";

interface DesktopLayoutEditorProps {
  desktopItems: DesktopItemConfig[];
  projects: ProjectItem[];
  portrait: string;
  onChange: (next: DesktopItemConfig[]) => void;
  theme: ThemeMode;
  onNotify: (type: "success" | "error", msg: string) => void;
}

const APP_OPTIONS: { value: AppId; label: string }[] = [
  { value: "about", label: "About Me" },
  { value: "resume", label: "Resume.pdf" },
  { value: "terminal", label: "Tech Stack (Terminal)" },
  { value: "gallery", label: "Design Gallery" },
  { value: "music", label: "Spotify" },
  { value: "github", label: "GitHub Profile" },
  { value: "projects", label: "Projects Finder" },
  { value: "contact", label: "Mail Me" },
  { value: "trash", label: "Bin of Ideas" },
];

const ICON_KEY_OPTIONS: {
  value: NonNullable<DesktopItemConfig["iconKey"]>;
  label: string;
}[] = [
  { value: "about", label: "Apple Contacts (About)" },
  { value: "resume", label: "Miniature ATS Resume Sheet" },
  { value: "terminal", label: "macOS Terminal" },
  { value: "gallery", label: "Apple Photos (Gallery)" },
  { value: "music", label: "Spotify (Music)" },
  { value: "github", label: "GitHub (Octocat)" },
];

export default function DesktopLayoutEditor({
  desktopItems,
  projects,
  portrait,
  onChange,
  theme,
  onNotify,
}: DesktopLayoutEditorProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const isDark = theme === "dark";

  const safeIdx = Math.min(selectedIndex, Math.max(0, desktopItems.length - 1));
  const active = desktopItems[safeIdx];

  const updateItem = (patch: Partial<DesktopItemConfig>) => {
    if (!active) return;
    onChange(
      desktopItems.map((item, idx) =>
        idx === safeIdx ? { ...item, ...patch } : item
      )
    );
  };

  const addDesktopItem = () => {
    const firstProj = projects[0];
    const nextItem: DesktopItemConfig = firstProj
      ? {
          id: `desk-${Date.now().toString(36)}`,
          label: firstProj.shortName,
          kind: "project",
          appId: "projects",
          projectId: firstProj.id,
          thumbnail: firstProj.image,
          xPct: 34,
          yPct: 40,
        }
      : {
          id: `desk-${Date.now().toString(36)}`,
          label: "New Shortcut",
          kind: "app",
          appId: "about",
          iconKey: "about",
          xPct: 34,
          yPct: 40,
        };
    const next = [...desktopItems, nextItem];
    onChange(next);
    setSelectedIndex(next.length - 1);
  };

  const syncProjectsToDesktop = () => {
    const existingByProjId = new Set(
      desktopItems
        .filter((d) => d.kind === "project" && d.projectId)
        .map((d) => d.projectId)
    );

    // Refresh thumbnails for existing project shortcuts
    const updated = desktopItems.map((item) => {
      if (item.kind === "project" && item.projectId) {
        const match = projects.find((p) => p.id === item.projectId);
        if (match) {
          return { ...item, thumbnail: match.image };
        }
      }
      return item;
    });

    // Append any missing projects to open slots
    let addedCount = 0;
    projects.forEach((proj, idx) => {
      if (!existingByProjId.has(proj.id)) {
        updated.push({
          id: `desk-${proj.id}`,
          label: proj.shortName,
          kind: "project",
          appId: "projects",
          projectId: proj.id,
          thumbnail: proj.image,
          xPct: Math.min(82, 16 + ((idx * 17) % 66)),
          yPct: Math.min(72, 24 + ((idx * 13) % 44)),
        });
        addedCount += 1;
      }
    });

    onChange(updated);
    onNotify(
      "success",
      addedCount > 0
        ? `${addedCount} project baru ditambahkan ke desktop dan thumbnail disinkronkan.`
        : "Semua thumbnail project di desktop sudah tersinkron."
    );
  };

  return (
    <div className="space-y-4">
      {/* Interactive Visual Preview */}
      <AdminSectionCard
        title="Pratinjau Kanvas Desktop (16:9)"
        description="Klik pin di bawah untuk memilih icon, lalu atur posisi X/Y menggunakan slider. Area tengah memuat foto portrait Anda bergaya Grasio."
        action={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={syncProjectsToDesktop}
              className={adminBtnClass("secondary", theme, true)}
            >
              <RefreshCw size={12} />
              <span>Sync Project</span>
            </button>
            <button
              type="button"
              onClick={addDesktopItem}
              className={adminBtnClass("primary", theme, true)}
            >
              <Plus size={13} />
              <span>Tambah Icon</span>
            </button>
          </div>
        }
        theme={theme}
      >
        <div
          className={`relative w-full aspect-[16/9] rounded-[12px] overflow-hidden border ${
            isDark
              ? "bg-[#121418] border-white/10"
              : "bg-[#D9DCE1] border-black/10"
          }`}
        >
          {/* Grasio-style studio cutout portrait in center */}
          <div className="absolute inset-0 flex items-end justify-center pointer-events-none opacity-92">
            <div className="h-[104%] aspect-[2/3] -mb-[3%] grasio-cutout-mask flex items-end justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={portrait}
                alt=""
                className={`w-full h-full object-contain object-bottom blur-[3.5px] ${
                  isDark
                    ? "brightness-[0.74] opacity-[0.9]"
                    : "brightness-[1.02] opacity-[0.94]"
                }`}
              />
            </div>
          </div>

          {/* Simulated Menu Bar & Dock */}
          <div
            className={`absolute top-0 inset-x-0 h-4 backdrop-blur-sm border-b pointer-events-none ${
              isDark
                ? "bg-black/45 border-white/10"
                : "bg-white/55 border-black/10"
            }`}
          />
          <div
            className={`absolute bottom-2 left-1/2 -translate-x-1/2 w-1/2 h-5 rounded-full border pointer-events-none ${
              isDark
                ? "bg-[#23252E]/80 border-white/12"
                : "bg-white/65 border-black/10"
            }`}
          />

          {/* Desktop Pins */}
          {desktopItems.map((item, idx) => {
            const isSelected = idx === safeIdx;
            const linked =
              item.kind === "project" && item.projectId
                ? projects.find((p) => p.id === item.projectId)
                : undefined;
            const thumb = item.thumbnail || linked?.image;

            return (
              <button
                key={`${item.id}-${idx}`}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                style={{
                  left: `${item.xPct}%`,
                  top: `${item.yPct}%`,
                }}
                className={`absolute -translate-x-1/4 -translate-y-1/4 flex flex-col items-center gap-1 p-1 rounded-[9px] transition-all cursor-pointer ${
                  isSelected
                    ? "z-20 ring-2 ring-[#007AFF] bg-[#007AFF]/20 scale-105"
                    : "z-10 hover:bg-black/10"
                }`}
              >
                {item.kind === "project" && thumb ? (
                  <div className="w-14 h-9 rounded-[5px] overflow-hidden border border-white/80 shadow-md bg-white">
                    <img
                      src={thumb}
                      alt={item.label}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div
                    className={`w-8 h-8 rounded-[7px] flex items-center justify-center text-[9px] font-bold shadow-md border ${
                      isSelected
                        ? "bg-[#007AFF] text-white border-white"
                        : "bg-white/90 text-slate-900 border-black/10"
                    }`}
                  >
                    {(item.iconKey ?? item.appId).slice(0, 3).toUpperCase()}
                  </div>
                )}
                <span className="px-1.5 py-0.5 rounded bg-black/65 text-white text-[9px] font-medium max-w-[90px] truncate">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </AdminSectionCard>

      {/* Item List + Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-4 items-start">
        <div
          className={`rounded-[14px] border p-2.5 space-y-1 max-h-80 overflow-y-auto os-scroll ${
            isDark
              ? "bg-[#1B1C22] border-white/[0.08]"
              : "bg-white border-black/[0.07]"
          }`}
        >
          {desktopItems.map((item, idx) => (
            <button
              key={`${item.id}-${idx}`}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`w-full px-2.5 py-2 rounded-[9px] flex items-center justify-between gap-2 text-left text-[12.5px] cursor-pointer transition-colors ${
                idx === safeIdx
                  ? "bg-[#007AFF] text-white font-semibold"
                  : isDark
                    ? "text-slate-200 hover:bg-white/6"
                    : "text-[#1D1D1F] hover:bg-black/[0.05]"
              }`}
            >
              <span className="truncate">{item.label}</span>
              <span className="text-[10.5px] font-mono opacity-75 flex-shrink-0">
                {item.xPct}%,{item.yPct}%
              </span>
            </button>
          ))}
        </div>

        {active && (
          <AdminSectionCard
            title={`Edit Shortcut: ${active.label}`}
            action={
              <button
                type="button"
                onClick={() => {
                  onChange(desktopItems.filter((_, i) => i !== safeIdx));
                  setSelectedIndex(Math.max(0, safeIdx - 1));
                }}
                className={adminBtnClass("danger", theme, true)}
              >
                <Trash2 size={12} />
                <span>Hapus</span>
              </button>
            }
            theme={theme}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <FieldLabel label="Label di Bawah Icon" theme={theme} />
                <input
                  type="text"
                  value={active.label}
                  onChange={(e) => updateItem({ label: e.target.value })}
                  className={inputClass(theme)}
                />
              </div>

              <div>
                <FieldLabel label="Jenis Shortcut" theme={theme} />
                <select
                  value={active.kind}
                  onChange={(e) => {
                    const nextKind =
                      e.target.value === "project" ? "project" : "app";
                    if (nextKind === "project") {
                      const first = projects[0];
                      updateItem({
                        kind: "project",
                        appId: "projects",
                        projectId: first?.id,
                        thumbnail: first?.image,
                        iconKey: undefined,
                      });
                    } else {
                      updateItem({
                        kind: "app",
                        appId: "about",
                        iconKey: "about",
                        projectId: undefined,
                        thumbnail: undefined,
                      });
                    }
                  }}
                  className={inputClass(theme)}
                >
                  <option value="project">Preview Project (Thumbnail)</option>
                  <option value="app">Aplikasi Sistem (Icon macOS)</option>
                </select>
              </div>

              {active.kind === "project" ? (
                <>
                  <div>
                    <FieldLabel label="Hubungkan ke Project" theme={theme} />
                    <select
                      value={active.projectId ?? ""}
                      onChange={(e) => {
                        const match = projects.find(
                          (p) => p.id === e.target.value
                        );
                        updateItem({
                          appId: "projects",
                          projectId: e.target.value,
                          thumbnail: match?.image ?? active.thumbnail,
                          label: match?.shortName ?? active.label,
                        });
                      }}
                      className={inputClass(theme)}
                    >
                      {projects.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.shortName} ({p.id})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <FieldLabel
                      label="Thumbnail URL (Opsional)"
                      hint="Otomatis ikut project"
                      theme={theme}
                    />
                    <input
                      type="text"
                      value={active.thumbnail ?? ""}
                      onChange={(e) =>
                        updateItem({ thumbnail: e.target.value })
                      }
                      className={inputClass(theme)}
                    />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <FieldLabel label="Target Aplikasi" theme={theme} />
                    <select
                      value={active.appId}
                      onChange={(e) =>
                        updateItem({ appId: e.target.value as AppId })
                      }
                      className={inputClass(theme)}
                    >
                      {APP_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <FieldLabel label="Gaya Icon macOS" theme={theme} />
                    <select
                      value={active.iconKey ?? "about"}
                      onChange={(e) =>
                        updateItem({
                          iconKey: e.target
                            .value as DesktopItemConfig["iconKey"],
                        })
                      }
                      className={inputClass(theme)}
                    >
                      {ICON_KEY_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              )}

              <div>
                <FieldLabel
                  label={`Posisi Horizontal (X): ${active.xPct}%`}
                  hint="2 – 92%"
                  theme={theme}
                />
                <input
                  type="range"
                  min={2}
                  max={92}
                  value={active.xPct}
                  onChange={(e) =>
                    updateItem({ xPct: Number(e.target.value) })
                  }
                  className="w-full accent-[#007AFF] cursor-pointer"
                />
              </div>

              <div>
                <FieldLabel
                  label={`Posisi Vertikal (Y): ${active.yPct}%`}
                  hint="4 – 82%"
                  theme={theme}
                />
                <input
                  type="range"
                  min={4}
                  max={82}
                  value={active.yPct}
                  onChange={(e) =>
                    updateItem({ yPct: Number(e.target.value) })
                  }
                  className="w-full accent-[#007AFF] cursor-pointer"
                />
              </div>
            </div>
          </AdminSectionCard>
        )}
      </div>
    </div>
  );
}
