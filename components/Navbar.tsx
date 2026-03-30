"use client";

import gsap from "gsap";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const navItems = [
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const headerRef = useRef<HTMLElement | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("#work");

  const scrollToSection = (href: string) => {
    const section = document.querySelector(href);
    if (!section) {
      return;
    }

    section.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    if (!headerRef.current) {
      return;
    }

    gsap.fromTo(
      headerRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, delay: 2.5, duration: 0.8, ease: "power3.out" }
    );
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter((section): section is Element => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { root: null, rootMargin: "-30% 0px -55% 0px", threshold: 0.15 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      ref={headerRef}
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[rgba(6,10,16,0.86)] shadow-[0_10px_40px_rgba(0,0,0,0.32)] backdrop-blur-[20px]"
          : "bg-[rgba(6,10,16,0.62)] backdrop-blur-[20px]"
      }`}
    >
      <nav className="mx-auto flex h-[72px] w-full max-w-7xl items-center justify-between px-6 sm:px-8">
        <Link
          href="#"
          className="group inline-flex select-none items-center gap-2 sm:gap-3 rounded-lg sm:rounded-xl border border-cyan-300/20 bg-cyan-300/[0.04] px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm font-extrabold tracking-[0.08em] text-white transition-all duration-300 hover:border-cyan-300/50 hover:bg-cyan-300/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/50"
          onClick={(event) => {
            event.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
            setMobileMenuOpen(false);
          }}
          aria-label="Back to top"
        >
          <span className="inline-flex h-6 sm:h-8 w-6 sm:w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.06] text-[10px] sm:text-xs tracking-[0.14em] text-cyan-100 transition-colors duration-300 group-hover:text-white">
            KL
          </span>
          <span className="hidden sm:inline">Muhammad Khizar Lodhi</span>
        </Link>

        <div className="hidden items-center gap-3 md:flex">
          <ul className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-2 py-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`nav-swap group relative inline-flex min-h-[40px] items-center rounded-lg px-3 text-sm font-medium tracking-[0.03em] ${
                    activeSection === item.href
                      ? "text-white"
                      : "text-slate-300/70 hover:text-slate-100"
                  } select-none transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/50`}
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToSection(item.href);
                  }}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute bottom-1 left-3 right-3 h-[1.5px] origin-left rounded-full bg-gradient-to-r from-cyan-300 to-indigo-300 transition-transform duration-300 ${
                      activeSection === item.href ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="#contact"
            onClick={(event) => {
              event.preventDefault();
              scrollToSection("#contact");
            }}
            className="inline-flex min-h-[40px] items-center rounded-xl border border-cyan-300/35 bg-cyan-300/10 px-4 text-sm font-semibold text-cyan-100 transition-all duration-300 hover:border-cyan-300/60 hover:bg-cyan-300/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/50"
          >
            Hire Me
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-white transition-colors duration-300 hover:border-cyan-300/45 hover:text-cyan-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/50 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          <span className="relative block h-5 w-6">
            <span className={`absolute left-0 top-0 h-0.5 w-6 bg-current transition-transform duration-300 ${mobileMenuOpen ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`absolute left-0 top-2 h-0.5 w-6 bg-current transition-opacity duration-300 ${mobileMenuOpen ? "opacity-0" : "opacity-100"}`} />
            <span className={`absolute left-0 top-4 h-0.5 w-6 bg-current transition-transform duration-300 ${mobileMenuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
          </span>
        </button>
      </nav>

      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#060b12]/95 px-6 py-5 backdrop-blur-md md:hidden">
          <ul className="flex flex-col gap-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`block min-h-[48px] rounded-lg border px-4 py-3 text-sm font-medium tracking-wide transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/50 ${
                    activeSection === item.href
                      ? "border-cyan-300/35 bg-cyan-300/10 text-cyan-100"
                      : "border-white/10 text-white/90 hover:border-white/20 hover:bg-white/[0.03]"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="#contact"
            className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center rounded-lg border border-cyan-300/35 bg-cyan-300/10 px-4 text-sm font-semibold text-cyan-100 transition-all duration-300 hover:bg-cyan-300/20"
            onClick={(event) => {
              event.preventDefault();
              setMobileMenuOpen(false);
              scrollToSection("#contact");
            }}
          >
            Start a Project
          </Link>
        </div>
      )}

      <style jsx>{`
        .nav-swap {
          min-width: max-content;
        }
      `}</style>
    </header>
  );
}
