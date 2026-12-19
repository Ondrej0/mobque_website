import { imageSizes } from "@/components/ui/imageSizes";
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { CallToAction } from "@/components/sections/CallToAction";
import { EditorialCard } from "@/components/sections/EditorialCard";
import { VideoHero } from "@/components/sections/VideoHero";
import { ActionLink } from "@/components/ui/ActionLink";
import { Container } from "@/components/ui/Container";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { ImageCarousel } from "@/components/ui/ImageCarousel";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cateringEnquiry, services } from "@/content/catering";
import { allGalleryPhotographs } from "@/content/gallery";
import { createPageMetadata } from "@/lib/seo/metadata";
import { schemaGraph, webPageNode } from "@/lib/seo/structured-data";

const pageContent = {
  path: "/",
  title: "Street Food & Event Catering in South West England",
  description: "Mo-B-Que is a family-run event caterer with over 40 years of experience serving street food at sporting venues, festivals and outdoor events across the South West.",
};

export const metadata: Metadata = createPageMetadata(pageContent);

const homeServices = [...services].sort((a, b) => a.feature.order - b.feature.order);

export default function Home() {
  return (
    <main id="top">
      <JsonLd data={schemaGraph(webPageNode({ ...pageContent, name: pageContent.title }))} />
      <VideoHero />

      <section aria-label="Mo-B-Que highlights" className="bg-fire text-cream">
        <Container className="grid items-center gap-3 py-5 text-center font-display text-2xl font-bold uppercase leading-none sm:grid-cols-3 sm:py-6 lg:text-3xl">
          <p>Family-run.</p>
          <p>Over 40 years.</p>
          <p>South West England.</p>
        </Container>
      </section>

      <section id="services" className="bg-cream py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal><SectionHeading eyebrow="Street food for race days, festivals and shows." className="max-w-3xl">Catering services</SectionHeading></Reveal>
            <Reveal delay={80}><ActionLink href="/services" variant="text" className="whitespace-nowrap">Explore all services</ActionLink></Reveal>
          </div>
          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-x-6 lg:mt-16 lg:gap-y-12">
            {homeServices.map(({ id, title, feature }, index) => (
              <Reveal key={id} delay={(index % 3) * 80}>
                <EditorialCard
                  image={{ ...feature.image, alt: feature.alt, sizes: imageSizes.serviceCard }}
                  title={
                    <a href={`/services#${id}`} className="hover:text-fire focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fire">
                      {feature.title ?? title}&nbsp;<span aria-hidden="true" className="text-fire">→</span>
                    </a>
                  }
                  description={feature.summary}
                />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section id="about" className="bg-charcoal py-16 text-cream sm:py-20 lg:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Reveal>
            <EditorialImage src="/fully_breakfast.webp" alt="Trays of bacon, fried eggs and hash browns at the breakfast counter" width={1086} height={1448} sizes={imageSizes.wide} className="aspect-[1.2] w-full" />
          </Reveal>
          <div>
            <Reveal><SectionHeading eyebrow="In the family since the early 1980s." inverse>About Mo-B-Que</SectionHeading></Reveal>
            <Reveal delay={80}>
              <div className="mt-7 max-w-xl space-y-5 text-lg text-text-light sm:text-[19px]">
                <p>Mark founded Mo-B-Que and still works alongside his sons, Alex and Harry. Together with our catering team, we feed crowds across the South West of England.</p>
                <p>At Bath City Football Club, we’ve been the principal caterers for over 25 years. We know just how many people want something to eat when the half-time whistle blows.</p>
              </div>
            </Reveal>
            <Reveal delay={160}><ActionLink href="/about" variant="textInverse" className="mt-8">Read our family story</ActionLink></Reveal>
          </div>
        </Container>
      </section>

      <section id="gallery" className="bg-cream text-charcoal">
        <Container className="py-16 sm:py-20 lg:py-24">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal><SectionHeading eyebrow="Food on the move.">Catering gallery</SectionHeading></Reveal>
            <Reveal delay={80}><ActionLink href="/gallery" variant="text">Explore the full gallery</ActionLink></Reveal>
          </div>
          <Reveal delay={160} className="mt-8 sm:mt-10"><ImageCarousel items={allGalleryPhotographs} label="Food and mobile catering" /></Reveal>
        </Container>
      </section>

      <CallToAction {...cateringEnquiry} />
    </main>
  );
}
