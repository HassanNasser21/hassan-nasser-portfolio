import { skillGroups } from "@/lib/portfolio-data";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Skills() {
  return (
    <Section
      id="skills"
      index="02"
      label="Skills"
      title="The toolkit I use to ship mobile apps."
      intro="Everything here comes from real work — an internship, a graduation project and apps I've built myself."
    >
      <div className="overflow-hidden rounded-3xl border border-border bg-border">
        <ul className="grid gap-px sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <li key={group.title} className="bg-background">
              <Reveal
                delay={(i % 3) * 0.06}
                className="group h-full p-7 transition-colors hover:bg-surface sm:p-8"
              >
                <p className="eyebrow text-primary">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-4 text-xl font-medium">{group.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{group.note}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-border bg-card px-3 py-1.5 text-sm text-foreground transition-colors group-hover:border-primary/30"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
