"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp, Plus, Trash2 } from "lucide-react";
import type {
  EducationItem,
  ExperienceItem,
  ProfileData,
  ServiceItem,
  ThemeMode,
} from "@/types/os";
import {
  AdminSectionCard,
  AdminSegmentedTabs,
  ChipListEditor,
  FieldLabel,
  adminBtnClass,
  inputClass,
} from "./AdminPrimitives";

interface CareerServicesEditorProps {
  profile: ProfileData;
  onChange: (next: ProfileData) => void;
  theme: ThemeMode;
}

type CareerTab = "services" | "experience" | "education";

export default function CareerServicesEditor({
  profile,
  onChange,
  theme,
}: CareerServicesEditorProps) {
  const [tab, setTab] = useState<CareerTab>("services");
  const [expandedKey, setExpandedKey] = useState<string | null>("services-0");
  const isDark = theme === "dark";

  const toggleRow = (key: string) =>
    setExpandedKey((curr) => (curr === key ? null : key));

  const updateService = (idx: number, patch: Partial<ServiceItem>) => {
    const services = profile.services.map((s, i) =>
      i === idx ? { ...s, ...patch } : s
    );
    onChange({ ...profile, services });
  };

  const updateExperience = (idx: number, patch: Partial<ExperienceItem>) => {
    const experience = profile.experience.map((e, i) =>
      i === idx ? { ...e, ...patch } : e
    );
    onChange({ ...profile, experience });
  };

  const updateEducation = (idx: number, patch: Partial<EducationItem>) => {
    const education = profile.education.map((e, i) =>
      i === idx ? { ...e, ...patch } : e
    );
    onChange({ ...profile, education });
  };

  const rowContainerClass = `rounded-[12px] border overflow-hidden ${
    isDark
      ? "bg-[#14151B] border-white/[0.08]"
      : "bg-[#F7F7FA] border-slate-900/[0.06]"
  }`;

  const rowBodyClass = `p-3.5 border-t space-y-3 ${
    isDark
      ? "border-white/[0.07] bg-[#181920]"
      : "border-slate-900/[0.06] bg-white"
  }`;

  return (
    <div className="space-y-4">
      <AdminSegmentedTabs<CareerTab>
        ariaLabel="Bagian Layanan & Karir"
        activeTab={tab}
        onChange={(next) => {
          setTab(next);
          setExpandedKey(`${next}-0`);
        }}
        theme={theme}
        tabs={[
          { id: "services", label: "Layanan", badge: profile.services.length },
          {
            id: "experience",
            label: "Pengalaman",
            badge: profile.experience.length,
          },
          {
            id: "education",
            label: "Pendidikan",
            badge: profile.education.length,
          },
        ]}
      />

      {tab === "services" && (
        <AdminSectionCard
          title={`Layanan / Services (${profile.services.length})`}
          description="Klik Edit pada layanan untuk mengubah deskripsi dan daftar tools."
          action={
            <button
              type="button"
              onClick={() => {
                const nextIdx = profile.services.length;
                onChange({
                  ...profile,
                  services: [
                    ...profile.services,
                    { title: "Layanan Baru", summary: "", tools: ["Figma"] },
                  ],
                });
                setExpandedKey(`services-${nextIdx}`);
              }}
              className={adminBtnClass("primary", theme, true)}
            >
              <Plus size={13} aria-hidden="true" />
              <span>Tambah Layanan</span>
            </button>
          }
          theme={theme}
        >
          <div className="space-y-2.5">
            {profile.services.length === 0 && (
              <p className="text-[12px] opacity-65 text-center py-6">
                Belum ada layanan. Klik <strong>Tambah Layanan</strong> di atas.
              </p>
            )}
            {profile.services.map((srv, idx) => {
              const rowKey = `services-${idx}`;
              const isOpen = expandedKey === rowKey;
              return (
                <div key={idx} className={rowContainerClass}>
                  <div className="px-3.5 py-2.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold truncate">
                        {srv.title || "Layanan Tanpa Judul"}
                      </p>
                      <p
                        className={`text-[11.5px] truncate ${
                          isDark ? "text-slate-400" : "text-[#636366]"
                        }`}
                      >
                        {srv.tools.length > 0
                          ? srv.tools.join(" · ")
                          : "Belum ada tools"}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleRow(rowKey)}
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
                        onClick={() => {
                          onChange({
                            ...profile,
                            services: profile.services.filter(
                              (_, i) => i !== idx
                            ),
                          });
                          if (isOpen) setExpandedKey(null);
                        }}
                        className={adminBtnClass("danger", theme, true)}
                        aria-label={`Hapus layanan ${srv.title}`}
                      >
                        <Trash2 size={12} aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {isOpen && (
                    <div className={rowBodyClass}>
                      <div>
                        <FieldLabel label="Judul Layanan" theme={theme} />
                        <input
                          type="text"
                          value={srv.title}
                          onChange={(e) =>
                            updateService(idx, { title: e.target.value })
                          }
                          className={inputClass(theme)}
                        />
                      </div>
                      <div>
                        <FieldLabel label="Deskripsi Singkat" theme={theme} />
                        <textarea
                          rows={2}
                          value={srv.summary}
                          onChange={(e) =>
                            updateService(idx, { summary: e.target.value })
                          }
                          className={inputClass(theme)}
                        />
                      </div>
                      <ChipListEditor
                        label="Tools Terkait"
                        hint="Figma, Framer, Flutter, Dart, Unity, Python tampil dengan logo"
                        items={srv.tools}
                        onChange={(tools) => updateService(idx, { tools })}
                        placeholder="Tambah tool..."
                        theme={theme}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </AdminSectionCard>
      )}

      {tab === "experience" && (
        <AdminSectionCard
          title={`Pengalaman / Experience (${profile.experience.length})`}
          description="Tampil di tab Background pada About Me dan tab Experience pada Resume."
          action={
            <button
              type="button"
              onClick={() => {
                const nextIdx = profile.experience.length;
                onChange({
                  ...profile,
                  experience: [
                    ...profile.experience,
                    {
                      role: "Role Baru",
                      org: "",
                      period: "2026 – Present",
                      summary: "",
                    },
                  ],
                });
                setExpandedKey(`experience-${nextIdx}`);
              }}
              className={adminBtnClass("primary", theme, true)}
            >
              <Plus size={13} aria-hidden="true" />
              <span>Tambah Pengalaman</span>
            </button>
          }
          theme={theme}
        >
          <div className="space-y-2.5">
            {profile.experience.length === 0 && (
              <p className="text-[12px] opacity-65 text-center py-6">
                Belum ada pengalaman. Klik <strong>Tambah Pengalaman</strong>.
              </p>
            )}
            {profile.experience.map((exp, idx) => {
              const rowKey = `experience-${idx}`;
              const isOpen = expandedKey === rowKey;
              return (
                <div key={idx} className={rowContainerClass}>
                  <div className="px-3.5 py-2.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold truncate">
                        {exp.role || "Pengalaman Tanpa Judul"}
                      </p>
                      <p
                        className={`text-[11.5px] truncate tabular-nums ${
                          isDark ? "text-slate-400" : "text-[#636366]"
                        }`}
                      >
                        {[exp.org, exp.period].filter(Boolean).join(" · ") ||
                          "Organisasi & periode belum diisi"}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleRow(rowKey)}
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
                        onClick={() => {
                          onChange({
                            ...profile,
                            experience: profile.experience.filter(
                              (_, i) => i !== idx
                            ),
                          });
                          if (isOpen) setExpandedKey(null);
                        }}
                        className={adminBtnClass("danger", theme, true)}
                        aria-label={`Hapus pengalaman ${exp.role}`}
                      >
                        <Trash2 size={12} aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {isOpen && (
                    <div className={rowBodyClass}>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="sm:col-span-2">
                          <FieldLabel label="Role / Posisi" theme={theme} />
                          <input
                            type="text"
                            value={exp.role}
                            onChange={(e) =>
                              updateExperience(idx, { role: e.target.value })
                            }
                            className={inputClass(theme)}
                          />
                        </div>
                        <div>
                          <FieldLabel label="Periode" theme={theme} />
                          <input
                            type="text"
                            value={exp.period}
                            onChange={(e) =>
                              updateExperience(idx, { period: e.target.value })
                            }
                            placeholder="2025 – Present"
                            className={inputClass(theme)}
                          />
                        </div>
                      </div>
                      <div>
                        <FieldLabel
                          label="Organisasi / Perusahaan"
                          theme={theme}
                        />
                        <input
                          type="text"
                          value={exp.org}
                          onChange={(e) =>
                            updateExperience(idx, { org: e.target.value })
                          }
                          className={inputClass(theme)}
                        />
                      </div>
                      <div>
                        <FieldLabel
                          label="Ringkasan Kontribusi"
                          theme={theme}
                        />
                        <textarea
                          rows={2}
                          value={exp.summary}
                          onChange={(e) =>
                            updateExperience(idx, { summary: e.target.value })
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

      {tab === "education" && (
        <AdminSectionCard
          title={`Pendidikan / Education (${profile.education.length})`}
          description="Tampil di tab Background pada About Me dan tab Education pada Resume."
          action={
            <button
              type="button"
              onClick={() => {
                const nextIdx = profile.education.length;
                onChange({
                  ...profile,
                  education: [
                    ...profile.education,
                    {
                      degree: "Jurusan Baru",
                      institution: "",
                      period: "",
                      focus: "",
                    },
                  ],
                });
                setExpandedKey(`education-${nextIdx}`);
              }}
              className={adminBtnClass("primary", theme, true)}
            >
              <Plus size={13} aria-hidden="true" />
              <span>Tambah Pendidikan</span>
            </button>
          }
          theme={theme}
        >
          <div className="space-y-2.5">
            {profile.education.length === 0 && (
              <p className="text-[12px] opacity-65 text-center py-6">
                Belum ada riwayat pendidikan. Klik{" "}
                <strong>Tambah Pendidikan</strong>.
              </p>
            )}
            {profile.education.map((edu, idx) => {
              const rowKey = `education-${idx}`;
              const isOpen = expandedKey === rowKey;
              return (
                <div key={idx} className={rowContainerClass}>
                  <div className="px-3.5 py-2.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold truncate">
                        {edu.degree || "Pendidikan Tanpa Judul"}
                      </p>
                      <p
                        className={`text-[11.5px] truncate tabular-nums ${
                          isDark ? "text-slate-400" : "text-[#636366]"
                        }`}
                      >
                        {[edu.institution, edu.period]
                          .filter(Boolean)
                          .join(" · ") || "Institusi belum diisi"}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleRow(rowKey)}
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
                        onClick={() => {
                          onChange({
                            ...profile,
                            education: profile.education.filter(
                              (_, i) => i !== idx
                            ),
                          });
                          if (isOpen) setExpandedKey(null);
                        }}
                        className={adminBtnClass("danger", theme, true)}
                        aria-label={`Hapus pendidikan ${edu.degree}`}
                      >
                        <Trash2 size={12} aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {isOpen && (
                    <div className={rowBodyClass}>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="sm:col-span-2">
                          <FieldLabel label="Gelar / Jurusan" theme={theme} />
                          <input
                            type="text"
                            value={edu.degree}
                            onChange={(e) =>
                              updateEducation(idx, { degree: e.target.value })
                            }
                            className={inputClass(theme)}
                          />
                        </div>
                        <div>
                          <FieldLabel label="Jenjang / Periode" theme={theme} />
                          <input
                            type="text"
                            value={edu.period}
                            onChange={(e) =>
                              updateEducation(idx, { period: e.target.value })
                            }
                            placeholder="Undergraduate"
                            className={inputClass(theme)}
                          />
                        </div>
                      </div>
                      <div>
                        <FieldLabel label="Institusi" theme={theme} />
                        <input
                          type="text"
                          value={edu.institution}
                          onChange={(e) =>
                            updateEducation(idx, {
                              institution: e.target.value,
                            })
                          }
                          className={inputClass(theme)}
                        />
                      </div>
                      <div>
                        <FieldLabel label="Fokus Studi" theme={theme} />
                        <input
                          type="text"
                          value={edu.focus}
                          onChange={(e) =>
                            updateEducation(idx, { focus: e.target.value })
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
    </div>
  );
}
