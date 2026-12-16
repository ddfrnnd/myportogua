import { ThemeMode } from "@/types/os";

export type BrandIconKey =
  | "figma"
  | "framer"
  | "canva"
  | "html5"
  | "css3"
  | "notion"
  | "flutter"
  | "dart"
  | "git"
  | "github"
  | "unity"
  | "python"
  | "openai"
  | "nextjs"
  | "tailwindcss"
  | "clerk"
  | "vercel"
  | "netlify"
  | "linkedin"
  | "dribbble"
  | "instagram"
  | "construct2"
  | "svgl"
  | "react"
  | "typescript"
  | "laravel"
  | "fastapi"
  | "postgresql"
  | "redis"
  | "scikitlearn";

interface SvglsIconEntry {
  /** Local SVG path for light backgrounds (from public/svgs via sujjeee/svgls) */
  light?: string;
  /** Optional local SVG path for dark backgrounds; defaults to light if omitted */
  dark?: string;
  /** Brandfetch domain fallback used ONLY when an icon is not available in svgls */
  fallbackDomain?: string;
  /** Whether the SVG is full-bleed square (e.g. LinkedIn/Instagram/Canva) vs padded mark */
  fullBleed?: boolean;
  label: string;
  accent: string;
}

/**
 * Local SVG brand registry sourced via `npx svgls add ... -p public/svgs`
 * (https://github.com/sujjeee/svgls -> https://svgl.app).
 */
export const SVGLS_ICONS: Record<BrandIconKey, SvglsIconEntry> = {
  figma: {
    light: "/svgs/figma.svg",
    label: "Figma",
    accent: "#a855f7",
  },
  framer: {
    light: "/svgs/framer.svg",
    dark: "/svgs/framer_dark.svg",
    label: "Framer",
    accent: "#0ea5e9",
  },
  canva: {
    light: "/svgs/canva.svg",
    fullBleed: true,
    label: "Canva",
    accent: "#06b6d4",
  },
  html5: {
    light: "/svgs/html5.svg",
    label: "HTML 5",
    accent: "#E34F26",
  },
  css3: {
    light: "/svgs/css_old.svg",
    label: "CSS 3",
    accent: "#264DE4",
  },
  notion: {
    light: "/svgs/notion.svg",
    label: "Notion",
    accent: "#71717a",
  },
  flutter: {
    light: "/svgs/flutter.svg",
    label: "Flutter",
    accent: "#38bdf8",
  },
  dart: {
    light: "/svgs/dart.svg",
    label: "Dart",
    accent: "#0284c7",
  },
  git: {
    light: "/svgs/git.svg",
    label: "Git",
    accent: "#DE4C36",
  },
  github: {
    light: "/svgs/github_light.svg",
    dark: "/svgs/github_dark.svg",
    label: "GitHub",
    accent: "#181717",
  },
  unity: {
    light: "/svgs/unity.svg",
    dark: "/svgs/unity_dark.svg",
    label: "Unity",
    accent: "#64748b",
  },
  python: {
    light: "/svgs/python.svg",
    label: "Python",
    accent: "#eab308",
  },
  openai: {
    light: "/svgs/openai.svg",
    dark: "/svgs/openai_dark.svg",
    label: "ChatGPT",
    accent: "#10b981",
  },
  nextjs: {
    light: "/svgs/nextjs_icon_dark.svg",
    label: "Next.js",
    accent: "#18181b",
  },
  tailwindcss: {
    light: "/svgs/tailwindcss.svg",
    label: "Tailwind CSS",
    accent: "#38bdf8",
  },
  clerk: {
    light: "/svgs/clerk-icon-light.svg",
    dark: "/svgs/clerk-icon-dark.svg",
    label: "Clerk",
    accent: "#6c47ff",
  },
  vercel: {
    light: "/svgs/vercel.svg",
    dark: "/svgs/vercel_dark.svg",
    label: "Vercel",
    accent: "#18181b",
  },
  netlify: {
    light: "/svgs/netlify_light.svg",
    dark: "/svgs/netlify_dark.svg",
    label: "Netlify",
    accent: "#00c7b7",
  },
  linkedin: {
    light: "/svgs/linkedin.svg",
    fullBleed: true,
    label: "LinkedIn",
    accent: "#0A66C2",
  },
  dribbble: {
    light: "/svgs/dribbble.svg",
    label: "Dribbble",
    accent: "#EA4C89",
  },
  instagram: {
    light: "/svgs/instagram-icon.svg",
    fullBleed: true,
    label: "Instagram",
    accent: "#E1306C",
  },
  construct2: {
    fallbackDomain: "construct.net",
    fullBleed: true,
    label: "Construct 2",
    accent: "#10b981",
  },
  svgl: {
    light: "/svgs/svgl.svg",
    fullBleed: true,
    label: "SVGL",
    accent: "#18181b",
  },
  react: {
    light: "/svgs/react.svg",
    label: "React",
    accent: "#61DAFB",
  },
  typescript: {
    light: "/svgs/typescript.svg",
    label: "TypeScript",
    accent: "#3178C6",
  },
  laravel: {
    light: "/svgs/laravel.svg",
    label: "Laravel",
    accent: "#FF2D20",
  },
  fastapi: {
    light: "/svgs/fastapi.svg",
    label: "FastAPI",
    accent: "#009688",
  },
  postgresql: {
    light: "/svgs/postgresql.svg",
    label: "PostgreSQL",
    accent: "#4169E1",
  },
  redis: {
    light: "/svgs/redis.svg",
    label: "Redis",
    accent: "#FF4438",
  },
  scikitlearn: {
    light: "/svgs/scikitlearn.svg",
    label: "scikit-learn",
    accent: "#F7931E",
  },
};

