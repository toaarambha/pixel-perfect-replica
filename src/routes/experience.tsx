import { createFileRoute } from "@tanstack/react-router";
import { CareerTimeline, LeadershipSection, SectionHeading } from "@/components/portfolio/Sections";

const title = "Experience | Sejan Kapri";
const description =
  "Career journey of Sejan Kapri across teaching, academic coordination, school administration, and educational leadership in Nepal.";

export const Route = createFileRoute("/experience")({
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
  component: ExperiencePage,
});

function ExperiencePage() {
  return (
    <>
      <section className="py-16 md:py-24 lg:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Experience"
            title="Career Journey"
            intro="A professional journey across teaching, academic coordination, school administration, and educational leadership."
          />
          <CareerTimeline />
        </div>
      </section>
      <LeadershipSection />
    </>
  );
}
