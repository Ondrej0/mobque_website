import type { ReactNode } from "react";
import { EditorialImage } from "@/components/ui/EditorialImage";
import type { ImageProps } from "next/image";

export function EditorialCard({ title, description, image, eyebrow }: {
  title: string;
  description: ReactNode;
  image?: ImageProps;
  eyebrow?: string;
}) {
  return (
    <article className="border-t-4 border-fire pt-5">
      {eyebrow && <p className="mb-5 text-sm font-bold text-fire">{eyebrow}</p>}
      {image && <EditorialImage {...image} className="mb-6 w-full" />}
      <h3 className="font-display text-3xl font-bold leading-none">{title}</h3>
      <div className="mt-4 text-text-muted">{description}</div>
    </article>
  );
}
