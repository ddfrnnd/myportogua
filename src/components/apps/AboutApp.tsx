"use client";

import React, { useState } from "react";
import { Briefcase, GraduationCap, MapPin } from "lucide-react";
import { PROFILE, SOCIAL_CHANNELS, STACK_TOOLS } from "@/data/portfolio";
import { AppId, ThemeMode } from "@/types/os";
import { GrasioTabBar, macButtonClass } from "@/components/os/GrasioUI";
import { BrandLogo, BrandLogoMarquee } from "@/components/ui/BrandLogo";
import { SERVICE_TOOL_BRAND_MAP } from "@/lib/svgls";

interface AboutAppProps {
  theme: ThemeMode;
  onOpenApp: (id: AppId) => void;
}

type AboutTab = "profile" | "services" | "background";

export default function AboutApp({ theme, onOpenApp }: AboutAppProps) {
  const [tab, setTab] = useState<AboutTab>("profile");
  const isDark = theme === "dark";

  return (
    <div className="flex-1 min-h-0 flex flex-col">
      {/* Grasio Pill Tabs */}
      <GrasioTabBar
        tabs={[
          { id: "profile", label: "About Me" },
          { id: "services", label: "Services" },
          { id: "background", label: "Background" },
        ]}
        activeTab={tab}
        onSelect={setTab}
        theme={theme}
        layoutGroupId="about"
      />

      {/* Inset Rounded Content Area */}
      <div className="flex-1 min-h-0 px-3 pb-3 flex flex-col">
        <div
          className={`flex-1 min-h-0 rounded-[12px] overflow-y-auto os-scroll border p-5 space-y-5 ${
            isDark
              ? "bg-[#15161B] border-white/[0.08]"
              : "bg-[#F5F5F7] border-black/[0.06]"
          }`}
        >
          {tab === "profile" && (
            <>
              <div className="flex flex-col sm:flex-row gap-5 items-start">
                <div
                  className={`w-36 h-44 sm:w-40 sm:h-48 rounded-[12px] overflow-hidden flex-shrink-0 border ${
                    isDark
                      ? "border-white/10 bg-[#1E1F25]"
                      : "border-black/10 bg-white"
                  }`}
                >
                  <img
                    src={PROFILE.portrait}
                    alt={PROFILE.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className="flex-1 min-w-0 space-y-3">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span
                      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11.5px] font-semibold ${
                        isDark
                          ? "bg-emerald-500/16 text-emerald-300 ring-1 ring-emerald-400/30"
                          : "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20"
                      }`}
                    >
                      <span className="w-2 h-2 rounded-full bg-[#34C759] animate-pulse" />
                      {PROFILE.availability}
                    </span>

                    <div className="flex items-center gap-1.5">
                      {SOCIAL_CHANNELS.map((s) => (
                        <a
                          key={s.id}
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={s.label}
                          title={`${s.label} — ${s.handle}`}
                          className={`os-focus w-8 h-8 rounded-[8px] flex items-center justify-center transition-transform hover:scale-105 border ${
                            isDark
                              ? "bg-[#22242C] border-white/10 hover:border-white/25"
                              : "bg-white border-black/10 hover:border-black/20"
                          }`}
                        >
                          <BrandLogo
                            icon={s.icon}
                            name={s.label}
                            size={18}
                            theme={theme}
                            accent={s.accent}
                            framed={false}
                            className="rounded-[4px]"
                          />
                        </a>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h1 className="text-[22px] font-bold tracking-[-0.02em] leading-tight">
                      {PROFILE.name}
                    </h1>
                    <p className="text-[13px] font-semibold text-[#007AFF] mt-0.5">
                      {PROFILE.role}
                    </p>
                  </div>

                  <p
                    className={`text-[13px] leading-relaxed ${
                      isDark ? "text-slate-300" : "text-[#3A3A3C]"
                    }`}
                  >
                    {PROFILE.bio}
                  </p>

                  <span
                    className={`inline-flex items-center gap-1.5 text-[12px] font-medium ${
                      isDark ? "text-slate-400" : "text-[#636366]"
                    }`}
                  >
                    <MapPin size={13} />
                    {PROFILE.location}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {PROFILE.disciplines.map((skill) => (
                  <span
                    key={skill}
                    className={`px-3 py-1 rounded-full text-[12px] font-medium border ${
                      isDark
                        ? "bg-[#1E1F26] border-white/[0.08] text-slate-200"
                        : "bg-white border-black/[0.06] text-[#3A3A3C]"
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Tools & Ecosystem Strip powered by svgls */}
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between">
                  <span
                    className={`text-[11px] font-bold uppercase tracking-[0.06em] ${
                      isDark ? "text-slate-400" : "text-[#636366]"
                    }`}
                  >
                    Tools &amp; Ecosystem
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenApp("terminal")}
                    className="os-focus text-[11.5px] font-semibold text-[#007AFF] hover:underline cursor-pointer"
                  >
                    Inspect Stack →
                  </button>
                </div>
                <BrandLogoMarquee
                  theme={theme}
                  items={STACK_TOOLS.map((t) => ({
                    name: t.name,
                    icon: t.icon,
                    role: t.role,
                    accent: t.accent,
                  }))}
                />
              </div>
            </>
          )}

          {tab === "services" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PROFILE.services.map((service) => (
                <div
                  key={service.title}
                  className={`p-4 rounded-[10px] border space-y-2 ${
                    isDark
                      ? "bg-[#1C1D24] border-white/[0.07]"
                      : "bg-white border-black/[0.06]"
                  }`}
                >
                  <h3 className="text-[13.5px] font-semibold">{service.title}</h3>
                  <p
                    className={`text-[12.5px] leading-relaxed ${
                      isDark ? "text-slate-300" : "text-[#48484A]"
                    }`}
                  >
                    {service.summary}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {service.tools.map((tool) => {
                      const brand = SERVICE_TOOL_BRAND_MAP[tool];
                      return (
                        <span
                          key={tool}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                            isDark
                              ? "bg-white/8 text-slate-200"
                              : "bg-[#EFEFF4] text-[#3A3A3C]"
                          }`}
                        >
                          {brand && (
                            <BrandLogo
                              icon={brand.icon}
                              name={brand.label}
                              size={14}
                              theme={theme}
                              accent={brand.accent}
                              framed={false}
                            />
                          )}
                          <span>{tool}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "background" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div
                className={`p-4 rounded-[10px] border space-y-3 ${
                  isDark
                    ? "bg-[#1C1D24] border-white/[0.07]"
                    : "bg-white border-black/[0.06]"
                }`}
              >
                <div className="flex items-center gap-2 text-[13px] font-semibold">
                  <Briefcase size={14} className="text-[#007AFF]" />
                  <span>Experience</span>
                </div>
                {PROFILE.experience.map((exp) => (
                  <div key={exp.role} className="space-y-0.5">
                    <p className="text-[13px] font-semibold">{exp.role}</p>
                    <p
                      className={`text-[11.5px] tabular-nums ${
                        isDark ? "text-slate-400" : "text-[#636366]"
                      }`}
                    >
                      {exp.org} · {exp.period}
                    </p>
                  </div>
                ))}
              </div>

              <div
                className={`p-4 rounded-[10px] border space-y-3 ${
                  isDark
                    ? "bg-[#1C1D24] border-white/[0.07]"
                    : "bg-white border-black/[0.06]"
                }`}
              >
                <div className="flex items-center gap-2 text-[13px] font-semibold">
                  <GraduationCap size={14} className="text-[#34C759]" />
                  <span>Education</span>
                </div>
                {PROFILE.education.map((edu) => (
                  <div key={edu.institution} className="space-y-0.5">
                    <p className="text-[13px] font-semibold">{edu.degree}</p>
                    <p
                      className={`text-[11.5px] ${
                        isDark ? "text-slate-400" : "text-[#636366]"
                      }`}
                    >
                      {edu.institution}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Grasio Signature Bottom-Right Button Row */}
        <div className="pt-2.5 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => onOpenApp("resume")}
            className={macButtonClass("secondary", theme)}
          >
            View Resume
          </button>
          <button
            type="button"
            onClick={() => onOpenApp("contact")}
            className={macButtonClass("primary", theme)}
          >
            Let&apos;s Connect
          </button>
        </div>
      </div>
    </div>
  );
}
