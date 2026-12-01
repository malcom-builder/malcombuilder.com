"use client";

import { useState, useEffect } from "react";
import { useLocale } from "next-intl";
import {
  RotateCcw,
  CheckCheck,
  Calendar,
  Sparkles,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  UserCheck,
} from "lucide-react";

interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  time: string;
}

interface WhatsAppScenario {
  id: string;
  label: string;
  businessName: string;
  messages: ChatMessage[];
  crmStates: {
    status: string;
    leadName: string;
    intent: string;
    detailLabel: string;
    detailValue: string;
    actionBadge: string;
    responseTime: string;
  }[];
}

interface LedgerRow {
  id: string;
  concept: string;
  category: string;
  amount: string;
  type: "in" | "out";
  isNew?: boolean;
}

interface CashflowStepState {
  income: string;
  expenses: string;
  net: string;
  budgetPct: number;
  budgetNote: string;
  rows: LedgerRow[];
}

interface CashflowScenario {
  id: string;
  label: string;
  channelName: string;
  messages: ChatMessage[];
  states: CashflowStepState[];
}

const WHATSAPP_SCENARIOS: Record<"es" | "en", WhatsAppScenario[]> = {
  es: [
    {
      id: "clinica",
      label: "Clínica / Consultorio",
      businessName: "Clínica Estética · Recepción IA",
      messages: [
        {
          id: "m1",
          sender: "user",
          text: "Hola! Quería saber el valor de la consulta de evaluación facial y si tienen turno esta semana.",
          time: "10:14",
        },
        {
          id: "m2",
          sender: "bot",
          text: "¡Hola Sofía! La evaluación facial dura 40 min e incluye diagnóstico digital ($35.000, se descuenta del tratamiento). Tengo libre jueves 16:00 o viernes 11:30. ¿Cuál te queda mejor?",
          time: "10:14",
        },
        {
          id: "m3",
          sender: "user",
          text: "El jueves a las 16 me viene bárbaro.",
          time: "10:15",
        },
        {
          id: "m4",
          sender: "bot",
          text: "Listo, agendé tu turno para el jueves 16:00 hs en Google Calendar. Te envié el recordatorio automático 24 hs antes.",
          time: "10:15",
        },
      ],
      crmStates: [
        {
          status: "Consulta entrante",
          leadName: "Sofía M.",
          intent: "Evaluación facial",
          detailLabel: "Disponibilidad",
          detailValue: "Consultando esta semana",
          actionBadge: "Leyendo precios y agenda en tiempo real...",
          responseTime: "1.6 s",
        },
        {
          status: "Lead calificado",
          leadName: "Sofía M.",
          intent: "Evaluación facial ($35.000)",
          detailLabel: "Opciones ofrecidas",
          detailValue: "Jueves 16:00 / Viernes 11:30",
          actionBadge: "2 horarios libres bloqueados temporalmente",
          responseTime: "1.6 s",
        },
        {
          status: "Confirmando horario",
          leadName: "Sofía M.",
          intent: "Evaluación facial ($35.000)",
          detailLabel: "Horario elegido",
          detailValue: "Jueves 16:00 hs",
          actionBadge: "Creando evento en Google Calendar...",
          responseTime: "1.4 s",
        },
        {
          status: "Turno agendado solo",
          leadName: "Sofía M.",
          intent: "Evaluación facial ($35.000)",
          detailLabel: "Turno confirmado",
          detailValue: "Jueves 16:00 hs · Consultorio 2",
          actionBadge: "Sincronizado en Google Calendar + Recordatorio 24h activo",
          responseTime: "1.4 s",
        },
      ],
    },
    {
      id: "pyme",
      label: "Empresas / Servicios B2B",
      businessName: "Distribuidora & Servicios · Ventas IA",
      messages: [
        {
          id: "p1",
          sender: "user",
          text: "Buenas, necesito cotizar 40 unidades para entregar en Zona Norte esta semana.",
          time: "18:42",
        },
        {
          id: "p2",
          sender: "bot",
          text: "¡Hola Martín! Tenemos stock inmediato para las 40 unidades. Por ese volumen aplicás a lista mayorista (-15%) con envío bonificado a Zona Norte. ¿Facturamos con CUIT de empresa?",
          time: "18:42",
        },
        {
          id: "p3",
          sender: "user",
          text: "Sí, Responsable Inscripto. Pasame el presupuesto formal.",
          time: "18:43",
        },
        {
          id: "p4",
          sender: "bot",
          text: "Excelente. Ya generé la cotización #4082 y derivé tu ficha prioritaria a nuestro ejecutivo mayorista para coordinar el despacho.",
          time: "18:43",
        },
      ],
      crmStates: [
        {
          status: "Detectando volumen",
          leadName: "Martín R.",
          intent: "Pedido 40 u. · Zona Norte",
          detailLabel: "Lista aplicable",
          detailValue: "Mayorista (-15%)",
          actionBadge: "Verificando stock y regla de envío...",
          responseTime: "1.8 s",
        },
        {
          status: "Lead Mayorista",
          leadName: "Martín R.",
          intent: "Pedido 40 u. · Stock confirmado",
          detailLabel: "Condición",
          detailValue: "Envío bonificado Zona Norte",
          actionBadge: "Solicitando condición fiscal para cotización",
          responseTime: "1.8 s",
        },
        {
          status: "Listo para cierre",
          leadName: "Martín R. (Empresa RI)",
          intent: "40 unidades · Factura A",
          detailLabel: "Cotización",
          detailValue: "Generando PDF #4082",
          actionBadge: "Armando resumen para vendedor humano...",
          responseTime: "1.5 s",
        },
        {
          status: "Derivado con ficha lista",
          leadName: "Martín R. (Empresa RI)",
          intent: "Cotización #4082 enviada",
          detailLabel: "Prioridad comercial",
          detailValue: "Alta · Cierre mayorista",
          actionBadge: "Alerta enviada al vendedor con historial resumido",
          responseTime: "1.5 s",
        },
      ],
    },
  ],
  en: [
    {
      id: "clinica",
      label: "Clinic / Appointments",
      businessName: "Aesthetic Clinic · AI Front Desk",
      messages: [
        {
          id: "m1",
          sender: "user",
          text: "Hi! How much is the facial consultation and do you have any slots open this week?",
          time: "10:14",
        },
        {
          id: "m2",
          sender: "bot",
          text: "Hi Sofia! The 40-min facial evaluation is $80 (credited toward treatment). I have Thursday at 4:00 PM or Friday at 11:30 AM open. Which works best for you?",
          time: "10:14",
        },
        {
          id: "m3",
          sender: "user",
          text: "Thursday at 4 PM works great.",
          time: "10:15",
        },
        {
          id: "m4",
          sender: "bot",
          text: "All set! You are booked for Thursday at 4:00 PM in Google Calendar. An automatic reminder will be sent 24h before.",
          time: "10:15",
        },
      ],
      crmStates: [
        {
          status: "Incoming inquiry",
          leadName: "Sofia M.",
          intent: "Facial consultation",
          detailLabel: "Availability",
          detailValue: "Checking this week",
          actionBadge: "Reading live pricing & calendar slots...",
          responseTime: "1.6 s",
        },
        {
          status: "Qualified Lead",
          leadName: "Sofia M.",
          intent: "Facial consultation ($80)",
          detailLabel: "Slots offered",
          detailValue: "Thu 4:00 PM / Fri 11:30 AM",
          actionBadge: "2 open slots temporarily held",
          responseTime: "1.6 s",
        },
        {
          status: "Locking slot",
          leadName: "Sofia M.",
          intent: "Facial consultation ($80)",
          detailLabel: "Selected time",
          detailValue: "Thursday 4:00 PM",
          actionBadge: "Creating Google Calendar event...",
          responseTime: "1.4 s",
        },
        {
          status: "Booked automatically",
          leadName: "Sofia M.",
          intent: "Facial consultation ($80)",
          detailLabel: "Confirmed slot",
          detailValue: "Thursday 4:00 PM · Room 2",
          actionBadge: "Synced to Google Calendar + 24h reminder active",
          responseTime: "1.4 s",
        },
      ],
    },
    {
      id: "pyme",
      label: "B2B / Commercial Sales",
      businessName: "B2B Supply · AI Sales Rep",
      messages: [
        {
          id: "p1",
          sender: "user",
          text: "Hello, I need a quote for 40 units delivered to North District this week.",
          time: "18:42",
        },
        {
          id: "p2",
          sender: "bot",
          text: "Hi Martin! We have immediate stock for 40 units. That volume qualifies for wholesale tier (-15%) with free shipping. Should we prepare a corporate invoice?",
          time: "18:42",
        },
        {
          id: "p3",
          sender: "user",
          text: "Yes, corporate account. Please send the formal quote.",
          time: "18:43",
        },
        {
          id: "p4",
          sender: "bot",
          text: "Done. I generated Quote #4082 and routed your priority brief to our senior account rep to finalize dispatch.",
          time: "18:43",
        },
      ],
      crmStates: [
        {
          status: "Checking volume",
          leadName: "Martin R.",
          intent: "40 units · North District",
          detailLabel: "Pricing tier",
          detailValue: "Wholesale (-15%)",
          actionBadge: "Checking inventory & delivery rules...",
          responseTime: "1.8 s",
        },
        {
          status: "Wholesale Lead",
          leadName: "Martin R.",
          intent: "40 units · Stock confirmed",
          detailLabel: "Terms",
          detailValue: "Free shipping included",
          actionBadge: "Confirming billing details for quote",
          responseTime: "1.8 s",
        },
        {
          status: "Ready to close",
          leadName: "Martin R. (Corporate)",
          intent: "40 units · Wholesale Quote",
          detailLabel: "Document",
          detailValue: "Generating PDF #4082",
          actionBadge: "Preparing handoff summary for human rep...",
          responseTime: "1.5 s",
        },
        {
          status: "Handed off to rep",
          leadName: "Martin R. (Corporate)",
          intent: "Quote #4082 delivered",
          detailLabel: "Sales priority",
          detailValue: "High · Wholesale closing",
          actionBadge: "Rep notified with full lead summary",
          responseTime: "1.5 s",
        },
      ],
    },
  ],
};

