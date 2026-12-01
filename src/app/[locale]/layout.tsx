import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { AnalyticsProvider } from "@/components/providers/AnalyticsProvider";
import { HtmlLang } from "@/components/ui/HtmlLang";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { PointerSpotlight } from "@/components/ui/PointerSpotlight";

type Locale = "es" | "en";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  const baseUrl = "https://malcombuilder.com";
  const url = `${baseUrl}/${locale}`;

  return {
    title: t("title"),
    description: t("description"),
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: url,
      languages: {
        es: `${baseUrl}/es`,
        en: `${baseUrl}/en`,
        "x-default": `${baseUrl}/es`,
      },
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      url,
      siteName: "malcom.builder",
      locale: locale === "es" ? "es_AR" : "en_US",
      type: "website",
      images: [
        {
          url: "https://malcombuilder.com/og-image.png",
          width: 1200,
          height: 630,
          alt: "malcom.builder — Software Engineering Studio",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      images: ["https://malcombuilder.com/og-image.png"],
    },
    robots: { index: true, follow: true },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "malcom.builder",
    url: `https://malcombuilder.com/${locale}`,
    email: "contact@malcombuilder.com",
    telephone: "+5493412282853",
    address: {
      "@type": "PostalAddress",
      addressCountry: "AR",
    },
    areaServed: ["AR", "UY", "CL", "ES", "US"],
    knowsAbout: [
      "WhatsApp AI Agents",
      "Business Process Automation",
      ".NET Software Systems",
      "SQL Databases",
      "High-Conversion Next.js Websites",
    ],
  };

  return (
    <NextIntlClientProvider messages={messages}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AnalyticsProvider>
        <HtmlLang locale={locale} />
        <ScrollProgress />
        <PointerSpotlight />
        {children}
      </AnalyticsProvider>
    </NextIntlClientProvider>
  );
}
