"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function SkillPills({
  skills,
  color = "primary",
}: {
  skills: string[];
  color?: "primary" | "secondary" | "accent" | "warning";
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const pills = container.querySelectorAll(".skill-pill");
    if (pills.length === 0) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          pills,
          { y: 12, autoAlpha: 0, scale: 0.92 },
          {
            y: 0,
            autoAlpha: 1,
            scale: 1,
            duration: 0.55,
            ease: "power3.out",
            stagger: { each: 0.04, from: "start" },
            scrollTrigger: {
              trigger: container,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );
      }, container);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const colorMap: Record<string, string> = {
    primary: "badge-soft badge-primary",
    secondary: "badge-soft badge-secondary",
    accent: "badge-soft badge-accent",
    warning: "badge-soft badge-warning",
  };

  return (
    <div ref={containerRef} className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <span
          key={skill}
          className={`skill-pill badge badge-lg ${colorMap[color]} text-xs tracking-wide`}
        >
          {skill}
        </span>
      ))}
    </div>
  );
}
