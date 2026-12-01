"use client";

import { useState, useEffect, useRef } from "react";
import { useLocale } from "next-intl";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  ArrowLeft,
  Send,
  CheckCircle2,
  AlertCircle,
  Bot,
  Globe,
  Server,
  Briefcase,
  HelpCircle,
  MessageSquare,
} from "lucide-react";
import { Link } from "@/i18n/routing";
import dict, { type PathId } from "@/lib/brief-form-strings";
import { socialLinks } from "@/lib/constants";
import { trackBriefStep, trackBriefSubmit } from "@/lib/analytics";

interface FormState {
  proyecto_path: PathId | "";
  proyecto_tipo_label: string;
  detalle_objetivo: string;
  ubicacion_id: string;
  ubicacion_label: string;
  tiempos_urgencia: string;
  tiempos_presupuesto_id: string;
  tiempos_presupuesto_label: string;
  negocio_nombre: string;
  contacto_nombre: string;
  contacto_whatsapp: string;
  contacto_email: string;
  contacto_notas: string;
  consent: boolean;
  honeypot: string;
}

const initialState: FormState = {
  proyecto_path: "",
  proyecto_tipo_label: "",
  detalle_objetivo: "",
  ubicacion_id: "",
  ubicacion_label: "",
  tiempos_urgencia: "",
  tiempos_presupuesto_id: "",
  tiempos_presupuesto_label: "",
  negocio_nombre: "",
  contacto_nombre: "",
  contacto_whatsapp: "",
  contacto_email: "",
  contacto_notas: "",
  consent: false,
  honeypot: "",
};

const EMAIL_REGEX = /\S+@\S+\.\S+/;
const TOTAL_STEPS = 3;

const pathIcons: Record<PathId, typeof Bot> = {
  A: Bot,
  B: Globe,
  C: Server,
  D: Briefcase,
  E: HelpCircle,
};

const optionBase =
  "w-full p-3.5 text-left rounded-lg border text-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent)]";
const optionSelected = `${optionBase} bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--fg)] font-semibold`;
const optionDefault = `${optionBase} bg-[var(--bg-deep)] border-[var(--border)] hover:border-[var(--border-strong)] text-[var(--fg)]`;
const inputClass =
  "w-full px-3.5 py-2.5 bg-[var(--bg-deep)] border border-[var(--border)] rounded-lg text-sm text-[var(--fg)] placeholder:text-[var(--subtle)] focus:outline-none focus:border-[var(--accent-border)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] transition-colors";

