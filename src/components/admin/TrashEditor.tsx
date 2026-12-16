"use client";

import React, { useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { ReferenceLogo } from "@/components/ui/BrandLogo";
import { BIN_CATEGORY_META } from "@/data/binOfIdeas";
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

const SUGGESTED_CATEGORIES = BIN_CATEGORY_META.map((c) => c.label);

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
  const [selectedCategory, setSelectedCategory] = useState<string>(
    SUGGESTED_CATEGORIES[0] || "All"
  );
  const [query, setQuery] = useState("");
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const categoriesWithCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of trashIdeas) {
      const cat = item.type.trim() || "Other";
      counts.set(cat, (counts.get(cat) ?? 0) + 1);
    }
    const ordered: { label: string; count: number }[] = [];
    for (const preset of SUGGESTED_CATEGORIES) {
      if (counts.has(preset)) {
        ordered.push({ label: preset, count: counts.get(preset) ?? 0 });
      }
    }
    for (const [label, count] of counts.entries()) {
      if (!ordered.some((o) => o.label === label)) {
        ordered.push({ label, count });
      }
    }
    return ordered;
  }, [trashIdeas]);

  const activeCategory =
    selectedCategory === "All" ||
    categoriesWithCounts.some((c) => c.label === selectedCategory)
      ? selectedCategory
      : categoriesWithCounts[0]?.label ?? "All";

  const indexedMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return trashIdeas
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => {
        if (!q && activeCategory !== "All" && (item.type.trim() || "Other") !== activeCategory) {
          return false;
        }
        if (!q) return true;
        return (
          item.name.toLowerCase().includes(q) ||
          item.type.toLowerCase().includes(q) ||
          (item.url ?? "").toLowerCase().includes(q) ||
          item.note.toLowerCase().includes(q)
        );
      });
  }, [trashIdeas, activeCategory, query]);

  const updateIdea = (idx: number, patch: Partial<TrashIdeaItem>) => {
    onChange(
      trashIdeas.map((item, i) => (i === idx ? { ...item, ...patch } : item))
    );
  };

  const handleAddReference = () => {
    const targetCategory =
      activeCategory === "All" ? SUGGESTED_CATEGORIES[0] || "All in One" : activeCategory;
    const presetMeta = BIN_CATEGORY_META.find((c) => c.label === targetCategory);
    onChange([
      {
        name: "New Reference",
        type: targetCategory,
        url: "https://",
        size: "",
        deletedAt: "",
        note: "",
        brandName: "Reference",
        accent: presetMeta?.accent ?? "#007aff",
      },
      ...trashIdeas,
    ]);
    setQuery("");
    setSelectedCategory(targetCategory);
    setExpandedIdx(0);
  };

  return (
    <AdminSectionCard
      title={`Bin of Ideas — Referensi (${trashIdeas.length})`}
      description="Direktori website inspirasi & tools perkategori yang tampil di jendela Bin of Ideas. Pilih kategori di bawah untuk mengedit lebih cepat."
      action={
        <div className="flex items-center gap-2 flex-wrap">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className={adminBtnClass("secondary", theme, true)}
            >
              <RotateCcw size={12} aria-hidden="true" />
              <span className="tabular-nums">Isi Default ({TRASH_IDEAS.length})</span>
            </button>
          ) : (
            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                type="button"
                onClick={() => {
                  onChange(structuredClone(TRASH_IDEAS));
                  setExpandedIdx(null);
                  setQuery("");
                  setConfirmReset(false);
                  onNotify(
                    "success",
                    `Daftar referensi diisi ulang (${TRASH_IDEAS.length} situs di ${BIN_CATEGORY_META.length} kategori). Klik Simpan Perubahan untuk publish.`
                  );
                }}
                className={adminBtnClass("danger", theme, true)}
              >
                <RotateCcw size={12} aria-hidden="true" />
                <span>Konfirmasi Timpa</span>
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className={adminBtnClass("ghost", theme, true)}
              >
                Batal
              </button>
            </div>
          )}
          <button
            type="button"
            onClick={handleAddReference}
            className={adminBtnClass("primary", theme, true)}
          >
            <Plus size={13} aria-hidden="true" />
            <span>Tambah Referensi</span>
          </button>
        </div>
      }
      theme={theme}
    >
      {/* Search + Category Filter Pills */}
      <div className="space-y-3">
        <div className="relative max-w-md">
          <Search
            size={14}
            className={`absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none ${
              isDark ? "text-slate-400" : "text-slate-500"
            }`}
          />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setExpandedIdx(null);
            }}
            placeholder="Cari dari semua kategori (nama, URL, catatan)…"
            className={`${inputClass(theme)} pl-9 pr-10`}
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Hapus pencarian"
              className={`os-focus absolute right-1 top-1/2 -translate-y-1/2 w-8 h-8 rounded-[7px] flex items-center justify-center opacity-70 hover:opacity-100 cursor-pointer transition-[background-color,opacity,transform] duration-150 active:scale-[0.92] ${
                isDark ? "hover:bg-white/10" : "hover:bg-slate-900/8"
              }`}
            >
              <X size={13} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {categoriesWithCounts.map((cat) => {
            const active = !query.trim() && activeCategory === cat.label;
            return (
              <button
                key={cat.label}
                type="button"
                onClick={() => {
                  setQuery("");
                  setSelectedCategory(cat.label);
                  setExpandedIdx(null);
                }}
                className={`os-focus inline-flex items-center gap-1.5 min-h-[32px] px-2.5 py-1 rounded-[8px] text-[11.5px] font-medium border transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97] cursor-pointer ${
                  active
                    ? "bg-[#007AFF] text-white border-[#007AFF]"
                    : isDark
                      ? "bg-[#14151B] border-white/[0.08] text-slate-300 hover:border-white/20"
                      : "bg-[#F8F8FA] border-slate-900/[0.07] text-[#3A3A3C] hover:border-slate-900/20"
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`tabular-nums px-1.5 py-0.5 rounded-full text-[10px] font-semibold ${
                    active
                      ? "bg-white/20 text-white"
                      : isDark
                        ? "bg-white/[0.08] text-slate-400"
                        : "bg-slate-900/[0.06] text-[#636366]"
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
              setExpandedIdx(null);
            }}
            className={`os-focus inline-flex items-center gap-1.5 min-h-[32px] px-2.5 py-1 rounded-[8px] text-[11.5px] font-medium border tabular-nums transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97] cursor-pointer ${
              !query.trim() && activeCategory === "All"
                ? "bg-[#007AFF] text-white border-[#007AFF]"
                : isDark
                  ? "bg-[#14151B] border-white/[0.08] text-slate-300 hover:border-white/20"
                  : "bg-[#F8F8FA] border-slate-900/[0.07] text-[#3A3A3C] hover:border-slate-900/20"
            }`}
          >
            <span>Semua ({trashIdeas.length})</span>
          </button>
        </div>
      </div>

      {/* Compact Expandable Reference List */}
      <div className="space-y-2">
        {indexedMatches.length === 0 ? (
          <p className="text-[12.5px] opacity-65 py-6 text-center">
            Tidak ada referensi yang cocok.
          </p>
        ) : (
          indexedMatches.map(({ item, idx }) => {
            const isExpanded = expandedIdx === idx;
            return (
              <div
                key={`${idx}-${item.name}`}
                className={`rounded-[11px] border transition-colors ${
                  isDark
                    ? "bg-[#14151B] border-white/[0.07]"
                    : "bg-[#F8F8FA] border-black/[0.06]"
                }`}
              >
                {/* Row Header */}
                <div className="px-3 py-2.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <ReferenceLogo
                      icon={item.icon}
                      url={item.url || item.size}
                      name={item.brandName || item.name || "Ref"}
                      size={24}
                      theme={theme}
                      accent={item.accent}
                      framed
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[12.5px] font-semibold truncate">
                          {item.name || "Untitled Reference"}
                        </span>
                        <span
                          className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${
                            isDark
                              ? "bg-white/[0.07] text-slate-300"
                              : "bg-black/[0.05] text-[#52525B]"
                          }`}
                        >
                          {item.type}
                        </span>
                      </div>
                      {item.url && /^https?:\/\//i.test(item.url) && (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-mono text-[#007AFF] hover:underline truncate max-w-full"
                        >
                          <span className="truncate">{item.url}</span>
                          <ExternalLink size={10} className="flex-shrink-0" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <button
                      type="button"
                      onClick={() => setExpandedIdx(isExpanded ? null : idx)}
                      className={adminBtnClass("secondary", theme, true)}
                    >
                      {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                      <span>{isExpanded ? "Tutup" : "Edit"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onChange(trashIdeas.filter((_, i) => i !== idx));
                        if (expandedIdx === idx) setExpandedIdx(null);
                      }}
                      aria-label={`Hapus ${item.name}`}
                      className={adminBtnClass("danger", theme, true)}
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>

                {/* Expanded Edit Form */}
                {isExpanded && (
                  <div
                    className={`px-3.5 pb-3.5 pt-3 border-t grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 ${
                      isDark ? "border-white/[0.07]" : "border-black/[0.06]"
                    }`}
                  >
                    <div className="sm:col-span-2">
                      <FieldLabel label="Judul Referensi" theme={theme} />
                      <input
                        type="text"
                        value={item.name}
                        onChange={(e) =>
                          updateIdea(idx, {
                            name: e.target.value,
                            brandName: e.target.value || "Reference",
                          })
                        }
                        placeholder="Toolfolio"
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
                        placeholder="https://toolfolio.io/"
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
                        placeholder="Design System"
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
                        placeholder="Free / UI Kit"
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
                        label="Catatan Singkat"
                        hint="Opsional"
                        theme={theme}
                      />
                      <input
                        type="text"
                        value={item.note}
                        onChange={(e) => updateIdea(idx, { note: e.target.value })}
                        placeholder="Deskripsi singkat tentang website/tools ini..."
                        className={inputClass(theme)}
                      />
                    </div>

                    <div className="sm:col-span-2 lg:col-span-4">
                      <ImageUploaderField
                        label="Gambar Preview (Opsional)"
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
                )}
              </div>
            );
          })
        )}
      </div>

      <datalist id="bin-ref-categories">
        {SUGGESTED_CATEGORIES.map((cat) => (
          <option key={cat} value={cat} />
        ))}
      </datalist>
    </AdminSectionCard>
  );
}
