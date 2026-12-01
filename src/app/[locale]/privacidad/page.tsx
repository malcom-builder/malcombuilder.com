import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { SubpageChrome } from "@/components/layout/SubpageChrome";
import { getAppMessages } from "@/lib/i18n-messages";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = getAppMessages(locale);
  const baseUrl = "https://malcombuilder.com";
  const url = `${baseUrl}/${locale}/privacidad`;
  const title = `${t.privacy.title} — malcom.builder`;

  return {
    title,
    description: t.privacy.intro,
    alternates: {
      canonical: url,
      languages: {
        es: `${baseUrl}/es/privacidad`,
        en: `${baseUrl}/en/privacidad`,
      },
    },
    openGraph: {
      title,
      description: t.privacy.intro,
      url,
      siteName: "malcom.builder",
      locale: locale === "es" ? "es_AR" : "en_US",
      type: "website",
      images: [{ url: `${baseUrl}/og-image.png`, width: 1200, height: 630, alt: title }],
    },
  };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = getAppMessages(locale);

  return (
    <SubpageChrome locale={locale} maxWidthClass="max-w-3xl">
      <section className="py-10 sm:py-14 space-y-8">
        <div className="space-y-2 border-b border-[var(--border)] pb-6">
          <span className="spec-label block">{t.privacy.updated}</span>
          <h1 className="heading">{t.privacy.title}</h1>
          <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed pt-1">
            {t.privacy.intro}
          </p>
        </div>

        <div className="space-y-4">
          {t.privacy.sections.map((section) => (
            <div
              key={section.title}
              className="bg-[var(--surface)] border border-[var(--border)] rounded-lg p-5 sm:p-6 space-y-1.5"
            >
              <h2 className="text-sm sm:text-base font-semibold text-[var(--fg)]">
                {section.title}
              </h2>
              <p className="text-sm text-[var(--muted)] leading-relaxed">
                {section.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </SubpageChrome>
  );
}
