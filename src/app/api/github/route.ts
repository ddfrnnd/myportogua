import { NextResponse } from "next/server";
import { getPortfolioContent } from "@/lib/supabase";

export const runtime = "nodejs";

export interface GitHubContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubRepoSummary {
  id: number;
  name: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
  isFork: boolean;
  topics: string[];
}

export interface GitHubProfilePayload {
  username: string;
  name: string;
  avatarUrl: string;
  htmlUrl: string;
  bio: string | null;
  company: string | null;
  location: string | null;
  blog: string | null;
  followers: number;
  following: number;
  publicRepos: number;
  createdAt: string;
}

export interface GitHubApiResponse {
  profile: GitHubProfilePayload;
  repos: GitHubRepoSummary[];
  contributions: {
    total: number;
    currentStreak: number;
    longestStreak: number;
    activeDays: number;
    days: GitHubContributionDay[];
    source: "github-html" | "jogruber-api" | "unavailable";
  };
}

const USERNAME_RE = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/;

function clampLevel(raw: number): 0 | 1 | 2 | 3 | 4 {
  if (raw <= 0 || !Number.isFinite(raw)) return 0;
  if (raw >= 4) return 4;
  return raw as 1 | 2 | 3;
}

function buildGitHubHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "DedeFernanda-Portfolio/1.0",
  };
  const token = process.env.GITHUB_TOKEN?.trim();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

function computeStreaks(days: GitHubContributionDay[]): {
  currentStreak: number;
  longestStreak: number;
  activeDays: number;
} {
  let longestStreak = 0;
  let running = 0;
  let activeDays = 0;

  for (const day of days) {
    if (day.count > 0 || day.level > 0) {
      activeDays += 1;
      running += 1;
      if (running > longestStreak) longestStreak = running;
    } else {
      running = 0;
    }
  }

  // Current streak counts backwards from today (allowing today to still be 0 if yesterday had commits)
  let currentStreak = 0;
  for (let i = days.length - 1; i >= 0; i -= 1) {
    const hasActivity = days[i].count > 0 || days[i].level > 0;
    if (hasActivity) {
      currentStreak += 1;
    } else if (i === days.length - 1) {
      continue;
    } else {
      break;
    }
  }

  return { currentStreak, longestStreak, activeDays };
}

async function fetchContributionsFromHtml(username: string): Promise<{
  total: number;
  days: GitHubContributionDay[];
} | null> {
  try {
    const res = await fetch(
      `https://github.com/users/${encodeURIComponent(username)}/contributions`,
      {
        headers: {
          "User-Agent": "DedeFernanda-Portfolio/1.0",
          Accept: "text/html",
        },
        next: { revalidate: 3600 },
      }
    );
    if (!res.ok) return null;

    const html = await res.text();

    // Map <tool-tip for="contribution-day-component-..."> count
    const tooltipCountById = new Map<string, number>();
    const tooltipRegex =
      /<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/g;
    let tipMatch: RegExpExecArray | null;
    while ((tipMatch = tooltipRegex.exec(html)) !== null) {
      const targetId = tipMatch[1];
      const text = tipMatch[2].replace(/<[^>]+>/g, "").trim();
      const numMatch = text.match(/^([\d,]+)\s+contributions?/i);
      if (numMatch) {
        tooltipCountById.set(
          targetId,
          parseInt(numMatch[1].replace(/,/g, ""), 10) || 0
        );
      } else if (/^No\s+contributions?/i.test(text)) {
        tooltipCountById.set(targetId, 0);
      }
    }

    // Parse every <td ... data-date="YYYY-MM-DD" ...> regardless of attribute order
    const days: GitHubContributionDay[] = [];
    const tdRegex = /<td\b[^>]*\bdata-date="(\d{4}-\d{2}-\d{2})"[^>]*>/g;
    let tdMatch: RegExpExecArray | null;
    while ((tdMatch = tdRegex.exec(html)) !== null) {
      const tag = tdMatch[0];
      const date = tdMatch[1];
      const levelMatch = tag.match(/\bdata-level="(\d+)"/);
      const idMatch = tag.match(/\bid="([^"]+)"/);

      const level = clampLevel(levelMatch ? parseInt(levelMatch[1], 10) : 0);
      const mappedCount = idMatch ? tooltipCountById.get(idMatch[1]) : undefined;
      const count =
        mappedCount !== undefined ? mappedCount : level > 0 ? level : 0;

      days.push({ date, count, level });
    }

    if (days.length === 0) return null;

    days.sort((a, b) => a.date.localeCompare(b.date));

    // Extract heading total ("123 contributions in the last year")
    const headingMatch = html.match(
      /([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i
    );
    const parsedHeadingTotal = headingMatch
      ? parseInt(headingMatch[1].replace(/,/g, ""), 10)
      : NaN;
    const summed = days.reduce((sum, d) => sum + d.count, 0);
    const total = Number.isFinite(parsedHeadingTotal)
      ? parsedHeadingTotal
      : summed;

    return { total, days };
  } catch {
    return null;
  }
}

async function fetchContributionsFallback(username: string): Promise<{
  total: number;
  days: GitHubContributionDay[];
} | null> {
  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
      {
        headers: { Accept: "application/json" },
        next: { revalidate: 3600 },
      }
    );
    if (!res.ok) return null;

    const json = (await res.json()) as {
      total?: { lastYear?: number };
      contributions?: Array<{ date?: string; count?: number; level?: number }>;
    };

    if (!Array.isArray(json.contributions) || json.contributions.length === 0) {
      return null;
    }

    const days: GitHubContributionDay[] = json.contributions
      .filter((d): d is { date: string; count: number; level: number } =>
        typeof d?.date === "string"
      )
      .map((d) => ({
        date: d.date,
        count: typeof d.count === "number" ? d.count : 0,
        level: clampLevel(typeof d.level === "number" ? d.level : 0),
      }))
      .sort((a, b) => a.date.localeCompare(b.date));

    const total =
      typeof json.total?.lastYear === "number"
        ? json.total.lastYear
        : days.reduce((sum, d) => sum + d.count, 0);

    return { total, days };
  } catch {
    return null;
  }
}

