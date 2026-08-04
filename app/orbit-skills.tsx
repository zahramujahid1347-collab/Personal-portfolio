"use client";

import { useRef, useState, useEffect } from "react";
import gsap from "gsap";

interface OrbitNode {
  label: string;
  skills: string[];
}

const nodes: OrbitNode[] = [
  {
    label: "Design",
    skills: [
      "UI/UX Design", "Digital Design", "Wireframing",
      "Prototyping", "Visual Identity", "Branding",
      "Illustration", "Traditional Ink Art", "Design Systems",
    ],
  },
  {
    label: "Code",
    skills: [
      "HTML & CSS", "JavaScript", "TypeScript",
      "React", "Next.js", "Tailwind CSS", "Python", "Flutter",
      "Figma", "Adobe Suite", "Procreate", "Git",
    ],
  },
  {
    label: "Creative",
    skills: [
      "Photography", "Cinematography", "Motion Graphics",
      "Visual Storytelling", "Art Direction",
      "Creative Problem Solving", "Public Speaking",
    ],
  },
  {
    label: "Mind",
    skills: [
      "Analytical Thinking", "Pattern Recognition",
      "Fast Learner", "Curiosity-Driven",
      "Interdisciplinary Synthesis", "Psychology",
      "Philosophy", "Science", "Growth Mindset",
    ],
  },
];

const radius = 160;

function positionAngle(index: number, total: number): { x: number; y: number } {
  const angle = (2 * Math.PI * index) / total - Math.PI / 2;
  return {
    x: Math.cos(angle) * radius,
    y: Math.sin(angle) * radius,
  };
}

export default function OrbitSkills() {
  const containerRef = useRef<HTMLDivElement>(null);
  const centralRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Map<number, HTMLDivElement>>(new Map());
  const pillContainerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [positions, setPositions] = useState<{ x: number; y: number }[]>([]);

  useEffect(() => {
    setPositions(nodes.map((_, i) => positionAngle(i, nodes.length)));
  }, []);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        if (centralRef.current) {
          gsap.fromTo(
            centralRef.current,
            { scale: 0.85, autoAlpha: 0 },
            { scale: 1, autoAlpha: 1, duration: 1.2, ease: "power3.out" }
          );
        }
        nodeRefs.current.forEach((el) => {
          gsap.fromTo(
            el,
            { scale: 0, autoAlpha: 0 },
            {
              scale: 1,
              autoAlpha: 1,
              duration: 0.7,
              ease: "back.out(1.4)",
              scrollTrigger: {
                trigger: containerRef.current,
                start: "top 80%",
                toggleActions: "play none none none",
              },
            }
          );
        });
      }, containerRef);

      return () => ctx.revert();
    });
    return () => mm.revert();
  }, [positions]);

  const selectNode = (index: number) => {
    if (active === index) {
      setActive(null);
      if (pillContainerRef.current) {
        gsap.to(pillContainerRef.current, {
          autoAlpha: 0,
          y: 8,
          duration: 0.3,
          ease: "power3.in",
        });
      }
      return;
    }
    setActive(index);
    setTimeout(() => {
      if (pillContainerRef.current) {
        const pills = pillContainerRef.current.querySelectorAll(".orbit-pill");
        gsap.fromTo(
          pillContainerRef.current,
          { autoAlpha: 0, y: 8 },
          { autoAlpha: 1, y: 0, duration: 0.4, ease: "power3.out" }
        );
        gsap.fromTo(
          pills,
          { y: 6, autoAlpha: 0, scale: 0.9 },
          {
            y: 0,
            autoAlpha: 1,
            scale: 1,
            duration: 0.35,
            ease: "power3.out",
            stagger: { each: 0.03, from: "start" },
          }
        );
      }
    }, 50);
  };

  return (
    <div ref={containerRef} className="flex flex-col items-center gap-10 py-10">
      {/* Orbit area */}
      <div
        className="relative"
        style={{ width: radius * 2 + 80, height: radius * 2 + 80 }}
      >
        {/* Thin orbit ring */}
        <div
          className="absolute rounded-full border border-base-content/6"
          style={{
            width: radius * 2,
            height: radius * 2,
            top: 40,
            left: 40,
          }}
        />

        {/* Central hub */}
        <div
          ref={centralRef}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-20 h-20 rounded-full bg-base-200 border border-primary/15"
        >
          <span className="font-[family-name:var(--font-playfair)] text-xs tracking-[0.2em] uppercase text-primary">
            Skills
          </span>
        </div>

        {/* Orbiting nodes */}
        {positions.map((pos, i) => (
          <button
            key={nodes[i].label}
            ref={(el) => {
              if (el) nodeRefs.current.set(i, el as unknown as HTMLDivElement);
            }}
            onClick={() => selectNode(i)}
            className={`absolute z-10 px-5 py-2.5 rounded-full border text-sm font-medium transition-all duration-500 cursor-pointer ${
              active === i
                ? "bg-primary/10 border-primary/30 text-primary"
                : "bg-base-200 border-base-300/60 text-base-content/60 hover:border-primary/25 hover:text-base-content"
            }`}
            style={{
              left: `calc(50% + ${pos.x}px)`,
              top: `calc(50% + ${pos.y}px)`,
              transform: "translate(-50%, -50%)",
            }}
          >
            {nodes[i].label}
          </button>
        ))}
      </div>

      {/* Active node details */}
      <div ref={pillContainerRef} className="min-h-[40px]">
        {active !== null && (
          <div className="flex flex-wrap justify-center gap-2 max-w-lg">
            {nodes[active].skills.map((skill) => (
              <span
                key={skill}
                className="orbit-pill badge badge-ghost badge-md text-xs"
              >
                {skill}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
