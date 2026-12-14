"use client";

import React from "react";
import { ExternalLink, Plus, RotateCcw, Trash2 } from "lucide-react";
import { ReferenceLogo } from "@/components/ui/BrandLogo";
import { TRASH_IDEAS } from "@/data/portfolio";
import { SVGLS_ICONS } from "@/lib/svgls";
import type { ThemeMode, TrashIdeaItem } from "@/types/os";
import {
  AdminSectionCard,
  BrandIconPicker,
  FieldLabel,
  ImageUploaderField,
  adminBtnClass,
  inputClass,
} from "./AdminPrimitives";

interface TrashEditorProps {
  trashIdeas: TrashIdeaItem[];
  onChange: (next: TrashIdeaItem[]) => void;
  theme: ThemeMode;
  supabaseReady: boolean;
  onNotify: (type: "success" | "error", msg: string) => void;
}

const SUGGESTED_CATEGORIES = [
  "UI & Web",
  "Motion",
  "Tools & Icons",
  "Typography",
  "Flutter & Dev",
];

function hostnameFromUrl(raw: string): string {
  try {
    return new URL(raw.trim()).hostname.replace(/^www\./i, "");
  } catch {
    return "";
  }
}

export default function TrashEditor({
  trashIdeas,
  onChange,
  theme,
  supabaseReady,
  onNotify,
}: TrashEditorProps) {
  const isDark = theme === "dark";

  const updateIdea = (idx: number, patch: Partial<TrashIdeaItem>) => {
    onChange(
      trashIdeas.map((item, i) => (i === idx ? { ...item, ...patch } : item))
    );
  };

  return (
    <AdminSectionCard
      title={`Bin of Ideas — Referensi (${trashIdeas.length})`}
      description="Daftar website inspirasi, referensi UI/UX, motion, font, dan resource pilihan yang tampil saat pengunjung membuka Bin of Ideas."
      action={
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => {
              onChange(structuredClone(TRASH_IDEAS));
              onNotify(
                "success",
                "Daftar referensi diisi ulang dengan koleksi kurasi default. Klik Simpan Perubahan untuk publish."
              );
            }}
            className={adminBtnClass("secondary", theme, true)}
          >
            <RotateCcw size={12} />
            <span>Isi Default</span>
          </button>
          <button
            type="button"
            onClick={() =>
              onChange([
                {
                  name: "New Reference",
                  type: "UI & Web",
                  url: "https://",
                  size: "",
                  deletedAt: "Inspiration",
                  note: "Catatan singkat kenapa referensi ini menarik atau berguna.",
                  brandName: "Reference",
                  accent: "#007aff",
                },
                ...trashIdeas,
              ])
            }
            className={adminBtnClass("primary", theme, true)}
          >
            <Plus size={13} />
            <span>Tambah Referensi</span>
          </button>
        </div>
      }
      theme={theme}
    >
      <div className="space-y-3">
        {trashIdeas.map((item, idx) => (
          <div
            key={idx}
            className={`p-3.5 rounded-[11px] border space-y-3 ${
              isDark
                ? "bg-[#14151B] border-white/[0.07]"
                : "bg-[#F8F8FA] border-black/[0.06]"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <ReferenceLogo
                  icon={item.icon}
                  url={item.url || item.size}
                  name={item.brandName || item.name || "Ref"}
                  size={28}
                  theme={theme}
                  accent={item.accent}
                  framed
                />
                <div className="min-w-0">
                  <span className="text-[13px] font-semibold truncate block">
                    {item.name || "Untitled Reference"}
                  </span>
                  {item.url && /^https?:\/\//i.test(item.url) && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-mono text-[#007AFF] hover:underline truncate max-w-full"
                    >
                      <span className="truncate">{hostnameFromUrl(item.url) || item.url}</span>
                      <ExternalLink size={10} />
                    </a>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  onChange(trashIdeas.filter((_, i) => i !== idx))
                }
                className={adminBtnClass("danger", theme, true)}
              >
                <Trash2 size={12} />
                <span>Hapus</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              <div className="sm:col-span-2">
                <FieldLabel label="Judul Referensi" theme={theme} />
                <input
                  type="text"
                  value={item.name}
                  onChange={(e) => updateIdea(idx, { name: e.target.value })}
                  placeholder="Mobbin"
                  className={inputClass(theme)}
                />
              </div>

              <div className="sm:col-span-2">
                <FieldLabel
                  label="Link / URL Referensi"
                  hint="https://..."
                  theme={theme}
                />
                <input
                  type="url"
                  value={item.url ?? ""}
                  onChange={(e) => {
                    const nextUrl = e.target.value;
                    const host = hostnameFromUrl(nextUrl);
                    updateIdea(idx, {
                      url: nextUrl,
                      ...(host ? { size: host } : {}),
                    });
                  }}
                  placeholder="https://mobbin.com"
                  className={`${inputClass(theme)} font-mono`}
                />
              </div>

              <div>
                <FieldLabel label="Kategori" theme={theme} />
                <input
                  type="text"
                  list="bin-ref-categories"
                  value={item.type}
                  onChange={(e) => updateIdea(idx, { type: e.target.value })}
                  placeholder="UI & Web"
                  className={inputClass(theme)}
                />
              </div>

              <div>
                <FieldLabel
                  label="Tag Singkat"
                  hint="Opsional"
                  theme={theme}
                />
                <input
                  type="text"
                  value={item.deletedAt}
                  onChange={(e) =>
                    updateIdea(idx, { deletedAt: e.target.value })
                  }
                  placeholder="Mobile Flows"
                  className={inputClass(theme)}
                />
              </div>

              <div className="sm:col-span-2">
                <BrandIconPicker
                  label="Ikon Kartu"
                  value={item.icon}
                  allowNone
                  noneLabel="Auto (SVGL / Brandfetch dari URL)"
                  theme={theme}
                  onChange={(icon) => {
                    if (!icon) {
                      updateIdea(idx, { icon: undefined });
                      return;
                    }
                    updateIdea(idx, {
                      icon,
                      brandName: SVGLS_ICONS[icon].label,
                      accent: SVGLS_ICONS[icon].accent,
                    });
                  }}
                />
              </div>

              <div className="sm:col-span-2 lg:col-span-4">
                <FieldLabel
                  label="Catatan / Kenapa Referensi Ini Disimpan"
                  theme={theme}
                />
                <textarea
                  rows={2}
                  value={item.note}
                  onChange={(e) => updateIdea(idx, { note: e.target.value })}
                  placeholder="Jelaskan singkat kenapa website/resource ini bagus..."
                  className={inputClass(theme)}
                />
              </div>

              <div className="sm:col-span-2 lg:col-span-4">
                <ImageUploaderField
                  label="Gambar Preview / Moodboard (Opsional)"
                  value={item.image ?? ""}
                  onChange={(url) =>
                    updateIdea(idx, { image: url.trim() || undefined })
                  }
                  folder="projects"
                  aspect="video"
                  theme={theme}
                  supabaseReady={supabaseReady}
                  onNotify={onNotify}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <datalist id="bin-ref-categories">
        {SUGGESTED_CATEGORIES.map((cat) => (
          <option key={cat} value={cat} />
        ))}
      </datalist>
    </AdminSectionCard>
  );
}
