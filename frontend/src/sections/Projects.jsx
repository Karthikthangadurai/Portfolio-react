
import { ExternalLink, FolderCode } from "lucide-react";
import{SiGithub} from "react-icons/si";

const projects = [
  {
    title: "TMDB Movie Explorer",
    category: "Frontend Application",
    description:
      "A movie discovery application with movie search, popular titles, genre filtering, pagination, and a personal watchlist.",
    image: "/projects/tmdb.png",
    imageAlt: "TMDB Movie Explorer application screenshot",
    technologies: ["React", "JavaScript", "Tailwind CSS", "API"],
    github: "",
    demo: "",
    featured: true,
  },
  {
    title: "Weather Dashboard",
    category: "API Integration",
    description:
      "A weather application that retrieves current weather information from an API and presents it through a clean, responsive interface.",
    image: "/projects/weather.png",
    imageAlt: "Weather Dashboard application screenshot",
    technologies: ["React", "JavaScript", "REST API", "CSS"],
    github: "",
    demo: "",
    featured: false,
  },
  {
    title: "TimeBank",
    category: "Full-Stack Application",
    description:
      "A community platform concept where people can exchange skills and help by contributing time. Designed as a full-stack learning project.",
    image: "/projects/timebank.png",
    imageAlt: "TimeBank application screenshot",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    github: "",
    demo: "",
    featured: false,
  },
];

function ProjectCard({ project }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0b1224] transition duration-300 hover:-translate-y-2 hover:border-blue-400/40 hover:shadow-[0_20px_50px_rgba(37,99,235,0.12)]">

      {/* Project screenshot */}
      <div className="relative aspect-16/10 overflow-hidden bg-[#101a30]">
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
          onError={(event) => {
            event.currentTarget.style.display = "none";
            event.currentTarget.nextElementSibling.style.display = "flex";
          }}
        />

        {/* Fallback if screenshot is missing */}
        <div className="absolute inset-0 hidden items-center justify-center gap-3 bg-linear-to-br from-blue-950 via-[#101a30] to-indigo-950">
          <FolderCode size={30} className="text-blue-400" />
          <span className="text-sm font-medium text-slate-300">
            Add project screenshot
          </span>
        </div>

        <div className="absolute inset-0 bg-linear-to-t from-[#070b18]/60 via-transparent to-transparent opacity-60 transition group-hover:opacity-20" />

        {project.featured && (
          <span className="absolute left-4 top-4 rounded-full border border-blue-300/30 bg-blue-500/20 px-3 py-1 text-xs font-semibold text-blue-200 backdrop-blur-md">
            Featured Project
          </span>
        )}
      </div>

      {/* Project details */}
      <div className="p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-400">
          {project.category}
        </p>

        <h3 className="mt-3 text-xl font-bold text-white transition group-hover:text-blue-300">
          {project.title}
        </h3>

        <p className="mt-3 min-h-21 text-sm leading-7 text-slate-400">
          {project.description}
        </p>

        {/* Technology badges */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-lg border border-white/10 bg-white/4 px-2.5 py-1.5 text-xs text-slate-300 transition hover:border-blue-400/30 hover:text-blue-300"
            >
              {technology}
            </span>
          ))}
        </div>

        {/* Project links */}
        <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/8 pt-5">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-blue-400"
            >
              <SiGithub size={17} />
              Source Code
              <ExternalLink size={13} />
            </a>
          )}

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 transition hover:text-cyan-300"
            >
              Live Demo
              <ExternalLink size={15} />
            </a>
          )}

          {!project.github && !project.demo && (
            <span className="text-xs text-slate-500">
              Project links coming soon
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#090e1d] px-5 py-24 sm:px-8 lg:px-12"
    >
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-40 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-14 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
              My recent work
            </p>

            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Featured <span className="text-blue-400">Projects.</span>
            </h2>

            <p className="mt-5 max-w-xl leading-8 text-slate-400">
              A selection of applications I've built or am developing
              while strengthening my frontend and full-stack skills.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-slate-500">
            <FolderCode size={18} className="text-blue-400" />
            <span>{projects.length} projects</span>
          </div>
        </div>

        {/* Responsive project grid */}
        <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
