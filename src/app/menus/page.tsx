import { imageSizes } from "@/components/ui/imageSizes";
import { photographs } from "@/content/photographs";
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { FrequentlyAskedQuestions } from "@/components/sections/FrequentlyAskedQuestions";
import { faqs } from "@/content/faqs";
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
  path: "/menus",
  title: "Event Catering Menus",
  description: "Plan street food for visitors or meals for staff and crews. Find out what to ask Mo-B-Que about menu choices, serving times and allergens.",
};

export const metadata: Metadata = createPageMetadata({
  ...pageContent,
  image: { ...photographs.burgers, alt: "A burger cut in half on a wooden board" },
});

export default async function MenusPage({ searchParams }: { searchParams: Promise<{ menu?: string | string[] }> }) {
  const params = await searchParams;
  const requestedMenu = typeof params.menu === "string" ? params.menu : undefined;
  const selectedMenu = findCateringMenu(requestedMenu);

  return (
    <main id="top">
      <JsonLd data={schemaGraph(
        webPageNode({ ...pageContent, name: pageContent.title }),
      )} />

      <section className="bg-charcoal py-12 text-cream sm:py-16 lg:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <Reveal><SectionHeading as="h1" eyebrow="Street food for event days." inverse className="max-w-2xl">Event catering menus</SectionHeading></Reveal>
            <Reveal delay={80}><p className="mt-7 max-w-xl text-[18px] leading-[27px] text-text-light sm:text-[19px] sm:leading-[28.5px]">A race day crowd may have just a few minutes to grab a bite. A security team might eat in shifts. We’ll talk through what food would work for the people you’re feeding.</p></Reveal>
          </div>
          <Reveal delay={80}><EditorialImage {...photographs.burgers} alt="A burger cut in half on a wooden board" loading="eager" sizes={imageSizes.wide} className="aspect-[1.25] w-full" /></Reveal>
        </Container>
      </section>

      <MenuExperience menus={orderedCateringMenus} initialMenuId={selectedMenu.id} />

      <section className="bg-charcoal py-16 text-cream sm:py-20 lg:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal><EditorialImage {...photographs.sandwich} alt="A hand holding a toasted sandwich with a melted cheese filling" sizes={imageSizes.narrow} className="aspect-[1.2] w-full" /></Reveal>
          <div>
            <Reveal><SectionHeading eyebrow="Before you choose a menu" inverse className="max-w-2xl">Dietary needs and allergies</SectionHeading></Reveal>
            <Reveal delay={80}><p className="mt-7 max-w-xl text-[18px] leading-[27px] text-text-light sm:text-[19px] sm:leading-[28.5px]">Include any food allergies or dietary requirements in your enquiry. Please check with our team before assuming a dish will be suitable.</p></Reveal>
          </div>
        </Container>
      </section>

      <FrequentlyAskedQuestions items={faqs.menus} />
      <CallToAction {...cateringEnquiry} />
    </main>
  );
}
