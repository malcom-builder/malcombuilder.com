import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "@/i18n/routing";
import type { Project } from "@/lib/constants";

interface Props {
  prev: Project | null;
  next: Project | null;
  prevLabel: string;
  nextLabel: string;
}

export function ProjectPrevNext({ prev, next, prevLabel, nextLabel }: Props) {
  return (
    <nav
      aria-label="Navegación entre casos"
      className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 border-t border-[var(--border)]"
    >
      {prev ? (
        <Link
          href={`/projects/${prev.slug}`}
          className="group rounded-lg bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent-border)] p-4 sm:p-5 flex flex-col gap-1 no-underline transition-colors"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--subtle)] uppercase tracking-wider">
            <ArrowLeft
              className="w-3.5 h-3.5 text-[var(--accent)] transition-transform group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <span>{prevLabel}</span>
          </span>
          <span className="text-sm sm:text-base font-semibold text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors">
            {prev.title}
          </span>
        </Link>
      ) : (
        <div className="hidden sm:block" aria-hidden="true" />
      )}

      {next && (
        <Link
          href={`/projects/${next.slug}`}
          className="group rounded-lg bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent-border)] p-4 sm:p-5 flex flex-col items-start sm:items-end text-left sm:text-right gap-1 no-underline transition-colors"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--subtle)] uppercase tracking-wider">
            <span>{nextLabel}</span>
            <ArrowRight
              className="w-3.5 h-3.5 text-[var(--accent)] transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
          <span className="text-sm sm:text-base font-semibold text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors">
            {next.title}
          </span>
        </Link>
      )}
    </nav>
  );
}
