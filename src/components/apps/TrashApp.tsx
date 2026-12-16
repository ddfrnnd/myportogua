"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Bookmark,
  Camera,
  Cpu,
  Globe,
  Grid2x2,
  Layers,
  LayoutTemplate,
  Palette,
  PenTool,
  Puzzle,
  Search,
  Shapes,
  Shuffle,
  Smartphone,
  Sparkles,
  Stamp,
  Type,
  Wand2,
  X,
} from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { BIN_CATEGORY_META } from "@/data/binOfIdeas";
import { ThemeMode, TrashIdeaItem } from "@/types/os";
import { windowButtonClass } from "@/components/os/WindowUI";
import { ReferenceLogo } from "@/components/ui/BrandLogo";

interface TrashAppProps {
  theme: ThemeMode;
}

interface CategoryVisual {
  gradient: string;
  badgeText: string;
  Icon: React.ComponentType<{ size?: number; className?: string }>;
}

const CATEGORY_VISUALS: Record<string, CategoryVisual> = {
  "All in One": {
    gradient: "linear-gradient(135deg, #11131A 0%, #1F2433 55%, #0F172A 100%)",
    badgeText: "ALL",
    Icon: Grid2x2,
  },
  "Design System": {
    gradient: "linear-gradient(135deg, #38BDF8 0%, #6366F1 48%, #FB7185 100%)",
    badgeText: "UI Kit",
    Icon: Layers,
  },
  "Web Inspiration": {
    gradient: "linear-gradient(135deg, #1E1B4B 0%, #4338CA 55%, #0EA5E9 100%)",
    badgeText: "WEB",
    Icon: Globe,
  },
  Design: {
    gradient: "linear-gradient(135deg, #EC4899 0%, #8B5CF6 60%, #6366F1 100%)",
    badgeText: "UI",
    Icon: LayoutTemplate,
  },
  Fonts: {
    gradient: "linear-gradient(135deg, #18181B 0%, #3F3F46 60%, #71717A 100%)",
    badgeText: "Aa",
    Icon: Type,
  },
  Colors: {
    gradient: "linear-gradient(135deg, #F43F5E 0%, #F59E0B 42%, #10B981 75%, #3B82F6 100%)",
    badgeText: "RGB",
    Icon: Palette,
  },
  "Photo Assets": {
    gradient: "linear-gradient(135deg, #064E3B 0%, #059669 55%, #34D399 100%)",
    badgeText: "RAW",
    Icon: Camera,
  },
  Icons: {
    gradient: "linear-gradient(135deg, #F59E0B 0%, #EA580C 60%, #DC2626 100%)",
    badgeText: "SVG",
    Icon: Shapes,
  },
  Illustration: {
    gradient: "linear-gradient(135deg, #0F766E 0%, #14B8A6 55%, #38BDF8 100%)",
    badgeText: "ART",
    Icon: PenTool,
  },
  "App Inspiration": {
    gradient: "linear-gradient(135deg, #0369A1 0%, #0284C7 50%, #38BDF8 100%)",
    badgeText: "iOS",
    Icon: Smartphone,
  },
  Mockup: {
    gradient: "linear-gradient(135deg, #334155 0%, #475569 55%, #94A3B8 100%)",
    badgeText: "PSD",
    Icon: Sparkles,
  },
  "Logo/Brand": {
    gradient: "linear-gradient(135deg, #991B1B 0%, #EF4444 55%, #FB923C 100%)",
    badgeText: "ID",
    Icon: Stamp,
  },
  Interaction: {
    gradient: "linear-gradient(135deg, #4C1D95 0%, #7C3AED 55%, #C084FC 100%)",
    badgeText: "60fps",
    Icon: Wand2,
  },
  AI: {
    gradient: "linear-gradient(135deg, #1D4ED8 0%, #2563EB 50%, #06B6D4 100%)",
    badgeText: "AI",
    Icon: Cpu,
  },
  Extension: {
    gradient: "linear-gradient(135deg, #065F46 0%, #10B981 55%, #84CC16 100%)",
    badgeText: "EXT",
    Icon: Puzzle,
  },
};

const META_BY_LABEL = new Map(BIN_CATEGORY_META.map((m) => [m.label, m]));

