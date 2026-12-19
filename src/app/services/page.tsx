import { imageSizes } from "@/components/ui/imageSizes";
import { photographs } from "@/content/photographs";
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { CallToAction } from "@/components/sections/CallToAction";
import { ServiceFeature } from "@/components/sections/ServiceFeature";
import { Container } from "@/components/ui/Container";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cateringEnquiry, services } from "@/content/catering";
import { createPageMetadata } from "@/lib/seo/metadata";
import { schemaGraph, webPageNode } from "@/lib/seo/structured-data";

const pageContent = {
  path: "/services",
  title: "Event Catering Services in the South West",
  description: "Explore high-volume catering for motorsport, festivals, shows and corporate events, including mobile catering trailers and meals for staff on site.",
};

export const metadata: Metadata = createPageMetadata({
  ...pageContent,
  imagePath: photographs.burgers.src,
});

export default function ServicesPage() {
  return (
    <main id="top">
      <JsonLd data={schemaGraph(webPageNode({ ...pageContent, name: pageContent.title }))} />

      <section className="bg-charcoal py-12 text-cream sm:py-16 lg:py-20">
        <Container className="grid gap-7 lg:grid-cols-2 lg:items-end lg:gap-[68px]">
          <Reveal>
            <SectionHeading as="h1" eyebrow="Catering services" inverse>
              Event catering for big crowds.
            </SectionHeading>
          </Reveal>
          <Reveal delay={80}>
            <p className="max-w-xl text-lg text-text-light sm:text-[19px]">
              We serve street food to spectators, festivalgoers and the teams behind the scenes across the South West of England. We work from mobile catering trailers and permanent kitchens at venues.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-cream py-12 sm:py-16 lg:py-20" aria-label="Explore catering services">
        <Container className="grid items-start gap-10 lg:grid-cols-2 lg:gap-[68px]">
          <div className="border-t-4 border-fire">
            {services.map((service, index) => (
              <ServiceFeature key={service.id} {...service} defaultOpen={index === 0} />
            ))}
          </div>
          <div className="lg:sticky lg:top-10">
            <EditorialImage
              src="/halloween.jpeg"
              alt="Catering counter decorated with pumpkins for Halloween"
              width={1600} height={1200} sizes={imageSizes.half}
              className="aspect-[1.6] w-full lg:aspect-[1.12]"
            />
          </div>
        </Container>
      </section>

      <CallToAction {...cateringEnquiry} />
    </main>
  );
}