export function extractDomain(raw?: string): string {
  if (!raw) return "";
  const trimmed = raw.trim();
  if (!trimmed) return "";
  try {
    const withProtocol = /^https?:\/\//i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;
    const host = new URL(withProtocol).hostname.toLowerCase().replace(/^www\./, "");
    return host.includes(".") ? host : "";
  } catch {
    const cleaned = trimmed
      .toLowerCase()
      .replace(/^https?:\/\//, "")
      .replace(/^www\./, "")
      .split("/")[0]
      .split("?")[0]
      .split("#")[0];
    return cleaned.includes(".") ? cleaned : "";
  }
}

const DOMAIN_TO_SVGL_KEY: Record<string, BrandIconKey> = {
  "svgl.app": "svgl",
  "figma.com": "figma",
  "framer.com": "framer",
  "canva.com": "canva",
  "notion.so": "notion",
  "notion.site": "notion",
  "flutter.dev": "flutter",
  "dart.dev": "dart",
  "git-scm.com": "git",
  "github.com": "github",
  "unity.com": "unity",
  "python.org": "python",
  "openai.com": "openai",
  "chatgpt.com": "openai",
  "nextjs.org": "nextjs",
  "tailwindcss.com": "tailwindcss",
  "clerk.com": "clerk",
  "vercel.com": "vercel",
  "netlify.com": "netlify",
  "linkedin.com": "linkedin",
  "dribbble.com": "dribbble",
  "instagram.com": "instagram",
  "react.dev": "react",
  "typescriptlang.org": "typescript",
  "laravel.com": "laravel",
  "fastapi.tiangolo.com": "fastapi",
  "postgresql.org": "postgresql",
  "redis.io": "redis",
  "scikit-learn.org": "scikitlearn",
};

/** Maps a reference URL/domain to a local SVGL icon key when an exact local SVG exists. */
export function findSvglKeyByDomain(domainOrUrl?: string): BrandIconKey | undefined {
  const domain = extractDomain(domainOrUrl);
  if (!domain) return undefined;
  return DOMAIN_TO_SVGL_KEY[domain];
}

export function buildFaviconFallbackUrl(domain: string, size = 128): string {
  const cleanDomain = extractDomain(domain);
  if (!cleanDomain) return "";
  const clamped = Math.min(256, Math.max(32, Math.round(size)));
  return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(cleanDomain)}&sz=${clamped}`;
}

export function getBrandfetchClientId(): string {
  return process.env.NEXT_PUBLIC_BRANDFETCH_CLIENT_ID?.trim() ?? "";
}

/**
 * Builds a Brandfetch Logo API CDN URL as fallback only for brands missing from svgls.
 * Must be hotlinked directly in the browser via custom next/image loader (never server-fetched).
 */
export function buildBrandfetchFallbackUrl(
  domain: string,
  size: number
): string {
  const clientId = getBrandfetchClientId();
  const cleanDomain = extractDomain(domain);

  if (!cleanDomain || !clientId) return "";

  const clamped = Math.min(2048, Math.max(16, Math.round(size)));
  return `https://cdn.brandfetch.io/domain/${encodeURIComponent(cleanDomain)}/w/${clamped}/h/${clamped}/fallback/404/icon?c=${encodeURIComponent(clientId)}`;
}

export function getSvglsIcon(
  key: BrandIconKey,
  theme: ThemeMode = "light"
): {
  src?: string;
  fallbackDomain?: string;
  fullBleed: boolean;
  label: string;
  accent: string;
} {
  const entry = SVGLS_ICONS[key];
  const src =
    theme === "dark" ? (entry.dark ?? entry.light) : (entry.light ?? entry.dark);

  return {
    src,
    fallbackDomain: entry.fallbackDomain,
    fullBleed: Boolean(entry.fullBleed),
    label: entry.label,
    accent: entry.accent,
  };
}

/** Lookup helper for service tool chips in AboutApp */
export const SERVICE_TOOL_BRAND_MAP: Record<
  string,
  { icon: BrandIconKey; label: string; accent: string }
> = {
  Figma: { icon: "figma", label: "Figma", accent: "#a855f7" },
  Framer: { icon: "framer", label: "Framer", accent: "#0ea5e9" },
  "HTML/CSS": { icon: "html5", label: "HTML 5", accent: "#E34F26" },
  Flutter: { icon: "flutter", label: "Flutter", accent: "#38bdf8" },
  Dart: { icon: "dart", label: "Dart", accent: "#0284c7" },
  Unity: { icon: "unity", label: "Unity", accent: "#64748b" },
  Python: { icon: "python", label: "Python", accent: "#eab308" },
  ChatGPT: { icon: "openai", label: "ChatGPT", accent: "#10b981" },
};
