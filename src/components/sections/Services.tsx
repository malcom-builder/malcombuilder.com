"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { TrackedInternalLink } from "@/components/ui/TrackedLink";
import { Reveal } from "@/components/ui/Reveal";

interface ServiceTab {
  id: string;
  tabLabel: string;
  roleTitle: string;
  scopeBadge: string;
  briefProfile: "automatizacion" | "web" | "sistema" | "agencia";
  bullets: string[];
}

const SERVICE_TABS: Record<"es" | "en", ServiceTab[]> = {
  es: [
    {
      id: "bots",
      tabLabel: "WhatsApp IA 24/7",
      roleTitle: "Asistente Comercial & Agenda Automática",
      scopeBadge: "Bots IA",
      briefProfile: "automatizacion",
      bullets: [
        "Responde consultas de precio, disponibilidad y ubicación en menos de 2 segundos las 24 hs sin inventar tarifas.",
        "Agenda turnos directamente en tu Google Calendar con recordatorios automáticos para bajar el ausentismo.",
        "Deriva al vendedor humano con la ficha y el resumen listos apenas detecta intención real de compra.",
      ],
    },
    {
      id: "cashflow",
      tabLabel: "Bot de Caja",
      roleTitle: "Control Financiero & Gastos desde el Chat",
      scopeBadge: "WhatsApp / Telegram",
      briefProfile: "automatizacion",
      bullets: [
        "Cargás ventas, fletes, compras o adelantos en 3 segundos mandando un mensaje corto o foto desde el celular.",
        "Calcula ganancia neta en vivo, alertas de presupuesto por rubro y resumen diario/mensual con un comando (/hoy).",
        "Sincroniza automáticamente con Google Sheets o base SQL propia para que vos y tus socios vean la caja real.",
      ],
    },
    {
      id: "webs",
      tabLabel: "Webs que Venden",
      roleTitle: "Sitios Rápidos + Panel Autoadministrable",
      scopeBadge: "Next.js + Ads",
      briefProfile: "web",
      bullets: [
        "Reemplaza WordPress lentos por sitios que cargan en 0,35s para no perder ni un clic pago de Meta o Google Ads.",
        "Incluye panel /admin privado para cambiar fotos, precios o promociones en 30 segundos sin pagar mantenimiento.",
        "Mide exactamente qué anuncio y qué botón generan consultas reales en WhatsApp (GA4 + Pixel).",
      ],
    },
    {
      id: "systems",
      tabLabel: "Sistemas Propios",
      roleTitle: "Plataformas Internas & Fin del Caos en Excel",
      scopeBadge: ".NET 10 + SQL",
      briefProfile: "sistema",
      bullets: [
        "Unificá clientes, stock, cuentas corrientes, turnos o sucursales en un sistema propio hecho a tu operación.",
        "Acceso por roles y doble factor de seguridad (AuthMotion) sin pagar licencias mensuales por empleado en dólares.",
        "Conecta con tus pasarelas de cobro, WhatsApp, facturación o APIs actuales con entregas semanales probables.",
      ],
    },
    {
      id: "agencies",
      tabLabel: "Agencias (NDA)",
      roleTitle: "Socio Técnico en Marca Blanca",
      scopeBadge: "Figma → Next.js / IA",
      briefProfile: "agencia",
      bullets: [
        "Maquetación fiel a Figma en React / Next.js con animaciones cuidadas y 100/100 en PageSpeed listas para tu cliente.",
        "Desarrollo de bots WhatsApp IA y paneles a medida bajo acuerdo de confidencialidad (NDA) con tu marca.",
        "Contás con nuestros casos y sistemas reales en producción como muestra comercial para presentar a tus clientes.",
      ],
    },
  ],
  en: [
    {
      id: "bots",
      tabLabel: "WhatsApp AI 24/7",
      roleTitle: "24/7 Sales Assistant & Auto-Booking",
      scopeBadge: "AI Agents",
      briefProfile: "automatizacion",
      bullets: [
        "Replies to pricing, stock, and booking questions in under 2 seconds around the clock using your exact rates.",
        "Books appointments straight into Google Calendar with automated reminders to cut no-shows.",
        "Hands off qualified buyers to your human team with a structured lead brief ready to close.",
      ],
    },
    {
      id: "cashflow",
      tabLabel: "Cashflow Bot",
      roleTitle: "Daily Cash & Expense Tracking via Chat",
      scopeBadge: "WhatsApp / Telegram",
      briefProfile: "automatizacion",
      bullets: [
        "Log sales, vendor bills, and field expenses in 3 seconds with a quick chat message from your phone.",
        "Instant net-margin dashboard, category cap alerts, and daily/monthly summaries on command.",
        "Syncs live with Google Sheets or your private SQL ledger so partners share one source of truth.",
      ],
    },
    {
      id: "webs",
      tabLabel: "Webs That Sell",
      roleTitle: "High-Speed Websites + Own /admin Panel",
      scopeBadge: "Next.js + Ads",
      briefProfile: "web",
      bullets: [
        "Replaces sluggish WordPress sites with 0.35s mobile pages so paid Meta & Google Ads clicks convert.",
        "Includes a private /admin dashboard to update photos, pricing, and offers in 30 seconds without dev fees.",
        "Full attribution tracking showing exactly which campaign drives real WhatsApp leads.",
      ],
    },
    {
      id: "systems",
      tabLabel: "Custom Systems",
      roleTitle: "Internal Platforms & End of Spreadsheet Chaos",
      scopeBadge: ".NET 10 + SQL",
      briefProfile: "sistema",
      bullets: [
        "Consolidate clients, inventory, balances, or multi-branch operations in a platform built around your workflow.",
        "Role-based permissions and 2FA security (AuthMotion) with zero recurring per-user SaaS licenses.",
        "Integrates cleanly with payment gateways, WhatsApp, and existing APIs with weekly testable builds.",
      ],
    },
    {
      id: "agencies",
      tabLabel: "Agencies (NDA)",
      roleTitle: "White-Label Engineering Partner",
      scopeBadge: "Figma → Next.js / AI",
      briefProfile: "agencia",
      bullets: [
        "Pixel-accurate Figma builds in React / Next.js with crisp motion and 100/100 PageSpeed for your clients.",
        "Custom AI bots and admin dashboards delivered strictly under NDA with your agency branding.",
        "Use our live production cases and systems as proven showcase references when pitching your clients.",
      ],
    },
  ],
};

