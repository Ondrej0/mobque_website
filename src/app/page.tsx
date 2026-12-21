import { imageSizes } from "@/components/ui/imageSizes";
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { FrequentlyAskedQuestions } from "@/components/sections/FrequentlyAskedQuestions";
import { faqs } from "@/content/faqs";
import { CallToAction } from "@/components/sections/CallToAction";
import { EditorialCard } from "@/components/sections/EditorialCard";
import { VideoHero } from "@/components/sections/VideoHero";
import { ActionLink } from "@/components/ui/ActionLink";
import { Container } from "@/components/ui/Container";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { ImageCarousel } from "@/components/ui/ImageCarousel";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cateringEnquiry, coverage, services } from "@/content/catering";
import { photographs } from "@/content/photographs";
import { featuredPhotographs } from "@/content/gallery";
import { createPageMetadata } from "@/lib/seo/metadata";
import { schemaGraph, webPageNode } from "@/lib/seo/structured-data";

const pageContent = {
  path: "/",
  title: "Event Catering in Bristol & the West of England",
  description: "Mo-B-Que provides event and mobile catering in Bristol, Bath and the West of England. Our family has been feeding large crowds for over 40 years.",
};

export const metadata: Metadata = createPageMetadata({
  ...pageContent,
  image: { ...photographs.family, alt: "Mark with his sons Alex and Harry at the catering counter" },
});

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
          <Reveal delay={80}>
            <p className="mt-7 max-w-2xl text-lg text-text-muted sm:text-[19px]">
              Mo-B-Que is a family-run catering company. We serve street food from our mobile catering trailers and provide meals for staff and crews working on site.
            </p>
          </Reveal>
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

      <section id="coverage" className="bg-cream">
        <Container>
          <div className="grid gap-7 border-t border-divider py-14 sm:py-16 lg:grid-cols-2 lg:gap-[68px] lg:py-20">
            <Reveal>
              <SectionHeading>Where we operate</SectionHeading>
            </Reveal>
            <Reveal delay={80}>
              <div className="max-w-xl space-y-5 text-lg text-text-muted sm:text-[19px]">
                <p>{coverage.introduction}</p>
                <p>{coverage.experience}</p>
              </div>
              <ActionLink href="/about#venues" variant="text" className="mt-7">Our work at sporting venues</ActionLink>
            </Reveal>
          </div>
        </Container>
      </section>

      <section id="about" className="bg-charcoal py-16 text-cream sm:py-20 lg:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Reveal>
            <EditorialImage {...photographs.breakfastCounter} alt="Trays of bacon, fried eggs and hash browns at the breakfast counter" sizes={imageSizes.wide} className="aspect-[1.2] w-full" />
          </Reveal>
          <div>
            <Reveal><SectionHeading eyebrow="In the family since the early 1980s." inverse>About <span className="whitespace-nowrap">Mo-B-Que</span></SectionHeading></Reveal>
            <Reveal delay={80}>
              <div className="mt-7 max-w-xl space-y-5 text-lg text-text-light sm:text-[19px]">
                <p>Mark founded Mo-B-Que and still works alongside his sons, Alex and Harry. Both learnt the trade from their dad and now help run the family business.</p>
                <p>We first went to Glastonbury as food traders. In the years that followed, we also took on the job of feeding the festival’s security team.</p>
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
          <Reveal delay={160} className="mt-8 sm:mt-10"><ImageCarousel items={featuredPhotographs} label="People, food and event setups" /></Reveal>
        </Container>
      </section>

      <FrequentlyAskedQuestions items={faqs.home} />
      <CallToAction {...cateringEnquiry} />
    </main>
  );
}
