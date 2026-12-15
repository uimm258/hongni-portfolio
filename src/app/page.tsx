import Image from "next/image";

// ── Edit these to update the site ────────────────────────────────────────────
// Empty values are hidden automatically.
const CONTACT = {
  email: "", // e.g. "you@example.com"
  linkedin: "https://linkedin.com/in/hongni-liu",
  github: "https://github.com/uimm258",
  upwork: "", // your Upwork profile URL, once it's live
};

const PROJECTS = [
  {
    name: "AI Stock Insight",
    blurb:
      "Stock research dashboard with price and EPS charts, fundamentals, and an AI analyst brief streamed live from the Claude API.",
    tags: ["Next.js", "TypeScript", "Claude API", "Streaming", "Recharts"],
    demo: "https://ai-stock-insight-eta.vercel.app",
    code: "https://github.com/uimm258/ai-stock-insight",
    image: "/projects/ai-stock-insight.png",
  },
  {
    name: "YMYC AI: Investment Research Platform",
    blurb:
      "Team-built fintech web app. I built the K-line (candlestick) chart module with main and sub-indicator charts and connected it to real-time backend market data.",
    tags: ["React", "Next.js", "Charts", "Real-time data", "Team project"],
    demo: "",
    code: "",
    image: "",
  },
];

const SERVICES = [
  {
    title: "MVPs & web apps",
    body: "From idea to a deployed, production-ready Next.js app in days, not months. Clean TypeScript you can hand to any future developer.",
  },
  {
    title: "AI features",
    body: "Chatbots, summaries, document Q&A, and content generation built on LLM APIs, with streaming, retries, and graceful fallbacks.",
  },
  {
    title: "Dashboards & data viz",
    body: "Admin panels, analytics, and financial charts that are fast, readable, and work on every screen size.",
  },
  {
    title: "Performance & refactors",
    body: "Slow page or bloated bundle? I've cut bundle size by ~50% and rebuilt legacy frontends at scale.",
  },
];

const EXPERIENCE = [
  {
    company: "TikTok Shop (ByteDance)",
    role: "Software Engineer, Full Stack",
    period: "2024 – Present",
    points: [
      "Full-stack ownership of shopping review features serving US and EU markets: Go microservices, multi-region data pipelines, React/Lynx UIs.",
      "Shipped LLM-powered product summaries across thousands of products, with every launch validated by A/B tests.",
      "Built the team's reusable component SDK from scratch (CI, tests, dark mode, i18n, npm publishing).",
      "Led a frontend migration and refactor that cut bundle size by 48%.",
    ],
  },
  {
    company: "Wells Fargo",
    role: "Lead Software Developer",
    period: "2023 – 2024",
    points: [
      "Set up a greenfield TypeScript/Node.js application from scratch.",
      "Introduced Redux-Saga for complex async flows; automated cross-browser testing.",
    ],
  },
  {
    company: "U.S. Bank",
    role: "React Developer",
    period: "2021 – 2022",
    points: ["Built the responsive Zelle Activity web experience and reusable form, date-picker, and modal components."],
  },
];

const SKILLS = ["TypeScript", "React", "Next.js", "Node.js", "Go", "Tailwind CSS", "Redis", "Elasticsearch", "LLM / Claude API", "Jest", "CI/CD", "Figma"];
// ─────────────────────────────────────────────────────────────────────────────

