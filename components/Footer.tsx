export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 mt-20 border-t border-white/5 bg-black px-6 pb-12 pt-16 md:px-10">
      <div className="absolute inset-x-0 top-0 -z-10 h-[400px] bg-[radial-gradient(circle_at_50%_0%,rgba(34,211,238,0.05),transparent_70%)]" />

      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 p-[1px]">
                <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-black text-[10px] font-black tracking-widest text-white">
                  KL
                </div>
              </div>
              <span className="text-xl font-black tracking-tight text-white" style={{ fontFamily: "Syne, sans-serif" }}>
                KHIZAR LODHI
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Flutter and full-stack developer building performant cross-platform products for mobile, desktop, and web with a strong focus on quality shipping.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a
                href="https://linkedin.com/in/khizar-lodhi"
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-white"
              >
                <span className="text-xs font-bold">in</span>
              </a>
              <a
                href="https://github.com/khizar8055"
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-white"
              >
                <span className="text-xs font-bold">gh</span>
              </a>
              <a
                href="mailto:khizarlodhi04@gmail.com"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-white"
              >
                <span className="text-xs font-bold">@</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-white">Navigation</h3>
            <ul className="mt-6 space-y-4">
              {[
                { label: "Selected Work", href: "#work" },
                { label: "Technical Stack", href: "#skills" },
                { label: "Experience", href: "#experience" },
                { label: "About Me", href: "#about" },
              ].map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-slate-400 transition-colors hover:text-cyan-400">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-white">Contact</h3>
            <ul className="mt-6 space-y-4">
              <li>
                <a href="mailto:khizarlodhi04@gmail.com" className="text-sm text-slate-400 transition-colors hover:text-cyan-400">
                  khizarlodhi04@gmail.com
                </a>
              </li>
              <li className="text-sm text-slate-400">
                Abbottabad, KPK, Pakistan
              </li>
              <li className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                <span className="h-1 w-1 animate-pulse rounded-full bg-emerald-400" />
                Available for projects
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-white/5 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-[11px] font-medium tracking-wider text-slate-500 uppercase">
              © {year} Muhammad Khizar Lodhi. All rights reserved.
            </p>
            <p className="text-[11px] font-medium tracking-wider text-slate-500 uppercase">
              Designed & Built with <span className="text-white">Next.js + GSAP</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
