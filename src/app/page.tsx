import type { Metadata } from "next";
import { ActionLink } from "@/components/ui/ActionLink";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VisualPlaceholder } from "@/components/ui/VisualPlaceholder";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { EditorialCard } from "@/components/sections/EditorialCard";
import { MediaText } from "@/components/sections/MediaText";
import { CallToAction } from "@/components/sections/CallToAction";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/seo/metadata";
import { schemaGraph, webPageNode } from "@/lib/seo/structured-data";

const pageContent = {
  title: "Food with a point of view",
  description: "MoBQue brings generous food, considered detail and an easy sense of occasion to the moments people remember.",
};

export const metadata: Metadata = createPageMetadata({
  path: "/",
  title: pageContent.title,
  description: pageContent.description,
});

export default function Home() {
  return (
    <main>
      <JsonLd data={schemaGraph(webPageNode({ path: "/", name: pageContent.title, description: pageContent.description }))} />

      <section className="bg-cream text-charcoal">
        <Container className="grid items-center gap-12 py-[54px] sm:py-20 lg:grid-cols-[0.95fr_1.05fr] lg:gap-[68px] lg:py-[84px]">
          <div>
            <p className="mb-5 text-[13px] font-bold leading-[18.85px] text-fire">Food / people / place</p>
            <h1 className="max-w-2xl font-display text-[clamp(4rem,8vw,7rem)] font-bold uppercase leading-[0.88] tracking-[-0.02em]">
              Food with<br /><span className="text-fire">a point</span><br />of view.
            </h1>
            <p className="mt-8 max-w-[510px] text-[19px] leading-[28.5px] text-text-muted">{pageContent.description}</p>
            <div className="mt-9 flex flex-wrap gap-6">
              <ActionLink href="#contact">Plan something good</ActionLink>
              <ActionLink href="#what-we-make" variant="text">See the approach</ActionLink>
            </div>
          </div>
          <EditorialImage src="/placeholder-kitchen.svg" alt="Temporary placeholder for a MoBQue food photograph" width={900} height={700} priority className="aspect-[1.126] w-full object-cover" />
        </Container>
      </section>

      <section id="approach" className="bg-charcoal py-[54px] text-cream sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-[68px]">
          <SectionHeading eyebrow="01 / The approach" headingClassName="text-cream">Make room for the good stuff.</SectionHeading>
          <div className="max-w-2xl space-y-6 text-[19px] leading-[28.5px] text-text-light">
            <p>MoBQue is a provisional catering concept built around food that feels generous, thoughtful and at home in its setting.</p>
            <p>From the first idea to the last plate, the details should feel clear, warm and quietly confident. This homepage is the first expression of that direction.</p>
            <ActionLink href="#what-we-make" variant="text" className="text-cream">Explore the work</ActionLink>
          </div>
        </Container>
      </section>

      <section id="what-we-make" className="border-t border-divider bg-button-cream py-[54px] sm:py-20">
        <Container>
          <SectionHeading eyebrow="02 / What we make" className="max-w-3xl">Built around your moment.</SectionHeading>
          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-6 lg:gap-6">
            <EditorialCard eyebrow="01" title="Gatherings" description={<p>Menus with a sense of occasion, shaped for the people around the table.</p>} visual={<VisualPlaceholder label="Shared tables" tone="dark" className="mb-6 min-h-56" />} />
            <EditorialCard eyebrow="02" title="Work days" description={<p>Food that keeps a room moving, from first coffee to the final shared plate.</p>} visual={<VisualPlaceholder label="Good energy" tone="red" className="mb-6 min-h-56" />} />
            <EditorialCard eyebrow="03" title="Good ideas" description={<p>Flexible support for a launch, a celebration or a reason still taking shape.</p>} visual={<VisualPlaceholder label="Fresh thinking" tone="light" className="mb-6 min-h-56" />} />
          </div>
        </Container>
      </section>

      <MediaText image={{ src: "/placeholder-kitchen.svg", alt: "Temporary placeholder for a MoBQue kitchen photograph", width: 900, height: 700 }} reverse>
        <SectionHeading eyebrow="03 / The detail">The feeling is in the details.</SectionHeading>
        <p className="mt-7 max-w-xl text-[19px] leading-[28.5px] text-text-muted">The right menu, the right rhythm, the right amount of surprise. We are building a catering experience that is as considered as it is easy to be around.</p>
        <ActionLink href="#contact" variant="text" className="mt-8">Start with a conversation</ActionLink>
      </MediaText>

      <CallToAction title="Have a moment worth making more of?" description="Tell us what you are planning. The details can come later." action={{ label: "Get in touch", href: "#contact" }} />

      <section id="contact" className="bg-cream py-[54px] sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:gap-20">
          <SectionHeading eyebrow="04 / Contact">Let&apos;s make a plan.</SectionHeading>
          <div className="max-w-xl text-[19px] leading-[28.5px] text-text-muted">
            <p>This is a provisional homepage, so contact details and booking flows are intentionally not published yet.</p>
            <p className="mt-6">When the business details are confirmed, this section is ready to connect to the approved contact pathway.</p>
          </div>
        </Container>
      </section>
    </main>
  );
}
