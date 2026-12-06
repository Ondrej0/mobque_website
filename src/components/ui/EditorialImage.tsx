import Image, { type ImageProps } from "next/image";

/** Provide a descriptive alt for content images; use alt="" only for decoration. */
export function EditorialImage({ alt, className = "", ...props }: ImageProps) {
  return <Image alt={alt} className={`h-auto max-w-full object-cover ${className}`} {...props} />;
}
