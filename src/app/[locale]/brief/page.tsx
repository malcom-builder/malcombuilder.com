import { Suspense } from "react";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { SubpageChrome } from "@/components/layout/SubpageChrome";
import { BriefForm } from "@/components/sections/BriefForm";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  const title =
    locale === "en"
      ? "Request a fixed-price quote — malcom.builder"
      : "Pedir presupuesto cerrado — malcom.builder";

  const description =
    locale === "en"
      ? "Answer 3 quick steps and receive a clear proposal with fixed pricing within 24 business hours."
      : "Completá 3 pasos rápidos y recibí una propuesta clara con precio fijo en menos de 24 hs hábiles.";

  const baseUrl = "https://malcombuilder.com";
  const url = `${baseUrl}/${locale}/brief`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        es: `${baseUrl}/es/brief`,
        en: `${baseUrl}/en/brief`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "malcom.builder",
      locale: locale === "es" ? "es_AR" : "en_US",
      type: "website",
      images: [{ url: `${baseUrl}/og-image.png`, width: 1200, height: 630, alt: title }],
    },
  };
}

export default async function BriefPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <SubpageChrome locale={locale} showCta={false} maxWidthClass="max-w-2xl">
      <div className="py-10 sm:py-14">
        <Suspense
          fallback={
            <div className="py-16 font-mono text-xs text-[var(--muted)]">
              Cargando...
            </div>
          }
        >
          <BriefForm />
        </Suspense>
      </div>
    </SubpageChrome>
  );
}
