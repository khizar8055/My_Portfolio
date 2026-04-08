"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Project = {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  category: "mobile" | "web" | "desktop" | "design" | "mobile-desktop";
  year: number;
  color: {
    accent: string;
    bgA: string;
    bgB: string;
  };
};

const projects: Project[] = [
  {
    id: "qr-toll",
    title: "QR Toll Plaza System",
    description: "Automated toll platform with QR scanning, ANPR support, GPS tracking, and E-Challan operations.",
    technologies: ["Flutter", "OpenCV", "TensorFlow", "Node.js", "Firebase", "Google Maps"],
    category: "mobile-desktop",
    year: 2026,
    color: { accent: "#6366f1", bgA: "hsl(228 70% 18%)", bgB: "hsl(218 74% 10%)" },
  },
  {
    id: "mealgo",
    title: "MealGo",
    description: "Full-stack delivery ecosystem unifying customer, shop owner, and rider workflows across mobile, desktop, and web.",
    technologies: ["Flutter", "Supabase", "Riverpod", "PostgreSQL"],
    category: "mobile-desktop",
    year: 2025,
    color: { accent: "#f97316", bgA: "hsl(28 76% 17%)", bgB: "hsl(19 76% 9%)" },
  },
  {
    id: "nexus-ai",
    title: "Nexus (Guardian AI)",
    description: "Discipline and health tracker with AI chat, computer vision food analysis, smartwatch sync, and smart reminders.",
    technologies: ["Flutter", "Firebase", "AI", "BLE"],
    category: "mobile",
    year: 2025,
    color: { accent: "#10b981", bgA: "hsl(160 68% 17%)", bgB: "hsl(165 70% 8%)" },
  },
  {
    id: "aura-health",
    title: "Aura Health",
    description: "Multi-role healthcare platform with PMDC-verified doctors, dual-mode AI symptom checking, real-time chat, and analytics.",
    technologies: ["Flutter", "Firebase", "Flask", "scikit-learn"],
    category: "mobile-desktop",
    year: 2025,
    color: { accent: "#ec4899", bgA: "hsl(335 64% 17%)", bgB: "hsl(332 72% 8%)" },
  },
];

const extraProjects: Project[] = [
  {
    id: "echo-companion",
    title: "Echo Companion",
    description: "Emotion-focused support app inspired by cinematic sci-fi mood systems for reflective interactions and wellbeing continuity.",
    technologies: ["Flutter", "AI", "Emotion UX", "Realtime"],
    category: "mobile",
    year: 2026,
    color: { accent: "#38bdf8", bgA: "hsl(210 38% 16%)", bgB: "hsl(220 30% 8%)" },
  },
  {
    id: "reminder-pro",
    title: "Reminder Pro",
    description: "Voice-first reminder app where users hear their own notes at schedule time with additional planning and productivity tools.",
    technologies: ["Flutter", "Voice", "Notifications", "Scheduling"],
    category: "mobile",
    year: 2026,
    color: { accent: "#14b8a6", bgA: "hsl(183 66% 14%)", bgB: "hsl(192 62% 8%)" },
  },
];

const categoryLabel: Record<Project["category"], string> = {
  mobile: "Mobile",
  web: "Web",
  desktop: "Desktop",
  design: "Design",
  "mobile-desktop": "Mobile + Desktop",
};

function RippleTag({ label, color }: { label: string; color: string }) {
  return (
    <span
      className="tag-ripple relative overflow-hidden rounded-lg border px-2.5 py-1 text-[10px] font-semibold md:text-xs"
      style={{
        color,
        borderColor: `${color}44`,
        backgroundColor: `${color}16`,
      }}
      onMouseEnter={(event) => {
        const target = event.currentTarget;
        const ripple = document.createElement("span");
        const rect = target.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);

        ripple.style.position = "absolute";
        ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
        ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.borderRadius = "9999px";
        ripple.style.pointerEvents = "none";
        ripple.style.background = `radial-gradient(circle, ${color}66, transparent 68%)`;

        target.appendChild(ripple);

        gsap.fromTo(
          ripple,
          { scale: 0.3, opacity: 0.65 },
          {
            scale: 2.1,
            opacity: 0,
            duration: 0.55,
            ease: "power2.out",
            onComplete: () => {
              ripple.remove();
            },
          },
        );
      }}
    >
      {label}
    </span>
  );
}

