"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

// Organized by expertise tier
const skillsData = {
  specialized: {
    title: "Core Expertise",
    subtitle: "Primary stack used in current projects",
    skills: [
      "Flutter",
      "Dart",
      "Riverpod",
      "Provider",
      "Firebase",
      "Supabase",
      "REST APIs",
      "n8n"
    ]
  },
  proficient: {
    title: "Proficient",
    subtitle: "Regularly applied in development",
    skills: [
      "SQL",
      "PostgreSQL",
      "Figma",
      "Responsive Design",
      "OOP",
      "Data Structures",
      "Algorithms",
      "DBMS",
      "Workflow Automation"
    ]
  },
  familiar: {
    title: "Also Know",
    subtitle: "Used in academic and project work",
    skills: [
      "Python",
      "C#",
      "Flask",
      "scikit-learn",
      "C",
      "BLE",
      "Realtime Systems",
      "Role-based Workflows"
    ]
  }
};

const certs = [
  {
    id: "flutter-bootcamp",
    name: "The Complete Flutter Development Bootcamp With Dart",
    issuer: "Udemy",
    date: "Jan 2026",
    skills: ["Flutter", "Dart", "State Management"],
    verifyUrl: "#",
    isNew: true
  },
  {
    id: "c-programming",
    name: "C Programming (Foundation)",
    issuer: "Alison",
    date: "Jun 2022",
    skills: ["C", "Data Structures"],
    verifyUrl: "#",
    isNew: false
  }
];

type SkillCategoryData = {
  skills: string[];
};

type Certificate = {
  name: string;
  issuer: string;
  date: string;
  skills: string[];
  isNew: boolean;
  verifyUrl: string;
};

function SkillPill({ skill }: { skill: string }) {
  return (
    <span
      className="marquee-pill inline-flex flex-shrink-0 items-center gap-1.5 sm:gap-2 
      rounded-full border border-violet-500/20 bg-violet-500/5 px-2.5 sm:px-4 py-1.5 sm:py-2 
      text-[11px] sm:text-[13px] text-violet-200/80 font-medium transition-all 
      duration-300 hover:border-violet-400 hover:bg-violet-500/15 
      hover:text-violet-100 hover:shadow-lg hover:shadow-violet-500/20"
    >
      {skill}
    </span>
  );
}

function SkillsCategory({
  category,
  title,
  subtitle,
  direction,
}: {
  category: SkillCategoryData;
  title: string;
  subtitle: string;
  direction: "left" | "right";
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        containerRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            once: true,
          },
        },
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="mb-6 sm:mb-8">
      <div className="mb-3 sm:mb-4">
        <h3 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wide">
          {title}
        </h3>
        <p className="text-xs text-white/50 mt-1">
          {subtitle}
        </p>
      </div>

      <div className="marquee-row overflow-hidden rounded-lg sm:rounded-xl 
        border border-violet-500/10 bg-violet-500/[0.02] 
        p-2 sm:p-4 backdrop-blur-sm">
        <div className={`marquee-track ${direction === "left" ? "marquee-left" : "marquee-right"}`}>
          {[...category.skills, ...category.skills].map((skill: string, index: number) => (
            <SkillPill key={`${skill}-${index}`} skill={skill} />
          ))}
        </div>
      </div>
    </div>
  );
}

