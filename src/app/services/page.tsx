import { imageSizes } from "@/components/ui/imageSizes";
import { photographs } from "@/content/photographs";
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { FrequentlyAskedQuestions } from "@/components/sections/FrequentlyAskedQuestions";
import { faqs } from "@/content/faqs";
import { CallToAction } from "@/components/sections/CallToAction";
import { AccordionItem } from "@/components/ui/AccordionItem";
import { ActionLink } from "@/components/ui/ActionLink";
import { Container } from "@/components/ui/Container";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cateringEnquiry, services } from "@/content/catering";
import { createPageMetadata } from "@/lib/seo/metadata";
import { schemaGraph, serviceNodes, webPageNode } from "@/lib/seo/structured-data";

const pageContent = {
  path: "/services",
  title: "Festival, Motorsport & Corporate Catering",
  description: "Explore catering for festivals, sporting venues, exhibitions and corporate events, from mobile food service for visitors to meals for crews and security teams.",
};

export const metadata: Metadata = createPageMetadata({
  ...pageContent,
  image: { ...photographs.halloween, alt: "Catering counter decorated with pumpkins for Halloween" },
});

export default function ServicesPage() {
  return (
    <main id="top">
      <JsonLd data={schemaGraph(
        webPageNode({ ...pageContent, name: pageContent.title }),
        ...serviceNodes(pageContent.path, services),
      )} />

      <section className="bg-charcoal py-12 text-cream sm:py-16 lg:py-20">
        <Container className="grid gap-7 lg:grid-cols-2 lg:items-end lg:gap-[68px]">
          <Reveal>
            <SectionHeading as="h1" eyebrow="Catering services" inverse>
              Event catering for big crowds.
            </SectionHeading>
          </Reveal>
          <Reveal delay={80}>
            <p className="max-w-xl text-lg text-text-light sm:text-[19px]">
              We serve street food to spectators and festivalgoers and provide meals for the people working behind the scenes. Our teams handle both one-off events and regular fixtures.
            </p>
            <ActionLink href="/menus" variant="textInverse" className="mt-7">Plan your event menu</ActionLink>
          </Reveal>
        </Container>
      </section>

      <section className="bg-cream py-12 sm:py-16 lg:py-20" aria-label="Explore catering services">
        <Container className="grid items-start gap-10 lg:grid-cols-2 lg:gap-[68px]">
          <div className="border-t-4 border-fire">
            {services.map((service, index) => (
              <AccordionItem key={service.id} id={service.id} title={service.title} heading="h2" defaultOpen={index === 0}>
                <p>{service.description}</p>
                <p className="mt-4 font-medium text-charcoal">{service.question}</p>
              </AccordionItem>
            ))}
          </div>
          <div className="lg:sticky lg:top-10">
            <EditorialImage
              {...photographs.halloween}
              alt="Catering counter decorated with pumpkins for Halloween"
              sizes={imageSizes.half}
              className="aspect-[1.6] w-full lg:aspect-[1.12]"
            />
          </div>
        </Container>
      </section>

      <FrequentlyAskedQuestions items={faqs.services} />
      <CallToAction {...cateringEnquiry} />
    </main>
  );
}
