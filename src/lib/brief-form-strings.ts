export type PathId = "A" | "B" | "C" | "D" | "E";

export interface BriefOption {
  id: string;
  label: string;
}

export interface ProjectPathOption {
  id: PathId;
  label: string;
  desc: string;
}

export const briefStrings = {
  es: {
    header: {
      eyebrow: "Propuesta en < 24 hs hábiles · Precio fijo",
      title: "Contame qué querés resolver",
      directPrompt: "¿Preferís hablar directo sin formulario?",
      directWhatsapp: "Escribir por WhatsApp",
      step: "Paso",
      of: "de",
      next: "Siguiente",
      back: "Atrás",
      submit: "Recibir mi presupuesto",
      submitting: "Enviando...",
      required: "Completá este dato para continuar.",
      emailInvalid: "Ingresá un email válido.",
      chooseOption: "Elegí una opción.",
      consentRequired: "Aceptá la política de privacidad para enviar.",
      successTitle: "Listo, recibí tu consulta",
      successDesc:
        "Reviso tu caso hoy mismo y te respondo en menos de 24 horas hábiles con una propuesta clara y precio cerrado para",
      successFastTrack: "Si querés adelantarme algo ahora:",
    },
    step1: {
      title: "¿Qué necesitás lograr?",
      options: [
        {
          id: "A" as PathId,
          label: "Asistente WhatsApp 24/7 o Bot de Caja",
          desc: "Responder consultas en 2s, agendar turnos solos en Google Calendar o llevar gastos y cobros desde el chat.",
        },
        {
          id: "B" as PathId,
          label: "Sitio web rápido que convierta visitas en clientes",
          desc: "Web comercial nueva, reemplazo de WordPress lento o portal con panel propio para aprovechar tus anuncios.",
        },
        {
          id: "C" as PathId,
          label: "Sistema propio y salir del caos de Excel",
          desc: "Ordenar clientes, stock, cuentas corrientes o turnos en tu propia plataforma sin pagar licencias por usuario.",
        },
        {
          id: "D" as PathId,
          label: "Socio técnico en Marca Blanca (Agencias)",
          desc: "Maquetación fiel desde Figma, paneles o bots IA listos para entregar a tus clientes bajo acuerdo NDA.",
        },
        {
          id: "E" as PathId,
          label: "No estoy seguro — quiero orientación",
          desc: "Contame dónde hoy perdés ventas o tiempo y te propongo la solución más conveniente.",
        },
      ] satisfies ProjectPathOption[],
      qGoal: "Contame en una línea qué querés mejorar (opcional)",
      qGoalRequired: "Contame brevemente qué problema querés resolver *",
      placeholderGoal:
        "Ej: Recibimos muchas consultas por Instagram y tardamos en responder / Queremos renovar la web...",
    },
    step2: {
      title: "Mercado, tiempos e inversión",
      qMarket: "¿Desde dónde operás?",
      markets: [
        { id: "ar", label: "Argentina" },
        { id: "latam", label: "Uruguay / Chile / Latam" },
        { id: "es_eu", label: "España / Europa" },
        { id: "us_global", label: "EE.UU. / Internacional" },
      ],
      qTime: "¿Para cuándo lo necesitás?",
      timeOptions: [
        "Lo antes posible (1 a 2 semanas)",
        "En este mes (3 a 5 semanas)",
        "Por etapas / Sin urgencia",
      ],
      qBudget: "Inversión estimada",
      budgetHintUsd: "Valores en USD (en Argentina pagaderos también en pesos al MEP).",
      budgetHintEur: "Valores de referencia en EUR (€).",
      budgets: {
        directUsd: [
          { id: "below_floor", label: "Menos de $650 USD" },
          { id: "tier_1", label: "$650 – $1.500 USD (Web rápida o Bot)" },
          { id: "tier_2", label: "$1.500 – $3.500 USD (Portal + Panel / Automatización)" },
          { id: "tier_3", label: "Más de $3.500 USD (Sistema propio / Migración)" },
          { id: "tbd", label: "Necesito que me orientes" },
        ],
        directEur: [
          { id: "below_floor", label: "Menos de 900€" },
          { id: "tier_1", label: "900€ – 1.800€ (Web rápida o Bot)" },
          { id: "tier_2", label: "1.800€ – 3.800€ (Portal + Panel / Automatización)" },
          { id: "tier_3", label: "Más de 3.800€ (Sistema propio / Migración)" },
          { id: "tbd", label: "Necesito que me orientes" },
        ],
        agencyUsd: [
          { id: "below_floor", label: "Menos de $450 USD" },
          { id: "tier_1", label: "$450 – $900 USD (Landing / Bot marca blanca)" },
          { id: "tier_2", label: "$900 – $1.800 USD (Web multipágina / Panel)" },
          { id: "tier_3", label: "Más de $1.800 USD" },
          { id: "tbd", label: "Cotizar según Figma" },
        ],
        agencyEur: [
          { id: "below_floor", label: "Menos de 500€" },
          { id: "tier_1", label: "500€ – 950€ (Landing / Bot marca blanca)" },
          { id: "tier_2", label: "950€ – 2.100€ (Web multipágina / Panel)" },
          { id: "tier_3", label: "Más de 2.100€" },
          { id: "tbd", label: "Cotizar según Figma" },
        ],
      },
      belowFloorNote:
        "Los proyectos completos parten de $650 USD (o $450 USD en marca blanca). Si buscás una auditoría puntual o ajuste menor, envialo igual y lo reviso.",
    },
    step3: {
      title: "¿Adónde te envío la propuesta?",
      business: "Nombre de tu negocio, estudio o empresa",
      placeholderBusiness: "Ej: Clínica Norte / Distribuidora Sur",
      name: "Tu nombre",
      placeholderName: "Nombre",
      whatsapp: "WhatsApp",
      placeholderWhatsapp: "+54 9 ... / +34 6...",
      email: "Email",
      placeholderEmail: "nombre@empresa.com",
      notes: "Web actual, Instagram o link a Figma (opcional)",
      placeholderNotes: "https://...",
      consentPrefix: "Acepto la",
      consentLink: "Política de Privacidad",
      consentSuffix: "para recibir el presupuesto de este proyecto.",
    },
  },
  en: {
    header: {
      eyebrow: "Proposal in < 24 business hours · Fixed price",
      title: "Tell me what you want to solve",
      directPrompt: "Prefer to chat directly without a form?",
      directWhatsapp: "Message on WhatsApp",
      step: "Step",
      of: "of",
      next: "Next",
      back: "Back",
      submit: "Get my fixed-price quote",
      submitting: "Sending...",
      required: "Please fill out this field.",
      emailInvalid: "Please enter a valid email.",
      chooseOption: "Please select an option.",
      consentRequired: "Please accept the privacy policy.",
      successTitle: "Got it — inquiry received",
      successDesc:
        "I am reviewing your project today and will reply within 24 business hours with a fixed-price proposal for",
      successFastTrack: "Want to share anything right away?",
    },
    step1: {
      title: "What do you want to achieve?",
      options: [
        {
          id: "A" as PathId,
          label: "24/7 WhatsApp Assistant or Cashflow Bot",
          desc: "Reply to leads in 2s, auto-book Google Calendar slots, or log daily expenses and payments via chat.",
        },
        {
          id: "B" as PathId,
          label: "Fast website that turns clicks into clients",
          desc: "New commercial site, slow WordPress rescue, or portal with its own admin panel built to convert ads.",
        },
        {
          id: "C" as PathId,
          label: "Custom system & end of spreadsheet chaos",
          desc: "Unify clients, inventory, balances, or bookings in one secure platform with $0 per-seat monthly fees.",
        },
        {
          id: "D" as PathId,
          label: "White-Label Tech Partner (Agencies)",
          desc: "Pixel-accurate Figma builds, portals, or AI bots delivered under your agency brand and NDA.",
        },
        {
          id: "E" as PathId,
          label: "Not sure yet — advise me",
          desc: "Tell me where you lose leads or hours today and I will recommend the shortest path.",
        },
      ] satisfies ProjectPathOption[],
      qGoal: "In one line, what would you like to improve? (optional)",
      qGoalRequired: "Briefly describe what you want to solve *",
      placeholderGoal:
        "e.g. Leads message us at night and go cold / Our current site is slow on mobile...",
    },
    step2: {
      title: "Region, timeline & budget",
      qMarket: "Where do you operate?",
      markets: [
        { id: "ar", label: "Argentina" },
        { id: "latam", label: "Latin America" },
        { id: "es_eu", label: "Spain / Europe" },
        { id: "us_global", label: "USA / Global" },
      ],
      qTime: "Ideal timeline",
      timeOptions: [
        "As soon as possible (1 to 2 weeks)",
        "Within a month (3 to 5 weeks)",
        "Phased / Flexible",
      ],
      qBudget: "Estimated investment",
      budgetHintUsd: "Reference ranges in USD.",
      budgetHintEur: "Reference ranges in EUR (€).",
      budgets: {
        directUsd: [
          { id: "below_floor", label: "Under $650 USD" },
          { id: "tier_1", label: "$650 – $1,500 USD (Fast Web or Bot)" },
          { id: "tier_2", label: "$1,500 – $3,500 USD (Portal + Admin / Automation)" },
          { id: "tier_3", label: "Over $3,500 USD (Custom System / Migration)" },
          { id: "tbd", label: "Advise me on scope" },
        ],
        directEur: [
          { id: "below_floor", label: "Under €900" },
          { id: "tier_1", label: "€900 – €1,800 (Fast Web or Bot)" },
          { id: "tier_2", label: "€1,800 – €3,800 (Portal + Admin / Automation)" },
          { id: "tier_3", label: "Over €3,800 (Custom System / Migration)" },
          { id: "tbd", label: "Advise me on scope" },
        ],
        agencyUsd: [
          { id: "below_floor", label: "Under $450 USD" },
          { id: "tier_1", label: "$450 – $900 USD (Landing / White-label Bot)" },
          { id: "tier_2", label: "$900 – $1,800 USD (Multi-page Web / Portal)" },
          { id: "tier_3", label: "Over $1,800 USD" },
          { id: "tbd", label: "Quote from Figma" },
        ],
        agencyEur: [
          { id: "below_floor", label: "Under €500" },
          { id: "tier_1", label: "€500 – €950 (Landing / White-label Bot)" },
          { id: "tier_2", label: "€950 – €2,100 (Multi-page Web / Portal)" },
          { id: "tier_3", label: "Over €2,100" },
          { id: "tbd", label: "Quote from Figma" },
        ],
      },
      belowFloorNote:
        "Full builds start at $650 USD ($450 USD white-label). If you need a targeted audit or small fix, feel free to submit anyway.",
    },
    step3: {
      title: "Where should I send your proposal?",
      business: "Business, studio, or project name",
      placeholderBusiness: "e.g. North Studio / Acme Co.",
      name: "Your name",
      placeholderName: "Name",
      whatsapp: "WhatsApp",
      placeholderWhatsapp: "+1 ... / +34 6... / +54 9...",
      email: "Email",
      placeholderEmail: "name@company.com",
      notes: "Current website, Instagram, or Figma link (optional)",
      placeholderNotes: "https://...",
      consentPrefix: "I accept the",
      consentLink: "Privacy Policy",
      consentSuffix: "to receive a quote for this project.",
    },
  },
};

export default briefStrings;
