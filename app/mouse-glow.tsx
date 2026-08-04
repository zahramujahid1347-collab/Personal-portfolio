"use client";

import { useEffect, useRef } from "react";

export default function MouseGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow) return;

    let raf: number;

    const onMove = (e: MouseEvent) => {
      raf = requestAnimationFrame(() => {
        if (glow) {
          glow.style.setProperty("--mx", `${e.clientX}px`);
          glow.style.setProperty("--my", `${e.clientY}px`);
        }
      });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
      style={{
        background:
          "radial-gradient(circle 280px at var(--mx, 50%) var(--my, 50%), oklch(48% 0.12 40 / 0.025), transparent 70%)",
      }}
    />
  );
}
