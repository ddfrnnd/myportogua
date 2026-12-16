"use client";

import React from "react";
import Image from "next/image";
import { isNextOptimizableImage } from "@/lib/image-utils";

interface ProjectImageProps {
  src: string;
  alt: string;
  sizes: string;
  fill?: boolean;
  eager?: boolean;
  priority?: boolean;
  quality?: number;
  draggable?: boolean;
  className?: string;
}

/**
 * Renders project artwork using Next.js Image optimization (AVIF/WebP) for local
 * & Supabase assets. Pass `fill` inside a fixed aspect-ratio parent for zero CLS.
 */
export default function ProjectImage({
  src,
  alt,
  sizes,
  fill = false,
  eager = false,
  priority = false,
  quality = 80,
  draggable = false,
  className = "block w-full h-auto",
}: ProjectImageProps) {
  if (isNextOptimizableImage(src)) {
    if (fill) {
      return (
        <Image
          src={src}
          alt={alt}
          fill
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
      className={fill ? `absolute inset-0 w-full h-full ${className}` : className}
    />
  );
}
