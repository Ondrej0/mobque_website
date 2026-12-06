import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { CallToAction } from "@/components/sections/CallToAction";
import { ServiceFeature, type ServiceFeatureProps } from "@/components/sections/ServiceFeature";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { createPageMetadata } from "@/lib/seo/metadata";
import { schemaGraph, webPageNode } from "@/lib/seo/structured-data";

const pageContent = {
  title: "Catering Services",
  description: "Explore MoBQue's flexible mobile catering for corporate gatherings, events and on-site service in Bristol.",
};

/** Provisional services: update, reorder, add or remove entries here as requirements are confirmed. */
const services: readonly ServiceFeatureProps[] = [
  {
    title: "Corporate and workplace catering",
    description: [
      "From company events to staff gatherings, we work with organisers to shape catering around the occasion and the people attending.",
      "Whatever the brief, our approach is personal and practical: good food, clear communication and a service that fits the day.",
    ],
    image: { src: "/pexels-isabella-rubie-297239025-14064592.jpg", alt: "Freshly prepared food being served at a company gathering", width: 1400, height: 1000, sizes: "(min-width: 1024px) 45vw, 100vw" },
  },
  {
    title: "Event catering",
    description: [
      "MoBQue brings thoughtful mobile catering to public and private events, outdoor gatherings, festivals and other occasions worth bringing people together for.",
      "Our team works with the pace and shape of your event, preparing and serving food that feels right at home in the setting.",
    ],
    image: { src: "/pexels-sheelu-cyriac-1146481451-25068361.jpg", alt: "A generously prepared plate ready for guests at an event", width: 1400, height: 1000, sizes: "(min-width: 1024px) 45vw, 100vw" },
    reverse: true,
  },
  {
    title: "On-site catering",
    description: [
      "Our mobile catering vans bring the kitchen to your location, giving organisers a flexible way to serve good food wherever people are gathering.",
      "We take time to understand the site and the occasion, then work with you to plan a catering arrangement that suits the environment.",
    ],
    image: { src: "/pexels-magda-ehlers-pexels-34256178.jpg", alt: "Mobile catering trailer set up for outdoor service", width: 1400, height: 1000, sizes: "(min-width: 1024px) 45vw, 100vw" },
  },
];

const strengths = [
  "30 years of catering experience",
  "Family-run, personal service",
  "Flexible mobile catering",
  "Used to working with event organisers",
  "Good food and reliable service",
] as const;

const process = [
  { title: "Tell us about your event", description: "Share the occasion, location, what you are planning and an idea of the people you expect to welcome." },
  { title: "Shape the catering", description: "We will talk through your brief and work with you on a catering arrangement that suits the event." },
  { title: "Good food. Reliable service.", description: "On the day, our team delivers the agreed service so you can focus on the people you have brought together." },
] as const;

export const metadata: Metadata = createPageMetadata({
  path: "/services",
  title: pageContent.title,
  description: pageContent.description,
  imagePath: "/pexels-magda-ehlers-pexels-34256178.jpg",
});

export default function ServicesPage() {
  return (
    <main id="top">
      <JsonLd data={schemaGraph(webPageNode({ path: "/services", name: pageContent.title, description: pageContent.description }))} />

      <section className="bg-charcoal py-12 text-cream sm:py-16 lg:py-20">
        <Container className="max-w-[1440px]">
          <Reveal><SectionHeading as="h1" eyebrow="Catering services" headingClassName="text-cream" className="max-w-3xl">Your brief. Our firepower.</SectionHeading></Reveal>
          <Reveal delay={80}><p className="mt-7 max-w-xl text-[18px] leading-[27px] text-text-light sm:text-[19px] sm:leading-[28.5px]">Flexible mobile catering, shaped around the people, place and purpose of your event. With 30 years of experience, we know how to work alongside organisers and keep food service moving smoothly.</p></Reveal>
        </Container>
      </section>

      <section className="bg-cream py-16 sm:py-20 lg:py-24">
        <Container className="space-y-16 sm:space-y-20 lg:space-y-24">
          {services.map((service) => <ServiceFeature key={service.title} {...service} />)}
        </Container>
      </section>

      <section className="bg-charcoal py-16 text-cream sm:py-20 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal><SectionHeading eyebrow="Why choose MoBQue" headingClassName="text-cream" className="max-w-xl">A safe pair of hands, with plenty of flavour.</SectionHeading></Reveal>
          <Reveal delay={80}><ul className="border-t border-text-light/30">
            {strengths.map((strength) => <li key={strength} className="border-b border-text-light/30 py-5 font-display text-3xl font-bold uppercase leading-none text-cream sm:text-4xl">{strength}</li>)}
          </ul></Reveal>
        </Container>
      </section>

      <section className="bg-cream py-16 sm:py-20 lg:py-24">
        <Container>
          <Reveal><SectionHeading eyebrow="How it works" className="max-w-2xl">A straightforward way to start.</SectionHeading></Reveal>
          <div className="mt-12 grid gap-10 border-t border-divider pt-7 md:grid-cols-3 md:gap-6 lg:mt-16">
            {process.map((step, index) => <Reveal key={step.title} delay={(index + 1) * 80}><article>
              <h2 className="max-w-sm font-display text-3xl font-bold uppercase leading-[0.95] text-charcoal">{step.title}</h2>
              <p className="mt-4 max-w-sm text-[17px] leading-[24.65px] text-text-muted">{step.description}</p>
            </article></Reveal>)}
          </div>
        </Container>
      </section>

      <CallToAction title="Good food starts with a conversation." description="Tell us what you are planning and we will help shape the right food, rhythm and service around it." action={{ label: "Make a catering enquiry", href: "/contact" }} />
    </main>
  );
}
