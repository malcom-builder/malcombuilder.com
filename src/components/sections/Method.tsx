import { stackCategories } from "@/lib/constants";
import { getAppMessages } from "@/lib/i18n-messages";

export function Method({ locale }: { locale: string }) {
  const t = getAppMessages(locale);

  return (
    <section
      id="method"
      aria-label={t.method.heading}
      className="scroll-mt-16 lg:scroll-mt-24 space-y-10"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-[var(--bg)]/85 px-6 py-4 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-xs font-bold uppercase tracking-widest text-[var(--fg)] lg:sr-only">
          {t.method.heading}
        </h2>
      </div>

      <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
        {t.method.steps.map((step) => (
          <li key={step.num} className="space-y-1">
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                {step.num}
              </span>
              <h3 className="text-sm font-semibold text-[var(--fg)]">
                {step.title}
              </h3>
            </div>
            <p className="text-sm text-[var(--muted)] leading-snug">
              {step.desc}
            </p>
          </li>
        ))}
      </ol>

      <div className="pt-6 border-t border-[var(--border)] space-y-4">
        {stackCategories.map((category) => {
          const groupTitle =
            t.method.stack_groups[category.id as keyof typeof t.method.stack_groups];
          return (
            <div key={category.id} className="sm:grid sm:grid-cols-8 sm:gap-4 items-baseline space-y-1.5 sm:space-y-0">
              <span className="text-xs font-mono text-[var(--subtle)] sm:col-span-2 block">
                {groupTitle}
              </span>
              <div className="flex flex-wrap gap-1.5 sm:col-span-6">
                {category.items.map((tech) => (
                  <span key={tech} className="tech-pill">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
