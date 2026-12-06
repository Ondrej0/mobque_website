import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { CallToAction } from "@/components/sections/CallToAction";
import { MenuExperience } from "@/components/sections/MenuExperience";
import { Container } from "@/components/ui/Container";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { findCateringMenu, orderedCateringMenus } from "@/content/menus";
import { createPageMetadata } from "@/lib/seo/metadata";
import { schemaGraph, webPageNode } from "@/lib/seo/structured-data";

const pageContent = {
  title: "Catering Menus",
  description: "Explore MoBQue's provisional catering menus and talk to the team about food that suits your gathering.",
};

export const metadata: Metadata = createPageMetadata({
  path: "/menus",
  title: pageContent.title,
  description: pageContent.description,
  imagePath: "/pexels-enginakyurt-5374420.jpg",
});

export default async function MenusPage({ searchParams }: { searchParams: Promise<{ menu?: string | string[] }> }) {
  const params = await searchParams;
  const requestedMenu = typeof params.menu === "string" ? params.menu : undefined;
  const selectedMenu = findCateringMenu(requestedMenu);

  return (
    <main id="top">
      <JsonLd data={schemaGraph(webPageNode({ path: "/menus", name: pageContent.title, description: pageContent.description }))} />

      <section className="bg-charcoal py-12 text-cream sm:py-16 lg:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <Reveal><SectionHeading as="h1" eyebrow="Our menus" headingClassName="text-cream" className="max-w-2xl">Good food. Something for everyone.</SectionHeading></Reveal>
            <Reveal delay={80}><p className="mt-7 max-w-xl text-[18px] leading-[27px] text-text-light sm:text-[19px] sm:leading-[28.5px]">From an early breakfast to a busy event, we shape generous food around the people you are bringing together.</p></Reveal>
          </div>
          <Reveal delay={80}><EditorialImage src="/pexels-enginakyurt-5374420.jpg" alt="A selection of burgers freshly prepared for catering guests" width={1400} height={1000} priority sizes="(min-width: 1024px) 55vw, 100vw" className="aspect-[1.25] w-full" /></Reveal>
        </Container>
      </section>

      <MenuExperience menus={orderedCateringMenus} initialMenuId={selectedMenu.id} />

      <section className="bg-charcoal py-16 text-cream sm:py-20 lg:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal><EditorialImage src="/pexels-isabella-rubie-297239025-14064592.jpg" alt="Freshly prepared food being served at a catering event" width={1400} height={1000} sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[1.2] w-full" /></Reveal>
          <div>
            <Reveal><SectionHeading eyebrow="Dietary requirements" headingClassName="text-cream" className="max-w-2xl">Let&apos;s talk through the details.</SectionHeading></Reveal>
            <Reveal delay={80}><p className="mt-7 max-w-xl text-[18px] leading-[27px] text-text-light sm:text-[19px] sm:leading-[28.5px]">Please tell us about dietary requirements and allergens when you make your enquiry. We will discuss the options available for your event and confirm what is suitable.</p></Reveal>
          </div>
        </Container>
      </section>

      <CallToAction title="Let&apos;s shape the right menu." description="Tell us about your event and we will help find food and service that suit the occasion." action={{ label: "Make a catering enquiry", href: "/contact" }} />
    </main>
  );
}
