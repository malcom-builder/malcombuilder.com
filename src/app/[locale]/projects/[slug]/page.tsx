import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Link } from "@/i18n/routing";
import { projects } from "@/lib/constants";
import { getAppMessages } from "@/lib/i18n-messages";
import { ProjectMockup } from "@/components/project/ProjectMockup";
import { ProjectPrevNext } from "@/components/project/ProjectPrevNext";
import { CTA } from "@/components/sections/CTA";
import { TrackedExternalLink, TrackedInternalLink } from "@/components/ui/TrackedLink";

type ProjectSlug = keyof ReturnType<typeof getAppMessages>["projects"]["cards"];

function isProjectSlug(
  slug: string,
  cards: ReturnType<typeof getAppMessages>["projects"]["cards"]
): slug is ProjectSlug {
  return slug in cards;
}

export async function generateStaticParams() {
  const locales = ["es", "en"];
  return locales.flatMap((locale) =>
    projects.map((p) => ({ locale, slug: p.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  const t = getAppMessages(locale);

  if (!project || !isProjectSlug(slug, t.projects.cards)) return {};

  const pageData = t.projectPages[slug];
  const baseUrl = "https://malcombuilder.com";
  const url = `${baseUrl}/${locale}/projects/${slug}`;
  const title = `${project.title} — malcom.builder`;

  return {
    title,
    description: pageData.tagline,
    alternates: {
      canonical: url,
      languages: {
        es: `${baseUrl}/es/projects/${slug}`,
        en: `${baseUrl}/en/projects/${slug}`,
      },
    },
    openGraph: {
      title,
      description: pageData.tagline,
      url,
      siteName: "malcom.builder",
      locale: locale === "es" ? "es_AR" : "en_US",
      type: "article",
      images: [{ url: `${baseUrl}/og-image.png`, width: 1200, height: 630, alt: title }],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const project = projects.find((p) => p.slug === slug);
  const t = getAppMessages(locale);

  if (!project || !isProjectSlug(slug, t.projects.cards)) {
    notFound();
  }

  const cardData = t.projects.cards[slug];
  const pageData = t.projectPages[slug];
  const sectionLabels = t.projectPages.sections;
  const briefHref = `/brief?perfil=${project.briefProfile}`;

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  const quote = "quote" in pageData ? pageData.quote : undefined;
  const quoteAuthor = "quote_author" in pageData ? pageData.quote_author : undefined;
  const lighthouse =
    "lighthouse" in pageData.metrics ? pageData.metrics.lighthouse : undefined;

  const storySteps = [
    { num: "01", label: sectionLabels.problem_label, text: pageData.problem, highlight: false },
    { num: "02", label: sectionLabels.solution_label, text: pageData.solution, highlight: false },
    { num: "03", label: sectionLabels.impact_label, text: pageData.impact, highlight: true },
  ];

  return (
    <article className="py-8 sm:py-12 space-y-12">
      {/* 1. Compact Header + Above-the-Fold Actions */}
      <header className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-1.5 font-mono text-xs text-[var(--subtle)] hover:text-[var(--accent)] no-underline transition-colors"
          >
            <ArrowLeft
              className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span>{sectionLabels.back}</span>
          </Link>

          <span className="font-mono text-xs text-[var(--subtle)]">
            {project.id} · {cardData.category} · {project.year}
          </span>
        </div>

        <div className="space-y-3 max-w-3xl">
          <h1 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-[var(--fg)] leading-[1.1]">
            {project.title}
          </h1>

          <p className="text-base sm:text-lg text-[var(--muted)] leading-relaxed">
            {pageData.tagline}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <TrackedInternalLink
            href={briefHref}
            trackLabel={`Hero CTA ${project.title}`}
            trackLocation="ProjectPage"
            className="btn-accent"
          >
            <span>{pageData.cta.button}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </TrackedInternalLink>

          {project.url && (
            <TrackedExternalLink
              href={project.url}
              trackKind="live"
              label={project.title}
              className="btn-ghost"
            >
              <span>{t.projects.visit_live}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </TrackedExternalLink>
          )}
        </div>
      </header>

      {/* 2. Immediate 4-KPI Strip */}
      <section
        aria-label={sectionLabels.metrics}
        className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--border)] rounded-xl border border-[var(--border)] overflow-hidden"
      >
        {pageData.metrics.cards.map((kpi) => (
          <div key={kpi.label} className="bg-[var(--surface-card)] p-4 sm:p-5 space-y-1">
            <div
              className={`font-mono text-2xl sm:text-[1.75rem] font-bold tracking-tight tabular-nums ${
                kpi.isPositive ? "text-[var(--accent)]" : "text-[var(--fg)]"
              }`}
            >
              {kpi.value}
            </div>
            <div className="text-xs font-semibold text-[var(--fg)]">
              {kpi.label}
            </div>
            <p className="text-xs text-[var(--muted)] leading-snug">
              {kpi.desc}
            </p>
          </div>
        ))}
      </section>

      {/* 3. Interactive Product Showcase */}
      <ProjectMockup
        slug={project.slug}
        sectionLabel={sectionLabels.showcase}
        desktopLabel={sectionLabels.desktop_view}
        mobileLabel={sectionLabels.mobile_view}
      />

      {/* 4. Two-Column Editorial Case + Business Gains & Tech */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pt-2">
        {/* Left: Before -> Solution -> Outcome + Testimonial */}
        <section
          aria-label={sectionLabels.overview}
          className="lg:col-span-7 space-y-8"
        >
          <h2 className="spec-label">{sectionLabels.overview}</h2>

          <ol className="relative border-l border-[var(--border-strong)] ml-2 pl-6 space-y-7">
            {storySteps.map((step) => (
              <li key={step.num} className="relative space-y-1.5">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full border-2 border-[var(--bg)] ${
                    step.highlight ? "bg-[var(--accent)]" : "bg-[var(--subtle)]"
                  }`}
                />
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-[var(--accent)] font-semibold">
                    {step.num}
                  </span>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--fg)]">
                    {step.label}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>

          {quote && quoteAuthor && (
            <blockquote className="rounded-lg bg-[var(--surface)] border border-[var(--border)] border-l-2 border-l-[var(--accent)] p-5 space-y-2">
              <p className="text-sm sm:text-base text-[var(--fg)] leading-relaxed italic">
                &ldquo;{quote}&rdquo;
              </p>
              <footer className="font-mono text-xs text-[var(--subtle)]">
                — {quoteAuthor}
              </footer>
            </blockquote>
          )}

          {lighthouse && (
            <div className="rounded-lg bg-[var(--surface)] border border-[var(--border)] p-5 space-y-3">
              <span className="spec-label block">Google Lighthouse</span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {lighthouse.map((item) => (
                  <div key={item.name} className="space-y-0.5">
                    <div className="font-mono text-base font-bold text-[var(--accent)] tabular-nums">
                      {item.value}
                    </div>
                    <div className="text-xs text-[var(--muted)]">{item.name}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Right: What the business gains + Tech Stack */}
        <aside className="lg:col-span-5 rounded-xl bg-[var(--surface)] border border-[var(--border)] p-6 space-y-6">
          <div className="space-y-4">
            <h2 className="spec-label">{pageData.featuresLabel}</h2>

            <ul className="space-y-4">
              {pageData.features.map((feature) => (
                <li key={feature.title} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="w-5 h-5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] inline-flex items-center justify-center shrink-0 mt-0.5"
                  >
                    <Check className="w-3 h-3" strokeWidth={2.5} />
                  </span>
                  <div className="space-y-0.5">
                    <h3 className="text-sm font-semibold text-[var(--fg)] leading-snug">
                      {feature.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--muted)] leading-normal">
                      {feature.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-5 border-t border-[var(--border)] space-y-3">
            <span className="spec-label block">{sectionLabels.stack}</span>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span key={tech} className="tech-pill">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* 5. Tailored Project CTA + Prev/Next */}
      <CTA
        locale={locale}
        customLabel={pageData.cta.label}
        customTitle={pageData.cta.title}
        customButton={pageData.cta.button}
        briefHref={briefHref}
        compact
      />

      {(prevProject || nextProject) && (
        <ProjectPrevNext
          prev={prevProject}
          next={nextProject}
          prevLabel={sectionLabels.prev}
          nextLabel={sectionLabels.next}
        />
      )}
    </article>
  );
}
