import type { Metadata } from "next";
import { Inter, IBM_Plex_Mono, Syne, Fira_Code, Outfit } from "next/font/google";
import "./globals.css";

const baseUrl = "https://malcombuilder.com";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  icons: {
    icon: "/icon.svg",
  },
  title: "malcom.builder — Más Ventas, Automatización y Sistemas Propios",
  description:
    "Webs rápidas que convierten anuncios, asistentes de WhatsApp 24/7, bots de caja y sistemas propios para empresas y agencias. Precio cerrado en 24 hs.",
  openGraph: {
    title: "malcom.builder — Sistemas, Bots IA, APIs & Ingeniería Web",
    description:
      "Agentes WhatsApp con IA, bots de gestión operativa, sistemas en .NET 10 + SQL y sitios web de alta conversión.",
    url: baseUrl,
    siteName: "malcom.builder",
    images: [
      {
        url: `${baseUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "malcom.builder — Software Engineering",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "malcom.builder — Sistemas, Bots IA, APIs & Ingeniería Web",
    description:
      "Agentes WhatsApp con IA, bots operativos, sistemas en .NET 10 + SQL y desarrollo web en Next.js.",
    images: [`${baseUrl}/og-image.png`],
  },
};

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["600", "700", "800"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira-code",
  weight: ["400", "500", "600"],
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["600", "700", "800"],
  display: "swap",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${inter.variable} ${syne.variable} ${ibmPlexMono.variable} ${firaCode.variable} ${outfit.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
