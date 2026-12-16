"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  Crosshair,
  Move,
  Plus,
  RefreshCw,
  Trash2,
} from "lucide-react";
import {
  DESKTOP_X_MAX,
  DESKTOP_X_MIN,
  DESKTOP_Y_MAX,
  DESKTOP_Y_MIN,
  clampDesktopPosition,
  createDesktopItemForProject,
  findOpenDesktopSlot,
} from "@/lib/desktop-layout";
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
  initialProjectId?: string | null;
  onChange: (next: DesktopItemConfig[]) => void;
  theme: ThemeMode;
  onNotify: (type: "success" | "error", msg: string) => void;
}

const APP_OPTIONS: { value: AppId; label: string }[] = [
  { value: "about", label: "About Me" },
  { value: "resume", label: "Resume.pdf" },
  { value: "terminal", label: "Tech Stack (Terminal)" },
  { value: "gallery", label: "Design Explore" },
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

interface DragOrigin {
  pointerId: number;
  idx: number;
  startClientX: number;
  startClientY: number;
  startXPct: number;
  startYPct: number;
  canvasWidth: number;
  canvasHeight: number;
  moved: boolean;
}

export default function DesktopLayoutEditor({
  desktopItems,
  projects,
  portrait,
  initialProjectId,
  onChange,
  theme,
  onNotify,
}: DesktopLayoutEditorProps) {
  const [selectedIndex, setSelectedIndex] = useState(() => {
    if (initialProjectId) {
      const idx = desktopItems.findIndex(
        (d) => d.kind === "project" && d.projectId === initialProjectId
      );
      if (idx >= 0) return idx;
    }
    return 0;
  });
  const [draggingIdx, setDraggingIdx] = useState<number | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<DragOrigin | null>(null);
  const isDark = theme === "dark";

  const safeIdx = Math.min(selectedIndex, Math.max(0, desktopItems.length - 1));
  const active = desktopItems[safeIdx];

  const unpinnedProjects = useMemo(() => {
    const pinnedIds = new Set(
      desktopItems
        .filter((d) => d.kind === "project" && d.projectId)
        .map((d) => d.projectId)
    );
    return projects.filter((p) => !pinnedIds.has(p.id));
  }, [desktopItems, projects]);

  const updateItemAt = (index: number, patch: Partial<DesktopItemConfig>) => {
    onChange(
      desktopItems.map((item, idx) =>
        idx === index ? { ...item, ...patch } : item
      )
    );
  };

  const updateItem = (patch: Partial<DesktopItemConfig>) => {
    if (!active) return;
    updateItemAt(safeIdx, patch);
  };

  const pinSpecificProject = (proj: ProjectItem) => {
    const nextItem = createDesktopItemForProject(proj, desktopItems);
    const next = [...desktopItems, nextItem];
    onChange(next);
    setSelectedIndex(next.length - 1);
    onNotify(
      "success",
      `"${proj.shortName}" dipasang ke Desktop di X ${nextItem.xPct}%, Y ${nextItem.yPct}%.`
    );
  };

  const addDesktopItem = () => {
    const targetProj = unpinnedProjects[0] ?? projects[0];
    const nextItem: DesktopItemConfig = targetProj
      ? createDesktopItemForProject(targetProj, desktopItems)
      : {
          id: `desk-${Date.now().toString(36)}`,
          label: "New Shortcut",
          kind: "app",
          appId: "about",
          iconKey: "about",
          ...findOpenDesktopSlot(desktopItems),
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
    const updated: DesktopItemConfig[] = desktopItems.map((item) => {
      if (item.kind === "project" && item.projectId) {
        const match = projects.find((p) => p.id === item.projectId);
        if (match) {
          return { ...item, thumbnail: match.image };
        }
      }
      return item;
    });

    // Append missing projects sequentially into non-overlapping wing slots
    let addedCount = 0;
    for (const proj of projects) {
      if (!existingByProjId.has(proj.id)) {
        updated.push(createDesktopItemForProject(proj, updated));
        addedCount += 1;
      }
    }

    onChange(updated);
    if (addedCount > 0) {
      setSelectedIndex(updated.length - 1);
    }
    onNotify(
      "success",
      addedCount > 0
        ? `${addedCount} project baru dipasang di slot kosong dan thumbnail disinkronkan.`
        : "Semua project sudah tampil di desktop & thumbnail tersinkron."
    );
  };

  const autoPlaceActive = () => {
    if (!active) return;
    const slot = findOpenDesktopSlot(desktopItems, safeIdx);
    updateItem(slot);
    onNotify(
      "success",
      `Posisi "${active.label}" dipindahkan ke slot kosong (X ${slot.xPct}%, Y ${slot.yPct}%).`
    );
  };

  const handlePinPointerDown = (
    e: React.PointerEvent<HTMLButtonElement>,
    idx: number
  ) => {
    if (e.button !== 0) return;
    const canvas = canvasRef.current;
    const item = desktopItems[idx];
    if (!canvas || !item) return;

    setSelectedIndex(idx);
    const rect = canvas.getBoundingClientRect();
    dragRef.current = {
      pointerId: e.pointerId,
      idx,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startXPct: item.xPct,
      startYPct: item.yPct,
      canvasWidth: Math.max(rect.width, 1),
      canvasHeight: Math.max(rect.height, 1),
      moved: false,
    };

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const handlePinPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;

    const dxPx = e.clientX - drag.startClientX;
    const dyPx = e.clientY - drag.startClientY;

    if (!drag.moved && Math.hypot(dxPx, dyPx) < 3) return;
    if (!drag.moved) {
      drag.moved = true;
      setDraggingIdx(drag.idx);
    }

    const dxPct = (dxPx / drag.canvasWidth) * 100;
    const dyPct = (dyPx / drag.canvasHeight) * 100;
    const clamped = clampDesktopPosition(
      drag.startXPct + dxPct,
      drag.startYPct + dyPct
    );
    updateItemAt(drag.idx, clamped);
  };

  const handlePinPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    dragRef.current = null;
    setDraggingIdx(null);
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // ignore
    }
  };

  const handlePinKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    const item = desktopItems[idx];
    if (!item) return;
    const step = e.shiftKey ? 5 : 1;
    let nextX = item.xPct;
    let nextY = item.yPct;

    if (e.key === "ArrowLeft") nextX -= step;
    else if (e.key === "ArrowRight") nextX += step;
    else if (e.key === "ArrowUp") nextY -= step;
    else if (e.key === "ArrowDown") nextY += step;
    else return;

    e.preventDefault();
    setSelectedIndex(idx);
    updateItemAt(idx, clampDesktopPosition(nextX, nextY));
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_330px] gap-5 items-start">
      {/* Left Studio Canvas + Quick Pin & Shortcut Strip */}
      <AdminSectionCard
        title="Kanvas Desktop (16:9)"
        description="Seret pin langsung di kanvas atau pakai tombol panah keyboard. Pilih pin untuk mengedit detailnya di panel samping."
        action={
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={syncProjectsToDesktop}
              className={adminBtnClass("secondary", theme, true)}
            >
              <RefreshCw size={12} aria-hidden="true" />
              <span>Sync Project</span>
            </button>
            <button
              type="button"
              onClick={addDesktopItem}
              className={adminBtnClass("primary", theme, true)}
            >
              <Plus size={13} aria-hidden="true" />
              <span>Tambah Icon</span>
            </button>
          </div>
        }
        theme={theme}
      >
        <div
          ref={canvasRef}
          className={`relative w-full aspect-[16/9] rounded-[12px] overflow-hidden border select-none ${
            isDark
              ? "bg-[#121418] border-white/10"
              : "bg-[#D9DCE1] border-slate-900/10"
          }`}
        >
          {/* Studio cutout portrait in center */}
          <div
            aria-hidden="true"
            className="absolute inset-0 flex items-end justify-center pointer-events-none opacity-92"
          >
            <div className="h-[104%] aspect-[2/3] -mb-[3%] studio-cutout-mask flex items-end justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={portrait}
                alt=""
                draggable={false}
                className={`w-full h-full object-contain object-bottom blur-[3.5px] ${
                  isDark
                    ? "brightness-[0.74] opacity-[0.9]"
                    : "brightness-[1.02] opacity-[0.94]"
                }`}
              />
            </div>
          </div>

          {/* Portrait Safe-Zone Guide (appears while dragging a pin) */}
          {draggingIdx !== null && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[35%] top-[16%] w-[30%] h-[50%] rounded-[18px] border border-dashed border-[#007AFF]/65 bg-[#007AFF]/8 flex items-start justify-center pt-2"
            >
              <span className="px-2 py-0.5 rounded-full bg-[#007AFF] text-white text-[9px] font-semibold shadow-xs">
                Area Portrait
              </span>
            </div>
          )}

          {/* Simulated Menu Bar & Dock */}
          <div
            aria-hidden="true"
            className={`absolute top-0 inset-x-0 h-4 backdrop-blur-sm border-b pointer-events-none ${
              isDark
                ? "bg-slate-950/45 border-white/10"
                : "bg-white/55 border-slate-900/10"
            }`}
          />
          <div
            aria-hidden="true"
            className={`absolute bottom-2 left-1/2 -translate-x-1/2 w-1/2 h-5 rounded-full border pointer-events-none ${
              isDark
                ? "bg-[#23252E]/80 border-white/12"
                : "bg-white/65 border-slate-900/10"
            }`}
          />

          {/* Live Coordinate Readout HUD */}
          {active && (
            <div
              aria-live="polite"
              className={`pointer-events-none absolute top-5 right-2.5 z-30 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10.5px] font-mono font-semibold tabular-nums backdrop-blur-md border ${
                draggingIdx !== null
                  ? "bg-[#007AFF] text-white border-white/30 shadow-md"
                  : isDark
                    ? "bg-slate-950/70 text-slate-100 border-white/15"
                    : "bg-white/85 text-[#1D1D1F] border-slate-900/10 shadow-xs"
              }`}
            >
              <Move size={10} aria-hidden="true" />
              <span>
                {active.label}: {active.xPct}%, {active.yPct}%
              </span>
            </div>
          )}

          {/* Draggable Desktop Pins */}
          {desktopItems.map((item, idx) => {
            const isSelected = idx === safeIdx;
            const isDragging = draggingIdx === idx;
            const linked =
              item.kind === "project" && item.projectId
                ? projects.find((p) => p.id === item.projectId)
                : undefined;
            const isBrokenLink =
              item.kind === "project" && Boolean(item.projectId) && !linked;
            const thumb = item.thumbnail || linked?.image;

            return (
              <button
                key={`${item.id}-${idx}`}
                type="button"
                aria-label={`${item.label} di posisi X ${item.xPct}%, Y ${item.yPct}%. Seret atau pakai panah keyboard untuk geser.`}
                onPointerDown={(e) => handlePinPointerDown(e, idx)}
                onPointerMove={handlePinPointerMove}
                onPointerUp={handlePinPointerUp}
                onPointerCancel={handlePinPointerUp}
                onKeyDown={(e) => handlePinKeyDown(e, idx)}
                style={{
                  left: `${item.xPct}%`,
                  top: `${item.yPct}%`,
                }}
                className={`os-focus absolute flex flex-col items-center gap-1 p-1 rounded-[9px] touch-none select-none ${
                  isDragging
                    ? "z-30 cursor-grabbing ring-2 ring-[#007AFF] bg-[#007AFF]/25 scale-105"
                    : isSelected
                      ? "z-20 cursor-grab ring-2 ring-[#007AFF] bg-[#007AFF]/18 scale-[1.03] transition-[transform,box-shadow] duration-150"
                      : "z-10 cursor-grab hover:bg-slate-900/10 transition-[transform,box-shadow] duration-150"
                }`}
              >
                {item.kind === "project" && thumb ? (
                  <div
                    className={`relative inline-flex items-center justify-center rounded-[5px] overflow-hidden border shadow-md bg-white ${
                      isBrokenLink ? "border-amber-400" : "border-white/85"
                    }`}
                  >
                    <img
                      src={thumb}
                      alt={item.label}
                      draggable={false}
                      className="block w-auto h-auto max-w-[58px] max-h-[44px] pointer-events-none"
                    />
                  </div>
                ) : (
                  <div
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-[7px] flex items-center justify-center text-[9px] font-bold shadow-md border ${
                      isSelected
                        ? "bg-[#007AFF] text-white border-white"
                        : "bg-white/92 text-slate-900 border-slate-900/10"
                    }`}
                  >
                    {(item.iconKey ?? item.appId).slice(0, 3).toUpperCase()}
                  </div>
                )}
                <span className="px-1.5 py-0.5 rounded bg-slate-950/72 text-white text-[9px] font-medium max-w-[84px] sm:max-w-[96px] truncate">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Compact Active Pins Selector Pills */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span
              className={`text-[11.5px] font-semibold tabular-nums ${
                isDark ? "text-slate-400" : "text-[#636366]"
              }`}
            >
              Shortcut Terpasang ({desktopItems.length})
            </span>
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            {desktopItems.map((item, idx) => {
              const isSelected = idx === safeIdx;
              const isBroken =
                item.kind === "project" &&
                Boolean(item.projectId) &&
                !projects.some((p) => p.id === item.projectId);
              return (
                <button
                  key={`${item.id}-${idx}`}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`os-focus inline-flex items-center gap-1.5 min-h-[32px] px-2.5 py-1 rounded-[8px] text-[12px] font-medium border cursor-pointer transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97] ${
                    isSelected
                      ? "bg-[#007AFF] text-white border-[#007AFF] shadow-xs"
                      : isDark
                        ? "bg-[#14151B] border-white/[0.08] text-slate-200 hover:border-white/20"
                        : "bg-[#F7F7FA] border-slate-900/[0.07] text-[#1D1D1F] hover:border-slate-900/20"
                  }`}
                >
                  {isBroken && (
                    <AlertTriangle
                      size={11}
                      aria-label="Link project terputus"
                      className={isSelected ? "text-amber-200" : "text-amber-500"}
                    />
                  )}
                  <span className="max-w-[140px] truncate">{item.label}</span>
                  <span className="text-[10px] font-mono tabular-nums opacity-70">
                    {item.xPct},{item.yPct}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Unpinned Projects Quick-Pin Bar */}
        {unpinnedProjects.length > 0 && (
          <div
            className={`rounded-[11px] border px-3 py-2.5 flex items-center justify-between gap-2.5 flex-wrap ${
              isDark
                ? "bg-[#14151B] border-white/[0.08]"
                : "bg-[#F7F7FA] border-slate-900/[0.06]"
            }`}
          >
            <span
              className={`text-[11.5px] font-medium ${
                isDark ? "text-slate-300" : "text-[#48484A]"
              }`}
            >
              Belum tampil di Desktop ({unpinnedProjects.length}):
            </span>
            <div className="flex items-center gap-1.5 flex-wrap">
              {unpinnedProjects.map((proj) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => pinSpecificProject(proj)}
                  className={`os-focus inline-flex items-center gap-1.5 min-h-[32px] px-2.5 py-1 rounded-[8px] text-[11.5px] font-semibold border cursor-pointer transition-[background-color,border-color,transform] duration-150 active:scale-[0.97] ${
                    isDark
                      ? "bg-[#007AFF]/15 border-[#007AFF]/35 text-sky-200 hover:bg-[#007AFF]/25"
                      : "bg-[#007AFF]/10 border-[#007AFF]/25 text-[#007AFF] hover:bg-[#007AFF]/18"
                  }`}
                >
                  <Plus size={12} aria-hidden="true" />
                  <span>{proj.shortName}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </AdminSectionCard>

      {/* Right Sticky Inspector Panel */}
      {active && (
        <div className="xl:sticky xl:top-[76px]">
          <AdminSectionCard
            title={active.label || "Edit Shortcut"}
            description="Atur target, label, dan koordinat shortcut yang dipilih."
            action={
              <button
                type="button"
                aria-label={`Hapus shortcut ${active.label}`}
                title="Hapus shortcut"
                onClick={() => {
                  onChange(desktopItems.filter((_, i) => i !== safeIdx));
                  setSelectedIndex(Math.max(0, safeIdx - 1));
                }}
                className={adminBtnClass("danger", theme, true)}
              >
                <Trash2 size={12} aria-hidden="true" />
              </button>
            }
            theme={theme}
          >
            <div className="space-y-3.5">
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
                      const target = unpinnedProjects[0] ?? projects[0];
                      updateItem({
                        kind: "project",
                        appId: "projects",
                        projectId: target?.id,
                        thumbnail: target?.image,
                        label: target?.shortName ?? active.label,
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
                      {active.projectId &&
                        !projects.some((p) => p.id === active.projectId) && (
                          <option value={active.projectId}>
                            {active.projectId} (tidak ditemukan)
                          </option>
                        )}
                      {projects.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.shortName} ({p.id})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <FieldLabel
                      label="Override Thumbnail"
                      hint="Opsional"
                      theme={theme}
                    />
                    <input
                      type="text"
                      value={active.thumbnail ?? ""}
                      onChange={(e) =>
                        updateItem({ thumbnail: e.target.value })
                      }
                      placeholder="Otomatis ikut cover project"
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

              {/* Position Controls */}
              <div
                className={`pt-3 border-t space-y-3 ${
                  isDark ? "border-white/[0.07]" : "border-slate-900/[0.06]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12px] font-semibold">
                    Posisi di Layar
                  </span>
                  <button
                    type="button"
                    onClick={autoPlaceActive}
                    className={adminBtnClass("secondary", theme, true)}
                    title="Pindahkan otomatis ke slot kosong di pinggir layar"
                  >
                    <Crosshair size={12} aria-hidden="true" />
                    <span>Slot Kosong</span>
                  </button>
                </div>

                <div>
                  <FieldLabel
                    label={`Horizontal (X): ${active.xPct}%`}
                    hint={`${DESKTOP_X_MIN}–${DESKTOP_X_MAX}%`}
                    theme={theme}
                  />
                  <input
                    type="range"
                    min={DESKTOP_X_MIN}
                    max={DESKTOP_X_MAX}
                    value={Math.min(
                      DESKTOP_X_MAX,
                      Math.max(DESKTOP_X_MIN, active.xPct)
                    )}
                    onChange={(e) =>
                      updateItem({ xPct: Number(e.target.value) })
                    }
                    className="os-focus w-full h-7 accent-[#007AFF] cursor-pointer"
                  />
                </div>

                <div>
                  <FieldLabel
                    label={`Vertikal (Y): ${active.yPct}%`}
                    hint={`${DESKTOP_Y_MIN}–${DESKTOP_Y_MAX}%`}
                    theme={theme}
                  />
                  <input
                    type="range"
                    min={DESKTOP_Y_MIN}
                    max={DESKTOP_Y_MAX}
                    value={Math.min(
                      DESKTOP_Y_MAX,
                      Math.max(DESKTOP_Y_MIN, active.yPct)
                    )}
                    onChange={(e) =>
                      updateItem({ yPct: Number(e.target.value) })
                    }
                    className="os-focus w-full h-7 accent-[#007AFF] cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </AdminSectionCard>
        </div>
      )}
    </div>
  );
}
