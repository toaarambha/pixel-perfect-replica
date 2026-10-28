import { useState, type FormEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight, Users, HeartHandshake, Globe, ClipboardCheck, MonitorSmartphone, Landmark,
  Mail, Facebook, MapPin, Linkedin, User, ExternalLink,
} from "lucide-react";
import {
  profile, heroFootnote, profileSummary, about, professionalFocus, expertise, career, training,
  resourceCategories, researchInterests, publications, resources, leadership, philosophy, contact,
  type Resource,
} from "@/data/portfolioData";

const iconMap = {
  users: Users, heart: HeartHandshake, globe: Globe, clipboard: ClipboardCheck,
  monitor: MonitorSmartphone, landmark: Landmark,
};

const btnPrimary =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors duration-200 hover:bg-primary/90";
const btnSecondary =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-primary/30 px-6 py-3 text-sm font-semibold text-primary transition-colors duration-200 hover:border-primary hover:bg-secondary";

export function SectionHeading({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) {
  return (
    <div className="mb-12 max-w-2xl">
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 className="heading-section">{title}</h2>
      {intro && <p className="mt-5 text-lg text-muted-foreground">{intro}</p>}
    </div>
  );
}

function Section({ id, children, alt, dark }: { id?: string; children: ReactNode; alt?: boolean; dark?: boolean }) {
  return (
    <section
      id={id}
      className={`border-t border-border py-16 md:py-24 lg:py-28 ${alt ? "bg-secondary" : ""} ${dark ? "bg-primary text-primary-foreground" : ""}`}
    >
      <div className="container-page">{children}</div>
    </section>
  );
}

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="pt-14 md:pt-20 lg:pt-24">
      <div className="container-page grid items-center gap-12 pb-14 md:grid-cols-[1.25fr_1fr] md:pb-20 lg:pb-24">
        <div>
          <p className="eyebrow mb-6">{profile.eyebrow}</p>
          <h1 id="hero-heading" className="heading-hero">{profile.name}</h1>
          <p className="mt-5 font-serif text-xl italic text-heading md:text-2xl">{profile.headline}</p>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">{profile.intro}</p>
          <p className="mt-4 max-w-xl text-muted-foreground">{profile.intro2}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link to="/experience" className={btnPrimary}>Explore My Experience <ArrowRight className="h-4 w-4" /></Link>
            {profile.cvUrl ? (
              <a href={profile.cvUrl} download className={btnSecondary}>Download My CV</a>
            ) : (
              <span className={`${btnSecondary} cursor-not-allowed opacity-60`} aria-disabled="true" title="CV will be available soon">
                CV available soon
              </span>
            )}
          </div>
          <p className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" /> {profile.location}
          </p>
        </div>
        <div className="mx-auto w-full max-w-sm md:max-w-none">
          {profile.portraitUrl ? (
            <img src={profile.portraitUrl} alt={`Portrait of ${profile.name}`} width={480} height={600} className="aspect-[4/5] w-full object-cover" />
          ) : (
            <div className="flex aspect-[4/5] w-full flex-col items-center justify-center border border-border bg-secondary text-muted-foreground" role="img" aria-label="Portrait of Sejan Kapri to be added">
              <User className="h-16 w-16 stroke-1" />
              <span className="mt-3 font-serif text-5xl text-heading/20">SK</span>
            </div>
          )}
        </div>
      </div>
      <div className="border-t border-border">
        <p className="container-page py-5 text-center text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
          {heroFootnote.join(" / ")}
        </p>
      </div>
    </section>
  );
}