const CASHFLOW_SCENARIOS: Record<"es" | "en", CashflowScenario> = {
  es: {
    id: "caja",
    label: "Carga diaria por chat",
    channelName: "Bot de Caja · WhatsApp / Telegram",
    messages: [
      {
        id: "c1",
        sender: "user",
        text: "Cobré $420.000 de anticipo Cliente Sur por transferencia",
        time: "11:20",
      },
      {
        id: "c2",
        sender: "bot",
        text: "✓ Ingreso registrado: +$420.000 en Ventas (Transferencia). Margen neto del mes actualizado: $2.260.000.",
        time: "11:20",
      },
      {
        id: "c3",
        sender: "user",
        text: "Pagué $85.000 de pauta Meta Ads con tarjeta",
        time: "11:21",
      },
      {
        id: "c4",
        sender: "bot",
        text: "✓ Gasto registrado: -$85.000 en Marketing. Tope mensual de Marketing al 68% ($275.000 / $400.000). Quedan $2.175.000 limpios.",
        time: "11:21",
      },
    ],
    states: [
      {
        income: "$ 3.420.000",
        expenses: "$ 1.580.000",
        net: "$ 1.840.000",
        budgetPct: 48,
        budgetNote: "Presupuesto Marketing: 48% usado",
        rows: [
          {
            id: "r1",
            concept: "Proveedores insumos",
            category: "Operación",
            amount: "- $ 310.000",
            type: "out",
          },
          {
            id: "r2",
            concept: "Factura Mensual #118",
            category: "Ventas",
            amount: "+ $ 690.000",
            type: "in",
          },
        ],
      },
      {
        income: "$ 3.840.000",
        expenses: "$ 1.580.000",
        net: "$ 2.260.000",
        budgetPct: 48,
        budgetNote: "Ingreso sumado en tiempo real (+ $420.000)",
        rows: [
          {
            id: "r3",
            concept: "Anticipo Cliente Sur",
            category: "Ventas · Banco",
            amount: "+ $ 420.000",
            type: "in",
            isNew: true,
          },
          {
            id: "r1",
            concept: "Proveedores insumos",
            category: "Operación",
            amount: "- $ 310.000",
            type: "out",
          },
          {
            id: "r2",
            concept: "Factura Mensual #118",
            category: "Ventas",
            amount: "+ $ 690.000",
            type: "in",
          },
        ],
      },
      {
        income: "$ 3.840.000",
        expenses: "$ 1.580.000",
        net: "$ 2.260.000",
        budgetPct: 48,
        budgetNote: "Clasificando egreso en rubro Marketing...",
        rows: [
          {
            id: "r3",
            concept: "Anticipo Cliente Sur",
            category: "Ventas · Banco",
            amount: "+ $ 420.000",
            type: "in",
          },
          {
            id: "r1",
            concept: "Proveedores insumos",
            category: "Operación",
            amount: "- $ 310.000",
            type: "out",
          },
          {
            id: "r2",
            concept: "Factura Mensual #118",
            category: "Ventas",
            amount: "+ $ 690.000",
            type: "in",
          },
        ],
      },
      {
        income: "$ 3.840.000",
        expenses: "$ 1.665.000",
        net: "$ 2.175.000",
        budgetPct: 68,
        budgetNote: "Presupuesto Marketing: 68% ($275k / $400k)",
        rows: [
          {
            id: "r4",
            concept: "Pauta Meta Ads",
            category: "Marketing · Tarjeta",
            amount: "- $ 85.000",
            type: "out",
            isNew: true,
          },
          {
            id: "r3",
            concept: "Anticipo Cliente Sur",
            category: "Ventas · Banco",
            amount: "+ $ 420.000",
            type: "in",
          },
          {
            id: "r1",
            concept: "Proveedores insumos",
            category: "Operación",
            amount: "- $ 310.000",
            type: "out",
          },
        ],
      },
    ],
  },
  en: {
    id: "caja",
    label: "Daily chat logging",
    channelName: "Cashflow Bot · WhatsApp / Telegram",
    messages: [
      {
        id: "c1",
        sender: "user",
        text: "Received $4,200 deposit from South Client via wire",
        time: "11:20",
      },
      {
        id: "c2",
        sender: "bot",
        text: "✓ Income logged: +$4,200 in Sales (Wire). Updated monthly net margin: $22,600.",
        time: "11:20",
      },
      {
        id: "c3",
        sender: "user",
        text: "Paid $850 for Meta Ads campaign with corporate card",
        time: "11:21",
      },
      {
        id: "c4",
        sender: "bot",
        text: "✓ Expense logged: -$850 in Marketing. Monthly Marketing cap at 68% ($2,750 / $4,000). Net cash available: $21,750.",
        time: "11:21",
      },
    ],
    states: [
      {
        income: "$ 34,200",
        expenses: "$ 15,800",
        net: "$ 18,400",
        budgetPct: 48,
        budgetNote: "Marketing budget: 48% used",
        rows: [
          {
            id: "r1",
            concept: "Supplier restock",
            category: "Operations",
            amount: "- $ 3,100",
            type: "out",
          },
          {
            id: "r2",
            concept: "Monthly Invoice #118",
            category: "Sales",
            amount: "+ $ 6,900",
            type: "in",
          },
        ],
      },
      {
        income: "$ 38,400",
        expenses: "$ 15,800",
        net: "$ 22,600",
        budgetPct: 48,
        budgetNote: "Income added in real time (+ $4,200)",
        rows: [
          {
            id: "r3",
            concept: "South Client Deposit",
            category: "Sales · Wire",
            amount: "+ $ 4,200",
            type: "in",
            isNew: true,
          },
          {
            id: "r1",
            concept: "Supplier restock",
            category: "Operations",
            amount: "- $ 3,100",
            type: "out",
          },
          {
            id: "r2",
            concept: "Monthly Invoice #118",
            category: "Sales",
            amount: "+ $ 6,900",
            type: "in",
          },
        ],
      },
      {
        income: "$ 38,400",
        expenses: "$ 15,800",
        net: "$ 22,600",
        budgetPct: 48,
        budgetNote: "Categorizing expense under Marketing...",
        rows: [
          {
            id: "r3",
            concept: "South Client Deposit",
            category: "Sales · Wire",
            amount: "+ $ 4,200",
            type: "in",
          },
          {
            id: "r1",
            concept: "Supplier restock",
            category: "Operations",
            amount: "- $ 3,100",
            type: "out",
          },
          {
            id: "r2",
            concept: "Monthly Invoice #118",
            category: "Sales",
            amount: "+ $ 6,900",
            type: "in",
          },
        ],
      },
      {
        income: "$ 38,400",
        expenses: "$ 16,650",
        net: "$ 21,750",
        budgetPct: 68,
        budgetNote: "Marketing budget: 68% ($2.75k / $4k)",
        rows: [
          {
            id: "r4",
            concept: "Meta Ads Campaign",
            category: "Marketing · Card",
            amount: "- $ 850",
            type: "out",
            isNew: true,
          },
          {
            id: "r3",
            concept: "South Client Deposit",
            category: "Sales · Wire",
            amount: "+ $ 4,200",
            type: "in",
          },
          {
            id: "r1",
            concept: "Supplier restock",
            category: "Operations",
            amount: "- $ 3,100",
            type: "out",
          },
        ],
      },
    ],
  },
};

