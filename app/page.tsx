import FadeInSection from "./fade-in";
import { GoldAccent } from "./gold-line";

const InkStroke = ({ className = "" }: { className?: string }) => (
  <svg
    width="140"
    height="10"
    viewBox="0 0 140 10"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`ink-stroke ${className}`}
    aria-hidden="true"
  >
    <path
      d="M2 6 Q 25 1, 50 5.5 T 100 5 T 138 4"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);

const interests = [
  "Art & Illustration",
  "UI/UX Design",
  "Programming",
  "Photography",
  "Cinematography",
  "Public Speaking",
  "Gaming",
  "Reading",
  "Running",
  "Science",
];

const interestCloud = [
  { label: "Art & Illustration", size: "text-lg", weight: "font-semibold" },
  { label: "Technology", size: "text-base", weight: "font-normal" },
  { label: "Reading", size: "text-2xl", weight: "font-bold" },
  { label: "Cinematography", size: "text-base", weight: "font-normal" },
  { label: "Video Editing", size: "text-sm", weight: "font-normal" },
  { label: "Photography", size: "text-xl", weight: "font-semibold" },
  { label: "Running", size: "text-sm", weight: "font-normal" },
  { label: "Gaming", size: "text-lg", weight: "font-medium" },
  { label: "Public Speaking", size: "text-sm", weight: "font-normal" },
  { label: "Science", size: "text-xl", weight: "font-semibold" },
  { label: "Psychology", size: "text-base", weight: "font-medium" },
  { label: "Philosophy", size: "text-sm", weight: "font-normal" },
  { label: "Sketching", size: "text-2xl", weight: "font-bold" },
  { label: "Branding", size: "text-lg", weight: "font-medium" },
  { label: "UI/UX", size: "text-lg", weight: "font-semibold" },
  { label: "Design Theory", size: "text-base", weight: "font-normal" },
  { label: "Architecture", size: "text-base", weight: "font-medium" },
  { label: "History", size: "text-sm", weight: "font-normal" },
  { label: "Literature", size: "text-lg", weight: "font-medium" },
  { label: "DIY Projects", size: "text-sm", weight: "font-normal" },
  { label: "Color Theory", size: "text-base", weight: "font-medium" },
  { label: "Entrepreneurship", size: "text-sm", weight: "font-normal" },
  { label: "Typography", size: "text-xl", weight: "font-semibold" },
  { label: "Curiosity", size: "text-3xl", weight: "font-bold italic font-[family-name:var(--font-playfair)]" },
];