export async function GET() {
  // Always resolve the portfolio owner's configured GitHub username server-side
  // so this route cannot be abused as an open GitHub proxy for arbitrary users.
  let rawUsername = "ddfrnnd";
  try {
    const content = await getPortfolioContent();
    const configured = content.profile.githubUsername?.trim().replace(/^@/, "");
    if (configured) rawUsername = configured;
  } catch {
    rawUsername = "ddfrnnd";
  }

  if (!USERNAME_RE.test(rawUsername)) {
    return NextResponse.json(
      { error: "Username GitHub tidak valid." },
      { status: 400 }
    );
  }

  const headers = buildGitHubHeaders();

  try {
    const [profileRes, reposRes, htmlContrib] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(rawUsername)}`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(rawUsername)}/repos?sort=updated&per_page=10&type=owner`,
        {
          headers,
          next: { revalidate: 3600 },
        }
      ),
      fetchContributionsFromHtml(rawUsername),
    ]);

    if (profileRes.status === 404) {
      return NextResponse.json(
        { error: `Akun GitHub @${rawUsername} tidak ditemukan.` },
        { status: 404 }
      );
    }

    if (!profileRes.ok) {
      return NextResponse.json(
        {
          error:
            profileRes.status === 403
              ? "GitHub API rate limit tercapai sementara. Coba lagi beberapa menit lagi."
              : "Gagal mengambil profil GitHub.",
        },
        { status: profileRes.status }
      );
    }

    const rawProfile = (await profileRes.json()) as {
      login: string;
      name: string | null;
      avatar_url: string;
      html_url: string;
      bio: string | null;
      company: string | null;
      location: string | null;
      blog: string | null;
      followers: number;
      following: number;
      public_repos: number;
      created_at: string;
    };

    const rawRepos = reposRes.ok
      ? ((await reposRes.json()) as Array<{
          id: number;
          name: string;
          description: string | null;
          html_url: string;
          homepage: string | null;
          language: string | null;
          stargazers_count: number;
          forks_count: number;
          updated_at: string;
          fork: boolean;
          topics?: string[];
        }>)
      : [];

    const ownRepos = rawRepos.filter((r) => !r.fork);
    const chosenRepos = (ownRepos.length > 0 ? ownRepos : rawRepos).slice(0, 6);

    let contribData = htmlContrib;
    let contribSource: GitHubApiResponse["contributions"]["source"] =
      htmlContrib ? "github-html" : "unavailable";

    if (!contribData) {
      const fallback = await fetchContributionsFallback(rawUsername);
      if (fallback) {
        contribData = fallback;
        contribSource = "jogruber-api";
      }
    }

    const days = contribData?.days ?? [];
    const streaks = computeStreaks(days);

    const payload: GitHubApiResponse = {
      profile: {
        username: rawProfile.login,
        name: rawProfile.name || rawProfile.login,
        avatarUrl: rawProfile.avatar_url,
        htmlUrl: rawProfile.html_url,
        bio: rawProfile.bio,
        company: rawProfile.company,
        location: rawProfile.location,
        blog: rawProfile.blog,
        followers: rawProfile.followers ?? 0,
        following: rawProfile.following ?? 0,
        publicRepos: rawProfile.public_repos ?? 0,
        createdAt: rawProfile.created_at,
      },
      repos: chosenRepos.map((r) => ({
        id: r.id,
        name: r.name,
        description: r.description,
        htmlUrl: r.html_url,
        homepage: r.homepage,
        language: r.language,
        stars: r.stargazers_count ?? 0,
        forks: r.forks_count ?? 0,
        updatedAt: r.updated_at,
        isFork: Boolean(r.fork),
        topics: Array.isArray(r.topics) ? r.topics.slice(0, 3) : [],
      })),
      contributions: {
        total: contribData?.total ?? 0,
        currentStreak: streaks.currentStreak,
        longestStreak: streaks.longestStreak,
        activeDays: streaks.activeDays,
        days,
        source: contribSource,
      },
    };

    return NextResponse.json(payload, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=7200",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal terhubung ke GitHub. Coba lagi sebentar lagi." },
      { status: 502 }
    );
  }
}
