import { Mail, MessageSquare } from "lucide-react";
import { socialLinks } from "@/lib/constants";

function GithubSvg() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5"
      aria-hidden="true"
    >
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

function LinkedinSvg() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function V4Sidebars() {
  return (
    <>
      {/* Left Fixed Vertical Social Bar — animates last: line grows up, then badges appear */}
      <aside
        aria-label="Social links"
        className="hidden md:flex fixed bottom-0 left-6 xl:left-10 z-20 flex-col items-center gap-6"
      >
        <ul className="flex flex-col items-center gap-5 list-none m-0 p-0">
          <li className="v4-enter" style={{ animationDelay: "2290ms" }}>
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="block p-1.5 text-[var(--subtle)] hover:text-[var(--accent)] hover:-translate-y-0.5 transition-all"
            >
              <GithubSvg />
            </a>
          </li>
          <li className="v4-enter" style={{ animationDelay: "2160ms" }}>
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="block p-1.5 text-[var(--subtle)] hover:text-[var(--accent)] hover:-translate-y-0.5 transition-all"
            >
              <LinkedinSvg />
            </a>
          </li>
          <li className="v4-enter" style={{ animationDelay: "2030ms" }}>
            <a
              href={socialLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="block p-1.5 text-[var(--subtle)] hover:text-[var(--accent)] hover:-translate-y-0.5 transition-all"
            >
              <MessageSquare className="w-5 h-5" aria-hidden="true" />
            </a>
          </li>
          <li className="v4-enter" style={{ animationDelay: "1900ms" }}>
            <a
              href={`mailto:${socialLinks.email}`}
              aria-label="Email"
              className="block p-1.5 text-[var(--subtle)] hover:text-[var(--accent)] hover:-translate-y-0.5 transition-all"
            >
              <Mail className="w-5 h-5" aria-hidden="true" />
            </a>
          </li>
        </ul>
        <div
          className="v4-line-grow w-px h-[90px] bg-[var(--subtle)]/70"
          style={{ animationDelay: "1650ms" }}
          aria-hidden="true"
        />
      </aside>
    </>
  );
}
