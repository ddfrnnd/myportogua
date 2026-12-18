"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  BookMarked,
  Building2,
  Calendar,
  ExternalLink,
  Flame,
  GitFork,
  Globe,
  MapPin,
  RefreshCw,
  Star,
  Users,
} from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { WindowTabBar } from "@/components/os/WindowUI";
import { ThemeMode } from "@/types/os";
import type {
  GitHubApiResponse,
  GitHubContributionDay,
  GitHubRepoSummary,
} from "@/app/api/github/route";

interface GitHubAppProps {
  theme: ThemeMode;
}

type GitHubTab = "overview" | "repos";

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178C6",
  JavaScript: "#F1E05A",
  Dart: "#00B4AB",
  Python: "#3572A5",
  HTML: "#E34C26",
  CSS: "#563D7C",
  "C#": "#178600",
  Java: "#B07219",
  Kotlin: "#A97BFF",
  Swift: "#F05138",
  PHP: "#4F5D95",
  Go: "#00ADD8",
  Rust: "#DEA584",
  Shell: "#89E051",
  Vue: "#41B883",
  SCSS: "#C6538C",
};

const LIGHT_LEVEL_CLASSES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-[#EBEDF0] ring-black/[0.05]",
  1: "bg-[#9BE9A8] ring-emerald-700/10",
  2: "bg-[#40C463] ring-emerald-700/15",
  3: "bg-[#30A14E] ring-emerald-900/15",
  4: "bg-[#216E39] ring-emerald-950/20",
};

const DARK_LEVEL_CLASSES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-[#161B22] ring-white/[0.06]",
  1: "bg-[#0E4429] ring-emerald-400/10",
  2: "bg-[#006D32] ring-emerald-400/15",
  3: "bg-[#26A641] ring-emerald-300/20",
  4: "bg-[#39D353] ring-emerald-200/25",
};

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function formatDateReadable(isoDate: string): string {
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  const year = Number(parts[0]);
  const monthIdx = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  const month = MONTH_NAMES[monthIdx] ?? parts[1];
  return `${day} ${month} ${year}`;
}

