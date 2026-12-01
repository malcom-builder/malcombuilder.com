"use client";

import type { ReactNode } from "react";
import { Link } from "@/i18n/routing";
import { trackCTA, trackProjectClick, trackSocialClick } from "@/lib/analytics";

interface TrackedInternalLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
  trackLabel: string;
  trackLocation: string;
  trackKind?: "cta" | "project";
  projectTitle?: string;
  ariaLabel?: string;
}

export function TrackedInternalLink({
  href,
  className,
  children,
  trackLabel,
  trackLocation,
  trackKind = "cta",
  projectTitle,
  ariaLabel,
}: TrackedInternalLinkProps) {
  const handleClick = () => {
    if (trackKind === "project" && projectTitle) {
      trackProjectClick(projectTitle, "details");
      return;
    }
    trackCTA(trackLabel, trackLocation);
  };

  return (
    <Link href={href} className={className} onClick={handleClick} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}

interface TrackedExternalLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
  trackKind: "live" | "social" | "cta";
  label: string;
  location?: string;
  ariaLabel?: string;
}

export function TrackedExternalLink({
  href,
  className,
  children,
  trackKind,
  label,
  location = "External",
  ariaLabel,
}: TrackedExternalLinkProps) {
  const handleClick = () => {
    if (trackKind === "live") {
      trackProjectClick(label, "live");
      return;
    }
    if (trackKind === "social") {
      trackSocialClick(label);
      return;
    }
    trackCTA(label, location);
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={handleClick}
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
}
