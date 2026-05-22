import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";

export const Route = createFileRoute("/")({
  component: Portfolio,
});

const ROLES = [
  "Full Stack Developer",
  "Backend Engineer",
  "Cloud Tinkerer",
  "Mobile App Builder",
  "Fresh Graduate, 2026",
];

const PROJECT_FILTERS = ["All", "Client", "Thesis", "Live"] as const;
type ProjectFilter = (typeof PROJECT_FILTERS)[number];

const NAV = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "stack", label: "Stack" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

// Tech logos via simple-icons CDN (returns SVG, brand colors)
const LOGOS = [
  { name: "Node.js", slug: "nodedotjs" },
  { name: "React", slug: "react" },
  { name: "Vue.js", slug: "vuedotjs" },
  { name: "Angular", slug: "angular" },
  { name: "React Native", slug: "react" },
  { name: "Flutter", slug: "flutter" },
  { name: "JavaScript", slug: "javascript" },
  { name: "TypeScript", slug: "typescript" },
  { name: "Python", slug: "python" },
  { name: "PHP", slug: "php" },
  { name: "Express", slug: "express" },
  { name: "MongoDB", slug: "mongodb" },
  { name: "MySQL", slug: "mysql" },
  { name: "Supabase", slug: "supabase" },
  { name: "AWS", slug: "amazonwebservices" },
  { name: "Azure", slug: "microsoftazure" },
  { name: "Docker", slug: "docker" },
  { name: "Git", slug: "git" },
  { name: "GitHub", slug: "github" },
  { name: "HTML5", slug: "html5" },
  { name: "CSS3", slug: "css3" },
  { name: "Vite", slug: "vite" },
];

const SKILLS: Record<string, string[]> = {
  Backend: ["Node.js", "Express.js", "RESTful APIs", "PHP"],
  Frontend: ["ReactJS", "Vue.js", "Angular", "HTML", "CSS"],
  Mobile: ["React Native", "Flutter"],
  Languages: ["JavaScript", "TypeScript", "Python", "C#"],
  Databases: ["SQL", "MongoDB", "Supabase"],
  "Cloud & Tools": ["AWS (EC2, S3, RDS)", "Azure", "Docker", "Git", "Agile/SCRUM"],
};

const PROJECTS = [
  {
    name: "Cravin Overload Siomai",
    stack: "React · Vite",
    description:
      "A website for a local business where customers can view siomai products and special promotions.",
    tag: "Client",
  },
  {
    name: "Arrange — AR Furniture Marketplace",
    stack: "React Native · Android · AR",
    description:
      "Thesis project. A furniture marketplace where sellers generate 3D models from product images and buyers preview items in their real space using augmented reality before purchasing.",
    tag: "Thesis",
  },
  {
    name: "Usher Technologies Website",
    stack: "React · Vite",
    description:
      "Developed responsive company web pages for Usher Technologies to improve online presence and showcase services.",
    tag: "Live",
    link: "https://usher.ph",
  },
];

const EDUCATION = [
  { name: "Google IT Support", issuer: "Coursera" },
  { name: "Python Data Structures", issuer: "University of Michigan" },
  { name: "Database Management Essentials", issuer: "University of Colorado System" },
  { name: "Software Architecture", issuer: "University of Alberta" },
];

