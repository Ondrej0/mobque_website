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
  title: "Event Catering Enquiries",
  description: "Discuss catering for a festival, sporting venue, staff team or public event with Mo-B-Que.",
};

export const metadata: Metadata = createPageMetadata({
  path: "/contact",
  title: pageContent.title,
  description: pageContent.description,
});

export default function ContactPage() {
  return (
    <main id="top">
      <JsonLd data={schemaGraph(webPageNode({ path: "/contact", name: pageContent.title, description: pageContent.description }))} />
      <section className="bg-charcoal py-16 text-cream sm:py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading as="h1" eyebrow="Tell us about your event." inverse className="max-w-3xl">
              Contact Mo-B-Que
            </SectionHeading>
          </Reveal>
          <Reveal delay={80}>
            <p className="mt-7 max-w-xl text-[18px] leading-[27px] text-text-light sm:text-[19px] sm:leading-[28.5px]">
              Include your venue, dates and expected numbers. Let us know who needs feeding, when the busiest breaks are and whether this is a one-off or a regular fixture.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-cream py-16 sm:py-20 lg:py-24">
        <Container>
          <Reveal className="max-w-[828px]">
            <form className="grid gap-9" aria-describedby="enquiry-status">
              <div className="grid gap-9 sm:grid-cols-2 sm:gap-6">
                <Field id="full-name" name="fullName" label="Full name" type="text" autoComplete="name" required />
                <Field id="email" name="email" label="Email address" type="email" autoComplete="email" required />
              </div>
              <Field id="phone" name="phone" label="Phone number (optional)" type="tel" autoComplete="tel" />
              <TextAreaField id="message" name="message" label="Event and catering details" rows={5} required />
              <div>
                <ActionButton type="button" disabled aria-disabled="true">Send enquiry</ActionButton>
                <p id="enquiry-status" className="mt-4 max-w-xl text-sm leading-6 text-text-muted">
                  Enquiry delivery is not yet configured through this website.
                </p>
              </div>
            </form>
          </Reveal>
        </Container>
      </section>
    </main>
  );
}
