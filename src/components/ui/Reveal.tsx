"use client";

import { useEffect, useRef, useState } from "react";

type RevealDirection = "up" | "left" | "right";

interface RevealProps {
  children: React.ReactNode;
  delayMs?: number;
  direction?: RevealDirection;
  className?: string;
}

const hiddenTransform: Record<RevealDirection, string> = {
  up: "opacity-0 translate-y-6",
  left: "opacity-0 -translate-x-9",
  right: "opacity-0 translate-x-9",
};

const visibleTransform = "opacity-100 translate-x-0 translate-y-0";

export function Reveal({
  children,
  delayMs = 0,
  direction = "up",
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.645,0.045,0.355,1)] ${
        visible ? visibleTransform : hiddenTransform[direction]
      } ${className}`}
      style={{ transitionDelay: visible ? `${delayMs}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}
