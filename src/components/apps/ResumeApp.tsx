"use client";

import React, { useState } from "react";
import { Check, Copy, ExternalLink, MapPin } from "lucide-react";
import {
  PROFILE,
  PROJECTS,
  SOCIAL_CHANNELS,
  STACK_TOOLS,
} from "@/data/portfolio";
import { ThemeMode } from "@/types/os";
import { GrasioTabBar, macButtonClass } from "@/components/os/GrasioUI";
import { BrandLogo } from "@/components/ui/BrandLogo";

interface ResumeAppProps {
  theme: ThemeMode;
}

type NoteSectionId = "cv" | "experience" | "education" | "stack";

export default function ResumeApp({ theme }: ResumeAppProps) {
  const [selectedNote, setSelectedNote] = useState<NoteSectionId>("cv");
  const [copied, setCopied] = useState(false);
  const isDark = theme === "dark";

  const copySummary = async () => {
    const summary = [
      `${PROFILE.name} — ${PROFILE.role}`,
      `Location: ${PROFILE.location}`,
      `Status: ${PROFILE.availability}`,
      "",
      `Experience: Freelance Web Developer (2025 - Present)`,
      `Education: Bachelor of Informatics Engineering — Harkat Negeri University`,
      `Core Stack: ${STACK_TOOLS.map((t) => t.name).join(", ")}`,
      `LinkedIn: ${PROFILE.socials.linkedin}`,
      `Dribbble: ${PROFILE.socials.dribbble}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col">
      {/* Grasio Pill Tabs */}
      <GrasioTabBar
        tabs={[
          { id: "cv", label: "Overview" },
          { id: "experience", label: "Experience" },
          { id: "education", label: "Education" },
          { id: "stack", label: "Tech Stack" },
        ]}
        activeTab={selectedNote}
        onSelect={setSelectedNote}
        theme={theme}
        layoutGroupId="resume"
      />

      {/* Inset Rounded Resume Sheet */}
      <div className="flex-1 min-h-0 px-3 pb-3 flex flex-col">
        <div
          className={`flex-1 min-h-0 rounded-[12px] overflow-y-auto os-scroll border p-5 md:p-6 ${
            isDark
              ? "bg-[#15161B] border-white/[0.08]"
              : "bg-[#F8F8F9] border-black/[0.06]"
          }`}
        >
          <div className="max-w-2xl space-y-5">
            {selectedNote === "cv" && (
              <div className="space-y-4">
                <div className="space-y-1">
                  <p
                    className={`text-[11.5px] tabular-nums ${
                      isDark ? "text-slate-400" : "text-[#636366]"
                    }`}
                  >
                    Updated December 2026 · {PROFILE.location}
                  </p>
                  <h2 className="text-[22px] font-bold tracking-[-0.02em]">
                    {PROFILE.name}
                  </h2>
                  <p className="text-[13.5px] font-semibold text-[#007AFF]">
                    {PROFILE.role}
                  </p>
                  <p
                    className={`inline-flex items-center gap-1.5 text-[12px] ${
                      isDark ? "text-slate-400" : "text-[#636366]"
                    }`}
                  >
                    <MapPin size={12} /> {PROFILE.location} · {PROFILE.availability}
                  </p>
                </div>

                <p
                  className={`text-[13.5px] leading-relaxed ${
                    isDark ? "text-slate-300" : "text-[#3A3A3C]"
                  }`}
                >
                  {PROFILE.bio}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div
                    className={`p-4 rounded-[10px] border space-y-2 ${
                      isDark
                        ? "bg-[#1C1D24] border-white/[0.07]"
                        : "bg-white border-black/[0.06]"
                    }`}
                  >
                    <h3 className="text-[11px] font-bold uppercase tracking-[0.06em] opacity-65">
                      Core Strengths
                    </h3>
                    <ul className="space-y-1.5 text-[12.5px]">
                      {PROFILE.disciplines.map((d) => (
                        <li key={d} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#007AFF]" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`p-4 rounded-[10px] border space-y-2 ${
                      isDark
                        ? "bg-[#1C1D24] border-white/[0.07]"
                        : "bg-white border-black/[0.06]"
                    }`}
                  >
                    <h3 className="text-[11px] font-bold uppercase tracking-[0.06em] opacity-65">
                      Verified Profiles
                    </h3>
                    <div className="space-y-2 text-[12.5px]">
                      {SOCIAL_CHANNELS.map((link) => (
                        <a
                          key={link.id}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between gap-2 text-[#007AFF] hover:underline"
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            <BrandLogo
                              icon={link.icon}
                              name={link.label}
                              size={18}
                              theme={theme}
                              accent={link.accent}
                            />
                            <span className="truncate">
                              {link.label} — {link.handle}
                            </span>
                          </span>
                          <ExternalLink size={12} className="flex-shrink-0" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {selectedNote === "experience" && (
              <div className="space-y-4">
                <h2 className="text-[18px] font-bold tracking-[-0.02em]">
                  Experience &amp; Shipped Work
                </h2>
                <div className="space-y-3">
                  {PROFILE.experience.map((exp) => (
                    <div
                      key={exp.role}
                      className={`p-4 rounded-[10px] border space-y-1.5 ${
                        isDark
                          ? "bg-[#1C1D24] border-white/[0.07]"
                          : "bg-white border-black/[0.06]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <h3 className="text-[14px] font-semibold">{exp.role}</h3>
                        <span
                          className={`text-[11.5px] font-mono tabular-nums px-2.5 py-0.5 rounded-full ${
                            isDark
                              ? "bg-white/10 text-slate-200"
                              : "bg-[#EFEFF4] text-[#3A3A3C]"
                          }`}
                        >
                          {exp.period}
                        </span>
                      </div>
                      <p
                        className={`text-[12px] font-medium ${
                          isDark ? "text-slate-400" : "text-[#636366]"
                        }`}
                      >
                        {exp.org}
                      </p>
                      <p
                        className={`text-[12.5px] leading-relaxed pt-0.5 ${
                          isDark ? "text-slate-300" : "text-[#3A3A3C]"
                        }`}
                      >
                        {exp.summary}
                      </p>
                    </div>
                  ))}
                </div>

                <div
                  className={`p-4 rounded-[10px] border space-y-2 ${
                    isDark
                      ? "bg-[#1C1D24] border-white/[0.07]"
                      : "bg-white border-black/[0.06]"
                  }`}
                >
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.06em] opacity-65">
                    Selected Case Studies
                  </h3>
                  <div className="divide-y divide-current/10">
                    {PROJECTS.map((p) => (
                      <div
                        key={p.id}
                        className="py-2.5 flex items-center justify-between gap-3 text-[12.5px]"
                      >
                        <div className="min-w-0">
                          <p className="font-semibold truncate">{p.title}</p>
                          <p
                            className={`text-[11.5px] ${
                              isDark ? "text-slate-400" : "text-[#636366]"
                            }`}
                          >
                            {p.role} · {p.client}
                          </p>
                        </div>
                        <span className="tabular-nums text-[11.5px] opacity-65 flex-shrink-0">
                          {p.duration}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {selectedNote === "education" && (
              <div className="space-y-4">
                <h2 className="text-[18px] font-bold tracking-[-0.02em]">
                  Education
                </h2>
                <div className="space-y-3">
                  {PROFILE.education.map((edu) => (
                    <div
                      key={edu.institution}
                      className={`p-4 rounded-[10px] border space-y-1.5 ${
                        isDark
                          ? "bg-[#1C1D24] border-white/[0.07]"
                          : "bg-white border-black/[0.06]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <h3 className="text-[14px] font-semibold">
                          {edu.degree}
                        </h3>
                        <span
                          className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full ${
                            isDark
                              ? "bg-white/10 text-slate-300"
                              : "bg-[#EFEFF4] text-[#52525B]"
                          }`}
                        >
                          {edu.period}
                        </span>
                      </div>
                      <p className="text-[13px] font-semibold text-[#007AFF]">
                        {edu.institution}
                      </p>
                      <p
                        className={`text-[12.5px] leading-relaxed ${
                          isDark ? "text-slate-300" : "text-[#48484A]"
                        }`}
                      >
                        {edu.focus}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {selectedNote === "stack" && (
              <div className="space-y-4">
                <h2 className="text-[18px] font-bold tracking-[-0.02em]">
                  Technical Toolkit
                </h2>
                <p
                  className={`text-[13px] leading-relaxed ${
                    isDark ? "text-slate-300" : "text-[#48484A]"
                  }`}
                >
                  {PROFILE.stackSummary}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {STACK_TOOLS.map((tool) => (
                    <div
                      key={tool.name}
                      className={`p-3 rounded-[10px] border flex items-center justify-between gap-2 ${
                        isDark
                          ? "bg-[#1C1D24] border-white/[0.07]"
                          : "bg-white border-black/[0.06]"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="flex items-center -space-x-1.5 flex-shrink-0">
                          <BrandLogo
                            icon={tool.icon}
                            name={tool.name}
                            size={24}
                            theme={theme}
                            accent={tool.accent}
                          />
                          {tool.secondaryIcon && (
                            <BrandLogo
                              icon={tool.secondaryIcon}
                              name="Git"
                              size={18}
                              theme={theme}
                              accent="#DE4C36"
                              className="relative z-10"
                            />
                          )}
                        </div>
                        <span className="text-[13px] font-semibold truncate">
                          {tool.name}
                        </span>
                      </div>
                      <span
                        className={`text-[11px] truncate ${
                          isDark ? "text-slate-400" : "text-[#636366]"
                        }`}
                      >
                        {tool.role}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Grasio Signature Bottom-Right Button Row */}
        <div className="pt-2.5 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={copySummary}
            className={macButtonClass("secondary", theme)}
          >
            {copied ? (
              <>
                <Check size={14} className="text-[#34C759]" />
                <span>Copied CV</span>
              </>
            ) : (
              <>
                <Copy size={14} />
                <span>Copy Summary</span>
              </>
            )}
          </button>
          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={macButtonClass("primary", theme)}
          >
            LinkedIn Profile
          </a>
        </div>
      </div>
    </div>
  );
}
