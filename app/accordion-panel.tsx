"use client";

import { useRef, useState } from "react";
import gsap from "gsap";

export default function AccordionPanel({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const contentRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLSpanElement>(null);

  const toggle = () => {
    const content = contentRef.current;
    const icon = iconRef.current;
    if (!content) return;

    if (open) {
      gsap.to(content, {
        height: 0,
        opacity: 0,
        duration: 0.45,
        ease: "power3.inOut",
      });
      if (icon) gsap.to(icon, { rotation: 0, duration: 0.45, ease: "power3.out" });
    } else {
      gsap.set(content, { height: "auto" });
      const h = content.offsetHeight;
      gsap.fromTo(
        content,
        { height: 0, opacity: 0 },
        { height: h, opacity: 1, duration: 0.5, ease: "power3.out" }
      );
      if (icon) gsap.to(icon, { rotation: 45, duration: 0.45, ease: "power3.out" });
    }

    setOpen(!open);
  };

  return (
    <div className="border-b border-base-300/50 last:border-b-0">
      <button
        onClick={toggle}
        className="w-full flex items-center justify-between py-6 text-left group cursor-pointer"
      >
        <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-semibold text-base-content group-hover:text-primary transition-colors duration-300">
          {title}
        </h3>
        <span
          ref={iconRef}
          className="text-base-content/30 text-xl transition-colors duration-300 group-hover:text-primary"
        >
          +
        </span>
      </button>
      <div
        ref={contentRef}
        className="overflow-hidden"
        style={{ height: defaultOpen ? "auto" : 0, opacity: defaultOpen ? 1 : 0 }}
      >
        <div className="pb-6">{children}</div>
      </div>
    </div>
  );
}
