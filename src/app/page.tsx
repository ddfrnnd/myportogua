import { preload } from "react-dom";
import DesktopOS from "@/components/os/DesktopOS";
import { PortfolioProvider } from "@/context/PortfolioContext";
import { getOptimizedPortraitUrl } from "@/lib/image-utils";
import { getPortfolioContent } from "@/lib/supabase";

// Cached via ISR for instant Edge TTFB, and invalidated immediately by revalidatePath("/") on /admin save
export const revalidate = 3600;

const SITE_URL = "https://ddfrnnd.cv";

export default async function Home() {
  const content = await getPortfolioContent();
  const { profile, socialChannels } = content;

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

  const isDefaultCutout =
    !profile.portrait ||
    profile.portrait === "/img/foto-nanda-cutout.png" ||
    profile.portrait.endsWith("/foto-nanda-cutout.png");

  const portraitUrl = isDefaultCutout
    ? `${SITE_URL}/img/profile-square.jpg`
    : profile.portrait.startsWith("http")
      ? profile.portrait
      : `${SITE_URL}${profile.portrait.startsWith("/") ? "" : "/"}${profile.portrait}`;

  const primaryImageObject = {
    "@type": "ImageObject",
    "@id": `${SITE_URL}/#primaryimage`,
    url: portraitUrl,
    contentUrl: portraitUrl,
    ...(isDefaultCutout ? { width: 800, height: 800 } : {}),
    caption: `${profile.name} — ${profile.role}`,
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: `${profile.name} — Portfolio`,
        alternateName: "ddfrnnd.cv",
        description: profile.tagline,
        inLanguage: "en",
        publisher: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: `${profile.name} — Portfolio`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#person` },
        primaryImageOfPage: { "@id": `${SITE_URL}/#primaryimage` },
        thumbnailUrl: portraitUrl,
        description: profile.tagline,
        inLanguage: "en",
      },
      primaryImageObject,
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: profile.name,
        alternateName: profile.shortName,
        url: SITE_URL,
        image: { "@id": `${SITE_URL}/#primaryimage` },
        jobTitle: profile.role,
        description: profile.tagline,
        email: profile.email ? `mailto:${profile.email}` : undefined,
        homeLocation: profile.location
          ? {
              "@type": "Place",
              name: profile.location,
            }
          : undefined,
        knowsAbout: profile.disciplines,
        sameAs: Array.from(sameAsSet),
      },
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
      {/* Omit 54 KB Bin of Ideas directory from initial HTML; TrashApp fetches /api/bin-ideas on demand */}
      <PortfolioProvider initialData={{ ...content, trashIdeas: [] }}>
        <DesktopOS />
      </PortfolioProvider>
    </>
  );
}
