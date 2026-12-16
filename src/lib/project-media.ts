import type { ProjectItem } from "@/types/os";

/**
 * Returns the deduplicated ordered list of all images for a project:
 * index 0 is always the primary cover (`project.image`), followed by any extra
 * images stored in `project.gallery`.
 */
export function getProjectImages(
  project: Pick<ProjectItem, "image" | "gallery">
): string[] {
  const result: string[] = [];
  const seen = new Set<string>();

  const pushUnique = (raw?: string) => {
    const clean = raw?.trim();
    if (!clean || seen.has(clean)) return;
    seen.add(clean);
    result.push(clean);
  };

  pushUnique(project.image);
  if (Array.isArray(project.gallery)) {
    for (const url of project.gallery) {
      pushUnique(url);
    }
  }

  return result;
}
