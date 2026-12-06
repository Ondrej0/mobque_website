import type { Metadata } from "next";
import { ActionLink } from "@/components/ui/ActionLink";
import { Container } from "@/components/ui/Container";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CallToAction } from "@/components/sections/CallToAction";
import { TeamProfile } from "@/components/sections/TeamProfile";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/seo/metadata";
import { schemaGraph, webPageNode } from "@/lib/seo/structured-data";

const pageContent = {
  title: "About MoBQue",
  description: "Meet MoBQue, the Bristol-based, family-run catering business bringing 30 years of experience to mobile catering and events.",
};

const highlights = ["30 years in catering", "Family-run", "Bristol-based"] as const;

export const metadata: Metadata = createPageMetadata({
  path: "/about",
  title: pageContent.title,
  description: pageContent.description,
  imagePath: "/pexels-magda-ehlers-pexels-34256178.jpg",
});

export default function AboutPage() {
  return (
    <main id="top">
      <JsonLd data={schemaGraph(webPageNode({ path: "/about", name: pageContent.title, description: pageContent.description }))} />

      <section className="bg-charcoal py-12 text-cream sm:py-16 lg:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <Reveal><SectionHeading as="h1" eyebrow="About MoBQue" headingClassName="text-cream" className="max-w-2xl">Family-run. Food-focused. Here for you.</SectionHeading></Reveal>
            <Reveal delay={80}><p className="mt-7 max-w-xl text-[18px] leading-[27px] text-text-light sm:text-[19px] sm:leading-[28.5px]">MoBQue is a Bristol-based, family-run catering business with 30 years of experience bringing good food and reliable service to events.</p></Reveal>
          </div>
          <Reveal delay={80}><EditorialImage src="/pexels-magda-ehlers-pexels-34256178.jpg" alt="Mobile catering trailer ready for service at an outdoor event" width={1400} height={1000} priority sizes="(min-width: 1024px) 55vw, 100vw" className="aspect-[1.25] w-full" /></Reveal>
        </Container>
      </section>

      <section className="bg-cream py-16 sm:py-20 lg:py-24">
        <Container className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <Reveal><SectionHeading eyebrow="Our story" className="max-w-3xl">Three decades. One family. A passion for food.</SectionHeading></Reveal>
            <Reveal delay={80}><div className="mt-8 max-w-2xl space-y-5 text-[18px] leading-[27px] text-text-muted sm:text-[19px] sm:leading-[28.5px]">
              <p>Owned by father-and-son team Mark and Alex Taylor, MoBQue is built on a shared belief that catering should feel personal, well-organised and easy to rely on.</p>
              <p>Mark brings a lifetime of culinary know-how to every menu. Alex keeps the practical side moving, working closely with organisers to understand what their event needs and make the experience run smoothly.</p>
            </div></Reveal>
          </div>
          <Reveal delay={160}><ul className="border-t border-divider">
            {highlights.map((highlight) => <li key={highlight} className="border-b border-divider py-5 font-display text-3xl font-bold uppercase leading-none text-charcoal sm:text-4xl">{highlight}</li>)}
          </ul></Reveal>
        </Container>
      </section>

      <section className="bg-cream py-16 sm:py-20 lg:py-24">
        <Container>
          <Reveal><SectionHeading eyebrow="Meet Mark and Alex" className="max-w-3xl">The people behind the food.</SectionHeading></Reveal>
          <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-2 lg:gap-6">
            <Reveal delay={80}><TeamProfile name="Mark Taylor" role="Co-owner" description="Mark’s love of food shows in the care he brings to flavours, ingredients and preparation. He is happiest shaping food that people genuinely look forward to eating." quote="Can’t say enough how proud I am of Alex. He organises events brilliantly, and really knows how to provide great customer service. I can still beat him at table tennis though." quoteAttribution="Mark on Alex" image={{ src: "/Mark.webp", alt: "Mark Taylor, MoBQue co-owner", width: 900, height: 900 }} /></Reveal>
            <Reveal delay={160}><TeamProfile name="Alex Taylor" role="Co-owner" description="Alex looks after the detail around each event, bringing a calm, practical approach to organisation and customer service from the first conversation onward." quote="My Dad is an amazing chef. He knows exactly which herbs and flavourings to add to a dish to make it taste beyond perfect! I’ve learnt loads from him." quoteAttribution="Alex on Mark" image={{ src: "/Alex.png", alt: "Alex Taylor, MoBQue co-owner", width: 900, height: 900 }} /></Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-fire py-16 text-cream sm:py-20 lg:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal><EditorialImage src="/pexels-isabella-rubie-297239025-14064592.jpg" alt="Freshly prepared food being served at a catering event" width={1400} height={1000} sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[1.2] w-full" /></Reveal>
          <div>
            <Reveal><SectionHeading eyebrow="Our team and standards" headingClassName="text-cream" className="max-w-3xl">Good food. High standards.</SectionHeading></Reveal>
            <Reveal delay={80}><p className="mt-7 max-w-xl text-[18px] leading-[27px] sm:text-[19px] sm:leading-[28.5px]">Behind Mark and Alex is a friendly, professional catering team focused on food that is thoughtfully prepared and service that works around the people running the event.</p></Reveal>
            <Reveal delay={160}><p className="mt-5 max-w-xl text-[18px] leading-[27px] sm:text-[19px] sm:leading-[28.5px]">We listen carefully, keep the details clear and work closely with organisers so guests can get on with enjoying the occasion.</p></Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-cream py-16 sm:py-20 lg:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <Reveal><SectionHeading eyebrow="Where we operate" className="max-w-3xl">Bristol based. Built to go where you go.</SectionHeading></Reveal>
            <Reveal delay={80}><div className="mt-7 max-w-xl space-y-5 text-[18px] leading-[27px] text-text-muted sm:text-[19px] sm:leading-[28.5px]">
              <p>From our Bristol base, MoBQue brings mobile catering vans and event catering to the places people come together.</p>
              <p>Mobile catering gives organisers a flexible way to serve generous food, with a team used to working around the pace and shape of an event.</p>
            </div></Reveal>
            <Reveal delay={160}><ActionLink href="/#services" variant="text" className="mt-8">Explore catering services</ActionLink></Reveal>
          </div>
          <Reveal delay={80}><EditorialImage src="/pexels-sheelu-cyriac-1146481451-25068361.jpg" alt="A generous plate prepared for catering guests" width={1400} height={1000} sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[1.25] w-full" /></Reveal>
        </Container>
      </section>

      <CallToAction id="contact" title="Good food starts with a conversation." description="Tell us what you are planning and we will help shape the right food, rhythm and service around it." action={{ label: "Make a catering enquiry", href: "/#contact" }} />
    </main>
  );
}
