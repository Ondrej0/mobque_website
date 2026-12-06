import type { ImageProps } from "next/image";
import { ActionLink } from "@/components/ui/ActionLink";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export type ServiceFeatureProps = {
  title: string;
  description: readonly string[];
  image: ImageProps;
  reverse?: boolean;
};

/**
 * The repeated editorial treatment for a service. Content stays with the page,
 * so services can be changed without changing this presentation pattern.
 */
export function ServiceFeature({ title, description, image, reverse = false }: ServiceFeatureProps) {
  return (
    <article className="grid items-center gap-10 lg:grid-cols-2 lg:gap-[68px]">
      <Reveal className={reverse ? "lg:order-2" : ""}>
        <EditorialImage {...image} className="aspect-[1.22] w-full" />
      </Reveal>
      <div className={reverse ? "lg:order-1" : ""}>
        <Reveal>
          <SectionHeading as="h2" eyebrow="Catering services" className="max-w-xl">
            {title}
          </SectionHeading>
        </Reveal>
        <Reveal delay={80}>
          <div className="mt-7 max-w-xl space-y-5 text-[18px] leading-[27px] text-text-muted sm:text-[19px] sm:leading-[28.5px]">
            {description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </Reveal>
        <Reveal delay={160}>
          <ActionLink href="/contact" variant="text" className="mt-8">Discuss your event</ActionLink>
        </Reveal>
      </div>
    </article>
  );
}
