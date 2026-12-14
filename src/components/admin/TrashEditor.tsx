"use client";

import React from "react";
import { Plus, Trash2 } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { SVGLS_ICONS } from "@/lib/svgls";
import type { ThemeMode, TrashIdeaItem } from "@/types/os";
import {
  AdminSectionCard,
  BrandIconPicker,
  FieldLabel,
  adminBtnClass,
  inputClass,
} from "./AdminPrimitives";

interface TrashEditorProps {
  trashIdeas: TrashIdeaItem[];
  onChange: (next: TrashIdeaItem[]) => void;
  theme: ThemeMode;
}

export default function TrashEditor({
  trashIdeas,
  onChange,
  theme,
}: TrashEditorProps) {
  const isDark = theme === "dark";

  const updateIdea = (idx: number, patch: Partial<TrashIdeaItem>) => {
    onChange(trashIdeas.map((item, i) => (i === idx ? { ...item, ...patch } : item)));
  };

  return (
    <AdminSectionCard
      title={`Bin of Ideas (${trashIdeas.length})`}
      description="Daftar file eksperimen lucu atau arsip desain yang muncul saat pengunjung membuka icon Trash di Dock."
      action={
        <button
          type="button"
          onClick={() =>
            onChange([
              ...trashIdeas,
              {
                name: "experiment_v2_draft.fig",
                type: "Figma File",
                size: "14.5 MB",
                deletedAt: "Recently",
                note: "Eksperimen ide yang belum sempat dirilis.",
                brandName: "Figma",
                icon: "figma",
                accent: "#a855f7",
              },
            ])
          }
          className={adminBtnClass("secondary", theme, true)}
        >
          <Plus size={13} />
          <span>Tambah Ide</span>
        </button>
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
                <BrandLogo
                  icon={item.icon}
                  name={item.brandName || "File"}
                  size={24}
                  theme={theme}
                  accent={item.accent}
                />
                <span className="text-[12.5px] font-mono font-semibold truncate">
                  {item.name || "untitled"}
                </span>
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
                <FieldLabel label="Nama File" theme={theme} />
                <input
                  type="text"
                  value={item.name}
                  onChange={(e) => updateIdea(idx, { name: e.target.value })}
                  className={`${inputClass(theme)} font-mono`}
                />
              </div>
              <div>
                <FieldLabel label="Tipe File" theme={theme} />
                <input
                  type="text"
                  value={item.type}
                  onChange={(e) => updateIdea(idx, { type: e.target.value })}
                  className={inputClass(theme)}
                />
              </div>
              <div>
                <FieldLabel label="Ukuran" theme={theme} />
                <input
                  type="text"
                  value={item.size}
                  onChange={(e) => updateIdea(idx, { size: e.target.value })}
                  placeholder="12.4 MB"
                  className={inputClass(theme)}
                />
              </div>
              <div>
                <FieldLabel label="Waktu Dihapus" theme={theme} />
                <input
                  type="text"
                  value={item.deletedAt}
                  onChange={(e) =>
                    updateIdea(idx, { deletedAt: e.target.value })
                  }
                  placeholder="Yesterday"
                  className={inputClass(theme)}
                />
              </div>
              <div>
                <FieldLabel label="Nama Brand" theme={theme} />
                <input
                  type="text"
                  value={item.brandName}
                  onChange={(e) =>
                    updateIdea(idx, { brandName: e.target.value })
                  }
                  className={inputClass(theme)}
                />
              </div>
              <div className="sm:col-span-2">
                <BrandIconPicker
                  label="Logo File"
                  value={item.icon}
                  theme={theme}
                  onChange={(icon) => {
                    if (!icon) return;
                    updateIdea(idx, {
                      icon,
                      brandName: SVGLS_ICONS[icon].label,
                      accent: SVGLS_ICONS[icon].accent,
                    });
                  }}
                />
              </div>
              <div className="sm:col-span-2 lg:col-span-4">
                <FieldLabel label="Catatan / Cerita Singkat" theme={theme} />
                <textarea
                  rows={2}
                  value={item.note}
                  onChange={(e) => updateIdea(idx, { note: e.target.value })}
                  className={inputClass(theme)}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </AdminSectionCard>
  );
}
