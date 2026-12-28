import { MessagesSquare, Presentation, Users } from "lucide-react";
import { teachingTopics } from "@/lib/portfolio-data";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const strengths = [
  {
    Icon: Presentation,
    title: "Explaining clearly",
    text: "I break technical concepts into simple, engaging steps and adapt them to each student's level.",
  },
  {
    Icon: Users,
    title: "Mentoring",
    text: "At Ma3refa I mentored trainees in Flutter development, debugging and problem-solving, and coordinated their learning plans.",
  },
  {
    Icon: MessagesSquare,
    title: "Organizing learning",
    text: "I've helped organize events, workshops and community activities, and I'm comfortable presenting and managing a classroom.",
  },
] as const;

export function Teaching() {
  return (
    <Section
      id="teaching"
      index="06"
      label="Teaching"
      title="Teaching is how I check that I really understand something."
      intro="Beyond writing code, I help other people learn to write theirs."
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <Reveal className="relative flex flex-col overflow-hidden rounded-3xl border border-primary/30 bg-card p-8 shadow-card sm:p-10">
          <div
            aria-hidden="true"
            className="absolute -right-16 -top-16 size-56 rounded-full bg-primary opacity-20 blur-3xl"
          />
          <p className="eyebrow relative text-primary">Coding Instructor · iSchool</p>
          <p className="relative mt-8 font-display text-7xl font-medium leading-none sm:text-8xl">
            600<span className="text-primary">+</span>
          </p>
          <p className="relative mb-10 mt-4 max-w-xs text-lg text-muted-foreground">
            students taught in coding and software development sessions.
          </p>
          <p className="relative mt-auto border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground">
            Each session combines explanation with practical exercises, problem-solving activities
            and programming tasks — so students leave having built something.
          </p>
        </Reveal>

        <div className="grid gap-6">
          <Reveal delay={0.08} className="rounded-3xl border border-border bg-card p-8 shadow-card">
            <p className="eyebrow text-muted-foreground">What I teach</p>
            <ul className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {teachingTopics.map((topic) => (
                <li key={topic.name} className="min-w-0">
                  <h3 className="text-lg font-medium">{topic.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {topic.detail}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>

          <ul className="grid gap-6 sm:grid-cols-3">
            {strengths.map(({ Icon, title, text }, i) => (
              <li key={title}>
                <Reveal
                  delay={0.12 + i * 0.05}
                  className="h-full rounded-3xl border border-border p-6"
                >
                  <Icon className="size-5 text-primary" aria-hidden="true" />
                  <h3 className="mt-4 text-base font-medium">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