function formatRelativeUpdate(isoString: string): string {
  const diffMs = Date.now() - new Date(isoString).getTime();
  if (!Number.isFinite(diffMs) || diffMs < 0) return "recently";
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (days === 0) return "today";
  if (days === 1) return "yesterday";
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.floor(months / 12)}y ago`;
}

function normalizeBlogUrl(blog: string): string {
  const trimmed = blog.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

interface CalendarWeek {
  days: (GitHubContributionDay | null)[];
  monthLabel?: string;
}

function buildCalendarWeeks(days: GitHubContributionDay[]): CalendarWeek[] {
  if (days.length === 0) return [];

  const weeks: CalendarWeek[] = [];
  const firstDate = new Date(`${days[0].date}T00:00:00Z`);
  const leadingPad = firstDate.getUTCDay(); // 0 = Sun ... 6 = Sat

  let currentWeek: (GitHubContributionDay | null)[] = Array.from(
    { length: leadingPad },
    () => null
  );

  for (const day of days) {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push({ days: currentWeek });
      currentWeek = [];
    }
  }

  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.push(null);
    }
    weeks.push({ days: currentWeek });
  }

  // Assign month label whenever a week starts a new month (with >= 3 columns gap so labels don't collide)
  let lastMonth = -1;
  let lastLabeledIdx = -4;
  weeks.forEach((week, idx) => {
    const firstValid = week.days.find(Boolean);
    if (!firstValid) return;
    const monthIdx = Number(firstValid.date.split("-")[1]) - 1;
    if (monthIdx !== lastMonth) {
      lastMonth = monthIdx;
      if (idx - lastLabeledIdx >= 3) {
        week.monthLabel = MONTH_NAMES[monthIdx];
        lastLabeledIdx = idx;
      }
    }
  });

  return weeks;
}

function RepoCard({
  repo,
  isDark,
}: {
  repo: GitHubRepoSummary;
  isDark: boolean;
}) {
  const langColor = repo.language
    ? LANGUAGE_COLORS[repo.language] ?? "#8B949E"
    : null;

  return (
    <a
      href={repo.htmlUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`os-focus group p-3.5 rounded-[11px] border flex flex-col justify-between gap-2.5 transition-[background-color,border-color,transform] duration-150 active:scale-[0.99] ${
        isDark
          ? "bg-[#1C1E25] border-white/[0.08] hover:border-[#26A641]/55 hover:bg-[#20232C]"
          : "bg-white border-black/[0.07] hover:border-[#2DA44E]/55"
      }`}
    >
      <div className="space-y-1.5 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 min-w-0">
            <BookMarked
              size={13.5}
              className={
                isDark
                  ? "text-slate-400 flex-shrink-0"
                  : "text-slate-500 flex-shrink-0"
              }
            />
            <span
              className={`text-[13px] font-semibold truncate group-hover:underline ${
                isDark ? "text-[#58A6FF]" : "text-[#0969DA]"
              }`}
            >
              {repo.name}
            </span>
          </span>
          <ExternalLink
            size={12}
            className="opacity-45 group-hover:opacity-100 flex-shrink-0 transition-opacity"
          />
        </div>

        <p
          className={`text-[12px] leading-relaxed line-clamp-2 ${
            isDark ? "text-slate-400" : "text-[#57606A]"
          }`}
        >
          {repo.description || "No description provided."}
        </p>
      </div>

      <div
        className={`flex items-center justify-between gap-2 text-[11px] pt-1 ${
          isDark ? "text-slate-400" : "text-[#57606A]"
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          {repo.language && (
            <span className="inline-flex items-center gap-1.5 truncate">
              <span
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: langColor ?? "#8B949E" }}
              />
              <span className="truncate">{repo.language}</span>
            </span>
          )}
          <span className="inline-flex items-center gap-1 tabular-nums">
            <Star size={11.5} />
            {repo.stars}
          </span>
          <span className="inline-flex items-center gap-1 tabular-nums">
            <GitFork size={11.5} />
            {repo.forks}
          </span>
        </div>
        <span className="opacity-75 whitespace-nowrap flex-shrink-0">
          {formatRelativeUpdate(repo.updatedAt)}
        </span>
      </div>
    </a>
  );
}