function CertificateCard({ cert }: { cert: Certificate }) {
  const cardRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!cardRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, x: Math.random() % 2 === 0 ? -20 : 20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 75%",
            once: true,
          },
        },
      );
    }, cardRef);

    return () => ctx.revert();
  }, []);

  return (
    <article
      ref={cardRef}
      className="group relative rounded-xl border border-violet-500/25 
      bg-gradient-to-br from-violet-500/5 to-transparent p-5 
      transition-all duration-300 hover:border-violet-500/50 
      hover:shadow-lg hover:shadow-violet-500/15"
    >
      {/* New badge */}
      {cert.isNew && (
        <div className="absolute -top-2 -right-2 rounded-full bg-green-500/20 
          border border-green-500/40 px-3 py-1">
          <span className="text-[11px] font-bold text-green-300">NEW</span>
        </div>
      )}

      {/* Header */}
      <div className="flex items-start gap-3">
        <div className="rounded-lg bg-violet-500/20 p-2.5 
          text-lg flex-shrink-0 group-hover:bg-violet-500/30 
          transition-colors">
          📜
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-bold text-white leading-tight">
            {cert.name}
          </h3>
          <p className="text-xs text-violet-300/60 mt-1">
            {cert.issuer} • {cert.date}
          </p>
        </div>
      </div>

      {/* Skills tags */}
      <div className="mt-4 flex flex-wrap gap-2">
        {cert.skills.map((skill: string) => (
          <span
            key={skill}
            className="rounded-full bg-violet-500/20 px-2.5 py-1 
            text-xs font-medium text-violet-200 
            hover:bg-violet-500/30 transition-colors"
          >
            {skill}
          </span>
        ))}
      </div>

    </article>
  );
}

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!headingRef.current) return;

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
            start: "top 80%",
            once: true,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="px-4 sm:px-6 py-20 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        
        {/* Header */}
        <div ref={headingRef} className="mb-12 sm:mb-16">
          <p className="text-xs uppercase tracking-[0.2em] text-white/50 
            font-semibold">TECHNICAL FOUNDATION</p>
          <h2 className="mt-3 sm:mt-4 text-4xl sm:text-5xl md:text-6xl lg:text-7xl
            font-black text-white leading-tight" 
            style={{ fontFamily: "Syne, sans-serif" }}>
            The Stack
          </h2>
          <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-white/60 max-w-2xl">
            Flutter-first development with strong fundamentals in software engineering,
            backend integration, and responsive UI implementation.
          </p>
        </div>

        {/* Skills by category */}
        <div className="mb-20">
          <SkillsCategory
            category={skillsData.specialized}
            title={skillsData.specialized.title}
            subtitle={skillsData.specialized.subtitle}
            direction="left"
          />
          
          <div className="h-px bg-gradient-to-r from-transparent 
            via-violet-500/30 to-transparent my-8" />
          
          <SkillsCategory
            category={skillsData.proficient}
            title={skillsData.proficient.title}
            subtitle={skillsData.proficient.subtitle}
            direction="right"
          />
          
          <div className="h-px bg-gradient-to-r from-transparent 
            via-violet-500/30 to-transparent my-8" />
          
          <SkillsCategory
            category={skillsData.familiar}
            title={skillsData.familiar.title}
            subtitle={skillsData.familiar.subtitle}
            direction="left"
          />
        </div>

        {/* Certificates Section */}
        <div className="mt-24">
          <div className="mb-8">
            <p className="text-xs uppercase tracking-[0.2em] 
              text-white/50 font-semibold">EDUCATION & CERTIFICATIONS</p>
            <h3 className="mt-3 text-2xl sm:text-3xl font-bold text-white">
              Verified Learning
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
             {certs.map((cert) => (
               <CertificateCard key={cert.id} cert={cert} />
             ))}
          </div>
        </div>
      </div>

      {/* Marquee CSS */}
      <style jsx>{`
        .marquee-row {
          position: relative;
        }

        .marquee-track {
          display: flex;
          gap: 12px;
          will-change: transform;
        }

        .marquee-left {
          animation: marquee-left 40s linear infinite;
        }

        .marquee-right {
          animation: marquee-right 40s linear infinite;
        }

        @keyframes marquee-left {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @keyframes marquee-right {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation: none !important;
            overflow-x: auto;
          }
        }

        /* Smooth scrolling on touch */
        @media (hover: none) {
          .marquee-pill:hover {
            border-color: rgba(168, 85, 247, 0.2);
            background: rgba(168, 85, 247, 0.05);
          }
        }
      `}</style>
    </section>
  );
}
