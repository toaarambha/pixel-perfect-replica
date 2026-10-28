import { createFileRoute } from "@tanstack/react-router";
import { ExpertiseGrid, SectionHeading } from "@/components/portfolio/Sections";
import { about, professionalFocus } from "@/data/portfolioData";

const title = "About Sejan Kapri | Educator & Academic Leader";
const description =
  "Biography of Sejan Kapri: teaching, teacher training, academic coordination, school administration, and educational leadership across institutions in Nepal.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="py-16 md:py-24 lg:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="About" title={about.heading} />
          <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
            <div className="max-w-2xl space-y-5 text-lg">
              {about.bio.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <dl className="divide-y divide-border border-y border-border self-start">
              {about.details.map((d) => (
                <div key={d.label} className="py-4">
                  <dt className="text-xs font-semibold uppercase tracking-widest text-accent">{d.label}</dt>
                  <dd className="mt-1">{d.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      <section className="border-t border-border bg-secondary py-16 md:py-24 lg:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="Professional Focus" title="Three areas of professional work." />
          <div className="grid gap-x-12 md:grid-cols-3">
            {professionalFocus.map((f, i) => (
              <article key={f.title} className="border-t border-border py-8">
                <span className="font-serif text-2xl text-accent" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-[1.375rem]">{f.title}</h3>
                <p className="mt-3 text-muted-foreground">{f.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-border py-16 md:py-24 lg:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="Expertise" title="Areas of Expertise" />
          <ExpertiseGrid />
        </div>
      </section>
    </>
  );
}
