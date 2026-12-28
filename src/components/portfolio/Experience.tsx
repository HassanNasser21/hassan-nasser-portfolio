import { GraduationCap } from "lucide-react";
import { education, experience } from "@/lib/portfolio-data";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Experience() {
  return (
    <Section
      id="experience"
      index="04"
      label="Experience"
      title="Where I've worked, taught and learned."
    >
      <ol className="relative ml-1.5 border-l border-border lg:ml-[14rem]">
        {experience.map((item, i) => (
          <li key={`${item.org}-${item.role}`} className="relative pb-12 pl-8 last:pb-0 sm:pl-10">
            <span
              aria-hidden="true"
              className="absolute -left-[5px] top-2 size-[9px] rounded-full bg-primary ring-4 ring-background"
            />
            <Reveal delay={i * 0.04}>
              <p className="eyebrow text-muted-foreground lg:absolute lg:-left-[14rem] lg:top-1 lg:w-[12rem]">
                {item.period}
              </p>
              <h3 className="mt-2 text-2xl font-medium lg:mt-0">{item.role}</h3>
              <p className="mt-1 text-primary">{item.org}</p>
              <ul className="mt-4 max-w-2xl space-y-2.5 text-muted-foreground">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-3 leading-relaxed">
                    <span
                      className="mt-2.5 size-1 shrink-0 rounded-full bg-muted-foreground/60"
                      aria-hidden="true"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal className="mt-16 sm:mt-20">
        <div
          id="education"
          className="grid gap-6 rounded-3xl border border-border bg-card p-6 shadow-card sm:p-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end"
        >
          <div className="min-w-0">
            <p className="eyebrow flex items-center gap-2 text-primary">
              <GraduationCap className="size-4" aria-hidden="true" />
              Education
            </p>
            <h3 className="mt-4 text-2xl font-medium text-balance sm:text-3xl">
              {education.degree}
            </h3>
            <p className="mt-2 text-muted-foreground">{education.school}</p>
          </div>
          <dl className="flex gap-10">
            <div>
              <dt className="eyebrow text-muted-foreground">Years</dt>
              <dd className="mt-1.5 font-display text-xl">{education.period}</dd>
            </div>
            <div>
              <dt className="eyebrow text-muted-foreground">GPA</dt>
              <dd className="mt-1.5 font-display text-xl">{education.gpa}</dd>
            </div>
          </dl>
        </div>
      </Reveal>
    </Section>
  );
}
