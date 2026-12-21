import { photographs } from "@/content/photographs";
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { schemaGraph, webPageNode } from "@/lib/seo/structured-data";
import { ActionButton } from "@/components/ui/ActionButton";
import { Container } from "@/components/ui/Container";
import { Field } from "@/components/ui/Field";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextAreaField } from "@/components/ui/TextAreaField";
import { createPageMetadata } from "@/lib/seo/metadata";

const pageContent = {
  path: "/contact",
  title: "Contact Us for Catering Enquiries",
  description: "Planning an event? Find out what to include in a catering enquiry, from your venue and dates to expected numbers and who needs feeding.",
};

export const metadata: Metadata = createPageMetadata({
  ...pageContent,
  image: { ...photographs.family, alt: "The Mo-B-Que family at the catering counter" },
});

export default function ContactPage() {
  return (
    <main id="top">
      <JsonLd data={schemaGraph(
        webPageNode({ ...pageContent, name: pageContent.title }, "ContactPage"),
      )} />
      <section className="bg-charcoal py-16 text-cream sm:py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading as="h1" eyebrow="Catering enquiries" inverse className="max-w-3xl">
              Contact <span className="whitespace-nowrap">Mo-B-Que</span>
            </SectionHeading>
          </Reveal>
          <Reveal delay={80}>
            <p className="mt-7 max-w-xl text-[18px] leading-[27px] text-text-light sm:text-[19px] sm:leading-[28.5px]">
              Tell us the date, venue and expected numbers. Will you need food for visitors, staff or both? If it’s a regular fixture, include the other dates you have in mind.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-cream py-16 sm:py-20 lg:py-24">
        <Container>
          <Reveal className="max-w-[828px]">
            <p id="enquiry-status" className="mb-9 border-t-4 border-fire pt-5 text-lg text-text-muted">
              Email and phone details coming soon. This form can’t send enquiries yet.
            </p>
            <form className="grid gap-9" aria-describedby="enquiry-status" aria-label="Catering enquiry">
              <div className="grid gap-9 sm:grid-cols-2 sm:gap-6">
                <Field id="full-name" name="fullName" label="Full name" type="text" autoComplete="name" required />
                <Field id="email" name="email" label="Email address" type="email" autoComplete="email" required />
              </div>
              <Field id="phone" name="phone" label="Phone number (optional)" type="tel" autoComplete="tel" />
              <TextAreaField id="message" name="message" label="Event and catering details" rows={5} required />
              <div>
                <ActionButton type="button" disabled aria-disabled="true">Send enquiry</ActionButton>
              </div>
            </form>
          </Reveal>
        </Container>
      </section>
    </main>
  );
}
