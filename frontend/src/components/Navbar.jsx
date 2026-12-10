
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#070b18]/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12">

        {/* Logo */}
        <a
          href="#home"
          onClick={closeMenu}
          className="group flex items-center gap-3"
          aria-label="Karthik home"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/10 text-xl font-bold text-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.12)] transition duration-300 group-hover:border-blue-400 group-hover:bg-blue-500/20 group-hover:shadow-[0_0_25px_rgba(59,130,246,0.3)]">
            K
          </span>

          <span className="text-lg font-semibold tracking-wide text-white">
            Karthik<span className="text-blue-400">.</span>T
          </span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative text-sm text-slate-300 transition duration-300 hover:text-blue-400"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop CV button */}
        <a
         href="/Karthik%20Resume.pdf"
          download="Karthik-Resume.pdf"
          className="hidden items-center gap-2 rounded-full border border-blue-400/40 bg-blue-500/10 px-5 py-2.5 text-sm font-medium text-blue-300 transition duration-300 hover:border-blue-400 hover:bg-blue-500 hover:text-white hover:shadow-[0_0_25px_rgba(59,130,246,0.3)] md:inline-flex"
        >
          Download CV
          <ArrowUpRight size={16} />
        </a>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg border border-white/10 p-2 text-slate-200 transition hover:border-blue-400/50 hover:text-blue-400 md:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile navigation */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/10 bg-[#070b18]/95 px-5 py-5 md:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-sm text-slate-300 transition hover:bg-blue-500/10 hover:text-blue-400"
              >
                {link.name}
              </a>
            ))}

            <a
              href="/Karthik%20Resume.pdf"
              download="Karthik-Resume.pdf"
              onClick={closeMenu}
              className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-blue-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-400"
            >
              Download CV
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
