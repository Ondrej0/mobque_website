import type { ReactNode } from "react";
import type { ImageProps } from "next/image";
import { Container } from "@/components/ui/Container";
import { EditorialImage } from "@/components/ui/EditorialImage";

export function MediaText({ image, children, reverse = false }: {
  image: ImageProps;
  children: ReactNode;
  reverse?: boolean;
}) {
  return (
    <section className="py-[54px] lg:py-20">
      <Container className="grid items-center gap-10 md:grid-cols-2 lg:gap-[68px]">
        <div className={reverse ? "md:order-2" : ""}><EditorialImage {...image} className="w-full" /></div>
        <div>{children}</div>
      </Container>
    </section>
  );
}
