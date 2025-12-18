"use client";

import React, { useMemo, useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

type Lang = "tr" | "en";

type Project = {
  key: string;
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  links: { label: string; href: string }[];
  highlights: string[];
};

type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
};

type Content = {
  nav: {
    about: string;
    experience: string;
    projects: string;
    skills: string;
    contact: string;
  };
  hero: {
    titleTop: string;
    titleName: string;
    titleBottom: string;
    tagline: string;
    ctas: { primary: string; secondary: string; tertiary: string };
    chips: string[];
    badge: string;
  };
  about: {
    title: string;
    body: string[];
    cards: { title: string; desc: string }[];
  };
  experience: { title: string; items: Experience[] };
  projects: { title: string; subtitle: string; items: Project[] };
  skills: { title: string; groups: { title: string; items: string[] }[] };
  contact: {
    title: string;
    subtitle: string;
    emailLabel: string;
    email: string;
    note: string;
  };
  footer: string;
};

const LINKS = {
  github: "https://github.com/ilkertstn",
  linkedin: "https://www.linkedin.com/in/ilker-ta%C5%9Ftan-90402217a/",
  issueflowLive: "https://issueflow-weld.vercel.app/app",
  issueflowRepo: "https://github.com/ilkertstn/issueflow",
  pulseboardRepo: "https://github.com/ilkertstn/pulseboard",
};

