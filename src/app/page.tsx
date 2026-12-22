"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import AOS from "aos";
import "aos/dist/aos.css";
import "lenis/dist/lenis.css";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  AlertCircle,
  Clock,
  Expand,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Menu,
  Phone,
  Send,
  X,
} from "lucide-react";
import { FaFacebook, FaGithub, FaLinkedin } from "react-icons/fa";
import { ThemeToggle } from "@/components/theme-toggle";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { scrollToSection } from "@/lib/scroll";

import darkProfile from "@/app/assets/img/darkbackround.jpg";
import lightProfile from "@/app/assets/img/lightbackground.jpg";
import photo2 from "@/app/assets/img/image-2.jpg";
import photo3 from "@/app/assets/img/image-3.jpg";
import photo4 from "@/app/assets/img/image-4.jpg";
import photo5 from "@/app/assets/img/image-5.jpg";
import analyticsImg from "@/app/assets/img/analytics.png";
import reboluzyonImg from "@/app/assets/img/reboluzyon.png";
import pinoyCodexImg from "@/app/assets/img/PinoyCodex.png";
import messengerImg from "@/app/assets/img/messanger.png";
import todoListImg from "@/app/assets/img/todolist.png";
import weatherImg from "@/app/assets/img/weather.png";
import scannerImg from "@/app/assets/img/Scanner.jpg";
import planing1 from "@/app/assets/img/planing-1.jpg";
import planing2 from "@/app/assets/img/planing-2.jpg";

const navItems = [
  { href: "#Home", label: "Home" },
  { href: "#About", label: "About" },
  { href: "#Project", label: "Projects" },
  { href: "#Timeline", label: "Timeline" },
  { href: "#Contact", label: "Contact" },
];

const socials = [
  { href: "https://github.com/franco0354/", label: "GitHub", icon: FaGithub },
  {
    href: "https://www.linkedin.com/in/franco-gregorio-1ba17a277/",
    label: "LinkedIn",
    icon: FaLinkedin,
  },
  {
    href: "https://www.facebook.com/franco.0354",
    label: "Facebook",
    icon: FaFacebook,
  },
];

const coreSkills = [
  "React",
  "Next.js",
  "React Native",
  "TypeScript",
  "Node.js",
  "Supabase",
  "Firebase",
  "BigQuery",
];

const galleryPhotos = [
  {
    id: "2",
    src: photo2,
    alt: "CCSIT IT Summit 2025 — Blitz Programming Competition Champion",
  },
  {
    id: "3",
    src: photo3,
    alt: "ICT Technolympics 2023 — Hardware & Systems Troubleshooting",
  },
  {
    id: "4",
    src: photo4,
    alt: "ICT Cohort — Campus Event at ICP Senior High",
  },
  {
    id: "5",
    src: photo5,
    alt: "Collaborative Code Review & Debugging Session",
  },
];

const highlights = [
  { label: "Current Role", value: "Web Developer @ Enrolla (AU · Remote)" },
  { label: "Core Focus", value: "Web, Mobile & Data Pipelines" },
  { label: "Academic", value: "BS Computer Science · GWA 1.50" },
];

const philosophyPrinciples = [
  {
    index: "01",
    title: "Readable by default",
    description:
      "Descriptive naming, small focused functions, and early returns keep complex logic scannable for any engineer.",
  },
  {
    index: "02",
    title: "Modular & consistent",
    description:
      "Shared patterns become composable UI and data modules, with TypeScript and Prettier enforcing codebase uniformity.",
  },
  {
    index: "03",
    title: "Intent over noise",
    description:
      "Code explains what happens; comments explain why—capturing trade-offs, invariants, and edge cases so refactors stay safe.",
  },
  {
    index: "04",
    title: "Production guardrails",
    description:
      "Feature-based structure, strict linting, type safety, and iterative refactors catch regressions long before deployment.",
  },
];

type TechCategory = "All" | "Frontend" | "Backend & Data" | "Tools";

const techCategories: TechCategory[] = [
  "All",
  "Frontend",
  "Backend & Data",
  "Tools",
];

const technologies: {
  label: string;
  year: number;
  category: Exclude<TechCategory, "All">;
}[] = [
  { label: "Next.js", year: 2021, category: "Frontend" },
  { label: "TailwindCSS", year: 2022, category: "Frontend" },
  { label: "Supabase", year: 2022, category: "Backend & Data" },
  { label: "GitHub", year: 2022, category: "Tools" },
  { label: "CSS3", year: 2021, category: "Frontend" },
  { label: "TypeScript", year: 2021, category: "Frontend" },
  { label: "Vercel", year: 2021, category: "Tools" },
  { label: "Node.js", year: 2021, category: "Backend & Data" },
  { label: "Firebase", year: 2021, category: "Backend & Data" },
  { label: "JavaScript", year: 2021, category: "Frontend" },
  { label: "HTML5", year: 2021, category: "Frontend" },
  { label: "React", year: 2021, category: "Frontend" },
  { label: "Git", year: 2022, category: "Tools" },
  { label: "Python", year: 2022, category: "Backend & Data" },
  { label: "Notion", year: 2023, category: "Tools" },
  { label: "BigQuery", year: 2024, category: "Backend & Data" },
  { label: "Zustand", year: 2024, category: "Frontend" },
  { label: "Fivetran", year: 2024, category: "Backend & Data" },
  { label: "Resend", year: 2024, category: "Backend & Data" },
  { label: "Unity", year: 2024, category: "Tools" },
  { label: "React Native", year: 2025, category: "Frontend" },
  { label: "dbt", year: 2026, category: "Backend & Data" },
  { label: "MySQL", year: 2023, category: "Backend & Data" },
  { label: "REST APIs", year: 2023, category: "Backend & Data" },
  { label: "Docker", year: 2025, category: "Tools" },
  { label: "Webflow", year: 2024, category: "Frontend" },
];