function slugifyCategory(label: string): string {
  return label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function formatDisplayUrl(url?: string, fallback?: string): string {
  if (!url) return fallback || "";
  return url.trim();
}

function CategoryThumb({ category }: { category: string }) {
  const visual = CATEGORY_VISUALS[category] ?? {
    gradient: "linear-gradient(135deg, #334155 0%, #1E293B 100%)",
    badgeText: "REF",
    Icon: Bookmark,
  };
  const Icon = visual.Icon;

  return (
    <div
      aria-hidden="true"
      style={{ background: visual.gradient }}
      className="relative w-[78px] h-[48px] rounded-[8px] flex-shrink-0 overflow-hidden shadow-[0_4px_12px_-4px_rgba(15,23,42,0.35)] ring-1 ring-black/10 dark:ring-white/15 flex items-center justify-between px-2.5 select-none"
    >
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 80% 15%, rgba(255,255,255,0.75) 0%, transparent 55%)",
        }}
      />
      <span className="relative text-[10px] font-bold tracking-wide text-white/95 drop-shadow-[0_1px_2px_rgba(2,6,23,0.35)]">
        {visual.badgeText}
      </span>
      <span className="relative w-6 h-6 rounded-[6px] bg-white/18 backdrop-blur-xs border border-white/25 flex items-center justify-center text-white">
        <Icon size={13} />
      </span>
    </div>
  );
}

interface GroupedSection {
  id: string;
  label: string;
  heading: string;
  subtitle: string;
  items: TrashIdeaItem[];
}

let cachedTrashIdeas: TrashIdeaItem[] | null = null;
let inflightTrashIdeas: Promise<TrashIdeaItem[]> | null = null;

async function fetchBinIdeas(): Promise<TrashIdeaItem[]> {
  if (cachedTrashIdeas) return cachedTrashIdeas;
  if (!inflightTrashIdeas) {
    inflightTrashIdeas = fetch("/api/bin-ideas")
      .then(async (res) => {
        if (!res.ok) throw new Error("Failed to load bin ideas");
        const json = (await res.json()) as { trashIdeas?: TrashIdeaItem[] };
        const list = Array.isArray(json.trashIdeas) ? json.trashIdeas : [];
        cachedTrashIdeas = list;
        return list;
      })
      .finally(() => {
        inflightTrashIdeas = null;
      });
  }
  return inflightTrashIdeas;
}