const CONTENT: Record<Lang, Content> = {
  en: {
    nav: {
      about: "About",
      experience: "Experience",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
    },
    hero: {
      titleTop: "Hi, I'm",
      titleName: "İlker Taştan",
      titleBottom: "Frontend Developer",
      tagline:
        "I build scalable, data-heavy web products with Next.js and TypeScript, focusing on UX, performance, and maintainable architecture.",
      ctas: {
        primary: "View Projects",
        secondary: "Open IssueFlow",
        tertiary: "Download CV",
      },
      chips: [
        "Next.js",
        "TypeScript",
        "Tailwind",
        "RTK Query",
        "Formik",
        "Cypress E2E",
      ],
      badge: "Online",
    },
    about: {
      title: "About",
      body: [
        "I'm a frontend developer focused on building modern, scalable web applications.",
        "I enjoy turning complex workflows into fast, accessible, and clean user experiences.",
        "I work comfortably across UI systems, data tables, forms, state management, and end-to-end testing.",
      ],
      cards: [
        {
          title: "Data-heavy UI",
          desc: "Filtering, sorting, pagination, and complex workflows optimized for thousands of records.",
        },
        {
          title: "Performance",
          desc: "Memoization, lazy loading, and refactors to improve web vitals and UX.",
        },
        {
          title: "Quality",
          desc: "E2E testing with Cypress and clean, reusable component architecture.",
        },
      ],
    },
    experience: {
      title: "Experience",
      items: [
        {
          company: "40Ayak.com",
          role: "Frontend Developer",
          period: "Sep 2022 – Dec 2025",
          location: "Istanbul, Türkiye",
          bullets: [
            "Built the core logistics platform from scratch using React and Next.js (App Router), delivering 10+ production-ready modules/screens used daily by operations teams.",
            "Developed a scalable admin panel covering 5+ critical operational workflows, reducing manual operational effort by an estimated 30–40%.",
            "Designed and optimized data-intensive tables handling thousands of records with filtering, sorting, and pagination, improving usability and response times.",
            "Integrated 20+ backend API endpoints using Redux Toolkit & RTK Query, ensuring predictable state management and scalable data flows.",
            "Improved performance on high-traffic screens by reducing unnecessary re-renders through memoization, lazy loading, and component refactoring.",
            "Built 10+ dynamic forms with complex validation logic using Formik, decreasing form-related production issues.",
            "Wrote end-to-end tests with Cypress, covering critical user flows (authentication, filtering, data submission), increasing reliability and confidence during releases.",
            "Collaborated closely with backend, product, and design teams in Agile/Scrum environments, owning features from requirement to production.",
          ],
        },
        {
          company: "Petupp",
          role: "Junior Frontend Developer",
          period: "April 2022 – April 2023",
          location: "Istanbul, Türkiye",
          bullets: [
            "Developed responsive and mobile-first web interfaces using modern HTML, CSS, and JavaScript.",
            "Integrated backend REST APIs and contributed to component-based UI architecture using Tailwind CSS and SASS.",
            "Ensured cross-browser compatibility and improved UI consistency across devices.",
          ],
        },
      ],
    },
    projects: {
      title: "Side Projects",
      subtitle:
        "A few projects that represent how I build UX, state, and realtime systems.",
      items: [
        {
          key: "issueflow",
          title: "IssueFlow",
          subtitle: "Task Management & Collaboration App",
          description:
            "A modern task management app with realtime collaboration patterns, Kanban drag-and-drop, presence tracking, and feature flags.",
          stack: [
            "Next.js",
            "TypeScript",
            "Firebase",
            "Firestore",
            "Realtime DB",
            "Remote Config",
            "Tailwind",
            "DnD Kit",
          ],
          links: [
            { label: "Live (Vercel)", href: LINKS.issueflowLive },
            { label: "GitHub", href: LINKS.issueflowRepo },
          ],
          highlights: [
            "Realtime Kanban board with drag-and-drop",
            "Firestore CRUD + realtime sync",
            "Presence counter",
            "Feature flags + maintenance mode",
          ],
        },
        {
          key: "pulseboard",
          title: "PulseBoard",
          subtitle: "Dashboard UI (GitHub only)",
          description:
            "A UI-focused project showcasing dashboards, data presentation, and clean component architecture.",
          stack: ["Next.js", "TypeScript", "Tailwind"],
          links: [{ label: "GitHub", href: LINKS.pulseboardRepo }],
          highlights: [
            "Dashboard layout patterns",
            "Reusable components",
            "Data presentation UX",
          ],
        },
      ],
    },
    skills: {
      title: "Skills",
      groups: [
        {
          title: "Frontend",
          items: [
            "React",
            "Next.js",
            "TypeScript",
            "JavaScript",
            "HTML",
            "CSS",
            "Tailwind",
          ],
        },
        {
          title: "State & Data",
          items: ["Redux Toolkit", "RTK Query", "REST APIs"],
        },
        { title: "Forms", items: ["Formik", "Yup"] },
        { title: "Testing", items: ["Cypress (E2E)"] },
        { title: "Tooling", items: ["Git", "Vercel", "CI/CD basics"] },
      ],
    },
    contact: {
      title: "Contact",
      subtitle:
        "If you're hiring or want to collaborate, feel free to reach out.",
      emailLabel: "Email",
      email: "ilkertstn@gmail.com",
      note: "",
    },
    footer: "Built with Next.js, Tailwind CSS, and Framer Motion.",
  },
  tr: {
    nav: {
      about: "Hakkımda",
      experience: "Deneyim",
      projects: "Projeler",
      skills: "Yetenekler",
      contact: "İletişim",
    },
    hero: {
      titleTop: "Merhaba, ben",
      titleName: "İlker Taştan",
      titleBottom: "Frontend Developer",
      tagline:
        "Next.js ve TypeScript ile ölçeklenebilir, veri yoğun web ürünleri geliştiriyorum. UX, performans ve sürdürülebilir mimari benim için öncelik.",
      ctas: {
        primary: "Projeleri Gör",
        secondary: "IssueFlow'u Aç",
        tertiary: "CV İndir",
      },
      chips: [
        "Next.js",
        "TypeScript",
        "Tailwind",
        "RTK Query",
        "Formik",
        "Cypress E2E",
      ],
      badge: "Online",
    },
    about: {
      title: "Hakkımda",
      body: [
        "Modern ve ölçeklenebilir web uygulamaları geliştirmeye odaklanan bir frontend developer’ım.",
        "Karmaşık iş akışlarını hızlı, erişilebilir ve temiz UX’e dönüştürmeyi seviyorum.",
        "UI sistemleri, veri tabloları, formlar, state yönetimi ve E2E test süreçlerinde rahat çalışırım.",
      ],
      cards: [
        {
          title: "Veri yoğun arayüzler",
          desc: "Binlerce kayıtla çalışan filtreleme/sıralama/sayfalama ve kompleks iş akışları.",
        },
        {
          title: "Performans",
          desc: "Memoization, lazy loading ve refactor’larla web vitals / UX iyileştirmeleri.",
        },
        {
          title: "Kalite",
          desc: "Cypress E2E testleri ve yeniden kullanılabilir komponent mimarisi.",
        },
      ],
    },
    experience: {
      title: "Deneyim",
      items: [
        {
          company: "40Ayak.com",
          role: "Frontend Developer",
          period: "Eylül 2022 – Aralık 2025",
          location: "İstanbul, Türkiye",
          bullets: [
            "React ve Next.js (App Router) kullanarak lojistik platformunun çekirdeğini sıfırdan inşa etti, operasyon ekiplerinin günlük kullandığı 10+ production modülü teslim etti.",
            "5+ kritik operasyonel iş akışını kapsayan ölçeklenebilir bir admin paneli geliştirdi, manuel operasyonel eforu tahmini %30-40 oranında azalttı.",
            "Binlerce kayıtla çalışan, filtreleme, sıralama ve sayfalama içeren veri yoğunluklu tabloları tasarladı ve optimize ederek kullanılabilirliği ve yanıt sürelerini iyileştirdi.",
            "Redux Toolkit ve RTK Query kullanarak 20+ backend API uç noktasını entegre etti, öngörülebilir state yönetimi ve ölçeklenebilir veri akışları sağladı.",
            "Memoization, lazy loading ve bileşen refactor işlemleriyle gereksiz re-render'ları azaltarak yüksek trafikli ekranlarda performansı artırdı.",
            "Formik kullanarak karmaşık doğrulama mantığına sahip 10+ dinamik form oluşturdu, form kaynaklı production hatalarını azalttı.",
            "Kritik kullanıcı akışlarını (kimlik doğrulama, filtreleme, veri gönderme) kapsayan Cypress uçtan uca testleri yazarak sürümler sırasında güvenilirliği ve güveni artırdı.",
            "Agile/Scrum ortamlarında backend, ürün ve tasarım ekipleriyle yakın işbirliği yaparak özellikleri gereksinimden üretime kadar sahiplendi.",
          ],
        },
        {
          company: "Petupp",
          role: "Junior Frontend Developer",
          period: "Nisan 2022 – Nisan 2023",
          location: "İstanbul, Türkiye",
          bullets: [
            "Modern HTML, CSS ve JavaScript kullanarak responsive ve mobile-first web arayüzleri geliştirdi.",
            "Backend REST API'lerini entegre etti ve Tailwind CSS ile SASS kullanarak bileşen tabanlı UI mimarisine katkıda bulundu.",
            "Tarayıcılar arası uyumluluğu sağladı ve cihazlar genelinde UI tutarlılığını iyileştirdi.",
          ],
        },
      ],
    },
    projects: {
      title: "Projeler",
      subtitle: "UX, state ve realtime yaklaşımımı temsil eden birkaç örnek.",
      items: [
        {
          key: "issueflow",
          title: "IssueFlow",
          subtitle: "Task Management & Collaboration App",
          description:
            "Realtime senaryolar, Kanban drag-and-drop, online kullanıcı sayacı ve feature flag’lerle modern görev yönetim uygulaması.",
          stack: [
            "Next.js",
            "TypeScript",
            "Firebase",
            "Firestore",
            "Realtime DB",
            "Remote Config",
            "Tailwind",
            "DnD Kit",
          ],
          links: [
            { label: "Canlı (Vercel)", href: LINKS.issueflowLive },
            { label: "GitHub", href: LINKS.issueflowRepo },
          ],
          highlights: [
            "Drag-and-drop Kanban board",
            "Firestore CRUD + realtime sync",
            "Online kullanıcı sayacı",
            "Feature flag + maintenance mode",
          ],
        },
        {
          key: "pulseboard",
          title: "PulseBoard",
          subtitle: "Dashboard UI (Sadece GitHub)",
          description:
            "Dashboard, veri sunumu ve temiz komponent mimarisi odaklı bir UI projesi.",
          stack: ["Next.js", "TypeScript", "Tailwind"],
          links: [{ label: "GitHub", href: LINKS.pulseboardRepo }],
          highlights: [
            "Dashboard layout pattern’leri",
            "Reusable komponentler",
            "Data presentation UX",
          ],
        },
      ],
    },
    skills: {
      title: "Yetenekler",
      groups: [
        {
          title: "Frontend",
          items: [
            "React",
            "Next.js",
            "TypeScript",
            "JavaScript",
            "HTML",
            "CSS",
            "Tailwind",
          ],
        },
        {
          title: "State & Data",
          items: ["Redux Toolkit", "RTK Query", "REST API"],
        },
        { title: "Form", items: ["Formik", "Yup"] },
        { title: "Test", items: ["Cypress (E2E)"] },
        { title: "Tooling", items: ["Git", "Vercel", "CI/CD temel"] },
      ],
    },
    contact: {
      title: "İletişim",
      subtitle: "İş fırsatları veya iş birliği için iletişime geçebilirsin.",
      emailLabel: "E-posta",
      email: "ilkertstn@gmail.com",
      note: "",
    },
    footer: "Next.js, Tailwind CSS ve Framer Motion ile geliştirildi.",
  },
};

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function Section({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 py-16 sm:py-20">
      {children}
    </section>
  );
}

