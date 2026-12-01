import { NextResponse } from "next/server";
import { Resend } from "resend";

interface BriefPayload {
  locale: string;
  negocio_nombre: string;
  negocio_actividad: string;
  rubro: string;
  ubicacion_id: string;
  ubicacion: string;
  proyecto_path: string;
  proyecto_tipo: string;
  proyecto_respuestas: Record<string, string | string[]>;
  tiempos_urgencia: string;
  tiempos_presupuesto_id: string;
  tiempos_presupuesto: string;
  tiempos_publicidad: string;
  contacto_nombre: string;
  contacto_email: string;
  contacto_whatsapp: string;
  contacto_origen: string;
  contacto_notas: string;
  consent: boolean;
  honeypot: string;
}

const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 3;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = rateLimitMap.get(ip) ?? [];
  const active = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);

  if (active.length >= MAX_REQUESTS_PER_WINDOW) {
    return true;
  }

  active.push(now);
  rateLimitMap.set(ip, active);
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function readString(obj: Record<string, unknown>, key: string): string {
  const val = obj[key];
  return typeof val === "string" ? val.trim() : "";
}

function readRecord(obj: Record<string, unknown>, key: string): Record<string, string | string[]> {
  const val = obj[key];
  if (!val || typeof val !== "object" || Array.isArray(val)) return {};

  const out: Record<string, string | string[]> = {};
  for (const [entryKey, entryVal] of Object.entries(val)) {
    if (typeof entryVal === "string") {
      out[entryKey] = entryVal;
    } else if (Array.isArray(entryVal)) {
      out[entryKey] = entryVal.filter((item): item is string => typeof item === "string");
    }
  }
  return out;
}

function parseBriefPayload(raw: unknown): BriefPayload | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const obj = raw as Record<string, unknown>;

  return {
    locale: readString(obj, "locale") || "es",
    negocio_nombre: readString(obj, "negocio_nombre"),
    negocio_actividad: readString(obj, "negocio_actividad"),
    rubro: readString(obj, "rubro"),
    ubicacion_id: readString(obj, "ubicacion_id"),
    ubicacion: readString(obj, "ubicacion"),
    proyecto_path: readString(obj, "proyecto_path"),
    proyecto_tipo: readString(obj, "proyecto_tipo"),
    proyecto_respuestas: readRecord(obj, "proyecto_respuestas"),
    tiempos_urgencia: readString(obj, "tiempos_urgencia"),
    tiempos_presupuesto_id: readString(obj, "tiempos_presupuesto_id"),
    tiempos_presupuesto: readString(obj, "tiempos_presupuesto"),
    tiempos_publicidad: readString(obj, "tiempos_publicidad"),
    contacto_nombre: readString(obj, "contacto_nombre"),
    contacto_email: readString(obj, "contacto_email"),
    contacto_whatsapp: readString(obj, "contacto_whatsapp"),
    contacto_origen: readString(obj, "contacto_origen"),
    contacto_notas: readString(obj, "contacto_notas"),
    consent: obj.consent === true,
    honeypot: readString(obj, "honeypot"),
  };
}

function calculateLeadScore(payload: BriefPayload): {
  score: "VERDE" | "AMARILLO" | "ROJO";
  reason: string;
} {
  const isFast = payload.tiempos_urgencia.toLowerCase().includes("1 a 2") ||
    payload.tiempos_urgencia.toLowerCase().includes("1 to 2");

  if (payload.tiempos_presupuesto_id === "below_floor") {
    return {
      score: "ROJO",
      reason: "Presupuesto por debajo del piso mínimo de desarrollo completo (evaluar auditoría o ajuste puntual).",
    };
  }

  if (isFast && payload.proyecto_path === "C") {
    return {
      score: "ROJO",
      reason: "Plazo de 1-2 semanas incompatible con sistema a medida o migración completa.",
    };
  }

  if (
    payload.tiempos_presupuesto_id === "tbd" ||
    payload.proyecto_path === "E" ||
    (payload.tiempos_presupuesto_id === "tier_1" && payload.proyecto_path === "C")
  ) {
    return {
      score: "AMARILLO",
      reason: "Requiere validación rápida de alcance / Fase 1 por WhatsApp antes de cotizar.",
    };
  }

  return {
    score: "VERDE",
    reason: "Alcance, plazo y presupuesto alineados con PRICING.md. Listo para diagnosticar y cerrar.",
  };
}