export default function TrashApp({ theme }: TrashAppProps) {
  const { trashIdeas: contextIdeas } = usePortfolio();
  const [fetchedIdeas, setFetchedIdeas] = useState<TrashIdeaItem[] | null>(
    () => cachedTrashIdeas
  );

  useEffect(() => {
    if (contextIdeas.length > 0 || fetchedIdeas !== null) return;
    let cancelled = false;
    fetchBinIdeas()
      .then((items) => {
        if (!cancelled) setFetchedIdeas(items);
      })
      .catch(() => {
        if (!cancelled) setFetchedIdeas([]);
      });
    return () => {
      cancelled = true;
    };
  }, [contextIdeas.length, fetchedIdeas]);

  const loadingIdeas = contextIdeas.length === 0 && fetchedIdeas === null;
  const trashIdeas = useMemo(
    () => (contextIdeas.length > 0 ? contextIdeas : (fetchedIdeas ?? [])),
    [contextIdeas, fetchedIdeas]
  );
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("");
  const [spotlightKey, setSpotlightKey] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<Map<string, HTMLElement>>(new Map());
  const rowRefs = useRef<Map<string, HTMLElement>>(new Map());
  const isDark = theme === "dark";

  // Build ordered category list preserving BIN_CATEGORY_META order, then any custom categories from /admin
  const allGroups = useMemo<GroupedSection[]>(() => {
    const byCat = new Map<string, TrashIdeaItem[]>();
    for (const item of trashIdeas) {
      const cat = item.type.trim() || "Other";
      const list = byCat.get(cat);
      if (list) list.push(item);
      else byCat.set(cat, [item]);
    }

    const orderedLabels: string[] = [];
    for (const meta of BIN_CATEGORY_META) {
      if (byCat.has(meta.label)) orderedLabels.push(meta.label);
    }
    for (const key of byCat.keys()) {
      if (!orderedLabels.includes(key)) orderedLabels.push(key);
    }

    return orderedLabels.map((label) => {
      const meta = META_BY_LABEL.get(label);
      return {
        id: meta?.id || slugifyCategory(label),
        label,
        heading: meta?.heading || label.toUpperCase(),
        subtitle: meta?.subtitle || "Curated resources & references",
        items: byCat.get(label) ?? [],
      };
    });
  }, [trashIdeas]);

  const filteredGroups = useMemo<GroupedSection[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allGroups;
    return allGroups
      .map((group) => ({
        ...group,
        items: group.items.filter(
          (item) =>
            item.name.toLowerCase().includes(q) ||
            item.type.toLowerCase().includes(q) ||
            (item.url ?? "").toLowerCase().includes(q) ||
            item.size.toLowerCase().includes(q) ||
            item.note.toLowerCase().includes(q)
        ),
      }))
      .filter((group) => group.items.length > 0);
  }, [allGroups, query]);

  const totalShown = useMemo(
    () => filteredGroups.reduce((sum, g) => sum + g.items.length, 0),
    [filteredGroups]
  );

  const currentActive =
    activeCategory && filteredGroups.some((g) => g.label === activeCategory)
      ? activeCategory
      : filteredGroups[0]?.label ?? "";

  const scrollToCategory = useCallback((label: string) => {
    setActiveCategory(label);
    const el = sectionRefs.current.get(label);
    const container = scrollContainerRef.current;
    if (el && container) {
      const top = el.offsetTop - 16;
      container.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  }, []);

  const handleScroll = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container || filteredGroups.length === 0) return;
    const scrollTop = container.scrollTop + 44;
    let matched = filteredGroups[0].label;
    for (const group of filteredGroups) {
      const el = sectionRefs.current.get(group.label);
      if (el && el.offsetTop <= scrollTop) {
        matched = group.label;
      }
    }
    setActiveCategory((prev) => (prev === matched ? prev : matched));
  }, [filteredGroups]);

  const handleSurprisePick = () => {
    const flat: { item: TrashIdeaItem; key: string; category: string }[] = [];
    for (const group of filteredGroups) {
      group.items.forEach((item, idx) => {
        flat.push({ item, key: `${group.id}-${item.name}-${idx}`, category: group.label });
      });
    }
    if (flat.length === 0) return;
    const pool = flat.length > 1 ? flat.filter((f) => f.key !== spotlightKey) : flat;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    if (!picked) return;

    setSpotlightKey(picked.key);
    setActiveCategory(picked.category);
    const rowEl = rowRefs.current.get(picked.key);
    if (rowEl) {
      rowEl.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  if (loadingIdeas) {
    return (
      <div className="flex-1 min-h-0 px-2.5 pb-2.5 pt-2.5 lg:pt-0 flex flex-col">
        <div
          className={`flex-1 min-h-0 rounded-[10px] border p-4 space-y-3 animate-pulse ${
            isDark
              ? "bg-[#15161B] border-white/[0.08]"
              : "bg-[#F5F5F7] border-black/[0.07]"
          }`}
        >
          <div className="h-6 w-48 rounded-md bg-current/10" />
          <div className="grid grid-cols-1 @md:grid-cols-2 gap-3">
            <div className="h-20 rounded-[10px] bg-current/[0.06]" />
            <div className="h-20 rounded-[10px] bg-current/[0.06]" />
            <div className="h-20 rounded-[10px] bg-current/[0.06]" />
            <div className="h-20 rounded-[10px] bg-current/[0.06]" />
          </div>
        </div>
      </div>
    );
  }

  if (trashIdeas.length === 0) {
    return (
      <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-6 text-center gap-2">
        <Bookmark size={22} className="opacity-45" aria-hidden="true" />
        <p className="text-[13px] opacity-70">
          Belum ada referensi di Bin of Ideas. Tambahkan lewat /admin.
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1 min-h-0 px-2.5 pb-2.5 pt-2.5 lg:pt-0 flex flex-col">
      <div
        className={`flex-1 min-h-0 rounded-[10px] border flex flex-col @xl:flex-row overflow-hidden ${
          isDark ? "border-white/[0.08]" : "border-black/[0.07]"
        }`}
      >
      {/* Left Sidebar (Finder-style category index on desktop, horizontal strip on mobile) */}
      <aside
        aria-label="Reference categories"
        className={`flex-shrink-0 border-b @xl:border-b-0 @xl:border-r @xl:w-[206px] flex flex-col ${
          isDark
            ? "bg-[#16171E] border-white/[0.08]"
            : "bg-[#F2F2F7] border-black/[0.08]"
        }`}
      >
        <nav className="flex @xl:flex-col gap-1 p-2 overflow-x-auto @xl:overflow-x-hidden @xl:overflow-y-auto os-scroll">
          {allGroups.map((group) => {
            const visibleCount =
              filteredGroups.find((g) => g.label === group.label)?.items.length ?? 0;
            const isActive = currentActive === group.label;
            const disabled = query.trim().length > 0 && visibleCount === 0;

            return (
              <button
                key={group.id}
                type="button"
                disabled={disabled}
                onClick={() => scrollToCategory(group.label)}
                className={`os-focus flex items-center justify-between gap-2 px-2.5 min-h-[32px] py-1.5 rounded-[7px] text-[12px] font-medium whitespace-nowrap transition-[background-color,color,transform] duration-150 active:scale-[0.98] cursor-pointer flex-shrink-0 ${
                  disabled
                    ? "opacity-35 cursor-not-allowed"
                    : isActive
                      ? isDark
                        ? "bg-white/[0.14] text-white shadow-[0_1px_2px_rgba(2,6,23,0.28)]"
                        : "bg-white text-[#1D1D1F] shadow-[0_1px_3px_rgba(15,23,42,0.09)] ring-1 ring-black/[0.05]"
                      : isDark
                        ? "text-slate-300 hover:bg-white/[0.06] hover:text-white"
                        : "text-[#3A3A3C] hover:bg-black/[0.045] hover:text-[#1D1D1F]"
                }`}
              >
                <span className="truncate">{group.label}</span>
                <span
                  className={`tabular-nums min-w-[22px] h-[18px] px-1.5 rounded-full text-[10.5px] font-semibold inline-flex items-center justify-center flex-shrink-0 ${
                    isActive
                      ? isDark
                        ? "bg-white/20 text-white"
                        : "bg-[#E5E5EA] text-[#1D1D1F]"
                      : isDark
                        ? "bg-white/[0.08] text-slate-300"
                        : "bg-black/[0.07] text-[#52525B]"
                  }`}
                >
                  {query.trim() ? visibleCount : group.items.length}
                </span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Right Content Pane: Search Toolbar + Categorized Resource Directory */}
      <div
        className={`flex-1 min-w-0 min-h-0 flex flex-col ${
          isDark ? "bg-[#1C1D24]" : "bg-white"
        }`}
      >
        {/* Top Search & Quick Actions Bar */}
        <div
          className={`flex items-center justify-between gap-2.5 px-3.5 @3xl:px-5 py-2.5 border-b flex-shrink-0 ${
            isDark
              ? "border-white/[0.07] bg-[#191A21]/90"
              : "border-black/[0.06] bg-[#FAFAFC]/90"
          }`}
        >
          <div className="relative flex-1 max-w-sm">
            <Search
              size={13.5}
              aria-hidden="true"
              className={`absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none ${
                isDark ? "text-slate-400" : "text-slate-500"
              }`}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${trashIdeas.length} sites & categories…`}
              aria-label="Search references"
              className={`os-focus w-full pl-8 pr-8 py-1.5 rounded-[8px] text-[16px] lg:text-[12px] border outline-none transition-colors ${
                isDark
                  ? "bg-[#121319] border-white/10 text-white placeholder:text-slate-500 focus:border-[#0A84FF]"
                  : "bg-white border-black/10 text-[#1D1D1F] placeholder:text-slate-400 focus:border-[#007AFF]"
              }`}
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="os-focus absolute right-1 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded-md opacity-65 hover:opacity-100 transition-[opacity,transform] duration-150 active:scale-[0.95] cursor-pointer after:content-[''] after:absolute after:-inset-1"
              >
                <X size={13} aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <span
              className={`hidden @lg:inline text-[11px] tabular-nums ${
                isDark ? "text-slate-400" : "text-[#636366]"
              }`}
            >
              {query.trim()
                ? `${totalShown} / ${trashIdeas.length}`
                : `${allGroups.length} categories · ${trashIdeas.length} sites`}
            </span>
            <button
              type="button"
              onClick={handleSurprisePick}
              disabled={totalShown === 0}
              className={windowButtonClass("secondary", theme)}
            >
              <Shuffle size={12.5} aria-hidden="true" />
              <span className="hidden @md:inline">Random</span>
            </button>
          </div>
        </div>

        {/* Scrollable Category Sections */}
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="relative flex-1 min-h-0 overflow-y-auto os-scroll px-3.5 @3xl:px-6 py-4 @3xl:py-5 space-y-7"
        >
          {filteredGroups.length === 0 ? (
            <div className="py-14 text-center space-y-2.5">
              <p
                className={`text-[13px] font-medium ${
                  isDark ? "text-slate-300" : "text-[#48484A]"
                }`}
              >
                No sites match &ldquo;{query}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className={windowButtonClass("secondary", theme)}
              >
                Clear Search
              </button>
            </div>
          ) : (
            filteredGroups.map((group) => (
              <section
                key={group.id}
                id={`bin-${group.id}`}
                ref={(node) => {
                  if (node) sectionRefs.current.set(group.label, node);
                  else sectionRefs.current.delete(group.label);
                }}
                className="space-y-3 scroll-mt-4"
              >
                {/* Section Header: Visual Thumbnail + Bold Uppercase Title & Italic Subtitle */}
                <div className="flex items-center gap-3.5 pb-1">
                  <CategoryThumb category={group.label} />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h2 className="text-[13.5px] font-bold tracking-[0.015em] uppercase truncate">
                        {group.heading}
                      </h2>
                      <span
                        className={`tabular-nums text-[10.5px] font-semibold px-1.5 py-0.5 rounded-full ${
                          isDark
                            ? "bg-white/[0.08] text-slate-300"
                            : "bg-black/[0.05] text-[#636366]"
                        }`}
                      >
                        {group.items.length}
                      </span>
                    </div>
                    <p
                      className={`text-[12px] italic mt-0.5 truncate ${
                        isDark ? "text-slate-400" : "text-[#636366]"
                      }`}
                    >
                      {group.subtitle}
                    </p>
                  </div>
                </div>

                {/* 2-Column Scannable Link Rows */}
                <div
                  className={`divide-y rounded-[10px] border overflow-hidden ${
                    isDark
                      ? "divide-white/[0.05] border-white/[0.06] bg-[#16171E]/60"
                      : "divide-black/[0.045] border-black/[0.06] bg-[#FAFAFC]/60"
                  }`}
                >
                  {group.items.map((item, idx) => {
                    const rowKey = `${group.id}-${item.name}-${idx}`;
                    const isSpotlit = spotlightKey === rowKey;
                    const displayUrl = formatDisplayUrl(item.url, item.size);

                    const rowClasses = `os-focus group flex flex-col @lg:flex-row @lg:items-center gap-1 @lg:gap-4 px-3 py-2.5 @lg:py-2 transition-[background-color,transform] duration-150 active:scale-[0.995] ${
                      isSpotlit
                        ? isDark
                          ? "bg-[#0A84FF]/20 ring-1 ring-inset ring-[#0A84FF]/60"
                          : "bg-[#007AFF]/10 ring-1 ring-inset ring-[#007AFF]/40"
                        : isDark
                          ? "hover:bg-white/[0.05]"
                          : "hover:bg-black/[0.03]"
                    }`;

                    const rowContent = (
                      <>
                        {/* Left Column: Real SVGL/Brandfetch Icon + Italic Site Name */}
                        <div className="flex items-center gap-2.5 min-w-0 @lg:w-[40%] flex-shrink-0">
                          <ReferenceLogo
                            icon={item.icon}
                            url={item.url || item.size}
                            name={item.brandName || item.name}
                            size={20}
                            theme={theme}
                            accent={item.accent}
                            framed
                          />
                          <div className="min-w-0">
                            <span className="block text-[12.5px] italic font-medium tracking-[-0.01em] truncate">
                              {item.name}
                            </span>
                            {item.note && (
                              <span
                                className={`block text-[11px] truncate ${
                                  isDark ? "text-slate-400" : "text-[#636366]"
                                }`}
                              >
                                {item.note}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Right Column: Clean Clickable Blue URL */}
                        <div className="flex items-center justify-between gap-2 min-w-0 flex-1 pl-[30px] @lg:pl-0">
                          <span
                            className={`text-[12px] font-medium truncate group-hover:underline ${
                              isDark ? "text-[#4EA3FF]" : "text-[#0066CC]"
                            }`}
                          >
                            {displayUrl}
                          </span>
                          {item.url && (
                            <ArrowUpRight
                              size={13}
                              aria-hidden="true"
                              className={`flex-shrink-0 opacity-55 lg:opacity-0 lg:group-hover:opacity-85 transition-[opacity,transform] duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                                isDark ? "text-[#4EA3FF]" : "text-[#0066CC]"
                              }`}
                            />
                          )}
                        </div>
                      </>
                    );

                    if (item.url) {
                      return (
                        <a
                          key={rowKey}
                          ref={(node) => {
                            if (node) rowRefs.current.set(rowKey, node);
                            else rowRefs.current.delete(rowKey);
                          }}
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setSpotlightKey(rowKey)}
                          className={rowClasses}
                        >
                          {rowContent}
                        </a>
                      );
                    }

                    return (
                      <div
                        key={rowKey}
                        ref={(node) => {
                          if (node) rowRefs.current.set(rowKey, node);
                          else rowRefs.current.delete(rowKey);
                        }}
                        className={rowClasses}
                      >
                        {rowContent}
                      </div>
                    );
                  })}
                </div>
              </section>
            ))
          )}
        </div>
      </div>
      </div>
    </div>
  );
}
