import { createFileRoute } from "@tanstack/react-router";
import {
  Header, Hero, AboutSection, ExpertiseSection, CareerTimeline, TrainingSection,
  ResearchSection, LeadershipSection, PhilosophySection, ContactSection, Footer,
} from "@/components/portfolio/Sections";
import { contact } from "@/data/portfolioData";

const title = "Sejan Kapri | Educator, Trainer & Academic Leader";
const description =
  "Explore the professional portfolio of Sejan Kapri, featuring academic experience, teacher training, educational research, professional expertise, and academic leadership in Nepal.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Sejan Kapri",
          jobTitle: "Admin Head",
          worksFor: { "@type": "Organization", name: "Aarambha Academy" },
          address: { "@type": "PostalAddress", addressLocality: "Kathmandu", addressCountry: "NP" },
          email: `mailto:${contact.email}`,
          sameAs: [contact.facebook],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-background focus:p-2">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <AboutSection />
        <ExpertiseSection />
        <CareerTimeline />
        <TrainingSection />
        <ResearchSection />
        <LeadershipSection />
        <PhilosophySection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
