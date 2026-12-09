
import {
  ArrowUp,
  Heart,
  ArrowUpRight,
} from "lucide-react";
import{SiGithub} from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const jobTitles = [
  "Frontend Developer",
  "Backend Developer",
  "MERN Stack Developer",
  "Full Stack Developer",
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#070b18] px-6 pt-12 pb-6">
      {/* Decorative glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-40 w-80 -translate-x-1/2 rounded-full bg-blue-600/10 blur-[80px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Main footer content */}
        <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-3"
              aria-label="Back to homepage"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/10 text-xl font-bold text-blue-400 transition duration-300 hover:rotate-6 hover:bg-blue-500/20">
                K
              </span>

              <span className="text-xl font-bold tracking-wide text-white">
                Karthik<span className="text-blue-400">.</span>T
              </span>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
            <div className="h-[1.5em] overflow-hidden">
              <div className="job-title-slider">
                {jobTitles.map((title) => (
                  <div
                    key={title}
                    className="flex h-[1.5em] items-center bg-linear-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent"
                  >
                    {title}
                  </div>
                ))}
              </div>
            </div>
            Passionate about building clean, responsive, and user-friendly web experiences.
            </p>

            <p className="mt-3 text-sm text-slate-500">
              Always learning. Always building.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-white">
              Quick Links
            </h3>

            <nav aria-label="Footer navigation">
              <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-1 text-sm text-slate-400 transition-colors duration-300 hover:text-blue-400"
                    >
                      <span>{link.name}</span>
                      <ArrowUpRight
                        size={13}
                        className="opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Social links */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-white">
              Connect With Me
            </h3>

            <p className="mb-5 text-sm leading-6 text-slate-400">
              Have an idea or opportunity? Let's connect and build something
              meaningful.
            </p>

            <div className="flex gap-3">
              <a
                href="https://github.com/Karthikthangadurai"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition duration-300 hover:-translate-y-1 hover:border-blue-400/50 hover:bg-blue-500/10 hover:text-blue-400"
              >
                <SiGithub size={19} />
              </a>

              <a
                href="https://www.linkedin.com/in/karthikthangadurai/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition duration-300 hover:-translate-y-1 hover:border-blue-400/50 hover:bg-blue-500/10 hover:text-blue-400"
              >
                <FaLinkedin size={19} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs leading-6 text-slate-500">
            © {currentYear} Karthik. All rights reserved.
          </p>

          <p className="flex items-center gap-1.5 text-xs text-slate-500">
            Built with
            <Heart size={13} className="fill-blue-400 text-blue-400" />
            using React.js + Vite & Tailwind CSS
          </p>

          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition duration-300 hover:-translate-y-1 hover:border-blue-400/50 hover:bg-blue-500/10 hover:text-blue-400"
          >
            <ArrowUp size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
