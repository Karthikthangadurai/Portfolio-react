import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import karthikProfile from "../assets/karthik profile.jpg";


const jobTitles = [
  "Frontend Developer",
  "Backend Developer",
  "MERN Stack Developer",
  "Full Stack Developer",
];

export default function Hero() {

const [titleIndex, setTitleIndex] = useState(0);
const [displayText, setDisplayText] = useState("");
const [isDeleting, setIsDeleting] = useState(false);

useEffect(() => {
  const currentTitle = jobTitles[titleIndex];

  let speed = isDeleting ? 50 : 100;

  const timer = setTimeout(() => {
    if (!isDeleting) {
      setDisplayText(currentTitle.substring(0, displayText.length + 1));

      if (displayText.length + 1 === currentTitle.length) {
        setTimeout(() => setIsDeleting(true), 1200);
      }
    } else {
      setDisplayText(currentTitle.substring(0, displayText.length - 1));

      if (displayText.length === 1) {
        setIsDeleting(false);
        setTitleIndex((prev) => (prev + 1) % jobTitles.length);
      }
    }
  }, speed);

  return () => clearTimeout(timer);
}, [displayText, isDeleting, titleIndex]);

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[calc(100vh-73px)] items-center overflow-hidden bg-transparent px-5 py-20 sm:px-8 lg:px-12"
    >
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-10 -z-10 h-80 w-80 rounded-full bg-blue-600/15 blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 right-0 -z-10 h-96 w-96 rounded-full bg-indigo-600/15 blur-[130px]"
      />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">

        {/* Left: Introduction */}
        <div className="relative z-10">

          {/* <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/[0.07] px-4 py-2 text-sm text-blue-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-400" />
            </span>
            Welcome to my portfolio
          </div> */}

          <p className="mb-3 text-lg font-medium text-slate-400">
            Hello, I'm
          </p>

          <h1 className="text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
            Karthik
            <span className="text-blue-400">.</span>
            T
          </h1>

          {/* Animated job titles */}
          <div className="mt-4 flex flex-wrap items-center gap-2 text-2xl font-semibold leading-snug text-slate-300 sm:text-3xl">
              <span>I am a</span>

                <span className="bg-linear-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                    {displayText}
                  <span className="typing-cursor text-cyan-300">|</span>
                </span>
          </div>

          <p className="mt-6 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
            I build responsive, user-friendly web experiences using React
            and modern web technologies. I'm continuously learning and
            developing my skills toward full-stack development.
          </p>

          {/* Action buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-blue-500 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-500/20 transition duration-300 hover:-translate-y-1 hover:bg-blue-400 hover:shadow-blue-500/40"
            >
              View Projects
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/3 px-6 py-3.5 font-semibold text-slate-200 transition duration-300 hover:-translate-y-1 hover:border-blue-400/50 hover:text-blue-300"
            >
              Contact Me
            </a>
          </div>

          {/* Social links */}
          <div className="mt-10 flex items-center gap-5">
            <span className="text-sm text-slate-500">
              Find me on
            </span>

            <a
              href="https://github.com/Karthikthangadurai"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-slate-400 transition hover:scale-110 hover:text-blue-400"
            >
              <FaGithub size={22} />
            </a>

            <a
              href="https://www.linkedin.com/in/karthikthangadurai/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-slate-400 transition hover:scale-110 hover:text-blue-400"
            >
              <FaLinkedin size={22} />
            </a>
          </div>
        </div>

        {/* Right: Profile photo and abstract graphic */}
        <div className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center">

          {/* Outer orbit */}
          <div className="absolute inset-[5%] animate-[spin_30s_linear_infinite] rounded-full border border-dashed border-blue-400/20" />

          {/* Middle orbit */}
          <div className="absolute inset-[15%] animate-[spin_22s_linear_infinite_reverse] rounded-full border border-cyan-300/20" />

          {/* Central glowing orb */}
          <div className="absolute h-[48%] w-[48%] animate-pulse rounded-full bg-blue-600/20 blur-3xl" />

          {/* Profile image */}
          <div className="relative h-[48%] w-[48%] overflow-hidden rounded-full border-2 border-blue-300/40 bg-[#101a30] shadow-[0_0_80px_rgba(37,99,235,0.25)] transition duration-500 hover:scale-105 hover:border-cyan-300/70">

            <img
              src={karthikProfile}
              alt="Karthik - Frontend Developer"
              className="h-full w-full object-cover object-center"
            />

            {/* Image overlay */}
            <div className="pointer-events-none absolute inset-0 rounded-full bg-linear-to-tr from-blue-600/20 via-transparent to-cyan-300/10" />
          </div>
          
{/* One-by-One Circular Skills Animation */}
<div className="absolute inset-0 z-20 pointer-events-none">

  {[
    { name: "React.js", color: "text-blue-300 border-blue-400/50" },
    { name: "JavaScript", color: "text-yellow-300 border-yellow-400/50" },
    { name: "HTML5", color: "text-orange-300 border-orange-400/50" },
    { name: "CSS3", color: "text-sky-300 border-sky-400/50" },
    { name: "Tailwind", color: "text-cyan-300 border-cyan-400/50" },
    { name: "Node.js", color: "text-green-300 border-green-400/50" },
    { name: "Express.js", color: "text-gray-300 border-gray-400/50" },
    { name: "MongoDB", color: "text-emerald-300 border-emerald-400/50" },
  ].map((skill, index) => (
    <div
      key={skill.name}
      className="skill-orbit-item"
      style={{
        "--delay": `${index * -3.75}s`,
      }}
    >
      <div
        className={`flex h-7 w-16 items-center justify-center rounded-md border bg-[#101a30] px-1 text-center text-[11px] font-bold shadow-[0_0_20px_rgba(59,130,246,0.25)] ${skill.color}`}
      >
        {skill.name}
      </div>
    </div>
  ))}

</div>

        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 animate-bounce text-slate-500 transition hover:text-blue-400 md:block"
      >
        <ArrowDown size={20} />
      </a>
    </section>
  );
}
