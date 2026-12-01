"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export function PointerSpotlight() {
  const shouldReduce = useReducedMotion();
  const [coords, setCoords] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (shouldReduce) return;

    const handleMove = (e: MouseEvent) => {
      setCoords({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [shouldReduce]);

  if (shouldReduce || !coords) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 hidden lg:block transition-opacity duration-300"
      style={{
        background: `radial-gradient(560px circle at ${coords.x}px ${coords.y}px, rgba(179, 136, 255, 0.045), rgba(29, 78, 216, 0.035) 45%, transparent 78%)`,
      }}
    />
  );
}
