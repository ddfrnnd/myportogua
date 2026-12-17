import type { MetadataRoute } from "next";
import { getPortfolioContentWithMeta } from "@/lib/supabase";

export const revalidate = 3600;

const SITE_URL = "https://ddfrnnd.cv";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { content, updatedAt } = await getPortfolioContentWithMeta();
  const lastModified = updatedAt ? new Date(updatedAt) : new Date();

  const projectEntries: MetadataRoute.Sitemap = content.projects.map(
    (project) => ({
      url: `${SITE_URL}/projects/${encodeURIComponent(project.id)}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    })
  );

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...projectEntries,
  ];
}