const projectFilters = ["All", "Next.js", "Supabase", "Firebase", "Tailwind"];

const projects = [
  {
    id: 6,
    image: analyticsImg,
    title: "Enrolla Analytics",
    description:
      "Multi-tenant enrollment marketing analytics platform tracking Google and Meta ad spend, leads, and campaign pacing in one place, powered by passwordless email-code auth, Supabase, Zustand, Fivetran, BigQuery, dbt, and Resend.",
    stack: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "Tailwind",
      "Zustand",
      "Fivetran",
      "BigQuery",
      "dbt",
      "Resend",
    ],
    link: "https://analytics.enrolla.com/",
    github: "https://github.com/akatsuki0354/analytics-dashboard",
  },
  {
    id: 7,
    image: reboluzyonImg,
    title: "ReboluZyon",
    description:
      "Third-person zombie survival game built in Unity 6 featuring Wave Survival and Battle Royale modes, paired with a bilingual (FIL/EN) Next.js web showcase, interactive lore dossier, and Windows/itch.io download portal.",
    stack: ["Unity 6", "Next.js", "TypeScript", "Tailwind"],
    link: "https://reboluzyon.vercel.app/",
    github: "#",
  },
  {
    id: 1,
    image: pinoyCodexImg,
    title: "Pinoy Code X",
    description:
      "Curated developer resource hub organizing UI libraries, code snippets, roadmaps, icon packs, AI tools, databases, hosting platforms, and component generators behind Email, Google, and Facebook OAuth.",
    stack: ["Next.js", "Supabase", "Tailwind"],
    link: "https://pinoycodex.vercel.app/",
    github: "#",
  },
  {
    id: 2,
    image: messengerImg,
    title: "Messenger App",
    description:
      "Real-time chat application with Email, Google, and Facebook authentication, live Firestore messaging, and a responsive split-panel interface built with Next.js and shadcn/ui.",
    stack: ["shadcn", "Tailwind", "Next.js", "Firebase"],
    link: "https://new-messenger-app-4yo8.vercel.app/",
    github: "https://github.com/akatsuki0354/practice_app_messenger",
  },
  {
    id: 3,
    image: todoListImg,
    title: "Todo List",
    description:
      "Minimal task manager supporting instant creation, completion tracking, inline editing, and deletion, backed by Firebase persistence and reusable shadcn/ui components.",
    stack: ["shadcn", "Tailwind", "Next.js", "Firebase"],
    link: "https://todo-app2-bice.vercel.app/",
    github: "https://github.com/akatsuki0354/todo-app2",
  },
  {
    id: 4,
    image: weatherImg,
    title: "Weather",
    description:
      "Global weather dashboard powered by WeatherAPI, displaying live temperatures, daily highs and lows, sunrise and sunset schedules, wind metrics, coordinates, and lunar phases.",
    stack: ["Tailwind", "Next.js", "Firebase"],
    link: "https://franco-weather.vercel.app/",
    github: "https://github.com/akatsuki0354/weather",
  },
  {
    id: 5,
    image: scannerImg,
    title: "QR-A2 Mobile Scanner",
    description:
      "Lightweight Android QR scanner engineered to decode student and contact records on the fly and share results directly through native Android sharing flows with Firebase support.",
    stack: ["Firebase"],
    link: "#",
    github: "#",
  },
];

const HERO_GREETINGS = [
  "Hi, I'm Franco.",
  "Full-stack web apps.",
  "Cross-platform mobile.",
  "Modern data pipelines.",
  "Built to scale.",
];

function CardCorners() {
  const base =
    "pointer-events-none absolute z-10 size-6 border-primary opacity-0 transition-all duration-300 ease-out group-hover:opacity-100";
  return (
    <>
      <span
        aria-hidden
        className={`${base} top-2 left-2 -translate-x-1 -translate-y-1 border-t-[2.5px] border-l-[2.5px] group-hover:translate-x-0 group-hover:translate-y-0`}
      />
      <span
        aria-hidden
        className={`${base} top-2 right-2 translate-x-1 -translate-y-1 border-t-[2.5px] border-r-[2.5px] group-hover:translate-x-0 group-hover:translate-y-0`}
      />
      <span
        aria-hidden
        className={`${base} bottom-2 left-2 -translate-x-1 translate-y-1 border-b-[2.5px] border-l-[2.5px] group-hover:translate-x-0 group-hover:translate-y-0`}
      />
      <span
        aria-hidden
        className={`${base} right-2 bottom-2 translate-x-1 translate-y-1 border-r-[2.5px] border-b-[2.5px] group-hover:translate-x-0 group-hover:translate-y-0`}
      />
    </>
  );
}