export function Services({ locale }: { locale: string }) {
  const isEn = locale === "en";
  const tabs = SERVICE_TABS[isEn ? "en" : "es"];
  const [activeIdx, setActiveIdx] = useState(0);
  const current = tabs[activeIdx] ?? tabs[0];

  return (
    <section
      id="services"
      aria-label={isEn ? "What I solve" : "Qué resuelvo"}
      className="mx-auto max-w-[760px] py-20 md:py-24 scroll-mt-20"
    >
      <Reveal>
        <h2 className="numbered-heading">
          <span>{isEn ? "What I Solve" : "Qué resuelvo"}</span>
        </h2>

        <div className="flex flex-col md:flex-row gap-6 md:gap-8 min-h-[260px]">
        {/* Vertical Tab List (Horizontal scrollable on mobile) */}
        <div
          role="tablist"
          aria-label={isEn ? "Service categories" : "Categorías de servicio"}
          className="flex md:flex-col overflow-x-auto md:overflow-visible border-b-2 md:border-b-0 md:border-l-2 border-[var(--surface-solid)] shrink-0 md:w-[190px]"
        >
          {tabs.map((tab, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIdx(idx)}
                className={`relative px-4 py-2.5 text-left font-mono text-[13px] whitespace-nowrap cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-[var(--accent)] ${
                  isActive
                    ? "text-[var(--accent)] bg-[var(--surface-card)]"
                    : "text-[var(--muted)] hover:text-[var(--accent)] hover:bg-[var(--surface-card)]/60"
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="hidden md:block absolute -left-[2px] top-0 bottom-0 w-[2px] bg-[var(--accent)]"
                  />
                )}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="md:hidden absolute left-0 right-0 -bottom-[2px] h-[2px] bg-[var(--accent)]"
                  />
                )}
                {tab.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Active Tab Panel */}
        <div role="tabpanel" className="flex-1 pt-1 md:pl-2">
          <h3 className="text-lg sm:text-[21px] font-semibold text-[var(--fg)] leading-snug">
            <span>{current.roleTitle} </span>
            <span className="text-[var(--accent)]">@ {current.scopeBadge}</span>
          </h3>

          <ul className="mt-4 space-y-3 list-none m-0 p-0">
            {current.bullets.map((bullet) => (
              <li
                key={bullet}
                className="relative pl-6 text-[15px] text-[var(--muted)] leading-relaxed"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0.5 font-mono text-sm text-[var(--accent)]"
                >
                  ▸
                </span>
                {bullet}
              </li>
            ))}
          </ul>

          <div className="mt-6">
            <TrackedInternalLink
              href={`/brief?perfil=${current.briefProfile}`}
              trackLabel={`Service Tab CTA ${current.tabLabel}`}
              trackLocation="Services"
              className="inline-flex items-center gap-2 font-mono text-[13px] text-[var(--accent)] hover:underline underline-offset-4 no-underline"
            >
              <span>
                {isEn
                  ? `Quote ${current.tabLabel}`
                  : `Cotizar ${current.tabLabel}`}
              </span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </TrackedInternalLink>
          </div>
        </div>
      </div>
      </Reveal>
    </section>
  );
}
