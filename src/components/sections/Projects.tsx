import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/constants";
import { getAppMessages } from "@/lib/i18n-messages";
import {
  TrackedExternalLink,
  TrackedInternalLink,
} from "@/components/ui/TrackedLink";
import { Link } from "@/i18n/routing";
import { Reveal } from "@/components/ui/Reveal";

const FEATURED_SLUGS = [
  "zolfo-medicina-estetica",
  "whatsapp-ia",
  "cashflow-bot",
  "authmotion",
];

const OTHER_SLUGS = ["nurestetica", "pulse", "smartwallet"];

export function Projects({ locale }: { locale: string }) {
  const t = getAppMessages(locale);
  const isEn = locale === "en";

  const featured = FEATURED_SLUGS.map((slug) =>
    projects.find((p) => p.slug === slug)
  ).filter((p): p is (typeof projects)[number] => Boolean(p));

  const others = OTHER_SLUGS.map((slug) =>
    projects.find((p) => p.slug === slug)
  ).filter((p): p is (typeof projects)[number] => Boolean(p));

  return (
    <section
      id="projects"
      aria-label={t.projects.heading}
      className="mx-auto max-w-[1000px] py-20 md:py-24 scroll-mt-20 space-y-24"
    >
      {/* Part 1: v4 Alternating 12-Col Featured Projects */}
      <div>
        <Reveal>
          <h2 className="numbered-heading">
            <span>
              {isEn ? "Some Systems I've Built" : "Casos y Sistemas Reales"}
            </span>
          </h2>
        </Reveal>

        <ul className="space-y-20 md:space-y-24 list-none m-0 p-0">
          {featured.map((proj, index) => {
            const card =
              t.projects.cards[proj.slug as keyof typeof t.projects.cards];
            const isReversed = index % 2 === 1;

            return (
              <li
                key={proj.id}
                className="relative grid grid-cols-1 md:grid-cols-12 items-center gap-4 md:gap-2"
              >
                {/* Project Image (7 cols, slides in from its side) */}
                <Reveal
                  direction={isReversed ? "right" : "left"}
                  className={`md:row-start-1 relative z-10 ${
                    isReversed
                      ? "md:col-start-6 md:col-end-13"
                      : "md:col-start-1 md:col-end-8"
                  }`}
                >
                  <TrackedInternalLink
                    href={`/projects/${proj.slug}`}
                    trackKind="project"
                    projectTitle={proj.title}
                    trackLabel={`Featured Image ${proj.title}`}
                    trackLocation="Projects"
                    className="group block relative aspect-[16/10] w-full rounded overflow-hidden bg-[var(--accent)]/20 border border-[var(--border)] shadow-[0_10px_30px_-15px_rgba(2,12,27,0.7)]"
                  >
                    <Image
                      src={proj.previewImage}
                      alt={proj.title}
                      fill
                      sizes="(max-width: 768px) 94vw, 580px"
                      className="object-cover object-top transition-all duration-300 group-hover:scale-[1.02]"
                    />
                    {/* Signature screen tint that clears on hover */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[var(--bg)]/45 mix-blend-multiply group-hover:bg-transparent transition-colors duration-300"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[var(--accent)]/12 group-hover:bg-transparent transition-colors duration-300"
                    />
                  </TrackedInternalLink>
                </Reveal>

                {/* Overlapping Content Column (5/6 cols, slides in from opposite side) */}
                <Reveal
                  direction={isReversed ? "left" : "right"}
                  delayMs={150}
                  className={`md:row-start-1 relative z-20 ${
                    isReversed
                      ? "md:col-start-1 md:col-end-7 md:text-left"
                      : "md:col-start-7 md:col-end-13 md:text-right"
                  }`}
                >
                  <p className="font-mono text-xs text-[var(--accent)] mb-1.5">
                    {card.category}
                  </p>

                  <h3 className="text-xl sm:text-2xl font-bold text-[var(--fg)] mb-4">
                    <TrackedInternalLink
                      href={`/projects/${proj.slug}`}
                      trackKind="project"
                      projectTitle={proj.title}
                      trackLabel={proj.title}
                      trackLocation="Projects"
                      className="text-[var(--fg)] hover:text-[var(--accent)] no-underline transition-colors"
                    >
                      {proj.title}
                    </TrackedInternalLink>
                  </h3>

                  {/* Signature v4 Floating Elevated Description Box */}
                  <div className="rounded bg-[var(--surface-card)] p-5 sm:p-6 shadow-[0_10px_30px_-15px_rgba(2,12,27,0.7)] border border-[var(--border)]/70 text-sm sm:text-[15px] text-[var(--subtle)] leading-relaxed">
                    {card.summary}
                  </div>

                  {/* Mono Outcome / Tech Tags */}
                  <ul
                    className={`mt-4 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-xs text-[var(--subtle)] list-none p-0 ${
                      isReversed ? "md:justify-start" : "md:justify-end"
                    }`}
                  >
                    {card.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>

                  {/* Action Links */}
                  <div
                    className={`mt-4 flex items-center gap-4 ${
                      isReversed ? "md:justify-start" : "md:justify-end"
                    }`}
                  >
                    <TrackedInternalLink
                      href={`/projects/${proj.slug}`}
                      trackKind="project"
                      projectTitle={proj.title}
                      trackLabel={`View Case ${proj.title}`}
                      trackLocation="Projects"
                      className="btn-v4 !py-2 !px-3.5 !text-xs"
                    >
                      <span>{t.projects.view_case}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </TrackedInternalLink>

                    {proj.url && (
                      <TrackedExternalLink
                        href={proj.url}
                        trackKind="live"
                        label={proj.title}
                        aria-label={`${proj.title} — ${t.projects.visit_live}`}
                        className="inline-flex items-center gap-1 font-mono text-xs text-[var(--subtle)] hover:text-[var(--accent)] no-underline transition-colors"
                      >
                        <span>{t.projects.visit_live}</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </TrackedExternalLink>
                    )}
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Part 2: v4 "Other Noteworthy Projects" 3-Column Grid */}
      <div className="space-y-10">
        <Reveal>
          <div className="text-center space-y-2.5">
            <h3 className="text-xl sm:text-2xl font-bold text-[var(--fg)]">
              {isEn ? "Other Delivered Systems" : "Otros sistemas entregados"}
            </h3>
            <div>
              <Link
                href="/projects"
                className="font-mono text-[13px] text-[var(--accent)] hover:underline underline-offset-4 no-underline"
              >
                {isEn ? "view the full archive →" : "ver archivo completo (7 casos) →"}
              </Link>
            </div>
          </div>
        </Reveal>

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 list-none m-0 p-0">
          {others.map((proj, idx) => {
            const card =
              t.projects.cards[proj.slug as keyof typeof t.projects.cards];
            return (
              <li key={proj.id}>
                <Reveal delayMs={idx * 180} className="h-full">
                  <div className="v4-card h-full p-7 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <span className="font-mono text-[11px] text-[var(--accent)] uppercase tracking-wider">
                          {card.category}
                        </span>
                        {proj.url && (
                          <TrackedExternalLink
                            href={proj.url}
                            trackKind="live"
                            label={proj.title}
                            aria-label={`${proj.title} live`}
                            className="text-[var(--subtle)] hover:text-[var(--accent)] transition-colors shrink-0"
                          >
                            <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
                          </TrackedExternalLink>
                        )}
                      </div>

                      <h4 className="text-lg font-bold text-[var(--fg)] mb-2">
                        <TrackedInternalLink
                          href={`/projects/${proj.slug}`}
                          trackKind="project"
                          projectTitle={proj.title}
                          trackLabel={proj.title}
                          trackLocation="OtherProjects"
                          className="text-[var(--fg)] hover:text-[var(--accent)] no-underline transition-colors"
                        >
                          {proj.title}
                        </TrackedInternalLink>
                      </h4>

                      <p className="text-sm text-[var(--subtle)] leading-relaxed">
                        {card.summary}
                      </p>
                    </div>

                    <ul className="mt-6 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-[var(--muted)] list-none p-0">
                      {card.tags.slice(0, 3).map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
