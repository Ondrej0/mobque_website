import type { Metadata } from "next";
import { ActionLink } from "@/components/ui/ActionLink";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Reveal } from "@/components/ui/Reveal";
import { VideoHero } from "@/components/sections/VideoHero";
import { CallToAction } from "@/components/sections/CallToAction";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/seo/metadata";
import { schemaGraph, webPageNode } from "@/lib/seo/structured-data";

const pageContent = {
  title: "Great food. Reliable service.",
  description: "MoBQue brings thoughtful menus, calm delivery and food that gives every gathering its own sense of occasion.",
};

const services = [
  { number: "01", title: "Corporate and workplace catering", description: "Food that keeps teams well-fed, focused and ready for the next good idea.", image: "/pexels-enginakyurt-5374420.jpg", alt: "Close-up of burgers prepared for a gathering" },
  { number: "02", title: "Event catering", description: "A generous, considered menu for celebrations, launches and everything worth bringing people together for.", image: "/pexels-sheelu-cyriac-1146481451-25068361.jpg", alt: "A plated breakfast spread prepared for guests" },
  { number: "03", title: "On-site catering", description: "Flexible food service, delivered with a practical approach and a little bit of theatre.", image: "/pexels-magda-ehlers-pexels-34256178.jpg", alt: "A catering trailer ready for service" },
] as const;

const gallery = [
  { image: "/pexels-enginakyurt-5374420.jpg", alt: "Burgers prepared for a catering event", caption: "Food" },
  { image: "/pexels-isabella-rubie-297239025-14064592.jpg", alt: "Freshly prepared food being served", caption: "Gatherings" },
  { image: "/pexels-magda-ehlers-pexels-34256178.jpg", alt: "Catering trailer at an outdoor event", caption: "On the road" },
  { image: "/pexels-sheelu-cyriac-1146481451-25068361.jpg", alt: "A generous plate prepared for guests", caption: "Menus" },
  { image: "/pexels-thisismitchhere-17201458.jpg", alt: "Food close-up from a catering service", caption: "Details" },
  { image: "/pexels-zubephotography-40864108.jpg", alt: "A prepared dish ready to share", caption: "The table" },
] as const;

export const metadata: Metadata = createPageMetadata({ path: "/", title: pageContent.title, description: pageContent.description });

export default function Home() {
  return (
    <main id="top">
      <JsonLd data={schemaGraph(webPageNode({ path: "/", name: pageContent.title, description: pageContent.description }))} />
      <VideoHero />

      <section aria-label="MoBQue highlights" className="bg-fire text-cream">
        <Container className="grid gap-3 py-5 text-center font-display text-2xl font-bold uppercase leading-none sm:grid-cols-3 sm:py-6 sm:text-3xl">
          <p>Family-run.</p><p>Food-focused.</p><p>Personally delivered.</p>
        </Container>
      </section>

      <section id="services" className="bg-cream py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal><SectionHeading eyebrow="Catering services" className="max-w-3xl">Your people. Your kind of gathering.</SectionHeading></Reveal>
            <Reveal delay={80}><ActionLink href="#gallery" variant="text" className="shrink-0">Explore all services</ActionLink></Reveal>
          </div>
          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-6 lg:mt-16">
            {services.map((service) => (
              <Reveal key={service.number} delay={Number(service.number) * 80}><article className="border-t-4 border-fire pt-4">
                <p className="mb-5 text-lg font-bold leading-none text-fire">{service.number}</p>
                <EditorialImage src={service.image} alt={service.alt} width={1200} height={800} sizes="(min-width: 768px) 33vw, 100vw" className="aspect-[1.35] w-full" />
                <h2 className="mt-6 max-w-sm font-display text-3xl font-bold uppercase leading-[0.95]">{service.title}</h2>
                <p className="mt-4 max-w-sm text-[17px] leading-[24.65px] text-text-muted">{service.description}</p>
              </article></Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section id="about" className="bg-charcoal py-16 text-cream sm:py-20 lg:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Reveal><EditorialImage src="/pexels-magda-ehlers-pexels-34256178.jpg" alt="MoBQue catering trailer ready for service" width={1400} height={1000} sizes="(min-width: 1024px) 55vw, 100vw" className="aspect-[1.2] w-full" /></Reveal>
          <div>
            <Reveal><SectionHeading eyebrow="About MoBQue" headingClassName="text-cream">A familiar face. A safe pair of hands.</SectionHeading></Reveal>
            <Reveal delay={80}><div className="mt-7 max-w-xl space-y-5 text-[18px] leading-[27px] text-text-light sm:text-[19px] sm:leading-[28.5px]">
              <p>MoBQue is a catering team built around generous food, clear thinking and the kind of service that lets hosts stay present.</p>
              <p>From first conversation to final plate, we keep the details considered and the experience easy to be around.</p>
            </div></Reveal>
            <Reveal delay={160}><ActionLink href="#contact" variant="text" className="mt-8 text-cream">Learn more about us</ActionLink></Reveal>
          </div>
        </Container>
      </section>

      <section id="gallery" className="bg-charcoal text-cream">
        <Container className="border-t border-text-light/30 py-16 sm:py-20 lg:py-24">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal><SectionHeading eyebrow="Gallery" headingClassName="text-cream">A taste of what we do.</SectionHeading></Reveal>
            <Reveal delay={80}><ActionLink href="#contact" variant="text" className="shrink-0 text-cream">Explore the full gallery</ActionLink></Reveal>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:mt-16 lg:grid-cols-6">
            {gallery.map((item) => (
              <Reveal key={item.image} delay={gallery.indexOf(item) * 80}><figure className="group relative overflow-hidden rounded-[var(--image-radius)] [box-shadow:var(--image-shadow)]">
                <EditorialImage src={item.image} alt={item.alt} width={1200} height={800} sizes="(min-width: 640px) 33vw, 50vw" className="aspect-[1.15] w-full transition-transform duration-500 group-hover:scale-105" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/80 to-transparent px-4 pb-3 pt-8 text-xs font-bold uppercase tracking-[0.08em] text-cream">{item.caption}</figcaption>
              </figure></Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CallToAction id="contact" title="Good food starts with a conversation." description="Tell us what you are planning and we will help shape the right food, rhythm and service around it." action={{ label: "Make a catering enquiry", href: "#contact" }} />
    </main>
  );
}
