import type { ReactNode } from "react";
import { EditorialImage } from "@/components/ui/EditorialImage";
import type { ImageProps } from "next/image";

export function EditorialCard({ title, description, image, visual, eyebrow }: {
  title: ReactNode;
  description: ReactNode;
  image?: ImageProps;
  visual?: ReactNode;
  eyebrow?: string;
}) {
  return (
    <article className="border-t-4 border-fire pt-[17px]">
      {eyebrow && <p className="mb-[21px] text-[18px] font-bold leading-[26.1px] text-fire">{eyebrow}</p>}
      {visual}
      {image && <EditorialImage {...image} className="mb-6 aspect-3/2 w-full" />}
      <h3 className="font-display text-[35px] font-bold leading-[1.15]">{title}</h3>
      <div className="mt-[14px] text-[17px] leading-[24.65px] text-text-muted">{description}</div>
    </article>
  );
}
