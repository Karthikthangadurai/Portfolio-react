
import {
  Code2,
  GraduationCap,
  Rocket,
  ArrowUpRight,
  BriefcaseBusiness,
} from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Frontend Development",
    description:
      "Building responsive and interactive web applications using React.js, JavaScript, HTML, CSS, and Tailwind CSS.",
  },
  {
    icon: GraduationCap,
    title: "Education & Problem Solving",
    description:
      "M.Sc. Mathematics graduate with analytical thinking, logical reasoning, and problem-solving abilities.",
  },
  {
    icon: Rocket,
    title: "Practical Project Experience",
    description:
      "Developing real-world projects and expanding my full-stack knowledge with Node.js, Express.js, and MongoDB.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Professional Experience",
    description:
      "Previous experience as an Audit Assistant, developing attention to detail, accuracy, and documentation skills.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-transparent px-5 py-24 sm:px-8 lg:px-12"
    >
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-10 h-80 w-80 rounded-full bg-indigo-600/10 blur-[120px]"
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
            A passionate developer focused on building meaningful,
            responsive, and user-friendly web experiences.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">

          {/* Introduction card */}
          <div className="rounded-3xl border border-white/10 bg-white/3 p-7 transition duration-300 hover:border-blue-400/30 sm:p-9">

            {/* Icon */}
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-400">
              <Code2 size={24} />
            </div>

            <h3 className="text-2xl font-semibold text-white">
              Turning ideas into experiences
            </h3>

            {/* About description */}
            <div className="mt-5 space-y-4 leading-8 text-slate-400">

              <p>
                Hi, I'm Karthik, a Junior Frontend Developer
                passionate about building responsive, user-friendly,
                and interactive web applications using React.js,
                JavaScript, and modern web technologies.
              </p>
              
              {/* <p>
                I have hands-on experience developing web projects,
                including a Bulk Email Sender application, Movie
                Explorer, Weather Dashboard, and personal portfolio.
                Through these projects, I've gained practical
                knowledge of frontend development, API integration,
                component-based architecture, and responsive UI design.
              </p>
               */}

              <p>
                I hold an M.Sc. in Mathematics, which has strengthened
                my analytical thinking and problem-solving abilities.
                My previous professional experience as an Audit
                Assistant also helped me develop attention to detail,
                accuracy, and a structured approach to work.
              </p>

              <p>
                Currently, I'm expanding my knowledge of the MERN
                Stack, including Node.js, Express.js, and MongoDB.
                I'm looking for an opportunity as a Junior Frontend
                Developer where I can contribute my skills, learn
                from experienced developers, and grow as a software
                professional.
              </p>

            </div>

            {/* Explore projects link */}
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

            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="group rounded-2xl border border-white/10 bg-[#0d1427]/80 p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-blue-500/4"
                >

                  {/* Highlight icon */}
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition duration-300 group-hover:bg-blue-500/20 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.12)]">
                    <Icon size={22} />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-semibold text-white">
                    {item.title}
                  </h3>

                  {/* Description */}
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
