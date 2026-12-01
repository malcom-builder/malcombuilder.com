import esMessages from "../../messages/es.json";
import enMessages from "../../messages/en.json";

export type Locale = "es" | "en";
export type AppMessages = typeof esMessages;

const messagesMap: Record<Locale, AppMessages> = {
  es: esMessages,
  en: enMessages,
};

export function resolveLocale(locale: string): Locale {
  return locale === "en" ? "en" : "es";
}

export function getAppMessages(locale: string): AppMessages {
  return messagesMap[resolveLocale(locale)];
}
