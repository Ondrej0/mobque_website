import { photographs } from "@/content/photographs";
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { GalleryExperience } from "@/components/sections/GalleryExperience";
import { CallToAction } from "@/components/sections/CallToAction";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { findGalleryAlbum, orderedGalleryAlbums } from "@/content/gallery";
import { cateringEnquiry } from "@/content/catering";
import { createPageMetadata } from "@/lib/seo/metadata";
import { schemaGraph, webPageNode } from "@/lib/seo/structured-data";

const pageContent = {
  title: "Food & Mobile Catering Gallery",
  description: "Browse illustrative photos of street food, mobile catering vans and trailers.",
};

export const metadata: Metadata = createPageMetadata({
  path: "/gallery",
  title: pageContent.title,
  description: pageContent.description,
  imagePath: photographs.burgers.src,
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
          <Reveal><SectionHeading as="h1" eyebrow="Food on the move." inverse className="max-w-3xl">Event catering gallery</SectionHeading></Reveal>
          <Reveal delay={80}><p className="mt-7 max-w-2xl text-[18px] leading-[27px] text-text-light sm:text-[19px] sm:leading-[28.5px]">Browse examples of street food and mobile catering. These photos are for illustration.</p></Reveal>
        </Container>
      </section>

      <GalleryExperience albums={orderedGalleryAlbums} initialAlbumId={selectedAlbum.id} />
      <CallToAction {...cateringEnquiry} />
    </main>
  );
}
