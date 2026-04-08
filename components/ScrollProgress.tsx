"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useMemo, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

const sections = [
  { id: "hero", label: "Hero" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Career" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement | null>(null);
  const circleRef = useRef<SVGCircleElement | null>(null);
  const [activeLabel, setActiveLabel] = useState("Hero");

  const radius = 20;
  const circumference = useMemo(() => 2 * Math.PI * radius, []);

  useEffect(() => {
    if (!barRef.current || !circleRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(barRef.current, { scaleX: 0, transformOrigin: "left center" });

      gsap.to(barRef.current, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });

      gsap.fromTo(
        circleRef.current,
        { strokeDashoffset: circumference },
        {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        }
      );
    });

    const observers: IntersectionObserver[] = [];
    sections.forEach((section) => {
      const node = document.getElementById(section.id);
      if (!node) {
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveLabel(section.label);
            }
          });
        },
        { threshold: 0.45 }
      );
      observer.observe(node);
      observers.push(observer);
    });

    return () => {
      ctx.revert();
      observers.forEach((observer) => observer.disconnect());
    };
  }, [circumference]);

  return (
    <>
      {/* Top progress bar - visible on all devices */}
      <div className="pointer-events-none fixed left-0 top-0 z-50 h-[2px] w-full bg-white/10">
        <div
          ref={barRef}
          className="h-full w-full bg-[linear-gradient(90deg,#8b5cf6_0%,#ec4899_100%)]"
        />
      </div>

      {/* Circular indicator - hidden on mobile to prevent overlap */}
      <div className="pointer-events-none fixed bottom-8 right-8 z-[45] hidden md:flex h-12 w-12 items-center justify-center">
        <svg className="h-full w-full -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="24" cy="24" r={radius} fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="2" />
          <circle
            ref={circleRef}
            cx="24"
            cy="24"
            r={radius}
            fill="none"
            stroke="url(#scroll-progress-gradient)"
            strokeWidth="2"
            strokeDasharray={circumference}
            strokeDashoffset={circumference}
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="scroll-progress-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
          </defs>
        </svg>
        <span className="absolute text-[9px] uppercase tracking-[0.18em] text-white/75">{activeLabel}</span>
      </div>
    </>
  );
}
