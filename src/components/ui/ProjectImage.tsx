"use client";

import React from "react";
import Image from "next/image";

interface ProjectImageProps {
  src: string;
  alt: string;
  sizes: string;
  eager?: boolean;
  priority?: boolean;
  quality?: number;
  draggable?: boolean;
  className?: string;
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
 * Renders project artwork at its natural aspect ratio without cropping or forced
 * letterboxing, using Next.js Image optimization for local & Supabase assets.
 */
export default function ProjectImage({
  src,
  alt,
  sizes,
  eager = false,
  priority = false,
  quality = 95,
  draggable = false,
  className = "block w-full h-auto",
}: ProjectImageProps) {
  if (isNextOptimizable(src)) {
    return (
      <Image
        src={src}
        alt={alt}
        width={0}
        height={0}
        sizes={sizes}
        quality={quality}
        priority={priority}
        loading={priority || eager ? "eager" : "lazy"}
        draggable={draggable}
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
      decoding="async"
      draggable={draggable}
      className={className}
    />
  );
}
