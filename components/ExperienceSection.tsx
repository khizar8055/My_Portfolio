"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

type ExperienceType = "job" | "education";

type TimelineCardData = {
  id: string;
  type: ExperienceType;
  period: string;
  title: string;
  subtitle: string;
  role?: string;
  description: string;
  points: string[];
  skills: string[];
  links?: { label: string; url: string }[];
  icon: string;
  color: string;
};

const colorMap: Record<string, { border: string; bg: string; text: string; dot: string; shadow: string }> = {
  violet: {
    border: "rgba(124,58,237,0.35)",
    bg: "rgba(124,58,237,0.06)",
    text: "#a78bfa",
    dot: "#7c3aed",
    shadow: "rgba(124,58,237,0.15)",
  },
  blue: {
    border: "rgba(59,130,246,0.35)",
    bg: "rgba(59,130,246,0.06)",
    text: "#93c5fd",
    dot: "#3b82f6",
    shadow: "rgba(59,130,246,0.15)",
  },
};

const timeline: TimelineCardData[] = [
  {
    id: "codionyx",
    type: "job",
    period: "Mar 2025 - Present",
    title: "Codionyx",
    subtitle: "Remote",
    role: "Freelance / Self-Started (Mobile & Web Developer)",
    description: "Architecting and shipping cross-platform solutions for client products.",
    points: [
      "Develop production-grade apps for iOS, Android, Desktop, and Web using Flutter and Dart",
      "Design scalable architectures with Riverpod and Provider for maintainable state management",
      "Integrate Supabase (PostgreSQL), Firebase, and REST APIs for secure, real-time workflows",
      "Automate backend and service workflows using n8n",
      "Translate high-fidelity Figma designs into responsive interfaces with smooth interactions"
    ],
    skills: ["Flutter", "Dart", "Riverpod", "Provider", "Supabase", "Firebase", "REST APIs", "n8n", "Figma"],
    links: [
      { label: "View Projects", url: "#work" }
    ],
    icon: "💼",
    color: "violet",
  },
  {
    id: "education-comsats",
    type: "education",
    period: "2022 - 2026",
    title: "Comsats Islamabad",
    subtitle: "Abbottabad",
    role: "BS Computer Science",
    description: "Comprehensive curriculum in software development, computer science, and engineering methodologies.",
    points: [
      "Covered core computer science and software engineering principles",
      "Participated in seminars, workshops, and conferences on emerging technologies"
    ],
    skills: ["Data Structures", "Algorithms", "DBMS", "Software Engineering"],
    links: [
      { label: "University", url: "https://www.comsats.edu.pk/" }
    ],
    icon: "🎓",
    color: "blue",
  },
  {
    id: "education-fsc",
    type: "education",
    period: "2019 - 2021",
    title: "Royal College of Sciences",
    subtitle: "Mansehra",
    role: "FSc (Pre-Engineering)",
    description: "Pre-engineering studies with a strong mathematics and science base.",
    points: [
      "Studied mathematics, physics, and chemistry"
    ],
    skills: ["Mathematics", "Physics", "Chemistry"],
    icon: "🎓",
    color: "blue",
  },
  {
    id: "education-matric",
    type: "education",
    period: "2017 - 2019",
    title: "Iqra Collegiate School and College",
    subtitle: "Mansehra",
    role: "Matric (Biology Group)",
    description: "Completed matriculation with science-focused coursework.",
    points: [
      "Focused on chemistry, physics, and biology"
    ],
    skills: ["Chemistry", "Physics", "Biology"],
    icon: "🎓",
    color: "blue",
  }
];

