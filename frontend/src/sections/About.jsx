
import {
  Code2,
  GraduationCap,
  Rocket,
  ArrowUpRight,
} from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Frontend Development",
    description:
      "Building responsive interfaces with React, JavaScript, and Tailwind CSS.",
  },
  {
    icon: GraduationCap,
    title: "Academic Background",
    description:
      "M.Sc. Mathematics, bringing analytical thinking and problem-solving skills.",
  },
  {
    icon: Rocket,
    title: "Always Learning",
    description:
      "Expanding my skills toward full-stack development with Node.js, Express, and MongoDB.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#090e1d] px-5 py-24 sm:px-8 lg:px-12"
    >
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            Get to know me
          </p>

          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            About <span className="text-blue-400">Me.</span>
          </h2>

          <p className="mt-5 leading-8 text-slate-400">
            A curious developer who enjoys turning ideas into useful,
            interactive web experiences.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          {/* Introduction card */}
          <div className="rounded-3xl border border-white/10 bg-white/3 p-7 transition duration-300 hover:border-blue-400/30 sm:p-9">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-400">
              <Code2 size={24} />
            </div>

            <h3 className="text-2xl font-semibold text-white">
              Turning ideas into experiences
            </h3>

            <div className="mt-5 space-y-4 leading-8 text-slate-400">
              <p>
                Hi, I'm Karthik, a frontend developer focused on creating
                clean, responsive, and user-friendly websites.
              </p>

              <p>
                My background in M.Sc. Mathematics has helped me develop
                a structured approach to analytical thinking and
                problem-solving. I enjoy applying that mindset to
                programming and web development.
              </p>

              <p>
                I'm strengthening my skills in React and modern frontend
                tools while learning the MERN Stack to build complete
                web applications, from user interfaces to backend APIs
                and databases.
              </p>
            </div>

            <a
              href="#projects"
              className="group mt-8 inline-flex items-center gap-2 font-semibold text-blue-400 transition hover:text-cyan-300"
            >
              Explore my projects
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>

          {/* Highlight cards */}
          <div className="grid gap-5 sm:grid-cols-2">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className={`group rounded-2xl border border-white/10 bg-[#0d1427]/80 p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-blue-500/4 ${
                    index === 2 ? "sm:col-span-2" : ""
                  }`}
                >
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition duration-300 group-hover:bg-blue-500/20 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.12)]">
                    <Icon size={22} />
                  </div>

                  <h3 className="text-lg font-semibold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
