"use client";

import React, { useMemo, useState } from "react";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Loader2,
  MapPin,
} from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { ThemeMode } from "@/types/os";
import { GrasioTabBar, macButtonClass } from "@/components/os/GrasioUI";
import { BrandLogo } from "@/components/ui/BrandLogo";

interface ResumeAppProps {
  theme: ThemeMode;
}

type NoteSectionId = "pdf" | "cv" | "experience" | "education" | "stack";

interface ResolvedResumePdf {
  embedUrl: string;
  openUrl: string;
  downloadUrl: string;
  fileLabel: string;
  isGoogleDrive: boolean;
}

function hashUrlVersion(value: string): string {
  let hash = 5381;
  for (let i = 0; i < value.length; i += 1) {
    hash = ((hash << 5) + hash + value.charCodeAt(i)) >>> 0;
  }
  return hash.toString(36);
}

function resolveResumePdf(rawUrl: string | undefined): ResolvedResumePdf | null {
  const trimmed = (rawUrl ?? "").trim();
  if (!trimmed) return null;

  try {
    const parsed = /^https?:\/\//i.test(trimmed) ? new URL(trimmed) : null;
    if (parsed && /(^|\.)drive\.google\.com$/i.test(parsed.hostname)) {
      const pathMatch = parsed.pathname.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
      const id = pathMatch?.[1] ?? parsed.searchParams.get("id");
      if (id && /^[a-zA-Z0-9_-]+$/.test(id)) {
        return {
          embedUrl: `https://drive.google.com/file/d/${id}/preview`,
          openUrl: `https://drive.google.com/file/d/${id}/view`,
          downloadUrl: `https://drive.google.com/uc?export=download&id=${id}`,
          fileLabel: "Resume.pdf (Google Drive)",
          isGoogleDrive: true,
        };
      }
    }
  } catch {
    // fall through to same-origin /api/resume
  }

  const version = hashUrlVersion(trimmed);
  let fileLabel = "Resume.pdf";
  try {
    const parsed = /^https?:\/\//i.test(trimmed)
      ? new URL(trimmed)
      : new URL(trimmed, "https://local.invalid");
    const lastSegment = parsed.pathname.split("/").filter(Boolean).pop();
    if (lastSegment && /\.pdf$/i.test(lastSegment)) {
      fileLabel = decodeURIComponent(lastSegment);
    }
  } catch {
    // keep default label
  }

  return {
    embedUrl: `/api/resume?v=${version}#toolbar=1&navpanes=0&view=FitH`,
    openUrl: `/api/resume?v=${version}`,
    downloadUrl: `/api/resume?download=1&v=${version}`,
    fileLabel,
    isGoogleDrive: false,
  };
}

