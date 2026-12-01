"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useLocale } from "next-intl";
import {
  Monitor,
  Smartphone,
  Play,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { BotLiveDemo } from "./BotLiveDemo";

interface LocalizedText {
  es: string;
  en: string;
}

interface Tab {
  id: string;
  label: LocalizedText;
  caption: LocalizedText;
  img?: string;
  liveDemoSlug?: "whatsapp-ia" | "cashflow-bot";
}

interface MockupConfig {
  url: string;
  embeddedFrame?: boolean;
  mobile?: string;
  mobileCaption?: LocalizedText;
  mobileEmbeddedFrame?: boolean;
  tabs: Tab[];
}

const mockups: Record<string, MockupConfig> = {
  "whatsapp-ia": {
    url: "bot.malcombuilder.com",
    tabs: [
      {
        id: "live",
        label: { es: "▶ Ver en acción", en: "▶ Live Demo" },
        caption: {
          es: "Demostración en vivo: el bot responde en menos de 2 segundos, califica al cliente y agenda o deriva con ficha lista.",
          en: "Live simulation: the bot replies in under 2 seconds, qualifies the lead, and books or routes with a full summary.",
        },
        liveDemoSlug: "whatsapp-ia",
      },
      {
        id: "crm",
        label: { es: "Simulador + CRM", en: "Simulator + CRM" },
        caption: {
          es: "Panel donde tu equipo ve cada conversación, el estado del lead y los turnos agendados sin tocar planillas.",
          en: "Dashboard where your team tracks every chat, lead status, and booked appointments without spreadsheets.",
        },
        img: "/images/projects/whatsapp-agent/simulator-crm.png",
      },
      {
        id: "showroom",
        label: { es: "Showroom Multi-Rubro", en: "Multi-Industry Showroom" },
        caption: {
          es: "Entrenamiento adaptado a tu negocio con tus precios reales, reglas de stock y horarios de atención.",
          en: "Custom-trained on your real pricing, inventory rules, and business hours.",
        },
        img: "/images/projects/whatsapp-agent/showroom-malcom.png",
      },
    ],
  },
  "cashflow-bot": {
    url: "caja.malcombuilder.com",
    embeddedFrame: true,
    tabs: [
      {
        id: "live",
        label: { es: "▶ Ver en acción", en: "▶ Live Demo" },
        caption: {
          es: "Demostración en vivo: mandás un mensaje corto por chat y el bot actualiza ingresos, gastos y topes del mes al instante.",
          en: "Live simulation: send a short chat message and the bot updates monthly income, expenses, and budget caps instantly.",
        },
        liveDemoSlug: "cashflow-bot",
      },
      {
        id: "ledger",
        label: { es: "Captura Tablero Mensual", en: "Monthly Ledger View" },
        caption: {
          es: "Vista consolidada del mes: margen neto limpio, alertas de desvíos por rubro y exportación contable en 1 clic.",
          en: "Consolidated monthly view: net cash margin, category budget alerts, and 1-click accounting export.",
        },
        img: "/images/projects/cashflow-bot/chat-ledger.png",
      },
    ],
  },
  "zolfo-medicina-estetica": {
    url: "zolfoestetica.com.ar",
    mobile: "/images/projects/zolfo-estetica/zolfo-mobile.png",
    mobileCaption: {
      es: "Versión móvil optimizada para tráfico de Instagram Ads con botón directo a WhatsApp y carga en 0.8 segundos.",
      en: "Mobile view optimized for Instagram Ads traffic with direct WhatsApp booking and 0.8s load time.",
    },
    tabs: [
      {
        id: "home",
        label: { es: "Portal Público", en: "Public Website" },
        caption: {
          es: "Portada pensada para convertir visitas en consultas de WhatsApp desde el primer vistazo.",
          en: "Hero designed to turn visitors into qualified WhatsApp bookings from the first impression.",
        },
        img: "/images/projects/zolfo-estetica/zolfo-hero.png",
      },
      {
        id: "admin",
        label: { es: "Panel /admin", en: "Admin Panel" },
        caption: {
          es: "Panel privado para que la clínica actualice tratamientos, fotos y precios en 30 segundos sin pagar a un programador.",
          en: "Private dashboard so the clinic updates treatments, photos, and pricing in 30 seconds without paying a developer.",
        },
        img: "/images/projects/zolfo-estetica/zolfo-panel-admin.png",
      },
      {
        id: "lighthouse",
        label: { es: "Velocidad Google", en: "Google Speed 99" },
        caption: {
          es: "Auditoría real de Google PageSpeed (99/100): evita que los pacientes abandonen el anuncio por demora de carga.",
          en: "Verified Google PageSpeed audit (99/100): prevents patients from bouncing on paid social ads.",
        },
        img: "/images/projects/zolfo-estetica/zolfo-lighthouse-browser.png",
      },
      {
        id: "space",
        label: { es: "Servicios", en: "Treatments" },
        caption: {
          es: "Fichas claras por tratamiento que responden dudas frecuentes antes de que el paciente escriba a recepción.",
          en: "Clear treatment cards that answer common questions before the patient messages the front desk.",
        },
        img: "/images/projects/zolfo-estetica/zolfo-card.png",
      },
    ],
  },
  nurestetica: {
    url: "nurestetica.com.ar",
    mobile: "/images/projects/nur-estetica/nur-mobile.webp",
    mobileCaption: {
      es: "Experiencia móvil fluida con navegación por tratamiento y reserva directa en un toque.",
      en: "Smooth mobile experience with treatment filtering and 1-tap appointment booking.",
    },
    tabs: [
      {
        id: "home",
        label: { es: "Inicio", en: "Home" },
        caption: {
          es: "Imagen institucional sobria que transmite confianza médica y guía directo a agendar turno.",
          en: "Clean medical branding that builds trust and guides visitors straight to booking.",
        },
        img: "/images/projects/nur-estetica/nur-hero.png",
      },
      {
        id: "ux",
        label: { es: "Especialidades", en: "Specialties" },
        caption: {
          es: "Organización por objetivos estéticos para que cada paciente encuentre su tratamiento en 2 clics.",
          en: "Organized by aesthetic goal so patients find their exact treatment in 2 clicks.",
        },
        img: "/images/projects/nur-estetica/nur-ui-ux.png",
      },
      {
        id: "cards",
        label: { es: "Catálogo", en: "Catalog" },
        caption: {
          es: "Detalle de sesiones, duración y cuidados previos con botón de consulta prearmado para cada servicio.",
          en: "Session details, duration, and pre-care notes with a pre-filled WhatsApp inquiry button per service.",
        },
        img: "/images/projects/nur-estetica/nur-cards.png",
      },
      {
        id: "lighthouse",
        label: { es: "Velocidad 100", en: "100/100 Speed" },
        caption: {
          es: "Puntaje perfecto 100/100 en Google: mejor posicionamiento orgánico y menor costo por clic en campañas.",
          en: "Perfect 100/100 Google score: stronger organic ranking and lower cost-per-click on ad campaigns.",
        },
        img: "/images/projects/nur-estetica/nur-lighthouse.png",
      },
    ],
  },
  pulse: {
    url: "pulse.malcombuilder.com",
    embeddedFrame: true,
    mobile: "/images/projects/pulse/mockup-mobile-telegram-alert.webp",
    mobileEmbeddedFrame: true,
    mobileCaption: {
      es: "Alerta instantánea al celular por Telegram/WhatsApp apenas un servidor o pasarela de cobro deja de responder.",
      en: "Instant mobile alert via Telegram/WhatsApp the moment a server or checkout gateway stops responding.",
    },
    tabs: [
      {
        id: "stats",
        label: { es: "Estado 24/7", en: "24/7 Uptime" },
        caption: {
          es: "Semáforo en tiempo real de tus sitios, tiendas y sistemas para detectar caídas antes que tus clientes.",
          en: "Real-time status board of your sites, stores, and APIs to catch downtime before your customers do.",
        },
        img: "/images/projects/pulse/stats.webp",
      },
      {
        id: "report",
        label: { es: "Reporte PDF", en: "SLA PDF Report" },
        caption: {
          es: "Informe ejecutivo listo para descargar y enviar a gerencia o clientes con disponibilidad mensual verificada.",
          en: "Executive PDF report ready to download and share with management or clients showing verified monthly uptime.",
        },
        img: "/images/projects/pulse/report.webp",
      },
      {
        id: "history",
        label: { es: "Historial", en: "Incident Log" },
        caption: {
          es: "Registro exacto de cada micro-corte, duración y tiempo de respuesta para auditar proveedores de hosting.",
          en: "Exact log of every outage, duration, and response time to hold hosting providers accountable.",
        },
        img: "/images/projects/pulse/reports-list.webp",
      },
      {
        id: "dashboard",
        label: { es: "Panel Global", en: "Global Panel" },
        caption: {
          es: "Vista centralizada multi-proyecto sin pagar licencias en dólares por cada monitor agregado.",
          en: "Centralized multi-project monitor without paying per-seat or per-endpoint SaaS fees.",
        },
        img: "/images/projects/pulse/dashboard.webp",
      },
    ],
  },
  authmotion: {
    url: "authmotion.malcombuilder.com",
    tabs: [
      {
        id: "overview",
        label: { es: "Panel General", en: "Overview" },
        caption: {
          es: "Control central de usuarios activos, sucursales y permisos de acceso sin abonos mensuales de Auth0 o Okta.",
          en: "Central control of active users, branches, and role permissions without recurring Auth0 or Okta fees.",
        },
        img: "/images/projects/auth-motion/card-overview.webp",
      },
      {
        id: "credentials",
        label: { es: "Seguridad 2FA", en: "2FA Security" },
        caption: {
          es: "Doble factor y bloqueo de sesiones sospechosas para proteger información sensible de tu empresa.",
          en: "Two-factor authentication and instant session revocation to protect sensitive company data.",
        },
        img: "/images/projects/auth-motion/card-credentials.webp",
      },
      {
        id: "console",
        label: { es: "Auditoría", en: "Audit Trail" },
        caption: {
          es: "Trazabilidad completa: sabés quién entró, desde qué dispositivo y qué cambios hizo en el sistema.",
          en: "Full audit trail: see who signed in, from which device, and what actions were taken.",
        },
        img: "/images/projects/auth-motion/card-console.webp",
      },
      {
        id: "login",
        label: { es: "Ingreso", en: "Sign-In Portal" },
        caption: {
          es: "Pantalla de acceso con la marca de tu empresa lista para conectar a todos tus sistemas internos.",
          en: "White-label sign-in portal branded for your company and ready to connect across all internal tools.",
        },
        img: "/images/projects/auth-motion/card-login.webp",
      },
    ],
  },
  smartwallet: {
    url: "smartwallet.malcombuilder.com",
    tabs: [
      {
        id: "dashboard",
        label: { es: "Saldos", en: "Balances" },
        caption: {
          es: "Posición consolidada en pesos, dólares y cuentas digitales en una sola pantalla clara para tesorería.",
          en: "Consolidated multi-currency balances and digital accounts on a single treasury screen.",
        },
        img: "/images/projects/smart-wallet/dashboard.webp",
      },
      {
        id: "virtual-card",
        label: { es: "Tarjetas", en: "Corporate Cards" },
        caption: {
          es: "Control de tarjetas corporativas y topes de gasto por equipo o proveedor en tiempo real.",
          en: "Real-time control of corporate cards and spending limits by team or vendor.",
        },
        img: "/images/projects/smart-wallet/virtual-card.webp",
      },
      {
        id: "transactions",
        label: { es: "Movimientos", en: "Transactions" },
        caption: {
          es: "Libro mayor auditable donde ningún cobro ni transferencia se duplica ni queda sin respaldo.",
          en: "Double-entry auditable ledger ensuring zero duplicate charges or unrecorded transfers.",
        },
        img: "/images/projects/smart-wallet/transactions.webp",
      },
      {
        id: "swap",
        label: { es: "Conversión", en: "FX Conversion" },
        caption: {
          es: "Simulación y cierre de cambio de divisa en dos pasos con cotización transparente.",
          en: "Two-step currency conversion with transparent rate calculation.",
        },
        img: "/images/projects/smart-wallet/swap.webp",
      },
      {
        id: "receipt",
        label: { es: "Comprobante", en: "Receipt" },
        caption: {
          es: "Comprobante automático con código único de operación listo para compartir con clientes o contabilidad.",
          en: "Instant transaction receipt with unique operation ID ready to share with clients or accounting.",
        },
        img: "/images/projects/smart-wallet/swapt-receipt.webp",
      },
    ],
  },
};

interface Props {
  slug: string;
  sectionLabel: string;
  desktopLabel: string;
  mobileLabel: string;
}

export function ProjectMockup({
  slug,
  sectionLabel,
  desktopLabel,
  mobileLabel,
}: Props) {
  const config = mockups[slug];
  const rawLocale = useLocale();
  const locale: "es" | "en" = rawLocale === "en" ? "en" : "es";

  const [activeTab, setActiveTab] = useState(0);
  const [deviceView, setDeviceView] = useState<"desktop" | "mobile">("desktop");
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const tabs = config?.tabs ?? [];
  const currentTab = tabs[activeTab] ?? tabs[0];
  const showToolbar = tabs.length > 1 || Boolean(config?.mobile);

  const imageTabs = tabs
    .map((tab, index) => ({ tab, index }))
    .filter((entry): entry is { tab: Tab & { img: string }; index: number } =>
      Boolean(entry.tab.img)
    );

  const canZoomCurrent =
    (deviceView === "desktop" && Boolean(currentTab?.img)) ||
    (deviceView === "mobile" && Boolean(config?.mobile));

  const activeCaption =
    deviceView === "mobile" && config?.mobileCaption
      ? config.mobileCaption[locale]
      : currentTab?.caption[locale] ?? "";

  useEffect(() => {
    if (!lightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxOpen(false);
      } else if (e.key === "ArrowRight" && deviceView === "desktop") {
        const currentPos = imageTabs.findIndex((t) => t.index === activeTab);
        if (currentPos !== -1 && imageTabs.length > 1) {
          const next = imageTabs[(currentPos + 1) % imageTabs.length];
          setActiveTab(next.index);
        }
      } else if (e.key === "ArrowLeft" && deviceView === "desktop") {
        const currentPos = imageTabs.findIndex((t) => t.index === activeTab);
        if (currentPos !== -1 && imageTabs.length > 1) {
          const prev =
            imageTabs[(currentPos - 1 + imageTabs.length) % imageTabs.length];
          setActiveTab(prev.index);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, activeTab, deviceView, imageTabs]);

  if (!config || !currentTab) return null;

  const lightboxImgSrc =
    deviceView === "mobile" && config.mobile
      ? config.mobile
      : currentTab.img ?? "";

  return (
    <section aria-label={sectionLabel} className="space-y-3">
      {showToolbar && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          {deviceView === "desktop" && config.tabs.length > 1 ? (
            <div
              className="flex flex-wrap gap-1.5"
              role="tablist"
              aria-label={sectionLabel}
            >
              {config.tabs.map((tab, idx) => {
                const isActive = idx === activeTab;
                const isLive = Boolean(tab.liveDemoSlug);
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(idx)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs cursor-pointer border transition-colors focus-visible:outline-2 focus-visible:outline-[var(--accent)] ${
                      isActive
                        ? "bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-medium"
                        : "bg-transparent text-[var(--muted)] border-[var(--border)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                    }`}
                  >
                    {isLive && (
                      <Play
                        className="w-3 h-3 fill-current"
                        aria-hidden="true"
                      />
                    )}
                    <span>
                      {tab.label[locale].replace(/^▶\s*/, "")}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <span className="spec-label">{mobileLabel}</span>
          )}

          {config.mobile && (
            <div
              role="group"
              aria-label="Selector de pantalla"
              className="inline-flex rounded-full border border-[var(--border)] bg-[var(--surface)] p-0.5 ml-auto"
            >
              <button
                type="button"
                onClick={() => setDeviceView("desktop")}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs cursor-pointer transition-colors ${
                  deviceView === "desktop"
                    ? "bg-[var(--accent-soft)] text-[var(--accent)] font-medium"
                    : "text-[var(--muted)] hover:text-[var(--fg)]"
                }`}
              >
                <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{desktopLabel}</span>
              </button>
              <button
                type="button"
                onClick={() => setDeviceView("mobile")}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs cursor-pointer transition-colors ${
                  deviceView === "mobile"
                    ? "bg-[var(--accent-soft)] text-[var(--accent)] font-medium"
                    : "text-[var(--muted)] hover:text-[var(--fg)]"
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{mobileLabel}</span>
              </button>
            </div>
          )}
        </div>
      )}

      {deviceView === "desktop" ? (
        <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-deep)] overflow-hidden shadow-[0_24px_60px_-20px_rgba(2,6,23,0.85)]">
          {(!config.embeddedFrame || currentTab.liveDemoSlug) && (
            <div className="h-8 px-4 border-b border-[var(--border)] bg-[var(--surface)] flex items-center justify-between gap-4">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2 h-2 rounded-full bg-[var(--border-strong)]" />
                <span className="w-2 h-2 rounded-full bg-[var(--border-strong)]" />
                <span className="w-2 h-2 rounded-full bg-[var(--border-strong)]" />
              </div>
              <span className="font-mono text-[11px] text-[var(--subtle)] truncate">
                {config.url}
              </span>
              <span className="font-mono text-[11px] text-[var(--subtle)] hidden sm:inline">
                {currentTab.label[locale].replace(/^▶\s*/, "")}
              </span>
            </div>
          )}

          {currentTab.liveDemoSlug ? (
            <BotLiveDemo slug={currentTab.liveDemoSlug} />
          ) : (
            currentTab.img && (
              <div
                onClick={() => setLightboxOpen(true)}
                className={`group relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-deep)] cursor-zoom-in ${
                  config.embeddedFrame ? "p-2 sm:p-3" : ""
                }`}
              >
                <Image
                  src={currentTab.img}
                  alt={`${slug} — ${currentTab.label[locale]}`}
                  fill
                  sizes="(max-width: 1024px) 95vw, 960px"
                  className={
                    config.embeddedFrame
                      ? "object-contain"
                      : "object-cover object-top"
                  }
                  priority
                />
              </div>
            )
          )}
        </div>
      ) : (
        config.mobile && (
          <div
            onClick={() => setLightboxOpen(true)}
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-10 flex justify-center cursor-zoom-in"
          >
            {config.mobileEmbeddedFrame ? (
              <div className="relative w-full max-w-[440px] aspect-[4/3] rounded-lg overflow-hidden bg-[var(--bg-deep)] border border-[var(--border)]">
                <Image
                  src={config.mobile}
                  alt={`${slug} — ${mobileLabel}`}
                  fill
                  sizes="(max-width: 640px) 92vw, 440px"
                  className="object-contain"
                />
              </div>
            ) : (
              <div className="w-full max-w-[290px] rounded-[28px] border-[5px] border-[var(--border-strong)] bg-[var(--bg-deep)] overflow-hidden shadow-2xl">
                <div className="relative aspect-[9/19] w-full overflow-hidden">
                  <Image
                    src={config.mobile}
                    alt={`${slug} — ${mobileLabel}`}
                    fill
                    sizes="290px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            )}
          </div>
        )
      )}

      {/* 1-Line Sales Caption + Step Counter + Lightbox Trigger */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-1 pt-0.5">
        <div className="flex items-start sm:items-center gap-2.5 text-xs sm:text-[13px] text-[var(--muted)]">
          {deviceView === "desktop" && config.tabs.length > 1 && (
            <span className="font-mono text-[11px] text-[var(--accent)] bg-[var(--accent-soft)] border border-[var(--accent-border)] px-2 py-0.5 rounded shrink-0">
              {activeTab + 1} / {config.tabs.length}
            </span>
          )}
          <span>{activeCaption}</span>
        </div>

        {canZoomCurrent && (
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--subtle)] hover:text-[var(--accent)] cursor-pointer transition-colors ml-auto"
          >
            <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{locale === "en" ? "Expand view" : "Ampliar captura"}</span>
          </button>
        )}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && canZoomCurrent && lightboxImgSrc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentTab.label[locale]}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-[var(--bg-deep)]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-between gap-4 max-w-6xl w-full mx-auto"
          >
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs text-[var(--accent)]">
                {config.url}
              </span>
              <span className="text-[var(--subtle)]">·</span>
              <span className="text-xs sm:text-sm font-semibold text-[var(--fg)]">
                {deviceView === "mobile"
                  ? mobileLabel
                  : currentTab.label[locale].replace(/^▶\s*/, "")}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label={locale === "en" ? "Close preview" : "Cerrar vista"}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-xs font-mono text-[var(--fg)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] cursor-pointer transition-colors"
            >
              <span>ESC</span>
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex-1 w-full max-w-6xl mx-auto my-4 flex items-center justify-center overflow-hidden"
          >
            <div className="relative w-full h-full min-h-[320px] max-h-[78vh]">
              <Image
                src={lightboxImgSrc}
                alt={`${slug} — ${currentTab.label[locale]}`}
                fill
                sizes="95vw"
                className="object-contain"
              />
            </div>

            {deviceView === "desktop" && imageTabs.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label={
                    locale === "en" ? "Previous screen" : "Pantalla anterior"
                  }
                  onClick={() => {
                    const pos = imageTabs.findIndex(
                      (t) => t.index === activeTab
                    );
                    const prev =
                      imageTabs[
                        (pos - 1 + imageTabs.length) % imageTabs.length
                      ];
                    setActiveTab(prev.index);
                  }}
                  className="absolute left-2 sm:left-4 p-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/90 text-[var(--fg)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] cursor-pointer transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label={
                    locale === "en" ? "Next screen" : "Pantalla siguiente"
                  }
                  onClick={() => {
                    const pos = imageTabs.findIndex(
                      (t) => t.index === activeTab
                    );
                    const next = imageTabs[(pos + 1) % imageTabs.length];
                    setActiveTab(next.index);
                  }}
                  className="absolute right-2 sm:right-4 p-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/90 text-[var(--fg)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] cursor-pointer transition-colors"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </>
            )}
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full mx-auto text-center"
          >
            <p className="text-xs sm:text-sm text-[var(--muted)]">
              {activeCaption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
