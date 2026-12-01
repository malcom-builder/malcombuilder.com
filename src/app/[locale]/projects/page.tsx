import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { projects } from "@/lib/constants";
import { getAppMessages } from "@/lib/i18n-messages";
import { ProjectsArchiveClient } from "@/components/project/ProjectsArchiveClient";
import { CTA } from "@/components/sections/CTA";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = getAppMessages(locale);
  const baseUrl = "https://malcombuilder.com";
  const url = `${baseUrl}/${locale}/projects`;
  const title = `${t.projects.archive_title} — malcom.builder`;

  return {
    title,
    description: t.projects.archive_subtitle,
    alternates: {
      canonical: url,
      languages: {
        es: `${baseUrl}/es/projects`,
        en: `${baseUrl}/en/projects`,
      },
    },
    openGraph: {
      title,
      description: t.projects.archive_subtitle,
      url,
      siteName: "malcom.builder",
      locale: locale === "es" ? "es_AR" : "en_US",
      type: "website",
      images: [{ url: `${baseUrl}/og-image.png`, width: 1200, height: 630, alt: title }],
    },
  };
}

export default async function ProjectsArchivePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = getAppMessages(locale);
  const isEn = locale === "en";

  return (
    <div className="py-10 sm:py-14 space-y-16">
      <div className="space-y-8">
        <div className="max-w-2xl space-y-2.5">
          <span className="font-mono text-xs text-[var(--accent)] block">
            {t.projects.heading}
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--fg)] leading-tight">
            {t.projects.archive_title}
          </h1>
          <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
            {t.projects.archive_subtitle}
          </p>
        </div>

        <ProjectsArchiveClient
          projects={projects}
          messages={t.projects}
          locale={locale}
        />
      </div>

      <CTA
        locale={locale}
        compact
        customLabel={isEn ? "Ready to start?" : "¿Querés resultados así?"}
        customTitle={
          isEn
            ? "Tell me what you want to solve in your business"
            : "Contame qué necesitás resolver en tu negocio"
        }
        customButton={t.nav.cta}
      />
    </div>
  );
}
