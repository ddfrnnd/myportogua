import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { DEFAULT_PORTFOLIO_CONTENT } from "@/data/portfolio";
import { SVGLS_ICONS, type BrandIconKey } from "@/lib/svgls";
import type {
  DesktopItemConfig,
  PortfolioContent,
  ProfileData,
  ProjectItem,
  SocialChannel,
  StackTool,
  TrashIdeaItem,
} from "@/types/os";

export const PORTFOLIO_TABLE = "portfolio_content";
export const PORTFOLIO_ROW_ID = "main";
export const PORTFOLIO_MEDIA_BUCKET = "portfolio-media";

const VALID_BRAND_KEYS = new Set<string>(Object.keys(SVGLS_ICONS));

function coerceBrandKey(value: unknown, fallback: BrandIconKey): BrandIconKey {
  if (typeof value === "string" && VALID_BRAND_KEYS.has(value)) {
    return value as BrandIconKey;
  }
  return fallback;
}

function asString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

function asStringArray(value: unknown, fallback: string[] = []): string[] {
  if (!Array.isArray(value)) return fallback;
  return value.filter((item): item is string => typeof item === "string");
}

function clampNumber(
  value: unknown,
  min: number,
  max: number,
  fallback: number
): number {
  const num = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(max, Math.max(min, num));
}

export function isSupabasePublicConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim()
  );
}

export function isSupabaseAdminConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() &&
      process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
  );
}

