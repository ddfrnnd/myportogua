import DesktopOS from "@/components/os/DesktopOS";
import { PortfolioProvider } from "@/context/PortfolioContext";
import { getPortfolioContent } from "@/lib/supabase";

// Cached via ISR for instant Edge TTFB, and invalidated immediately by revalidatePath("/") on /admin save
export const revalidate = 3600;

const SITE_URL = "https://ddfrnnd.cv";

export default async function Home() {
  const content = await getPortfolioContent();
  const { profile, socialChannels } = content;

  const sameAsSet = new Set<string>();
  for (const ch of socialChannels) {
    if (ch.href && /^https?:\/\//i.test(ch.href)) sameAsSet.add(ch.href);
  }
  if (profile.githubUsername) {
    const ghHandle = profile.githubUsername.replace(/^@/, "").trim();
    if (ghHandle) sameAsSet.add(`https://github.com/${ghHandle}`);
  }

  const portraitUrl = profile.portrait.startsWith("http")
    ? profile.portrait
    : `${SITE_URL}${profile.portrait.startsWith("/") ? "" : "/"}${profile.portrait}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: `${profile.name} — Portfolio`,
        description: profile.tagline,
        inLanguage: "en",
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: profile.name,
        alternateName: profile.shortName,
        url: SITE_URL,
        image: portraitUrl,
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
      <PortfolioProvider initialData={content}>
        <DesktopOS />
      </PortfolioProvider>
    </>
  );
}
