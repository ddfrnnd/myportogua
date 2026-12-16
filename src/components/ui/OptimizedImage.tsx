"use client";

import React from "react";
import Image from "next/image";

interface OptimizedImageProps {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  eager?: boolean;
  fetchPriority?: "high" | "low" | "auto";
  draggable?: boolean;
  quality?: number;
  ariaHidden?: boolean;
}

function isNextOptimizable(src: string): boolean {
  if (!src) return false;
  if (src.startsWith("/")) return true;
  try {
    const parsed = new URL(src);
    return (
      parsed.protocol === "https:" && parsed.hostname.endsWith(".supabase.co")
    );
  } catch {
    return false;
  }
}

/**
 * Uses Next.js Image optimization (AVIF/WebP + responsive resizing) for local and
 * Supabase Storage assets, with a safe native <img> fallback for external URLs.
 */
export default function OptimizedImage({
  src,
  alt,
  sizes,
  className = "",
  priority = false,
  eager = false,
  fetchPriority,
  draggable = false,
  quality = 85,
  ariaHidden = false,
}: OptimizedImageProps) {
  const resolvedFetchPriority = fetchPriority ?? (priority ? "high" : undefined);

  if (isNextOptimizable(src)) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        quality={quality}
        priority={priority}
        loading={priority || eager ? "eager" : "lazy"}
        fetchPriority={resolvedFetchPriority}
        draggable={draggable}
        aria-hidden={ariaHidden || undefined}
        className={className}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading={priority || eager ? "eager" : "lazy"}
      fetchPriority={resolvedFetchPriority}
      decoding="async"
      draggable={draggable}
      aria-hidden={ariaHidden || undefined}
      className={`w-full h-full ${className}`}
    />
  );
}
