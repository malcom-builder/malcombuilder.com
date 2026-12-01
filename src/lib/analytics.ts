"use client";

type GtagFn = (
  command: "config" | "event" | "js",
  targetOrAction: string | Date,
  params?: Record<string, string | number | boolean | undefined>
) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: GtagFn;
  }
}

const IS_PROD = process.env.NODE_ENV === "production";

const isGtagLoaded = (): boolean => {
  return typeof window !== "undefined" && typeof window.gtag === "function";
};

export function trackEvent(
  action: string,
  category: string,
  label?: string,
  value?: number
) {
  if (!IS_PROD) {
    console.log(
      `[Analytics Dev] Event -> Action: "${action}" | Category: "${category}" | Label: "${label || ""}" | Value: ${value !== undefined ? value : ""}`
    );
  }

  if (isGtagLoaded() && window.gtag) {
    window.gtag("event", action, {
      event_category: category,
      event_label: label,
      value,
    });
  }
}

export function trackCTA(buttonName: string, location: string) {
  trackEvent("click_cta", "Engagement", `${buttonName} (${location})`);
}

export function trackProjectClick(
  projectTitle: string,
  linkType: "live" | "github" | "details"
) {
  trackEvent("view_project", "Portfolio", `${projectTitle} - ${linkType}`);
}

export function trackSocialClick(platform: string) {
  trackEvent("click_social", "Engagement", platform);
}

export function trackBriefStep(stepNumber: number, stepName: string) {
  trackEvent(
    "brief_step_complete",
    "Brief Funnel",
    `Step ${stepNumber}: ${stepName}`,
    stepNumber
  );
}

export function trackBriefSubmit(status: "success" | "error") {
  trackEvent("generate_lead", "Brief Funnel", `Brief Submit: ${status}`);
}

export function trackLanguageToggle(newLocale: string) {
  trackEvent("change_language", "Preferences", `Switched to ${newLocale}`);
}
