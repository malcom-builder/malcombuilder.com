"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "@/i18n/routing";

interface V4NavbarProps {
  nav: {
    about: string;
    services: string;
    projects: string;
    contact: string;
    cta: string;
  };
}

function AccentFirstLetter({ text }: { text: string }) {
  const first = text.slice(0, 1);
  const rest = text.slice(1);
  return (
    <>
      <span className="text-[#c8a8ff] transition-colors duration-200 group-hover:text-[var(--accent)]">
        {first}
      </span>
      <span className="text-[var(--fg)] transition-colors duration-200 group-hover:text-[var(--accent)]">
        {rest}
      </span>
    </>
  );
}

export function V4Navbar({ nav }: V4NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const items = [
    { label: nav.about, href: "#about" },
    { label: nav.services, href: "#services" },
    { label: nav.projects, href: "#projects" },
    { label: nav.contact, href: "#contact" },
  ];

  const ctaButtonClass = "btn-v4 !py-2 !px-4 !text-[13px]";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 px-6 md:px-10 lg:px-12 flex items-center justify-between ${
          scrolled
            ? "h-[62px] bg-[var(--bg)]/85 backdrop-blur-md shadow-[0_10px_30px_-10px_var(--navy-shadow)]"
            : "h-[78px] bg-transparent"
        }`}
      >
        {/* Minimalist Geometric Brand Wordmark */}
        <Link
          href="/"
          aria-label="malcom.builder"
          className="v4-drop group inline-flex items-baseline font-[family-name:var(--font-outfit)] text-[26px] sm:text-[28px] font-bold tracking-[-0.01em] text-[var(--fg)] no-underline focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-[var(--accent)] rounded py-1 transition-colors hover:text-[var(--fg-bright)]"
          style={{ animationDelay: "0ms" }}
        >
          <span>m</span>
          <span className="mb-dot text-[var(--accent)] font-bold inline-block">
            .
          </span>
          <span>b</span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-6 lg:gap-8">
          <ol className="flex items-center gap-6 lg:gap-8 list-none m-0 p-0">
            {items.map((item, idx) => (
              <li
                key={item.href}
                className="v4-drop"
                style={{ animationDelay: `${(idx + 1) * 90}ms` }}
              >
                <a
                  href={item.href}
                  className="group inline-block font-mono text-[13px] font-medium no-underline py-2"
                >
                  <AccentFirstLetter text={item.label} />
                </a>
              </li>
            ))}
          </ol>

          <span className="v4-drop inline-flex" style={{ animationDelay: "450ms" }}>
            <Link href="/brief" className={ctaButtonClass}>
              {nav.cta}
            </Link>
          </span>
        </nav>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            className="p-2 text-[var(--accent)] cursor-pointer focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-[var(--accent)] rounded"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden bg-[var(--bg-deep)]/75 backdrop-blur-sm flex justify-end"
          onClick={() => setMenuOpen(false)}
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            className="w-[min(75vw,320px)] h-full bg-[var(--surface-card)] shadow-[-10px_0px_30px_-15px_var(--navy-shadow)] p-8 flex flex-col justify-center items-center gap-8 relative"
          >
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Cerrar menú"
              className="absolute top-6 right-6 p-2 text-[var(--accent)] cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            <ol className="flex flex-col items-center gap-6 list-none m-0 p-0 w-full text-center">
              {items.map((item) => (
                <li key={item.href} className="w-full">
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="group inline-block font-mono text-sm font-medium no-underline py-1.5"
                  >
                    <AccentFirstLetter text={item.label} />
                  </a>
                </li>
              ))}
            </ol>

            <Link
              href="/brief"
              onClick={() => setMenuOpen(false)}
              className={`${ctaButtonClass} w-full text-center`}
            >
              {nav.cta}
            </Link>
          </aside>
        </div>
      )}
    </>
  );
}
