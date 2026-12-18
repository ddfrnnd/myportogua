import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, FileText, Mail, MapPin } from "lucide-react";
import ProjectImage from "@/components/ui/ProjectImage";
import { getPortfolioContentWithMeta } from "@/lib/supabase";

export const revalidate = 3600;

const SITE_URL = "https://ddfrnnd.cv";

export async function generateMetadata(): Promise<Metadata> {
  const { content } = await getPortfolioContentWithMeta();
  const { profile } = content;

  return {
    title: `About ${profile.name} — ${profile.role}`,
    description: profile.bio || profile.tagline,
    alternates: {
      canonical: "/about",
    },
    openGraph: {
      type: "profile",
      url: `${SITE_URL}/about`,
      title: `About ${profile.name} — ${profile.role}`,
      description: profile.bio || profile.tagline,
      images: [
        {
          url: "/img/profile-square.jpg",
          width: 800,
          height: 800,
          alt: profile.name,
        },
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `${profile.name} — ${profile.role}`,
        },
      ],
    },
  };
}

export default async function AboutPage() {
  const { content, updatedAt } = await getPortfolioContentWithMeta();
  const { profile, projects, stackTools, socialChannels } = content;

  const isDefaultCutout =
    !profile.portrait ||
    profile.portrait === "/img/foto-nanda-cutout.png" ||
    profile.portrait.endsWith("/foto-nanda-cutout.png");
  const avatarSrc = isDefaultCutout
    ? "/img/profile-square.jpg"
    : profile.portrait;

  const breadcrumbJsonLd = {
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
            name: "About",
            item: `${SITE_URL}/about`,
          },
        ],
      },
      {
        "@type": "ProfilePage",
        url: `${SITE_URL}/about`,
        name: `About ${profile.name}`,
        ...(updatedAt ? { dateModified: updatedAt } : {}),
        mainEntity: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: profile.name,
          alternateName: profile.shortName,
          url: SITE_URL,
          jobTitle: profile.role,
          description: profile.bio || profile.tagline,
          homeLocation: profile.location
            ? { "@type": "Place", name: profile.location }
            : undefined,
          knowsAbout: profile.disciplines,
          sameAs: socialChannels
            .map((ch) => ch.href)
            .filter((href) => /^https?:\/\//i.test(href)),
        },
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Sticky Editorial Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-900/[0.08] bg-[#F5F5F7]/85 backdrop-blur-2xl">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link
            href="/"
            className="os-focus inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-2 py-1.5 text-[13px] font-semibold text-[#1D1D1F] hover:bg-slate-900/[0.05] transition-[background-color,transform] duration-150 active:scale-[0.97]"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>{profile.name}</span>
          </Link>

          <Link
            href="/"
            className="os-focus inline-flex min-h-[34px] items-center gap-1.5 rounded-full bg-[#007AFF] px-3.5 py-1.5 text-[12px] font-semibold text-white shadow-[0_1px_3px_rgba(0,122,255,0.28)] hover:bg-[#006BE0] transition-[background-color,transform] duration-150 active:scale-[0.97]"
          >
            <span>Open Interactive Desktop</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
        {/* Hero Profile Card */}
        <section className="rounded-[20px] border border-slate-900/[0.07] bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_10px_28px_-12px_rgba(15,23,42,0.08)] sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-[20px] border border-slate-900/10 bg-[#E6E9F0] shadow-sm sm:h-28 sm:w-28">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={avatarSrc}
                alt={profile.name}
                className="h-full w-full object-cover object-[50%_22%]"
              />
            </div>

            <div className="min-w-0 flex-1 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 border border-emerald-200/80">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  {profile.availability}
                </span>
                {profile.location && (
                  <span className="inline-flex items-center gap-1 text-[12px] text-[#636366]">
                    <MapPin size={12} aria-hidden="true" />
                    {profile.location}
                  </span>
                )}
              </div>

              <h1 className="text-[26px] font-bold tracking-[-0.03em] leading-tight sm:text-[32px]">
                {profile.name}
              </h1>
              <p className="text-[14.5px] font-medium text-[#3A3A3C]">
                {profile.role}
              </p>
              <p className="text-[13.5px] leading-relaxed text-[#636366]">
                {profile.tagline}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-2">
                {profile.email && (
                  <a
                    href={`mailto:${profile.email}`}
                    className="os-focus inline-flex min-h-[34px] items-center gap-1.5 rounded-[9px] bg-[#1D1D1F] px-3.5 py-1.5 text-[12px] font-semibold text-white hover:bg-black transition-[background-color,transform] duration-150 active:scale-[0.97]"
                  >
                    <Mail size={13} aria-hidden="true" />
                    <span>{profile.email}</span>
                  </a>
                )}
                {profile.resumeUrl?.trim() && (
                  <a
                    href="/api/resume"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="os-focus inline-flex min-h-[34px] items-center gap-1.5 rounded-[9px] border border-slate-900/12 bg-[#F5F5F7] px-3.5 py-1.5 text-[12px] font-semibold text-[#1D1D1F] hover:bg-[#EAEAEF] transition-[background-color,transform] duration-150 active:scale-[0.97]"
                  >
                    <FileText size={13} aria-hidden="true" />
                    <span>Resume.pdf</span>
                  </a>
                )}
                {socialChannels
                  .filter((ch) => /^https?:\/\//i.test(ch.href))
                  .map((ch) => (
                    <a
                      key={ch.id}
                      href={ch.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="os-focus inline-flex min-h-[34px] items-center gap-1 rounded-[9px] border border-slate-900/10 bg-white px-3 py-1.5 text-[12px] font-medium text-[#3A3A3C] hover:border-slate-900/25 hover:text-[#1D1D1F] transition-[border-color,color,transform] duration-150 active:scale-[0.97]"
                    >
                      <span>{ch.label}</span>
                      <ArrowUpRight size={11} aria-hidden="true" />
                    </a>
                  ))}
              </div>
            </div>
          </div>
        </section>

        {/* Bio & Disciplines */}
        <section className="rounded-[20px] border border-slate-900/[0.07] bg-white p-6 space-y-4">
          <h2 className="text-[17px] font-bold tracking-[-0.02em]">
            About {profile.name}
          </h2>
          <p className="text-[14px] leading-relaxed text-[#3A3A3C]">
            {profile.bio}
          </p>
          {profile.stackSummary && (
            <p className="text-[13.5px] leading-relaxed text-[#636366]">
              {profile.stackSummary}
            </p>
          )}
          {profile.disciplines.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {profile.disciplines.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-slate-900/[0.07] bg-[#F5F5F7] px-3 py-1 text-[12px] font-medium text-[#1D1D1F]"
                >
                  {skill}
                </span>
              ))}
            </div>
          )}
        </section>

        {/* Experience & Education */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <section className="rounded-[20px] border border-slate-900/[0.07] bg-white p-6 space-y-4">
            <h2 className="text-[17px] font-bold tracking-[-0.02em]">
              Experience
            </h2>
            <div className="space-y-4">
              {profile.experience.map((exp, idx) => (
                <article
                  key={`${exp.role}-${idx}`}
                  className="space-y-1 border-b border-slate-900/[0.06] pb-4 last:border-b-0 last:pb-0"
                >
                  <div className="flex items-baseline justify-between gap-2 flex-wrap">
                    <h3 className="text-[14px] font-semibold">{exp.role}</h3>
                    <span className="text-[11.5px] font-medium tabular-nums text-[#636366]">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-[12.5px] font-medium text-[#007AFF]">
                    {exp.org}
                  </p>
                  <p className="text-[13px] leading-relaxed text-[#48484A]">
                    {exp.summary}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-[20px] border border-slate-900/[0.07] bg-white p-6 space-y-4">
            <h2 className="text-[17px] font-bold tracking-[-0.02em]">
              Education
            </h2>
            <div className="space-y-4">
              {profile.education.map((edu, idx) => (
                <article
                  key={`${edu.degree}-${idx}`}
                  className="space-y-1 border-b border-slate-900/[0.06] pb-4 last:border-b-0 last:pb-0"
                >
                  <div className="flex items-baseline justify-between gap-2 flex-wrap">
                    <h3 className="text-[14px] font-semibold">{edu.degree}</h3>
                    <span className="text-[11.5px] font-medium tabular-nums text-[#636366]">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-[12.5px] font-medium text-[#007AFF]">
                    {edu.institution}
                  </p>
                  <p className="text-[13px] leading-relaxed text-[#48484A]">
                    {edu.focus}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </div>

        {/* Services & Tech Stack */}
        <section className="rounded-[20px] border border-slate-900/[0.07] bg-white p-6 space-y-4">
          <h2 className="text-[17px] font-bold tracking-[-0.02em]">Services</h2>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {profile.services.map((srv, idx) => (
              <article
                key={`${srv.title}-${idx}`}
                className="rounded-[14px] border border-slate-900/[0.06] bg-[#F8F8FA] p-4 space-y-1.5"
              >
                <h3 className="text-[14px] font-semibold">{srv.title}</h3>
                <p className="text-[12.5px] leading-relaxed text-[#48484A]">
                  {srv.summary}
                </p>
                {srv.tools.length > 0 && (
                  <p className="text-[11.5px] font-medium text-[#636366] pt-1">
                    {srv.tools.join(" · ")}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>

        {stackTools.length > 0 && (
          <section className="rounded-[20px] border border-slate-900/[0.07] bg-white p-6 space-y-4">
            <h2 className="text-[17px] font-bold tracking-[-0.02em]">
              Tech Stack &amp; Tools
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {stackTools.map((tool, idx) => (
                <div
                  key={`${tool.name}-${idx}`}
                  className="rounded-[12px] border border-slate-900/[0.06] bg-[#F8F8FA] p-3.5 space-y-1"
                >
                  <p className="text-[13.5px] font-semibold">{tool.name}</p>
                  <p className="text-[11.5px] font-medium text-[#007AFF]">
                    {tool.role}
                  </p>
                  <p className="text-[12px] leading-relaxed text-[#636366]">
                    {tool.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Selected Projects Directory */}
        {projects.length > 0 && (
          <section className="rounded-[20px] border border-slate-900/[0.07] bg-white p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[17px] font-bold tracking-[-0.02em]">
                Selected Case Studies
              </h2>
              <span className="text-[12px] font-medium tabular-nums text-[#636366]">
                {projects.length} projects
              </span>
            </div>
            <div className="columns-1 gap-4 sm:columns-2">
              {projects.map((project) => (
                <Link
                  key={project.id}
                  href={`/projects/${encodeURIComponent(project.id)}`}
                  className="os-focus group mb-4 block break-inside-avoid overflow-hidden rounded-[14px] border border-slate-900/[0.07] bg-[#F8F8FA] transition-[border-color,transform] duration-150 hover:-translate-y-0.5 hover:border-slate-900/20 active:scale-[0.98]"
                >
                  <div className="overflow-hidden bg-white">
                    <ProjectImage
                      src={project.image}
                      alt={project.title}
                      sizes="(max-width: 640px) 94vw, 420px"
                      className="block w-full h-auto max-h-[300px] object-contain"
                    />
                  </div>
                  <div className="p-4 space-y-1">
                    <p className="text-[11px] font-semibold tabular-nums text-[#636366]">
                      {project.category} · {project.year}
                    </p>
                    <h3 className="text-[14.5px] font-bold tracking-[-0.015em] group-hover:text-[#007AFF] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-[12.5px] leading-relaxed text-[#48484A]">
                      {project.subtitle}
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