export default function Home() {
  return (
    <>
      {/* ── Navbar ── */}
      <header className="navbar fixed top-0 z-50 bg-base-100/70 backdrop-blur-md px-6 lg:px-12 border-b border-base-300/20">
        <div className="navbar-start">
          <a href="#hero" className="flex flex-col">
            <span className="font-[family-name:var(--font-playfair)] text-lg tracking-tight text-base-content hover:text-primary transition-colors leading-tight">
              Zahra.M.Saleem
            </span>
            <span className="text-[10px] tracking-[0.15em] uppercase text-base-content/35 mt-0.5">
              Designer &bull; Artist &bull; Builder
            </span>
          </a>
        </div>
        <div className="navbar-center hidden sm:flex">
          <nav className="flex gap-8 text-sm font-medium tracking-widest uppercase text-base-content/60">
            <a href="#work" className="hover:text-primary transition-colors">
              Work
            </a>
            <a href="#about" className="hover:text-primary transition-colors">
              About
            </a>
            <a href="#hello" className="hover:text-primary transition-colors">
              Hello
            </a>
          </nav>
        </div>
        <div className="navbar-end">
          {/* mobile nav could go here */}
        </div>
      </header>

      {/* ── Hero ── */}
      <section
        id="hero"
        className="hero relative min-h-screen overflow-hidden"
      >
        {/* Persian rug backdrop */}
        <div className="absolute inset-0">
          {/* Rug pattern */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'%3E%3Cdefs%3E%3Cpattern id='p' x='0' y='0' width='200' height='200' patternUnits='userSpaceOnUse'%3E%3Crect width='200' height='200' fill='%23C79A3B' opacity='0.03'/%3E%3Ccircle cx='100' cy='100' r='90' fill='none' stroke='%238E4B2A' stroke-width='0.6' opacity='0.2'/%3E%3Ccircle cx='100' cy='100' r='70' fill='none' stroke='%238E4B2A' stroke-width='0.5' opacity='0.15'/%3E%3Ccircle cx='100' cy='100' r='50' fill='none' stroke='%238E4B2A' stroke-width='0.4' opacity='0.12'/%3E%3Ccircle cx='100' cy='100' r='25' fill='none' stroke='%236A1E1E' stroke-width='0.5' opacity='0.15'/%3E%3Cpath d='M10 100 L190 100 M100 10 L100 190' stroke='%238E4B2A' stroke-width='0.3' opacity='0.1'/%3E%3Cpath d='M36 36 L164 164 M36 164 L164 36' stroke='%238E4B2A' stroke-width='0.3' opacity='0.08'/%3E%3Cpath d='M100 10 L130 40 L160 40 L140 70 L160 100 L130 100 L100 130 L70 100 L40 100 L60 70 L40 40 L70 40 Z' fill='none' stroke='%236A1E1E' stroke-width='0.5' opacity='0.1'/%3E%3Cpath d='M100 30 L120 50 L140 50 L125 70 L140 90 L120 90 L100 110 L80 90 L60 90 L75 70 L60 50 L80 50 Z' fill='none' stroke='%23C79A3B' stroke-width='0.4' opacity='0.12'/%3E%3Crect x='45' y='45' width='10' height='10' fill='%238E4B2A' opacity='0.08'/%3E%3Crect x='145' y='45' width='10' height='10' fill='%238E4B2A' opacity='0.08'/%3E%3Crect x='45' y='145' width='10' height='10' fill='%238E4B2A' opacity='0.08'/%3E%3Crect x='145' y='145' width='10' height='10' fill='%238E4B2A' opacity='0.08'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23p)'/%3E%3C/svg%3E\")",
              backgroundSize: "400px 400px",
            }}
          />
          {/* Dark warm overlay for readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-[oklch(12%_0.01_50_/_0.7)] via-[oklch(14%_0.012_50_/_0.55)] to-[oklch(18%_0.012_50_/_0.65)]" />
          {/* Subtle glow */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 50% 35% at 30% 25%, oklch(48% 0.12 40 / 0.12) 0%, transparent 50%), radial-gradient(ellipse 35% 25% at 65% 70%, oklch(68% 0.12 72 / 0.06) 0%, transparent 45%)",
            }}
          />
        </div>

        {/* content */}
        <div className="hero-content relative z-10 w-full max-w-6xl mx-auto">
          <div className="min-h-screen py-24 flex items-center">
            <div className="w-full bg-base-200/60 rounded-3xl border border-base-300/40 overflow-hidden">
              <div className="grid sm:grid-cols-2">
                {/* Left — text */}
                <div className="flex flex-col justify-center gap-6 p-10 lg:p-16">
                  <h1 className="font-[family-name:var(--font-playfair)] text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-base-content leading-[1.05]">
                    Zahra M. Saleem
                  </h1>

                  <div className="text-primary -mt-2">
                    <InkStroke />
                  </div>

                  <p className="text-base sm:text-lg text-base-content/55 max-w-md leading-relaxed font-[family-name:var(--font-playfair)] italic">
                    I draw with ink, build with code, and tell stories
                    through a lens. Pakistan.
                  </p>

                  <div className="flex gap-4 mt-2">
                    <a
                      href="#work"
                      className="btn btn-ghost btn-sm text-xs tracking-[0.15em] uppercase text-base-content/50 hover:text-primary transition-colors"
                    >
                      View My Work &darr;
                    </a>
                    <a
                      href="#hello"
                      className="btn btn-ghost btn-sm text-xs tracking-[0.15em] uppercase text-base-content/35 hover:text-primary transition-colors"
                    >
                      Contact
                    </a>
                  </div>
                </div>

                {/* Right — reserved for illustration */}
                <div className="hidden sm:flex items-center justify-center bg-gradient-to-br from-base-300/40 via-base-200/30 to-primary/5 p-14">
                  <div className="w-full aspect-square max-w-sm rounded-full bg-neutral flex items-center justify-center">
                    <span className="text-[10px] tracking-[0.2em] uppercase text-neutral-content/20">
                      Photo Coming Soon
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* scroll cue */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
          <div className="flex flex-col items-center gap-2 text-base-content/30 text-xs tracking-[0.3em] uppercase">
            <span>Scroll</span>
            <span className="w-[1px] h-10 bg-base-content/15 rounded-full overflow-hidden">
              <span className="block w-full h-3 bg-primary/80 rounded-full animate-[scroll-cue_2s_ease-in-out_infinite]" />
            </span>
          </div>
        </div>
      </section>

      {/* ── About ── */}
      <FadeInSection>
        <section
          id="about"
          className="py-24 lg:py-32 px-6 lg:px-12"
        >
          <div className="max-w-5xl mx-auto">
            <p className="font-[family-name:var(--font-playfair)] text-xs tracking-[0.25em] uppercase text-primary mb-3">
              01 / About
            </p>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-5xl font-bold text-base-content mb-3">
              Hello &mdash; I&rsquo;m Zahra
            </h2>
            <GoldAccent className="mb-12" />

            <div className="bg-base-200/60 rounded-3xl border border-base-300/40 shadow-[0_2px_24px_-4px_rgba(0,0,0,0.12)] overflow-hidden">
              <div className="grid lg:grid-cols-12">
                {/* Left — text */}
                <div className="lg:col-span-7 p-8 lg:p-12 flex flex-col justify-center">
                  <h2 className="font-[family-name:var(--font-playfair)] text-4xl lg:text-5xl font-bold text-base-content leading-[1.1]">
                    About<br />
                    Me
                  </h2>
                  <p className="text-base-content/40 text-sm mt-3">Zahra</p>
                  <div className="mt-6 space-y-5 text-base-content/70 leading-[1.8] text-base">
                    <p className="text-xl sm:text-2xl text-base-content font-[family-name:var(--font-playfair)] italic leading-[1.55]">
                      &ldquo;A multidisciplinary creator from Pakistan driven by
                      curiosity and the pursuit of mastery.&rdquo;
                    </p>
                    <p>
                      I thrive where creativity meets technology, transforming
                      ideas into experiences that are both meaningful and visually
                      compelling. Whether designing digital products, creating
                      detailed artwork, building interactive projects, or exploring
                      unfamiliar disciplines — I&rsquo;m always searching for new
                      ways to learn, create, and grow.
                    </p>
                    <p>
                      The most innovative ideas emerge at the intersection of
                      different fields. That&rsquo;s why I move across design,
                      technology, science, psychology, and visual storytelling —
                      each perspective shaping how I think, solve problems, and
                      create.
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {interests.map((interest) => (
                        <span key={interest} className="badge badge-ghost badge-md text-xs">
                          {interest}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right — profile placeholder */}
                <div className="lg:col-span-5 bg-gradient-to-br from-base-300/60 via-base-200/40 to-primary/5 flex flex-col items-center justify-center p-14 gap-4">
                  <div className="w-56 h-56 lg:w-64 lg:h-64 rounded-full bg-neutral flex items-center justify-center">
                    <span className="text-[10px] tracking-[0.2em] uppercase text-neutral-content/20">
                      Photo Coming Soon
                    </span>
                  </div>
                  <div className="flex gap-5 mt-1">
                    <a href="https://instagram.com/zahra_ms.14" className="text-base-content/30 hover:text-primary transition-colors" title="Instagram">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/></svg>
                    </a>
                    <a href="mailto:zahramujahid1347@gmail.com" className="text-base-content/30 hover:text-primary transition-colors" title="Email">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 6l10 7 10-7"/></svg>
                    </a>
                    <a href="#" className="text-base-content/30 hover:text-primary transition-colors" title="GitHub">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                    </a>
                    <a href="#" className="text-base-content/30 hover:text-primary transition-colors" title="LinkedIn">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><rect x="2" y="6" width="20" height="16" rx="2"/><circle cx="8" cy="12" r="2"/><path d="M8 16v4M16 10v10M12 10v10M16 10a4 4 0 0 0-8 0"/></svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* ── Skills ── */}
      <FadeInSection>
        <section id="skills" className="py-32 lg:py-40 px-6 lg:px-12">
          <div className="max-w-5xl mx-auto">
            <p className="font-[family-name:var(--font-playfair)] text-xs tracking-[0.25em] uppercase text-primary mb-4">
              03 / Disciplines
            </p>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-5xl font-bold text-base-content mb-3">
              Skills
            </h2>
            <GoldAccent className="mb-14" />

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { title: "UI/UX Design", items: ["Wireframing", "Prototyping", "Design Systems", "Figma"], learning: true },
                { title: "Sketching &amp; Illustration", items: ["Digital Art", "Procreate", "Composition", "Character Design"] },
                { title: "Traditional Ink Art", items: ["Dip Pen", "Ink Wash", "Line Work", "Handmade Paper"] },
                { title: "Brand Identity", items: ["Logo Design", "Typography", "Color Theory", "Brand Strategy"] },
                { title: "Photography", items: ["Portrait", "Composition", "Lighting", "Color Grading"] },
                { title: "Cinematography", items: ["Framing", "Sound Design", "Premiere Pro"] },
                { title: "Video Editing", items: ["Motion Graphics", "Color Grading", "Transitions", "Premiere Pro"] },
                { title: "Development", items: ["JavaScript", "React", "Next.js", "Tailwind CSS"] },
                { title: "Mind & Growth", items: ["Critical Thinking", "Research", "Attention to Detail", "Psychology", "Philosophy"] },
              ].map((col) => (
                <div key={col.title}>
                  <h3 className="font-[family-name:var(--font-playfair)] text-lg font-semibold text-base-content mb-3">
                    {col.title}
                    {col.learning && (
                      <span className="text-[10px] tracking-[0.15em] uppercase text-base-content/30 ml-2">
                        (Learning)
                      </span>
                    )}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {col.items.map((item) => (
                      <span key={item} className="px-3 py-1.5 rounded-full bg-base-200/70 border border-base-300/40 text-xs text-base-content/55">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* ── Projects ── */}
      <FadeInSection>
        <section id="work" className="py-32 lg:py-40 px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <p className="font-[family-name:var(--font-playfair)] text-xs tracking-[0.25em] uppercase text-primary mb-4">
              02 / Selected Projects
            </p>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-5xl font-bold text-base-content mb-3">
              Selected Projects
            </h2>
            <GoldAccent className="mb-14" />

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                { category: "Design Tool", name: "Empathy Map Generator", desc: "A tool that helps teams visualize user needs, pain points, and motivations through structured empathy mapping.", link: "#" },
                { category: "Ideation Tool", name: "SCAMPER Model Generator", desc: "A creative problem-solving tool based on the SCAMPER method to spark innovative ideas and product improvements.", link: "https://inventa-lab-ai.lovable.app" },
                { category: "Business Tool", name: "Orderflow", desc: "A simple order management app built for homechef owners to keep track of their orders, customers, and daily workflow.", link: "https://order-pal-lite.lovable.app" },
                { category: "Vehicle App", name: "AutoVault", desc: "An app for vehicle owners to track their car's health, repairs, and service history — with AI-powered maintenance recommendations and bill management.", link: "https://autovault-17.lovable.app" },
              ].map((project) => (
                <div key={project.name} className="bg-base-200/60 rounded-2xl border border-base-300/40 overflow-hidden flex flex-col hover:border-primary/20 transition-all duration-500 card-lift">
                  <div className="aspect-[16/10] bg-base-300/60 flex items-center justify-center">
                    <span className="text-[10px] tracking-[0.2em] uppercase text-base-content/12">Thumbnail</span>
                  </div>
                  <div className="p-6 flex flex-col gap-4 flex-1">
                    <span className="badge badge-ghost badge-sm text-xs">{project.category}</span>
                    <h3 className="font-[family-name:var(--font-playfair)] text-lg font-semibold text-base-content leading-tight">
                      {project.name}
                    </h3>
                    <p className="text-sm text-base-content/50 leading-relaxed flex-1">
                      {project.desc}
                    </p>
                    <a href={project.link} className="inline-flex items-center gap-1.5 text-xs font-medium text-primary/60 hover:text-primary transition-colors mt-auto">
                      View Project <span>&rarr;</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* ── Useful Links ── */}
      <FadeInSection>
        <section className="py-32 lg:py-40 px-6 lg:px-12 bg-base-200">
          <div className="max-w-3xl mx-auto text-center">
            <p className="font-[family-name:var(--font-playfair)] text-xs tracking-[0.25em] uppercase text-primary mb-3">
              Resources
            </p>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-5xl font-bold text-base-content mb-3">
              Useful Links
            </h2>
            <GoldAccent className="mb-12" />

            <div className="space-y-2">
              {[
                { label: "Empathy Map Generator", href: "#" },
                { label: "Brand Kit Generator", href: "#" },
                { label: "SCAMPER Generator", href: "#" },
                { label: "Vehicle Maintenance App", href: "#" },
                { label: "Birthday Adventure", href: "#" },
                { label: "GitHub", href: "#" },
                { label: "Behance", href: "#" },
                { label: "LinkedIn", href: "#" },
                { label: "Portfolio PDF", href: "#" },
                { label: "Instagram", href: "https://instagram.com/zahra_ms.14" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="flex items-center justify-between py-3 px-4 rounded-xl hover:bg-base-200/60 transition-colors group"
                >
                  <span className="text-sm text-base-content/60 group-hover:text-base-content transition-colors">
                    {link.label}
                  </span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="text-base-content/20 group-hover:text-primary group-hover:translate-x-0.5 transition-all">
                    <path d="M7 17L17 7M17 7H7M17 7V17"/>
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* ── Interests ── */}
      <FadeInSection>
        <section id="interests" className="py-32 lg:py-40 px-6 lg:px-12 bg-base-200">
          <div className="max-w-5xl mx-auto">
            <p className="font-[family-name:var(--font-playfair)] text-xs tracking-[0.25em] uppercase text-primary mb-4">
              04 / Journey
            </p>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-5xl font-bold text-base-content mb-3">
              Outside the frame
            </h2>
            <p className="text-base-content/45 text-base sm:text-lg leading-relaxed mb-14">
              Notebooks, browser tabs, late-night rabbit holes &mdash;
              the spaces where curiosity wanders before it becomes work.
            </p>

            {/* Tag cloud */}
            <div className="flex flex-wrap justify-center gap-3">
              {interestCloud.map((tag) => (
                <span
                  key={tag.label}
                  className={`${tag.size} ${tag.weight} text-base-content/35 hover:text-primary transition-colors duration-300 cursor-default px-2 py-1 leading-tight`}
                >
                  {tag.label}
                </span>
              ))}
            </div>

            {/* Currently Learning */}
            <div className="max-w-md mx-auto mt-16 bg-base-200/60 rounded-2xl border border-base-300/40 p-6 lg:p-8">
              <h3 className="font-[family-name:var(--font-playfair)] text-lg font-semibold text-base-content mb-3 flex items-center gap-2">
                Currently Learning
                <span className="text-[10px] tracking-[0.15em] uppercase px-2 py-0.5 rounded-full bg-primary/10 text-primary/60">
                  In Progress
                </span>
              </h3>
              <p className="text-sm text-base-content/55 leading-relaxed mb-5">
                I&rsquo;m currently diving into product design, UI/UX, web
                development, and real-world product building through Rocket
                Guy&rsquo;s bootcamp.
              </p>
              <div className="flex flex-wrap gap-2">
                {["UI/UX Design", "React", "Next.js", "TypeScript", "Flutter"].map((item) => (
                  <span key={item} className="px-3 py-1.5 rounded-full bg-primary/5 border border-primary/15 text-xs text-primary/70">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* ── Education ── */}
      <FadeInSection>
        <section className="py-32 lg:py-40 px-6 lg:px-12">
          <div className="max-w-3xl mx-auto">
            <p className="font-[family-name:var(--font-playfair)] text-xs tracking-[0.25em] uppercase text-primary mb-3">
              Background
            </p>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-5xl font-bold text-base-content mb-3">
              Education
            </h2>
            <GoldAccent className="mb-12" />

            <div className="bg-base-200/60 rounded-2xl border border-base-300/40 p-6 lg:p-8">
              <p className="text-sm text-base-content/55 leading-relaxed">
                Currently pursuing my academic journey while continuously
                expanding my skills through self-learning, creative projects,
                and professional bootcamps.
              </p>
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* ── Contact ── */}
      <FadeInSection>
        <section id="hello" className="py-32 lg:py-40 px-6 lg:px-12">
          <div className="max-w-xl mx-auto">
            <p className="font-[family-name:var(--font-playfair)] text-xs tracking-[0.25em] uppercase text-primary mb-3">
              05 / Contact
            </p>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-5xl font-bold text-base-content mb-3">
              Get in touch
            </h2>
            <GoldAccent className="mb-12" />

            <div className="bg-base-200/60 rounded-2xl border border-base-300/40 p-8">
              <a
                href="mailto:zahramujahid1347@gmail.com"
                className="block text-lg font-[family-name:var(--font-playfair)] italic text-base-content/70 hover:text-primary transition-colors mb-6"
              >
                zahramujahid1347@gmail.com
              </a>

              <a
                href="#"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-xs text-primary/80 hover:bg-primary/15 transition-colors mb-6"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                Download Resume
              </a>

              <div className="space-y-2">
                {[
                  { label: "Instagram — Art", href: "https://instagram.com/zahra_ms.14" },
                  { label: "Instagram — Photos", href: "https://instagram.com/zahra_edits.ms" },
                  { label: "GitHub", href: "#" },
                  { label: "LinkedIn", href: "#" },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-base-300/30 transition-colors group"
                  >
                    <span className="text-sm text-base-content/55 group-hover:text-base-content transition-colors">
                      {link.label}
                    </span>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="text-base-content/20 group-hover:text-primary group-hover:translate-x-0.5 transition-all">
                      <path d="M7 17L17 7M17 7H7M17 7V17"/>
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* ── Footer ── */}
      <footer className="border-t border-base-300/50">
        <div className="max-w-6xl mx-auto py-14 px-6 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
          <a href="#hero" className="group flex flex-col items-center sm:items-start">
            <span className="font-[family-name:var(--font-playfair)] text-lg text-base-content/50 group-hover:text-primary transition-colors">
              Zahra M. Saleem
            </span>
          </a>

          <nav className="flex gap-6 text-sm text-base-content/35">
            <a href="#about" className="hover:text-primary transition-colors">
              About
            </a>
            <a href="#skills" className="hover:text-primary transition-colors">
              Skills
            </a>
            <a href="#work" className="hover:text-primary transition-colors">
              Projects
            </a>
            <a href="#interests" className="hover:text-primary transition-colors">
              Interests
            </a>
            <a href="#hello" className="hover:text-primary transition-colors">
              Contact
            </a>
          </nav>

          <p className="text-xs text-base-content/20">
            &copy; {new Date().getFullYear()} Built with care in Pakistan.
          </p>

          <a
            href="#hero"
            className="text-xs text-base-content/20 hover:text-primary transition-colors"
          >
            &uarr; Back to top
          </a>
        </div>
      </footer>
    </>
  );
}
