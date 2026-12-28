import { Award, Maximize2 } from "lucide-react";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { certificates, otherCertification } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

type Certificate = (typeof certificates)[number];

export function Certificates() {
  const [active, setActive] = useState<Certificate | null>(null);

  return (
    <Section
      id="certificates"
      index="05"
      label="Certificates"
      title="Certifications & achievements."
      intro="The actual certificates — select any one to view it in full."
    >
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {certificates.map((cert, i) => (
          <li key={cert.title}>
            <Reveal delay={i * 0.06} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-card transition-colors hover:border-primary/40">
                <button
                  type="button"
                  onClick={() => setActive(cert)}
                  aria-label={`View full certificate: ${cert.title}`}
                  className="relative block aspect-[4/3] overflow-hidden bg-muted"
                >
                  <img
                    src={cert.image}
                    alt={`${cert.title} certificate from ${cert.issuer}`}
                    loading="lazy"
                    decoding="async"
                    className={cn(
                      "size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]",
                      cert.portrait && "object-top",
                    )}
                  />
                  <span className="absolute inset-0 grid place-items-center bg-background/60 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    <span className="grid size-12 place-items-center rounded-full bg-primary text-primary-foreground">
                      <Maximize2 className="size-5" aria-hidden="true" />
                    </span>
                  </span>
                </button>
                <div className="flex flex-1 flex-col p-6">
                  <p className="eyebrow text-primary">{cert.date}</p>
                  <h3 className="mt-3 text-xl font-medium text-balance">{cert.title}</h3>
                  <p className="mt-1 text-sm text-foreground/80">{cert.issuer}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {cert.summary}
                  </p>
                  <div className="mt-auto pt-6">
                    <button
                      type="button"
                      onClick={() => setActive(cert)}
                      className="inline-flex h-10 items-center gap-2 rounded-full border border-border px-4 text-sm font-semibold transition-colors hover:border-primary/60 hover:text-primary"
                    >
                      <Maximize2 className="size-4" aria-hidden="true" />
                      View certificate
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal className="mt-6">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-border px-6 py-5">
          <Award className="size-5 shrink-0 text-primary" aria-hidden="true" />
          <p className="min-w-0 text-sm text-muted-foreground">
            <span className="font-medium text-foreground">Also certified:</span>{" "}
            {otherCertification.title} — {otherCertification.issuer} ({otherCertification.date})
          </p>
        </div>
      </Reveal>

      <Dialog open={active !== null} onOpenChange={(open) => !open && setActive(null)}>
        <DialogContent className="max-h-[92svh] w-[calc(100vw-2rem)] max-w-4xl overflow-y-auto sm:max-w-4xl">
          {active ? (
            <>
              <DialogHeader className="pr-8 text-left">
                <DialogTitle className="font-display text-xl font-medium">
                  {active.title}
                </DialogTitle>
                <DialogDescription>
                  {active.issuer} · {active.date}
                </DialogDescription>
              </DialogHeader>
              <img
                src={active.image}
                alt={`${active.title} certificate from ${active.issuer}`}
                className="mx-auto max-h-[72svh] w-auto max-w-full rounded-lg object-contain"
              />
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </Section>
  );
}
