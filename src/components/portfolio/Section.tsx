import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

interface SectionProps {
  id: string;
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** A numbered page section with a shared editorial heading. */
export function Section({ id, index, label, title, intro, children, className }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("border-t border-border py-20 sm:py-28", className)}
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal className="mb-12 grid gap-6 sm:mb-16 lg:grid-cols-[14rem_minmax(0,1fr)]">
          <p className="eyebrow flex items-center gap-3 text-muted-foreground lg:pt-3">
            <span className="text-primary">{index}</span>
            <span className="h-px w-8 bg-border" aria-hidden="true" />
            {label}
          </p>
          <div className="min-w-0">
            <h2
              id={`${id}-title`}
              className="max-w-3xl text-3xl font-medium leading-[1.1] text-balance sm:text-5xl"
            >
              {title}
            </h2>
            {intro ? (
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {intro}
              </p>
            ) : null}
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
