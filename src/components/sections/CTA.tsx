import { ArrowRight } from "lucide-react";
import { getAppMessages } from "@/lib/i18n-messages";
import { TrackedInternalLink } from "@/components/ui/TrackedLink";
import { Reveal } from "@/components/ui/Reveal";

interface CTAProps {
  locale: string;
  compact?: boolean;
  customLabel?: string;
  customTitle?: string;
  customButton?: string;
  briefHref?: string;
}

export function CTA({
  locale,
  compact = false,
  customLabel,
  customTitle,
  customButton,
  briefHref = "/brief",
}: CTAProps) {
  const t = getAppMessages(locale);
  const isEn = locale === "en";

  const title = customTitle ?? t.cta.title;
  const buttonText = customButton ?? t.cta.primary;

  if (!compact || customTitle) {
    return (
      <section
        aria-label={customLabel ?? t.cta.index}
        className="rounded border border-[var(--border)] bg-[var(--surface-card)] p-7 sm:p-10 text-center space-y-5"
      >
        <p className="font-mono text-xs text-[var(--accent)]">
          {customLabel ?? t.cta.index}
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] tracking-tight max-w-2xl mx-auto">
          {title}
        </h2>
        <p className="text-sm sm:text-base text-[var(--muted)] max-w-xl mx-auto leading-relaxed">
          {t.cta.subtitle}
        </p>
        <div className="pt-2 flex justify-center">
          <TrackedInternalLink
            href={briefHref}
            trackLabel="Brief Page CTA"
            trackLocation="CaseCTA"
            className="btn-v4"
          >
            <span>{buttonText}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </TrackedInternalLink>
        </div>
      </section>
    );
  }

  return (
    <section
      id="contact"
      aria-label={t.cta.index}
      className="mx-auto max-w-[600px] pt-24 pb-32 md:pt-28 md:pb-40 text-center scroll-mt-20"
    >
      <Reveal className="space-y-5">
        <p className="font-mono text-sm text-[var(--accent)]">
          {isEn ? "What's Next?" : "¿Qué sigue?"}
        </p>

        <h2 className="text-[clamp(2rem,5vw,3.1rem)] font-bold tracking-tight text-[var(--fg)] leading-tight">
          {isEn ? "Get In Touch" : "Hablemos de tu proyecto"}
        </h2>

        <p className="text-base text-[var(--muted)] leading-relaxed">
          {t.cta.subtitle}
        </p>

        <div className="pt-4 flex justify-center">
          <TrackedInternalLink
            href={briefHref}
            trackLabel="Contact V4 Brief"
            trackLocation="Contact"
            className="btn-v4"
          >
            <span>{buttonText}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </TrackedInternalLink>
        </div>
      </Reveal>
    </section>
  );
}
