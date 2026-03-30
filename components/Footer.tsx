export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 mt-12 px-6 pb-8 md:px-10">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-28 bg-[radial-gradient(70%_120px_at_50%_100%,rgba(34,211,238,0.08),transparent)]" />

      <div className="mx-auto max-w-7xl rounded-3xl border border-white/12 bg-[linear-gradient(145deg,rgba(11,20,30,0.72),rgba(7,13,20,0.8))] p-6 shadow-[0_24px_70px_rgba(0,0,0,0.4)] backdrop-blur-xl md:p-8">
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-3">
          <div>
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-300/30 bg-cyan-300/10">
              <p className="text-lg font-black tracking-[0.08em] text-cyan-100" style={{ fontFamily: "Syne, sans-serif" }}>
                KL
              </p>
            </div>
            <p className="mt-3 text-sm font-semibold text-slate-100">Muhammad Khizar Lodhi</p>
            <p className="text-xs text-slate-300/80">Flutter & Full-Stack Developer</p>
          </div>

          <nav className="flex flex-wrap items-center justify-start gap-x-5 gap-y-3 text-sm text-slate-300/75 md:justify-center">
            <a href="#work" className="transition-colors duration-200 hover:text-white">
              Work
            </a>
            <a href="#skills" className="transition-colors duration-200 hover:text-white">
              Skills
            </a>
            <a href="#experience" className="transition-colors duration-200 hover:text-white">
              Experience
            </a>
            <a href="#about" className="transition-colors duration-200 hover:text-white">
              About
            </a>
            <a href="#contact" className="transition-colors duration-200 hover:text-white">
              Contact
            </a>
          </nav>

          <div className="md:text-right">
            <p className="text-sm font-medium text-emerald-300">Available for opportunities</p>
            <div className="mt-3 flex items-center justify-start gap-2 md:justify-end">
              <a
                href="https://linkedin.com/in/khizar-lodhi"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-400/35 bg-white/[0.02] text-[12px] text-slate-200/90 transition-colors duration-200 hover:border-cyan-300/70 hover:text-white"
              >
                in
              </a>
              <a
                href="mailto:khizarlodhi04@gmail.com"
                aria-label="Email"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-400/35 bg-white/[0.02] text-[12px] text-slate-200/90 transition-colors duration-200 hover:border-cyan-300/70 hover:text-white"
              >
                @
              </a>
            </div>
          </div>
        </div>

        <div className="mt-7 border-t border-white/10 pt-5">
          <div className="flex flex-col justify-between gap-2 text-[11px] tracking-wide text-slate-300/70 md:flex-row">
            <p>© {year} Muhammad Khizar Lodhi. All rights reserved.</p>
            <p>Built with Next.js · Tailwind · Three.js · GSAP</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