export function BriefForm() {
  const locale = useLocale() === "en" ? "en" : "es";
  const t = dict[locale];
  const searchParams = useSearchParams();

  const [step, setStep] = useState<number>(1);
  const [formData, setFormData] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const perfil = searchParams.get("perfil");
    if (!perfil) return;

    const map: Record<string, PathId> = {
      automatizacion: "A",
      web: "B",
      clinica: "B",
      sistema: "C",
      agencia: "D",
    };
    const mappedId = map[perfil];
    if (!mappedId) return;

    const opt = t.step1.options.find((o) => o.id === mappedId);
    if (!opt) return;

    setFormData((prev) => ({
      ...prev,
      proyecto_path: prev.proyecto_path || mappedId,
      proyecto_tipo_label: prev.proyecto_tipo_label || opt.label,
    }));
  }, [searchParams, t]);

  useEffect(() => {
    if (step >= 1 && step <= TOTAL_STEPS) {
      trackBriefStep(step, `Step ${step}`);
    }
  }, [step]);

  const clearError = (key: string) => {
    setErrors((prev) => {
      if (!(key in prev)) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const handleText = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    clearError(name);
  };

  const isEuro = formData.ubicacion_id === "es_eu";
  const isAgency = formData.proyecto_path === "D";

  const budgetList = isAgency
    ? isEuro
      ? t.step2.budgets.agencyEur
      : t.step2.budgets.agencyUsd
    : isEuro
    ? t.step2.budgets.directEur
    : t.step2.budgets.directUsd;

  const validate = (): boolean => {
    const next: Record<string, string> = {};

    if (step === 1) {
      if (!formData.proyecto_path) next.proyecto_path = t.header.chooseOption;
      if (formData.proyecto_path === "E" && !formData.detalle_objetivo.trim()) {
        next.detalle_objetivo = t.header.required;
      }
    }

    if (step === 2) {
      if (!formData.ubicacion_id) next.ubicacion_id = t.header.chooseOption;
      if (!formData.tiempos_urgencia) next.tiempos_urgencia = t.header.chooseOption;
      if (!formData.tiempos_presupuesto_id) {
        next.tiempos_presupuesto_id = t.header.chooseOption;
      }
    }

    if (step === 3) {
      if (!formData.negocio_nombre.trim()) next.negocio_nombre = t.header.required;
      if (!formData.contacto_nombre.trim()) next.contacto_nombre = t.header.required;
      if (!formData.contacto_whatsapp.trim()) next.contacto_whatsapp = t.header.required;
      if (!formData.contacto_email.trim()) {
        next.contacto_email = t.header.required;
      } else if (!EMAIL_REGEX.test(formData.contacto_email)) {
        next.contacto_email = t.header.emailInvalid;
      }
      if (!formData.consent) next.consent = t.header.consentRequired;
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const goNext = () => {
    if (!validate()) return;
    setStep((prev) => prev + 1);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const goBack = () => {
    setStep((prev) => Math.max(1, prev - 1));
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    clearError("submit");

    try {
      const response = await fetch("/api/brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale,
          negocio_nombre: formData.negocio_nombre,
          negocio_actividad: formData.detalle_objetivo,
          ubicacion_id: formData.ubicacion_id,
          ubicacion: formData.ubicacion_label,
          proyecto_path: formData.proyecto_path,
          proyecto_tipo: formData.proyecto_tipo_label,
          proyecto_respuestas: formData.detalle_objetivo
            ? { Objetivo: formData.detalle_objetivo }
            : {},
          tiempos_urgencia: formData.tiempos_urgencia,
          tiempos_presupuesto_id: formData.tiempos_presupuesto_id,
          tiempos_presupuesto: formData.tiempos_presupuesto_label,
          contacto_nombre: formData.contacto_nombre,
          contacto_email: formData.contacto_email,
          contacto_whatsapp: formData.contacto_whatsapp,
          contacto_notas: formData.contacto_notas,
          consent: formData.consent,
          honeypot: formData.honeypot,
        }),
      });

      if (response.ok) {
        trackBriefSubmit("success");
        setIsSuccess(true);
      } else {
        trackBriefSubmit("error");
        const errData = (await response.json()) as { error?: string };
        setErrors({
          submit:
            errData.error ||
            (locale === "en"
              ? "Could not send your request. Please try again."
              : "No se pudo enviar la consulta. Intentá nuevamente."),
        });
      }
    } catch {
      trackBriefSubmit("error");
      setErrors({
        submit:
          locale === "en"
            ? "Connection error. Please try again."
            : "Error de conexión. Intentá nuevamente.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const waHref = formData.proyecto_tipo_label
    ? `${socialLinks.whatsapp}?text=${encodeURIComponent(
        locale === "en"
          ? `Hi malcom, I'd like to get a quote for: ${formData.proyecto_tipo_label}`
          : `Hola malcom, quiero consultar presupuesto por: ${formData.proyecto_tipo_label}`
      )}`
    : socialLinks.whatsapp;

  if (isSuccess) {
    return (
      <div
        ref={topRef}
        className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-7 sm:p-9 space-y-6"
      >
        <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
          <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
        </div>

        <div className="space-y-2">
          <h1 className="heading">{t.header.successTitle}</h1>
          <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
            {t.header.successDesc}{" "}
            <strong className="text-[var(--fg)]">{formData.negocio_nombre}</strong>.
          </p>
        </div>

        <div className="pt-5 border-t border-[var(--border)] space-y-3">
          <p className="spec-label">{t.header.successFastTrack}</p>
          <div className="flex flex-wrap gap-3">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accent text-xs"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              <span>{t.header.directWhatsapp}</span>
            </a>
            <a
              href={`mailto:${socialLinks.email}`}
              className="btn-ghost font-mono text-xs"
            >
              {socialLinks.email}
            </a>
          </div>
        </div>
      </div>
    );
  }

  const progress = Math.round((step / TOTAL_STEPS) * 100);

  return (
    <div ref={topRef} className="space-y-6">
      {/* Compact Header + Direct WhatsApp Escape */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <span className="font-mono text-xs text-[var(--accent)] block">
            {t.header.eyebrow}
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--fg)]">
            {t.header.title}
          </h1>
        </div>

        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)] hover:text-[var(--accent)] no-underline transition-colors shrink-0"
        >
          <MessageSquare className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
          <span>{t.header.directWhatsapp}</span>
        </a>
      </div>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between font-mono text-xs text-[var(--subtle)]">
          <span>
            {t.header.step} {step} {t.header.of} {TOTAL_STEPS}
          </span>
          <span>{progress}%</span>
        </div>
        <div className="h-1 w-full bg-[var(--surface)] rounded-full overflow-hidden">
          <div
            className="h-full bg-[var(--accent)] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* STEP 1 */}
      {step === 1 && (
        <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-6 sm:p-7 space-y-6">
          <h2 className="text-lg font-semibold text-[var(--fg)]">{t.step1.title}</h2>

          <div className="grid grid-cols-1 gap-2.5">
            {t.step1.options.map((opt) => {
              const Icon = pathIcons[opt.id];
              const isSelected = formData.proyecto_path === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setFormData((prev) => ({
                      ...prev,
                      proyecto_path: opt.id,
                      proyecto_tipo_label: opt.label,
                      tiempos_presupuesto_id: "",
                      tiempos_presupuesto_label: "",
                    }));
                    clearError("proyecto_path");
                  }}
                  className={`p-3.5 text-left rounded-lg border flex items-start gap-3.5 transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[var(--accent-soft)] border-[var(--accent-border)]"
                      : "bg-[var(--bg-deep)] border-[var(--border)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <span
                    className={`p-2 rounded-md shrink-0 mt-0.5 ${
                      isSelected
                        ? "bg-[var(--accent)] text-[var(--accent-fg)]"
                        : "bg-[var(--surface-solid)] text-[var(--muted)]"
                    }`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="space-y-0.5">
                    <span className="block text-sm font-semibold text-[var(--fg)]">
                      {opt.label}
                    </span>
                    <span className="block text-xs text-[var(--muted)] leading-relaxed">
                      {opt.desc}
                    </span>
                  </span>
                </button>
              );
            })}
            {errors.proyecto_path && (
              <p className="text-xs text-[var(--accent)] font-medium">
                {errors.proyecto_path}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="detalle_objetivo" className="block text-xs font-medium text-[var(--fg)]">
              {formData.proyecto_path === "E" ? t.step1.qGoalRequired : t.step1.qGoal}
            </label>
            <input
              id="detalle_objetivo"
              type="text"
              name="detalle_objetivo"
              maxLength={280}
              value={formData.detalle_objetivo}
              onChange={handleText}
              placeholder={t.step1.placeholderGoal}
              aria-describedby={errors.detalle_objetivo ? "err-goal" : undefined}
              className={inputClass}
            />
            {errors.detalle_objetivo && (
              <p id="err-goal" className="text-xs text-[var(--accent)]">
                {errors.detalle_objetivo}
              </p>
            )}
          </div>

          <div className="flex justify-end pt-3 border-t border-[var(--border)]">
            <button type="button" onClick={goNext} className="btn-accent text-xs py-2.5 px-5">
              <span>{t.header.next}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-6 sm:p-7 space-y-6">
          <h2 className="text-lg font-semibold text-[var(--fg)]">{t.step2.title}</h2>

          <div className="space-y-2">
            <span className="block text-xs font-medium text-[var(--fg)]">
              {t.step2.qMarket} *
            </span>
            <div className="grid grid-cols-2 gap-2">
              {t.step2.markets.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setFormData((prev) => ({
                      ...prev,
                      ubicacion_id: m.id,
                      ubicacion_label: m.label,
                      tiempos_presupuesto_id: "",
                      tiempos_presupuesto_label: "",
                    }));
                    clearError("ubicacion_id");
                  }}
                  className={formData.ubicacion_id === m.id ? optionSelected : optionDefault}
                >
                  {m.label}
                </button>
              ))}
            </div>
            {errors.ubicacion_id && (
              <p className="text-xs text-[var(--accent)]">{errors.ubicacion_id}</p>
            )}
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-medium text-[var(--fg)]">
              {t.step2.qTime} *
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {t.step2.timeOptions.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setFormData((prev) => ({ ...prev, tiempos_urgencia: opt }));
                    clearError("tiempos_urgencia");
                  }}
                  className={formData.tiempos_urgencia === opt ? optionSelected : optionDefault}
                >
                  {opt}
                </button>
              ))}
            </div>
            {errors.tiempos_urgencia && (
              <p className="text-xs text-[var(--accent)]">{errors.tiempos_urgencia}</p>
            )}
          </div>

          <div className="space-y-2">
            <div>
              <span className="block text-xs font-medium text-[var(--fg)]">
                {t.step2.qBudget} *
              </span>
              <span className="text-xs text-[var(--subtle)]">
                {isEuro ? t.step2.budgetHintEur : t.step2.budgetHintUsd}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {budgetList.map((opt, idx) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setFormData((prev) => ({
                      ...prev,
                      tiempos_presupuesto_id: opt.id,
                      tiempos_presupuesto_label: opt.label,
                    }));
                    clearError("tiempos_presupuesto_id");
                  }}
                  className={`${
                    formData.tiempos_presupuesto_id === opt.id ? optionSelected : optionDefault
                  } ${idx === budgetList.length - 1 ? "sm:col-span-2" : ""}`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {formData.tiempos_presupuesto_id === "below_floor" && (
              <div className="p-3 rounded-lg bg-[var(--accent-soft)] border border-[var(--accent-border)] text-xs text-[var(--fg)] flex gap-2 items-start leading-relaxed">
                <AlertCircle className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t.step2.belowFloorNote}</span>
              </div>
            )}

            {errors.tiempos_presupuesto_id && (
              <p className="text-xs text-[var(--accent)]">{errors.tiempos_presupuesto_id}</p>
            )}
          </div>

          <div className="flex justify-between pt-3 border-t border-[var(--border)]">
            <button type="button" onClick={goBack} className="btn-ghost text-xs py-2 px-4">
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.header.back}</span>
            </button>
            <button type="button" onClick={goNext} className="btn-accent text-xs py-2.5 px-5">
              <span>{t.header.next}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3 */}
      {step === 3 && (
        <form
          onSubmit={handleSubmit}
          className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-6 sm:p-7 space-y-5"
        >
          <h2 className="text-lg font-semibold text-[var(--fg)]">{t.step3.title}</h2>

          <div className="sr-only" aria-hidden="true">
            <input
              type="text"
              name="honeypot"
              value={formData.honeypot}
              onChange={handleText}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="contacto_nombre" className="block text-xs font-medium text-[var(--fg)]">
                {t.step3.name} *
              </label>
              <input
                id="contacto_nombre"
                type="text"
                name="contacto_nombre"
                value={formData.contacto_nombre}
                onChange={handleText}
                placeholder={t.step3.placeholderName}
                aria-describedby={errors.contacto_nombre ? "err-name" : undefined}
                className={inputClass}
              />
              {errors.contacto_nombre && (
                <p id="err-name" className="text-xs text-[var(--accent)]">
                  {errors.contacto_nombre}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="negocio_nombre" className="block text-xs font-medium text-[var(--fg)]">
                {t.step3.business} *
              </label>
              <input
                id="negocio_nombre"
                type="text"
                name="negocio_nombre"
                value={formData.negocio_nombre}
                onChange={handleText}
                placeholder={t.step3.placeholderBusiness}
                aria-describedby={errors.negocio_nombre ? "err-biz" : undefined}
                className={inputClass}
              />
              {errors.negocio_nombre && (
                <p id="err-biz" className="text-xs text-[var(--accent)]">
                  {errors.negocio_nombre}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="contacto_whatsapp" className="block text-xs font-medium text-[var(--fg)]">
                {t.step3.whatsapp} *
              </label>
              <input
                id="contacto_whatsapp"
                type="tel"
                name="contacto_whatsapp"
                value={formData.contacto_whatsapp}
                onChange={handleText}
                placeholder={t.step3.placeholderWhatsapp}
                aria-describedby={errors.contacto_whatsapp ? "err-wa" : undefined}
                className={inputClass}
              />
              {errors.contacto_whatsapp && (
                <p id="err-wa" className="text-xs text-[var(--accent)]">
                  {errors.contacto_whatsapp}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contacto_email" className="block text-xs font-medium text-[var(--fg)]">
                {t.step3.email} *
              </label>
              <input
                id="contacto_email"
                type="email"
                name="contacto_email"
                value={formData.contacto_email}
                onChange={handleText}
                placeholder={t.step3.placeholderEmail}
                aria-describedby={errors.contacto_email ? "err-email" : undefined}
                className={inputClass}
              />
              {errors.contacto_email && (
                <p id="err-email" className="text-xs text-[var(--accent)]">
                  {errors.contacto_email}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contacto_notas" className="block text-xs font-medium text-[var(--fg)]">
              {t.step3.notes}
            </label>
            <input
              id="contacto_notas"
              type="text"
              name="contacto_notas"
              value={formData.contacto_notas}
              onChange={handleText}
              placeholder={t.step3.placeholderNotes}
              className={inputClass}
            />
          </div>

          <div className="space-y-1.5 pt-1">
            <label className="flex items-start gap-2.5 cursor-pointer text-xs text-[var(--muted)] leading-relaxed">
              <input
                type="checkbox"
                checked={formData.consent}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, consent: e.target.checked }));
                  clearError("consent");
                }}
                className="mt-0.5 w-4 h-4 accent-[var(--accent)] rounded cursor-pointer"
              />
              <span>
                {t.step3.consentPrefix}{" "}
                <Link
                  href="/privacidad"
                  target="_blank"
                  className="text-[var(--fg)] underline underline-offset-2 font-medium"
                >
                  {t.step3.consentLink}
                </Link>{" "}
                {t.step3.consentSuffix}
              </span>
            </label>
            {errors.consent && (
              <p className="text-xs text-[var(--accent)]">{errors.consent}</p>
            )}
          </div>

          {errors.submit && (
            <div className="p-3 rounded-lg bg-[var(--accent-soft)] border border-[var(--accent-border)] text-xs text-[var(--fg)]">
              {errors.submit}
            </div>
          )}

          <div className="flex justify-between pt-3 border-t border-[var(--border)]">
            <button
              type="button"
              onClick={goBack}
              disabled={isSubmitting}
              className="btn-ghost text-xs py-2 px-4"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.header.back}</span>
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-accent text-xs py-2.5 px-5 disabled:opacity-50"
            >
              <span>{isSubmitting ? t.header.submitting : t.header.submit}</span>
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
