"use client";

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ExternalLink,
  FileText,
  ImagePlus,
  Loader2,
  Plus,
  Search,
  Star,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { getProjectImages } from "@/lib/project-media";
import { SVGLS_ICONS, type BrandIconKey } from "@/lib/svgls";
import type { ThemeMode } from "@/types/os";

export const ALL_BRAND_ICON_KEYS = Object.keys(SVGLS_ICONS) as BrandIconKey[];

export function AdminSectionCard({
  title,
  description,
  action,
  theme,
  children,
}: {
  title?: string;
  description?: string;
  action?: React.ReactNode;
  theme: ThemeMode;
  children: React.ReactNode;
}) {
  const isDark = theme === "dark";
  return (
    <section
      className={`rounded-[16px] border p-4 sm:p-5 space-y-4 ${
        isDark
          ? "bg-[#1A1B21] border-white/[0.08] shadow-[0_1px_2px_rgba(2,6,23,0.28)]"
          : "bg-white border-slate-900/[0.07] shadow-[0_1px_2px_rgba(15,23,42,0.03),0_8px_20px_-10px_rgba(15,23,42,0.06)]"
      }`}
    >
      {(title || description || action) && (
        <div className="flex items-start justify-between gap-3 flex-wrap">
          {(title || description) && (
            <div className="space-y-0.5 min-w-0">
              {title && (
                <h2 className="text-[14.5px] font-semibold tracking-[-0.015em] text-balance tabular-nums">
                  {title}
                </h2>
              )}
              {description && (
                <p
                  className={`text-[12px] leading-relaxed text-pretty ${
                    isDark ? "text-slate-400" : "text-[#636366]"
                  }`}
                >
                  {description}
                </p>
              )}
            </div>
          )}
          {action && <div className="flex-shrink-0">{action}</div>}
        </div>
      )}
      {children}
    </section>
  );
}

