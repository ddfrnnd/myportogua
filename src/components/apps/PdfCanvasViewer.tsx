"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  ExternalLink,
  Loader2,
  Minus,
  Plus,
  RotateCcw,
} from "lucide-react";
import type { PDFDocumentProxy } from "pdfjs-dist/types/src/display/api";
import type { ThemeMode } from "@/types/os";

interface PdfCanvasViewerProps {
  url: string;
  title: string;
  theme: ThemeMode;
  openUrl: string;
}

interface PageLinkAnnotation {
  id: string;
  href: string;
  leftPct: number;
  topPct: number;
  widthPct: number;
  heightPct: number;
}

const MIN_ZOOM = 0.75;
const MAX_ZOOM = 2.0;
const ZOOM_STEP = 0.25;
const MAX_CANVAS_PIXELS = 6_000_000;

function isSafeExternalHref(raw: string | undefined): raw is string {
  if (!raw) return false;
  return /^(https?:\/\/|mailto:)/i.test(raw.trim());
}

interface PdfPageCanvasProps {
  pdf: PDFDocumentProxy;
  pageNumber: number;
  targetWidth: number;
  zoom: number;
  isDark: boolean;
  onVisible: (pageNumber: number) => void;
}

function PdfPageCanvas({
  pdf,
  pageNumber,
  targetWidth,
  zoom,
  isDark,
  onVisible,
}: PdfPageCanvasProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [links, setLinks] = useState<PageLinkAnnotation[]>([]);
  const [rendered, setRendered] = useState(false);

  // Track which page is currently most visible in the scroll viewport
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.45) {
            onVisible(pageNumber);
          }
        }
      },
      { threshold: [0.45, 0.7] }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [onVisible, pageNumber]);

  useEffect(() => {
    let cancelled = false;
    let activeRenderTask: { cancel: () => void; promise: Promise<void> } | null =
      null;

    const renderPage = async () => {
      const canvas = canvasRef.current;
      if (!canvas || targetWidth <= 0) return;

      try {
        const page = await pdf.getPage(pageNumber);
        if (cancelled) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const fitScale = targetWidth / Math.max(baseViewport.width, 1);
        const cssScale = fitScale * zoom;
        const viewport = page.getViewport({ scale: cssScale });

        const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
        const rawArea = viewport.width * viewport.height * dpr * dpr;
        const outputScale =
          rawArea > MAX_CANVAS_PIXELS
            ? Math.sqrt(
                MAX_CANVAS_PIXELS / Math.max(viewport.width * viewport.height, 1)
              )
            : dpr;

        const pixelW = Math.max(1, Math.floor(viewport.width * outputScale));
        const pixelH = Math.max(1, Math.floor(viewport.height * outputScale));

        canvas.width = pixelW;
        canvas.height = pixelH;
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        const renderTask = page.render({
          canvas,
          viewport,
          transform:
            outputScale !== 1
              ? [outputScale, 0, 0, outputScale, 0, 0]
              : undefined,
        });
        activeRenderTask = renderTask;
        await renderTask.promise;
        if (cancelled) return;

        setRendered(true);

        // Overlay tappable external/mailto hyperlinks extracted from PDF annotations
        try {
          const annots = (await page.getAnnotations({
            intent: "display",
          })) as Array<{
            id?: string;
            subtype?: string;
            url?: string;
            unsafeUrl?: string;
            rect?: number[];
          }>;
          if (cancelled) return;

          const parsedLinks: PageLinkAnnotation[] = [];
          for (let i = 0; i < annots.length; i += 1) {
            const annot = annots[i];
            const href = annot.url || annot.unsafeUrl;
            if (
              annot.subtype !== "Link" ||
              !isSafeExternalHref(href) ||
              !Array.isArray(annot.rect) ||
              annot.rect.length < 4
            ) {
              continue;
            }
            const [px1, py1] = viewport.convertToViewportPoint(
              annot.rect[0],
              annot.rect[1]
            ) as [number, number];
            const [px2, py2] = viewport.convertToViewportPoint(
              annot.rect[2],
              annot.rect[3]
            ) as [number, number];
            const x1 = Math.min(px1, px2);
            const x2 = Math.max(px1, px2);
            const y1 = Math.min(py1, py2);
            const y2 = Math.max(py1, py2);
            const leftPct = (x1 / viewport.width) * 100;
            const topPct = (y1 / viewport.height) * 100;
            const widthPct = ((x2 - x1) / viewport.width) * 100;
            const heightPct = ((y2 - y1) / viewport.height) * 100;

            if (widthPct > 0.2 && heightPct > 0.2) {
              parsedLinks.push({
                id: annot.id || `link-${pageNumber}-${i}`,
                href: href.trim(),
                leftPct,
                topPct,
                widthPct,
                heightPct,
              });
            }
          }
          setLinks(parsedLinks);
        } catch {
          // Ignore optional link annotation errors
        }
      } catch (err) {
        if (
          err &&
          typeof err === "object" &&
          "name" in err &&
          (err as { name?: string }).name === "RenderingCancelledException"
        ) {
          return;
        }
      }
    };

    void renderPage();

    return () => {
      cancelled = true;
      if (activeRenderTask) {
        try {
          activeRenderTask.cancel();
        } catch {
          // ignore
        }
      }
    };
  }, [pdf, pageNumber, targetWidth, zoom]);

  return (
    <div
      ref={wrapperRef}
      className={`relative mx-auto flex-shrink-0 rounded-[8px] overflow-hidden bg-white transition-opacity duration-200 ${
        rendered ? "opacity-100" : "opacity-60"
      } ${
        isDark
          ? "shadow-[0_12px_28px_-8px_rgba(2,6,23,0.72)] ring-1 ring-white/10"
          : "shadow-[0_2px_6px_rgba(15,23,42,0.08),0_12px_28px_-10px_rgba(15,23,42,0.16)] ring-1 ring-slate-900/[0.08]"
      }`}
    >
      <canvas
        ref={canvasRef}
        aria-label={`Halaman ${pageNumber}`}
        className="block"
      />

      {links.length > 0 && (
        <div className="absolute inset-0 pointer-events-none">
          {links.map((link) => (
            <a
              key={link.id}
              href={link.href}
              target={link.href.startsWith("mailto:") ? undefined : "_blank"}
              rel={
                link.href.startsWith("mailto:")
                  ? undefined
                  : "noopener noreferrer"
              }
              aria-label={link.href}
              style={{
                left: `${link.leftPct}%`,
                top: `${link.topPct}%`,
                width: `${link.widthPct}%`,
                height: `${link.heightPct}%`,
              }}
              className="pointer-events-auto absolute rounded-[3px] hover:bg-[#007AFF]/12 active:bg-[#007AFF]/20 transition-colors"
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function PdfCanvasViewer({
  url,
  title,
  theme,
  openUrl,
}: PdfCanvasViewerProps) {
  const isDark = theme === "dark";
  const scrollRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadNonce, setReloadNonce] = useState(0);

  // Measure available width via ResizeObserver (debounced for orientation flips)
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    let timer: number | null = null;
    const updateWidth = (w: number) => {
      const next = Math.max(240, Math.floor(w - 24));
      setContainerWidth((prev) => (Math.abs(prev - next) >= 4 ? next : prev));
    };

    updateWidth(el.clientWidth);

    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width;
      if (!width) return;
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(() => updateWidth(width), 100);
    });
    ro.observe(el);
    return () => {
      if (timer) window.clearTimeout(timer);
      ro.disconnect();
    };
  }, []);

  // Load PDF document via legacy PDF.js build for broad iOS Safari / Android WebView support
  useEffect(() => {
    let cancelled = false;
    let loadingTask: { destroy: () => Promise<void> } | null = null;

    const loadDocument = async () => {
      setLoading(true);
      setError(null);
      setPdfDoc(null);
      setNumPages(0);
      setCurrentPage(1);

      try {
        const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
        if (cancelled) return;

        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

        // Fetch once as ArrayBuffer from same-origin API (fast & avoids HTTP Range issues)
        const cleanUrl = url.split("#")[0];
        const res = await fetch(cleanUrl, { credentials: "same-origin" });
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const data = await res.arrayBuffer();
        if (cancelled) return;

        const task = pdfjs.getDocument({
          data: new Uint8Array(data),
        });
        loadingTask = task;

        const doc = await task.promise;
        if (cancelled) {
          void task.destroy();
          return;
        }

        setPdfDoc(doc);
        setNumPages(doc.numPages);
        setLoading(false);
      } catch {
        if (cancelled) return;
        setError("Gagal merender preview PDF di browser ini.");
        setLoading(false);
      }
    };

    void loadDocument();

    return () => {
      cancelled = true;
      if (loadingTask) {
        void loadingTask.destroy();
      }
    };
  }, [url, reloadNonce]);

  const handleVisiblePage = useCallback((pageNum: number) => {
    setCurrentPage(pageNum);
  }, []);

  const zoomOut = () =>
    setZoom((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))));
  const zoomIn = () =>
    setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))));
  const resetZoom = () => setZoom(1);

  return (
    <div
      aria-label={title}
      className="flex-1 min-h-0 flex flex-col overflow-hidden"
    >
      {/* Mobile Zoom & Page Toolbar */}
      <div
        className={`px-3 py-1.5 border-b flex items-center justify-between gap-2 flex-shrink-0 ${
          isDark
            ? "bg-[#191B22] border-white/[0.07]"
            : "bg-[#EFEFF4]/90 border-slate-900/[0.06]"
        }`}
      >
        <span
          className={`text-[11.5px] font-semibold tabular-nums ${
            isDark ? "text-slate-300" : "text-[#48484A]"
          }`}
        >
          {numPages > 0
            ? numPages === 1
              ? "1 Halaman"
              : `Hal. ${currentPage} / ${numPages}`
            : loading
              ? "Memuat..."
              : "Preview"}
        </span>

        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled={loading || zoom <= MIN_ZOOM}
            onClick={zoomOut}
            aria-label="Perkecil PDF"
            className={`os-focus w-8 h-8 rounded-[7px] flex items-center justify-center disabled:opacity-35 cursor-pointer transition-[background-color,transform] duration-150 active:scale-[0.93] ${
              isDark
                ? "text-slate-200 hover:bg-white/10"
                : "text-[#1D1D1F] hover:bg-slate-900/[0.07]"
            }`}
          >
            <Minus size={14} aria-hidden="true" />
          </button>

          <button
            type="button"
            disabled={loading}
            onClick={resetZoom}
            aria-label="Reset zoom ke pas layar"
            className={`os-focus min-h-[32px] px-2 rounded-[7px] text-[11.5px] font-semibold tabular-nums cursor-pointer transition-[background-color,transform] duration-150 active:scale-[0.95] ${
              isDark
                ? "text-slate-200 hover:bg-white/10"
                : "text-[#1D1D1F] hover:bg-slate-900/[0.07]"
            }`}
          >
            {Math.round(zoom * 100)}%
          </button>

          <button
            type="button"
            disabled={loading || zoom >= MAX_ZOOM}
            onClick={zoomIn}
            aria-label="Perbesar PDF"
            className={`os-focus w-8 h-8 rounded-[7px] flex items-center justify-center disabled:opacity-35 cursor-pointer transition-[background-color,transform] duration-150 active:scale-[0.93] ${
              isDark
                ? "text-slate-200 hover:bg-white/10"
                : "text-[#1D1D1F] hover:bg-slate-900/[0.07]"
            }`}
          >
            <Plus size={14} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Scrollable Rendered Pages Viewport */}
      <div
        ref={scrollRef}
        className={`relative flex-1 min-h-0 os-scroll overscroll-contain ${
          zoom > 1
            ? "overflow-auto touch-pan-x touch-pan-y"
            : "overflow-y-auto overflow-x-hidden touch-pan-y"
        } ${isDark ? "bg-[#111217]" : "bg-[#E5E7EC]"}`}
      >
        {loading && (
          <div
            className={`absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 text-[12px] ${
              isDark ? "text-slate-300" : "text-slate-600"
            }`}
          >
            <Loader2
              size={20}
              aria-hidden="true"
              className="animate-spin text-[#007AFF]"
            />
            <span>Merender halaman Resume.pdf…</span>
          </div>
        )}

        {error && !loading && (
          <div className="h-full min-h-[260px] flex flex-col items-center justify-center text-center p-6 gap-3">
            <div
              className={`w-11 h-11 rounded-2xl flex items-center justify-center ${
                isDark
                  ? "bg-amber-500/15 text-amber-300"
                  : "bg-amber-100 text-amber-700"
              }`}
            >
              <AlertTriangle size={20} aria-hidden="true" />
            </div>
            <div className="space-y-1 max-w-xs">
              <p className="text-[13.5px] font-semibold">{error}</p>
              <p
                className={`text-[12px] leading-relaxed ${
                  isDark ? "text-slate-400" : "text-[#636366]"
                }`}
              >
                Coba muat ulang atau buka langsung di tab baru / unduh PDF.
              </p>
            </div>
            <div className="flex items-center gap-2 flex-wrap justify-center">
              <button
                type="button"
                onClick={() => setReloadNonce((n) => n + 1)}
                className="os-focus inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 rounded-[9px] text-[12px] font-semibold bg-[#007AFF] hover:bg-[#006BE0] text-white cursor-pointer transition-[background-color,transform] duration-150 active:scale-[0.97]"
              >
                <RotateCcw size={13} aria-hidden="true" />
                <span>Coba Lagi</span>
              </button>
              <a
                href={openUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`os-focus inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 rounded-[9px] text-[12px] font-semibold border transition-colors ${
                  isDark
                    ? "bg-[#23252E] border-white/10 text-slate-100"
                    : "bg-white border-slate-900/10 text-[#1D1D1F]"
                }`}
              >
                <ExternalLink size={13} aria-hidden="true" />
                <span>Buka Tab Baru</span>
              </a>
            </div>
          </div>
        )}

        {pdfDoc && numPages > 0 && containerWidth > 0 && (
          <div className="p-3 flex flex-col items-center gap-3 min-w-fit">
            {Array.from({ length: numPages }, (_, idx) => (
              <PdfPageCanvas
                key={idx + 1}
                pdf={pdfDoc}
                pageNumber={idx + 1}
                targetWidth={containerWidth}
                zoom={zoom}
                isDark={isDark}
                onVisible={handleVisiblePage}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
