import { createFileRoute } from "@tanstack/react-router";
import { PublicationsList, ResearchInterestsPanel, SectionHeading, TrainingBlocks } from "@/components/portfolio/Sections";

const title = "Training & Research | Sejan Kapri";
const description =
  "Teacher training, facilitation, and education research by Sejan Kapri: Continuous Assessment System, ICT pedagogy, Students' Quality Circle, and research interests.";

export const Route = createFileRoute("/research")({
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
  component: ResearchPage,
});

function ResearchPage() {
  return (
    <>
      <section className="py-16 md:py-24 lg:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Training & Research"
            title="Supporting educators and educational practice."
            intro="Professional engagement in teacher development, educational facilitation, pedagogy, and research."
          />
          <TrainingBlocks />
        </div>
      </section>
      <section className="border-t border-border py-16 md:py-24 lg:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Research"
            title="Research & Publications"
            intro="A growing collection of academic work, research interests, and educational resources."
          />
          <div className="grid gap-12 md:grid-cols-[1fr_1.3fr]">
            <ResearchInterestsPanel />
            <div>
              <PublicationsList />
              <div className="border border-dashed border-border p-8">
                <h3 className="text-xl">Publications coming soon</h3>
                <p className="mt-2 text-muted-foreground">
                  Verified publications and academic writing will be listed here as they become available.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