export interface AdminTabOption<T extends string = string> {
  id: T;
  label: string;
  badge?: string | number;
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const ADMIN_TAB_PILL_TRANSITION =
  "transform 280ms cubic-bezier(0.32, 0.72, 0, 1), width 280ms cubic-bezier(0.32, 0.72, 0, 1), opacity 140ms ease-out";

export function AdminSegmentedTabs<T extends string>({
  tabs,
  activeTab,
  onChange,
  theme,
  ariaLabel = "Sub-menu bagian",
}: {
  tabs: ReadonlyArray<AdminTabOption<T>>;
  activeTab: T;
  onChange: (id: T) => void;
  theme: ThemeMode;
  ariaLabel?: string;
}) {
  const isDark = theme === "dark";
  const scrollRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const tabRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const positionedRef = useRef(false);
  const prevActiveRef = useRef<T>(activeTab);

  const syncPill = useCallback(
    (animate: boolean) => {
      const pill = pillRef.current;
      const btn = tabRefs.current.get(activeTab);
      if (!pill || !btn) return;
      const left = btn.offsetLeft;
      const width = btn.offsetWidth;
      if (width <= 0) return;

      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const shouldAnimate = animate && positionedRef.current && !reduced;

      pill.style.transition = shouldAnimate ? ADMIN_TAB_PILL_TRANSITION : "none";
      pill.style.transform = `translate3d(${left}px, 0, 0)`;
      pill.style.width = `${width}px`;
      pill.style.opacity = "1";
      positionedRef.current = true;
    },
    [activeTab]
  );

  useIsomorphicLayoutEffect(() => {
    const changed = prevActiveRef.current !== activeTab;
    prevActiveRef.current = activeTab;
    syncPill(changed);

    if (changed) {
      const list = scrollRef.current;
      const btn = tabRefs.current.get(activeTab);
      if (list && btn && list.scrollWidth > list.clientWidth + 2) {
        const targetLeft =
          btn.offsetLeft - (list.clientWidth - btn.offsetWidth) / 2;
        const maxScroll = list.scrollWidth - list.clientWidth;
        const clamped = Math.max(0, Math.min(maxScroll, targetLeft));
        const reduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        list.scrollTo({
          left: clamped,
          behavior: reduced ? "auto" : "smooth",
        });
      }
    }
  }, [activeTab, tabs, syncPill]);

  useEffect(() => {
    const track = trackRef.current;
    const scroller = scrollRef.current;
    if (!track && !scroller) return;
    const ro = new ResizeObserver(() => syncPill(false));
    if (track) ro.observe(track);
    if (scroller) ro.observe(scroller);
    return () => ro.disconnect();
  }, [syncPill]);

  return (
    <div
      ref={scrollRef}
      className={`inline-flex max-w-full overflow-x-auto no-scrollbar touch-pan-x rounded-[12px] border ${
        isDark
          ? "bg-[#14151B] border-white/[0.08]"
          : "bg-[#E8E8ED]/80 border-slate-900/[0.06]"
      }`}
    >
      <div
        ref={trackRef}
        role="tablist"
        aria-label={ariaLabel}
        className="relative flex items-center min-w-full w-max gap-1 p-1"
      >
        <span
          ref={pillRef}
          aria-hidden="true"
          style={{
            opacity: 0,
            willChange: "transform, width",
          }}
          className={`pointer-events-none absolute left-0 top-1 bottom-1 rounded-[8px] z-0 ${
            isDark
              ? "bg-[#282B36] shadow-[0_1px_2px_rgba(2,6,23,0.4)]"
              : "bg-white shadow-[0_1px_2px_rgba(15,23,42,0.08)]"
          }`}
        />
        {tabs.map((tab) => {
          const active = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                if (el) tabRefs.current.set(tab.id, el);
                else tabRefs.current.delete(tab.id);
              }}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChange(tab.id)}
              className={`os-focus relative z-10 inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1.5 rounded-[8px] text-[12.5px] font-semibold whitespace-nowrap flex-shrink-0 cursor-pointer transition-[color,opacity] duration-200 touch-manipulation [-webkit-tap-highlight-color:transparent] ${
                active
                  ? isDark
                    ? "text-white"
                    : "text-[#1D1D1F]"
                  : isDark
                    ? "text-slate-400 hover:text-slate-100 active:opacity-70"
                    : "text-[#636366] hover:text-[#1D1D1F] active:opacity-70"
              }`}
            >
              <span>{tab.label}</span>
              {tab.badge !== undefined && (
                <span
                  className={`tabular-nums px-1.5 py-0.5 rounded-full text-[10.5px] font-semibold leading-none transition-colors duration-200 ${
                    active
                      ? isDark
                        ? "bg-white/15 text-white"
                        : "bg-slate-900/[0.07] text-[#1D1D1F]"
                      : isDark
                        ? "bg-white/[0.07] text-slate-400"
                        : "bg-slate-900/[0.06] text-[#636366]"
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function AdminDisclosure({
  title,
  summary,
  defaultOpen = false,
  theme,
  children,
}: {
  title: string;
  summary?: string;
  defaultOpen?: boolean;
  theme: ThemeMode;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const isDark = theme === "dark";
  return (
    <div
      className={`rounded-[12px] border overflow-hidden ${
        isDark
          ? "bg-[#14151B] border-white/[0.08]"
          : "bg-[#F7F7FA] border-slate-900/[0.06]"
      }`}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`os-focus w-full min-h-[42px] px-3.5 py-2.5 flex items-center justify-between gap-3 text-left cursor-pointer transition-colors duration-150 ${
          isDark ? "hover:bg-white/[0.04]" : "hover:bg-slate-900/[0.03]"
        }`}
      >
        <div className="min-w-0">
          <span className="block text-[12.5px] font-semibold">{title}</span>
          {summary && (
            <span
              className={`block text-[11px] truncate ${
                isDark ? "text-slate-400" : "text-[#636366]"
              }`}
            >
              {summary}
            </span>
          )}
        </div>
        <ChevronDown
          size={15}
          aria-hidden="true"
          className={`flex-shrink-0 opacity-65 transition-transform duration-150 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      {open && (
        <div
          className={`p-3.5 border-t ${
            isDark
              ? "border-white/[0.07] bg-[#181920]"
              : "border-slate-900/[0.06] bg-white"
          }`}
        >
          {children}
        </div>
      )}
    </div>
  );
}

export function FieldLabel({
  label,
  hint,
  htmlFor,
  theme,
}: {
  label: string;
  hint?: string;
  htmlFor?: string;
  theme: ThemeMode;
}) {
  const isDark = theme === "dark";
  return (
    <div className="flex items-baseline justify-between gap-2 mb-1">
      <label
        htmlFor={htmlFor}
        className={`block text-[12px] font-semibold ${
          isDark ? "text-slate-200" : "text-[#1D1D1F]"
        }`}
      >
        {label}
      </label>
      {hint && (
        <span
          className={`text-[11px] tabular-nums ${
            isDark ? "text-slate-400" : "text-[#8E8E93]"
          }`}
        >
          {hint}
        </span>
      )}
    </div>
  );
}

export function inputClass(theme: ThemeMode): string {
  const isDark = theme === "dark";
  return `os-focus w-full px-3 py-2 rounded-[9px] text-[16px] lg:text-[13px] border outline-none transition-[border-color,background-color] duration-150 ${
    isDark
      ? "bg-[#131419] border-white/10 text-white placeholder:text-slate-500 focus:border-[#0A84FF]"
      : "bg-[#FBFBFD] border-slate-900/12 text-[#1D1D1F] placeholder:text-slate-400 focus:border-[#007AFF] focus:bg-white"
  }`;
}

export function adminBtnClass(
  variant: "primary" | "secondary" | "danger" | "ghost",
  theme: ThemeMode,
  compact = false
): string {
  const isDark = theme === "dark";
  const pad = compact
    ? "px-2.5 min-h-[32px] py-1.5 text-[12px]"
    : "px-3.5 min-h-[36px] py-2 text-[12.5px]";
  const base = `os-focus inline-flex items-center justify-center gap-1.5 rounded-[9px] font-medium tracking-[-0.01em] transition-[background-color,border-color,color,box-shadow,transform] duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.97] ${pad}`;

  if (variant === "primary") {
    return `${base} bg-[#007AFF] hover:bg-[#006BE0] text-white shadow-[0_1px_2px_rgba(0,122,255,0.28),0_2px_6px_rgba(0,122,255,0.18)]`;
  }
  if (variant === "danger") {
    return `${base} ${
      isDark
        ? "bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/25"
        : "bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200"
    }`;
  }
  if (variant === "ghost") {
    return `${base} ${
      isDark
        ? "text-slate-300 hover:bg-white/10 hover:text-white"
        : "text-[#3A3A3C] hover:bg-slate-900/[0.06] hover:text-black"
    }`;
  }
  return `${base} ${
    isDark
      ? "bg-[#2A2C35] hover:bg-[#343744] text-slate-100 border border-white/10"
      : "bg-[#EAEAEF] hover:bg-[#DFDFE6] text-[#1D1D1F] border border-slate-900/[0.06]"
  }`;
}

export function BrandIconPicker({
  value,
  onChange,
  theme,
  allowNone = false,
  label = "Brand Icon",
  noneLabel = "Tanpa icon",
}: {
  value?: BrandIconKey;
  onChange: (next?: BrandIconKey) => void;
  theme: ThemeMode;
  allowNone?: boolean;
  label?: string;
  noneLabel?: string;
}) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const isDark = theme === "dark";
  const currentMeta = value ? SVGLS_ICONS[value] : null;

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const filteredKeys = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return ALL_BRAND_ICON_KEYS;
    return ALL_BRAND_ICON_KEYS.filter(
      (key) =>
        key.toLowerCase().includes(q) ||
        SVGLS_ICONS[key].label.toLowerCase().includes(q)
    );
  }, [search]);

  return (
    <div ref={containerRef} className="relative">
      <FieldLabel label={label} theme={theme} />
      <button
        type="button"
        aria-expanded={open}
        onClick={() => {
          setOpen((o) => !o);
          if (open) setSearch("");
        }}
        className={`os-focus w-full min-h-[38px] lg:min-h-[36px] px-2.5 py-1.5 rounded-[9px] border flex items-center justify-between gap-2 text-[12.5px] cursor-pointer transition-[border-color,background-color,transform] duration-150 active:scale-[0.99] ${
          isDark
            ? "bg-[#131419] border-white/10 text-white hover:border-white/20"
            : "bg-[#FBFBFD] border-slate-900/12 text-[#1D1D1F] hover:border-slate-900/25"
        }`}
      >
        <span className="flex items-center gap-2 min-w-0">
          {value && currentMeta ? (
            <>
              <BrandLogo
                icon={value}
                name={currentMeta.label}
                size={20}
                theme={theme}
                accent={currentMeta.accent}
              />
              <span className="truncate font-medium">{currentMeta.label}</span>
            </>
          ) : (
            <span className="opacity-70 truncate">{noneLabel}</span>
          )}
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] opacity-65 flex-shrink-0">
          <span>{open ? "Tutup" : "Pilih"}</span>
          <ChevronDown
            size={13}
            aria-hidden="true"
            className={`transition-transform duration-150 ${
              open ? "rotate-180" : ""
            }`}
          />
        </span>
      </button>

      {open && (
        <div
          className={`mt-1.5 p-2 rounded-[11px] border space-y-2 ${
            isDark
              ? "bg-[#14151B] border-white/12 shadow-[0_8px_24px_-6px_rgba(2,6,23,0.65)]"
              : "bg-[#F8F8FA] border-slate-900/10 shadow-[0_8px_24px_-8px_rgba(15,23,42,0.12)]"
          }`}
        >
          <div className="relative">
            <Search
              size={13}
              aria-hidden="true"
              className={`absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none ${
                isDark ? "text-slate-400" : "text-slate-500"
              }`}
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari logo brand..."
              className={`os-focus w-full pl-8 pr-7 py-1.5 rounded-[7px] text-[16px] lg:text-[12px] border outline-none transition-colors duration-150 ${
                isDark
                  ? "bg-[#1B1D26] border-white/10 text-white placeholder:text-slate-500 focus:border-[#0A84FF]"
                  : "bg-white border-slate-900/10 text-[#1D1D1F] placeholder:text-slate-400 focus:border-[#007AFF]"
              }`}
            />
            {search && (
              <button
                type="button"
                aria-label="Hapus pencarian logo"
                onClick={() => setSearch("")}
                className="os-focus absolute right-1 top-1/2 -translate-y-1/2 w-6 h-6 rounded-md flex items-center justify-center opacity-70 hover:opacity-100 cursor-pointer"
              >
                <X size={12} aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-1.5 max-h-52 overflow-y-auto os-scroll">
            {allowNone && !search.trim() && (
              <button
                type="button"
                onClick={() => {
                  onChange(undefined);
                  setOpen(false);
                  setSearch("");
                }}
                className={`os-focus min-h-[34px] px-2 py-1.5 rounded-[7px] text-[11.5px] font-medium text-left cursor-pointer border transition-[background-color,border-color,transform] duration-150 active:scale-[0.97] truncate ${
                  !value
                    ? "bg-[#007AFF] text-white border-[#007AFF]"
                    : isDark
                      ? "bg-[#1D1F27] border-white/8 text-slate-300 hover:border-white/20"
                      : "bg-white border-slate-900/8 text-slate-700 hover:border-slate-900/20"
                }`}
              >
                {noneLabel}
              </button>
            )}
            {filteredKeys.map((key) => {
              const meta = SVGLS_ICONS[key];
              const active = value === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    onChange(key);
                    setOpen(false);
                    setSearch("");
                  }}
                  className={`os-focus min-h-[34px] px-2 py-1.5 rounded-[7px] flex items-center gap-1.5 text-[11.5px] font-medium cursor-pointer border transition-[background-color,border-color,transform] duration-150 active:scale-[0.97] min-w-0 ${
                    active
                      ? "bg-[#007AFF] text-white border-[#007AFF]"
                      : isDark
                        ? "bg-[#1D1F27] border-white/8 text-slate-200 hover:border-white/25"
                        : "bg-white border-slate-900/8 text-[#1D1D1F] hover:border-slate-900/20"
                  }`}
                >
                  <BrandLogo
                    icon={key}
                    name={meta.label}
                    size={18}
                    theme={active ? "dark" : theme}
                    accent={meta.accent}
                    framed={false}
                  />
                  <span className="truncate">{meta.label}</span>
                </button>
              );
            })}
            {filteredKeys.length === 0 && (
              <p className="col-span-full py-3 text-center text-[11.5px] opacity-65">
                Logo tidak ditemukan.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function ImageUploaderField({
  label,
  value,
  onChange,
  folder,
  theme,
  aspect = "video",
  supabaseReady,
  onNotify,
}: {
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  folder: "projects" | "portrait";
  theme: ThemeMode;
  aspect?: "video" | "portrait";
  supabaseReady: boolean;
  onNotify: (type: "success" | "error", msg: string) => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const isDark = theme === "dark";

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", folder);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const json = (await res.json()) as { url?: string; error?: string };

      if (!res.ok || !json.url) {
        onNotify("error", json.error || "Upload gambar gagal.");
        return;
      }

      onChange(json.url);
      onNotify("success", "Gambar berhasil diupload ke Supabase Storage.");
    } catch {
      onNotify("error", "Terjadi kesalahan jaringan saat upload gambar.");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <FieldLabel
        label={label}
        hint="Max 5 MB · PNG/JPG/WEBP"
        theme={theme}
      />

      <div className="flex flex-col sm:flex-row gap-3 items-start">
        {/* Live Preview (supports drag & drop) */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            if (!uploading) setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            if (!uploading) {
              const dropped = e.dataTransfer.files?.[0];
              if (dropped) void handleFile(dropped);
            }
          }}
          className={`relative rounded-[10px] overflow-hidden border flex items-center justify-center flex-shrink-0 transition-[border-color,box-shadow] duration-150 ${
            aspect === "portrait"
              ? "w-28 h-36"
              : "w-full sm:w-56 aspect-[16/9]"
          } ${
            dragOver
              ? "ring-2 ring-[#007AFF] border-[#007AFF]"
              : isDark
                ? "bg-[#1A1D26] border-white/10"
                : "bg-[#DDE1E9] border-slate-900/10"
          }`}
        >
          {value ? (
            aspect === "portrait" ? (
              <img
                src={value}
                alt={label}
                className="w-full h-full object-cover object-[50%_22%]"
              />
            ) : (
              <img
                src={value}
                alt={label}
                className="block max-w-full max-h-40 w-auto h-auto object-contain"
              />
            )
          ) : (
            <div className="flex flex-col items-center gap-1 opacity-55 text-[11px]">
              <ImagePlus size={20} aria-hidden="true" />
              <span>Drop / Preview</span>
            </div>
          )}
          {uploading && (
            <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center text-white">
              <Loader2 size={20} aria-hidden="true" className="animate-spin" />
            </div>
          )}
        </div>

        {/* Upload Button + Direct URL Input */}
        <div className="flex-1 min-w-0 w-full space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileRef}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif,image/avif"
              className="hidden"
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => fileRef.current?.click()}
              className={adminBtnClass("secondary", theme, true)}
            >
              {uploading ? (
                <>
                  <Loader2 size={13} aria-hidden="true" className="animate-spin" />
                  <span>Mengupload...</span>
                </>
              ) : (
                <>
                  <Upload size={13} aria-hidden="true" />
                  <span>Upload ke Supabase</span>
                </>
              )}
            </button>
            {!supabaseReady && (
              <span
                className={`text-[11px] ${
                  isDark ? "text-amber-300" : "text-amber-700"
                }`}
              >
                Butuh koneksi Supabase untuk upload file
              </span>
            )}
          </div>

          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/img/project.png atau https://..."
            className={inputClass(theme)}
          />
          <p
            className={`text-[11px] ${
              isDark ? "text-slate-400" : "text-[#636366]"
            }`}
          >
            Bisa upload langsung dari komputer atau tempel URL gambar / path lokal
            seperti <code className="font-mono">/img/heal.png</code>.
          </p>
        </div>
      </div>
    </div>
  );
}

export function ProjectGalleryManager({
  coverImage,
  gallery,
  onChange,
  theme,
  supabaseReady,
  onNotify,
}: {
  coverImage: string;
  gallery?: string[];
  onChange: (nextCover: string, nextGallery: string[]) => void;
  theme: ThemeMode;
  supabaseReady: boolean;
  onNotify: (type: "success" | "error", msg: string) => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [urlDraft, setUrlDraft] = useState("");
  const [uploadProgress, setUploadProgress] = useState<{
    done: number;
    total: number;
  } | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const isDark = theme === "dark";

  const images = useMemo(
    () => getProjectImages({ image: coverImage, gallery }),
    [coverImage, gallery]
  );

  const commitImages = (nextList: string[]) => {
    const clean = Array.from(
      new Set(nextList.map((u) => u.trim()).filter(Boolean))
    );
    onChange(clean[0] ?? "", clean.slice(1));
  };

  const handleFiles = async (fileList: FileList | File[] | null) => {
    const files = fileList ? Array.from(fileList) : [];
    if (files.length === 0) return;

    setUploadProgress({ done: 0, total: files.length });
    const uploadedUrls: string[] = [];
    let failedCount = 0;
    let lastError = "";

    try {
      for (let i = 0; i < files.length; i += 1) {
        const file = files[i];
        try {
          const fd = new FormData();
          fd.append("file", file);
          fd.append("folder", "projects");

          const res = await fetch("/api/admin/upload", {
            method: "POST",
            body: fd,
          });
          const json = (await res.json()) as { url?: string; error?: string };

          if (!res.ok || !json.url) {
            failedCount += 1;
            lastError = json.error || "Upload gambar gagal.";
          } else {
            uploadedUrls.push(json.url);
          }
        } catch {
          failedCount += 1;
          lastError = "Kesalahan jaringan saat upload gambar.";
        }
        setUploadProgress({ done: i + 1, total: files.length });
      }

      if (uploadedUrls.length > 0) {
        commitImages([...images, ...uploadedUrls]);
        onNotify(
          failedCount > 0 ? "error" : "success",
          failedCount > 0
            ? `${uploadedUrls.length} foto berhasil diupload, ${failedCount} gagal (${lastError}).`
            : uploadedUrls.length === 1
              ? "1 foto berhasil ditambahkan ke galeri project."
              : `${uploadedUrls.length} foto berhasil ditambahkan ke galeri project.`
        );
      } else if (failedCount > 0) {
        onNotify("error", lastError || "Upload gambar gagal.");
      }
    } finally {
      setUploadProgress(null);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const handleAddUrl = () => {
    const clean = urlDraft.trim();
    if (!clean) return;
    if (images.includes(clean)) {
      onNotify("error", "URL gambar ini sudah ada di galeri project.");
      return;
    }
    commitImages([...images, clean]);
    setUrlDraft("");
  };

  const movePhoto = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= images.length) return;
    const next = [...images];
    const [moved] = next.splice(idx, 1);
    next.splice(target, 0, moved);
    commitImages(next);
  };

  const makeCover = (idx: number) => {
    if (idx <= 0 || idx >= images.length) return;
    const next = [...images];
    const [picked] = next.splice(idx, 1);
    next.unshift(picked);
    commitImages(next);
    onNotify("success", "Foto dipindahkan menjadi Cover Utama & thumbnail Desktop.");
  };

  const removePhoto = (idx: number) => {
    const next = images.filter((_, i) => i !== idx);
    commitImages(next);
  };

  const uploading = uploadProgress !== null;

  return (
    <div className="space-y-3">
      <FieldLabel
        label={`Foto & Galeri Project (${images.length} foto)`}
        hint="Foto #1 jadi Cover Desktop & Mobile · Bisa upload banyak sekaligus"
        theme={theme}
      />

      {/* Upload Dropzone + Multi-file Picker + Add URL */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (!uploading) setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          if (!uploading && e.dataTransfer.files?.length) {
            void handleFiles(e.dataTransfer.files);
          }
        }}
        className={`rounded-[11px] border border-dashed p-3.5 space-y-2.5 transition-[border-color,background-color] duration-150 ${
          dragOver
            ? "border-[#007AFF] bg-[#007AFF]/10"
            : isDark
              ? "bg-[#14151B] border-white/14"
              : "bg-[#F8F8FA] border-slate-900/14"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileRef}
              type="file"
              multiple
              accept="image/png,image/jpeg,image/webp,image/gif,image/avif"
              className="hidden"
              onChange={(e) => void handleFiles(e.target.files)}
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => fileRef.current?.click()}
              className={adminBtnClass("primary", theme, true)}
            >
              {uploading ? (
                <>
                  <Loader2 size={13} aria-hidden="true" className="animate-spin" />
                  <span className="tabular-nums">
                    Mengupload {uploadProgress.done}/{uploadProgress.total}...
                  </span>
                </>
              ) : (
                <>
                  <Upload size={13} aria-hidden="true" />
                  <span>Upload Foto (Bisa Banyak)</span>
                </>
              )}
            </button>
            <span
              className={`text-[11.5px] ${
                isDark ? "text-slate-400" : "text-[#636366]"
              }`}
            >
              atau seret beberapa file gambar ke kotak ini (maks. 5 MB/foto)
            </span>
          </div>
          {!supabaseReady && (
            <span
              className={`text-[11px] ${
                isDark ? "text-amber-300" : "text-amber-700"
              }`}
            >
              Butuh koneksi Supabase untuk upload file
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={urlDraft}
            onChange={(e) => setUrlDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAddUrl();
              }
            }}
            placeholder="Atau tempel URL / path lokal gambar (contoh: /img/mockup-2.png) lalu klik Tambah..."
            className={inputClass(theme)}
          />
          <button
            type="button"
            onClick={handleAddUrl}
            disabled={!urlDraft.trim()}
            className={`${adminBtnClass("secondary", theme)} flex-shrink-0`}
          >
            <Plus size={14} aria-hidden="true" />
            <span>Tambah URL</span>
          </button>
        </div>
      </div>

      {/* Natural-Proportion Multi-Photo Cards */}
      {images.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {images.map((imgUrl, idx) => {
            const isCover = idx === 0;
            return (
              <div
                key={`${imgUrl}-${idx}`}
                className={`rounded-[11px] border overflow-hidden flex flex-col justify-between ${
                  isCover
                    ? isDark
                      ? "bg-[#171B26] border-[#007AFF]/45"
                      : "bg-[#F4F8FF] border-[#007AFF]/35"
                    : isDark
                      ? "bg-[#14151B] border-white/[0.08]"
                      : "bg-white border-slate-900/[0.08]"
                }`}
              >
                <div className="p-2 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10.5px] font-semibold tabular-nums ${
                        isCover
                          ? "bg-[#007AFF] text-white"
                          : isDark
                            ? "bg-white/10 text-slate-300"
                            : "bg-slate-900/[0.07] text-[#48484A]"
                      }`}
                    >
                      {isCover && <Star size={10} aria-hidden="true" />}
                      <span>{isCover ? "Cover Utama" : `Foto #${idx + 1}`}</span>
                    </span>
                    <span
                      title={imgUrl}
                      className={`text-[10.5px] font-mono truncate max-w-[130px] ${
                        isDark ? "text-slate-400" : "text-[#636366]"
                      }`}
                    >
                      {extractReadableFilename(imgUrl)}
                    </span>
                  </div>

                  {/* Natural-aspect preview (zero crop) */}
                  <div
                    className={`rounded-[8px] overflow-hidden border flex items-center justify-center p-1.5 min-h-[104px] ${
                      isDark
                        ? "bg-[#0F1015] border-white/[0.06]"
                        : "bg-[#F2F3F7] border-slate-900/[0.06]"
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`Foto ${idx + 1}`}
                      className="block max-w-full max-h-36 w-auto h-auto rounded-[5px] object-contain"
                    />
                  </div>
                </div>

                {/* Card Controls */}
                <div
                  className={`px-2 py-1.5 border-t flex items-center justify-between gap-1 ${
                    isDark ? "border-white/[0.07]" : "border-slate-900/[0.06]"
                  }`}
                >
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => movePhoto(idx, -1)}
                      aria-label={`Geser foto ${idx + 1} ke kiri`}
                      title="Geser ke kiri"
                      className={`os-focus w-8 h-8 rounded-[7px] flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-[background-color,transform] duration-150 active:scale-[0.93] ${
                        isDark ? "hover:bg-white/10" : "hover:bg-slate-900/[0.07]"
                      }`}
                    >
                      <ArrowLeft size={13} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === images.length - 1}
                      onClick={() => movePhoto(idx, 1)}
                      aria-label={`Geser foto ${idx + 1} ke kanan`}
                      title="Geser ke kanan"
                      className={`os-focus w-8 h-8 rounded-[7px] flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-[background-color,transform] duration-150 active:scale-[0.93] ${
                        isDark ? "hover:bg-white/10" : "hover:bg-slate-900/[0.07]"
                      }`}
                    >
                      <ArrowRight size={13} aria-hidden="true" />
                    </button>
                  </div>

                  <div className="flex items-center gap-1">
                    {!isCover && (
                      <button
                        type="button"
                        onClick={() => makeCover(idx)}
                        className={adminBtnClass("ghost", theme, true)}
                        title="Jadikan foto ini sebagai Cover Utama"
                      >
                        <Star size={11} aria-hidden="true" />
                        <span>Jadikan Cover</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => removePhoto(idx)}
                      aria-label={`Hapus foto ${idx + 1}`}
                      title="Hapus foto"
                      className="os-focus w-8 h-8 rounded-[7px] flex items-center justify-center text-rose-500 hover:bg-rose-500/15 cursor-pointer transition-[background-color,transform] duration-150 active:scale-[0.93]"
                    >
                      <Trash2 size={13} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div
          className={`rounded-[11px] border py-8 px-4 text-center text-[12px] ${
            isDark
              ? "bg-[#14151B] border-white/[0.07] text-slate-400"
              : "bg-[#F8F8FA] border-slate-900/[0.06] text-[#636366]"
          }`}
        >
          Belum ada foto project. Upload satu atau beberapa gambar di atas.
        </div>
      )}
    </div>
  );
}

function extractReadableFilename(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return "";
  try {
    const parsed = /^https?:\/\//i.test(trimmed)
      ? new URL(trimmed)
      : new URL(trimmed, "https://local.invalid");
    const segments = parsed.pathname.split("/").filter(Boolean);
    const last = segments[segments.length - 1];
    return last ? decodeURIComponent(last) : trimmed;
  } catch {
    return trimmed;
  }
}

export function PdfUploaderField({
  label,
  value,
  onChange,
  theme,
  supabaseReady,
  onNotify,
}: {
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  theme: ThemeMode;
  supabaseReady: boolean;
  onNotify: (type: "success" | "error", msg: string) => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const isDark = theme === "dark";
  const hasFile = Boolean(value.trim());
  const displayName = hasFile ? extractReadableFilename(value) : "";

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "resume");

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const json = (await res.json()) as { url?: string; error?: string };

      if (!res.ok || !json.url) {
        onNotify("error", json.error || "Upload dokumen PDF gagal.");
        return;
      }

      onChange(json.url);
      onNotify(
        "success",
        "PDF CV berhasil diupload! Klik Simpan Perubahan untuk publish ke Resume.pdf."
      );
    } catch {
      onNotify("error", "Terjadi kesalahan jaringan saat upload dokumen PDF.");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <FieldLabel label={label} hint="Max 10 MB · PDF" theme={theme} />

      <div className="flex flex-col sm:flex-row gap-3 items-start">
        {/* PDF Status Tile (supports drag & drop) */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            if (!uploading) setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            if (!uploading) {
              const dropped = e.dataTransfer.files?.[0];
              if (dropped) void handleFile(dropped);
            }
          }}
          className={`relative w-full sm:w-44 h-28 rounded-[10px] border p-3 flex flex-col justify-between flex-shrink-0 transition-[border-color,box-shadow] duration-150 ${
            dragOver
              ? "ring-2 ring-[#007AFF] border-[#007AFF]"
              : hasFile
                ? isDark
                  ? "bg-[#1A1D26] border-rose-500/30"
                  : "bg-rose-50/70 border-rose-500/20"
                : isDark
                  ? "bg-[#161820] border-white/10"
                  : "bg-[#F2F2F7] border-slate-900/10"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold tracking-[0.04em] ${
                hasFile
                  ? "bg-rose-500 text-white"
                  : isDark
                    ? "bg-white/10 text-slate-400"
                    : "bg-black/8 text-slate-500"
              }`}
            >
              <FileText size={11} aria-hidden="true" />
              <span>PDF</span>
            </span>
            <span
              className={`text-[10.5px] font-semibold ${
                hasFile
                  ? isDark
                    ? "text-emerald-300"
                    : "text-emerald-700"
                  : isDark
                    ? "text-slate-400"
                    : "text-slate-500"
              }`}
            >
              {hasFile ? "Terpasang" : "Kosong"}
            </span>
          </div>

          <p
            title={displayName || "Belum ada file PDF"}
            className={`text-[11.5px] font-mono leading-snug line-clamp-2 break-all ${
              hasFile
                ? isDark
                  ? "text-slate-100"
                  : "text-[#1D1D1F]"
                : isDark
                  ? "text-slate-400"
                  : "text-slate-500"
            }`}
          >
            {displayName || "Belum ada dokumen CV"}
          </p>

          {uploading && (
            <div className="absolute inset-0 rounded-[10px] bg-slate-950/60 backdrop-blur-xs flex items-center justify-center text-white">
              <Loader2 size={20} aria-hidden="true" className="animate-spin" />
            </div>
          )}
        </div>

        {/* Upload Actions + Direct URL Input */}
        <div className="flex-1 min-w-0 w-full space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileRef}
              type="file"
              accept="application/pdf,.pdf"
              className="hidden"
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => fileRef.current?.click()}
              className={adminBtnClass("secondary", theme, true)}
            >
              {uploading ? (
                <>
                  <Loader2 size={13} className="animate-spin" aria-hidden="true" />
                  <span>Mengupload...</span>
                </>
              ) : (
                <>
                  <Upload size={13} aria-hidden="true" />
                  <span>{hasFile ? "Ganti PDF" : "Upload PDF ke Supabase"}</span>
                </>
              )}
            </button>

            {hasFile && (
              <>
                <a
                  href={value.trim()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={adminBtnClass("ghost", theme, true)}
                >
                  <span>Preview PDF</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => onChange("")}
                  className={adminBtnClass("danger", theme, true)}
                >
                  <Trash2 size={12} aria-hidden="true" />
                  <span>Hapus</span>
                </button>
              </>
            )}

            {!supabaseReady && (
              <span
                className={`text-[11px] ${
                  isDark ? "text-amber-300" : "text-amber-700"
                }`}
              >
                Butuh koneksi Supabase untuk upload file
              </span>
            )}
          </div>

          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/resume.pdf, URL Supabase Storage, atau link Google Drive"
            className={inputClass(theme)}
          />
          <p
            className={`text-[11px] ${
              isDark ? "text-slate-400" : "text-[#636366]"
            }`}
          >
            Upload file CV PDF langsung dari komputer (maks. 10 MB), atau tempel
            URL PDF / link share Google Drive / path lokal seperti{" "}
            <code className="font-mono">/resume.pdf</code>.
          </p>
        </div>
      </div>
    </div>
  );
}

export function ChipListEditor({
  label,
  hint,
  items,
  onChange,
  placeholder,
  theme,
}: {
  label: string;
  hint?: string;
  items: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
  theme: ThemeMode;
}) {
  const [draft, setDraft] = useState("");
  const isDark = theme === "dark";

  const addChip = () => {
    const clean = draft.trim();
    if (!clean) return;
    if (!items.includes(clean)) {
      onChange([...items, clean]);
    }
    setDraft("");
  };

  return (
    <div className="space-y-2">
      <FieldLabel label={label} hint={hint} theme={theme} />
      <div className="flex flex-wrap gap-1.5">
        {items.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className={`inline-flex items-center gap-1 pl-2.5 pr-1 py-0.5 min-h-[30px] rounded-full text-[12px] font-medium border ${
              isDark
                ? "bg-[#24262F] border-white/10 text-slate-200"
                : "bg-[#F2F2F7] border-slate-900/[0.06] text-[#1D1D1F]"
            }`}
          >
            <span>{item}</span>
            <button
              type="button"
              aria-label={`Hapus ${item}`}
              onClick={() => onChange(items.filter((_, i) => i !== idx))}
              className={`os-focus relative w-6 h-6 rounded-full flex items-center justify-center cursor-pointer transition-[background-color,transform] duration-150 active:scale-[0.9] before:content-[''] before:absolute before:-inset-1.5 ${
                isDark ? "hover:bg-white/15" : "hover:bg-slate-900/12"
              }`}
            >
              <X size={11} aria-hidden="true" />
            </button>
          </span>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addChip();
            }
          }}
          placeholder={placeholder ?? "Ketik lalu tekan Enter..."}
          className={inputClass(theme)}
        />
        <button
          type="button"
          onClick={addChip}
          className={`${adminBtnClass("secondary", theme)} flex-shrink-0`}
        >
          <Plus size={14} aria-hidden="true" />
          <span>Tambah</span>
        </button>
      </div>
    </div>
  );
}
