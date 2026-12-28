import { ArrowUpRight, Github } from "lucide-react";
import { profile, projects } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";
import { ProjectVisual } from "./ProjectVisual";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Projects() {
  return (
    <Section
      id="projects"
      index="03"
      label="Projects"
      title="Featured work."
      intro="Two apps that show how I approach mobile development — from architecture decisions to the last screen."
    >
      <div className="space-y-8">
        {projects.map((project, i) => (
          <Reveal key={project.name}>
            <article className="group grid gap-8 rounded-3xl border border-border bg-card p-5 shadow-card transition-colors hover:border-primary/30 sm:p-8 lg:grid-cols-2 lg:gap-12">
              <div className={cn("min-w-0", i % 2 === 1 && "lg:order-2")}>
                <ProjectVisual kind={project.visual} />
              </div>

              <div className="flex min-w-0 flex-col">
                <p className="eyebrow text-primary">
                  {String(i + 1).padStart(2, "0")} · {project.tag}
                </p>
                <h3 className="mt-4 text-3xl font-medium sm:text-4xl">{project.name}</h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">{project.description}</p>

                <div className="mt-6 rounded-2xl border border-border bg-background/60 p-5">
                  <p className="eyebrow text-muted-foreground">My contribution</p>
                  <p className="mt-2 leading-relaxed text-foreground">{project.contribution}</p>
                  <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span
                          className="mt-2 size-1 shrink-0 rounded-full bg-primary"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
                  {project.tech.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-3 lg:mt-auto lg:pt-8">
                  {project.link ? (
                    <a
                      href={project.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                    >
                      {project.link.label}
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  ) : null}
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-full border border-border px-5 text-sm font-semibold transition-colors hover:border-primary/60 hover:text-primary"
                  >
                    <Github className="size-4" aria-hidden="true" />
                    My GitHub
                  </a>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