function calculateBusinessDeadline(now: Date): string {
  const day = now.getDay();
  const deadlineDate = new Date(now);

  if (day === 5 || day === 6) {
    deadlineDate.setDate(now.getDate() + 3);
  } else {
    deadlineDate.setDate(now.getDate() + 1);
  }

  const formatted = deadlineDate.toLocaleDateString("es-AR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "America/Argentina/Buenos_Aires",
  });

  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export async function POST(request: Request) {
  try {
    const ip = request.headers.get("x-forwarded-for") ?? "unknown-ip";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const rawBody: unknown = await request.json();
    const payload = parseBriefPayload(rawBody);

    if (!payload) {
      return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
    }

    if (payload.honeypot) {
      return NextResponse.json({ success: true });
    }

    if (
      !payload.negocio_nombre ||
      !payload.ubicacion ||
      !payload.proyecto_tipo ||
      !payload.tiempos_urgencia ||
      !payload.tiempos_presupuesto ||
      !payload.contacto_nombre ||
      !payload.contacto_email ||
      !payload.contacto_whatsapp ||
      !payload.consent
    ) {
      return NextResponse.json(
        { error: "Missing required fields or privacy consent" },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const { score, reason } = calculateLeadScore(payload);
    const deadlineString = calculateBusinessDeadline(new Date());

    const subjectInternal = `[${score}] Nuevo brief — ${payload.negocio_nombre} (${payload.proyecto_path || "G"})`;

    const answersHtml = Object.entries(payload.proyecto_respuestas)
      .map(([key, val]) => {
        const formatted = Array.isArray(val) ? val.join(", ") : val;
        return `<li><strong>${escapeHtml(key)}:</strong> ${escapeHtml(formatted)}</li>`;
      })
      .join("");

    const internalEmailBody = `
      <h2>Nuevo brief recibido — Score: ${score}</h2>
      <p><strong>Motivo de scoring:</strong> ${escapeHtml(reason)}</p>
      <hr />
      <p><strong>Nombre:</strong> ${escapeHtml(payload.contacto_nombre)}</p>
      <p><strong>Negocio:</strong> ${escapeHtml(payload.negocio_nombre)}</p>
      ${payload.negocio_actividad ? `<p><strong>Actividad:</strong> ${escapeHtml(payload.negocio_actividad)}</p>` : ""}
      <p><strong>Rubro:</strong> ${escapeHtml(payload.rubro)}</p>
      <p><strong>Plaza:</strong> ${escapeHtml(payload.ubicacion)}</p>
      <p><strong>Email:</strong> ${escapeHtml(payload.contacto_email)}</p>
      <p><strong>WhatsApp:</strong> ${escapeHtml(payload.contacto_whatsapp)}</p>
      <hr />
      <h3>Proyecto (${escapeHtml(payload.proyecto_path || "G")})</h3>
      <p><strong>Tipo:</strong> ${escapeHtml(payload.proyecto_tipo)}</p>
      <ul>${answersHtml}</ul>
      <hr />
      <h3>Plazos y Presupuesto</h3>
      <p><strong>Urgencia:</strong> ${escapeHtml(payload.tiempos_urgencia)}</p>
      <p><strong>Presupuesto:</strong> ${escapeHtml(payload.tiempos_presupuesto)}</p>
      <p><strong>Pauta activa:</strong> ${escapeHtml(payload.tiempos_publicidad || "No especificado")}</p>
      <hr />
      <h3>Origen y Notas</h3>
      <p><strong>Cómo llegó:</strong> ${escapeHtml(payload.contacto_origen || "No especificado")}</p>
      ${payload.contacto_notas ? `<p><strong>Notas / URL:</strong> ${escapeHtml(payload.contacto_notas)}</p>` : ""}
      <hr />
      <p style="color:#52514B;font-size:12px;">
        Responder en menos de 24 horas hábiles.<br />
        Consultar PRICING.md, LEAD_RESPONSES.md y PROPOSAL.md para responder.
      </p>
    `;

    const isEn = payload.locale === "en";
    const clientSubject = isEn
      ? "I received your project brief — malcom.builder"
      : "Recibí tu brief — malcom.builder";

    const clientEmailBody = isEn
      ? `
      <p>Hi ${escapeHtml(payload.contacto_nombre)},</p>
      <p>I received your brief for <strong>${escapeHtml(payload.negocio_nombre)}</strong> (${escapeHtml(payload.proyecto_tipo)}).</p>
      <p>I will get back to you with a clear scope proposal and fixed pricing within 24 business hours.</p>
      <p>If you want to share a Figma link or ask anything right away, just reply to this email or message me on WhatsApp.</p>
      <br />
      <p>
        malcom<br />
        <strong>malcom.builder</strong><br />
        <a href="mailto:contact@malcombuilder.com">contact@malcombuilder.com</a><br />
        <a href="https://wa.me/543412282853">+54 9 341 228-2853</a>
      </p>
    `
      : `
      <p>Hola ${escapeHtml(payload.contacto_nombre)},</p>
      <p>Recibí tu brief para <strong>${escapeHtml(payload.negocio_nombre)}</strong> (${escapeHtml(payload.proyecto_tipo)}).</p>
      <p>Te respondo antes del <strong>${escapeHtml(deadlineString)}</strong> (en menos de 24 hs hábiles) con opciones de alcance y precio fijo.</p>
      <p>Si querés adelantarme el enlace de tu web o Figma, respondé este correo o escribime por WhatsApp.</p>
      <br />
      <p>
        malcom<br />
        <strong>malcom.builder</strong><br />
        <a href="mailto:contact@malcombuilder.com">contact@malcombuilder.com</a><br />
        <a href="https://wa.me/543412282853">+54 9 341 228-2853</a>
      </p>
    `;

    if (resendApiKey) {
      const resend = new Resend(resendApiKey);
      await Promise.all([
        resend.emails.send({
          from: "brief@malcombuilder.com",
          to: "contact@malcombuilder.com",
          subject: subjectInternal,
          html: internalEmailBody,
        }),
        resend.emails.send({
          from: "contact@malcombuilder.com",
          to: payload.contacto_email,
          subject: clientSubject,
          html: clientEmailBody,
        }),
      ]);
    } else {
      console.warn("RESEND_API_KEY is not defined. Email dispatch simulated:", {
        subjectInternal,
        toClient: payload.contacto_email,
        score,
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error handling brief submission:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
