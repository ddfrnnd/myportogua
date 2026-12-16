import type { DesktopItemConfig, ProjectItem } from "@/types/os";

export const DESKTOP_X_MIN = 2;
export const DESKTOP_X_MAX = 88;
export const DESKTOP_Y_MIN = 6;
export const DESKTOP_Y_MAX = 76;

/**
 * Curated safe slots framing the center studio portrait (x ~35%..58%, y ~18%..62%)
 * while staying clear of the top MenuBar and bottom Dock.
 */
const CANDIDATE_SLOTS: ReadonlyArray<{ xPct: number; yPct: number }> = [
  // Left wing (outer + inner columns)
  { xPct: 8, yPct: 12 },
  { xPct: 22, yPct: 14 },
  { xPct: 10, yPct: 26 },
  { xPct: 22, yPct: 30 },
  { xPct: 9, yPct: 42 },
  { xPct: 23, yPct: 45 },
  { xPct: 10, yPct: 58 },
  { xPct: 24, yPct: 60 },
  { xPct: 8, yPct: 71 },
  { xPct: 22, yPct: 72 },
  // Right wing (inner + outer columns)
  { xPct: 65, yPct: 14 },
  { xPct: 79, yPct: 12 },
  { xPct: 65, yPct: 29 },
  { xPct: 79, yPct: 26 },
  { xPct: 64, yPct: 44 },
  { xPct: 79, yPct: 42 },
  { xPct: 63, yPct: 59 },
  { xPct: 79, yPct: 57 },
  { xPct: 65, yPct: 72 },
  { xPct: 79, yPct: 71 },
  // Upper/lower wing shoulders (still clear of face center)
  { xPct: 34, yPct: 10 },
  { xPct: 58, yPct: 10 },
  { xPct: 34, yPct: 71 },
  { xPct: 58, yPct: 71 },
];

export function clampDesktopPosition(
  xPct: number,
  yPct: number
): { xPct: number; yPct: number } {
  return {
    xPct: Math.max(DESKTOP_X_MIN, Math.min(DESKTOP_X_MAX, Math.round(xPct))),
    yPct: Math.max(DESKTOP_Y_MIN, Math.min(DESKTOP_Y_MAX, Math.round(yPct))),
  };
}

/**
 * Finds the safest non-overlapping desktop slot outside the center portrait area.
 */
export function findOpenDesktopSlot(
  existingItems: DesktopItemConfig[],
  excludeIndex?: number
): { xPct: number; yPct: number } {
  const occupied = existingItems.filter((_, idx) => idx !== excludeIndex);

  if (occupied.length === 0) {
    return { xPct: 22, yPct: 29 };
  }

  let bestSlot = CANDIDATE_SLOTS[0];
  let bestMinDistance = -1;

  for (const slot of CANDIDATE_SLOTS) {
    let nearest = Number.POSITIVE_INFINITY;
    for (const item of occupied) {
      const dx = slot.xPct - item.xPct;
      const dy = (slot.yPct - item.yPct) * 0.9;
      const dist = Math.hypot(dx, dy);
      if (dist < nearest) nearest = dist;
    }

    if (nearest > bestMinDistance) {
      bestMinDistance = nearest;
      bestSlot = slot;
    }
  }

  return bestSlot;
}

export function createDesktopItemForProject(
  project: ProjectItem,
  existingItems: DesktopItemConfig[]
): DesktopItemConfig {
  const slot = findOpenDesktopSlot(existingItems);
  const baseId = `desk-${project.id || Date.now().toString(36)}`;
  const idExists = existingItems.some((item) => item.id === baseId);

  return {
    id: idExists ? `${baseId}-${Date.now().toString(36).slice(-3)}` : baseId,
    label: project.shortName.trim() || project.title.trim() || "Project",
    kind: "project",
    appId: "projects",
    projectId: project.id,
    thumbnail: project.image,
    xPct: slot.xPct,
    yPct: slot.yPct,
  };
}
