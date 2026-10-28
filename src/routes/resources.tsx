import { createFileRoute } from "@tanstack/react-router";
import { ResourceCard, SectionHeading } from "@/components/portfolio/Sections";
import { resourceCategories, resources } from "@/data/portfolioData";

const title = "Resources | Sejan Kapri";
const description =
  "Educational resources, teacher training materials, presentations, and research papers shared by Sejan Kapri.";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
  }),
  component: ResourcesPage,
});

function ResourcesPage() {
  return (
    <section className="py-16 md:py-24 lg:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Resources"
          title="Resources & Downloads"
          intro="Verified educational and academic materials will be shared here for teachers, trainers, and education professionals."
        />
        <ul className="flex flex-wrap gap-2">
          {resourceCategories.map((c) => (
            <li key={c} className="border border-border px-3 py-1.5 text-sm text-muted-foreground">{c}</li>
          ))}
        </ul>
        {resources.length ? (
          <div className="mt-10 grid gap-4 md:grid-cols-2">{resources.map((r) => <ResourceCard key={r.url} r={r} />)}</div>
        ) : (
          <div className="mt-10 max-w-2xl border border-dashed border-border p-8">
            <h3 className="text-xl">Resources coming soon</h3>
            <p className="mt-2 text-muted-foreground">
              Publications, articles, presentations, and teacher training materials will be shared here as they become available. No registration is required to access public resources.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
