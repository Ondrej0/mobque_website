import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { CallToAction } from "@/components/sections/CallToAction";
import { MenuExperience } from "@/components/sections/MenuExperience";
import { Container } from "@/components/ui/Container";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { findCateringMenu, orderedCateringMenus } from "@/content/menus";
import { cateringEnquiry } from "@/content/catering";
import { createPageMetadata } from "@/lib/seo/metadata";
import { schemaGraph, webPageNode } from "@/lib/seo/structured-data";

const pageContent = {
  title: "Sample Event Catering Menus",
  description: "Browse sample street food menus and tell Mo-B-Que about your event, expected numbers and serving times.",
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
            <Reveal><SectionHeading as="h1" eyebrow="Street food for event days." inverse className="max-w-2xl">Sample catering menus</SectionHeading></Reveal>
            <Reveal delay={80}><p className="mt-7 max-w-xl text-[18px] leading-[27px] text-text-light sm:text-[19px] sm:leading-[28.5px]">A race day crowd may have just a few minutes to grab a bite. A security team might eat in shifts. Who are you feeding, and how much time will they have?</p></Reveal>
          </div>
          <Reveal delay={80}><EditorialImage src="/pexels-enginakyurt-5374420.jpg" alt="A selection of burgers freshly prepared for catering guests" width={1400} height={1000} priority sizes="(min-width: 1024px) 55vw, 100vw" className="aspect-[1.25] w-full" /></Reveal>
        </Container>
      </section>

      <MenuExperience menus={orderedCateringMenus} initialMenuId={selectedMenu.id} />

      <section className="bg-charcoal py-16 text-cream sm:py-20 lg:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal><EditorialImage src="/pexels-isabella-rubie-297239025-14064592.jpg" alt="A hand holding a toasted sandwich with a melted cheese filling" width={1400} height={1000} sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[1.2] w-full" /></Reveal>
          <div>
            <Reveal><SectionHeading eyebrow="What do your guests need?" inverse className="max-w-2xl">Dietary needs and allergies</SectionHeading></Reveal>
            <Reveal delay={80}><p className="mt-7 max-w-xl text-[18px] leading-[27px] text-text-light sm:text-[19px] sm:leading-[28.5px]">Include any dietary requirements and food allergies in your enquiry so we can discuss them when planning the menu.</p></Reveal>
          </div>
        </Container>
      </section>

      <CallToAction {...cateringEnquiry} />
    </main>
  );
}