function ProjectTitle({ title }: { title: string }) {
  return (
    <h3 className="flex flex-wrap gap-x-[0.22em] text-2xl font-black leading-tight text-white md:text-4xl" style={{ fontFamily: "Syne, sans-serif" }}>
      {title.split(" ").map((word, index) => (
        <span key={`${word}-${index}`} data-title-char className="inline-block overflow-hidden">
          <span className="title-char-inner inline-block">{word}</span>
        </span>
      ))}
    </h3>
  );
}

function DeviceMockup({ project }: { project: Project }) {
  return (
    <div className="pointer-events-none relative h-[270px] w-[320px]">
      <div className="absolute right-2 top-0 h-[250px] w-[120px] rounded-[1.7rem] border border-white/20 bg-slate-950/90 p-2 shadow-[0_18px_35px_rgba(0,0,0,0.45)]">
        <div className="h-full rounded-[1.1rem]" style={{ background: `linear-gradient(180deg, ${project.color.accent}66, rgba(0,0,0,0.88))` }} />
      </div>
      <div className="absolute left-6 top-9 h-[170px] w-[230px] rounded-xl border border-white/20 bg-black/55 p-2 shadow-[0_20px_35px_rgba(0,0,0,0.4)]">
        <div className="h-full rounded-lg" style={{ background: `linear-gradient(135deg, ${project.color.accent}44, rgba(8,14,22,0.95))` }} />
      </div>
      <div className="absolute left-0 top-20 h-[140px] w-[88px] rounded-2xl border border-white/20 bg-black/60 p-2 shadow-[0_14px_28px_rgba(0,0,0,0.38)]">
        <div className="h-full rounded-xl" style={{ background: `linear-gradient(135deg, ${project.color.accent}4f, rgba(3,8,13,0.95))` }} />
      </div>
    </div>
  );
}

/* ─── Mobile Project Card ─── */
function MobileProjectCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!cardRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 40, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          delay: index * 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 88%",
            once: true,
          },
        },
      );
    }, cardRef);
    return () => ctx.revert();
  }, [index]);

  return (
    <article
      ref={cardRef}
      className="mobile-project-card relative overflow-hidden rounded-2xl border border-white/12"
      style={{
        background: `linear-gradient(150deg, ${project.color.bgA} 0%, ${project.color.bgB} 100%)`,
        boxShadow: `0 16px 48px rgba(0,0,0,0.45), 0 0 32px ${project.color.accent}12`,
      }}
    >
      {/* Gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(120deg, rgba(255,255,255,0.06), transparent 35%, ${project.color.accent}10 52%, transparent 72%)`,
          mixBlendMode: "screen",
        }}
      />

      {/* Mini device mockup for mobile */}
      <div className="relative flex items-center justify-center pt-6 pb-2 px-4">
        <div className="relative flex items-center gap-3">
          {/* Phone mockup */}
          <div className="h-[100px] w-[52px] rounded-xl border border-white/15 bg-black/50 p-1 shadow-lg">
            <div className="h-full w-full rounded-lg" style={{ background: `linear-gradient(180deg, ${project.color.accent}55, rgba(0,0,0,0.85))` }} />
          </div>
          {/* Desktop mockup */}
          {(project.category === "mobile-desktop" || project.category === "web" || project.category === "desktop") && (
            <div className="h-[78px] w-[110px] rounded-lg border border-white/15 bg-black/50 p-1 shadow-lg">
              <div className="h-full w-full rounded-md" style={{ background: `linear-gradient(135deg, ${project.color.accent}40, rgba(0,0,0,0.9))` }} />
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 px-5 pb-5 pt-3 space-y-3">
        <p
          className="inline-flex rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em]"
          style={{
            color: project.color.accent,
            borderColor: `${project.color.accent}55`,
            backgroundColor: `${project.color.accent}14`,
          }}
        >
          {categoryLabel[project.category]} • {project.year}
        </p>

        <h3 className="text-xl font-black text-white" style={{ fontFamily: "Syne, sans-serif" }}>
          {project.title}
        </h3>

        <p className="text-sm leading-relaxed text-slate-200/80">{project.description}</p>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.technologies.map((tech) => (
            <RippleTag key={tech} label={tech} color={project.color.accent} />
          ))}
        </div>

        <div className="pt-2">
          <Link
            href={`/projects/${project.id}`}
            className="group/btn relative z-10 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:brightness-110 active:scale-95 overflow-hidden"
            style={{ backgroundColor: project.color.accent }}
          >
            <span className="relative z-10 flex items-center gap-2">
              View Project
              <span className="transition-transform duration-300 group-hover/btn:translate-x-1">→</span>
            </span>
            <div className="absolute inset-0 bg-white/10 opacity-0 transition-opacity duration-300 group-hover/btn:opacity-100" />
          </Link>
        </div>
      </div>
    </article>
  );
}

