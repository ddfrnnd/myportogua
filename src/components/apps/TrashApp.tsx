"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Bookmark,
  ExternalLink,
  Search,
  Shuffle,
  X,
} from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { ThemeMode, TrashIdeaItem } from "@/types/os";
import { WindowTabBar, windowButtonClass } from "@/components/os/WindowUI";
import { BrandLogo } from "@/components/ui/BrandLogo";
import OptimizedImage from "@/components/ui/OptimizedImage";

interface TrashAppProps {
  theme: ThemeMode;
}

function extractHostname(url: string | undefined, fallback: string): string {
  if (url) {
    try {
      return new URL(url).hostname.replace(/^www\./i, "");
    } catch {
      // ignore invalid URL
    }
  }
  return fallback;
}

export default function TrashApp({ theme }: TrashAppProps) {
  const { trashIdeas } = usePortfolio();
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [spotlightKey, setSpotlightKey] = useState<string | null>(null);
  const cardRefs = useRef<Map<string, HTMLElement>>(new Map());
  const isDark = theme === "dark";

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(trashIdeas.map((item) => item.type.trim()).filter(Boolean))
    );
    return ["All", ...unique];
  }, [trashIdeas]);

  const activeCategory = categories.includes(category) ? category : "All";

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return trashIdeas.filter((item) => {
      if (activeCategory !== "All" && item.type.trim() !== activeCategory) {
        return false;
      }
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q) ||
        item.note.toLowerCase().includes(q) ||
        item.deletedAt.toLowerCase().includes(q) ||
        (item.url ?? "").toLowerCase().includes(q)
      );
    });
  }, [trashIdeas, activeCategory, query]);

  const spotlightItem: TrashIdeaItem | undefined = useMemo(() => {
    if (!spotlightKey) return undefined;
    return filtered.find((item, idx) => `${item.name}-${idx}` === spotlightKey);
  }, [filtered, spotlightKey]);

  const handleSurprisePick = () => {
    if (filtered.length === 0) return;
    const pool =
      filtered.length > 1
        ? filtered
            .map((item, idx) => ({ item, key: `${item.name}-${idx}` }))
            .filter((entry) => entry.key !== spotlightKey)
        : [{ item: filtered[0], key: `${filtered[0].name}-0` }];
    const picked = pool[Math.floor(Math.random() * pool.length)];
    if (!picked) return;
    setSpotlightKey(picked.key);
    const el = cardRefs.current.get(picked.key);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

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
      {/* Category Filter Pill Tabs */}
      <WindowTabBar
        tabs={categories.map((cat) => ({ id: cat, label: cat }))}
        activeTab={activeCategory}
        onSelect={(next) => {
          setCategory(next);
          setSpotlightKey(null);
        }}
        theme={theme}
        layoutGroupId="ideas-bin"
      />

      {/* Inset Rounded Reference Vault */}
      <div className="flex-1 min-h-0 px-2.5 pb-2.5 flex flex-col">
        <div
          className={`flex-1 min-h-0 rounded-[10px] overflow-y-auto os-scroll border p-3.5 @3xl:p-5 ${
            isDark
              ? "bg-[#15161B] border-white/[0.08]"
              : "bg-[#F5F5F7] border-black/[0.06]"
          }`}
        >
          <div className="max-w-5xl mx-auto w-full space-y-4">
            {/* Header & Search */}
            <div className="flex flex-col @xl:flex-row @xl:items-center justify-between gap-2.5">
              <div className="min-w-0">
                <p className="text-[13.5px] font-semibold tracking-[-0.015em]">
                  Curated References &amp; Design Bookmarks
                </p>
                <p
                  className={`text-[12px] mt-0.5 ${
                    isDark ? "text-slate-400" : "text-[#636366]"
                  }`}
                >
                  Websites, UI libraries, motion studies, and tools I keep saved for inspiration.
                </p>
              </div>

              <div className="relative w-full @xl:w-56 flex-shrink-0">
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
                  placeholder="Search references…"
                  aria-label="Search references"
                  className={`os-focus w-full pl-8 pr-7 py-1.5 rounded-[8px] text-[16px] md:text-[12px] border outline-none transition-colors ${
                    isDark
                      ? "bg-[#1C1D24] border-white/10 text-white placeholder:text-slate-500 focus:border-[#007AFF]"
                      : "bg-white border-black/10 text-[#1D1D1F] placeholder:text-slate-400 focus:border-[#007AFF]"
                  }`}
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="os-focus absolute right-2 top-1/2 -translate-y-1/2 p-0.5 rounded opacity-65 hover:opacity-100 cursor-pointer"
                  >
                    <X size={12} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {/* Curated Reference Grid */}
            {filtered.length === 0 ? (
              <div
                className={`rounded-[12px] border p-8 text-center space-y-2 ${
                  isDark
                    ? "bg-[#1B1C22] border-white/[0.07] text-slate-400"
                    : "bg-white border-black/[0.06] text-[#636366]"
                }`}
              >
                <p className="text-[13px] font-medium">
                  No references match &ldquo;{query}&rdquo;
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setCategory("All");
                  }}
                  className={windowButtonClass("secondary", theme)}
                >
                  Reset Filter
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 @lg:grid-cols-2 @4xl:grid-cols-3 gap-3">
                {filtered.map((item, idx) => {
                  const itemKey = `${item.name}-${idx}`;
                  const isSpotlit = spotlightKey === itemKey;
                  const host = extractHostname(item.url, item.size);

                  const cardClasses = `os-focus group rounded-[12px] border overflow-hidden flex flex-col justify-between text-left transition-[transform,border-color,box-shadow] duration-150 active:scale-[0.985] ${
                    isSpotlit
                      ? "ring-2 ring-[#007AFF] border-[#007AFF]/60"
                      : isDark
                        ? "border-white/[0.08] hover:border-white/22"
                        : "border-black/[0.07] hover:border-black/20"
                  } ${
                    isDark
                      ? "bg-[#1B1C23] shadow-[0_8px_20px_-10px_rgba(2,6,23,0.7)]"
                      : "bg-white shadow-[0_6px_18px_-10px_rgba(15,23,42,0.12)]"
                  }`;

                  const cardBody = (
                    <>
                      {item.image && (
                        <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900/10 border-b border-black/[0.05] dark:border-white/[0.06]">
                          <OptimizedImage
                            src={item.image}
                            alt={item.name}
                            sizes="(max-width: 768px) 92vw, 280px"
                            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </div>
                      )}

                      <div className="p-3.5 flex-1 flex flex-col justify-between gap-2.5">
                        <div className="space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div
                                className="w-8 h-8 rounded-[9px] flex items-center justify-center flex-shrink-0 border"
                                style={{
                                  backgroundColor: `${item.accent}18`,
                                  borderColor: `${item.accent}33`,
                                }}
                              >
                                <BrandLogo
                                  icon={item.icon}
                                  name={item.brandName || item.name}
                                  size={18}
                                  theme={theme}
                                  accent={item.accent}
                                  framed={false}
                                />
                              </div>
                              <div className="min-w-0">
                                <p className="text-[13px] font-semibold tracking-[-0.015em] truncate">
                                  {item.name}
                                </p>
                                {host && (
                                  <p
                                    className={`text-[11px] font-mono truncate ${
                                      isDark ? "text-slate-400" : "text-[#636366]"
                                    }`}
                                  >
                                    {host}
                                  </p>
                                )}
                              </div>
                            </div>

                            {item.url && (
                              <span
                                aria-hidden="true"
                                className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                                  isDark
                                    ? "bg-white/[0.06] text-slate-300 group-hover:text-white"
                                    : "bg-black/[0.04] text-slate-600 group-hover:text-slate-950"
                                }`}
                              >
                                <ArrowUpRight size={13} />
                              </span>
                            )}
                          </div>

                          {item.note && (
                            <p
                              className={`text-[12px] leading-relaxed line-clamp-3 ${
                                isDark ? "text-slate-300" : "text-[#48484A]"
                              }`}
                            >
                              {item.note}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5 flex-wrap pt-1">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10.5px] font-semibold ${
                              isDark
                                ? "bg-white/[0.08] text-slate-200"
                                : "bg-black/[0.05] text-[#3A3A3C]"
                            }`}
                          >
                            {item.type}
                          </span>
                          {item.deletedAt && (
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10.5px] font-medium ${
                                isDark
                                  ? "text-slate-400 bg-white/[0.04]"
                                  : "text-[#636366] bg-black/[0.03]"
                              }`}
                            >
                              {item.deletedAt}
                            </span>
                          )}
                        </div>
                      </div>
                    </>
                  );

                  if (item.url) {
                    return (
                      <a
                        key={itemKey}
                        ref={(node) => {
                          if (node) cardRefs.current.set(itemKey, node);
                          else cardRefs.current.delete(itemKey);
                        }}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setSpotlightKey(itemKey)}
                        className={cardClasses}
                      >
                        {cardBody}
                      </a>
                    );
                  }

                  return (
                    <article
                      key={itemKey}
                      ref={(node) => {
                        if (node) cardRefs.current.set(itemKey, node);
                        else cardRefs.current.delete(itemKey);
                      }}
                      className={cardClasses}
                    >
                      {cardBody}
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Bottom-Right Action Row */}
        <div className="pt-2.5 flex items-center justify-between gap-3 flex-wrap">
          <span
            className={`tabular-nums text-[11.5px] ${
              isDark ? "text-slate-400" : "text-[#636366]"
            }`}
          >
            {filtered.length === trashIdeas.length
              ? `${trashIdeas.length} curated references`
              : `Showing ${filtered.length} of ${trashIdeas.length} references`}
          </span>

          <div className="flex items-center gap-2">
            {spotlightItem?.url && (
              <a
                href={spotlightItem.url}
                target="_blank"
                rel="noopener noreferrer"
                className={windowButtonClass("primary", theme)}
              >
                <span>Open {spotlightItem.name}</span>
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              onClick={handleSurprisePick}
              disabled={filtered.length === 0}
              className={windowButtonClass("secondary", theme)}
            >
              <Shuffle size={13} aria-hidden="true" />
              <span>Surprise Me</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
