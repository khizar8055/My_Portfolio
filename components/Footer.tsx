export default function Footer() {
  return (
    <footer className="px-6 pb-8 pt-12 md:px-10">
      <div className="border-t border-[#111] pb-8 pt-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 md:grid-cols-3">
          <div>
            <p className="text-2xl font-black text-white" style={{ fontFamily: "Syne, sans-serif" }}>
              KL
            </p>
            <p className="mt-1 text-xs text-[#444]">Muhammad Khizar Lodhi</p>
            <p className="text-xs text-[#333]">Flutter & Full-Stack Developer</p>
          </div>

          <nav className="flex items-center justify-center gap-6 text-xs text-[#444]">
            <a href="#work" className="transition-colors duration-200 hover:text-[#888]">
              Work
            </a>
            <a href="#skills" className="transition-colors duration-200 hover:text-[#888]">
              Skills
            </a>
            <a href="#experience" className="transition-colors duration-200 hover:text-[#888]">
              Experience
            </a>
            <a href="#about" className="transition-colors duration-200 hover:text-[#888]">
              About
            </a>
            <a href="#contact" className="transition-colors duration-200 hover:text-[#888]">
              Contact
            </a>
          </nav>

          <div className="md:text-right">
            <p className="text-xs text-green-500">Available for opportunities</p>
            <div className="mt-3 flex items-center justify-start gap-2 md:justify-end">
              <a
                href="https://linkedin.com/in/khizar-lodhi"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#1a1a1a] text-[11px] text-[#666] transition-colors duration-200 hover:border-[#333] hover:text-white"
              >
                in
              </a>
              <a
                href="mailto:khizarlodhi04@gmail.com"
                aria-label="Email"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#1a1a1a] text-[11px] text-[#666] transition-colors duration-200 hover:border-[#333] hover:text-white"
              >
                @
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[#0e0e0e] pt-6">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 text-[10px] tracking-wider text-[#333] md:flex-row">
          <p>© 2025 Muhammad Khizar Lodhi. All rights reserved.</p>
          <p>Built with Next.js · Tailwind · Three.js · GSAP</p>
        </div>
      </div>
    </footer>
  );
}
