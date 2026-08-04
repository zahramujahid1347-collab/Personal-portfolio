"use client";

import { useRef, useState, useEffect } from "react";
import gsap from "gsap";

interface Discipline {
  title: string;
  eyebrow: string;
  skills: string[];
}

export default function DisciplineCards({
  disciplines,
}: {
  disciplines: Discipline[];
}) {
  const [active, setActive] = useState<number | null>(0);
  const contentRefs = useRef<Map<number, HTMLDivElement>>(new Map());
  const pillRefs = useRef<Map<number, HTMLSpanElement[]>>(new Map());

  const toggle = (index: number) => {
    const next = active === index ? null : index;
    setActive(next);
  };

  useEffect(() => {
    disciplines.forEach((_, i) => {
      const el = contentRefs.current.get(i);
      const pills = pillRefs.current.get(i);
      if (!el) return;

      if (active === i) {
        gsap.set(el, { height: "auto", display: "block" });
        const h = el.offsetHeight;
        gsap.fromTo(
          el,
          { height: 0, opacity: 0 },
          { height: h, opacity: 1, duration: 0.5, ease: "power3.out" }
        );
        if (pills?.length) {
          gsap.fromTo(
            pills,
            { y: 10, autoAlpha: 0, scale: 0.9 },
            {
              y: 0,
              autoAlpha: 1,
              scale: 1,
              duration: 0.4,
              ease: "power3.out",
              stagger: { each: 0.03, from: "start" },
            }
          );
        }
      } else {
        gsap.to(el, {
          height: 0,
          opacity: 0,
          duration: 0.35,
          ease: "power3.inOut",
          onComplete: () => gsap.set(el, { display: "none" }),
        });
      }
    });
  }, [active, disciplines]);

  return (
    <div className="grid sm:grid-cols-2 gap-5">
      {disciplines.map((d, i) => (
        <div
          key={d.title}
          className={`bg-base-200/60 border rounded-box transition-all duration-500 cursor-pointer card-lift ${
            active === i
              ? "border-primary/25"
              : "border-base-300/60 hover:border-primary/15"
          }`}
          onClick={() => toggle(i)}
        >
          <div className="p-6 lg:p-7">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-[family-name:var(--font-playfair)] text-xl font-semibold text-base-content">
                  {d.title}
                </h3>
                <p className="text-xs text-base-content/40 mt-0.5">
                  {d.eyebrow}
                </p>
              </div>
              <span
                className={`text-base-content/25 text-lg transition-transform duration-500 ${
                  active === i ? "rotate-45" : ""
                }`}
              >
                +
              </span>
            </div>

            <div
              ref={(el) => {
                if (el) contentRefs.current.set(i, el);
              }}
              className="overflow-hidden"
              style={{
                height: active === i ? "auto" : 0,
                opacity: active === i ? 1 : 0,
                display: active === i ? "block" : "none",
              }}
            >
              <div className="flex flex-wrap gap-2 pt-5">
                {d.skills.map((skill, j) => (
                  <span
                    key={skill}
                    ref={(el) => {
                      if (el) {
                        const arr = pillRefs.current.get(i) || [];
                        arr[j] = el;
                        pillRefs.current.set(i, arr);
                      }
                    }}
                    className="badge badge-ghost badge-md text-xs"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
