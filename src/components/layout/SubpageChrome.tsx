import { ArrowLeft } from "lucide-react";
import { Link } from "@/i18n/routing";
import { getAppMessages } from "@/lib/i18n-messages";

export function SubpageChrome({
  locale,
  children,
  showCta = true,
  maxWidthClass = "max-w-5xl",
}: {
  locale: string;
  children: React.ReactNode;
  showCta?: boolean;
  maxWidthClass?: string;
}) {
  const t = getAppMessages(locale);

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[var(--bg)] text-[var(--fg)]">
      <header className="sticky top-0 z-40 bg-[var(--bg)]/85 backdrop-blur-md border-b border-[var(--border)] shadow-[0_10px_30px_-15px_var(--navy-shadow)]">
        <div
          className={`mx-auto w-full ${maxWidthClass} px-6 md:px-12 h-[62px] flex items-center justify-between gap-4`}
        >
          <Link
            href="/"
            aria-label="malcom.builder"
            className="group inline-flex items-center gap-2.5 no-underline focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-[var(--accent)] rounded py-1"
          >
            <ArrowLeft
              className="w-4 h-4 text-[var(--accent)] transition-transform duration-200 group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <span className="inline-flex items-baseline font-[family-name:var(--font-outfit)] text-[22px] sm:text-2xl font-bold tracking-[-0.01em] text-[var(--fg)]">
              <span>m</span>
              <span className="mb-dot text-[var(--accent)] font-bold inline-block">
                .
              </span>
              <span>b</span>
            </span>
          </Link>

          {showCta && (
            <span className="hidden sm:inline-flex shrink-0">
              <Link
                href="/brief"
                className="btn-v4 !py-2 !px-4 !text-[13px] whitespace-nowrap"
              >
                {t.nav.cta}
              </Link>
            </span>
          )}
        </div>
      </header>

      <main className={`flex-1 mx-auto w-full ${maxWidthClass} px-6 md:px-12`}>
        {children}
      </main>

      <footer
        className={`mx-auto w-full ${maxWidthClass} px-6 md:px-12 py-8 border-t border-[var(--border)]/60 text-center font-mono text-xs text-[var(--muted)]`}
      >
        <Link
          href="/"
          className="text-[var(--subtle)] hover:text-[var(--accent)] no-underline transition-colors"
        >
          Built by malcom.builder
        </Link>
      </footer>
    </div>
  );
}
