import { useState } from "react";
import { ExternalLink, FolderCode } from "lucide-react";
import { SiGithub } from "react-icons/si";

import TMDB from "../assets/projects/TMDB.png";
import WeatherReport from "../assets/projects/WeatherReport.png";
import Login from "../assets/projects/Login.png";
import Portfolio from "../assets/projects/Portfolio.png";
import SkillTracker from "../assets/projects/SkillTracker.png";
import BulkMail from "../assets/projects/BulkMail.png";
import Greenden from "../assets/projects/Greenden.png";
import Nostra from "../assets/projects/Nostra.png";
import Udemy from "../assets/projects/Udemy.png";
import Tripadvisor from "../assets/projects/Tripadvisor.png";
import Flipkart from "../assets/projects/Flipkart.png";

const projects = [
  {
    title: "Personal Portfolio Website",
    category: "Frontend Development",
    description:
      "A personal developer portfolio showcasing my technical skills, projects, education, and experience through a responsive and modern design.",
    image: Portfolio,
    imageAlt: "Personal developer portfolio website screenshot",
    technologies: ["React.js", "Vite", "Tailwind CSS", "JavaScript"],
    github: "https://github.com/Karthikthangadurai/Portfolio-react",
    demo: "https://portfolio-react-delta-sandy.vercel.app/",
    featured: true,
  },
  {
    title: "Full Stack Login Application",
    category: "Full Stack Development",
    description:
      "A full-stack authentication application with a React frontend and Node.js backend, featuring user login, registration, navigation, and API integration.",
    image: Login,
    imageAlt: "Full Stack Login Application screenshot",
    technologies: [
      "React.js",
      "Vite",
      "React Router DOM",
      "Axios",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
    ],
    github: "https://github.com/Karthikthangadurai/Loginwebsite-react",
    demo: "https://loginwebsite-react-frontend.onrender.com/",
    featured: false,
  },
  {
    title: "BulkMail - Bulk Email Sender",
    category: "MERN Stack Development",
    description:
      "A full-stack bulk email sender application that allows users to compose emails, upload Excel files containing multiple recipient addresses, and send bulk emails with real-time success and failure status.",
    image: BulkMail,
    imageAlt: "BulkMail Sender application screenshot",
    technologies: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    github: "https://github.com/Karthikthangadurai/Bulkmail-website",
    demo: "https://bulkmail-website-frontend.onrender.com/",
    featured: false,
  },
  {
    title: "Developer Skill Tracker",
    category: "Web Development",
    description:
      "A skill-tracking dashboard that helps developers organize technical skills, monitor learning progress, and manage their development goals.",
    image: SkillTracker,
    imageAlt: "Developer Skill Tracker dashboard screenshot",
    technologies: ["HTML5", "CSS3", "Tailwind CSS", "JavaScript"],
    github: "https://github.com/Karthikthangadurai/Developer-Skills-Tracker",
    demo: "https://karthikthangadurai.github.io/Developer-Skills-Tracker/",
    featured: false,
  },
   {
    title: "Flipkart - Online Shopping Website",
    category: "Frontend Development",
    description: "Developed a responsive e-commerce web application replicating Flipkart's core features, including product listings, cart management, and navigation using React.js and modern frontend practices",
    image: Flipkart,
    imageAlt: "Flipkart - Online Shopping Website",
    technologies: [
      "React.js",
      "JavaScript",
      "Tailwind CSS",
      "React Router",
    ],
    github: "https://github.com/Karthikthangadurai/flipkartclone-react",
    demo: "https://flipkartclone-react-k9b6.vercel.app/",
    featured: false,
  },
  {
    title: "TMDB Movie Explorer",
    category: "Frontend Development",
    description:
      "A movie discovery application that allows users to search movies, explore popular titles, filter by genre, and manage their personal watchlist using the TMDB API.",
    image: TMDB,
    imageAlt: "TMDB Movie Explorer movie discovery application",
    technologies: [
      "React.js",
      "JavaScript",
      "Tailwind CSS",
      "TMDB API",
      "React Router",
    ],
    github: "https://github.com/Karthikthangadurai/Moviewebsite-react",
    demo: "https://moviewebsite-react.vercel.app/",
    featured: false,
  },
  {
    title: "Weather Dashboard",
    category: "API Integration",
    description:
      "A responsive weather application that displays real-time weather updates, temperature, humidity, and wind speed using a weather API.",
    image: WeatherReport,
    imageAlt: "Weather Dashboard showing weather information",
    technologies: [
      "React.js",
      "JavaScript",
      "Tailwind CSS",
      "REST API",
      "Axios",
    ],
    github: "https://github.com/Karthikthangadurai/Weatherapp-react",
    demo: "https://weatherapp-react-chi.vercel.app/",
    featured: false,
  },
  {
    title: "Greenden - Plant Store",
    category: "Frontend Development",
    description:
      "A responsive plant shopping website featuring product listings, a clean layout, and an attractive user interface built with modern web technologies.",
    image: Greenden,
    imageAlt: "Greenden plant shopping website screenshot",
    technologies: ["HTML5", "Tailwind CSS", "JavaScript"],
    github: "https://github.com/Karthikthangadurai/Greenden-Tailwind",
    demo: "https://karthikthangadurai.github.io/Greenden-Tailwind/",
    featured: false,
  },
  {
    title: "Nostra - Fashion Shopping Website",
    category: "Frontend Development",
    description:
      "A modern fashion shopping website showcasing clothing collections, product sections, and a responsive interface with interactive features.",
    image: Nostra,
    imageAlt: "Nostra fashion shopping website screenshot",
    technologies: ["HTML5", "CSS3","Tailwind CSS", "JavaScript"],
    github: "https://github.com/Karthikthangadurai/Nostra-Project",
    demo: "https://karthikthangadurai.github.io/Nostra-Project/",
    featured: false,
  },
  {
    title: "Udemy - Online Learning Website",
    category: "Frontend Development",
    description:
      "An online learning platform interface featuring course sections, navigation, and a user-friendly design inspired by modern e-learning websites.",
    image: Udemy,
    imageAlt: "Udemy online learning website screenshot",
    technologies: ["HTML5", "CSS3","Tailwind CSS", "JavaScript"],
    github: "https://github.com/Karthikthangadurai/Udemy-Clone-Project",
    demo: "https://karthikthangadurai.github.io/Udemy-Clone-Project/",
    featured: false,
  },
  {
    title: "Tripadvisor - Travel Website",
    category: "Frontend Development",
    description:
      "A travel-inspired website featuring destination highlights, travel information, and an organized interface built with HTML and CSS.",
    image: Tripadvisor,
    imageAlt: "Tripadvisor travel website screenshot",
    technologies: ["HTML5", "CSS3", "Tailwind CSS"],
    github: "https://github.com/Karthikthangadurai/Tripadvisor-project",
    demo: "https://karthikthangadurai.github.io/Tripadvisor-project/",
    featured: false,
  },
];