function Portfolio() {
  const [active, setActive] = useState("about");
  const [time, setTime] = useState("");
  const [roleText, setRoleText] = useState("");
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>("All");
  const [scrollPct, setScrollPct] = useState(0);
  const spotlightRef = useRef<HTMLDivElement>(null);

  // Typewriter for rotating roles
  useEffect(() => {
    let roleIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;
    const loop = () => {
      const current = ROLES[roleIdx];
      if (!deleting) {
        charIdx++;
        setRoleText(current.slice(0, charIdx));
        if (charIdx === current.length) {
          deleting = true;
          timer = setTimeout(loop, 1600);
          return;
        }
      } else {
        charIdx--;
        setRoleText(current.slice(0, charIdx));
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % ROLES.length;
        }
      }
      timer = setTimeout(loop, deleting ? 35 : 75);
    };
    loop();
    return () => clearTimeout(timer);
  }, []);

  // Mouse-follow spotlight
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!spotlightRef.current) return;
      spotlightRef.current.style.background = `radial-gradient(600px circle at ${e.clientX}px ${e.clientY}px, oklch(0.86 0.22 140 / 0.08), transparent 40%)`;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  // Scroll progress
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
      setScrollPct(Number.isFinite(pct) ? pct : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString("en-PH", {
          timeZone: "Asia/Manila",
          hour: "2-digit",
          minute: "2-digit",
        }),
      );
    tick();
    const i = setInterval(tick, 30_000);
    return () => clearInterval(i);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const filteredProjects = useMemo(
    () => (projectFilter === "All" ? PROJECTS : PROJECTS.filter((p) => p.tag === projectFilter)),
    [projectFilter],
  );

  return (
    <main className="relative min-h-screen text-foreground">
      {/* Mouse spotlight */}
      <div
        ref={spotlightRef}
        className="pointer-events-none fixed inset-0 z-30 transition-opacity"
        aria-hidden
      />

      {/* Scroll progress bar */}
      <div className="fixed left-0 top-0 z-[60] h-0.5 w-full bg-transparent">
        <div
          className="h-full bg-primary shadow-glow transition-[width] duration-100"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      {/* Top nav */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-mono text-sm font-semibold">
            <span className="text-primary">~/</span>gilbert.dev
          </a>
          <nav className="hidden gap-1 md:flex">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className={`rounded-md px-3 py-1.5 font-mono text-xs transition-colors ${
                  active === n.id
                    ? "bg-secondary text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {String(NAV.indexOf(n) + 1).padStart(2, "0")}. {n.label}
              </a>
            ))}
          </nav>
          <div className="hidden font-mono text-xs text-muted-foreground md:block">
            <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-primary align-middle" />
            MNL · {time}
          </div>
        </div>
      </header>

      <div id="top" />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1.4fr_1fr] md:py-32">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1 font-mono text-xs text-muted-foreground">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
              Available for full-time roles
            </div>
            <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
              Gilbert
              <br />
              Ranchez <span className="text-primary text-glow">Jr.</span>
            </h1>
            <p className="mt-5 font-mono text-base text-foreground md:text-lg">
              <span className="text-primary">&gt;</span> {roleText}
              <span className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[3px] animate-pulse bg-primary align-middle" />
            </p>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Fresh-grad <span className="text-foreground">Full Stack Developer</span> from
              Muntinlupa. I build backend services, REST APIs, and responsive web & mobile apps
              with Node.js, React, Vue, and React Native.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="rounded-md bg-primary px-5 py-3 font-mono text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 shadow-glow"
              >
                ./view-projects
              </a>
              <a
                href="#contact"
                className="rounded-md border border-border bg-surface/60 px-5 py-3 font-mono text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                cat contact.md
              </a>
            </div>
          </div>

          <div className="relative">
            {/* Photo placeholder — polaroid style */}
            <div className="relative mx-auto w-fit rotate-2 rounded-md border border-border bg-surface p-3 shadow-pop transition-transform hover:rotate-0">
              <div className="flex h-72 w-64 items-center justify-center overflow-hidden rounded-sm bg-gradient-to-br from-accent/40 to-primary/20 md:h-80 md:w-72">
                {/* Replace src below with your photo */}
                <img
                  src="/me.jpg"
                  alt="Gilbert Ranchez Jr."
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = "none";
                  }}
                />
                <div className="absolute flex flex-col items-center gap-2 text-center font-mono text-xs text-muted-foreground">
                  <span className="text-4xl">📸</span>
                  <span>drop your photo at</span>
                  <code className="rounded bg-background/80 px-2 py-0.5 text-foreground">public/me.jpg</code>
                </div>
              </div>
              <p className="mt-3 text-center font-display text-sm text-foreground">
                Gilbert — fresh grad, 2026 ✨
              </p>
            </div>
            <div className="absolute -right-4 -top-4 rotate-12 rounded-full border border-border bg-accent px-3 py-1 font-mono text-xs font-bold text-accent-foreground shadow-pop-sm">
              hire me!
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <Section id="about" index="01" title="About">
        <div className="grid gap-8 md:grid-cols-3">
          <p className="text-lg leading-relaxed text-muted-foreground md:col-span-2">
            BSIT student specializing in Application Development with hands-on experience in
            backend and full-stack development using{" "}
            <span className="text-foreground">Node.js, React, Vue.js, and React Native</span>.
            Skilled in RESTful APIs, SQL/NoSQL databases, Git collaboration, debugging, and
            clean code practices in Agile environments.
          </p>
          <ul className="space-y-3 font-mono text-sm">
            <Info label="Based in" value="Alabang Tunasan, Muntinlupa" />
            <Info label="Studying" value="2022 — 2026" />
            <Info label="Focus" value="Backend · Full Stack" />
            <Info label="Open to" value="Remote / On-site" />
          </ul>
        </div>
      </Section>

      {/* Skills */}
      <Section id="skills" index="02" title="Skills">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Object.entries(SKILLS).map(([cat, items]) => (
            <div
              key={cat}
              className="group rounded-lg border border-border bg-surface/40 p-5 transition-colors hover:border-primary/60"
            >
              <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-primary">
                {cat}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {items.map((s) => (
                  <li
                    key={s}
                    className="rounded-md border border-border bg-background/60 px-2.5 py-1 text-sm text-foreground"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Tech Stack — Logos marquee */}
      <Section id="stack" index="03" title="Tech I use">
        <p className="mb-8 max-w-2xl text-muted-foreground">
          A living wall of the languages, frameworks, and tools I actually reach for. Hover any
          logo to see what it is — they slide on their own, but you can hover to pause.
        </p>
        <div className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-6 shadow-pop">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-surface to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-surface to-transparent" />
          <div className="flex w-max animate-marquee gap-6 group-hover:[animation-play-state:paused]">
            {[...LOGOS, ...LOGOS].map((logo, i) => (
              <div
                key={`${logo.slug}-${i}`}
                title={logo.name}
                className="group/logo flex h-24 w-24 shrink-0 flex-col items-center justify-center gap-2 rounded-xl border border-border bg-background p-3 transition-transform hover:-translate-y-1 hover:shadow-pop-sm"
              >
                <img
                  src={`https://cdn.simpleicons.org/${logo.slug}`}
                  alt={logo.name}
                  className="h-10 w-10 transition-transform group-hover/logo:scale-110"
                  loading="lazy"
                />
                <span className="font-mono text-[10px] text-muted-foreground">{logo.name}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Experience */}
      <Section id="experience" index="04" title="Experience">
        <div className="relative border-l border-border pl-6 md:pl-10">
          <div className="absolute -left-1.5 top-2 h-3 w-3 rounded-full bg-primary shadow-glow" />
          <div className="rounded-lg border border-border bg-surface/40 p-6 md:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h3 className="font-display text-2xl font-semibold">
                  Full Stack Developer Intern
                </h3>
                <p className="mt-1 text-primary">Usher Technologies Inc.</p>
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                Feb 2025 — Aug 2025
              </span>
            </div>
            <ul className="mt-5 space-y-3 text-muted-foreground">
              {[
                "Developed and maintained full-stack web and mobile applications using MERN Stack, Vue.js, PHP, React Native, and Flutter — focus on backend services and API integration.",
                "Designed, developed, and tested RESTful APIs to support frontend functionality and real-time data processing.",
                "Worked with SQL and NoSQL databases, handling integration, query optimization, and data management for scalable applications.",
                "Applied backend fundamentals in JavaScript with structured application logic, system integrations, and modular development for ERP and business automation platforms.",
              ].map((b, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Projects */}
      <Section id="projects" index="05" title="Projects">
        {/* Project filter sub-nav */}
        <div className="mb-8 flex flex-wrap items-center gap-2 rounded-lg border border-border bg-surface/40 p-2">
          <span className="px-2 font-mono text-xs text-muted-foreground">
            <span className="text-primary">$</span> filter --tag
          </span>
          {PROJECT_FILTERS.map((f) => {
            const count =
              f === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.tag === f).length;
            const isActive = projectFilter === f;
            return (
              <button
                key={f}
                onClick={() => setProjectFilter(f)}
                className={`group relative rounded-md px-3 py-1.5 font-mono text-xs transition-all ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-glow"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                {f}
                <span
                  className={`ml-1.5 rounded px-1 text-[10px] ${
                    isActive ? "bg-primary-foreground/20" : "bg-background/60"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
          <span className="ml-auto hidden font-mono text-xs text-muted-foreground sm:inline">
            {filteredProjects.length} result{filteredProjects.length === 1 ? "" : "s"}
          </span>
        </div>

        <div key={projectFilter} className="grid animate-fade-in gap-5 md:grid-cols-2">
          {filteredProjects.map((p, i) => (
            <article
              key={p.name}
              style={{ animationDelay: `${i * 80}ms` }}
              className="group relative overflow-hidden rounded-lg border border-border bg-surface/40 p-6 opacity-0 [animation-fill-mode:forwards] animate-fade-in transition-all hover:-translate-y-1 hover:border-primary/60 hover:shadow-glow"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="rounded-full border border-primary/40 bg-primary/10 px-2.5 py-0.5 font-mono text-xs text-primary">
                  {p.tag}
                </span>
                <span className="font-mono text-xs text-muted-foreground">{p.stack}</span>
              </div>
              <h3 className="font-display text-xl font-semibold">{p.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {p.description}
              </p>
              {p.link && (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs text-primary hover:underline"
                >
                  visit ↗ {p.link.replace("https://", "")}
                </a>
              )}
            </article>
          ))}
          {filteredProjects.length === 0 && (
            <p className="col-span-full rounded-lg border border-dashed border-border p-8 text-center font-mono text-sm text-muted-foreground">
              // no projects matched this filter yet
            </p>
          )}
        </div>
      </Section>

      {/* Education */}
      <Section id="education" index="06" title="Education">
        <div className="rounded-lg border border-border bg-surface/40 p-6 md:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-primary/10 font-mono text-lg text-primary">
              🎓
            </div>
            <div>
              <h3 className="font-display text-2xl font-semibold text-foreground">
                Mapúa University
              </h3>
              <p className="mt-1 text-base text-foreground/80">
                Bachelor of Science in Information Technology
              </p>
              <p className="text-sm text-muted-foreground">
                Specializing in Application Development
              </p>
              <p className="mt-3 font-mono text-xs text-muted-foreground">
                1191 Pablo Ocampo Sr. Extension, Brgy. Sta. Cruz, Makati City
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" index="07" title="Get in touch">
        <div className="rounded-2xl border border-border bg-surface/60 p-8 md:p-12">
          <h2 className="font-display text-4xl font-semibold md:text-5xl">
            Let's build <span className="text-primary text-glow">something</span>.
          </h2>
          <p className="mt-4 max-w-xl text-muted-foreground">
            I'm currently open to junior / new-grad full-stack and backend roles. The fastest way
            to reach me is by email.
          </p>
          <div className="mt-8 grid gap-3 font-mono text-sm md:grid-cols-2">
            <ContactRow
              label="email"
              value="gilbertranchez1211@gmail.com"
              href="mailto:gilbertranchez1211@gmail.com"
            />
            <ContactRow
              label="mobile"
              value="+63 993 978 6183"
              href="tel:+639939786183"
            />
            <ContactRow
              label="alt"
              value="+63 921 297 6142"
              href="tel:+639212976142"
            />
            <ContactRow label="location" value="Muntinlupa City, PH" />
          </div>
        </div>
      </Section>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-6 py-8 font-mono text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} Gilbert Ranchez Jr.</span>
          <span>Built with React · Vite · TanStack Start</span>
        </div>
      </footer>
    </main>
  );
}

function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="border-b border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="mb-12 flex items-end gap-4">
          <span className="font-mono text-sm text-primary">{index}.</span>
          <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
            {title}
          </h2>
          <div className="mb-2 h-px flex-1 bg-border" />
        </div>
        {children}
      </div>
    </section>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <li className="flex justify-between gap-4 border-b border-border pb-2">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-right text-foreground">{value}</span>
    </li>
  );
}

function ContactRow({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="group flex items-center justify-between gap-4 rounded-lg border border-border bg-background/60 px-4 py-3 transition-colors hover:border-primary/60">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-foreground group-hover:text-primary">{value} →</span>
    </div>
  );
  return href ? <a href={href}>{content}</a> : content;
}
