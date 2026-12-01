"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { Link } from "@/i18n/routing";
import type { Project, ProjectGroup } from "@/lib/constants";
import type { AppMessages } from "@/lib/i18n-messages";
import { trackProjectClick } from "@/lib/analytics";

type FilterValue = "all" | ProjectGroup;

interface Props {
  projects: Project[];
  messages: AppMessages["projects"];
  locale: string;
}

const LIVE_DEMO_SLUGS = new Set(["whatsapp-ia", "cashflow-bot"]);

export function ProjectsArchiveClient({ projects, messages, locale }: Props) {
  const [filter, setFilter] = useState<FilterValue>("all");
  const isEn = locale === "en";

  const filters: { id: FilterValue; label: string }[] = [
    { id: "all", label: messages.filters.all },
    { id: "automation", label: messages.filters.automation },
    { id: "web", label: messages.filters.web },
    { id: "systems", label: messages.filters.systems },
  ];

  const visibleProjects =
    filter === "all" ? projects : projects.filter((p) => p.group === filter);

  return (
    <div className="space-y-8">
      {/* Filter Bar */}
      <div
        role="tablist"
        aria-label={messages.archive_title}
        className="flex flex-wrap gap-2 border-b border-[var(--border)] pb-5"
      >
        {filters.map((item) => {
          const isActive = filter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setFilter(item.id)}
              className={`px-4 py-2 rounded text-xs font-sans font-medium transition-all cursor-pointer border focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-[var(--accent)] ${
                isActive
                  ? "bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent)]"
                  : "bg-[var(--surface-card)]/60 text-[var(--muted)] border-[var(--border)] hover:border-[var(--border-strong)] hover:text-[#f4f9fc]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* 2-Column Showcase Grid */}
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 list-none m-0 p-0">
        {visibleProjects.map((proj) => {
          const card = messages.cards[proj.slug as keyof typeof messages.cards];
          const hasLiveDemo = LIVE_DEMO_SLUGS.has(proj.slug);

          return (
            <li key={proj.id}>
              <article className="v4-card group relative h-full flex flex-col justify-between border border-[var(--border)] hover:border-[var(--border-strong)] overflow-hidden">
                {/* Preview Image with subtle Indigo tint clearing on hover */}
                <Link
                  href={`/projects/${proj.slug}`}
                  onClick={() => trackProjectClick(proj.title, "details")}
                  className="relative block aspect-[16/10] w-full overflow-hidden bg-[var(--bg-deep)] border-b border-[var(--border)]"
                >
                  <Image
                    src={proj.previewImage}
                    alt={proj.title}
                    fill
                    sizes="(max-width: 768px) 94vw, 480px"
                    className={`${
                      proj.slug === "pulse"
                        ? "object-contain p-2"
                        : "object-cover object-top"
                    } transition-transform duration-300 group-hover:scale-[1.03]`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[var(--bg)]/35 mix-blend-multiply group-hover:bg-transparent transition-colors duration-300"
                  />

                  {hasLiveDemo && (
                    <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[var(--bg-deep)]/90 border border-[var(--accent)]/60 font-mono text-[11px] text-[var(--accent)]">
                      <Play className="w-2.5 h-2.5 fill-current" aria-hidden="true" />
                      <span>{isEn ? "Interactive demo" : "Demo en vivo"}</span>
                    </span>
                  )}
                </Link>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
                        {card.category}
                      </span>

                      {proj.url && (
                        <a
                          href={proj.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => trackProjectClick(proj.title, "live")}
                          className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--muted)] hover:text-[var(--accent)] no-underline transition-colors"
                        >
                          <span>{messages.visit_live}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>

                    <h2 className="text-xl font-bold text-[var(--fg)] leading-snug">
                      <Link
                        href={`/projects/${proj.slug}`}
                        onClick={() => trackProjectClick(proj.title, "details")}
                        className="text-[var(--fg)] group-hover:text-[var(--accent)] no-underline transition-colors"
                      >
                        {proj.title}
                      </Link>
                    </h2>

                    <p className="text-sm text-[var(--muted)] leading-relaxed">
                      {card.summary}
                    </p>
                  </div>

                  <div className="space-y-4 pt-2 border-t border-[var(--border)]/70">
                    <ul className="flex flex-wrap gap-1.5 list-none m-0 p-0" aria-label="Resultados">
                      {card.tags.slice(0, 3).map((tag) => (
                        <li key={tag}>
                          <span className="tech-pill">{tag}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={`/projects/${proj.slug}`}
                      onClick={() => trackProjectClick(proj.title, "details")}
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent)] hover:underline underline-offset-4 no-underline"
                    >
                      <span>{messages.view_case}</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