export default function ResumeApp({ theme }: ResumeAppProps) {
  const { profile, projects, socialChannels, stackTools } = usePortfolio();
  const [selectedNote, setSelectedNote] = useState<NoteSectionId>("pdf");
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const isDark = theme === "dark";

  const pdfInfo = useMemo(
    () => resolveResumePdf(profile.resumeUrl),
    [profile.resumeUrl]
  );

  const isPdfLoading = Boolean(pdfInfo && loadedSrc !== pdfInfo.embedUrl);

  const copySummary = async () => {
    const topExp = profile.experience[0];
    const topEdu = profile.education[0];
    const summary = [
      `${profile.name} — ${profile.role}`,
      `Location: ${profile.location}`,
      `Status: ${profile.availability}`,
      "",
      ...(topExp ? [`Experience: ${topExp.role} (${topExp.period})`] : []),
      ...(topEdu ? [`Education: ${topEdu.degree} — ${topEdu.institution}`] : []),
      `Core Stack: ${stackTools.map((t) => t.name).join(", ")}`,
      `LinkedIn: ${profile.socials.linkedin}`,
      `Dribbble: ${profile.socials.dribbble}`,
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
          { id: "pdf", label: "Resume.pdf" },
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

      {/* Inset Rounded Resume Sheet (concentric with 20px window) */}
      <div className="flex-1 min-h-0 px-2.5 pb-2.5 flex flex-col">
        {selectedNote === "pdf" ? (
          <div
            className={`flex-1 min-h-0 rounded-[10px] border flex flex-col overflow-hidden ${
              isDark
                ? "bg-[#15161B] border-white/[0.08]"
                : "bg-[#F5F5F7] border-black/[0.06]"
            }`}
          >
            {pdfInfo ? (
              <>
                {/* Compact macOS Preview PDF Bar */}
                <div
                  className={`px-3 py-2 border-b flex items-center justify-between gap-2 flex-shrink-0 ${
                    isDark
                      ? "bg-[#1B1D24] border-white/[0.07]"
                      : "bg-white/90 border-black/[0.06]"
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#FF3B30]/15 text-[#FF3B30] text-[10px] font-bold tracking-[0.04em] flex-shrink-0">
                      <FileText size={11} aria-hidden="true" />
                      <span>PDF</span>
                    </span>
                    <span
                      title={pdfInfo.fileLabel}
                      className={`text-[12px] font-medium truncate ${
                        isDark ? "text-slate-200" : "text-[#1D1D1F]"
                      }`}
                    >
                      {pdfInfo.fileLabel}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <a
                      href={pdfInfo.openUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`os-focus inline-flex items-center gap-1 px-2.5 min-h-[30px] py-1 rounded-full text-[11px] font-semibold transition-[background-color,transform] duration-150 active:scale-[0.96] ${
                        isDark
                          ? "bg-white/[0.08] text-slate-200 hover:bg-white/[0.15]"
                          : "bg-black/[0.06] text-[#1D1D1F] hover:bg-black/[0.11]"
                      }`}
                    >
                      <span>Buka</span>
                      <ExternalLink size={10.5} aria-hidden="true" />
                    </a>
                    <a
                      href={pdfInfo.downloadUrl}
                      download={!pdfInfo.isGoogleDrive}
                      target={pdfInfo.isGoogleDrive ? "_blank" : undefined}
                      rel={pdfInfo.isGoogleDrive ? "noopener noreferrer" : undefined}
                      className="os-focus inline-flex items-center gap-1 px-2.5 min-h-[30px] py-1 rounded-full text-[11px] font-semibold bg-[#007AFF]/15 text-[#007AFF] hover:bg-[#007AFF]/24 transition-[background-color,transform] duration-150 active:scale-[0.96]"
                    >
                      <Download size={10.5} aria-hidden="true" />
                      <span>Unduh</span>
                    </a>
                  </div>
                </div>

                {/* Embedded PDF Document Viewport */}
                <div className="relative flex-1 min-h-[360px] w-full bg-[#2C2D33]">
                  {isPdfLoading && (
                    <div
                      className={`absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 text-[12px] ${
                        isDark
                          ? "bg-[#15161B] text-slate-400"
                          : "bg-[#F5F5F7] text-slate-600"
                      }`}
                    >
                      <Loader2
                        size={18}
                        aria-hidden="true"
                        className="animate-spin text-[#007AFF]"
                      />
                      <span>Memuat dokumen Resume.pdf…</span>
                    </div>
                  )}
                  <iframe
                    key={pdfInfo.embedUrl}
                    src={pdfInfo.embedUrl}
                    title={`${profile.name} — Resume.pdf`}
                    onLoad={() => setLoadedSrc(pdfInfo.embedUrl)}
                    className={`w-full h-full border-0 transition-opacity duration-200 ${
                      isPdfLoading ? "opacity-0" : "opacity-100"
                    }`}
                  />
                </div>

                {/* Mobile browser helper note */}
                <div
                  className={`md:hidden px-3 py-2 border-t text-[11px] flex items-center justify-between gap-2 ${
                    isDark
                      ? "bg-[#1B1D24] border-white/[0.07] text-slate-400"
                      : "bg-white/90 border-black/[0.06] text-[#636366]"
                  }`}
                >
                  <span>Preview terbatas di browser HP? Tap Buka atau Unduh.</span>
                </div>
              </>
            ) : (
              <div className="flex-1 min-h-[300px] flex flex-col items-center justify-center text-center p-6 gap-3.5">
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${
                    isDark
                      ? "bg-[#1E2028] border-white/10 text-rose-400"
                      : "bg-white border-black/[0.07] text-rose-500 shadow-sm"
                  }`}
                >
                  <FileText size={26} aria-hidden="true" />
                </div>
                <div className="space-y-1 max-w-sm">
                  <p className="text-[14.5px] font-semibold tracking-[-0.015em]">
                    Belum ada dokumen Resume.pdf
                  </p>
                  <p
                    className={`text-[12.5px] leading-relaxed ${
                      isDark ? "text-slate-400" : "text-[#636366]"
                    }`}
                  >
                    Upload file CV PDF Anda melalui Backoffice{" "}
                    <span className="font-mono font-semibold">/admin</span> di
                    menu Profil &amp; Bio → Dokumen CV / Resume (PDF).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedNote("cv")}
                  className={macButtonClass("secondary", theme)}
                >
                  Lihat Ringkasan Profil
                </button>
              </div>
            )}
          </div>
        ) : (
        <div
          className={`flex-1 min-h-0 rounded-[10px] overflow-y-auto os-scroll border p-4 @3xl:p-6 ${
            isDark
              ? "bg-[#15161B] border-white/[0.08]"
              : "bg-[#F8F8F9] border-black/[0.06]"
          }`}
        >
          <div className="max-w-5xl mx-auto w-full space-y-5">
            {selectedNote === "cv" && (
              <div className="space-y-4">
                <div className="space-y-1">
                  <p
                    className={`text-[11.5px] tabular-nums ${
                      isDark ? "text-slate-400" : "text-[#636366]"
                    }`}
                  >
                    Updated 2026 · {profile.location}
                  </p>
                  <h2 className="text-[22px] font-bold tracking-[-0.02em]">
                    {profile.name}
                  </h2>
                  <p className="text-[13.5px] font-semibold text-[#007AFF]">
                    {profile.role}
                  </p>
                  <p
                    className={`inline-flex items-center gap-1.5 text-[12px] ${
                      isDark ? "text-slate-400" : "text-[#636366]"
                    }`}
                  >
                    <MapPin size={12} /> {profile.location} · {profile.availability}
                  </p>
                </div>

                <p
                  className={`text-[13.5px] leading-relaxed ${
                    isDark ? "text-slate-300" : "text-[#3A3A3C]"
                  }`}
                >
                  {profile.bio}
                </p>

                <div className="grid grid-cols-1 @xl:grid-cols-2 gap-3 @4xl:gap-4 pt-1">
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
                      {profile.disciplines.map((d) => (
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
                      {socialChannels.map((link) => (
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
                <div className="grid grid-cols-1 @4xl:grid-cols-2 gap-4 items-start">
                <div className="space-y-3">
                  {profile.experience.map((exp, idx) => (
                    <div
                      key={`${exp.role}-${idx}`}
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
                    {projects.map((p) => (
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
              </div>
            )}

            {selectedNote === "education" && (
              <div className="space-y-4">
                <h2 className="text-[18px] font-bold tracking-[-0.02em]">
                  Education
                </h2>
                <div className="grid grid-cols-1 @3xl:grid-cols-2 gap-3">
                  {profile.education.map((edu, idx) => (
                    <div
                      key={`${edu.institution}-${idx}`}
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
                          className={`tabular-nums text-[11px] font-medium px-2.5 py-0.5 rounded-full ${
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
                  {profile.stackSummary}
                </p>
                <div className="grid grid-cols-1 @xl:grid-cols-2 @4xl:grid-cols-3 @6xl:grid-cols-4 gap-2.5">
                  {stackTools.map((tool, idx) => (
                    <div
                      key={`${tool.name}-${idx}`}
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
        )}

        {/* Grasio Signature Bottom-Right Button Row */}
        <div className="pt-2.5 flex items-center justify-end gap-2">
          {selectedNote === "pdf" && pdfInfo ? (
            <>
              <a
                href={pdfInfo.openUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={macButtonClass("secondary", theme)}
              >
                <ExternalLink size={14} aria-hidden="true" />
                <span>Open Fullscreen</span>
              </a>
              <a
                href={pdfInfo.downloadUrl}
                download={!pdfInfo.isGoogleDrive}
                target={pdfInfo.isGoogleDrive ? "_blank" : undefined}
                rel={pdfInfo.isGoogleDrive ? "noopener noreferrer" : undefined}
                className={macButtonClass("primary", theme)}
              >
                <Download size={14} aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={copySummary}
                className={macButtonClass("secondary", theme)}
              >
                {copied ? (
                  <>
                    <Check size={14} aria-hidden="true" className="text-[#34C759]" />
                    <span>Copied CV</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} aria-hidden="true" />
                    <span>Copy Summary</span>
                  </>
                )}
              </button>
              {pdfInfo ? (
                <a
                  href={pdfInfo.downloadUrl}
                  download={!pdfInfo.isGoogleDrive}
                  target={pdfInfo.isGoogleDrive ? "_blank" : undefined}
                  rel={pdfInfo.isGoogleDrive ? "noopener noreferrer" : undefined}
                  className={macButtonClass("primary", theme)}
                >
                  <Download size={14} aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
              ) : (
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={macButtonClass("primary", theme)}
                >
                  LinkedIn Profile
                </a>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
