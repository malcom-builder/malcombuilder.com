import Image from "next/image";
import { getAppMessages } from "@/lib/i18n-messages";
import { Reveal } from "@/components/ui/Reveal";

export function About({ locale }: { locale: string }) {
  const t = getAppMessages(locale);
  const isEn = locale === "en";

  const capabilities = isEn
    ? [
        "WhatsApp AI 24/7",
        "Next.js 100/100 Speed",
        "Cashflow & Expense Bots",
        ".NET 10 + SQL Systems",
        "White-Label Figma",
        "GA4 & Ads Attribution",
      ]
    : [
        "WhatsApp IA 24/7",
        "Webs Next.js 100/100",
        "Bots de Caja & Gastos",
        "Sistemas .NET 10 + SQL",
        "Marca Blanca Figma",
        "Medición GA4 y Ads",
      ];

  return (
    <section
      id="about"
      aria-label={t.about.heading}
      className="mx-auto max-w-[900px] py-20 md:py-24 scroll-mt-20"
    >
      <Reveal>
        <h2 className="numbered-heading">
          <span>{t.about.heading}</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start">
          <div className="md:col-span-7 space-y-4 text-[15px] sm:text-base text-[var(--muted)] leading-relaxed">
            {t.about.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}

            <p className="text-[var(--fg)] text-sm pt-1">
              {isEn
                ? "Core systems & deliverables I build:"
                : "Sistemas y soluciones que entrego:"}
            </p>

            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 pt-1 list-none m-0 p-0">
              {capabilities.map((item) => (
                <li
                  key={item}
                  className="relative pl-5 font-mono text-xs sm:text-[13px] text-[var(--subtle)]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 text-[var(--accent)]"
                  >
                    ▸
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Portrait with Signature Offset Lila Border */}
          <div className="md:col-span-5 flex justify-center md:justify-end">
            <div className="group relative w-full max-w-[300px] aspect-square">
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded border-2 border-[var(--accent)] translate-x-4 translate-y-4 transition-transform duration-200 group-hover:translate-x-2.5 group-hover:translate-y-2.5"
              />

              <div className="relative z-10 w-full h-full rounded overflow-hidden bg-[var(--surface-card)] border border-[var(--border)] transition-transform duration-200 group-hover:-translate-x-1 group-hover:-translate-y-1">
                <Image
                  src="/images/malcom-about.webp"
                  alt="malcom.builder"
                  fill
                  sizes="(max-width: 768px) 85vw, 300px"
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[var(--bg)]/30 mix-blend-multiply group-hover:bg-transparent transition-colors duration-300"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[var(--accent)]/12 group-hover:bg-transparent transition-colors duration-300"
                />
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
