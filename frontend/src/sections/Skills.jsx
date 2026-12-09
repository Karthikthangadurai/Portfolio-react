
import {
  Code2,
  Server,
  Database,
  Wrench,
  ArrowUpRight,
} from "lucide-react";

import {
  SiHtml5,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiGit,
  SiGithub,
  SiVite,
  SiVercel,
  SiRender,
  SiCursor,
} from "react-icons/si";

import { GrMysql } from "react-icons/gr";
import { FaCss3Alt } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";

const skillGroups = [
  {
    title: "Frontend",
    subtitle: "Building user interfaces",
    icon: Code2,
    skills: [
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "Vite", icon: SiVite, color: "#A78BFA" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
    ],
  },
  {
    title: "Backend",
    subtitle: "Building server-side logic",
    icon: Server,
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express.js", icon: SiExpress, color: "#D1D5DB" },
      { name: "REST APIs", icon: Code2, color: "#60A5FA" },
    ],
  },
  {
    title: "Database",
    subtitle: "Storing and managing data",
    icon: Database,
    skills: [
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "MySQL", icon: GrMysql, color: "#60A5FA" },
    ],
  },
  {
    title: "Deployment & Tools",
    subtitle: "Development workflow",
    icon: Wrench,
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#F8FAFC" },
      { name: "Vercel", icon: SiVercel, color: "#FFFFFF" },
      { name: "Render", icon: SiRender , color: "#FFFFFF" },
      {
        name: "VS Code",
        icon: VscVscode,
        color: "#007ACC",
      },
      { name: "Cursor", icon: SiCursor, color: "#FFFFFF" },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-transparent px-5 py-24 sm:px-8 lg:px-12"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-40 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            My technical toolkit
          </p>

          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Skills & <span className="text-blue-400">Technologies.</span>
          </h2>

          <p className="mt-5 leading-8 text-slate-400">
            The technologies I use to build responsive interfaces,
            develop applications, and grow as a full-stack developer.
          </p>
        </div>

        {/* Skill category cards */}
        <div className="grid gap-6 sm:grid-cols-2">
          {skillGroups.map((group) => {
            const GroupIcon = group.icon;

            return (
              <article
                key={group.title}
                className="group rounded-2xl border border-white/10 bg-[#0b1224]/80 p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:shadow-[0_12px_40px_rgba(37,99,235,0.08)] sm:p-8"
              >
                {/* Card heading */}
                <div className="mb-7 flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-400 transition duration-300 group-hover:bg-blue-500/20 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.15)]">
                    <GroupIcon size={23} />
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      {group.title}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      {group.subtitle}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={19}
                    className="ml-auto text-slate-600 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-400"
                  />
                </div>

                {/* Individual technology items */}
                <div className="grid grid-cols-2 gap-3">
                  {group.skills.map((skill) => {
                    const SkillIcon = skill.icon;

                    return (
                      <div
                        key={skill.name}
                        className="flex min-w-0 items-center gap-1.5 sm:gap-3 rounded-xl border border-white/[0.07] bg-white/2.5 px-3 py-4 transition duration-300 hover:border-blue-400/30 hover:bg-blue-500/[0.07]"
                      >
                        <SkillIcon
                          size={23}
                          color={skill.color}
                          className="shrink-0 transition-transform duration-300 hover:scale-110"
                          aria-hidden="true"
                        />

                        <span className="text-sm font-medium text-slate-300">
                          {skill.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom note */}
        <div className="mt-12 text-center">
          <p className="text-sm leading-7 text-slate-500">
            Always learning, building projects, and improving my
            development skills.
          </p>
        </div>
      </div>
    </section>
  );
}
