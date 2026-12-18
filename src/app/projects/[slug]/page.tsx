import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, ExternalLink } from "lucide-react";
import ProjectImage from "@/components/ui/ProjectImage";
import { getProjectImages } from "@/lib/project-media";
import { getPortfolioContent } from "@/lib/supabase";

export const revalidate = 3600;
export const dynamicParams = true;

const SITE_URL = "https://ddfrnnd.cv";

function toAbsoluteUrl(raw: string): string {
  if (!raw) return `${SITE_URL}/og-image.png`;
  if (/^https?:\/\//i.test(raw)) return raw;
  return `${SITE_URL}${raw.startsWith("/") ? "" : "/"}${raw}`;
}

export async function generateStaticParams() {
  const content = await getPortfolioContent();
  return content.projects.map((project) => ({
    slug: project.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const { profile, projects } = await getPortfolioContent();
  const project = projects.find((p) => p.id === decodedSlug);

  if (!project) {
    return {
      title: "Project Not Found",
      robots: { index: false, follow: false },
    };
  }

  const canonicalPath = `/projects/${encodeURIComponent(project.id)}`;
  const description =
    project.overview?.trim() ||
    project.subtitle?.trim() ||
    `${project.title} — ${project.category} project by ${profile.name}.`;
  const coverUrl = toAbsoluteUrl(project.image);

  return {
    title: `${project.title} — Case Study`,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "article",
      url: `${SITE_URL}${canonicalPath}`,
      title: `${project.title} — ${profile.name}`,
      description,
      images: [
        {
          url: coverUrl,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — ${profile.name}`,
      description,
      images: [coverUrl],
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const { profile, projects } = await getPortfolioContent();
  const project = projects.find((p) => p.id === decodedSlug);

  if (!project) {
    notFound();
  }

  const images = getProjectImages(project);
  const otherProjects = projects.filter((p) => p.id !== project.id).slice(0, 4);
  const canonicalUrl = `${SITE_URL}/projects/${encodeURIComponent(project.id)}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: profile.name,
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "About & Work",
            item: `${SITE_URL}/about`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.shortName,
            item: canonicalUrl,
          },
        ],
      },
      {
        "@type": "CreativeWork",
        "@id": `${canonicalUrl}#work`,
        url: canonicalUrl,
        name: project.title,
        alternateName: project.shortName,
        description: project.overview || project.subtitle,
        image: images.map(toAbsoluteUrl),
        dateCreated: project.year,
        genre: project.category,
        keywords: project.tags.join(", "),
        creator: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: profile.name,
          url: SITE_URL,
        },
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Sticky Editorial Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-900/[0.08] bg-[#F5F5F7]/85 backdrop-blur-2xl">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-2 min-w-0">
            <Link
              href="/"
              className="os-focus inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-2 py-1.5 text-[13px] font-semibold text-[#1D1D1F] hover:bg-slate-900/[0.05] transition-[background-color,transform] duration-150 active:scale-[0.97] truncate"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              <span>{profile.name}</span>
            </Link>
            <span aria-hidden="true" className="text-slate-400">
              /
            </span>
            <Link
              href="/about"
              className="os-focus inline-flex min-h-[34px] items-center rounded-lg px-2 py-1 text-[12.5px] font-medium text-[#636366] hover:text-[#1D1D1F] hover:bg-slate-900/[0.04] transition-[background-color,color,transform] duration-150 active:scale-[0.97]"
            >
              About
            </Link>
          </div>

          <Link
            href="/"
            className="os-focus inline-flex min-h-[34px] flex-shrink-0 items-center gap-1.5 rounded-full bg-[#007AFF] px-3.5 py-1.5 text-[12px] font-semibold text-white shadow-[0_1px_3px_rgba(0,122,255,0.28)] hover:bg-[#006BE0] transition-[background-color,transform] duration-150 active:scale-[0.97]"
          >
            <span>Open Interactive Desktop</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
        {/* Case Study Header */}
        <article className="rounded-[20px] border border-slate-900/[0.07] bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_10px_28px_-12px_rgba(15,23,42,0.08)] space-y-6 sm:p-8">
          <header className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/[0.08] bg-[#F5F5F7] px-3 py-1 text-[11.5px] font-semibold tabular-nums text-[#3A3A3C]">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: project.accent }}
                />
                {project.category} · {project.year}
              </span>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="os-focus inline-flex min-h-[34px] items-center gap-1.5 rounded-[9px] bg-[#007AFF] px-3.5 py-1.5 text-[12px] font-semibold text-white hover:bg-[#006BE0] transition-[background-color,transform] duration-150 active:scale-[0.97]"
                >
                  <span>Visit Live Website</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              )}
            </div>

            <h1 className="text-[24px] font-bold tracking-[-0.03em] leading-tight sm:text-[32px]">
              {project.title}
            </h1>
            {project.subtitle && (
              <p className="text-[15px] leading-relaxed text-[#48484A]">
                {project.subtitle}
              </p>
            )}
          </header>

          {/* Natural-Proportion Project Images */}
          <div className="space-y-4">
            {images.map((imgUrl, idx) => (
              <figure
                key={`${imgUrl}-${idx}`}
                className="overflow-hidden rounded-[14px] border border-slate-900/[0.07] bg-[#F5F5F7]"
              >
                <ProjectImage
                  src={imgUrl}
                  alt={
                    idx === 0
                      ? project.title
                      : `${project.title} — Preview ${idx + 1}`
                  }
                  priority={idx === 0}
                  sizes="(max-width: 768px) 94vw, 840px"
                  className="block w-full h-auto max-h-[620px] object-contain mx-auto"
                />
              </figure>
            ))}
          </div>

          {/* Metadata Strip */}
          <dl className="grid grid-cols-2 gap-4 rounded-[14px] border border-slate-900/[0.06] bg-[#F8F8FA] p-4 sm:grid-cols-4">
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#636366]">
                Client
              </dt>
              <dd className="mt-0.5 text-[13.5px] font-semibold">
                {project.client || "Personal"}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#636366]">
                Role
              </dt>
              <dd className="mt-0.5 text-[13.5px] font-semibold">
                {project.role || profile.role}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#636366]">
                Duration
              </dt>
              <dd className="mt-0.5 text-[13.5px] font-semibold tabular-nums">
                {project.duration || "—"}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#636366]">
                Year
              </dt>
              <dd className="mt-0.5 text-[13.5px] font-semibold tabular-nums">
                {project.year}
              </dd>
            </div>
          </dl>

          {/* Overview */}
          {project.overview && (
            <section className="space-y-2">
              <h2 className="text-[17px] font-bold tracking-[-0.02em]">
                Overview
              </h2>
              <p className="text-[14.5px] leading-relaxed text-[#3A3A3C]">
                {project.overview}
              </p>
            </section>
          )}

          {/* Narrative Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              { title: "Approach", body: project.approach },
              { title: "Vision", body: project.vision },
              { title: "Problem Framing", body: project.challenges },
              { title: "Solution", body: project.solution },
            ]
              .filter((block) => block.body.trim().length > 0)
              .map((block) => (
                <section
                  key={block.title}
                  className="rounded-[14px] border border-slate-900/[0.06] bg-[#F8F8FA] p-4 space-y-1.5"
                >
                  <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#636366]">
                    {block.title}
                  </h2>
                  <p className="text-[13.5px] leading-relaxed text-[#3A3A3C]">
                    {block.body}
                  </p>
                </section>
              ))}
          </div>

          {/* Key Features */}
          {project.features.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-[17px] font-bold tracking-[-0.02em]">
                Key Features
              </h2>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {project.features.map((feat, idx) => (
                  <li
                    key={`${feat.title}-${idx}`}
                    className="flex items-start gap-2.5 rounded-[12px] border border-slate-900/[0.06] bg-[#F8F8FA] p-3.5"
                  >
                    <CheckCircle2
                      size={16}
                      aria-hidden="true"
                      className="mt-0.5 flex-shrink-0 text-[#007AFF]"
                    />
                    <p className="text-[13px] leading-relaxed text-[#3A3A3C]">
                      <strong className="font-semibold text-[#1D1D1F]">
                        {feat.title}:
                      </strong>{" "}
                      {feat.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Tech Stack & Tags */}
          {(project.techStack.length > 0 || project.tags.length > 0) && (
            <section className="space-y-3 border-t border-slate-900/[0.06] pt-5">
              {project.techStack.length > 0 && (
                <div className="space-y-2">
                  <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#636366]">
                    Tech Stack
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech, idx) => (
                      <span
                        key={`${tech.name}-${idx}`}
                        className="inline-flex items-center gap-1.5 rounded-[9px] border border-slate-900/[0.07] bg-[#F8F8FA] px-3 py-1.5 text-[12px] font-semibold"
                      >
                        <span>{tech.name}</span>
                        {tech.role && (
                          <span className="font-normal text-[#636366]">
                            · {tech.role}
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {project.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-slate-900/[0.05] px-2.5 py-0.5 text-[11.5px] font-medium text-[#48484A]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </section>
          )}
        </article>

        {/* Internal Links to Other Case Studies */}
        {otherProjects.length > 0 && (
          <section className="rounded-[20px] border border-slate-900/[0.07] bg-white p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[16px] font-bold tracking-[-0.02em]">
                More Projects by {profile.name}
              </h2>
              <Link
                href="/about"
                className="os-focus inline-flex min-h-[32px] items-center px-2 -mr-2 rounded-md text-[12.5px] font-semibold text-[#007AFF] hover:underline transition-transform duration-150 active:scale-[0.97]"
              >
                Full Profile →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {otherProjects.map((other) => (
                <Link
                  key={other.id}
                  href={`/projects/${encodeURIComponent(other.id)}`}
                  className="os-focus group flex items-center gap-3 rounded-[13px] border border-slate-900/[0.07] bg-[#F8F8FA] p-3 transition-[border-color,background-color,transform] duration-150 hover:border-slate-900/20 hover:bg-white active:scale-[0.98]"
                >
                  <div className="h-12 w-16 flex-shrink-0 overflow-hidden rounded-[8px] border border-slate-900/10 bg-white flex items-center justify-center">
                    <ProjectImage
                      src={other.image}
                      alt={other.shortName}
                      sizes="96px"
                      className="block max-h-full max-w-full w-auto h-auto object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[13.5px] font-bold truncate group-hover:text-[#007AFF] transition-colors">
                      {other.shortName}
                    </p>
                    <p className="text-[11.5px] text-[#636366] truncate">
                      {other.category} · {other.year}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