function FadeIn({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function GradientBlob({ className }: { className: string }) {
  return (
    <motion.div
      aria-hidden
      className={cn(
        "pointer-events-none absolute rounded-full blur-3xl opacity-30",
        "bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400",
        className
      )}
      animate={{
        x: [0, 20, -10, 0],
        y: [0, -10, 15, 0],
        scale: [1, 1.05, 0.98, 1],
      }}
      transition={{
        duration: 12,
        repeat: Infinity,
        repeatType: "mirror",
        ease: "easeInOut",
      }}
    />
  );
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
      {children}
    </span>
  );
}

function PrimaryButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-medium",
        "bg-white text-neutral-900 hover:bg-white/90 transition"
      )}
    >
      {children}
    </a>
  );
}

function SecondaryButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-medium",
        "border border-white/15 bg-white/5 text-white hover:bg-white/10 transition"
      )}
    >
      {children}
    </a>
  );
}

function GhostButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-2xl px-4 py-3 text-sm font-medium",
        "text-white/80 hover:text-white transition"
      )}
    >
      {children}
    </a>
  );
}

function Card({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_80px_-40px_rgba(0,0,0,0.7)]",
        "backdrop-blur",
        className
      )}
    >
      {children}
    </div>
  );
}

function ScrollCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0 1", "1.33 1"],
  });

  const scaleProgress = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityProgress = useTransform(scrollYProgress, [0, 1], [0.6, 1]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [15, 0]);

  return (
    <motion.div
      ref={ref}
      style={{
        scale: scaleProgress,
        opacity: opacityProgress,
        rotateX,
        transformStyle: "preserve-3d",
      }}
      className="perspective-1000"
    >
      <Card className={className}>{children}</Card>
    </motion.div>
  );
}

