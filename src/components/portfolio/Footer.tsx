import { ArrowUp } from "lucide-react";
import { navLinks, profile } from "@/lib/portfolio-data";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-start">
          <div className="min-w-0">
            <p className="font-display text-2xl font-medium">{profile.name}</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Flutter Developer · Software Developer · Coding Instructor
            </p>
            <SocialLinks className="mt-6" />
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-3 text-sm sm:grid-cols-4 md:grid-cols-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-sm text-muted-foreground">
          <p>
            © 2026 {profile.name}. {profile.location}.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-2 transition-colors hover:text-primary"
          >
            Back to top
            <ArrowUp className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