// Project Card Component
function ProjectCard({ project }) {
  const [showAllSkills, setShowAllSkills] = useState(false);

  const visibleSkills = showAllSkills
    ? project.technologies
    : project.technologies.slice(0, 3);

  const remainingSkills = project.technologies.length - 3;

  return (
    <article className="group overflow-hidden rounded-2xl border border-white/10 bg-transparent transition duration-300 hover:-translate-y-2 hover:border-blue-400/40 hover:shadow-[0_20px_50px_rgba(37,99,235,0.12)]">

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

        {/* Technology badges - Show only 3 initially */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {visibleSkills.map((technology) => (
            <span
              key={technology}
              className="rounded-lg border border-white/10 bg-white/4 px-2.5 py-1.5 text-xs text-slate-300 transition hover:border-blue-400/30 hover:text-blue-300"
            >
              {technology}
            </span>
          ))}

          {remainingSkills > 0 && (
            <button
              type="button"
              onClick={() =>
                setShowAllSkills((previous) => !previous)
              }
              className="rounded-lg border border-blue-400/30 bg-blue-500/10 px-2.5 py-1.5 text-xs font-semibold text-blue-300 transition hover:bg-blue-500/20"
            >
              {showAllSkills ? "Show Less" : `+${remainingSkills} More`}
            </button>
          )}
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

          {project.demo &&
            project.demo !== "YOUR_LIVE_DEMO_LINK" && (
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

// Main Projects Component
export default function Projects() {
  const [showAllProjects, setShowAllProjects] = useState(false);

  const visibleProjects = showAllProjects
    ? projects
    : projects.slice(0, 3);

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-transparent px-5 py-24 sm:px-8 lg:px-12"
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
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
            />
          ))}
        </div>

        {/* Show More / Show Less Projects */}
        {projects.length > 3 && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() =>
                setShowAllProjects((previous) => !previous)
              }
              className="group inline-flex items-center gap-2 rounded-xl border border-blue-400/30 bg-blue-500/10 px-8 py-3 text-sm font-semibold text-blue-300 transition duration-300 hover:border-blue-400 hover:bg-blue-500 hover:text-white"
            >
              {showAllProjects ? "Show Less" : "Show More"}

              <ExternalLink
                size={16}
                className={`transition-transform duration-300 ${
                  showAllProjects
                    ? "rotate-180"
                    : "group-hover:translate-x-1"
                }`}
              />
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