export default function Page() {
  useSmoothScroll();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#Home");
  const [showBackToTop, setShowBackToTop] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [typedGreeting, setTypedGreeting] = useState("");
  const [techFilter, setTechFilter] = useState<TechCategory>("All");
  const [projectFilter, setProjectFilter] = useState("All");
  const [activeProject, setActiveProject] = useState<
    (typeof projects)[number] | null
  >(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(
    null
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredTechnologies =
    techFilter === "All"
      ? technologies
      : technologies.filter((tech) => tech.category === techFilter);

  const filteredProjects =
    projectFilter === "All"
      ? projects
      : projects.filter((project) => project.stack.includes(projectFilter));

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTypedGreeting(HERO_GREETINGS[0]);
      return;
    }

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timeoutId: ReturnType<typeof setTimeout>;

    const tick = () => {
      const currentPhrase = HERO_GREETINGS[phraseIndex];

      if (!isDeleting) {
        charIndex += 1;
        setTypedGreeting(currentPhrase.slice(0, charIndex));
        if (charIndex === currentPhrase.length) {
          isDeleting = true;
          timeoutId = setTimeout(tick, 2000);
          return;
        }
        timeoutId = setTimeout(tick, 85);
      } else {
        charIndex -= 1;
        setTypedGreeting(currentPhrase.slice(0, charIndex));
        if (charIndex === 0) {
          isDeleting = false;
          phraseIndex = (phraseIndex + 1) % HERO_GREETINGS.length;
          timeoutId = setTimeout(tick, 400);
          return;
        }
        timeoutId = setTimeout(tick, 40);
      }
    };

    timeoutId = setTimeout(tick, 250);
    return () => clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    AOS.init({
      duration: 750,
      easing: "ease-out-cubic",
      once: false,
      mirror: true,
      offset: 60,
      delay: 50,
      disable: () =>
        window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
    AOS.refresh();
  }, []);

  useEffect(() => {
    let rafId = 0;
    let ticking = false;

    const updateActiveSection = () => {
      const scrollY = window.scrollY;
      const scrollBottom = scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      const maxScroll = Math.max(1, docHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, scrollY / maxScroll));

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${ratio})`;
      }

      setShowBackToTop(scrollY > 400);

      if (docHeight - scrollBottom <= 40) {
        setActiveSection(navItems[navItems.length - 1].href);
        return;
      }

      const triggerLine = Math.max(120, window.innerHeight * 0.3);
      let current = navItems[0].href;

      for (const item of navItems) {
        const el = document.getElementById(item.href.slice(1));
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerLine) {
          current = item.href;
        }
      }

      setActiveSection(current);
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      rafId = requestAnimationFrame(() => {
        ticking = false;
        updateActiveSection();
      });
    };

    updateActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    AOS.refresh();
  }, [techFilter, projectFilter]);

  useEffect(() => {
    if (lightboxIndex === null && !activeProject) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
        setActiveProject(null);
      } else if (lightboxIndex !== null && e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % galleryPhotos.length
        );
      } else if (lightboxIndex !== null && e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + galleryPhotos.length) % galleryPhotos.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, activeProject]);

  const handleCopy = async (field: "email" | "phone", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setActiveSection(href);
    setMobileMenuOpen(false);
    scrollToSection(href);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.error ?? "Failed to send message");
      }

      setStatus({
        type: "success",
        text: "Your message has been sent successfully. I'll get back to you within 24 hours!",
      });
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      setStatus({
        type: "error",
        text:
          error instanceof Error
            ? error.message
            : "Failed to send your message. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Sticky Navigation Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-6 lg:px-8">
          <a
            href="#Home"
            onClick={(e) => handleNavClick(e, "#Home")}
            className="flex items-center gap-2 text-base font-semibold tracking-tight text-foreground transition-colors hover:text-primary"
          >
            <span className="inline-flex size-7 items-center justify-center rounded-md bg-primary font-mono text-xs font-semibold text-primary-foreground">
              FG
            </span>
            <span>Franco Gregorio</span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 md:flex"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative py-2 text-sm font-medium transition-colors after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[2px] after:origin-center after:bg-primary after:transition-transform after:duration-300 after:ease-out ${
                    isActive
                      ? "text-foreground after:scale-x-100"
                      : "text-muted-foreground hover:text-foreground after:scale-x-0 hover:after:scale-x-100"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden items-center gap-1 sm:flex">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
                  >
                    <Icon className="size-4" />
                  </a>
                );
              })}
            </div>

            <div className="hidden h-4 w-px bg-border sm:block" />

            <ThemeToggle />

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-card text-foreground transition-colors hover:bg-secondary md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="size-4" />
              ) : (
                <Menu className="size-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-border bg-card px-4 py-4 md:hidden">
            <nav aria-label="Mobile" className="flex flex-col items-start gap-2">
              {navItems.map((item) => {
                const isActive = activeSection === item.href;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`relative py-1.5 text-sm font-medium transition-colors after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[2px] after:origin-left after:bg-primary after:transition-transform after:duration-300 after:ease-out ${
                      isActive
                        ? "text-foreground after:scale-x-100"
                        : "text-muted-foreground hover:text-foreground after:scale-x-0 hover:after:scale-x-100"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <div className="mt-4 flex items-center gap-3 border-t border-border pt-4">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    <Icon className="size-3.5" />
                    <span>{social.label}</span>
                  </a>
                );
              })}
            </div>
          </div>
        )}

        {/* Scroll Progress Bar */}
        <div
          aria-hidden
          className="h-[2px] w-full bg-transparent"
        >
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-primary will-change-transform"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section
          id="Home"
          className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
                <span className="size-2 rounded-full bg-primary" />
                <span>Available for work · Bulacan, PH</span>
              </div>

              <div className="space-y-3">
                <h1
                  aria-label={HERO_GREETINGS[0]}
                  className="min-h-[1.2em] text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
                >
                  <span>{typedGreeting}</span>
                  <span
                    aria-hidden
                    className="ml-1 inline-block h-[0.88em] w-[3px] translate-y-[0.08em] animate-pulse bg-primary"
                  />
                </h1>
                <p className="font-mono text-sm font-medium text-primary sm:text-base">
                  Full-Stack Web &amp; Mobile Developer
                </p>
              </div>

              <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                I design and ship full-stack web apps, cross-platform mobile
                experiences, and multi-tenant analytics platforms. From Next.js
                and React Native interfaces to Supabase, Firebase, Fivetran,
                BigQuery, and dbt pipelines, I focus on clean architecture, fast
                UX, and reliable production systems.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#Project"
                  onClick={(e) => handleNavClick(e, "#Project")}
                  className="group inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:opacity-90 active:scale-[0.98]"
                >
                  <span>View projects</span>
                  <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href="#Contact"
                  onClick={(e) => handleNavClick(e, "#Contact")}
                  className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-all hover:border-primary/50 hover:bg-secondary active:scale-[0.98]"
                >
                  <span>Get in touch</span>
                </a>
                <a
                  href="/FrancoGregorioResume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-all hover:border-primary/50 hover:bg-secondary active:scale-[0.98]"
                >
                  <FileText className="size-4 text-primary" />
                  <span>Resume</span>
                </a>
              </div>

              <div className="pt-2">
                <p className="mb-2.5 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Core Stack
                </p>
                <ul className="flex flex-wrap gap-2">
                  {coreSkills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-border bg-card px-3 py-1 font-mono text-xs font-medium text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/60 hover:text-primary"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div
              className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none"
              data-aos="fade-up"
              data-aos-delay="150"
            >
              <div className="group relative overflow-hidden rounded-xl border border-border bg-card p-2 transition-colors duration-300 hover:border-primary/60">
                <CardCorners />
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-secondary">
                  <Image
                    src={darkProfile}
                    alt="Franco at his desk"
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 40vw"
                    className="hidden object-cover dark:block"
                  />
                  <Image
                    src={lightProfile}
                    alt="Franco at his desk"
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 40vw"
                    className="block object-cover dark:hidden"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="mt-12 flex justify-center sm:mt-16">
            <a
              href="#About"
              onClick={(e) => handleNavClick(e, "#About")}
              aria-label="Scroll to About section"
              className="group inline-flex flex-col items-center gap-2.5 text-muted-foreground transition-colors hover:text-primary"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.2em]">
                Scroll
              </span>
              <span
                aria-hidden
                className="relative h-12 w-[1.5px] overflow-hidden bg-border"
              >
                <span className="animate-scroll-line absolute top-0 left-0 h-1/2 w-full bg-primary" />
              </span>
            </a>
          </div>
        </section>

        {/* About Section */}
        <section
          id="About"
          className="border-t border-border bg-card/40 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl space-y-14 px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
                About
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Who I Am
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                How I approach engineering—from multi-tenant web platforms and
                data pipelines to real-time mobile apps and maintainable code.
              </p>
            </div>

            {/* Bio & Highlights */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div
                data-aos="fade-up"
                data-aos-delay="100"
                className="group relative rounded-lg border border-border bg-card p-6 transition-colors duration-300 hover:border-primary/60 sm:p-8 lg:col-span-7"
              >
                <CardCorners />
                <h3 className="mb-3 text-lg font-semibold text-foreground">
                  Engineering across the full stack
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  I&apos;m a Full-Stack Web &amp; Mobile Developer focused on
                  turning complex product and analytics requirements into fast,
                  reliable software. Currently building multi-tenant fintech
                  platforms and Fivetran/BigQuery/dbt data pipelines remotely
                  for Enrolla (Australia), after shipping real-time React Native
                  and Firestore features at SnapTrail. Grounded in a BS in
                  Computer Science (GWA 1.50/1.00), I take ownership from
                  architecture and interface polish through backend isolation
                  and production performance.
                </p>
              </div>

              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
                {highlights.map((item, index) => (
                  <li
                    key={item.label}
                    data-aos="fade-up"
                    data-aos-delay={150 + index * 120}
                    className="group relative flex flex-col justify-center rounded-lg border border-border bg-card px-5 py-4 transition-colors duration-300 hover:border-primary/60"
                  >
                    <CardCorners />
                    <span className="font-mono text-xs uppercase tracking-wider text-primary">
                      {item.label}
                    </span>
                    <span className="mt-1 text-base font-medium text-foreground">
                      {item.value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Gallery */}
            <div className="space-y-4">
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-end">
                <h3 className="text-lg font-semibold text-foreground">
                  Gallery — Moments behind the work
                </h3>
                <span className="font-mono text-xs text-muted-foreground">
                  04 snapshots · Click to expand
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
                {galleryPhotos.map((photo, index) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    aria-label={`View ${photo.alt}`}
                    data-aos="fade-up"
                    data-aos-delay={index * 120}
                    className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-lg border border-border bg-secondary text-left transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  >
                    <CardCorners />
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="pointer-events-none absolute right-2.5 bottom-2.5 z-10 inline-flex size-7 items-center justify-center rounded-md border border-border bg-background/85 text-foreground opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                      <Expand className="size-3.5" />
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Code Philosophy */}
            <div className="space-y-5">
              <h3 className="text-lg font-semibold text-foreground">
                My Code Philosophy
              </h3>
              <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {philosophyPrinciples.map((principle, index) => (
                  <li
                    key={principle.title}
                    data-aos="fade-up"
                    data-aos-delay={index * 120}
                    className="group relative rounded-lg border border-border bg-card p-6 transition-colors duration-300 hover:border-primary/60 sm:p-7"
                  >
                    <CardCorners />
                    <div className="mb-2 flex items-center gap-2.5">
                      <span className="font-mono text-xs font-semibold text-primary">
                        {principle.index}
                      </span>
                      <h4 className="text-base font-semibold text-foreground">
                        {principle.title}
                      </h4>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {principle.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technologies */}
            <div className="space-y-5">
              <div className="max-w-2xl space-y-2">
                <h3 className="text-lg font-semibold text-foreground">
                  Technologies I Work With
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  The languages, frameworks, databases, and data-engineering
                  tools I use to ship production software end to end.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Filter technologies"
                className="flex flex-wrap gap-2"
              >
                {techCategories.map((category) => {
                  const isActive = techFilter === category;
                  const count =
                    category === "All"
                      ? technologies.length
                      : technologies.filter((t) => t.category === category)
                          .length;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setTechFilter(category)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-3.5 py-1.5 text-xs font-medium transition-all ${
                        isActive
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground"
                      }`}
                    >
                      <span>{category}</span>
                      <span
                        className={`font-mono text-[11px] ${
                          isActive
                            ? "text-primary-foreground/80"
                            : "text-muted-foreground"
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              <motion.ul layout className="flex flex-wrap gap-2.5 pt-1">
                <AnimatePresence mode="popLayout">
                  {filteredTechnologies.map((tech) => (
                    <motion.li
                      key={tech.label}
                      layout
                      initial={{ opacity: 0, scale: 0.9, y: 8 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9, y: -8 }}
                      transition={{ duration: 0.24, ease: "easeOut" }}
                      className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-3.5 py-2 text-sm text-foreground transition-colors duration-200 hover:-translate-y-0.5 hover:border-primary/60"
                    >
                      <span className="font-medium">{tech.label}</span>
                      <span className="font-mono text-xs text-muted-foreground">
                        {tech.year}
                      </span>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </motion.ul>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="Project" className="border-t border-border py-16 sm:py-24">
          <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
            <div className="space-y-6">
              <div className="max-w-2xl space-y-3">
                <p className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
                  Selected Work
                </p>
                <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  Projects
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Selected web, mobile, and analytics builds—from multi-tenant
                  warehouse dashboards and developer directories to real-time
                  messaging and utility apps.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Filter projects by stack"
                className="flex flex-wrap gap-2"
              >
                {projectFilters.map((filter) => {
                  const isActive = projectFilter === filter;
                  const count =
                    filter === "All"
                      ? projects.length
                      : projects.filter((p) => p.stack.includes(filter)).length;
                  return (
                    <button
                      key={filter}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setProjectFilter(filter)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-3.5 py-1.5 text-xs font-medium transition-all ${
                        isActive
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground"
                      }`}
                    >
                      <span>{filter}</span>
                      <span
                        className={`font-mono text-[11px] ${
                          isActive
                            ? "text-primary-foreground/80"
                            : "text-muted-foreground"
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <motion.div
              layout
              data-aos="fade-up"
              data-aos-delay="100"
              className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, index) => (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95, y: 16 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -12 }}
                    transition={{
                      duration: 0.32,
                      delay: (index % 3) * 0.06,
                      ease: "easeOut",
                    }}
                    className="group relative flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-colors duration-300 hover:-translate-y-1 hover:border-primary/60"
                  >
                  <CardCorners />
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    aria-label={`Preview ${project.title}`}
                    className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-border bg-secondary text-left focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="pointer-events-none absolute right-3 bottom-3 z-10 inline-flex items-center gap-1.5 rounded-md border border-border bg-background/85 px-2.5 py-1 font-mono text-[11px] font-medium text-foreground opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                      <Expand className="size-3" />
                      <span>Preview</span>
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col p-6 pb-7">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-lg font-semibold text-foreground">
                        {project.title}
                      </h3>
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="cursor-pointer font-mono text-xs text-muted-foreground transition-colors hover:text-primary"
                      >
                        Details
                      </button>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>

                    <ul className="mt-5 mb-6 flex flex-wrap gap-2">
                      {project.stack.map((item) => (
                        <li
                          key={item}
                          className="rounded-md bg-secondary px-2.5 py-1 font-mono text-xs text-secondary-foreground"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>

                    {(project.link !== "#" || project.github !== "#") && (
                      <div className="mt-auto flex items-center gap-4 border-t border-border pt-4">
                        {project.link !== "#" && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-opacity hover:opacity-80"
                          >
                            <span>Live Demo</span>
                            <ExternalLink className="size-3.5" />
                          </a>
                        )}
                        {project.github !== "#" && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                          >
                            <FaGithub className="size-3.5" />
                            <span>GitHub</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </motion.article>
              ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* Timeline Section */}
        <section
          id="Timeline"
          className="border-t border-border bg-card/40 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
                Journey
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Timeline
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Career milestones across fintech web engineering, mobile
                development, programming competitions, and computer science
                foundations.
              </p>
            </div>

            <div className="relative space-y-8 border-l border-border pl-6 sm:pl-8">
              {/* 2026 — Enrolla */}
              <article
                data-aos="fade-up"
                data-aos-delay="100"
                className="group relative rounded-lg border border-border bg-card p-5 transition-colors duration-300 hover:border-primary/60 sm:p-7"
              >
                <CardCorners />
                <span
                  aria-hidden
                  className="absolute top-6 -left-[31px] size-3 rounded-full border-2 border-background bg-primary sm:-left-[39px]"
                />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold text-foreground sm:text-xl">
                    2026 — Enrolla
                  </h3>
                  <span className="rounded-md bg-secondary px-2.5 py-0.5 font-mono text-xs font-medium text-primary">
                    April 2026 – Present · Australia (Remote)
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Working remotely as a{" "}
                  <strong className="font-medium text-foreground">
                    Web Developer
                  </strong>{" "}
                  at{" "}
                  <strong className="font-medium text-foreground">
                    ENROLLA
                  </strong>{" "}
                  (Australia), an early-stage fintech startup building modern
                  financial and analytics tools.
                </p>
                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
                  <li>
                    Engineered and maintained end-to-end analytics pipelines
                    ingesting ad platform data through Fivetran into BigQuery
                    and dbt for client reporting.
                  </li>
                  <li>
                    Architected multi-tenant web application features with
                    strict tenant-level data isolation, role-based access, and
                    Supabase authentication.
                  </li>
                  <li>
                    Modeled and transformed raw warehouse datasets into
                    structured analytics layers powering real-time dashboards
                    and business reporting.
                  </li>
                  <li>
                    Built responsive reporting interfaces and operational
                    dashboards in Next.js, React, TypeScript, and Tailwind CSS.
                  </li>
                  <li>
                    Profiled and optimized frontend rendering and backend query
                    performance across high-volume reporting views.
                  </li>
                </ul>
              </article>

              {/* 2025–2026 — SnapTrail */}
              <article
                data-aos="fade-up"
                data-aos-delay="150"
                className="group relative rounded-lg border border-border bg-card p-5 transition-colors duration-300 hover:border-primary/60 sm:p-7"
              >
                <CardCorners />
                <span
                  aria-hidden
                  className="absolute top-6 -left-[31px] size-3 rounded-full border-2 border-background bg-primary sm:-left-[39px]"
                />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold text-foreground sm:text-xl">
                    2025 – 2026 — SnapTrail
                  </h3>
                  <span className="rounded-md bg-secondary px-2.5 py-0.5 font-mono text-xs font-medium text-muted-foreground">
                    May 2025 – July 2026 · Philippines (Remote)
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Worked remotely at{" "}
                  <a
                    href="https://snaptrail.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-primary underline underline-offset-4 hover:opacity-80"
                  >
                    SnapTrail
                  </a>{" "}
                  (Philippines) as a{" "}
                  <strong className="font-medium text-foreground">
                    Mobile Developer
                  </strong>
                  , building and maintaining cross-platform mobile applications
                  with{" "}
                  <strong className="font-medium text-foreground">
                    React Native
                  </strong>{" "}
                  and{" "}
                  <strong className="font-medium text-foreground">
                    Firebase
                  </strong>
                  .
                </p>

                <h4 className="mt-5 text-sm font-semibold text-foreground">
                  Key contributions
                </h4>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
                  <li>
                    Built real-time Firestore data synchronization and CRUD
                    workflows supporting live content updates across
                    cross-platform React Native apps.
                  </li>
                  <li>
                    Designed and shipped an in-app group chat feature alongside
                    critical stability fixes to improve user engagement and
                    session retention.
                  </li>
                  <li>
                    Collaborated across a distributed engineering team via Git
                    and GitHub pull requests, structured code reviews, and CI/CD
                    release workflows.
                  </li>
                  <li>
                    Refactored legacy mobile components to improve runtime
                    performance, long-term maintainability, and onboarding speed
                    for new developers.
                  </li>
                </ul>

                <div className="mt-6 grid grid-cols-1 items-center gap-5 rounded-lg border border-border bg-background p-4 sm:grid-cols-12">
                  <div className="space-y-1.5 sm:col-span-7">
                    <p className="font-mono text-xs font-medium uppercase tracking-wider text-primary">
                      Achievement · April 2025
                    </p>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      Placed 1st (Champion) in the{" "}
                      <strong className="font-medium text-foreground">
                        CCSIT IT Summit 2025 Blitz Programming Competition
                      </strong>
                      , competing against 2nd, 3rd, and 4th-year CS/IT
                      students—a milestone that sharpened my algorithmic
                      problem-solving under pressure.
                    </p>
                  </div>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-border bg-secondary sm:col-span-5">
                    <Image
                      src={photo2}
                      alt="CCSIT IT Summit 2025 — Blitz Programming Competition Champion"
                      fill
                      sizes="(max-width: 640px) 100vw, 35vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </article>

              {/* 2023 — Immaculate College Institution */}
              <article
                data-aos="fade-up"
                data-aos-delay="150"
                className="group relative rounded-lg border border-border bg-card p-5 transition-colors duration-300 hover:border-primary/60 sm:p-7"
              >
                <CardCorners />
                <span
                  aria-hidden
                  className="absolute top-6 -left-[31px] size-3 rounded-full border-2 border-background bg-primary sm:-left-[39px]"
                />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold text-foreground sm:text-xl">
                    2023 — Immaculate College Institution
                  </h3>
                  <span className="rounded-md bg-secondary px-2.5 py-0.5 font-mono text-xs font-medium text-muted-foreground">
                    2023 · Santa Maria, Bulacan
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Pursued a{" "}
                  <strong className="font-medium text-foreground">
                    Bachelor of Science in Computer Science
                  </strong>{" "}
                  (Major in Software Engineering · Minor in Data Science) at{" "}
                  <strong className="font-medium text-foreground">
                    Immaculate College Institution
                  </strong>{" "}
                  in Santa Maria, Bulacan, earning a{" "}
                  <strong className="font-medium text-foreground">
                    General Weighted Average (GWA) of 1.50 / 1.00
                  </strong>
                  . Coursework covered Data Structures &amp; Algorithms,
                  Software Engineering, Operating Systems, Database Systems, and
                  Web &amp; Mobile Development—paired with hands-on full-stack
                  builds in{" "}
                  <strong className="font-medium text-foreground">React</strong>
                  ,{" "}
                  <strong className="font-medium text-foreground">
                    Next.js
                  </strong>
                  , and{" "}
                  <strong className="font-medium text-foreground">
                    TypeScript
                  </strong>
                  .
                </p>
              </article>

              {/* 2021 — Research */}
              <article
                data-aos="fade-up"
                data-aos-delay="150"
                className="group relative rounded-lg border border-border bg-card p-5 transition-colors duration-300 hover:border-primary/60 sm:p-7"
              >
                <CardCorners />
                <span
                  aria-hidden
                  className="absolute top-6 -left-[31px] size-3 rounded-full border-2 border-background bg-primary sm:-left-[39px]"
                />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold text-foreground sm:text-xl">
                    2021 — ICT Research Award
                  </h3>
                  <span className="rounded-md bg-secondary px-2.5 py-0.5 font-mono text-xs font-medium text-muted-foreground">
                    March 2021
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Began learning{" "}
                  <strong className="font-medium text-foreground">
                    web development
                  </strong>{" "}
                  in 2021 and building projects from scratch. In March 2021, I
                  led technical walkthroughs during our senior high school
                  capstone defense, where our group was awarded{" "}
                  <strong className="font-medium text-foreground">
                    Best in Research
                  </strong>{" "}
                  in the Information and Communications Technology (ICT) Strand.
                </p>
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-border bg-secondary">
                    <Image
                      src={planing1}
                      alt="ICT Capstone Research — System Architecture Planning"
                      fill
                      sizes="(max-width: 640px) 100vw, 45vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-border bg-secondary">
                    <Image
                      src={planing2}
                      alt="ICT Capstone Research — Team Testing & Review"
                      fill
                      sizes="(max-width: 640px) 100vw, 45vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="Contact" className="border-t border-border py-16 sm:py-24">
          <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
                Get In Touch
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Contact
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Have a role, product build, or technical collaboration in mind?
                Reach out directly or send a note below—I reply within 24 hours.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Contact Info */}
              <div
                data-aos="fade-up"
                data-aos-delay="100"
                className="group relative flex flex-col justify-between rounded-lg border border-border bg-card p-6 transition-colors duration-300 hover:border-primary/60 sm:p-8 lg:col-span-5"
              >
                <CardCorners />
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
                    <span className="size-2 rounded-full bg-primary" />
                    <span>Available for new projects</span>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">
                    Let&apos;s build something great together
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Open to full-stack web, mobile, and analytics engineering
                    opportunities—both remote teams and freelance engagements.
                  </p>
                </div>

                <ul className="mt-8 space-y-4 border-t border-border pt-6 text-sm">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">
                        Based in
                      </p>
                      <p className="font-medium text-foreground">
                        Bulacan, Philippines
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-start gap-3">
                      <Mail className="mt-0.5 size-4 shrink-0 text-primary" />
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-muted-foreground">
                          Email
                        </p>
                        <a
                          href="mailto:francogregorio2004@gmail.com"
                          className="break-all font-medium text-foreground transition-colors hover:text-primary"
                        >
                          francogregorio2004@gmail.com
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy("email", "francogregorio2004@gmail.com")
                      }
                      aria-label="Copy email address"
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border border-border bg-background px-2 py-1 font-mono text-[11px] text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                    >
                      {copiedField === "email" ? (
                        <>
                          <Check className="size-3 text-primary" />
                          <span className="text-primary">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="size-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </li>
                  <li className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <Phone className="mt-0.5 size-4 shrink-0 text-primary" />
                      <div>
                        <p className="text-xs font-medium text-muted-foreground">
                          Phone
                        </p>
                        <a
                          href="tel:+639505654693"
                          className="font-medium text-foreground transition-colors hover:text-primary"
                        >
                          +63 950 565 4693
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy("phone", "+63 950 565 4693")}
                      aria-label="Copy phone number"
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border border-border bg-background px-2 py-1 font-mono text-[11px] text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                    >
                      {copiedField === "phone" ? (
                        <>
                          <Check className="size-3 text-primary" />
                          <span className="text-primary">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="size-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 size-4 shrink-0 text-primary" />
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">
                        Response time
                      </p>
                      <p className="font-medium text-foreground">
                        Within 24 hours
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Contact Form */}
              <form
                onSubmit={handleSubmit}
                data-aos="fade-up"
                data-aos-delay="220"
                className="group relative rounded-lg border border-border bg-card p-6 transition-colors duration-300 hover:border-primary/60 sm:p-8 lg:col-span-7"
              >
                <CardCorners />
                <div className="mb-6 space-y-1">
                  <h3 className="text-lg font-semibold text-foreground">
                    Send a Message
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Share your goals, stack, or timeline and I&apos;ll follow up
                    shortly.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-foreground"
                      >
                        Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        placeholder="Your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        disabled={isSubmitting}
                        className="w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/25 focus:outline-none disabled:opacity-60"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-foreground"
                      >
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        disabled={isSubmitting}
                        className="w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/25 focus:outline-none disabled:opacity-60"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-foreground"
                      >
                        Message
                      </label>
                      <span className="font-mono text-xs text-muted-foreground">
                        {message.length} chars
                      </span>
                    </div>
                    <textarea
                      id="message"
                      rows={5}
                      placeholder="Share your project details, timeline, or any questions you have..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                      disabled={isSubmitting}
                      className="w-full resize-y rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/25 focus:outline-none disabled:opacity-60"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    <Send className="size-4" />
                    <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                  </button>

                  {status && (
                    <div
                      role="status"
                      className={
                        status.type === "success"
                          ? "flex items-start gap-2.5 rounded-md border border-primary/30 bg-primary/10 px-4 py-3 text-sm text-foreground"
                          : "flex items-start gap-2.5 rounded-md border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
                      }
                    >
                      {status.type === "success" ? (
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                      ) : (
                        <AlertCircle className="mt-0.5 size-4 shrink-0 text-destructive" />
                      )}
                      <p>{status.text}</p>
                    </div>
                  )}
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/40">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-foreground">
              Franco Gregorio
            </p>
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} Franco Gregorio. All rights reserved.
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 sm:items-end">
            <p className="text-xs text-muted-foreground">
              Open to{" "}
              <span className="font-medium text-foreground">
                Full-Stack Roles &amp; Freelance Projects
              </span>
            </p>
            <div className="flex items-center gap-3">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
                  >
                    <Icon className="size-3.5" />
                    <span>{social.label}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <button
        type="button"
        onClick={() => scrollToSection("#Home")}
        aria-label="Back to top"
        className={`fixed right-5 bottom-5 z-40 inline-flex size-10 cursor-pointer items-center justify-center rounded-md border border-border bg-card text-foreground transition-all duration-300 hover:border-primary hover:text-primary ${
          showBackToTop
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <ArrowUp className="size-4" />
      </button>

      {/* Gallery Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery photo preview"
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-lg border border-border bg-card"
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <span className="font-mono text-xs text-muted-foreground">
                {lightboxIndex + 1} / {galleryPhotos.length} ·{" "}
                {galleryPhotos[lightboxIndex].alt}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close preview"
                className="inline-flex size-8 cursor-pointer items-center justify-center rounded-md border border-border bg-background text-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-secondary">
              <Image
                src={galleryPhotos[lightboxIndex].src}
                alt={galleryPhotos[lightboxIndex].alt}
                fill
                sizes="(max-width: 768px) 95vw, 768px"
                className="object-contain"
              />
            </div>

            <div className="flex items-center justify-between border-t border-border px-4 py-3">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + galleryPhotos.length) %
                      galleryPhotos.length
                  )
                }
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                <ChevronLeft className="size-3.5" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % galleryPhotos.length)
                }
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                <span>Next</span>
                <ChevronRight className="size-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Project Preview Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
          onClick={() => setActiveProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-border bg-card"
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
              <h3 className="text-base font-semibold text-foreground">
                {activeProject.title}
              </h3>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project preview"
                className="inline-flex size-8 cursor-pointer items-center justify-center rounded-md border border-border bg-background text-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full border-b border-border bg-secondary">
              <Image
                src={activeProject.image}
                alt={activeProject.title}
                fill
                sizes="(max-width: 768px) 95vw, 672px"
                className="object-cover"
              />
            </div>

            <div className="space-y-5 p-5 sm:p-6">
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {activeProject.description}
              </p>

              <div className="space-y-2">
                <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Tech Stack
                </p>
                <ul className="flex flex-wrap gap-1.5">
                  {activeProject.stack.map((item) => (
                    <li
                      key={item}
                      className="rounded-md bg-secondary px-2.5 py-1 font-mono text-xs text-secondary-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {(activeProject.link !== "#" || activeProject.github !== "#") && (
                <div className="flex flex-wrap items-center gap-3 border-t border-border pt-4">
                  {activeProject.link !== "#" && (
                    <a
                      href={activeProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="size-3.5" />
                    </a>
                  )}
                  {activeProject.github !== "#" && (
                    <a
                      href={activeProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                    >
                      <FaGithub className="size-4" />
                      <span>View on GitHub</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