function RevealLine() {
  return (
    <motion.div
      aria-hidden
      className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent"
      initial={{ opacity: 0, scaleX: 0.6 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    />
  );
}

function LanguageToggle({
  lang,
  setLang,
}: {
  lang: Lang;
  setLang: (l: Lang) => void;
}) {
  return (
    <div className="flex items-center rounded-2xl border border-white/10 bg-white/5 p-1">
      {(
        [
          { key: "tr" as const, label: "TR" },
          { key: "en" as const, label: "EN" },
        ] as const
      ).map((l) => (
        <button
          key={l.key}
          onClick={() => setLang(l.key)}
          className={cn(
            "rounded-xl px-3 py-2 text-xs font-medium transition",
            lang === l.key
              ? "bg-white text-neutral-900"
              : "text-white/70 hover:text-white"
          )}
          aria-pressed={lang === l.key}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}

function Nav({
  c,
  lang,
  setLang,
}: {
  c: Content;
  lang: Lang;
  setLang: (l: Lang) => void;
}) {
  const items = useMemo(
    () => [
      { id: "about", label: c.nav.about },
      { id: "experience", label: c.nav.experience },
      { id: "projects", label: c.nav.projects },
      { id: "skills", label: c.nav.skills },
      { id: "contact", label: c.nav.contact },
    ],
    [c]
  );

  return (
    <div className="sticky top-0 z-50">
      <div className="border-b border-white/10 bg-neutral-950/60 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#" className="font-semibold tracking-tight text-white">
            İlker<span className="text-white/50">.dev</span>
          </a>

          <div className="hidden items-center gap-6 md:flex">
            {items.map((it) => (
              <a
                key={it.id}
                href={`#${it.id}`}
                className="text-sm text-white/70 hover:text-white transition"
              >
                {it.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <LanguageToggle lang={lang} setLang={setLang} />
            <a
              href={LINKS.github}
              className="hidden rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/80 hover:bg-white/10 transition sm:inline-flex"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function Hero({ c }: { c: Content }) {
  return (
    <div className="relative overflow-hidden">
      <GradientBlob className="-left-24 -top-24 h-80 w-80" />
      <GradientBlob className="-right-24 top-32 h-96 w-96" />

      <div className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="grid items-center gap-10 md:grid-cols-12"
        >
          <div className="md:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/70">
              <motion.span
                className="h-2 w-2 rounded-full bg-emerald-400"
                animate={{
                  opacity: [1, 0.3, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              {c.hero.badge}
            </div>

            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              <span className="text-white/70">{c.hero.titleTop} </span>
              <span className="bg-gradient-to-r from-white via-white to-white/70 bg-clip-text text-transparent">
                {c.hero.titleName}
              </span>
              <span className="block text-white/80">{c.hero.titleBottom}</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
              {c.hero.tagline}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {c.hero.chips.map((chip) => (
                <Chip key={chip}>{chip}</Chip>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <PrimaryButton href="#projects">
                {c.hero.ctas.primary}
              </PrimaryButton>
              <SecondaryButton href={LINKS.issueflowLive}>
                {c.hero.ctas.secondary}
              </SecondaryButton>
              <GhostButton href="#contact">{c.hero.ctas.tertiary}</GhostButton>
            </div>

            <div className="mt-8 flex flex-wrap gap-4 text-sm text-white/60">
              <a className="hover:text-white transition" href={LINKS.linkedin}>
                LinkedIn
              </a>
              <a className="hover:text-white transition" href={LINKS.github}>
                GitHub
              </a>
              <a
                className="hover:text-white transition"
                href={`mailto:${CONTENT.en.contact.email}`}
              >
                Email
              </a>
            </div>
          </div>

          <div className="md:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            >
              <Card className="relative">
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/10 via-transparent to-transparent" />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-white/60">
                        Currently focused on
                      </p>
                      <p className="mt-1 text-sm font-medium text-white">
                        Next.js App Router • UI Systems • E2E
                      </p>
                    </div>
                  </div>

                  <div className="mt-5">
                    <RevealLine />
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    {[
                      { k: "Realtime", v: "Firebase" },
                      { k: "DnD", v: "@dnd-kit" },
                      { k: "State", v: "RTK Query" },
                      { k: "Testing", v: "Cypress" },
                    ].map((x) => (
                      <div
                        key={x.k}
                        className="rounded-2xl border border-white/10 bg-white/5 p-4"
                      >
                        <p className="text-xs text-white/60">{x.k}</p>
                        <p className="mt-1 text-sm font-medium text-white">
                          {x.v}
                        </p>
                      </div>
                    ))}
                  </div>

                  <motion.div
                    className="mt-5 rounded-2xl border border-white/10 bg-neutral-950/40 p-4"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.25 }}
                  >
                    <p className="text-sm text-white/70">
                      Building products with clean component architecture,
                      strong UX details, and reliable E2E coverage.
                    </p>
                  </motion.div>
                </div>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function Page() {
  const [lang, setLang] = useState<Lang>("tr");
  const c = CONTENT[lang];

  return (
    <main className="min-h-screen bg-neutral-950 text-white">
      <Nav c={c} lang={lang} setLang={setLang} />
      <Hero c={c} />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Section id="about">
          <FadeIn>
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {c.about.title}
            </h2>
            <p className="mt-4 max-w-3xl text-white/70 leading-relaxed">
              {c.about.body.join(" ")}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {c.about.cards.map((card) => (
                <ScrollCard key={card.title} className="h-full">
                  <p className="text-sm font-medium text-white">{card.title}</p>
                  <p className="mt-2 text-sm text-white/70 leading-relaxed">
                    {card.desc}
                  </p>
                </ScrollCard>
              ))}
            </div>
          </FadeIn>
        </Section>

        <Section id="experience">
          <FadeIn>
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {c.experience.title}
            </h2>

            <div className="mt-8 grid gap-4">
              {c.experience.items.map((item) => (
                <ScrollCard key={item.company + item.period}>
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-sm text-white/60">{item.company}</p>
                      <p className="mt-1 text-lg font-semibold text-white">
                        {item.role}
                      </p>
                    </div>
                    <div className="text-sm text-white/60">
                      <div>{item.period}</div>
                      <div>{item.location}</div>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2 text-sm text-white/70">
                    {item.bullets.map((b, idx) => (
                      <li key={idx} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/40" />
                        <span className="leading-relaxed">{b}</span>
                      </li>
                    ))}
                  </ul>
                </ScrollCard>
              ))}
            </div>
          </FadeIn>
        </Section>

        <Section id="projects">
          <FadeIn>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  {c.projects.title}
                </h2>
                <p className="mt-2 text-sm text-white/60">
                  {c.projects.subtitle}
                </p>
              </div>

              <div className="flex gap-2">
                <a
                  href={LINKS.github}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/80 hover:bg-white/10 transition"
                >
                  GitHub
                </a>
                <a
                  href={LINKS.linkedin}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/80 hover:bg-white/10 transition"
                >
                  LinkedIn
                </a>
              </div>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {c.projects.items.map((p, idx) => (
                <ScrollCard key={p.key} className="h-full">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs text-white/60">{p.subtitle}</p>
                      <p className="mt-1 text-xl font-semibold text-white">
                        {p.title}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      {p.links.map((l) => (
                        <a
                          key={l.href}
                          href={l.href}
                          className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/80 hover:bg-white/10 transition"
                        >
                          {l.label}
                        </a>
                      ))}
                    </div>
                  </div>

                  <p className="mt-4 text-sm text-white/70 leading-relaxed">
                    {p.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <Chip key={s}>{s}</Chip>
                    ))}
                  </div>

                  <div className="mt-6">
                    <RevealLine />
                  </div>

                  <ul className="mt-5 space-y-2 text-sm text-white/70">
                    {p.highlights.map((h, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/40" />
                        <span className="leading-relaxed">{h}</span>
                      </li>
                    ))}
                  </ul>
                </ScrollCard>
              ))}
            </div>
          </FadeIn>
        </Section>

        <Section id="skills">
          <FadeIn>
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {c.skills.title}
            </h2>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {c.skills.groups.map((g, idx) => (
                <ScrollCard key={g.title} className="h-full">
                  <p className="text-sm font-medium text-white">{g.title}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {g.items.map((it) => (
                      <Chip key={it}>{it}</Chip>
                    ))}
                  </div>
                </ScrollCard>
              ))}
            </div>
          </FadeIn>
        </Section>

        <Section id="contact">
          <FadeIn>
            <Card className="relative overflow-hidden">
              <GradientBlob className="-left-24 -bottom-24 h-72 w-72" />
              <div className="relative">
                <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  {c.contact.title}
                </h2>
                <p className="mt-2 text-sm text-white/70">
                  {c.contact.subtitle}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <PrimaryButton href={`mailto:${c.contact.email}`}>
                    {c.contact.emailLabel}
                  </PrimaryButton>
                  <SecondaryButton href={LINKS.linkedin}>
                    LinkedIn
                  </SecondaryButton>
                  <SecondaryButton href={LINKS.github}>GitHub</SecondaryButton>
                </div>

                <p className="mt-4 text-xs text-white/50">{c.contact.note}</p>
              </div>
            </Card>
          </FadeIn>
        </Section>

        <footer className="pb-10 pt-6 text-center text-xs text-white/50">
          {c.footer}
        </footer>
      </div>
    </main>
  );
}
