import { education, languages } from "@/lib/portfolio-data";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const facts = [
  { label: "Degree", value: "B.Sc. Computer Science & AI" },
  { label: "University", value: "Sohag University" },
  { label: "Graduated", value: "2026" },
  { label: "Focus", value: "Flutter mobile apps" },
] as const;

export function About() {
  return (
    <Section
      id="about"
      index="01"
      label="About"
      title="A developer who builds apps — and explains how they work."
    >
      <div className="grid gap-12 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <Reveal>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-1">
            {facts.map((fact) => (
              <div key={fact.label} className="min-w-0">
                <dt className="eyebrow text-muted-foreground">{fact.label}</dt>
                <dd className="mt-1.5 text-sm text-foreground">{fact.value}</dd>
              </div>
            ))}
            <div className="min-w-0">
              <dt className="eyebrow text-muted-foreground">Languages</dt>
              <dd className="mt-1.5 space-y-0.5 text-sm text-foreground">
                {languages.map((l) => (
                  <p key={l.name}>
                    {l.name} <span className="text-muted-foreground">· {l.level}</span>
                  </p>
                ))}
              </dd>
            </div>
          </dl>
        </Reveal>

        <Reveal
          delay={0.1}
          className="max-w-3xl space-y-6 text-lg leading-relaxed text-muted-foreground"
        >
          <p>
            I'm a Computer Science and Artificial Intelligence graduate from{" "}
            {education.school.split(", ")[1]} and a junior Flutter developer. What pulled me into
            mobile development is simple:{" "}
            <span className="text-foreground">
              I like building things people actually open on their phones.
            </span>
          </p>
          <p>
            Through a Flutter internship at Route Academy, my graduation project and my own apps,
            I've gained hands-on experience with REST API integration, Firebase, Clean Architecture
            and state management using Provider and BLoC/Cubit — on top of a solid base in OOP and
            data structures.
          </p>
          <p>
            Alongside development, I teach. I led the Flutter learning track at Ma3refa and now work
            as a Coding Instructor at iSchool, where I've taught technical concepts to more than 600
            students. Explaining an idea clearly to a beginner has made me a more structured problem
            solver and a better teammate.
          </p>
          <p>
            I'm early in my career and I treat that as an advantage: every project is a chance to
            learn something properly and write code I'd be happy to come back to.
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