export default function GitHubApp({ theme }: GitHubAppProps) {
  const { profile } = usePortfolio();
  const isDark = theme === "dark";

  const username = (profile.githubUsername?.trim() || "ddfrnnd").replace(
    /^@/,
    ""
  );

  const [tab, setTab] = useState<GitHubTab>("overview");
  const [data, setData] = useState<GitHubApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hoveredDay, setHoveredDay] = useState<GitHubContributionDay | null>(
    null
  );

  const loadGitHub = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/github");
      const json = (await res.json()) as GitHubApiResponse & { error?: string };
      if (!res.ok) {
        setError(json.error || "Gagal memuat data GitHub.");
        return;
      }
      setData(json);
    } catch {
      setError("Tidak dapat terhubung ke GitHub API saat ini.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadGitHub();
  }, [loadGitHub]);

  const weeks = useMemo(
    () => buildCalendarWeeks(data?.contributions.days ?? []),
    [data?.contributions.days]
  );

  const levelClasses = isDark ? DARK_LEVEL_CLASSES : LIGHT_LEVEL_CLASSES;
  const ghProfile = data?.profile;
  const joinYear = ghProfile?.createdAt
    ? new Date(ghProfile.createdAt).getFullYear()
    : null;

  return (
    <div className="flex-1 min-h-0 flex flex-col">
      {/* Pill Tabs */}
      <WindowTabBar
        tabs={[
          { id: "overview", label: "Overview" },
          {
            id: "repos",
            label: "Repositories",
            badge: data ? data.profile.publicRepos : undefined,
          },
        ]}
        activeTab={tab}
        onSelect={setTab}
        theme={theme}
        layoutGroupId="github"
      />

      {/* Inset Rounded Body (concentric with 20px window) */}
      <div className="flex-1 min-h-0 px-2.5 pb-2.5 flex flex-col">
        <div
          className={`flex-1 min-h-0 rounded-[10px] overflow-y-auto overscroll-y-contain touch-pan-y os-scroll border p-4 @3xl:p-5 ${
            isDark
              ? "bg-[#15161B] border-white/[0.08]"
              : "bg-[#F5F5F7] border-black/[0.06]"
          }`}
        >
          <div className="max-w-5xl mx-auto w-full space-y-4">
          {/* Loading Skeleton */}
          {loading && !data && (
            <div className="space-y-4 animate-pulse">
              <div
                className={`p-4 rounded-[12px] border flex items-center gap-4 ${
                  isDark
                    ? "bg-[#1C1E25] border-white/[0.07]"
                    : "bg-white border-black/[0.06]"
                }`}
              >
                <div
                  className={`w-16 h-16 rounded-full flex-shrink-0 ${
                    isDark ? "bg-white/10" : "bg-slate-200"
                  }`}
                />
                <div className="flex-1 space-y-2">
                  <div
                    className={`h-4 w-40 rounded ${
                      isDark ? "bg-white/10" : "bg-slate-200"
                    }`}
                  />
                  <div
                    className={`h-3 w-64 rounded ${
                      isDark ? "bg-white/8" : "bg-slate-200/80"
                    }`}
                  />
                </div>
              </div>
              <div
                className={`h-44 rounded-[12px] border ${
                  isDark
                    ? "bg-[#1C1E25] border-white/[0.07]"
                    : "bg-white border-black/[0.06]"
                }`}
              />
            </div>
          )}

          {/* Error Banner with Fallback Profile Link */}
          {error && !data && (
            <div
              className={`p-5 rounded-[12px] border text-center space-y-3 ${
                isDark
                  ? "bg-[#1C1E25] border-white/[0.08]"
                  : "bg-white border-black/[0.07]"
              }`}
            >
              <p className="text-[13px] font-semibold">{error}</p>
              <div className="flex items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => void loadGitHub()}
                  className={`os-focus inline-flex items-center gap-1.5 px-3 min-h-[34px] py-1.5 rounded-[8px] text-[12px] font-semibold transition-[background-color,transform] duration-150 active:scale-[0.97] cursor-pointer ${
                    isDark
                      ? "bg-white/10 hover:bg-white/15 text-white"
                      : "bg-black/6 hover:bg-black/10 text-slate-900"
                  }`}
                >
                  <RefreshCw size={12.5} aria-hidden="true" />
                  <span>Coba Lagi</span>
                </button>
                <a
                  href={`https://github.com/${encodeURIComponent(username)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="os-focus inline-flex items-center gap-1.5 px-3 min-h-[34px] py-1.5 rounded-[8px] text-[12px] font-semibold bg-[#238636] hover:bg-[#2EA043] text-white transition-[background-color,transform] duration-150 active:scale-[0.97]"
                >
                  <span>Buka github.com/{username}</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              </div>
            </div>
          )}

          {/* Loaded Content */}
          {data && ghProfile && (
            <>
              {/* Profile Header Card */}
              <div
                className={`p-4 rounded-[12px] border flex flex-col @2xl:flex-row @2xl:items-center justify-between gap-4 ${
                  isDark
                    ? "bg-[#1C1E25] border-white/[0.08]"
                    : "bg-white border-black/[0.07]"
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`w-16 h-16 rounded-full overflow-hidden flex-shrink-0 ring-2 ${
                      isDark
                        ? "ring-white/14 bg-[#0D1117]"
                        : "ring-black/10 bg-slate-100"
                    }`}
                  >
                    <img
                      src={ghProfile.avatarUrl || profile.portrait}
                      alt={ghProfile.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="text-[17px] font-bold tracking-[-0.02em] truncate">
                        {ghProfile.name}
                      </h2>
                      <span
                        className={`text-[12px] font-mono px-2 py-0.5 rounded-full ${
                          isDark
                            ? "bg-white/[0.07] text-slate-300"
                            : "bg-black/[0.05] text-slate-600"
                        }`}
                      >
                        @{ghProfile.username}
                      </span>
                    </div>
                    <p
                      className={`text-[12.5px] leading-snug line-clamp-2 ${
                        isDark ? "text-slate-300" : "text-[#48484A]"
                      }`}
                    >
                      {ghProfile.bio || profile.role}
                    </p>
                    <div
                      className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] ${
                        isDark ? "text-slate-400" : "text-[#636366]"
                      }`}
                    >
                      {(ghProfile.location || profile.location) && (
                        <span className="inline-flex items-center gap-1">
                          <MapPin size={11.5} />
                          {ghProfile.location || profile.location}
                        </span>
                      )}
                      {ghProfile.company && (
                        <span className="inline-flex items-center gap-1">
                          <Building2 size={11.5} />
                          {ghProfile.company}
                        </span>
                      )}
                      {ghProfile.blog && (
                        <a
                          href={normalizeBlogUrl(ghProfile.blog)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 hover:underline text-[#007AFF]"
                        >
                          <Globe size={11.5} />
                          <span className="truncate max-w-[160px]">
                            {ghProfile.blog.replace(/^https?:\/\//i, "")}
                          </span>
                        </a>
                      )}
                      {joinYear && (
                        <span className="tabular-nums inline-flex items-center gap-1">
                          <Calendar size={11.5} aria-hidden="true" />
                          Joined {joinYear}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => void loadGitHub()}
                    disabled={loading}
                    aria-label="Refresh GitHub profile"
                    title="Refresh GitHub data"
                    className={`os-focus w-8 h-8 rounded-[8px] flex items-center justify-center border cursor-pointer transition-[background-color,color,transform] duration-150 active:scale-[0.95] ${
                      isDark
                        ? "bg-[#242731] border-white/10 text-slate-300 hover:text-white hover:bg-[#2C303D]"
                        : "bg-[#F2F2F7] border-black/8 text-slate-700 hover:bg-[#E5E5EA]"
                    }`}
                  >
                    <RefreshCw
                      size={13.5}
                      aria-hidden="true"
                      className={loading ? "animate-spin" : ""}
                    />
                  </button>
                  <a
                    href={ghProfile.htmlUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="os-focus inline-flex items-center gap-1.5 px-3.5 h-8 rounded-[8px] bg-[#238636] hover:bg-[#2EA043] text-white text-[12px] font-semibold shadow-sm transition-[background-color,transform] duration-150 active:scale-[0.98]"
                  >
                    <span>Open GitHub</span>
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                </div>
              </div>

              {tab === "overview" && (
                <>
                  {/* Quick Stats Strip */}
                  <div className="grid grid-cols-2 @xl:grid-cols-4 gap-2.5">
                    {[
                      {
                        label: "Contributions (1y)",
                        value: data.contributions.total.toLocaleString(),
                        accent: "text-[#26A641]",
                        icon: <Flame size={13.5} className="text-[#26A641]" />,
                      },
                      {
                        label: "Repositories",
                        value: ghProfile.publicRepos.toLocaleString(),
                        accent: "",
                        icon: (
                          <BookMarked
                            size={13.5}
                            className={
                              isDark ? "text-slate-400" : "text-slate-500"
                            }
                          />
                        ),
                      },
                      {
                        label: "Followers",
                        value: ghProfile.followers.toLocaleString(),
                        accent: "",
                        icon: (
                          <Users
                            size={13.5}
                            className={
                              isDark ? "text-slate-400" : "text-slate-500"
                            }
                          />
                        ),
                      },
                      {
                        label: "Longest Streak",
                        value: `${data.contributions.longestStreak}d`,
                        accent: "",
                        icon: (
                          <Calendar
                            size={13.5}
                            className={
                              isDark ? "text-slate-400" : "text-slate-500"
                            }
                          />
                        ),
                      },
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className={`px-3.5 py-2.5 rounded-[11px] border ${
                          isDark
                            ? "bg-[#1C1E25] border-white/[0.08]"
                            : "bg-white border-black/[0.06]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span
                            className={`text-[11px] font-medium ${
                              isDark ? "text-slate-400" : "text-[#636366]"
                            }`}
                          >
                            {stat.label}
                          </span>
                          {stat.icon}
                        </div>
                        <p
                          className={`text-[18px] font-bold tracking-[-0.02em] tabular-nums mt-0.5 ${stat.accent}`}
                        >
                          {stat.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Contribution Graph Card ("Kotak-Kotak Ijo Commit") */}
                  <div
                    className={`p-4 rounded-[12px] border space-y-3 ${
                      isDark
                        ? "bg-[#0D1117] border-white/[0.09]"
                        : "bg-white border-black/[0.07]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#26A641]" />
                        <h3 className="tabular-nums text-[13px] font-semibold tracking-[-0.01em]">
                          {data.contributions.total.toLocaleString()}{" "}
                          contributions in the last year
                        </h3>
                      </div>
                      <span
                        className={`text-[11.5px] tabular-nums ${
                          isDark ? "text-slate-400" : "text-[#57606A]"
                        }`}
                      >
                        {hoveredDay
                          ? `${
                              hoveredDay.count === 0
                                ? "No contributions"
                                : `${hoveredDay.count} contribution${hoveredDay.count > 1 ? "s" : ""}`
                            } on ${formatDateReadable(hoveredDay.date)}`
                          : `${data.contributions.activeDays} active days · ${data.contributions.currentStreak}d current streak`}
                      </span>
                    </div>

                    {weeks.length > 0 ? (
                      <div className="overflow-x-auto os-scroll pb-1 flex justify-start @4xl:justify-center">
                        <div className="inline-flex flex-col gap-1 min-w-max">
                          {/* Month Header Row */}
                          <div className="flex items-center pl-7 gap-[3px] h-4">
                            {weeks.map((week, wIdx) => (
                              <div
                                key={`m-${wIdx}`}
                                className="w-[11px] @4xl:w-[13px] relative flex-shrink-0"
                              >
                                {week.monthLabel && (
                                  <span
                                    className={`absolute left-0 top-0 text-[10px] font-medium leading-none whitespace-nowrap ${
                                      isDark
                                        ? "text-slate-400"
                                        : "text-[#57606A]"
                                    }`}
                                  >
                                    {week.monthLabel}
                                  </span>
                                )}
                              </div>
                            ))}
                          </div>

                          {/* Weekday Labels + 53x7 Contribution Squares */}
                          <div className="flex items-start gap-1.5">
                            <div
                              className={`w-[22px] flex flex-col gap-[3px] text-[9.5px] leading-[11px] @4xl:leading-[13px] select-none flex-shrink-0 ${
                                isDark ? "text-slate-500" : "text-[#57606A]"
                              }`}
                            >
                              <span className="h-[11px] @4xl:h-[13px]" />
                              <span className="h-[11px] @4xl:h-[13px]">Mon</span>
                              <span className="h-[11px] @4xl:h-[13px]" />
                              <span className="h-[11px] @4xl:h-[13px]">Wed</span>
                              <span className="h-[11px] @4xl:h-[13px]" />
                              <span className="h-[11px] @4xl:h-[13px]">Fri</span>
                              <span className="h-[11px] @4xl:h-[13px]" />
                            </div>

                            <div
                              className="flex gap-[3px]"
                              onMouseLeave={() => setHoveredDay(null)}
                            >
                              {weeks.map((week, wIdx) => (
                                <div
                                  key={`w-${wIdx}`}
                                  className="flex flex-col gap-[3px]"
                                >
                                  {week.days.map((day, dIdx) =>
                                    day ? (
                                      <button
                                        key={day.date}
                                        type="button"
                                        onMouseEnter={() => setHoveredDay(day)}
                                        onFocus={() => setHoveredDay(day)}
                                        onClick={() => setHoveredDay(day)}
                                        aria-label={`${day.count} contributions on ${formatDateReadable(day.date)}`}
                                        title={`${
                                          day.count === 0
                                            ? "No contributions"
                                            : `${day.count} contribution${day.count > 1 ? "s" : ""}`
                                        } on ${formatDateReadable(day.date)}`}
                                        className={`w-[11px] h-[11px] @4xl:w-[13px] @4xl:h-[13px] rounded-[2.5px] ring-1 hover:ring-2 hover:ring-[#39D353] focus:outline-none focus:ring-2 focus:ring-[#39D353] cursor-pointer ${levelClasses[day.level]}`}
                                      />
                                    ) : (
                                      <span
                                        key={`empty-${wIdx}-${dIdx}`}
                                        className="w-[11px] h-[11px] @4xl:w-[13px] @4xl:h-[13px]"
                                      />
                                    )
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <p
                        className={`text-[12px] py-4 text-center ${
                          isDark ? "text-slate-400" : "text-slate-500"
                        }`}
                      >
                        Grafik kontribusi belum tersedia sementara.
                      </p>
                    )}

                    {/* Legend */}
                    <div className="flex items-center justify-between gap-2 pt-0.5 text-[11px]">
                      <span
                        className={isDark ? "text-slate-500" : "text-[#636366]"}
                      >
                        Hover atau tap kotak untuk detail harian
                      </span>
                      <div
                        className={`flex items-center gap-1 ${
                          isDark ? "text-slate-400" : "text-[#57606A]"
                        }`}
                      >
                        <span>Less</span>
                        {([0, 1, 2, 3, 4] as const).map((lvl) => (
                          <span
                            key={lvl}
                            className={`w-[10px] h-[10px] rounded-[2px] ring-1 ${levelClasses[lvl]}`}
                          />
                        ))}
                        <span>More</span>
                      </div>
                    </div>
                  </div>

                  {/* Recent Repositories Preview */}
                  {data.repos.length > 0 && (
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-[11px] font-bold uppercase tracking-[0.06em] ${
                            isDark ? "text-slate-400" : "text-[#636366]"
                          }`}
                        >
                          Recent Repositories
                        </span>
                        <button
                          type="button"
                          onClick={() => setTab("repos")}
                          className="os-focus inline-flex items-center min-h-[32px] px-2 -mr-2 rounded-md tabular-nums text-[11.5px] font-semibold text-[#007AFF] hover:underline transition-transform duration-150 active:scale-[0.97] cursor-pointer"
                        >
                          Lihat semua ({ghProfile.publicRepos})
                        </button>
                      </div>
                      <div className="grid grid-cols-1 @xl:grid-cols-2 @4xl:grid-cols-3 gap-2.5">
                        {data.repos.slice(0, 6).map((repo) => (
                          <RepoCard
                            key={repo.id}
                            repo={repo}
                            isDark={isDark}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}

              {tab === "repos" && (
                <div className="space-y-3">
                  {data.repos.length > 0 ? (
                    <div className="grid grid-cols-1 @xl:grid-cols-2 @4xl:grid-cols-3 gap-2.5">
                      {data.repos.map((repo) => (
                        <RepoCard key={repo.id} repo={repo} isDark={isDark} />
                      ))}
                    </div>
                  ) : (
                    <div
                      className={`p-6 rounded-[12px] border text-center text-[12.5px] ${
                        isDark
                          ? "bg-[#1C1E25] border-white/[0.08] text-slate-400"
                          : "bg-white border-black/[0.06] text-slate-500"
                      }`}
                    >
                      Belum ada public repository yang ditampilkan.
                    </div>
                  )}

                  <div className="flex justify-center pt-1">
                    <a
                      href={`${ghProfile.htmlUrl}?tab=repositories`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`os-focus inline-flex items-center gap-1.5 px-3.5 min-h-[36px] py-1.5 rounded-[8px] text-[12px] font-semibold border transition-[background-color,transform] duration-150 active:scale-[0.97] ${
                        isDark
                          ? "bg-[#1C1E25] border-white/10 text-slate-200 hover:bg-[#252833]"
                          : "bg-white border-black/10 text-slate-800 hover:bg-slate-50"
                      }`}
                    >
                      <span>Lihat semua repository di GitHub</span>
                      <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}
            </>
          )}
          </div>
        </div>
      </div>
    </div>
  );
}
