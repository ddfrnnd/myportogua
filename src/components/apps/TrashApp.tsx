"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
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
import { WindowTabBar, windowButtonClass } from "@/components/os/WindowUI";
import { ReferenceLogo } from "@/components/ui/BrandLogo";

interface TrashAppProps {
  theme: ThemeMode;
}

const CATEGORY_ICONS: Record<
  string,
  React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>
> = {
  "All in One": Grid2x2,
  "Design System": Layers,
  "Web Inspiration": Globe,
  Design: LayoutTemplate,
  Fonts: Type,
  Colors: Palette,
  "Photo Assets": Camera,
  Icons: Shapes,
  Illustration: PenTool,
  "App Inspiration": Smartphone,
  Mockup: Sparkles,
  "Logo/Brand": Stamp,
  Interaction: Wand2,
  AI: Cpu,
  Extension: Puzzle,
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

function CategoryThumb({
  category,
  isDark,
}: {
  category: string;
  isDark: boolean;
}) {
  const Icon = CATEGORY_ICONS[category] ?? Bookmark;

  return (
    <div
      aria-hidden="true"
      className={`w-10 h-10 rounded-[10px] flex-shrink-0 border flex items-center justify-center select-none ${
        isDark
          ? "bg-[#1F212A] border-white/[0.1] text-slate-100 shadow-[0_1px_2px_rgba(2,6,23,0.45)]"
          : "bg-white border-slate-900/[0.08] text-[#1D1D1F] shadow-[0_1px_2px_rgba(15,23,42,0.06)]"
      }`}
    >
      <Icon size={18} strokeWidth={1.8} />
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

  const [activeTab, setActiveTab] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [spotlightKey, setSpotlightKey] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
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

  const effectiveTab =
    activeTab === "All" || allGroups.some((g) => g.label === activeTab)
      ? activeTab
      : "All";

  const categoryTabs = useMemo(
    () => [
      { id: "All", label: "All", badge: trashIdeas.length },
      ...allGroups.map((g) => ({
        id: g.label,
        label: g.label,
        badge: g.items.length,
      })),
    ],
    [allGroups, trashIdeas.length]
  );

  const trimmedQuery = query.trim().toLowerCase();

  // When searching, search across all categories automatically so results are never hidden behind another tab;
  // otherwise filter cleanly to the active tab (zero scroll-spy flicker, instant 60+ FPS switching).
  const visibleGroups = useMemo<GroupedSection[]>(() => {
    const base =
      trimmedQuery || effectiveTab === "All"
        ? allGroups
        : allGroups.filter((g) => g.label === effectiveTab);

    if (!trimmedQuery) return base;

    return base
      .map((group) => ({
        ...group,
        items: group.items.filter(
          (item) =>
            item.name.toLowerCase().includes(trimmedQuery) ||
            item.type.toLowerCase().includes(trimmedQuery) ||
            (item.url ?? "").toLowerCase().includes(trimmedQuery) ||
            item.size.toLowerCase().includes(trimmedQuery) ||
            item.note.toLowerCase().includes(trimmedQuery)
        ),
      }))
      .filter((group) => group.items.length > 0);
  }, [allGroups, effectiveTab, trimmedQuery]);

  const totalShown = useMemo(
    () => visibleGroups.reduce((sum, g) => sum + g.items.length, 0),
    [visibleGroups]
  );

  const handleSelectTab = (nextTab: string) => {
    setActiveTab(nextTab);
    if (query) setQuery("");
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  };

  const handleSurprisePick = () => {
    const flat: { item: TrashIdeaItem; key: string }[] = [];
    for (const group of visibleGroups) {
      group.items.forEach((item, idx) => {
        flat.push({ item, key: `${group.id}-${item.name}-${idx}` });
      });
    }
    if (flat.length === 0) return;
    const pool = flat.length > 1 ? flat.filter((f) => f.key !== spotlightKey) : flat;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    if (!picked) return;

    setSpotlightKey(picked.key);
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
    <div className="flex-1 min-h-0 flex flex-col">
      {/* Unified GPU Sliding Pill Category Tabs — identical to every other OS app */}
      <WindowTabBar
        tabs={categoryTabs}
        activeTab={effectiveTab}
        onSelect={handleSelectTab}
        theme={theme}
        layoutGroupId="trash"
      />

      {/* Inset Rounded Directory Frame (concentric with 20px window) */}
      <div className="flex-1 min-h-0 px-2.5 pb-2.5 flex flex-col">
        <div
          className={`flex-1 min-h-0 rounded-[10px] border flex flex-col overflow-hidden ${
            isDark
              ? "bg-[#15161B] border-white/[0.08]"
              : "bg-[#F5F5F7] border-black/[0.06]"
          }`}
        >
          {/* Search & Quick Actions Toolbar */}
          <div
            className={`flex items-center justify-between gap-2.5 px-3.5 @3xl:px-5 py-2.5 border-b flex-shrink-0 ${
              isDark
                ? "border-white/[0.07] bg-[#191A21]"
                : "border-black/[0.06] bg-white"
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
                    : "bg-[#F8F8FA] border-black/10 text-[#1D1D1F] placeholder:text-slate-400 focus:border-[#007AFF] focus:bg-white"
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
                {trimmedQuery
                  ? `${totalShown} / ${trashIdeas.length} matches`
                  : effectiveTab === "All"
                    ? `${allGroups.length} categories · ${trashIdeas.length} sites`
                    : `${totalShown} sites in ${effectiveTab}`}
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

          {/* Scrollable Categorized Resource Directory */}
          <div
            ref={scrollContainerRef}
            className="flex-1 min-h-0 overflow-y-auto overscroll-y-contain touch-pan-y os-scroll px-3.5 @3xl:px-6 py-4 @3xl:py-5"
          >
            <div
              key={`${effectiveTab}-${trimmedQuery ? "search" : "browse"}`}
              className="tab-panel-enter max-w-5xl mx-auto w-full space-y-6"
            >
              {visibleGroups.length === 0 ? (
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
                visibleGroups.map((group) => (
                  <section
                    key={group.id}
                    id={`bin-${group.id}`}
                    className={`${
                      effectiveTab === "All" && !trimmedQuery
                        ? "bin-section "
                        : ""
                    }space-y-3`}
                  >
                    {/* Section Header: Clean Monochrome Category Icon + Title & Subtitle */}
                    <div className="flex items-center gap-3 pb-0.5">
                      <CategoryThumb category={group.label} isDark={isDark} />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h2 className="text-[13px] font-bold tracking-[0.02em] uppercase truncate">
                            {group.heading}
                          </h2>
                          <span
                            className={`tabular-nums text-[10.5px] font-semibold px-1.5 py-0.5 rounded-full ${
                              isDark
                                ? "bg-white/[0.08] text-slate-300"
                                : "bg-slate-900/[0.06] text-[#636366]"
                            }`}
                          >
                            {group.items.length}
                          </span>
                        </div>
                        <p
                          className={`text-[12px] mt-0.5 truncate ${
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
                          ? "divide-white/[0.05] border-white/[0.07] bg-[#1C1D24]"
                          : "divide-black/[0.045] border-black/[0.06] bg-white"
                      }`}
                    >
                      {group.items.map((item, idx) => {
                        const rowKey = `${group.id}-${item.name}-${idx}`;
                        const isSpotlit = spotlightKey === rowKey;
                        const displayUrl = formatDisplayUrl(
                          item.url,
                          item.size
                        );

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
                                      isDark
                                        ? "text-slate-400"
                                        : "text-[#636366]"
                                    }`}
                                  >
                                    {item.note}
                                  </span>
                                )}
                              </div>
                            </div>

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
                                    isDark
                                      ? "text-[#4EA3FF]"
                                      : "text-[#0066CC]"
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
    </div>
  );
}
