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
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-black/40 shadow-[0_8px_32px_0_rgba(0,0,0,0.8)] backdrop-blur-[24px]"
          : "bg-transparent backdrop-blur-[2px]"
      }`}
    >
      <div className="absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      
      <nav className="mx-auto flex h-[76px] w-full max-w-7xl items-center justify-between px-6 sm:px-8">
        <Link
          href="/"
          className="group flex select-none items-center gap-3"
          onClick={(event) => {
            event.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
            setMobileMenuOpen(false);
          }}
        >
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 p-[1px] shadow-[0_0_20px_rgba(34,211,238,0.3)] transition-transform duration-300 group-hover:scale-110">
            <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-black text-[10px] font-black tracking-widest text-white">
              KL
            </div>
            <div className="absolute inset-0 rounded-xl bg-cyan-400/20 blur-md opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-black tracking-tight text-white sm:text-base" style={{ fontFamily: "Syne, sans-serif" }}>
              KHIZAR LODHI
            </span>
            <span className="text-[10px] font-bold tracking-[0.2em] text-cyan-400/80 uppercase">Portfolio</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-6 md:flex">
          <ul className="flex items-center gap-1 rounded-2xl border border-white/10 bg-white/[0.04] p-1.5 backdrop-blur-md">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`relative flex min-h-[36px] items-center rounded-xl px-4 text-xs font-bold tracking-widest uppercase transition-all duration-300 ${
                    activeSection === item.href
                      ? "text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToSection(item.href);
                  }}
                >
                  <span className="relative z-10">{item.label}</span>
                  {activeSection === item.href && (
                    <div className="absolute inset-0 rounded-xl bg-white/[0.08] shadow-[inset_0_0_12px_rgba(255,255,255,0.05)]" />
                  )}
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
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-white px-6 py-2.5 text-xs font-black uppercase tracking-widest text-black transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_25px_rgba(255,255,255,0.4)]"
          >
            <span className="relative z-10">Hire Me</span>
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white backdrop-blur-md transition-all duration-300 hover:border-cyan-400/50 hover:bg-cyan-400/10 md:hidden"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          <div className="flex flex-col gap-1.5">
            <span className={`h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${mobileMenuOpen ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${mobileMenuOpen ? "opacity-0" : "opacity-100"}`} />
            <span className={`h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${mobileMenuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
          </div>
        </button>
      </nav>

      {/* Mobile Menu */}
      <div 
        className={`fixed inset-0 top-[76px] z-40 h-[calc(100vh-76px)] w-full overflow-hidden bg-black/60 backdrop-blur-2xl transition-all duration-500 md:hidden ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex h-full flex-col p-6">
          <ul className="flex flex-col gap-3">
            {navItems.map((item, idx) => (
              <li 
                key={item.href}
                className="transition-all duration-500"
                style={{ 
                  transform: mobileMenuOpen ? "translateX(0)" : "translateX(20px)",
                  opacity: mobileMenuOpen ? 1 : 0,
                  transitionDelay: `${idx * 100}ms`
                }}
              >
                <Link
                  href={item.href}
                  className={`flex h-16 items-center justify-between rounded-2xl border px-6 transition-all duration-300 ${
                    activeSection === item.href
                      ? "border-cyan-400/30 bg-cyan-400/10 text-white"
                      : "border-white/5 bg-white/[0.02] text-slate-400"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span className="text-lg font-black tracking-tight uppercase" style={{ fontFamily: "Syne, sans-serif" }}>
                    {item.label}
                  </span>
                  <div className={`h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)] transition-opacity duration-300 ${activeSection === item.href ? "opacity-100" : "opacity-0"}`} />
                </Link>
              </li>
            ))}
          </ul>
          
          <div 
            className="mt-auto pb-12 transition-all duration-500 delay-500"
            style={{ 
              transform: mobileMenuOpen ? "translateY(0)" : "translateY(20px)",
              opacity: mobileMenuOpen ? 1 : 0
            }}
          >
            <Link
              href="#contact"
              className="flex h-16 w-full items-center justify-center rounded-2xl bg-white text-base font-black uppercase tracking-widest text-black shadow-[0_20px_40px_rgba(255,255,255,0.1)] active:scale-95 transition-transform"
              onClick={() => setMobileMenuOpen(false)}
            >
              Let&apos;s Talk
            </Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        .nav-swap {
          min-width: max-content;
        }
      `}</style>
    </header>
  );
}