export function ProfileSection() {
  return (
    <Section id="profile">
      <SectionHeading eyebrow={profileSummary.label} title={profileSummary.heading} />
      <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
        <p className="max-w-2xl text-lg">{profileSummary.intro}</p>
        <ul className="divide-y divide-border border-y border-border">
          {profileSummary.themes.map((t) => (
            <li key={t} className="py-3.5 font-serif text-lg text-heading">{t}</li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export function ExpertiseGrid() {
  return (
    <div className="grid gap-x-12 sm:grid-cols-2">
      {expertise.map((e, i) => {
        const Icon = iconMap[e.icon];
        return (
          <article key={e.title} className="border-t border-border py-8">
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-serif text-2xl text-accent" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <Icon className="h-5 w-5 stroke-[1.5] text-muted-foreground" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-[1.375rem]">{e.title}</h3>
            <p className="mt-3 text-muted-foreground">{e.description}</p>
          </article>
        );
      })}
    </div>
  );
}

export function ExpertiseSection() {
  return (
    <Section id="expertise" alt>
      <SectionHeading eyebrow="Expertise" title="Areas of Expertise" intro="Professional work across social sciences, classroom practice, teacher development, research, and educational leadership." />
      <ExpertiseGrid />
    </Section>
  );
}

export function CareerTimeline({ limit }: { limit?: number }) {
  const entries = limit ? career.slice(0, limit) : career;
  return (
    <>
      <ol className="relative border-l border-border">
        {entries.map((c, i) => (
          <li key={i} className="relative pb-10 pl-8 last:pb-0">
            <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full border-2 border-primary bg-background" aria-hidden="true" />
            <div className="md:grid md:grid-cols-[10rem_1fr] md:gap-8">
              <p className="text-sm font-semibold text-accent">
                {c.dates ?? <span className="font-normal italic text-muted-foreground">Dates not specified</span>}
              </p>
              <div className="mt-1 md:mt-0">
                <h3 className="text-2xl">{c.position}</h3>
                <p className="mt-1 text-muted-foreground">{c.institution}</p>
                {c.description && <p className="mt-2 text-sm">{c.description}</p>}
              </div>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-10 text-sm text-muted-foreground">Dates are shown as listed in the CV and may use the Bikram Sambat or Gregorian calendar.</p>
    </>
  );
}

export function CareerPreview() {
  return (
    <Section id="experience">
      <SectionHeading eyebrow="Experience" title="Career Journey" intro="A professional journey across teaching, academic coordination, school administration, and educational leadership." />
      <CareerTimeline limit={4} />
      <Link to="/experience" className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline">
        View all experience <ArrowRight className="h-4 w-4" />
      </Link>
    </Section>
  );
}

export function TrainingBlocks() {
  return (
    <div className="grid gap-x-12 md:grid-cols-2">
      {training.map((t, i) => (
        <article key={t.title} className="border-t border-border py-8">
          <div className="flex items-baseline justify-between gap-4">
            <p className="eyebrow">{t.kind}</p>
            <span className="font-serif text-lg text-accent" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
          </div>
          <h3 className="mt-4 text-2xl">{t.title}</h3>
          <p className="mt-2 text-sm font-semibold">
            {t.role}
            {t.organization && <span className="font-normal text-muted-foreground"> · {t.organization}</span>}
          </p>
          <p className="mt-3 text-muted-foreground">{t.description}</p>
        </article>
      ))}
    </div>
  );
}

export function TrainingPreview() {
  return (
    <Section id="training" alt>
      <SectionHeading eyebrow="Training & Research" title="Supporting educators and educational practice." intro="Professional engagement in teacher development, educational facilitation, pedagogy, and research." />
      <TrainingBlocks />
      <Link to="/research" className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline">
        More on training & research <ArrowRight className="h-4 w-4" />
      </Link>
    </Section>
  );
}

export function ResearchInterestsPanel() {
  return (
    <div className="bg-secondary p-8">
      <h3 className="text-2xl">Research Interests</h3>
      <ul className="mt-5 space-y-3">
        {researchInterests.map((r) => (
          <li key={r} className="flex gap-3"><span className="mt-3 h-px w-4 shrink-0 bg-accent" aria-hidden="true" />{r}</li>
        ))}
      </ul>
    </div>
  );
}

export function PublicationsList() {
  if (!publications.length) return null;
  return (
    <ul className="divide-y divide-border border-y border-border">
      {publications.map((p) => (
        <li key={p.title} className="py-6">
          <h3 className="text-xl">{p.title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{p.authors.join(", ")} · {p.year} · {p.venue}</p>
          {p.summary && <p className="mt-2 text-muted-foreground">{p.summary}</p>}
          {(p.url || p.doi || p.pdfUrl) && (
            <p className="mt-3 flex flex-wrap gap-4 text-sm font-semibold text-primary">
              {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:underline">View <ExternalLink className="h-3.5 w-3.5" /></a>}
              {p.doi && <a href={`https://doi.org/${p.doi}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:underline">DOI <ExternalLink className="h-3.5 w-3.5" /></a>}
              {p.pdfUrl && <a href={p.pdfUrl} download className="inline-flex items-center gap-1 hover:underline">PDF</a>}
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}

export function ResourceCard({ r }: { r: Resource }) {
  return (
    <a href={r.url} target="_blank" rel="noopener noreferrer" className="block border border-border p-6 transition-colors duration-200 hover:border-primary">
      <p className="eyebrow">{r.category} · {r.type}</p>
      <h3 className="mt-2 text-xl">{r.title}</h3>
      <p className="mt-2 text-muted-foreground">{r.description}</p>
      <p className="mt-4 flex items-center gap-1 text-sm text-primary">{r.date && <span className="mr-2 text-muted-foreground">{r.date}</span>}Open <ExternalLink className="h-3.5 w-3.5" /></p>
    </a>
  );
}

export function LeadershipSection() {
  return (
    <Section id="leadership">
      <SectionHeading eyebrow="Service" title="Leadership & Community Service" />
      <ul className="grid gap-6 md:grid-cols-2">
        {leadership.map((l) => (
          <li key={l.organization} className="border-l-2 border-accent bg-secondary p-6">
            <h3 className="text-2xl">{l.role}</h3>
            <p className="mt-1 text-muted-foreground">{l.organization}</p>
            <p className="mt-2 text-sm font-semibold text-accent">
              {l.dates ?? <span className="font-normal italic text-muted-foreground">Dates not specified</span>}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function PhilosophySection() {
  return (
    <section aria-labelledby="approach" className="border-t border-border bg-secondary py-16 md:py-24 lg:py-28">
      <div className="container-page max-w-3xl text-center">
        <p className="eyebrow">Philosophy</p>
        <h2 id="approach" className="heading-section mt-3">Approach to Education</h2>
        <p className="mt-8 font-serif text-xl leading-relaxed text-heading md:text-2xl">{philosophy}</p>
      </div>
    </section>
  );
}

type Errors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [opened, setOpened] = useState(false);
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const g = (k: string) => String(f.get(k) ?? "").trim();
    const v = { name: g("name"), email: g("email"), subject: g("subject"), message: g("message") };
    const errs: Errors = {};
    if (!v.name) errs.name = "Please enter your name.";
    if (!v.email) errs.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) errs.email = "Please enter a valid email address.";
    if (!v.subject) errs.subject = "Please enter a subject.";
    if (!v.message) errs.message = "Please enter a message.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    const body = `${v.message}\n\n— ${v.name} (${v.email})`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }
  const field = (name: keyof Errors, label: string, type = "text") => (
    <div>
      <label htmlFor={name} className="text-sm font-semibold">{label}</label>
      {type === "textarea" ? (
        <textarea id={name} name={name} rows={5} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-err` : undefined} className="mt-2 w-full rounded-sm border border-input bg-background px-4 py-3" />
      ) : (
        <input id={name} name={name} type={type} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-err` : undefined} className="mt-2 min-h-11 w-full rounded-sm border border-input bg-background px-4" />
      )}
      {errors[name] && <p id={`${name}-err`} className="mt-1 text-sm text-destructive">{errors[name]}</p>}
    </div>
  );
  return (
    <form noValidate onSubmit={onSubmit} className="space-y-5 border border-border bg-background p-6 md:p-8">
      {field("name", "Name")}
      {field("email", "Email", "email")}
      {field("subject", "Subject")}
      {field("message", "Message", "textarea")}
      <button type="submit" className={btnPrimary}>Open in email app <ArrowRight className="h-4 w-4" /></button>
      <p className="text-sm text-muted-foreground" role="status">
        {opened
          ? "Your email app should now open with this message. Please press send there to deliver it."
          : "Submitting opens your email application with the message ready to send."}
      </p>
    </form>
  );
}

export function ContactDetails() {
  return (
    <ul className="space-y-4">
      <li><a href={`mailto:${contact.email}`} className="inline-flex items-center gap-3 text-primary hover:underline"><Mail className="h-5 w-5" />{contact.email}</a></li>
      <li><a href={contact.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-primary hover:underline"><Facebook className="h-5 w-5" />Facebook profile</a></li>
      {contact.linkedin && <li><a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-primary hover:underline"><Linkedin className="h-5 w-5" />LinkedIn profile</a></li>}
      <li className="inline-flex items-center gap-3 text-muted-foreground"><MapPin className="h-5 w-5" />{profile.location}</li>
    </ul>
  );
}

export function ContactInvite() {
  return (
    <Section dark>
      <div className="max-w-2xl">
        <p className="eyebrow">Contact</p>
        <h2 className="heading-section mt-3 text-primary-foreground">Let's Connect</h2>
        <p className="mt-5 text-lg text-primary-foreground/80">
          For professional communication, educational collaboration, training opportunities, or academic discussions, please get in touch.
        </p>
        <Link to="/contact" className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-sm bg-primary-foreground px-6 py-3 text-sm font-semibold text-primary transition-colors duration-200 hover:bg-primary-foreground/90">
          Get in touch <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </Section>
  );
}

export { about, professionalFocus, resourceCategories, resources };
