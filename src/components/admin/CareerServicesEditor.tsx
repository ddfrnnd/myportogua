"use client";

import React from "react";
import { Plus, Trash2 } from "lucide-react";
import type {
  EducationItem,
  ExperienceItem,
  ProfileData,
  ServiceItem,
  ThemeMode,
} from "@/types/os";
import {
  AdminSectionCard,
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

export default function CareerServicesEditor({
  profile,
  onChange,
  theme,
}: CareerServicesEditorProps) {
  const isDark = theme === "dark";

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

  const subCardClass = `p-3.5 rounded-[11px] border space-y-3 ${
    isDark
      ? "bg-[#14151B] border-white/[0.07]"
      : "bg-[#F8F8FA] border-black/[0.06]"
  }`;

  return (
    <div className="space-y-4">
      {/* Services */}
      <AdminSectionCard
        title={`Layanan / Services (${profile.services.length})`}
        description="Ditampilkan pada tab Services di jendela About Me."
        action={
          <button
            type="button"
            onClick={() =>
              onChange({
                ...profile,
                services: [
                  ...profile.services,
                  { title: "Layanan Baru", summary: "", tools: ["Figma"] },
                ],
              })
            }
            className={adminBtnClass("secondary", theme, true)}
          >
            <Plus size={13} />
            <span>Tambah Layanan</span>
          </button>
        }
        theme={theme}
      >
        <div className="space-y-3">
          {profile.services.map((srv, idx) => (
            <div key={idx} className={subCardClass}>
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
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
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...profile,
                      services: profile.services.filter((_, i) => i !== idx),
                    })
                  }
                  className={`${adminBtnClass("danger", theme, true)} mt-5`}
                  aria-label="Hapus layanan"
                >
                  <Trash2 size={13} />
                </button>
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
                hint="Figma, Framer, Flutter, Dart, Unity, Python, ChatGPT tampil dengan logo"
                items={srv.tools}
                onChange={(tools) => updateService(idx, { tools })}
                placeholder="Tambah tool..."
                theme={theme}
              />
            </div>
          ))}
        </div>
      </AdminSectionCard>

      {/* Experience */}
      <AdminSectionCard
        title={`Pengalaman / Experience (${profile.experience.length})`}
        description="Ditampilkan di tab Background pada About Me dan tab Experience pada Resume."
        action={
          <button
            type="button"
            onClick={() =>
              onChange({
                ...profile,
                experience: [
                  ...profile.experience,
                  { role: "", org: "", period: "2026 – Present", summary: "" },
                ],
              })
            }
            className={adminBtnClass("secondary", theme, true)}
          >
            <Plus size={13} />
            <span>Tambah Pengalaman</span>
          </button>
        }
        theme={theme}
      >
        <div className="space-y-3">
          {profile.experience.map((exp, idx) => (
            <div key={idx} className={subCardClass}>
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

              <div className="flex items-end gap-2">
                <div className="flex-1">
                  <FieldLabel label="Organisasi / Perusahaan" theme={theme} />
                  <input
                    type="text"
                    value={exp.org}
                    onChange={(e) =>
                      updateExperience(idx, { org: e.target.value })
                    }
                    className={inputClass(theme)}
                  />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...profile,
                      experience: profile.experience.filter(
                        (_, i) => i !== idx
                      ),
                    })
                  }
                  className={adminBtnClass("danger", theme)}
                >
                  <Trash2 size={13} />
                  <span>Hapus</span>
                </button>
              </div>

              <div>
                <FieldLabel label="Ringkasan Kontribusi" theme={theme} />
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
          ))}
        </div>
      </AdminSectionCard>

      {/* Education */}
      <AdminSectionCard
        title={`Pendidikan / Education (${profile.education.length})`}
        description="Ditampilkan di tab Background pada About Me dan tab Education pada Resume."
        action={
          <button
            type="button"
            onClick={() =>
              onChange({
                ...profile,
                education: [
                  ...profile.education,
                  { degree: "", institution: "", period: "", focus: "" },
                ],
              })
            }
            className={adminBtnClass("secondary", theme, true)}
          >
            <Plus size={13} />
            <span>Tambah Pendidikan</span>
          </button>
        }
        theme={theme}
      >
        <div className="space-y-3">
          {profile.education.map((edu, idx) => (
            <div key={idx} className={subCardClass}>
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

              <div className="flex items-end gap-2">
                <div className="flex-1">
                  <FieldLabel label="Institusi" theme={theme} />
                  <input
                    type="text"
                    value={edu.institution}
                    onChange={(e) =>
                      updateEducation(idx, { institution: e.target.value })
                    }
                    className={inputClass(theme)}
                  />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...profile,
                      education: profile.education.filter((_, i) => i !== idx),
                    })
                  }
                  className={adminBtnClass("danger", theme)}
                >
                  <Trash2 size={13} />
                  <span>Hapus</span>
                </button>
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
          ))}
        </div>
      </AdminSectionCard>
    </div>
  );
}
