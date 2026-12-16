"use client";

import React, { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronUp,
  Plus,
  Trash2,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { SVGLS_ICONS } from "@/lib/svgls";
import type { SocialChannel, StackTool, ThemeMode } from "@/types/os";
import {
  AdminSectionCard,
  AdminSegmentedTabs,
  BrandIconPicker,
  FieldLabel,
  adminBtnClass,
  inputClass,
} from "./AdminPrimitives";

interface StackSocialsEditorProps {
  stackTools: StackTool[];
  socialChannels: SocialChannel[];
  onChangeStack: (next: StackTool[]) => void;
  onChangeSocials: (next: SocialChannel[]) => void;
  theme: ThemeMode;
}

type StackTab = "stack" | "socials";

export default function StackSocialsEditor({
  stackTools,
  socialChannels,
  onChangeStack,
  onChangeSocials,
  theme,
}: StackSocialsEditorProps) {
  const [tab, setTab] = useState<StackTab>("stack");
  const [expandedToolIdx, setExpandedToolIdx] = useState<number | null>(null);
  const [expandedSocialIdx, setExpandedSocialIdx] = useState<number | null>(null);
  const isDark = theme === "dark";

  const rowContainerClass = `rounded-[12px] border overflow-hidden ${
    isDark
      ? "bg-[#14151B] border-white/[0.08]"
      : "bg-[#F7F7FA] border-slate-900/[0.06]"
  }`;

  const rowBodyClass = `p-3.5 border-t ${
    isDark
      ? "border-white/[0.07] bg-[#181920]"
      : "border-slate-900/[0.06] bg-white"
  }`;

  const updateTool = (idx: number, patch: Partial<StackTool>) => {
    onChangeStack(
      stackTools.map((t, i) => (i === idx ? { ...t, ...patch } : t))
    );
  };

  const moveTool = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= stackTools.length) return;
    const next = [...stackTools];
    const [moved] = next.splice(idx, 1);
    next.splice(target, 0, moved);
    onChangeStack(next);
    if (expandedToolIdx === idx) setExpandedToolIdx(target);
  };

  const updateSocial = (idx: number, patch: Partial<SocialChannel>) => {
    onChangeSocials(
      socialChannels.map((s, i) => (i === idx ? { ...s, ...patch } : s))
    );
  };

  return (
    <div className="space-y-4">
      <AdminSegmentedTabs<StackTab>
        ariaLabel="Bagian Tech Stack & Sosial"
        activeTab={tab}
        onChange={setTab}
        theme={theme}
        tabs={[
          { id: "stack", label: "Tech Stack & Tools", badge: stackTools.length },
          {
            id: "socials",
            label: "Link Sosial & Kontak",
            badge: socialChannels.length,
          },
        ]}
      />

      {tab === "stack" && (
        <AdminSectionCard
          title={`Tech Stack & Tools (${stackTools.length})`}
          description="Klik Edit pada tool untuk mengubah detail, kategori, atau logo SVG. Tampil di About Me, Terminal, dan Resume."
          action={
            <button
              type="button"
              onClick={() => {
                const nextIdx = stackTools.length;
                onChangeStack([
                  ...stackTools,
                  {
                    name: "Next.js",
                    role: "Web Framework",
                    category: "engineering",
                    description:
                      "Framework React modern untuk aplikasi web cepat.",
                    accent: "#18181b",
                    icon: "nextjs",
                  },
                ]);
                setExpandedToolIdx(nextIdx);
              }}
              className={adminBtnClass("primary", theme, true)}
            >
              <Plus size={13} aria-hidden="true" />
              <span>Tambah Tool</span>
            </button>
          }
          theme={theme}
        >
          <div className="space-y-2">
            {stackTools.length === 0 && (
              <p className="text-[12px] opacity-65 text-center py-6">
                Belum ada tool. Klik <strong>Tambah Tool</strong> di atas.
              </p>
            )}
            {stackTools.map((tool, idx) => {
              const isOpen = expandedToolIdx === idx;
              return (
                <div key={`${tool.name}-${idx}`} className={rowContainerClass}>
                  <div className="px-3 py-2 flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="flex items-center -space-x-1.5 flex-shrink-0">
                        <BrandLogo
                          icon={tool.icon}
                          name={tool.name || "Tool"}
                          size={26}
                          theme={theme}
                          accent={tool.accent}
                        />
                        {tool.secondaryIcon && (
                          <BrandLogo
                            icon={tool.secondaryIcon}
                            name="Secondary"
                            size={20}
                            theme={theme}
                            accent={SVGLS_ICONS[tool.secondaryIcon].accent}
                            className="relative z-10"
                          />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[13px] font-semibold truncate">
                          {tool.name || "Untitled Tool"}
                        </p>
                        <p
                          className={`text-[11px] truncate ${
                            isDark ? "text-slate-400" : "text-[#636366]"
                          }`}
                        >
                          {tool.category === "design"
                            ? "Product Design"
                            : "Web, Android & AI Dev"}{" "}
                          · {tool.role}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 flex-shrink-0">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveTool(idx, -1)}
                        className={adminBtnClass("ghost", theme, true)}
                        aria-label={`Geser ${tool.name} ke atas`}
                      >
                        <ArrowUp size={13} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === stackTools.length - 1}
                        onClick={() => moveTool(idx, 1)}
                        className={adminBtnClass("ghost", theme, true)}
                        aria-label={`Geser ${tool.name} ke bawah`}
                      >
                        <ArrowDown size={13} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedToolIdx(isOpen ? null : idx)
                        }
                        className={adminBtnClass("secondary", theme, true)}
                      >
                        {isOpen ? (
                          <ChevronUp size={12} aria-hidden="true" />
                        ) : (
                          <ChevronDown size={12} aria-hidden="true" />
                        )}
                        <span>{isOpen ? "Tutup" : "Edit"}</span>
                      </button>
                      <button
                        type="button"
                        aria-label={`Hapus ${tool.name}`}
                        onClick={() => {
                          onChangeStack(stackTools.filter((_, i) => i !== idx));
                          if (isOpen) setExpandedToolIdx(null);
                        }}
                        className={adminBtnClass("danger", theme, true)}
                      >
                        <Trash2 size={12} aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {isOpen && (
                    <div
                      className={`${rowBodyClass} grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3`}
                    >
                      <div>
                        <FieldLabel label="Nama Tool" theme={theme} />
                        <input
                          type="text"
                          value={tool.name}
                          onChange={(e) =>
                            updateTool(idx, { name: e.target.value })
                          }
                          className={inputClass(theme)}
                        />
                      </div>
                      <div>
                        <FieldLabel label="Role / Label" theme={theme} />
                        <input
                          type="text"
                          value={tool.role}
                          onChange={(e) =>
                            updateTool(idx, { role: e.target.value })
                          }
                          className={inputClass(theme)}
                        />
                      </div>
                      <div>
                        <FieldLabel label="Kategori" theme={theme} />
                        <select
                          value={tool.category}
                          onChange={(e) =>
                            updateTool(idx, {
                              category:
                                e.target.value === "engineering"
                                  ? "engineering"
                                  : "design",
                            })
                          }
                          className={inputClass(theme)}
                        >
                          <option value="design">Product Design</option>
                          <option value="engineering">Engineering / Dev</option>
                        </select>
                      </div>
                      <div>
                        <FieldLabel label="Warna Aksen" theme={theme} />
                        <div className="flex items-center gap-2">
                          <input
                            type="color"
                            aria-label={`Pilih warna aksen ${tool.name || "tool"}`}
                            value={
                              /^#[0-9a-fA-F]{6}$/.test(tool.accent)
                                ? tool.accent
                                : "#007aff"
                            }
                            onChange={(e) =>
                              updateTool(idx, { accent: e.target.value })
                            }
                            className={`os-focus w-10 h-[38px] lg:h-[36px] rounded-[9px] border cursor-pointer bg-transparent p-0.5 flex-shrink-0 ${
                              isDark ? "border-white/12" : "border-slate-900/12"
                            }`}
                          />
                          <input
                            type="text"
                            value={tool.accent}
                            onChange={(e) =>
                              updateTool(idx, { accent: e.target.value })
                            }
                            className={`${inputClass(theme)} font-mono`}
                          />
                        </div>
                      </div>

                      <div className="sm:col-span-1 lg:col-span-2">
                        <BrandIconPicker
                          label="Logo Utama"
                          value={tool.icon}
                          theme={theme}
                          onChange={(icon) => {
                            if (!icon) return;
                            updateTool(idx, {
                              icon,
                              accent: SVGLS_ICONS[icon].accent,
                            });
                          }}
                        />
                      </div>

                      <div className="sm:col-span-1 lg:col-span-2">
                        <BrandIconPicker
                          label="Logo Sekunder (Opsional)"
                          value={tool.secondaryIcon}
                          allowNone
                          theme={theme}
                          onChange={(secondaryIcon) =>
                            updateTool(idx, { secondaryIcon })
                          }
                        />
                      </div>

                      <div className="sm:col-span-2 lg:col-span-4">
                        <FieldLabel label="Deskripsi" theme={theme} />
                        <textarea
                          rows={2}
                          value={tool.description}
                          onChange={(e) =>
                            updateTool(idx, { description: e.target.value })
                          }
                          className={inputClass(theme)}
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </AdminSectionCard>
      )}

      {tab === "socials" && (
        <AdminSectionCard
          title={`Link Sosial & Channel Kontak (${socialChannels.length})`}
          description="ID linkedin, dribbble, instagram, dan framer otomatis tersinkron ke Menu Bar, Dock, Resume, Gallery, dan Mail."
          action={
            <button
              type="button"
              onClick={() => {
                const nextIdx = socialChannels.length;
                onChangeSocials([
                  ...socialChannels,
                  {
                    id: `social-${Date.now().toString(36)}`,
                    label: "GitHub",
                    handle: "github.com/username",
                    href: "https://github.com/",
                    icon: "github",
                    accent: "#181717",
                  },
                ]);
                setExpandedSocialIdx(nextIdx);
              }}
              className={adminBtnClass("primary", theme, true)}
            >
              <Plus size={13} aria-hidden="true" />
              <span>Tambah Sosial</span>
            </button>
          }
          theme={theme}
        >
          <div className="space-y-2">
            {socialChannels.length === 0 && (
              <p className="text-[12px] opacity-65 text-center py-6">
                Belum ada link sosial. Klik <strong>Tambah Sosial</strong>.
              </p>
            )}
            {socialChannels.map((ch, idx) => {
              const isOpen = expandedSocialIdx === idx;
              return (
                <div key={`${ch.id}-${idx}`} className={rowContainerClass}>
                  <div className="px-3 py-2 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <BrandLogo
                        icon={ch.icon}
                        name={ch.label || "Social"}
                        size={26}
                        theme={theme}
                        accent={ch.accent}
                      />
                      <div className="min-w-0">
                        <p className="text-[13px] font-semibold truncate">
                          {ch.label || "Channel"}
                        </p>
                        <p
                          className={`text-[11px] font-mono truncate ${
                            isDark ? "text-slate-400" : "text-[#636366]"
                          }`}
                        >
                          {ch.handle || ch.href || `id: ${ch.id}`}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedSocialIdx(isOpen ? null : idx)
                        }
                        className={adminBtnClass("secondary", theme, true)}
                      >
                        {isOpen ? (
                          <ChevronUp size={12} aria-hidden="true" />
                        ) : (
                          <ChevronDown size={12} aria-hidden="true" />
                        )}
                        <span>{isOpen ? "Tutup" : "Edit"}</span>
                      </button>
                      <button
                        type="button"
                        aria-label={`Hapus ${ch.label}`}
                        onClick={() => {
                          onChangeSocials(
                            socialChannels.filter((_, i) => i !== idx)
                          );
                          if (isOpen) setExpandedSocialIdx(null);
                        }}
                        className={adminBtnClass("danger", theme, true)}
                      >
                        <Trash2 size={12} aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {isOpen && (
                    <div
                      className={`${rowBodyClass} grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3`}
                    >
                      <div>
                        <FieldLabel
                          label="ID"
                          hint="linkedin / dribbble / ..."
                          theme={theme}
                        />
                        <input
                          type="text"
                          value={ch.id}
                          onChange={(e) =>
                            updateSocial(idx, { id: e.target.value })
                          }
                          className={`${inputClass(theme)} font-mono`}
                        />
                      </div>
                      <div>
                        <FieldLabel label="Label" theme={theme} />
                        <input
                          type="text"
                          value={ch.label}
                          onChange={(e) =>
                            updateSocial(idx, { label: e.target.value })
                          }
                          className={inputClass(theme)}
                        />
                      </div>
                      <div>
                        <FieldLabel label="Handle Tampilan" theme={theme} />
                        <input
                          type="text"
                          value={ch.handle}
                          onChange={(e) =>
                            updateSocial(idx, { handle: e.target.value })
                          }
                          className={inputClass(theme)}
                        />
                      </div>
                      <BrandIconPicker
                        label="Icon"
                        value={ch.icon}
                        theme={theme}
                        onChange={(icon) => {
                          if (!icon) return;
                          updateSocial(idx, {
                            icon,
                            accent: SVGLS_ICONS[icon].accent,
                          });
                        }}
                      />
                      <div className="sm:col-span-2 lg:col-span-4">
                        <FieldLabel label="URL Tujuan" theme={theme} />
                        <input
                          type="url"
                          value={ch.href}
                          onChange={(e) =>
                            updateSocial(idx, { href: e.target.value })
                          }
                          placeholder="https://..."
                          className={inputClass(theme)}
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </AdminSectionCard>
      )}
    </div>
  );
}
