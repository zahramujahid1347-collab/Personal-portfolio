"use client";

import { useState } from "react";

interface TimelineEntry {
  title: string;
  subtitle: string;
  skills: string[];
}

const entries: TimelineEntry[] = [
  {
    title: "Design",
    subtitle: "Form, feeling, and visual craft",
    skills: [
      "UI/UX Design", "Digital Design", "Wireframing & Prototyping",
      "Visual Identity & Branding", "Illustration", "Traditional Ink Art",
      "Design Systems",
    ],
  },
  {
    title: "Code & Tools",
    subtitle: "Building, shipping, and the technical stack",
    skills: [
      "HTML & CSS", "JavaScript", "TypeScript", "React", "Next.js",
      "Tailwind CSS", "Python", "Flutter", "Figma",
      "Adobe Creative Suite", "Procreate", "Git",
    ],
  },
  {
    title: "Creative Practice",
    subtitle: "Seeing, capturing, and telling stories",
    skills: [
      "Photography", "Cinematography", "Motion Graphics",
      "Video Editing", "Visual Storytelling", "Art Direction",
      "Creative Problem Solving", "Public Speaking",
    ],
  },
  {
    title: "Mind & Growth",
    subtitle: "How I think, learn, and evolve",
    skills: [
      "Analytical Thinking", "Pattern Recognition", "Fast Learner",
      "Curiosity-Driven", "Interdisciplinary Synthesis",
      "Psychology", "Philosophy", "Science", "Growth Mindset",
    ],
  },
];

export default function TimelineSkills() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div className="relative max-w-2xl mx-auto">
      {/* Vertical line */}
      <div className="absolute left-6 top-3 bottom-3 w-px bg-base-content/8" />

      <div className="space-y-1">
        {entries.map((entry, i) => (
          <div key={entry.title} className="relative pl-16">
            {/* Dot */}
            <button
              onClick={() => setActive(active === i ? null : i)}
              className={`absolute left-[19px] top-7 w-3 h-3 rounded-full border-2 transition-all duration-500 cursor-pointer z-10 ${
                active === i
                  ? "bg-primary border-primary scale-125"
                  : "bg-base-200 border-base-content/20 hover:border-primary/40"
              }`}
              aria-label={entry.title}
            />

            {/* Header */}
            <button
              onClick={() => setActive(active === i ? null : i)}
              className="w-full text-left py-5 group cursor-pointer"
            >
              <h3 className={`font-[family-name:var(--font-playfair)] text-xl font-semibold transition-colors duration-300 ${
                active === i ? "text-primary" : "text-base-content group-hover:text-primary"
              }`}>
                {entry.title}
              </h3>
              <p className="text-xs text-base-content/40 mt-0.5">{entry.subtitle}</p>
            </button>

            {/* Expandable content */}
            <div
              className={`grid transition-all duration-500 ease-out ${
                active === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="flex flex-wrap gap-2 pb-5">
                  {entry.skills.map((skill) => (
                    <span key={skill} className="badge badge-ghost badge-md text-xs">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
