import Link from "next/link";
import { preload } from "react-dom";
import DesktopOS from "@/components/os/DesktopOS";
import { PortfolioProvider } from "@/context/PortfolioContext";
import { getOptimizedPortraitUrl } from "@/lib/image-utils";
import { getPortfolioContentWithMeta } from "@/lib/supabase";

// Cached via ISR for instant Edge TTFB, and invalidated immediately by revalidatePath("/") on /admin save
export const revalidate = 3600;

const SITE_URL = "https://ddfrnnd.cv";

function toAbsoluteUrl(raw: string): string {
  if (!raw) return `${SITE_URL}/og-image.png`;
  if (/^https?:\/\//i.test(raw)) return raw;
  return `${SITE_URL}${raw.startsWith("/") ? "" : "/"}${raw}`;
}

export default async function Home() {
  const { content, updatedAt } = await getPortfolioContentWithMeta();
  const { profile, projects, stackTools, socialChannels } = content;

  const optimizedPortrait = getOptimizedPortraitUrl(profile.portrait);
  if (optimizedPortrait) {
    preload(optimizedPortrait, { as: "image", fetchPriority: "high" });
  }

  const sameAsSet = new Set<string>();
  for (const ch of socialChannels) {
    if (ch.href && /^https?:\/\//i.test(ch.href)) sameAsSet.add(ch.href);
  }
  if (profile.githubUsername) {
    const ghHandle = profile.githubUsername.replace(/^@/, "").trim();
    if (ghHandle) sameAsSet.add(`https://github.com/${ghHandle}`);
  }
  if (
    profile.spotifyProfileUrl &&
    /^https?:\/\//i.test(profile.spotifyProfileUrl)
  ) {
    sameAsSet.add(profile.spotifyProfileUrl);
  }

  const isDefaultCutout =
    !profile.portrait ||
    profile.portrait === "/img/foto-nanda-cutout.png" ||
    profile.portrait.endsWith("/foto-nanda-cutout.png");

  const portraitUrl = isDefaultCutout
    ? `${SITE_URL}/img/profile-square.jpg`
    : toAbsoluteUrl(profile.portrait);

  const primaryImageObject = {
    "@type": "ImageObject",
    "@id": `${SITE_URL}/#primaryimage`,
    url: portraitUrl,
    contentUrl: portraitUrl,
    ...(isDefaultCutout ? { width: 800, height: 800 } : {}),
    caption: `${profile.name} — ${profile.role}`,
  };

  const knowsAbout = Array.from(
    new Set([
      ...profile.disciplines,
      ...stackTools.map((tool) => tool.name).filter(Boolean),
    ])
  );

  const alumniOf = profile.education
    .filter((edu) => edu.institution.trim().length > 0)
    .map((edu) => ({
      "@type": "EducationalOrganization",
      name: edu.institution,
    }));

  const projectItems = projects.map((project, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    url: `${SITE_URL}/projects/${encodeURIComponent(project.id)}`,
    item: {
      "@type": "CreativeWork",
      name: project.title,
      alternateName: project.shortName,
      description: project.subtitle || project.overview,
      url: `${SITE_URL}/projects/${encodeURIComponent(project.id)}`,
      image: toAbsoluteUrl(project.image),
      dateCreated: project.year,
      genre: project.category,
      creator: { "@id": `${SITE_URL}/#person` },
    },
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: profile.name,
        alternateName: ["ddfrnnd", "ddfrnnd.cv", `${profile.name} Portfolio`],
        description: profile.tagline,
        inLanguage: ["en", "id"],
        publisher: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profilepage`,
        url: SITE_URL,
        name: `${profile.name} — ${profile.role}`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#person` },
        about: { "@id": `${SITE_URL}/#person` },
        primaryImageOfPage: { "@id": `${SITE_URL}/#primaryimage` },
        thumbnailUrl: portraitUrl,
        description: profile.tagline,
        ...(updatedAt ? { dateModified: updatedAt } : {}),
        inLanguage: ["en", "id"],
      },
      primaryImageObject,
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: profile.name,
        alternateName: [profile.shortName, `${profile.name} (${profile.shortName})`],
        url: SITE_URL,
        mainEntityOfPage: { "@id": `${SITE_URL}/#profilepage` },
        image: { "@id": `${SITE_URL}/#primaryimage` },
        jobTitle: profile.role,
        description: profile.bio || profile.tagline,
        email: profile.email ? `mailto:${profile.email}` : undefined,
        homeLocation: profile.location
          ? {
              "@type": "Place",
              name: profile.location,
            }
          : undefined,
        hasOccupation: {
          "@type": "Occupation",
          name: profile.role,
          occupationLocation: {
            "@type": "Country",
            name: "Indonesia",
          },
        },
        ...(alumniOf.length > 0 ? { alumniOf } : {}),
        knowsAbout,
        sameAs: Array.from(sameAsSet),
      },
      ...(projectItems.length > 0
        ? [
            {
              "@type": "ItemList",
              "@id": `${SITE_URL}/#projects`,
              name: `${profile.name} Selected Projects`,
              itemListElement: projectItems,
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {/* Accessible navigation links for screen readers & search crawlers to public SSR pages */}
      <nav aria-label="Portfolio directory" className="sr-only">
        <Link href="/about">About {profile.name}</Link>
        {projects.map((project) => (
          <Link
            key={project.id}
            href={`/projects/${encodeURIComponent(project.id)}`}
          >
            {project.title}
          </Link>
        ))}
      </nav>
      {/* Omit 54 KB Bin of Ideas directory from initial HTML; TrashApp fetches /api/bin-ideas on demand */}
      <PortfolioProvider initialData={{ ...content, trashIdeas: [] }}>
        <DesktopOS />
      </PortfolioProvider>
    </>
  );
}
