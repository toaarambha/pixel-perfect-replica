import { createFileRoute } from "@tanstack/react-router";
import { ContactDetails, ContactForm, SectionHeading } from "@/components/portfolio/Sections";

const title = "Contact | Sejan Kapri";
const description =
  "Contact Sejan Kapri for professional communication, educational collaboration, training opportunities, or academic discussions.";

export const Route = createFileRoute("/contact")({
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
  component: ContactPage,
});

function ContactPage() {
  return (
    <section className="py-16 md:py-24 lg:py-28">
      <div className="container-page grid gap-12 md:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Let's Connect"
            intro="For professional communication, educational collaboration, training opportunities, or academic discussions, please get in touch."
          />
          <ContactDetails />
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
