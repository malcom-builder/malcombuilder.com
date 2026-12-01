import { setRequestLocale } from "next-intl/server";
import { getAppMessages } from "@/lib/i18n-messages";
import { V4Navbar } from "@/components/layout/V4Navbar";
import { V4Sidebars } from "@/components/layout/V4Sidebars";
import { V4Hero } from "@/components/sections/V4Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Projects } from "@/components/sections/Projects";
import { CTA } from "@/components/sections/CTA";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = getAppMessages(locale);

  return (
    <div className="min-h-screen flex flex-col">
      <V4Navbar
        nav={{
          about: t.nav.about,
          services: t.nav.services,
          projects: t.nav.projects,
          contact: locale === "en" ? "Contact" : "Contacto",
          cta: t.nav.cta,
        }}
      />

      <V4Sidebars />

      <main
        id="content"
        className="flex-1 w-full mx-auto px-6 sm:px-12 md:px-24 lg:px-36"
      >
        <V4Hero locale={locale} />
        <About locale={locale} />
        <Services locale={locale} />
        <Projects locale={locale} />
        <CTA locale={locale} compact />
      </main>

      <footer className="py-8 px-6 text-center font-mono text-xs text-[var(--muted)]">
        <a
          href="#content"
          className="text-[var(--subtle)] hover:text-[var(--accent)] no-underline transition-colors"
        >
          Built by malcom.builder
        </a>
      </footer>
    </div>
  );
}