/* ─── Desktop Deck Card ─── */
function DeckCard({
  project,
  index,
  register,
}: {
  project: Project;
  index: number;
  register: (el: HTMLDivElement | null, index: number) => void;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  return (
    <article className="absolute inset-0 flex items-center justify-center px-4 md:px-6">
      <div
        ref={(el) => {
          ref.current = el;
          register(el, index);
        }}
        data-deck-card
        className="deck-card relative w-full max-w-6xl overflow-hidden rounded-2xl border border-white/15 md:rounded-3xl"
        style={{
          background: `linear-gradient(150deg, ${project.color.bgA} 0%, ${project.color.bgB} 100%)`,
          boxShadow: `0 26px 70px rgba(0,0,0,0.5), 0 0 48px ${project.color.accent}18`,
          transformStyle: "preserve-3d",
          willChange: "transform, opacity",
        }}
        onMouseMove={(event) => {
          if (!ref.current) {
            return;
          }

          const rect = ref.current.getBoundingClientRect();
          const normX = (event.clientX - rect.left) / rect.width - 0.5;
          const normY = (event.clientY - rect.top) / rect.height - 0.5;

          gsap.to(ref.current, {
            rotationY: normX * 8,
            rotationX: -normY * 8,
            transformPerspective: 1400,
            duration: 0.24,
            ease: "power2.out",
            overwrite: "auto",
          });
        }}
        onMouseLeave={() => {
          if (!ref.current) {
            return;
          }

          gsap.to(ref.current, {
            rotationX: 0,
            rotationY: 0,
            duration: 0.45,
            ease: "power3.out",
            overwrite: "auto",
          });
        }}
      >
        <div className="gradient-border absolute inset-0 rounded-2xl md:rounded-3xl" aria-hidden="true" />
        <div className="holo-overlay absolute inset-0" aria-hidden="true" />

        <div className="relative z-10 grid min-h-[300px] grid-cols-1 items-center gap-5 px-4 py-5 sm:min-h-[360px] sm:gap-7 sm:px-5 sm:py-7 md:min-h-[430px] md:px-10 md:py-9 lg:grid-cols-2 lg:gap-10">
          <div data-card-content className="space-y-4 md:space-y-5">
            <p
              className="inline-flex rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em]"
              style={{
                color: project.color.accent,
                borderColor: `${project.color.accent}55`,
                backgroundColor: `${project.color.accent}14`,
              }}
            >
              {categoryLabel[project.category]} • {project.year}
            </p>

            <ProjectTitle title={project.title} />

            <p className="max-w-2xl text-sm leading-relaxed text-slate-200/85 md:text-base">{project.description}</p>

            <div className="flex flex-wrap gap-2 pt-1">
              {project.technologies.map((tech) => (
                <RippleTag key={tech} label={tech} color={project.color.accent} />
              ))}
            </div>

            <div className="pt-2">
              <Link
                href={`/projects/${project.id}`}
                className="magnetic-btn inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white md:px-7"
                style={{ backgroundColor: project.color.accent }}
                onMouseMove={(event) => {
                  const target = event.currentTarget;
                  const rect = target.getBoundingClientRect();
                  const x = event.clientX - rect.left - rect.width / 2;
                  const y = event.clientY - rect.top - rect.height / 2;

                  gsap.to(target, {
                    x: x * 0.18,
                    y: y * 0.2,
                    duration: 0.2,
                    ease: "power2.out",
                    overwrite: "auto",
                  });
                }}
                onMouseLeave={(event) => {
                  gsap.to(event.currentTarget, {
                    x: 0,
                    y: 0,
                    duration: 0.35,
                    ease: "power3.out",
                    overwrite: "auto",
                  });
                }}
              >
                View Project
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="hidden items-center justify-center lg:flex">
            <DeviceMockup project={project} />
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  const containerRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLDivElement | null>(null);
  const deckRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const allProjectsRef = useRef<HTMLDivElement | null>(null);
  const cardElsRef = useRef<Array<HTMLDivElement | null>>([]);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const allProjects = useMemo(() => [...projects, ...extraProjects], []);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile, { passive: true });
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const registerCard = (el: HTMLDivElement | null, index: number) => {
    cardElsRef.current[index] = el;
  };

  useEffect(() => {
    if (!containerRef.current || isMobile) {
      return;
    }

    const ctx = gsap.context(() => {
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current.querySelectorAll("[data-heading-animate]"),
          { opacity: 0, y: -16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: headingRef.current,
              start: "top 75%",
              once: true,
            },
          },
        );
      }

      const cards = cardElsRef.current.filter(Boolean) as HTMLDivElement[];
      if (cards.length && deckRef.current && stageRef.current) {
        cards.forEach((card, idx) => {
          gsap.set(card, {
            yPercent: idx === 0 ? 0 : 220,
            scale: idx === 0 ? 1 : 0.98,
            opacity: 1,
            rotateY: idx === 0 ? 0 : 18,
            filter: idx === 0 ? "blur(0px)" : "blur(1px)",
          });

          const titleChars = card.querySelectorAll("[data-title-char] .title-char-inner");
          gsap.set(titleChars, { yPercent: idx === 0 ? 0 : 120, opacity: idx === 0 ? 1 : 0 });

          const content = card.querySelector("[data-card-content]");
          gsap.set(content, { opacity: idx === 0 ? 1 : 0, y: idx === 0 ? 0 : 24 });
          card.style.pointerEvents = idx === 0 ? "auto" : "none";
          card.style.zIndex = String(100 + (cards.length - idx));
        });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: deckRef.current,
            start: "top top+=108",
            end: `+=${Math.max(cards.length - 1, 1) * window.innerHeight * 1.2}`,
            scrub: 1,
            pin: stageRef.current,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        for (let i = 1; i < cards.length; i += 1) {
          const prev = cards[i - 1];
          const curr = cards[i];
          const prevContent = prev.querySelector("[data-card-content]");
          const currContent = curr.querySelector("[data-card-content]");
          const currChars = curr.querySelectorAll("[data-title-char] .title-char-inner");

          timeline.set(
            curr,
            {
              zIndex: 200 + i,
              pointerEvents: "auto",
            },
            i - 1 + 0.84,
          );

          timeline.set(
            prev,
            {
              pointerEvents: "none",
            },
            i - 1 + 0.84,
          );

          timeline.to(
            prev,
            {
              scale: 0.92,
              y: 24,
              opacity: 0.72,
              rotateY: -8,
              filter: "blur(2px)",
              duration: 1,
              ease: "power2.inOut",
            },
            i - 1,
          );

          timeline.to(
            curr,
            {
              yPercent: 0,
              scale: 1,
              opacity: 1,
              rotateY: 0,
              filter: "blur(0px)",
              duration: 1.2,
              ease: "power3.out",
            },
            i - 1,
          );

          if (prevContent) {
            timeline.to(
              prevContent,
              {
                opacity: 0,
                y: -10,
                duration: 0.4,
                ease: "power2.out",
              },
              i - 1,
            );
          }

          if (currContent) {
            timeline.to(
              currContent,
              {
                opacity: 1,
                y: 0,
                duration: 0.42,
                ease: "power2.out",
              },
              i - 1 + 0.4,
            );
          }

          timeline.to(
            currChars,
            {
              yPercent: 0,
              opacity: 1,
              stagger: 0.04,
              duration: 0.42,
              ease: "power3.out",
            },
            i - 1 + 0.44,
          );
        }
      }
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, [isMobile]);

  useEffect(() => {
    if (!showAllProjects || !allProjectsRef.current) {
      return;
    }

    const nodes = Array.from(allProjectsRef.current.querySelectorAll("[data-all-project-card]"));
    if (!nodes.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.to(entry.target, {
              opacity: 1,
              y: 0,
              duration: 0.45,
              ease: "power2.out",
              overwrite: true,
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    nodes.forEach((node, index) => {
      gsap.set(node, { opacity: 0, y: 24 + index * 2 });
      observer.observe(node);
    });

    return () => {
      observer.disconnect();
    };
  }, [showAllProjects]);

  return (
    <section id="work" ref={containerRef} className="relative w-full overflow-hidden bg-[#03080d] pb-14">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(1000px 550px at 50% -10%, rgba(6,182,212,0.13), transparent 56%), radial-gradient(1100px 520px at 100% 100%, rgba(236,72,153,0.1), transparent 58%)",
        }}
      />

      <div ref={headingRef} className={`${isMobile ? 'relative' : 'sticky top-0 z-40'} px-4 sm:px-4 py-5 sm:py-6 backdrop-blur-sm md:px-6 md:py-8`}>
        <div className="mx-auto max-w-6xl">
          <p data-heading-animate className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300/85">
            Portfolio
          </p>
          <h2
            data-heading-animate
            className="mt-2 text-2xl sm:text-3xl font-black leading-tight text-white md:text-5xl"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            Featured Projects{isMobile ? "" : " Deck"}
          </h2>
          <p data-heading-animate className="mt-2 max-w-2xl text-xs sm:text-sm text-slate-300/85">
            {isMobile
              ? "Swipe through my featured projects — each built with care and shipped to production."
              : "Scroll through a stacked project presentation with interactive glass cards and depth-driven motion."}
          </p>
        </div>
      </div>

      {/* ─── Mobile: Vertical scrollable cards ─── */}
      {isMobile && (
        <div className="px-4 pb-4 space-y-5">
          {projects.map((project, index) => (
            <MobileProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      )}

      {/* ─── Desktop: Stacked deck animation ─── */}
      {!isMobile && (
        <div ref={deckRef} className="relative">
          <div ref={stageRef} className="relative h-[calc(100vh-96px)] overflow-hidden bg-[#03080d] md:h-[calc(100vh-112px)]">
            <div className="absolute inset-0">
              {projects.map((project, index) => (
                <DeckCard key={project.id} project={project} index={index} register={registerCard} />
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="relative px-4 pt-8 md:px-6">
        <div className="mx-auto flex max-w-6xl justify-center">
          <button
            type="button"
            onClick={() => {
              setShowAllProjects((prev) => {
                const next = !prev;
                if (next) {
                  requestAnimationFrame(() => {
                    allProjectsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                  });
                }
                return next;
              });
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/[0.1] active:scale-95"
            aria-expanded={showAllProjects}
            aria-controls="all-projects-grid"
          >
            {showAllProjects ? "Hide All Projects" : "View All Projects"}
            <span>{showAllProjects ? "↑" : "↓"}</span>
          </button>
        </div>
      </div>

      {showAllProjects ? (
        <div id="all-projects-grid" ref={allProjectsRef} className="relative px-4 pt-10 md:px-6">
          <div className="mx-auto max-w-6xl">
            <h3 className="text-2xl font-black text-white" style={{ fontFamily: "Syne, sans-serif" }}>
              All Projects
            </h3>
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              {allProjects.map((project) => (
                <article
                  key={project.id}
                  data-all-project-card
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm md:p-6"
                >
                  <p
                    className="inline-flex rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em]"
                    style={{
                      color: project.color.accent,
                      borderColor: `${project.color.accent}52`,
                      backgroundColor: `${project.color.accent}15`,
                    }}
                  >
                    {categoryLabel[project.category]} • {project.year}
                  </p>

                  <h4 className="mt-3 text-lg font-black text-white" style={{ fontFamily: "Syne, sans-serif" }}>
                    {project.title}
                  </h4>

                  <p className="mt-2 text-sm leading-relaxed text-slate-300/85">{project.description}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <RippleTag key={`${project.id}-${tech}`} label={tech} color={project.color.accent} />
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      <div className="relative px-4 pt-12 text-center md:px-6 md:pt-16">
        <div className="mx-auto max-w-2xl rounded-2xl border border-cyan-400/20 bg-cyan-400/5 px-6 py-8">
          <h3 className="text-2xl font-black text-white" style={{ fontFamily: "Syne, sans-serif" }}>
            Explore More On GitHub
          </h3>
          <p className="mt-2 text-sm text-slate-300/85">Code samples, architecture details, and additional experiments are available in public repositories.</p>
          <a
            href="https://github.com/khizar8055"
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-xl border border-cyan-300/45 bg-cyan-300/10 px-6 py-3 text-sm font-semibold text-cyan-100 transition-all hover:bg-cyan-300/20 active:scale-95"
          >
            Visit GitHub
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <style jsx>{`
        .deck-card {
          backdrop-filter: blur(20px);
          transform: translate3d(0, 0, 0);
        }

        .gradient-border {
          padding: 1px;
          background: linear-gradient(120deg, rgba(255, 255, 255, 0.25), transparent, rgba(255, 255, 255, 0.22));
          mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          mask-composite: exclude;
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          animation: rotateBorder 8s linear infinite;
        }

        .holo-overlay {
          background:
            linear-gradient(120deg, rgba(255, 255, 255, 0.06), transparent 35%, rgba(6, 182, 212, 0.08) 52%, transparent 72%),
            radial-gradient(600px 220px at 0% 100%, rgba(255, 255, 255, 0.08), transparent 60%);
          mix-blend-mode: screen;
          pointer-events: none;
        }

        .title-char-inner {
          transform: translateY(0%);
        }

        .magnetic-btn {
          box-shadow: 0 14px 28px rgba(0, 0, 0, 0.34);
          transition: box-shadow 0.3s ease;
        }

        .magnetic-btn:hover {
          box-shadow: 0 20px 38px rgba(0, 0, 0, 0.42);
        }

        .mobile-project-card {
          transform: translate3d(0, 0, 0);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .mobile-project-card:active {
          transform: translate3d(0, -2px, 0) scale(0.99);
        }

        @keyframes rotateBorder {
          0% {
            filter: hue-rotate(0deg);
          }
          100% {
            filter: hue-rotate(360deg);
          }
        }
      `}</style>
    </section>
  );
}
