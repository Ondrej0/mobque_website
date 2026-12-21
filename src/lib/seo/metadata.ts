import type { Metadata } from "next";
import { siteConfig } from "./config";
import { absoluteUrl, isIndexable, normalizePath } from "./urls";

export interface PageSeo {
  path: string;
  title: string;
  description: string;
  image?: { src: string; width: number; height: number; alt: string };
}

/** Pass content shared with the visible page. Indexing requires an approved route and origin. */
export function createPageMetadata(page: PageSeo): Metadata {
  const path = normalizePath(page.path);
  const index = isIndexable(path);
  const canonical = index ? absoluteUrl(path) : undefined;
  const image = page.image && canonical ? {
    url: absoluteUrl(page.image.src)!,
    width: page.image.width, height: page.image.height, alt: page.image.alt,
  } : undefined;
  const brandedTitle = `${page.title} | ${siteConfig.name}`;
  return {
    // The root layout's template only applies to child route segments.
    title: path === "/" ? { absolute: brandedTitle } : page.title,
    description: page.description,
    robots: { index, follow: index },
    ...(canonical ? {
      alternates: { canonical },
      openGraph: {
        type: "website", locale: siteConfig.locale, siteName: siteConfig.name,
        url: canonical, title: brandedTitle, description: page.description,
        ...(image ? { images: [image] } : {}),
      },
      twitter: {
        card: image ? "summary_large_image" : "summary",
        title: brandedTitle, description: page.description,
        ...(image ? { images: [image] } : {}),
      },
    } : {}),
  };
}
