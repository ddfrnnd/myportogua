import { BrandIconKey } from "@/lib/svgls";

export type AppId =
  | "projects"
  | "about"
  | "terminal"
  | "resume"
  | "gallery"
  | "music"
  | "contact"
  | "trash";

export type ThemeMode = "dark" | "light";

export type WindowId = AppId | `project:${string}`;

export interface WindowState {
  id: WindowId;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  defaultPos: { x: number; y: number };
  defaultSize: { width: number; height: number };
}

export interface ProjectTechItem {
  name: string;
  icon: BrandIconKey;
  role: string;
  accent?: string;
}

export interface ProjectItem {
  id: string;
  shortName: string;
  title: string;
  subtitle: string;
  category: "Web Design" | "Mobile Design" | "2D Game";
  client: string;
  duration: string;
  year: string;
  role: string;
  image: string;
  accent: string;
  liveUrl?: string;
  overview: string;
  approach: string;
  vision: string;
  challenges: string;
  solution: string;
  features: { title: string; detail: string }[];
  tags: string[];
  techStack: ProjectTechItem[];
}

export interface StackTool {
  name: string;
  role: string;
  category: "design" | "engineering";
  description: string;
  accent: string;
  icon: BrandIconKey;
  secondaryIcon?: BrandIconKey;
}

export interface SocialChannel {
  id: string;
  label: string;
  handle: string;
  href: string;
  icon: BrandIconKey;
  accent: string;
}

export interface TrashIdeaItem {
  name: string;
  type: string;
  size: string;
  deletedAt: string;
  note: string;
  brandName: string;
  icon: BrandIconKey;
  accent: string;
}

export interface DesktopItemConfig {
  id: string;
  label: string;
  kind: "project" | "app";
  appId: AppId;
  projectId?: string;
  thumbnail?: string;
  iconKey?: "about" | "resume" | "terminal" | "music" | "gallery";
  /** Percentage positions on desktop viewport for balanced studio layout */
  xPct: number;
  yPct: number;
  badge?: string;
}
