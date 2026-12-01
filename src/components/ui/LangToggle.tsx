"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/routing";
import { useTransition } from "react";
import { trackLanguageToggle } from "@/lib/analytics";

export function LangToggle() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const other = locale === "es" ? "en" : "es";

  function toggle() {
    trackLanguageToggle(other);
    startTransition(() => {
      router.replace(pathname, { locale: other });
    });
  }

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={isPending}
      aria-label={locale === "es" ? "Switch to English" : "Cambiar a Español"}
      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] border border-[var(--border)] bg-transparent hover:border-[var(--accent-border)] text-xs font-mono font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2"
    >
      <span className={locale === "es" ? "text-[var(--fg)] font-semibold" : "text-[var(--subtle)]"}>
        ES
      </span>
      <span className="text-[var(--border-strong)]" aria-hidden="true">/</span>
      <span className={locale === "en" ? "text-[var(--fg)] font-semibold" : "text-[var(--subtle)]"}>
        EN
      </span>
    </button>
  );
}
