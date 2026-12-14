"use client";

import React from "react";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { SVGLS_ICONS } from "@/lib/svgls";
import type { SocialChannel, StackTool, ThemeMode } from "@/types/os";
import {
  AdminSectionCard,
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

export default function StackSocialsEditor({
  stackTools,
  socialChannels,
  onChangeStack,
  onChangeSocials,
  theme,
}: StackSocialsEditorProps) {
  const isDark = theme === "dark";
  const subCardClass = `p-3.5 rounded-[11px] border space-y-3 ${
    isDark
      ? "bg-[#14151B] border-white/[0.07]"
      : "bg-[#F8F8FA] border-black/[0.06]"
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
  };

  const updateSocial = (idx: number, patch: Partial<SocialChannel>) => {
    onChangeSocials(
      socialChannels.map((s, i) => (i === idx ? { ...s, ...patch } : s))
    );
  };

  return (
    <div className="space-y-4">
      {/* Social Channels */}
      <AdminSectionCard
        title={`Link Sosial & Channel Kontak (${socialChannels.length})`}
        description="Channel dengan ID linkedin, dribbble, instagram, dan framer otomatis tersinkron ke Menu Bar, Dock, Resume, Gallery, dan Mail."
        action={
          <button
            type="button"
            onClick={() =>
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
              ])
            }
            className={adminBtnClass("secondary", theme, true)}
          >
            <Plus size={13} />
            <span>Tambah Sosial</span>
          </button>
        }
        theme={theme}
      >
        <div className="space-y-3">
          {socialChannels.map((ch, idx) => (
            <div key={`${ch.id}-${idx}`} className={subCardClass}>
              <div className="flex items-center justify-between gap-2">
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
                      id: {ch.id}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onChangeSocials(socialChannels.filter((_, i) => i !== idx))
                  }
                  className={adminBtnClass("danger", theme, true)}
                >
                  <Trash2 size={12} />
                  <span>Hapus</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                <div>
                  <FieldLabel label="ID" hint="linkedin / dribbble / ..." theme={theme} />
                  <input
                    type="text"
                    value={ch.id}
                    onChange={(e) => updateSocial(idx, { id: e.target.value })}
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
                    onChange={(e) => updateSocial(idx, { href: e.target.value })}
                    placeholder="https://..."
                    className={inputClass(theme)}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </AdminSectionCard>

      {/* Tech Stack Tools */}
      <AdminSectionCard
        title={`Tech Stack & Tools (${stackTools.length})`}
        description="Tampil di marquee About Me, jendela Terminal (Product Design & Flutter/AI Dev), dan tab Tech Stack pada Resume."
        action={
          <button
            type="button"
            onClick={() =>
              onChangeStack([
                ...stackTools,
                {
                  name: "Next.js",
                  role: "Web Framework",
                  category: "engineering",
                  description: "Framework React modern untuk aplikasi web cepat.",
                  accent: "#18181b",
                  icon: "nextjs",
                },
              ])
            }
            className={adminBtnClass("secondary", theme, true)}
          >
            <Plus size={13} />
            <span>Tambah Tool</span>
          </button>
        }
        theme={theme}
      >
        <div className="space-y-3">
          {stackTools.map((tool, idx) => (
            <div key={`${tool.name}-${idx}`} className={subCardClass}>
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="flex items-center -space-x-1.5">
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
                      className={`text-[11px] ${
                        isDark ? "text-slate-400" : "text-[#636366]"
                      }`}
                    >
                      {tool.category === "design"
                        ? "Product Design"
                        : "Flutter & AI Dev"}{" "}
                      · {tool.role}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveTool(idx, -1)}
                    className={adminBtnClass("ghost", theme, true)}
                    aria-label="Geser ke atas"
                  >
                    <ArrowUp size={13} />
                  </button>
                  <button
                    type="button"
                    disabled={idx === stackTools.length - 1}
                    onClick={() => moveTool(idx, 1)}
                    className={adminBtnClass("ghost", theme, true)}
                    aria-label="Geser ke bawah"
                  >
                    <ArrowDown size={13} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChangeStack(stackTools.filter((_, i) => i !== idx))
                    }
                    className={adminBtnClass("danger", theme, true)}
                  >
                    <Trash2 size={12} />
                    <span>Hapus</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                <div>
                  <FieldLabel label="Nama Tool" theme={theme} />
                  <input
                    type="text"
                    value={tool.name}
                    onChange={(e) => updateTool(idx, { name: e.target.value })}
                    className={inputClass(theme)}
                  />
                </div>
                <div>
                  <FieldLabel label="Role / Label" theme={theme} />
                  <input
                    type="text"
                    value={tool.role}
                    onChange={(e) => updateTool(idx, { role: e.target.value })}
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
                  <input
                    type="text"
                    value={tool.accent}
                    onChange={(e) =>
                      updateTool(idx, { accent: e.target.value })
                    }
                    className={`${inputClass(theme)} font-mono`}
                  />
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
            </div>
          ))}
        </div>
      </AdminSectionCard>
    </div>
  );
}
