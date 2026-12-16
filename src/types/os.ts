import { BrandIconKey } from "@/lib/svgls";

export type AppId =
  | "projects"
  | "about"
  | "terminal"
  | "resume"
  | "gallery"
  | "music"
  | "github"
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

export interface ProfileSocials {
  dribbble: string;
  instagram: string;
  linkedin: string;
  framer: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  focus: string;
}

export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  summary: string;
}

export interface ServiceItem {
  title: string;
  summary: string;
  tools: string[];
}

export interface ProfileData {
  name: string;
  shortName: string;
  role: string;
  tagline: string;
  bio: string;
  stackSummary: string;
  location: string;
  availability: string;
  portrait: string;
  email: string;
  resumeUrl?: string;
  spotifyUrl?: string;
  spotifyProfileUrl?: string;
  githubUsername?: string;
  socials: ProfileSocials;
  disciplines: string[];
  education: EducationItem[];
  experience: ExperienceItem[];
  services: ServiceItem[];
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
  category: string;
  client: string;
  duration: string;
  year: string;
  role: string;
  image: string;
  /** Optional additional screenshots/mockups displayed in project carousel & gallery */
  gallery?: string[];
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
  url?: string;
  image?: string;
  size: string;
  deletedAt: string;
  note: string;
  brandName: string;
  /** Optional SVGL icon override; omit to auto-resolve via SVGL / Brandfetch from url */
  icon?: BrandIconKey;
  accent: string;
}

export interface DesktopItemConfig {
  id: string;
  label: string;
  kind: "project" | "app";
  appId: AppId;
  projectId?: string;
  thumbnail?: string;
  iconKey?: "about" | "resume" | "terminal" | "music" | "gallery" | "github";
  /** Percentage positions on desktop viewport for balanced studio layout */
  xPct: number;
  yPct: number;
  badge?: string;
}

export interface PortfolioContent {
  profile: ProfileData;
  projects: ProjectItem[];
  stackTools: StackTool[];
  socialChannels: SocialChannel[];
  desktopItems: DesktopItemConfig[];
  trashIdeas: TrashIdeaItem[];
}

export type EmailDeliveryStatus = "sent" | "skipped" | "failed";

export type EmailProviderType = "resend" | "smtp" | "none";

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  scope: string;
  message: string;
  is_read: boolean;
  email_status: EmailDeliveryStatus;
  email_error: string | null;
  created_at: string;
}