export function getSupabasePublicClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !key) return null;

  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export function getSupabaseAdminClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !key) return null;

  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export function normalizePortfolioContent(raw: unknown): PortfolioContent {
  if (!raw || typeof raw !== "object") {
    return structuredClone(DEFAULT_PORTFOLIO_CONTENT);
  }

  const input = raw as Partial<PortfolioContent>;
  const def = DEFAULT_PORTFOLIO_CONTENT;

  // 1. Social channels first so profile.socials can stay synced
  const socialChannels: SocialChannel[] = Array.isArray(input.socialChannels)
    ? input.socialChannels.map((ch, idx) => ({
        id: asString(ch?.id, `social-${idx + 1}`).trim() || `social-${idx + 1}`,
        label: asString(ch?.label, "Social"),
        handle: asString(ch?.handle, ""),
        href: asString(ch?.href, ""),
        icon: coerceBrandKey(ch?.icon, "framer"),
        accent: asString(ch?.accent, "#007aff"),
      }))
    : structuredClone(def.socialChannels);

  const rawProfile = (input.profile ?? {}) as Partial<ProfileData>;
  const rawSocials = rawProfile.socials ?? def.profile.socials;

  const findChannelHref = (id: string, fallback: string) => {
    const match = socialChannels.find(
      (c) => c.id.toLowerCase() === id || c.icon.toLowerCase() === id
    );
    return match?.href || fallback;
  };

  const profile: ProfileData = {
    name: asString(rawProfile.name, def.profile.name),
    shortName: asString(rawProfile.shortName, def.profile.shortName),
    role: asString(rawProfile.role, def.profile.role),
    tagline: asString(rawProfile.tagline, def.profile.tagline),
    bio: asString(rawProfile.bio, def.profile.bio),
    stackSummary: asString(rawProfile.stackSummary, def.profile.stackSummary),
    location: asString(rawProfile.location, def.profile.location),
    availability: asString(rawProfile.availability, def.profile.availability),
    portrait: asString(rawProfile.portrait, def.profile.portrait),
    email: asString(rawProfile.email, def.profile.email),
    resumeUrl: asString(rawProfile.resumeUrl, def.profile.resumeUrl ?? "").trim(),
    spotifyUrl: asString(rawProfile.spotifyUrl, def.profile.spotifyUrl ?? "").trim(),
    spotifyProfileUrl: asString(
      rawProfile.spotifyProfileUrl,
      def.profile.spotifyProfileUrl ?? ""
    ).trim(),
    githubUsername: asString(
      rawProfile.githubUsername,
      def.profile.githubUsername ?? "ddfrnnd"
    ),
    socials: {
      dribbble: findChannelHref(
        "dribbble",
        asString(rawSocials?.dribbble, def.profile.socials.dribbble)
      ),
      instagram: findChannelHref(
        "instagram",
        asString(rawSocials?.instagram, def.profile.socials.instagram)
      ),
      linkedin: findChannelHref(
        "linkedin",
        asString(rawSocials?.linkedin, def.profile.socials.linkedin)
      ),
      framer: findChannelHref(
        "framer",
        asString(rawSocials?.framer, def.profile.socials.framer)
      ),
    },
    disciplines: asStringArray(rawProfile.disciplines, def.profile.disciplines),
    education: Array.isArray(rawProfile.education)
      ? rawProfile.education.map((edu) => ({
          degree: asString(edu?.degree, ""),
          institution: asString(edu?.institution, ""),
          period: asString(edu?.period, ""),
          focus: asString(edu?.focus, ""),
        }))
      : structuredClone(def.profile.education),
    experience: Array.isArray(rawProfile.experience)
      ? rawProfile.experience.map((exp) => ({
          role: asString(exp?.role, ""),
          org: asString(exp?.org, ""),
          period: asString(exp?.period, ""),
          summary: asString(exp?.summary, ""),
        }))
      : structuredClone(def.profile.experience),
    services: Array.isArray(rawProfile.services)
      ? rawProfile.services.map((srv) => ({
          title: asString(srv?.title, ""),
          summary: asString(srv?.summary, ""),
          tools: asStringArray(srv?.tools, []),
        }))
      : structuredClone(def.profile.services),
  };

  // 2. Projects
  const projects: ProjectItem[] = Array.isArray(input.projects)
    ? input.projects.map((p, idx) => {
        const primaryImage =
          asString(p?.image, "/img/heal.png").trim() || "/img/heal.png";
        const normalizedGallery = Array.isArray(p?.gallery)
          ? Array.from(
              new Set(
                p.gallery
                  .filter((u): u is string => typeof u === "string")
                  .map((u) => u.trim())
                  .filter((u) => u.length > 0 && u !== primaryImage)
              )
            )
          : [];

        return {
          id:
            asString(p?.id, `project-${idx + 1}`)
              .trim()
              .toLowerCase()
              .replace(/[^a-z0-9-_]/g, "-") || `project-${idx + 1}`,
          shortName: asString(p?.shortName, "Project"),
          title: asString(p?.title, "Untitled Project"),
          subtitle: asString(p?.subtitle, ""),
          category: asString(p?.category, "Web Design"),
          client: asString(p?.client, ""),
          duration: asString(p?.duration, ""),
          year: asString(p?.year, new Date().getFullYear().toString()),
          role: asString(p?.role, ""),
          image: primaryImage,
          ...(normalizedGallery.length > 0 ? { gallery: normalizedGallery } : {}),
          accent: asString(p?.accent, "#0ea5e9"),
          liveUrl:
            typeof p?.liveUrl === "string" && p.liveUrl.trim()
              ? p.liveUrl.trim()
              : undefined,
          overview: asString(p?.overview, ""),
          approach: asString(p?.approach, ""),
          vision: asString(p?.vision, ""),
          challenges: asString(p?.challenges, ""),
          solution: asString(p?.solution, ""),
          features: Array.isArray(p?.features)
            ? p.features.map((f) => ({
                title: asString(f?.title, ""),
                detail: asString(f?.detail, ""),
              }))
            : [],
          tags: asStringArray(p?.tags, []),
          techStack: Array.isArray(p?.techStack)
            ? p.techStack.map((t) => ({
                name: asString(t?.name, ""),
                icon: coerceBrandKey(t?.icon, "figma"),
                role: asString(t?.role, ""),
                accent:
                  typeof t?.accent === "string" && t.accent.trim()
                    ? t.accent.trim()
                    : undefined,
              }))
            : [],
        };
      })
    : structuredClone(def.projects);

  // 3. Stack tools
  const stackTools: StackTool[] = Array.isArray(input.stackTools)
    ? input.stackTools.map((tool) => ({
        name: asString(tool?.name, "Tool"),
        role: asString(tool?.role, ""),
        category: tool?.category === "engineering" ? "engineering" : "design",
        description: asString(tool?.description, ""),
        accent: asString(tool?.accent, "#0ea5e9"),
        icon: coerceBrandKey(tool?.icon, "figma"),
        secondaryIcon:
          tool?.secondaryIcon && VALID_BRAND_KEYS.has(tool.secondaryIcon)
            ? (tool.secondaryIcon as BrandIconKey)
            : undefined,
      }))
    : structuredClone(def.stackTools);

  // 4. Desktop items
  const validAppIds = new Set([
    "projects",
    "about",
    "terminal",
    "resume",
    "gallery",
    "music",
    "github",
    "contact",
    "trash",
  ]);
  const validIconKeys = new Set([
    "about",
    "resume",
    "terminal",
    "music",
    "gallery",
    "github",
  ]);

  const desktopItems: DesktopItemConfig[] = Array.isArray(input.desktopItems)
    ? input.desktopItems.map((item, idx) => {
        const kind = item?.kind === "project" ? "project" : "app";
        const appId =
          typeof item?.appId === "string" && validAppIds.has(item.appId)
            ? (item.appId as DesktopItemConfig["appId"])
            : kind === "project"
              ? "projects"
              : "about";
        const projectId =
          kind === "project" && typeof item?.projectId === "string"
            ? item.projectId
            : undefined;
        const linkedProject = projectId
          ? projects.find((p) => p.id === projectId)
          : undefined;

        return {
          id: asString(item?.id, `desk-${idx + 1}`),
          label: asString(item?.label, linkedProject?.shortName || "Shortcut"),
          kind,
          appId,
          projectId,
          thumbnail:
            kind === "project"
              ? asString(item?.thumbnail, linkedProject?.image || "")
              : undefined,
          iconKey:
            kind === "app" &&
            typeof item?.iconKey === "string" &&
            validIconKeys.has(item.iconKey)
              ? (item.iconKey as DesktopItemConfig["iconKey"])
              : undefined,
          xPct: clampNumber(item?.xPct, 2, 92, 20),
          yPct: clampNumber(item?.yPct, 4, 82, 25),
          badge:
            typeof item?.badge === "string" && item.badge.trim()
              ? item.badge.trim()
              : undefined,
        };
      })
    : structuredClone(def.desktopItems);

  // 5. Trash ideas / Curated References
  const trashIdeas: TrashIdeaItem[] = Array.isArray(input.trashIdeas)
    ? input.trashIdeas.map((idea) => {
        const rawUrl = typeof idea?.url === "string" ? idea.url.trim() : "";
        const safeUrl = /^https?:\/\//i.test(rawUrl) ? rawUrl : undefined;
        const rawImage = typeof idea?.image === "string" ? idea.image.trim() : "";
        const safeImage =
          rawImage && (rawImage.startsWith("/") || /^https?:\/\//i.test(rawImage))
            ? rawImage
            : undefined;
        return {
          name: asString(idea?.name, "Untitled Reference"),
          type: asString(idea?.type, "UI & Web"),
          url: safeUrl,
          image: safeImage,
          size: asString(idea?.size, ""),
          deletedAt: asString(idea?.deletedAt, "Saved"),
          note: asString(idea?.note, ""),
          brandName: asString(idea?.brandName, "Design"),
          icon:
            typeof idea?.icon === "string" && VALID_BRAND_KEYS.has(idea.icon)
              ? (idea.icon as BrandIconKey)
              : undefined,
          accent: asString(idea?.accent, "#007aff"),
        };
      })
    : structuredClone(def.trashIdeas);

  return {
    profile,
    projects,
    stackTools,
    socialChannels,
    desktopItems,
    trashIdeas,
  };
}

export interface PortfolioFetchResult {
  content: PortfolioContent;
  source: "supabase" | "default";
  updatedAt: string | null;
  error?: string;
}

export async function getPortfolioContentWithMeta(): Promise<PortfolioFetchResult> {
  const client = getSupabaseAdminClient() ?? getSupabasePublicClient();
  if (!client) {
    return {
      content: structuredClone(DEFAULT_PORTFOLIO_CONTENT),
      source: "default",
      updatedAt: null,
    };
  }

  try {
    const { data, error } = await client
      .from(PORTFOLIO_TABLE)
      .select("data, updated_at")
      .eq("id", PORTFOLIO_ROW_ID)
      .maybeSingle();

    if (error) {
      return {
        content: structuredClone(DEFAULT_PORTFOLIO_CONTENT),
        source: "default",
        updatedAt: null,
        error: error.message,
      };
    }

    if (!data?.data) {
      return {
        content: structuredClone(DEFAULT_PORTFOLIO_CONTENT),
        source: "default",
        updatedAt: null,
      };
    }

    return {
      content: normalizePortfolioContent(data.data),
      source: "supabase",
      updatedAt: typeof data.updated_at === "string" ? data.updated_at : null,
    };
  } catch (err) {
    return {
      content: structuredClone(DEFAULT_PORTFOLIO_CONTENT),
      source: "default",
      updatedAt: null,
      error: err instanceof Error ? err.message : "Failed to load Supabase data",
    };
  }
}

export async function getPortfolioContent(): Promise<PortfolioContent> {
  const result = await getPortfolioContentWithMeta();
  return result.content;
}

export async function savePortfolioContent(
  rawContent: unknown
): Promise<{ content: PortfolioContent; updatedAt: string }> {
  const client = getSupabaseAdminClient();
  if (!client) {
    throw new Error(
      "Supabase belum dikonfigurasi. Isi NEXT_PUBLIC_SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY di .env.local."
    );
  }

  const normalized = normalizePortfolioContent(rawContent);

  const { data, error } = await client
    .from(PORTFOLIO_TABLE)
    .upsert(
      {
        id: PORTFOLIO_ROW_ID,
        data: normalized,
      },
      { onConflict: "id" }
    )
    .select("updated_at")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return {
    content: normalized,
    updatedAt:
      typeof data?.updated_at === "string"
        ? data.updated_at
        : new Date().toISOString(),
  };
}
