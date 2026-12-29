"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * A card that tilts in 3D toward the pointer, with a light sheen where the pointer is.
 * Mouse and pen only; nothing moves with reduced motion (globals.css).
 */
export default function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    ref.current.style.setProperty("--rx", `${(0.5 - y) * 10}deg`);
    ref.current.style.setProperty("--ry", `${(x - 0.5) * 12}deg`);
    ref.current.style.setProperty("--sx", `${x * 100}%`);
    ref.current.style.setProperty("--sy", `${y * 100}%`);
  };

  const onLeave = () => {
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
  };

  return (
    <div className="tilt-wrap h-full">
      <div ref={ref} className={cn("tilt glass h-full", className)} onPointerMove={onMove} onPointerLeave={onLeave}>
        {children}
      </div>
    </div>
  );
}