export function BotLiveDemo({ slug }: { slug: "whatsapp-ia" | "cashflow-bot" }) {
  const rawLocale = useLocale();
  const locale: "es" | "en" = rawLocale === "en" ? "en" : "es";

  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [runId, setRunId] = useState(0);

  const isWhatsApp = slug === "whatsapp-ia";
  const waScenarios = WHATSAPP_SCENARIOS[locale];
  const currentWa = waScenarios[scenarioIdx] ?? waScenarios[0];
  const currentCashflow = CASHFLOW_SCENARIOS[locale];

  const totalMessages = isWhatsApp
    ? currentWa.messages.length
    : currentCashflow.messages.length;

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setStepIdx(totalMessages - 1);
      return;
    }

    setStepIdx(0);
    const timers: ReturnType<typeof setTimeout>[] = [];

    for (let i = 1; i < totalMessages; i++) {
      timers.push(
        setTimeout(() => {
          setStepIdx(i);
        }, i * 1650)
      );
    }

    return () => {
      timers.forEach((t) => clearTimeout(t));
    };
  }, [scenarioIdx, runId, totalMessages, slug]);

  const handleReplay = () => {
    setRunId((r) => r + 1);
  };

  if (isWhatsApp) {
    const visibleMessages = currentWa.messages.slice(0, stepIdx + 1);
    const crm = currentWa.crmStates[stepIdx] ?? currentWa.crmStates[0];
    const isFinished = stepIdx >= totalMessages - 1;

    return (
      <div className="p-4 sm:p-6 bg-[var(--bg-deep)] space-y-4">
        {/* Top Scenario Selector + Replay */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--border)]">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[11px] text-[var(--subtle)] mr-1">
              {locale === "en" ? "Case:" : "Rubro:"}
            </span>
            {waScenarios.map((sc, idx) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => setScenarioIdx(idx)}
                className={`px-2.5 py-1 rounded-md text-xs cursor-pointer transition-colors border ${
                  idx === scenarioIdx
                    ? "bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-medium"
                    : "bg-[var(--surface)] text-[var(--muted)] border-[var(--border)] hover:text-[var(--fg)]"
                }`}
              >
                {sc.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono text-[var(--muted)] hover:text-[var(--accent)] bg-[var(--surface)] border border-[var(--border)] cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3 h-3" aria-hidden="true" />
            <span>{locale === "en" ? "Replay flow" : "Repetir flujo"}</span>
          </button>
        </div>

        {/* Split View: Chat on Left, Live CRM on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* WhatsApp Chat Panel */}
          <div className="lg:col-span-7 rounded-xl border border-[var(--border)] bg-[var(--surface)] flex flex-col justify-between overflow-hidden">
            <div className="px-4 py-2.5 border-b border-[var(--border)] bg-[var(--surface-card)] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                <span className="text-xs font-semibold text-[var(--fg)]">
                  {currentWa.businessName}
                </span>
              </div>
              <span className="font-mono text-[11px] text-[var(--accent)]">
                {locale === "en" ? "24/7 Active" : "Activo 24/7"}
              </span>
            </div>

            <div className="p-4 space-y-2.5 min-h-[250px] flex flex-col justify-center">
              {visibleMessages.map((msg) => {
                const isBot = msg.sender === "bot";
                return (
                  <div
                    key={msg.id}
                    className={`flex ${isBot ? "justify-start" : "justify-end"}`}
                  >
                    <div
                      className={`max-w-[86%] rounded-xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed border ${
                        isBot
                          ? "bg-[var(--surface-card)] border-[var(--border-strong)] text-[var(--fg)]"
                          : "bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--fg)]"
                      }`}
                    >
                      <p>{msg.text}</p>
                      <div className="mt-1 flex items-center justify-end gap-1 font-mono text-[10px] text-[var(--subtle)]">
                        <span>{msg.time}</span>
                        {!isBot && (
                          <CheckCheck
                            className="w-3 h-3 text-[var(--accent)]"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {!isFinished && (
                <div className="flex items-center gap-2 text-xs font-mono text-[var(--subtle)] pt-1">
                  <Sparkles className="w-3.5 h-3.5 text-[var(--accent)] animate-pulse" />
                  <span>
                    {locale === "en"
                      ? "Processing message & updating CRM..."
                      : "Procesando mensaje y actualizando CRM..."}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Live CRM & Calendar Impact Panel */}
          <div className="lg:col-span-5 rounded-xl border border-[var(--border)] bg-[var(--surface-card)] p-4 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2.5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--subtle)]">
                  {locale === "en" ? "Live CRM & Calendar" : "Impacto en CRM y Agenda"}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--accent)]">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  {crm.responseTime}
                </span>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[var(--muted)]">
                    {locale === "en" ? "Lead status" : "Estado del lead"}
                  </span>
                  <span className="tech-pill !py-0.5 !px-2.5 !text-[11px]">
                    {crm.status}
                  </span>
                </div>

                <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-deep)] p-3 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[var(--subtle)]">
                      {locale === "en" ? "Contact" : "Contacto"}
                    </span>
                    <span className="font-semibold text-[var(--fg)] inline-flex items-center gap-1">
                      <UserCheck className="w-3.5 h-3.5 text-[var(--accent)]" />
                      {crm.leadName}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[var(--subtle)]">
                      {locale === "en" ? "Detected need" : "Interés detectado"}
                    </span>
                    <span className="font-medium text-[var(--fg)] text-right">
                      {crm.intent}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs pt-1 border-t border-[var(--border)]">
                    <span className="text-[var(--subtle)]">{crm.detailLabel}</span>
                    <span className="font-mono text-[11px] text-[var(--accent)] text-right">
                      {crm.detailValue}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] p-3 flex items-start gap-2.5">
              <Calendar
                className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="space-y-0.5">
                <div className="text-xs font-semibold text-[var(--fg)]">
                  {crm.actionBadge}
                </div>
                <p className="text-[11px] text-[var(--muted)]">
                  {locale === "en"
                    ? "Zero human intervention required."
                    : "Sin intervención manual del equipo."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Cashflow Bot Live Demo
  const visibleMessages = currentCashflow.messages.slice(0, stepIdx + 1);
  const ledgerState =
    currentCashflow.states[stepIdx] ?? currentCashflow.states[0];
  const isFinished = stepIdx >= totalMessages - 1;

  return (
    <div className="p-4 sm:p-6 bg-[var(--bg-deep)] space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--border)]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
          <span className="font-mono text-xs text-[var(--fg)]">
            {currentCashflow.channelName}
          </span>
        </div>

        <button
          type="button"
          onClick={handleReplay}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono text-[var(--muted)] hover:text-[var(--accent)] bg-[var(--surface)] border border-[var(--border)] cursor-pointer transition-colors"
        >
          <RotateCcw className="w-3 h-3" aria-hidden="true" />
          <span>{locale === "en" ? "Replay flow" : "Repetir flujo"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Chat Input Column */}
        <div className="lg:col-span-6 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 flex flex-col justify-between space-y-3 min-h-[260px]">
          <div className="space-y-2.5">
            {visibleMessages.map((msg) => {
              const isBot = msg.sender === "bot";
              return (
                <div
                  key={msg.id}
                  className={`flex ${isBot ? "justify-start" : "justify-end"}`}
                >
                  <div
                    className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed border ${
                      isBot
                        ? "bg-[var(--surface-card)] border-[var(--border-strong)] text-[var(--fg)]"
                        : "bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--fg)]"
                    }`}
                  >
                    <p>{msg.text}</p>
                    <div className="mt-1 flex items-center justify-end gap-1 font-mono text-[10px] text-[var(--subtle)]">
                      <span>{msg.time}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {!isFinished && (
            <div className="flex items-center gap-2 text-xs font-mono text-[var(--subtle)]">
              <Sparkles className="w-3.5 h-3.5 text-[var(--accent)] animate-pulse" />
              <span>
                {locale === "en"
                  ? "Updating monthly cashflow ledger..."
                  : "Actualizando tablero mensual de caja..."}
              </span>
            </div>
          )}
        </div>

        {/* Live Cashflow Dashboard Column */}
        <div className="lg:col-span-6 rounded-xl border border-[var(--border)] bg-[var(--surface-card)] p-4 flex flex-col justify-between space-y-4">
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-deep)] p-2.5">
              <div className="text-[10px] font-mono text-[var(--subtle)] uppercase">
                {locale === "en" ? "Income" : "Ingresos"}
              </div>
              <div className="font-mono text-xs sm:text-sm font-bold text-[var(--fg)] mt-0.5 tabular-nums">
                {ledgerState.income}
              </div>
            </div>
            <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-deep)] p-2.5">
              <div className="text-[10px] font-mono text-[var(--subtle)] uppercase">
                {locale === "en" ? "Expenses" : "Egresos"}
              </div>
              <div className="font-mono text-xs sm:text-sm font-bold text-[var(--fg)] mt-0.5 tabular-nums">
                {ledgerState.expenses}
              </div>
            </div>
            <div className="rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] p-2.5">
              <div className="text-[10px] font-mono text-[var(--accent)] uppercase">
                {locale === "en" ? "Net Cash" : "Margen Neto"}
              </div>
              <div className="font-mono text-xs sm:text-sm font-bold text-[var(--accent)] mt-0.5 tabular-nums">
                {ledgerState.net}
              </div>
            </div>
          </div>

          {/* Recent Rows */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-mono text-[var(--subtle)]">
              <span>
                {locale === "en"
                  ? "Live Movements"
                  : "Movimientos imputados al instante"}
              </span>
              <TrendingUp className="w-3.5 h-3.5 text-[var(--accent)]" />
            </div>
            <div className="space-y-1.5">
              {ledgerState.rows.map((row) => (
                <div
                  key={row.id}
                  className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs border transition-colors ${
                    row.isNew
                      ? "bg-[var(--accent-soft)] border-[var(--accent-border)]"
                      : "bg-[var(--bg-deep)] border-[var(--border)]"
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    {row.type === "in" ? (
                      <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
                    ) : (
                      <ArrowDownRight className="w-3.5 h-3.5 text-[var(--muted)] shrink-0" />
                    )}
                    <div className="truncate">
                      <span className="font-medium text-[var(--fg)]">
                        {row.concept}
                      </span>
                      <span className="text-[var(--subtle)] ml-2 text-[11px]">
                        · {row.category}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`font-mono text-xs font-semibold shrink-0 ml-2 tabular-nums ${
                      row.type === "in"
                        ? "text-[var(--accent)]"
                        : "text-[var(--fg)]"
                    }`}
                  >
                    {row.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Budget Progress Bar */}
          <div className="space-y-1.5 pt-1 border-t border-[var(--border)]">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-[var(--muted)]">{ledgerState.budgetNote}</span>
              <span className="font-mono text-[var(--accent)]">
                {ledgerState.budgetPct}%
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-[var(--bg-deep)] overflow-hidden">
              <div
                className="h-full bg-[var(--accent)] transition-all duration-500"
                style={{ width: `${ledgerState.budgetPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
