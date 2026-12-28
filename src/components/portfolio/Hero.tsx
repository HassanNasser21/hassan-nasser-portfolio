import { motion } from "framer-motion";
import { ArrowDownRight, Download, MapPin } from "lucide-react";
import { profile } from "@/lib/portfolio-data";
import { SocialLinks } from "./SocialLinks";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-16">
      {/* Ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0" />
        <div className="orb -top-24 right-[8%] size-[26rem] opacity-25" />
        <div className="orb bottom-0 left-[-6rem] size-[20rem] opacity-15 [animation-delay:-9s]" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pb-16 pt-12 sm:px-8 sm:pt-20 lg:min-h-[min(calc(100svh-4rem),52rem)] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-16 lg:pb-24">
        <div className="min-w-0">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-2 text-muted-foreground"
          >
            <span className="inline-flex items-center gap-2 text-primary">
              <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
              {profile.headline}
            </span>
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease }}
            className="mt-6 text-[clamp(3.25rem,13vw,8.5rem)] font-medium leading-[0.9]"
          >
            Hassan
            <br />
            <span className="text-primary">Nasser</span>
            <span className="text-muted-foreground">.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl"
          >
            I build cross-platform mobile apps with{" "}
            <span className="text-foreground">Flutter and Dart</span>, structure them with clean
            architecture, and teach programming to{" "}
            <span className="text-foreground">600+ students</span> along the way.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
            >
              Explore My Work
              <ArrowDownRight
                className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={profile.cvUrl}
              download="Hassan_Nasser_CV.pdf"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-card/60 px-6 text-sm font-semibold transition-colors hover:border-primary/60 hover:text-primary"
            >
              <Download className="size-4" aria-hidden="true" />
              Download My CV
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4"
          >
            <SocialLinks />
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="size-4 text-primary" aria-hidden="true" />
              {profile.location}
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease }}
          className="relative mx-auto w-full max-w-xs sm:max-w-sm lg:max-w-none"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-t-full rounded-b-[2rem] border border-primary/25"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-3xl border border-border bg-card shadow-glow">
            <img
              src={profile.photoUrl}
              alt="Portrait of Hassan Nasser"
              width={960}
              height={966}
              fetchPriority="high"
              decoding="async"
              className="size-full object-cover object-[50%_18%]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-background/85 via-transparent to-primary/10"
            />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <p className="eyebrow text-primary-glow">Currently</p>
              <p className="mt-1 font-display text-lg leading-snug">Coding Instructor at iSchool</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
