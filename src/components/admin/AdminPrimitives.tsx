"use client";

import React, { useRef, useState } from "react";
import {
  ExternalLink,
  FileText,
  ImagePlus,
  Loader2,
  Plus,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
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
  title: string;
  description?: string;
  action?: React.ReactNode;
  theme: ThemeMode;
  children: React.ReactNode;
}) {
  const isDark = theme === "dark";
  return (
    <section
      className={`rounded-[14px] border p-4 md:p-5 space-y-4 ${
        isDark
          ? "bg-[#1B1C22] border-white/[0.08]"
          : "bg-white border-black/[0.07] shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
      }`}
    >
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div className="space-y-0.5 min-w-0">
          <h2 className="text-[14.5px] font-semibold tracking-[-0.015em]">
            {title}
          </h2>
          {description && (
            <p
              className={`text-[12px] leading-relaxed ${
                isDark ? "text-slate-400" : "text-[#636366]"
              }`}
            >
              {description}
            </p>
          )}
        </div>
        {action && <div className="flex-shrink-0">{action}</div>}
      </div>
      {children}
    </section>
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
          className={`text-[11px] ${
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
  return `os-focus w-full px-3 py-2 rounded-[9px] text-[13px] border outline-none transition-colors ${
    isDark
      ? "bg-[#131419] border-white/10 text-white placeholder:text-slate-500 focus:border-[#0A84FF]"
      : "bg-[#FBFBFD] border-black/12 text-[#1D1D1F] placeholder:text-slate-400 focus:border-[#007AFF] focus:bg-white"
  }`;
}

export function adminBtnClass(
  variant: "primary" | "secondary" | "danger" | "ghost",
  theme: ThemeMode,
  compact = false
): string {
  const isDark = theme === "dark";
  const pad = compact ? "px-2.5 py-1.5 text-[12px]" : "px-3.5 py-2 text-[12.5px]";
  const base = `os-focus inline-flex items-center justify-center gap-1.5 rounded-[9px] font-medium tracking-[-0.01em] transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98] ${pad}`;

  if (variant === "primary") {
    return `${base} bg-[#007AFF] hover:bg-[#006BE0] text-white shadow-[0_1px_2px_rgba(0,122,255,0.3)]`;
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
        : "text-[#3A3A3C] hover:bg-black/[0.06] hover:text-black"
    }`;
  }
  return `${base} ${
    isDark
      ? "bg-[#2A2C35] hover:bg-[#343744] text-slate-100 border border-white/10"
      : "bg-[#EAEAEF] hover:bg-[#DFDFE6] text-[#1D1D1F] border border-black/[0.05]"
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
  const isDark = theme === "dark";
  const currentMeta = value ? SVGLS_ICONS[value] : null;

  return (
    <div className="relative">
      <FieldLabel label={label} theme={theme} />
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`os-focus w-full px-2.5 py-1.5 rounded-[9px] border flex items-center justify-between gap-2 text-[12.5px] cursor-pointer transition-colors ${
          isDark
            ? "bg-[#131419] border-white/10 text-white hover:border-white/20"
            : "bg-[#FBFBFD] border-black/12 text-[#1D1D1F] hover:border-black/25"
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
        <span className="text-[11px] opacity-60">{open ? "Tutup" : "Pilih"}</span>
      </button>

      {open && (
        <div
          className={`mt-1.5 p-2 rounded-[11px] border grid grid-cols-3 sm:grid-cols-4 gap-1.5 max-h-56 overflow-y-auto os-scroll ${
            isDark
              ? "bg-[#14151B] border-white/12"
              : "bg-[#F8F8FA] border-black/10"
          }`}
        >
          {allowNone && (
            <button
              type="button"
              onClick={() => {
                onChange(undefined);
                setOpen(false);
              }}
              className={`px-2 py-1.5 rounded-[8px] text-[11.5px] font-medium text-left cursor-pointer border transition-colors truncate ${
                !value
                  ? "bg-[#007AFF] text-white border-[#007AFF]"
                  : isDark
                    ? "bg-[#1D1F27] border-white/8 text-slate-300 hover:border-white/20"
                    : "bg-white border-black/8 text-slate-700 hover:border-black/20"
              }`}
            >
              {noneLabel}
            </button>
          )}
          {ALL_BRAND_ICON_KEYS.map((key) => {
            const meta = SVGLS_ICONS[key];
            const active = value === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  onChange(key);
                  setOpen(false);
                }}
                className={`px-2 py-1.5 rounded-[8px] flex items-center gap-1.5 text-[11.5px] font-medium cursor-pointer border transition-colors min-w-0 ${
                  active
                    ? "bg-[#007AFF] text-white border-[#007AFF]"
                    : isDark
                      ? "bg-[#1D1F27] border-white/8 text-slate-200 hover:border-white/25"
                      : "bg-white border-black/8 text-[#1D1D1F] hover:border-black/20"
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
        {/* Live Preview */}
        <div
          className={`relative rounded-[11px] overflow-hidden border flex items-center justify-center flex-shrink-0 ${
            aspect === "portrait"
              ? "w-28 h-36"
              : "w-full sm:w-52 aspect-[16/10]"
          } ${
            isDark
              ? "bg-[#1A1D26] border-white/10"
              : "bg-[#DDE1E9] border-black/10"
          }`}
        >
          {value ? (
            <img
              src={value}
              alt={label}
              className={`w-full h-full object-cover ${
                aspect === "portrait" ? "object-[50%_22%]" : "object-center"
              }`}
            />
          ) : (
            <div className="flex flex-col items-center gap-1 opacity-50 text-[11px]">
              <ImagePlus size={20} />
              <span>Preview</span>
            </div>
          )}
          {uploading && (
            <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center text-white">
              <Loader2 size={20} className="animate-spin" />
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
                  <Loader2 size={13} className="animate-spin" />
                  <span>Mengupload...</span>
                </>
              ) : (
                <>
                  <Upload size={13} />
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
        {/* PDF Status Tile */}
        <div
          className={`relative w-full sm:w-44 h-28 rounded-[11px] border p-3 flex flex-col justify-between flex-shrink-0 ${
            hasFile
              ? isDark
                ? "bg-[#1A1D26] border-rose-500/30"
                : "bg-rose-50/70 border-rose-500/20"
              : isDark
                ? "bg-[#161820] border-white/10"
                : "bg-[#F2F2F7] border-black/10"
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
            <div className="absolute inset-0 rounded-[11px] bg-black/60 backdrop-blur-xs flex items-center justify-center text-white">
              <Loader2 size={20} className="animate-spin" />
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
            className={`inline-flex items-center gap-1.5 pl-2.5 pr-1.5 py-1 rounded-full text-[12px] font-medium border ${
              isDark
                ? "bg-[#24262F] border-white/10 text-slate-200"
                : "bg-[#F2F2F7] border-black/[0.06] text-[#1D1D1F]"
            }`}
          >
            <span>{item}</span>
            <button
              type="button"
              aria-label={`Hapus ${item}`}
              onClick={() => onChange(items.filter((_, i) => i !== idx))}
              className="w-4 h-4 rounded-full flex items-center justify-center hover:bg-black/15 cursor-pointer"
            >
              <X size={11} />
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
          className={adminBtnClass("secondary", theme)}
        >
          <Plus size={14} />
          <span>Tambah</span>
        </button>
      </div>
    </div>
  );
}
