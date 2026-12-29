"use client";

import { useEffect } from "react";

/**
 * Moves the soft glow inside whichever `.tile` the pointer is over (globals.css draws it from
 * --mx/--my). One listener for the whole page; does nothing for touch or reduced motion.
 */
export default function Spotlight() {
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches) return;

    const onMove = (e: PointerEvent) => {
      if (reduce.matches) return;
      const tile = (e.target as Element | null)?.closest?.<HTMLElement>(".tile");
      if (!tile) return;
      const r = tile.getBoundingClientRect();
      tile.style.setProperty("--mx", `${e.clientX - r.left}px`);
      tile.style.setProperty("--my", `${e.clientY - r.top}px`);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  return null;
}
