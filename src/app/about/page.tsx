import { imageSizes } from "@/components/ui/imageSizes";
import { photographs } from "@/content/photographs";
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { CallToAction } from "@/components/sections/CallToAction";
import { MediaText } from "@/components/sections/MediaText";
import { ActionLink } from "@/components/ui/ActionLink";
import { Container } from "@/components/ui/Container";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cateringEnquiry } from "@/content/catering";
import { createPageMetadata } from "@/lib/seo/metadata";
import { schemaGraph, webPageNode } from "@/lib/seo/structured-data";

const pageContent = {
  path: "/about",
  title: "Our Family Catering Business",
  description: "Meet Mark and his sons Alex and Harry, and discover how Mo-B-Que grew from a family business in the early 1980s to catering at circuits, grounds and festivals.",
};

export const metadata: Metadata = createPageMetadata({
  ...pageContent,
  imagePath: photographs.van.src,
});

const venues = [
  {
    name: "Castle Combe Circuit",
    tenure: "Over 40 years",
    story: "Race weekends have been part of our family’s life for more than four decades. At the circuit we work around the race programme, serving spectators between races.",
  },
  {
    name: "Bath City Football Club",
    tenure: "Over 25 years",
    story: "At the football ground, the half-time whistle sets the pace. Our job is to get supporters fed and back to the action before the second half.",
  },
];

export default function AboutPage() {
  return (
    <main id="top">
      <JsonLd data={schemaGraph(webPageNode({ ...pageContent, name: pageContent.title }))} />

      <section className="bg-charcoal py-12 text-cream sm:py-16 lg:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <Reveal>
              <SectionHeading as="h1" eyebrow="Two generations behind the counter." inverse>
                About Mo-B-Que
              </SectionHeading>
            </Reveal>
            <Reveal delay={80}>
              <div className="mt-7 max-w-xl space-y-5 text-lg text-text-light sm:text-[19px]">
                <p>Mark started Mo-B-Que in the early 1980s. More than 40 years on, he’s still involved in the business, working alongside his sons, Alex and Harry.</p>
                <p>Alex and Harry learnt the trade from their dad. Today they’re growing the family business with a team of experienced caterers, working mainly across the South West of England.</p>
              </div>
            </Reveal>
          </div>
          <Reveal delay={80}>
            <EditorialImage src="/mark_alex_harry.jpeg" alt="Three members of the catering team in front of the counter" width={1200} height={1151} loading="eager" sizes={imageSizes.wide} className="aspect-[1.25] w-full" />
          </Reveal>
        </Container>
      </section>

      <section id="venues" className="bg-cream py-16 sm:py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Race days and match days.">Catering at sporting venues</SectionHeading>
            <p className="mt-7 max-w-2xl text-lg text-text-muted sm:text-[19px]">
              We’re the principal caterers at two sporting venues in the South West. Between them, they’ve given us decades of practice serving a big crowd in a short break.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:mt-14 lg:gap-[68px]">
            {venues.map((venue, index) => (
              <Reveal key={venue.name} delay={index * 80}>
                <article className="border-t-4 border-fire pt-5">
                  <p className="text-lg font-bold text-fire">{venue.tenure}</p>
                  <h3 className="mt-3 font-display text-4xl font-bold leading-none sm:text-5xl">{venue.name}</h3>
                  <p className="mt-5 max-w-lg text-[17px] text-text-muted">{venue.story}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <div className="bg-charcoal text-cream">
        <MediaText image={{ src: "/glastonbury_festival.webp", alt: "A crowd watching a festival stage at night", width: 1440, height: 960, sizes: imageSizes.mediaText }}>
          <Reveal>
            <SectionHeading eyebrow="It started with a stall at Glastonbury." inverse>Festival catering</SectionHeading>
          </Reveal>
          <Reveal delay={80}>
            <div className="mt-7 max-w-xl space-y-5 text-lg text-text-light sm:text-[19px]">
              <p>We first went to Glastonbury as food traders, serving festivalgoers. Over the years we took on large catering contracts for the security teams at Glastonbury, Reading, WOMAD and other festivals.</p>
              <p>Feeding a crew brings a different challenge. When people are working in shifts, we need to know how many will come off duty together and how long they have to eat.</p>
            </div>
            <ActionLink href="/services" variant="textInverse" className="mt-8">Explore catering services</ActionLink>
          </Reveal>
        </MediaText>
      </div>

      <CallToAction {...cateringEnquiry} />
    </main>
  );
}
