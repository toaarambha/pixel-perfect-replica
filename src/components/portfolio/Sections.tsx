import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowRight, Users, HeartHandshake, Globe, ClipboardCheck, MonitorSmartphone, Landmark,
  Mail, Facebook, MapPin, Menu, X, Linkedin, User, ExternalLink,
} from "lucide-react";
import {
  profile, themes, about, expertise, career, training, resourceCategories, researchInterests,
  resources, leadership, philosophy, contact, nav, type Resource,
} from "@/data/portfolioData";

const iconMap = {
  users: Users, heart: HeartHandshake, globe: Globe, clipboard: ClipboardCheck,
  monitor: MonitorSmartphone, landmark: Landmark,
};

const btnPrimary =
  "inline-flex min-h-11 items-center gap-2 rounded-sm bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors duration-200 hover:bg-primary/90";
const btnSecondary =
  "inline-flex min-h-11 items-center gap-2 rounded-sm border border-primary/30 px-6 py-3 text-sm font-semibold text-primary transition-colors duration-200 hover:border-primary hover:bg-secondary";

export function SectionHeading({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) {
  return (
    <div className="mb-12 max-w-2xl">
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 className="text-4xl md:text-[2.75rem]">{title}</h2>
      {intro && <p className="mt-5 text-lg text-muted-foreground">{intro}</p>}
    </div>
  );
}

function Section({ id, children, alt }: { id: string; children: ReactNode; alt?: boolean }) {
  return (
    <section id={id} className={`border-t border-border py-20 md:py-28 ${alt ? "bg-secondary" : ""}`}>
      <div className="container-page">{children}</div>
    </section>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    nav.forEach((n) => { const el = document.getElementById(n.id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);
  const link = (id: string, label: string, mobile = false) => (
    <a
      key={id}
      href={`#${id}`}
      onClick={() => setOpen(false)}
      aria-current={active === id ? "true" : undefined}
      className={`transition-colors duration-200 hover:text-primary ${mobile ? "block py-3 text-base" : "border-b py-1 text-sm"} ${
        active === id ? "border-primary font-semibold text-primary" : "border-transparent text-muted-foreground"
      }`}
    >
      {label}
    </a>
  );
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between">
        <a href="#home" className="font-serif text-xl text-heading">{profile.name}</a>
        <nav aria-label="Main" className="hidden gap-7 lg:flex">{nav.map((n) => link(n.id, n.label))}</nav>
        <button
          className="inline-flex h-11 w-11 items-center justify-center lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="container-page border-t border-border pb-4 lg:hidden">
          {nav.map((n) => link(n.id, n.label, true))}
        </nav>
      )}
    </header>
  );
}

export function Hero() {
  return (
    <section id="home" className="pt-16 md:pt-24">
      <div className="container-page grid items-center gap-12 pb-16 md:grid-cols-[1.2fr_1fr] md:pb-24">
        <div>
          <p className="eyebrow mb-6">{profile.eyebrow}</p>
          <h1 className="text-5xl md:text-7xl">{profile.name}</h1>
          <p className="mt-5 font-serif text-xl italic text-heading md:text-2xl">{profile.headline}</p>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">{profile.intro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#about" className={btnPrimary}>Explore My Work <ArrowRight className="h-4 w-4" /></a>
            {profile.cvUrl ? (
              <a href={profile.cvUrl} download className={btnSecondary}>Download CV</a>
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
        <div className="mx-auto w-full max-w-sm">
          {profile.portraitUrl ? (
            <img src={profile.portraitUrl} alt={`Portrait of ${profile.name}`} width={480} height={600} className="aspect-[4/5] w-full object-cover grayscale-[15%]" />
          ) : (
            <div className="flex aspect-[4/5] w-full flex-col items-center justify-center border border-border bg-secondary text-muted-foreground" role="img" aria-label="Portrait placeholder">
              <User className="h-16 w-16 stroke-1" />
              <span className="mt-3 font-serif text-5xl text-heading/20">SK</span>
            </div>
          )}
        </div>
      </div>
      <div className="border-t border-border bg-secondary">
        <ul className="container-page grid gap-4 py-6 text-center sm:grid-cols-3">
          {themes.map((t) => (
            <li key={t} className="font-serif text-lg text-heading">{t}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <Section id="about">
      <SectionHeading eyebrow="About Me" title="Education, research, and leadership." />
      <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-5 text-lg">
          {about.bio.map((p, i) => <p key={i}>{p}</p>)}
          <a href="#experience" className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-primary underline-offset-4 hover:underline">
            View Career Journey <ArrowRight className="h-4 w-4" />
          </a>
        </div>
        <dl className="divide-y divide-border border-y border-border">
          {about.details.map((d) => (
            <div key={d.label} className="py-4">
              <dt className="text-xs font-semibold uppercase tracking-widest text-accent">{d.label}</dt>
              <dd className="mt-1">{d.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}

export function ExpertiseSection() {
  return (
    <Section id="expertise" alt>
      <SectionHeading eyebrow="Expertise" title="Areas of Expertise" intro="My professional work brings together social sciences, classroom practice, teacher development, research, and educational leadership." />
      <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {expertise.map((e) => {
          const Icon = iconMap[e.icon];
          return (
            <article key={e.title} className="bg-background p-8">
              <Icon className="h-6 w-6 stroke-[1.5] text-accent" aria-hidden="true" />
              <h3 className="mt-5 text-[1.375rem]">{e.title}</h3>
              <p className="mt-3 text-muted-foreground">{e.description}</p>
            </article>
          );
        })}
      </div>
    </Section>
  );
}

export function CareerTimeline() {
  return (
    <Section id="experience">
      <SectionHeading eyebrow="Experience" title="Career Journey" intro="A professional journey across teaching, academic coordination, school administration, and institutional leadership." />
      <ol className="relative max-w-3xl border-l border-border">
        {career.map((c, i) => (
          <li key={i} className="relative pb-10 pl-8 last:pb-0">
            <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full border-2 border-primary bg-background" aria-hidden="true" />
            <p className="text-sm font-semibold text-accent">{c.dates ?? <span className="font-normal italic text-muted-foreground">Details to be updated</span>}</p>
            <h3 className="mt-1 text-2xl">{c.position}</h3>
            <p className="mt-1 text-muted-foreground">{c.institution}</p>
            {c.description && <p className="mt-2 text-sm">{c.description}</p>}
          </li>
        ))}
      </ol>
      <p className="mt-10 text-sm text-muted-foreground">Dates are shown as listed in the CV and may use the Bikram Sambat or Gregorian calendar.</p>
    </Section>
  );
}

export function TrainingSection() {
  return (
    <Section id="training" alt>
      <SectionHeading eyebrow="Training & Research" title="Training, Facilitation & Research" intro="Professional engagement in teacher development, educational facilitation, pedagogy, and research." />
      <div className="grid gap-6 md:grid-cols-2">
        {training.map((t) => (
          <article key={t.title} className="border-t-2 border-primary bg-background p-8">
            <p className="eyebrow">{t.kind}</p>
            <h3 className="mt-3 text-2xl">{t.title}</h3>
            <p className="mt-2 text-sm font-semibold">{t.role}{t.organization && <span className="font-normal text-muted-foreground"> · {t.organization}</span>}</p>
            <p className="mt-3 text-muted-foreground">{t.description}</p>
          </article>
        ))}
      </div>
    </Section>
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

export function ResearchSection() {
  return (
    <Section id="resources">
      <SectionHeading eyebrow="Resources" title="Research & Resources" intro="A space for academic writing, educational resources, research interests, and professional contributions." />
      <div className="grid gap-12 md:grid-cols-[1fr_1.3fr]">
        <div className="bg-secondary p-8">
          <h3 className="text-2xl">Research Interests</h3>
          <ul className="mt-5 space-y-3">
            {researchInterests.map((r) => (
              <li key={r} className="flex gap-3"><span className="mt-3 h-px w-4 shrink-0 bg-accent" aria-hidden="true" />{r}</li>
            ))}
          </ul>
        </div>
        <div>
          <ul className="flex flex-wrap gap-2">
            {resourceCategories.map((c) => (
              <li key={c} className="border border-border px-3 py-1.5 text-sm text-muted-foreground">{c}</li>
            ))}
          </ul>
          {resources.length ? (
            <div className="mt-8 grid gap-4">{resources.map((r) => <ResourceCard key={r.url} r={r} />)}</div>
          ) : (
            <div className="mt-8 border border-dashed border-border p-8">
              <h3 className="text-xl">Resources coming soon</h3>
              <p className="mt-2 text-muted-foreground">Publications, articles, presentations, and teacher training materials will be shared here as they become available.</p>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}

export function LeadershipSection() {
  return (
    <Section id="leadership" alt>
      <SectionHeading eyebrow="Service" title="Leadership & Community Service" />
      <ul className="grid gap-6 md:grid-cols-2">
        {leadership.map((l) => (
          <li key={l.organization} className="border-l-2 border-accent bg-background p-6">
            <h3 className="text-2xl">{l.role}</h3>
            <p className="mt-1 text-muted-foreground">{l.organization}</p>
            {l.dates && <p className="mt-2 text-sm font-semibold text-accent">{l.dates}</p>}
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function PhilosophySection() {
  return (
    <section aria-labelledby="approach" className="border-t border-border py-20 md:py-28">
      <div className="container-page max-w-3xl text-center">
        <p className="eyebrow">Philosophy</p>
        <h2 id="approach" className="mt-3 text-4xl">Approach to Education</h2>
        <p className="mt-8 font-serif text-xl leading-relaxed text-heading md:text-2xl">{philosophy}</p>
      </div>
    </section>
  );
}

type Errors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

export function ContactSection() {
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
    <Section id="contact" alt>
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Contact" title="Let's Connect" intro="For professional communication, educational collaboration, training opportunities, or academic discussions, please feel free to get in touch." />
          <ul className="space-y-4">
            <li><a href={`mailto:${contact.email}`} className="inline-flex items-center gap-3 text-primary hover:underline"><Mail className="h-5 w-5" />{contact.email}</a></li>
            <li><a href={contact.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-primary hover:underline"><Facebook className="h-5 w-5" />Facebook profile</a></li>
            {contact.linkedin && <li><a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-primary hover:underline"><Linkedin className="h-5 w-5" />LinkedIn profile</a></li>}
            <li className="inline-flex items-center gap-3 text-muted-foreground"><MapPin className="h-5 w-5" />{profile.location}</li>
          </ul>
        </div>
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
      </div>
    </Section>
  );
}

export function Footer() {
  const links = [["home", "Home"], ["about", "About"], ["experience", "Experience"], ["resources", "Resources"], ["contact", "Contact"]];
  return (
    <footer className="border-t border-border py-12">
      <div className="container-page flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-serif text-xl text-heading">{profile.name}</p>
          <p className="text-sm text-muted-foreground">Education · Research · Leadership</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {links.map(([id, l]) => <a key={id} href={`#${id}`} className="text-muted-foreground hover:text-primary">{l}</a>)}
          <a href={`mailto:${contact.email}`} className="text-muted-foreground hover:text-primary">Email</a>
          <a href={contact.facebook} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">Facebook</a>
        </nav>
      </div>
      <p className="container-page mt-8 text-xs text-muted-foreground">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
    </footer>
  );
}