export default function Home() {
  const links = [
    CONTACT.email && { label: "Email", href: `mailto:${CONTACT.email}` },
    CONTACT.linkedin && { label: "LinkedIn", href: CONTACT.linkedin },
    CONTACT.github && { label: "GitHub", href: CONTACT.github },
    CONTACT.upwork && { label: "Upwork", href: CONTACT.upwork },
  ].filter(Boolean) as { label: string; href: string }[];
  const primary = links[0];

  return (
    <main className="mx-auto w-full max-w-4xl px-5 sm:px-8">
      <nav className="flex items-center justify-between py-6 text-sm">
        <span className="font-semibold">Hongni Liu</span>
        <div className="flex gap-5 text-neutral-400">
          <a href="#work" className="hover:text-white">Work</a>
          <a href="#services" className="hover:text-white">Services</a>
          <a href="#experience" className="hover:text-white">Experience</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </div>
      </nav>

      <section className="py-16 sm:py-24">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-900 bg-emerald-950/40 px-3 py-1 text-xs text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Available for freelance projects
        </p>
        <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          Full-stack engineer who ships AI-powered web apps, fast.
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-neutral-400">
          5+ years building products used by millions at TikTok Shop, Wells Fargo, and U.S. Bank. I help founders and small
          teams turn ideas into polished, production-ready software.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#work" className="rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-black hover:bg-neutral-200">See my work</a>
          {primary && (
            <a href={primary.href} className="rounded-lg border border-neutral-700 px-5 py-2.5 text-sm font-medium hover:border-neutral-500">
              Get in touch
            </a>
          )}
        </div>
      </section>

      <Section id="work" title="Selected work">
        <div className="grid gap-5">
          {PROJECTS.map((p) => (
            <article key={p.name} className="overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/50">
              {p.image && (
                <div className="border-b border-neutral-800 bg-black">
                  <Image src={p.image} alt={`${p.name} screenshot`} width={1360} height={1100} className="h-auto w-full" />
                </div>
              )}
              <div className="p-6">
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className="mt-2 text-neutral-400">{p.blurb}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="rounded-full bg-neutral-800 px-2.5 py-1 text-xs text-neutral-300">{t}</span>
                  ))}
                </div>
                {(p.demo || p.code) && (
                  <div className="mt-5 flex gap-4 text-sm">
                    {p.demo && <a href={p.demo} className="font-medium hover:underline">Live demo →</a>}
                    {p.code && <a href={p.code} className="text-neutral-400 hover:text-white hover:underline">Source code</a>}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="services" title="What I can build for you">
        <div className="grid gap-4 sm:grid-cols-2">
          {SERVICES.map((s) => (
            <div key={s.title} className="rounded-2xl border border-neutral-800 p-5">
              <h3 className="font-medium">{s.title}</h3>
              <p className="mt-2 text-sm text-neutral-400">{s.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="experience" title="Experience">
        <ol className="space-y-8">
          {EXPERIENCE.map((e) => (
            <li key={e.company} className="grid gap-2 sm:grid-cols-[180px_1fr]">
              <p className="text-sm text-neutral-500">{e.period}</p>
              <div>
                <h3 className="font-medium">
                  {e.role} · <span className="text-neutral-300">{e.company}</span>
                </h3>
                <ul className="mt-2 space-y-1.5 text-sm text-neutral-400">
                  {e.points.map((pt) => (
                    <li key={pt} className="flex gap-2"><span className="text-neutral-600">–</span>{pt}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap gap-2">
          {SKILLS.map((s) => (
            <span key={s} className="rounded-md border border-neutral-800 px-2.5 py-1 text-xs text-neutral-300">{s}</span>
          ))}
        </div>
        <p className="mt-6 text-sm text-neutral-500">B.S. Technology and Information Management, UC Santa Cruz</p>
      </Section>

      <Section id="contact" title="Let's work together">
        <p className="max-w-xl text-neutral-400">
          Have a project in mind? Tell me what you&apos;re building and I&apos;ll reply with how I&apos;d approach it, usually within a day.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          {links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
              className="rounded-lg border border-neutral-700 px-4 py-2 text-sm hover:border-neutral-400">
              {l.label}
            </a>
          ))}
        </div>
      </Section>

      <footer className="border-t border-neutral-900 py-8 text-xs text-neutral-600">© 2026 Hongni Liu</footer>
    </main>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-8 border-t border-neutral-900 py-16">
      <h2 className="mb-8 text-sm font-medium uppercase tracking-widest text-neutral-500">{title}</h2>
      {children}
    </section>
  );
}
