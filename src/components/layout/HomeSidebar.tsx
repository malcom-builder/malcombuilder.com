"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Mail, MessageSquare } from "lucide-react";
import { Link } from "@/i18n/routing";
import { socialLinks } from "@/lib/constants";
import { LangToggle } from "@/components/ui/LangToggle";
import { trackCTA, trackSocialClick } from "@/lib/analytics";

const SECTIONS = ["about", "services", "projects", "method"] as const;

interface SidebarStrings {
  role: string;
  bio: string;
  availability: string;
  cta: string;
  nav: {
    about: string;
    services: string;
    projects: string;
    method: string;
  };
}

export function HomeSidebar({ strings }: { strings: SidebarStrings }) {
  const [active, setActive] = useState<string>("about");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { rootMargin: "-25% 0px -55% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const navItems = [
    { id: "about", label: strings.nav.about },
    { id: "services", label: strings.nav.services },
    { id: "projects", label: strings.nav.projects },
    { id: "method", label: strings.nav.method },
  ];

  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[44%] lg:flex-col lg:justify-between lg:py-24">
      <div>
        <div className="flex items-center justify-between gap-4 lg:block">
          <Link
            href="/"
            className="font-sans text-4xl sm:text-5xl font-bold tracking-tight text-[var(--fg)] no-underline inline-flex items-baseline"
          >
            <span>malcom</span>
            <span className="text-[var(--accent)]">.</span>
            <span className="text-[var(--fg)]">builder</span>
          </Link>

          <div className="lg:hidden">
            <LangToggle />
          </div>
        </div>

        <h1 className="mt-3 text-lg sm:text-xl font-medium tracking-tight text-[var(--fg)]">
          {strings.role}
        </h1>

        <p className="mt-4 max-w-sm text-sm sm:text-base leading-relaxed text-[var(--muted)]">
          {strings.bio}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            href="/brief"
            onClick={() => trackCTA("Sidebar Start Brief", "Hero Sidebar")}
            className="btn-accent"
          >
            <span>{strings.cta}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>

          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--surface)] border border-[var(--border)] text-xs text-[var(--muted)]">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
            <span>{strings.availability}</span>
          </span>
        </div>

        {/* Brittany Chiang minimalist jump-link navigation */}
        <nav className="nav hidden lg:block" aria-label="In-page jump links">
          <ul className="mt-14 w-max space-y-1">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="group flex items-center py-2.5 no-underline focus-visible:outline-2 focus-visible:outline-[var(--accent)] rounded"
                  >
                    <span
                      aria-hidden="true"
                      className={`mr-4 h-px transition-all duration-200 ${
                        isActive
                          ? "w-16 bg-[var(--fg)]"
                          : "w-8 bg-[var(--subtle)] group-hover:w-16 group-hover:bg-[var(--fg)]"
                      }`}
                    />
                    <span
                      className={`text-xs font-bold uppercase tracking-widest transition-colors ${
                        isActive
                          ? "text-[var(--fg)]"
                          : "text-[var(--subtle)] group-hover:text-[var(--fg)]"
                      }`}
                    >
                      {item.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Bottom Socials + Language Switcher */}
      <div className="mt-8 lg:mt-0 flex flex-wrap items-center gap-5 pt-2">
        <div className="hidden lg:block">
          <LangToggle />
        </div>

        <ul className="flex items-center gap-4" aria-label="Social media">
          <li>
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackSocialClick("GitHub")}
              aria-label="GitHub"
              className="block text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.05 11.05 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
              </svg>
            </a>
          </li>
          <li>
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackSocialClick("LinkedIn")}
              aria-label="LinkedIn"
              className="block text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
                <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
              </svg>
            </a>
          </li>
          <li>
            <a
              href={socialLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackSocialClick("WhatsApp")}
              aria-label="WhatsApp"
              className="block text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
            >
              <MessageSquare className="w-5 h-5" aria-hidden="true" />
            </a>
          </li>
          <li>
            <a
              href={`mailto:${socialLinks.email}`}
              onClick={() => trackSocialClick("Email")}
              aria-label="Email"
              className="block text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
            >
              <Mail className="w-5 h-5" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
