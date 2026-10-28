import { createFileRoute } from "@tanstack/react-router";
import {
  Hero, ProfileSection, ExpertiseSection, CareerPreview, TrainingPreview,
  LeadershipSection, PhilosophySection, ContactInvite,
} from "@/components/portfolio/Sections";
import { contact } from "@/data/portfolioData";

const title = "Sejan Kapri | Educator, Trainer & Academic Leader";
const description =
  "Explore Sejan Kapri's professional portfolio, including academic experience, teacher training, educational research, social sciences, and academic leadership in Nepal.";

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
      <Hero />
      <ProfileSection />
      <ExpertiseSection />
      <CareerPreview />
      <TrainingPreview />
      <LeadershipSection />
      <PhilosophySection />
      <ContactInvite />
    </>
  );
}