function TimelineCard({ item }: { item: TimelineCardData }) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const colors = colorMap[item.color] || colorMap.violet;
  const typeLabel = item.type === "job" ? "Employment" : "Education";
  const typeIcon = item.type === "job" ? "💼" : "🎓";

  useEffect(() => {
    if (!cardRef.current || !dotRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, x: 40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 78%",
          }
        }
      );

      gsap.fromTo(
        dotRef.current,
        { scale: 0 },
        {
          scale: 1,
          duration: 0.5,
          ease: "back.out(2)",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 78%",
          }
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative pl-8 sm:pl-20 mb-6 sm:mb-10">
      {/* Animated dot */}
      <div
        ref={dotRef}
        className="absolute -left-3 sm:-left-4 top-2 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs pulse-ring"
        style={{
          borderWidth: 2,
          borderStyle: "solid",
          borderColor: colors.dot,
          backgroundColor: colors.dot,
          opacity: 0.9,
        }}
      >
        <span className="text-[10px]">●</span>
      </div>

      {/* Card */}
      <div
        ref={cardRef}
        className="group relative rounded-xl border-2 backdrop-blur-sm transition-all duration-300 p-4 sm:p-6 md:p-8"
        style={{
          borderColor: colors.border,
          backgroundColor: colors.bg,
        }}
      >
        {/* Type badge */}
        <div className="inline-flex items-center gap-2 mb-3 sm:mb-4 flex-wrap">
          <span className="text-sm sm:text-lg">{typeIcon}</span>
          <span
            className="text-[10px] sm:text-xs font-bold uppercase tracking-wide"
            style={{ color: colors.text }}
          >
            {typeLabel}
          </span>
          <span
            className="text-[10px] sm:text-xs font-medium"
            style={{ color: colors.text }}
          >
            {item.period}
          </span>
        </div>

        {/* Title & subtitle */}
        <h3 className="text-base sm:text-lg md:text-2xl font-bold text-white">
          {item.title}
        </h3>
        {item.subtitle && (
          <p className="text-xs sm:text-sm text-white/60 mt-1">{item.subtitle}</p>
        )}

        {/* Role */}
        {item.role && (
          <p className="mt-2 text-sm sm:text-base font-semibold text-white/80">
            {item.role}
          </p>
        )}

        {/* Description */}
        <p className="mt-3 text-xs sm:text-sm text-white/70 leading-relaxed">
          {item.description}
        </p>

        {/* Points */}
        <ul className="mt-3 sm:mt-4 space-y-1.5 sm:space-y-2">
          {item.points.map((point, idx) => (
            <li key={idx} className="flex gap-2 sm:gap-3 text-xs sm:text-sm text-white/70">
              <span
                className="mt-1.5 h-1.5 w-1.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: colors.dot }}
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        {/* Skills tags */}
        {item.skills.length > 0 && (
          <div className="mt-4 sm:mt-5 flex flex-wrap gap-1.5 sm:gap-2">
            {item.skills.map(skill => (
              <span
                key={skill}
                className="rounded-full px-2.5 py-1 text-[10px] sm:text-xs font-medium transition-colors"
                style={{
                  backgroundColor: `${colors.dot}33`,
                  color: colors.text,
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        )}

        {/* Links */}
        {item.links && item.links.length > 0 && (
          <div className="mt-4 sm:mt-5 flex gap-3">
            {item.links.map(link => (
              <a
                key={link.label}
                href={link.url}
                target={link.url.startsWith("http") ? "_blank" : undefined}
                rel={link.url.startsWith("http") ? "noreferrer" : undefined}
                className="text-xs font-semibold inline-flex items-center gap-1 transition-colors hover:brightness-125"
                style={{ color: colors.text }}
              >
                {link.label}
                <span className="transition-transform group-hover:translate-x-0.5">→</span>
              </a>
            ))}
          </div>
        )}

        {/* Code snippet */}
        <pre className="mt-4 sm:mt-5 p-3 rounded-lg bg-black/40 border border-white/10 text-[10px] sm:text-[11px] leading-4 text-white/40 overflow-x-auto hidden sm:block">
          {item.type === "job" && `// Tech stack used
const stack = {
  frontend: "Flutter/Dart",
  state: "Riverpod/Provider",
  backend: "${item.skills[3] || 'Firebase'}",
  platforms: ["iOS", "Android", "Web"]
};`}
          {item.type === "education" && `// Subjects mastered
const curriculum = [
  "Data Structures",
  "Algorithms",
  "Database Systems",
  "Software Engineering"
];`}
        </pre>
      </div>
    </div>
  );
}

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const timelineLineRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current || !timelineLineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: -30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 80%"
          }
        }
      );

      gsap.set(timelineLineRef.current, { height: 0 });
      gsap.to(timelineLineRef.current, {
        height: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top center",
          end: "bottom bottom",
          scrub: 1.2
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="px-4 sm:px-6 py-16 sm:py-20 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div ref={headingRef} className="mb-10 sm:mb-16">
          <p className="text-xs uppercase tracking-[0.2em] text-white/50 font-semibold">
            PROFESSIONAL JOURNEY
          </p>
          <h2 className="mt-2 sm:mt-3 text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black
            text-white leading-tight" style={{ fontFamily: "Syne, sans-serif" }}>
            Experience & Education
          </h2>
          <p className="mt-3 sm:mt-4 text-xs sm:text-sm text-white/60 max-w-2xl">
            Professional and academic timeline based on my current CV.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical gradient line */}
          <div className="absolute left-[5px] sm:left-[7px] top-0 h-full w-0.5 bg-transparent">
            <div
              ref={timelineLineRef}
              className="w-full h-full bg-gradient-to-b from-violet-500 via-cyan-500 to-transparent rounded-full"
            />
          </div>

          {/* Cards */}
          <div className="relative">
            {timeline.map((item) => (
              <TimelineCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes pulseRing {
          0% {
            box-shadow: 0 0 0 0 rgba(124, 58, 237, 0.7);
          }
          70% {
            box-shadow: 0 0 0 10px rgba(124, 58, 237, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(124, 58, 237, 0);
          }
        }

        .pulse-ring {
          animation: pulseRing 2s infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .pulse-ring {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
