export type ProjectGroup = "automation" | "systems" | "web";

export interface Project {
  id: string;
  slug: string;
  group: ProjectGroup;
  title: string;
  url?: string;
  github?: string;
  location: string;
  year: string;
  techStack: string[];
  previewImage: string;
  secondaryImage?: string;
  darkSurface?: boolean;
  briefProfile: "automatizacion" | "sistema" | "web" | "agencia";
}

export const projects: Project[] = [
  {
    id: "01",
    slug: "whatsapp-ia",
    group: "automation",
    title: "Agente WhatsApp IA & CRM",
    location: "Python · FastAPI · Gemini",
    year: "2026",
    techStack: ["Python", "FastAPI", "Gemini IA", "WhatsApp API", "Google Calendar", "Notion CRM"],
    previewImage: "/images/projects/whatsapp-agent/simulator-crm.png",
    secondaryImage: "/images/projects/whatsapp-agent/showroom-malcom.png",
    briefProfile: "automatizacion",
  },
  {
    id: "02",
    slug: "authmotion",
    group: "systems",
    title: "AuthMotion",
    url: "https://authmotion.malcombuilder.com",
    location: ".NET 10 · IAM",
    year: "2026",
    techStack: [".NET 10", "C#", "SQL Server", "PASETO", "2FA TOTP", "Docker"],
    previewImage: "/images/projects/auth-motion/card-overview.webp",
    secondaryImage: "/images/projects/auth-motion/card-credentials.webp",
    darkSurface: true,
    briefProfile: "sistema",
  },
  {
    id: "03",
    slug: "cashflow-bot",
    group: "automation",
    title: "Bot de Caja & Presupuesto",
    location: "Telegram / WA · Sheets & SQL",
    year: "2026",
    techStack: ["Telegram Bot", "WhatsApp", "Apps Script", "Google Sheets", "SQL", "Reportes"],
    previewImage: "/images/projects/cashflow-bot/chat-ledger.png",
    darkSurface: true,
    briefProfile: "automatizacion",
  },
  {
    id: "04",
    slug: "pulse",
    group: "automation",
    title: "Pulse",
    url: "https://pulse.malcombuilder.com",
    location: "Bots · Telemetría 24/7",
    year: "2026",
    techStack: ["Next.js", "TypeScript", "Supabase", "Telegram Bot", "Gemini IA", "Resend"],
    previewImage: "/images/projects/pulse/stats.webp",
    secondaryImage: "/images/projects/pulse/report.webp",
    darkSurface: true,
    briefProfile: "automatizacion",
  },
  {
    id: "05",
    slug: "zolfo-medicina-estetica",
    group: "web",
    title: "Zolfo Medicina Estética",
    url: "https://zolfoestetica.com.ar",
    location: "Argentina",
    year: "2026",
    techStack: ["Next.js 15", "React 19", "TypeScript", "Supabase /admin", "GA4 / Ads"],
    previewImage: "/images/projects/zolfo-estetica/zolfo-hero.png",
    secondaryImage: "/images/projects/zolfo-estetica/zolfo-panel-admin.png",
    briefProfile: "web",
  },
  {
    id: "06",
    slug: "smartwallet",
    group: "systems",
    title: "SmartWallet",
    url: "https://smartwallet.malcombuilder.com",
    location: ".NET 8 · Ledger ACID",
    year: "2026",
    techStack: [".NET 8", "C# CQRS", "SQL Server", "Double-Entry", "Polly", "Docker"],
    previewImage: "/images/projects/smart-wallet/dashboard.webp",
    secondaryImage: "/images/projects/smart-wallet/swap.webp",
    darkSurface: true,
    briefProfile: "sistema",
  },
  {
    id: "07",
    slug: "nurestetica",
    group: "web",
    title: "NurEstética",
    url: "https://nurestetica.com.ar",
    location: "Argentina",
    year: "2026",
    techStack: ["Next.js 15", "React 19", "Tailwind CSS", "Meta Pixel", "Vercel"],
    previewImage: "/images/projects/nur-estetica/nur-hero.png",
    secondaryImage: "/images/projects/nur-estetica/nur-ui-ux.png",
    briefProfile: "web",
  },
];

export interface StackCategory {
  id: string;
  items: string[];
}

export const stackCategories: StackCategory[] = [
  {
    id: "backend",
    items: [".NET 10 / C#", "Python", "FastAPI", "REST APIs", "SQL Server", "PostgreSQL"],
  },
  {
    id: "automation",
    items: ["WhatsApp API", "Telegram Bots", "Gemini / OpenAI", "Google Sheets & Calendar"],
  },
  {
    id: "frontend",
    items: ["React 19", "Next.js 15", "TypeScript", "Tailwind CSS", "Supabase"],
  },
];

export const socialLinks = {
  email: "contact@malcombuilder.com",
  whatsapp: "https://wa.me/543412282853",
  github: "https://github.com/MalcomFoca",
  linkedin: "https://linkedin.com/in/malcom-foca",
  instagram: "https://instagram.com/malcom.builder",
};
