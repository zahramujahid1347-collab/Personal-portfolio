"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import gsap from "gsap";

interface BentoItem {
  title: string;
  eyebrow: string;
  skills: string[];
  size: "lg" | "md" | "sm";
}

const items: BentoItem[] = [
  {
    title: "UI/UX Design",
    eyebrow: "Digital product design",
    skills: [
      "User Research", "Wireframing", "Prototyping",
      "Interaction Design", "Design Systems", "Figma",
      "Usability Testing",
    ],
    size: "md",
  },
  {
    title: "Illustration",
    eyebrow: "Digital & traditional",
    skills: [
      "Digital Illustration", "Procreate", "Sketching",
      "Character Design", "Concept Art",
      "Adobe Illustrator", "Composition",
    ],
    size: "sm",
  },
  {
    title: "Traditional Ink Art",
    eyebrow: "Dip pen, ink & paper",
    skills: [
      "Dip Pen Techniques", "Ink Wash", "Handmade Paper",
      "Line Work", "Cross-Hatching",
      "Islamic Manuscript Inspiration", "Texture Studies",
    ],
    size: "sm",
  },
  {
    title: "Branding",
    eyebrow: "Identity & visual language",
    skills: [
      "Logo Design", "Typography", "Color Theory",
      "Brand Guidelines", "Packaging",
      "Visual Identity Systems", "Brand Strategy",
      "Mood Boards", "Collateral Design",
    ],
    size: "lg",
  },
  {
    title: "Photography",
    eyebrow: "Light, composition & capture",
    skills: [
      "Portrait Photography", "Composition", "Lighting",
      "Post-Processing", "Visual Storytelling", "Color Grading",
    ],
    size: "sm",
  },
  {
    title: "Cinematography",
    eyebrow: "Motion, mood & narrative",
    skills: [
      "Video Editing", "Motion Graphics", "Color Grading",
      "Framing & Composition", "Visual Storytelling",
      "Sound Design", "Premiere Pro",
    ],
    size: "md",
  },
  {
    title: "Development",
    eyebrow: "Code, frameworks & the web",
    skills: [
      "JavaScript", "React", "Flutter", "TypeScript",
      "Next.js", "Tailwind CSS", "HTML & CSS",
      "Python", "Git", "Engineering",
    ],
    size: "md",
  },
  {
    title: "Think",
    eyebrow: "Mindset, learning & logic",
    skills: [
      "Analytical Thinking", "Critical Thinking",
      "Pattern Recognition", "Problem Solving",
      "Fast Learner", "Curiosity-Driven",
      "Interdisciplinary Synthesis", "Systems Thinking",
      "Research", "Public Speaking",
      "Continuous Learning",
    ],
    size: "lg",
  },
  {
    title: "Explore",
    eyebrow: "Curiosity beyond the desk",
    skills: [
      "Psychology", "Philosophy", "Science",
      "Reading", "Running", "Gaming",
      "History", "Literature", "Design Theory",
    ],
    size: "md",
  },
];

function BentoCard({ item, index, isOpen, onToggle }: {
  item: BentoItem;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(card, { y: 24, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.6, delay: 0.08 * index,
          ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 92%", toggleActions: "play none none none" },
        });
      }, card);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, [index]);

  useEffect(() => {
    const el = skillsRef.current;
    if (!el) return;
    if (isOpen) {
      gsap.set(el, { height: "auto", display: "block" });
      const h = el.offsetHeight;
      gsap.fromTo(el, { height: 0, opacity: 0 }, {
        height: h, opacity: 1, duration: 0.45, ease: "power3.out",
        onComplete: () => gsap.set(el, { height: "auto" }),
      });
    } else {
      gsap.to(el, { height: 0, opacity: 0, duration: 0.3, ease: "power3.inOut",
        onComplete: () => gsap.set(el, { display: "none" }),
      });
    }
  }, [isOpen]);

  const sizeClasses: Record<string, string> = {
    lg: "sm:col-span-2",
    md: "sm:col-span-1",
    sm: "sm:col-span-1",
  };

  return (
    <div
      ref={cardRef}
      className={`${sizeClasses[item.size]} persian-arch p-5 lg:p-6 cursor-pointer transition-all duration-500
        bg-gradient-to-br from-base-200/80 via-base-200/50 to-base-300/40
        backdrop-blur-sm
        shadow-[inset_0_1px_0_0_rgba(255,255,255,0.03),0_2px_12px_-2px_rgba(0,0,0,0.15)]
        hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04),0_12px_32px_-8px_rgba(0,0,0,0.25)]
        ${isOpen ? "ring-1 ring-primary/15 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04),0_12px_32px_-8px_rgba(0,0,0,0.25)]" : ""}
      `}
      onClick={onToggle}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-[family-name:var(--font-playfair)] text-lg lg:text-xl font-semibold text-base-content truncate">
            {item.title}
          </h3>
          <p className="text-xs text-base-content/40 mt-0.5">{item.eyebrow}</p>
        </div>
        <span className={`text-base-content/20 text-base flex-shrink-0 transition-transform duration-500 ${
          isOpen ? "rotate-45 text-primary/60" : ""
        }`}>
          +
        </span>
      </div>

      <div
        ref={skillsRef}
        className="overflow-hidden"
        style={{ height: 0, opacity: 0, display: "none" }}
      >
        <div className="flex flex-wrap gap-1.5 pt-4">
          {item.skills.map((skill) => (
            <span key={skill} className="badge badge-ghost badge-sm text-xs font-normal">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function BentoSkills() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = useCallback((i: number) => {
    setOpenIndex((prev) => (prev === i ? null : i));
  }, []);

  return (
    <div className="grid sm:grid-cols-3 gap-3 lg:gap-4 auto-rows-auto">
      {items.map((item, i) => (
        <BentoCard
          key={item.title}
          item={item}
          index={i}
          isOpen={openIndex === i}
          onToggle={() => toggle(i)}
        />
      ))}
    </div>
  );
}
