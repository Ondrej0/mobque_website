import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { GalleryExperience } from "@/components/sections/GalleryExperience";
import { CallToAction } from "@/components/sections/CallToAction";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { findGalleryAlbum, orderedGalleryAlbums } from "@/content/gallery";
import { createPageMetadata } from "@/lib/seo/metadata";
import { schemaGraph, webPageNode } from "@/lib/seo/structured-data";

const pageContent = {
  title: "MoBQue Gallery",
  description: "Explore a selection of MoBQue food photography and meet the people behind the catering.",
};

export const metadata: Metadata = createPageMetadata({
  path: "/gallery",
  title: pageContent.title,
  description: pageContent.description,
  imagePath: "/pexels-enginakyurt-5374420.jpg",
});

export default async function GalleryPage({ searchParams }: { searchParams: Promise<{ album?: string | string[] }> }) {
  const params = await searchParams;
  const requestedAlbum = typeof params.album === "string" ? params.album : undefined;
  const selectedAlbum = findGalleryAlbum(requestedAlbum);

  return (
    <main id="top">
      <JsonLd data={schemaGraph(webPageNode({ path: "/gallery", name: pageContent.title, description: pageContent.description }))} />
      <section className="bg-charcoal py-12 text-cream sm:py-16 lg:py-20">
        <Container>
          <Reveal><SectionHeading as="h1" eyebrow="Our gallery" headingClassName="text-cream" className="max-w-3xl">A taste of what we do.</SectionHeading></Reveal>
          <Reveal delay={80}><p className="mt-7 max-w-2xl text-[18px] leading-[27px] text-text-light sm:text-[19px] sm:leading-[28.5px]">A look at the food we make and the people behind MoBQue. Select an album to explore the collection.</p></Reveal>
        </Container>
      </section>

      <GalleryExperience albums={orderedGalleryAlbums} initialAlbumId={selectedAlbum.id} />
      <CallToAction title="Let&apos;s make your event memorable." description="Tell us what you are planning and we will help shape food and service around the occasion." action={{ label: "Make a catering enquiry", href: "/contact" }} />
    </main>
  );
}
