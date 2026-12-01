import { ArrowRight } from "lucide-react";
import { TrackedInternalLink } from "@/components/ui/TrackedLink";

interface V4HeroProps {
  locale: string;
}

export function V4Hero({ locale }: V4HeroProps) {
  const isEn = locale === "en";

  return (
    <section
      aria-label="Hero"
      className="mx-auto max-w-[1000px] min-h-[100svh] flex flex-col justify-center pt-24 pb-16"
    >
      <p
        className="v4-enter font-mono text-[13px] sm:text-sm text-[var(--accent)] mb-3.5 sm:mb-4"
        style={{ animationDelay: "700ms" }}
      >
        {isEn ? "Hi, my name is" : "Hola, soy"}
      </p>

      <h1
        className="v4-enter text-[clamp(2.4rem,5.5vw,4.35rem)] font-bold tracking-[-0.025em] leading-[1.06] text-[var(--fg)]"
        style={{ animationDelay: "860ms" }}
      >
        malcom.builder.
      </h1>

      <h2
        className="v4-enter mt-2 text-[clamp(1.75rem,4vw,3.15rem)] font-bold tracking-[-0.02em] leading-[1.12] text-[var(--muted)]"
        style={{ animationDelay: "1020ms" }}
      >
        {isEn ? "I build systems that sell." : "Construyo sistemas que venden."}
      </h2>

      <p
        className="v4-enter mt-5 max-w-[540px] text-[15px] sm:text-base text-[var(--muted)] leading-relaxed"
        style={{ animationDelay: "1180ms" }}
      >
        {isEn ? (
          <>
            I help businesses, clinics, and agencies capture more leads and eliminate repetitive
            busywork through{" "}
            <a
              href="#services"
              className="text-[var(--accent)] hover:underline underline-offset-4 no-underline"
            >
              24/7 WhatsApp AI assistants
            </a>
            , fast Next.js websites, and custom .NET platforms built in Argentina.
          </>
        ) : (
          <>
            Ayudo a empresas, clínicas y agencias a captar más clientes y dejar atrás tareas
            manuales con{" "}
            <a
              href="#services"
              className="text-[var(--accent)] hover:underline underline-offset-4 no-underline"
            >
              asistentes WhatsApp IA 24/7
            </a>
            , webs rápidas en Next.js y sistemas propios sin licencias mensuales.
          </>
        )}
      </p>

      <div
        className="v4-enter mt-10 flex flex-wrap items-center gap-5"
        style={{ animationDelay: "1340ms" }}
      >
        <TrackedInternalLink
          href="/brief"
          trackLabel="Hero V4 CTA"
          trackLocation="Hero"
          className="btn-v4"
        >
          <span>{isEn ? "Get a quote in 24h" : "Cotizar en 24 hs"}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </TrackedInternalLink>

        <a
          href="#projects"
          className="font-mono text-[13px] text-[var(--subtle)] hover:text-[var(--accent)] no-underline transition-colors border-b border-transparent hover:border-[var(--accent)] pb-0.5"
        >
          {isEn ? "See real results →" : "Ver casos reales →"}
        </a>
      </div>
    </section>
  );
}
