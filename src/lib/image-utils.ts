export function isNextOptimizableImage(src: string): boolean {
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

export function isPreblurredDefaultPortrait(src: string): boolean {
  return (
    !src ||
    src === "/img/foto-nanda-cutout.png" ||
    src.endsWith("/foto-nanda-cutout.png")
  );
}

/**
 * Returns an ultra-lightweight portrait URL for the StudioPortraitWallpaper:
 * - Default cutout -> static pre-blurred & feathered 11 KB WebP (zero runtime CSS blur/mask cost)
 * - Custom CMS portrait -> Next.js Image Optimization AVIF/WebP (w=640, q=75)
 */
export function getOptimizedPortraitUrl(src: string): string {
  if (isPreblurredDefaultPortrait(src)) {
    return "/img/foto-nanda-backdrop.webp";
  }
  if (isNextOptimizableImage(src)) {
    return `/_next/image?url=${encodeURIComponent(src)}&w=640&q=75`;
  }
  return src;
}
