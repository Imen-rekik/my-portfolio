import { ArrowUpRight, CalendarDays, FolderGit2 } from "lucide-react";
import { projects, sectionCopy } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";
import PhotoViewer from "@/components/PhotoViewer";

const Projects = () => (
  <section id="projects" className="relative overflow-hidden bg-secondary/20 py-20">
    <div aria-hidden="true" className="pointer-events-none absolute -left-16 bottom-10 h-72 w-72 rounded-full bg-purple-500/10 blur-3xl" />
    <div className="container relative z-10 mx-auto px-4">
      <SectionHeading {...sectionCopy.projects} />

      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <article
            key={project.title}
            className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card transition duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-glow"
          >
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-primary/10 via-purple-500/5 to-transparent opacity-0 transition group-hover:opacity-100" />
            {project.image && (
              <PhotoViewer
                src={project.image}
                alt={project.imageAlt ?? `Illustration du projet ${project.title}`}
                loading="lazy"
                className="relative z-10"
                imageClassName="aspect-video w-full object-cover"
              />
            )}
            <div className="relative z-10 flex h-full flex-col p-6">
              <div className="mb-4 flex items-start justify-between gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                  <FolderGit2 aria-hidden="true" size={22} />
                </span>
                <span className="text-sm font-bold tracking-widest text-primary/80">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="text-xl font-semibold leading-snug transition group-hover:text-primary">
                {project.title}
              </h3>
              <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-primary">
                <CalendarDays aria-hidden="true" size={15} />
                {project.period}
              </p>
              <div className="mt-3 flex-1 space-y-3 leading-relaxed text-muted-foreground">
                {project.description.split("\n\n").map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.methods.map((method) => (
                  <li
                    key={method}
                    className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs text-primary"
                  >
                    {method}
                  </li>
                ))}
              </ul>
              {project.repository && (
                <div className="mt-6 border-t border-border/70 pt-4">
                  <a
                    href={project.repository}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-primary transition hover:text-purple-300"
                  >
                    Voir le dépôt GitHub <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
