import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight, CheckCircle2, Github, Linkedin, Loader2, Mail, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema } from "@/lib/contact-schema";
import { submitContact } from "@/lib/contact.functions";
import { profile } from "@/lib/portfolio-data";
import { Reveal } from "./Reveal";

type Field = "name" | "email" | "message";
type Errors = Partial<Record<Field, string>>;

const channels = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    Icon: Mail,
    external: false,
  },
  {
    label: "LinkedIn",
    value: "hassan-nasser",
    href: profile.linkedin,
    Icon: Linkedin,
    external: true,
  },
  { label: "GitHub", value: "HassanNasser21", href: profile.github, Icon: Github, external: true },
] as const;

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "", trap: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const submit = useServerFn(submitContact);

  const mutation = useMutation({
    mutationFn: submit,
    onSuccess: (result) => {
      if (!result.ok) {
        toast.error("Your message couldn't be sent. Please try again or email me directly.");
        return;
      }
      setSent(true);
      setValues({ name: "", email: "", message: "", trap: "" });
      toast.success("Message sent — thank you!");
    },
    onError: () => {
      toast.error("Your message couldn't be sent. Please try again or email me directly.");
    },
  });

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (mutation.isPending) return;
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if ((key === "name" || key === "email" || key === "message") && !next[key]) {
          next[key] = issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: { ...parsed.data, ...(values.trap ? { trap: values.trap } : {}) } });
  };

  const update = (field: Field | "trap", value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field !== "trap" && errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const fieldProps = (field: Field) => ({
    id: `contact-${field}`,
    name: field,
    value: values[field],
    "aria-invalid": errors[field] ? true : false,
    ...(errors[field] ? { "aria-describedby": `contact-${field}-error` } : {}),
    className:
      "border-input bg-background/60 text-base placeholder:text-muted-foreground/60 focus-visible:ring-ring aria-invalid:border-destructive",
  });

  const errorText = (field: Field) =>
    errors[field] ? (
      <p id={`contact-${field}-error`} role="alert" className="text-sm text-destructive">
        {errors[field]}
      </p>
    ) : null;

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden border-t border-border py-20 sm:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="orb bottom-[-10rem] left-1/2 size-[32rem] -translate-x-1/2 opacity-15" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow flex items-center gap-3 text-muted-foreground">
            <span className="text-primary">07</span>
            <span className="h-px w-8 bg-border" aria-hidden="true" />
            Contact
          </p>
          <h2
            id="contact-title"
            className="mt-6 max-w-4xl text-4xl font-medium leading-[1.02] text-balance sm:text-6xl lg:text-7xl"
          >
            Have an idea? <span className="text-primary">Let's build something meaningful.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <Reveal>
            <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
              I'm open to Flutter developer roles, internships and teaching opportunities. Send a
              message here, or reach me directly.
            </p>
            <ul className="mt-8 divide-y divide-border border-y border-border">
              {channels.map(({ label, value, href, Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 py-4 transition-colors hover:text-primary"
                  >
                    <Icon className="size-5 shrink-0 text-primary" aria-hidden="true" />
                    <span className="min-w-0">
                      <span className="eyebrow block text-muted-foreground">{label}</span>
                      <span className="mt-0.5 block truncate">{value}</span>
                    </span>
                    <ArrowUpRight
                      className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-10">
              {sent ? (
                <div
                  role="status"
                  className="flex min-h-[24rem] flex-col items-center justify-center text-center"
                >
                  <CheckCircle2 className="size-12 text-primary" aria-hidden="true" />
                  <h3 className="mt-6 text-2xl font-medium">Message sent</h3>
                  <p className="mt-2 max-w-sm text-muted-foreground">
                    Thank you for reaching out. I've received your message.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-8 inline-flex h-11 items-center rounded-full border border-border px-5 text-sm font-semibold transition-colors hover:border-primary/60 hover:text-primary"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="grid gap-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="grid gap-2">
                      <Label htmlFor="contact-name">Name</Label>
                      <Input
                        {...fieldProps("name")}
                        autoComplete="name"
                        placeholder="Your name"
                        maxLength={100}
                        onChange={(e) => update("name", e.target.value)}
                      />
                      {errorText("name")}
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="contact-email">Email</Label>
                      <Input
                        {...fieldProps("email")}
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        maxLength={255}
                        onChange={(e) => update("email", e.target.value)}
                      />
                      {errorText("email")}
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="contact-message">Message</Label>
                    <Textarea
                      {...fieldProps("message")}
                      rows={6}
                      placeholder="Tell me about your idea, role or project."
                      maxLength={2000}
                      onChange={(e) => update("message", e.target.value)}
                    />
                    {errorText("message")}
                  </div>
                  {/* Hidden from people; only automated senders fill it in. */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-company">Company</label>
                    <input
                      id="contact-company"
                      name="company"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.trap}
                      onChange={(e) => update("trap", e.target.value)}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={mutation.isPending}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-70 sm:justify-self-start"
                  >
                    {mutation.isPending ? (
                      <>
                        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                        Sending…
                      </>
                    ) : (
                      <>
                        Send message
                        <Send className="size-4" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
