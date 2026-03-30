"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

class TextScramble {
  el: HTMLElement;
  chars = "!<>-_\\/[]{}—=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  constructor(el: HTMLElement) {
    this.el = el;
  }

  setText(newText: string): Promise<void> {
    const length = newText.length;
    const promise = new Promise<void>((resolve) => {
      let frame = 0;
      const totalFrames = 30;

      const update = () => {
        let output = "";
        let complete = 0;

        for (let i = 0; i < length; i += 1) {
          if (frame >= (i / length) * totalFrames) {
            output += newText[i];
            complete += 1;
          } else {
            output += this.chars[Math.floor(Math.random() * this.chars.length)];
          }
        }

        this.el.textContent = output;

        if (complete < length) {
          frame += 1;
          requestAnimationFrame(update);
        } else {
          resolve();
        }
      };

      requestAnimationFrame(update);
    });

    return promise;
  }
}

type StatCard = {
  value: string;
  label: string;
};

const stats: StatCard[] = [
  { value: "Mar 2025", label: "Professional Start" },
  { value: "4", label: "Core Projects" },
  { value: "2022-2026", label: "BS Computer Science" },
  { value: "Islamabad", label: "Willing to Relocate" },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Karachi",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      };
      setTime(new Intl.DateTimeFormat("en-US", options).format(now));
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!sectionRef.current || !headingRef.current) {
      return;
    }

    const sectionEl = sectionRef.current;
    const scramble = new TextScramble(headingRef.current);

    const ctx = gsap.context(() => {
      const aboutCards = sectionEl.querySelectorAll("[data-about-card]");
      const statCards = sectionEl.querySelectorAll("[data-stat-card]");

      gsap.fromTo(
        aboutCards,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        },
      );

      gsap.fromTo(
        statCards,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            once: true,
          },
        },
      );
    }, sectionRef);

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top 75%",
      once: true,
      onEnter: () => {
        scramble.setText("Building with purpose");
      },
    });

    return () => {
      trigger.kill();
      ctx.revert();
    };
  }, []);

  return (
      <section id="about" ref={sectionRef} className="px-4 sm:px-6 py-20 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-6 sm:gap-8 md:grid-cols-2 md:gap-14">
        <article
          data-about-card
          className="rounded-3xl border border-white/10 bg-[#111111] p-6 transition-shadow duration-300 hover:shadow-[0_0_50px_rgba(99,102,241,0.2)] md:p-8"
        >
          <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-white/55">Developer Snapshot</p>

          <div className="mt-4 sm:mt-6 grid grid-cols-1 gap-3 sm:gap-4 sm:grid-cols-2">
            {stats.map((stat) => (
              <div key={stat.label} data-stat-card className="rounded-lg sm:rounded-2xl border border-white/10 bg-[#0f0f0f] p-3 sm:p-4">
                <p className="bg-gradient-to-r from-[#6366f1] to-[#a855f7] bg-clip-text text-2xl sm:text-3xl font-black text-transparent">{stat.value}</p>
                <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-gray-300">{stat.label}</p>
              </div>
            ))}
          </div>
        </article>

        <article data-about-card className="rounded-2xl sm:rounded-3xl border border-white/10 bg-[#0f0f0f]/80 p-4 sm:p-6 md:p-8">
          <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-white/55">About</p>
          <h2 ref={headingRef} className="mt-2 sm:mt-3 text-2xl sm:text-3xl font-black tracking-tight text-white sm:text-4xl md:text-5xl">
            Building with purpose
          </h2>
          <p className="mt-4 sm:mt-6 max-w-2xl text-xs sm:text-sm leading-relaxed text-gray-300 sm:text-base md:text-lg">
            I am Muhammad Khizar Lodhi, a Flutter-focused Mobile and Web Developer building production-grade cross-platform applications with Dart, Riverpod, Provider, Firebase, Supabase, and REST APIs.
          </p>

          <div className="mt-6 sm:mt-8 rounded-lg sm:rounded-2xl border border-violet-500/20 bg-violet-500/5 p-3 sm:p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-violet-300/80">Live Availability</p>
            <div className="mt-2 sm:mt-4 font-mono text-xs text-[#444]" aria-live="polite">
              PKT - {time}
            </div>
            <div className="mt-1.5 sm:mt-2 text-xs text-[#555]">🌍 Islamabad, Pakistan</div>
          </div>
        </article>
      </div>
    </section>
  );
}
