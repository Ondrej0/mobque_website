import type { Metadata } from "next";
import { siteConfig } from "./config";
import { absoluteUrl, isIndexable, normalizePath } from "./urls";

export interface PageSeo {
  path: string;
  title: string;
  description: string;
  imagePath?: string;
}

/** Pass content shared with the visible page. Indexing requires an approved route and origin. */
export function createPageMetadata(page: PageSeo): Metadata {
  const path = normalizePath(page.path);
  const index = isIndexable(path);
  const canonical = index ? absoluteUrl(path) : undefined;
  const image = page.imagePath && canonical ? absoluteUrl(page.imagePath) : undefined;
  return {
    title: page.title,
    description: page.description,
    robots: { index, follow: index },
    ...(canonical ? {
      alternates: { canonical },
      openGraph: {
        type: "website", locale: siteConfig.locale, siteName: siteConfig.name,
        url: canonical, title: page.title, description: page.description,
        ...(image ? { images: [{ url: image }] } : {}),
      },
      twitter: {
        card: image ? "summary_large_image" : "summary",
        title: page.title, description: page.description,
        ...(image ? { images: [image] } : {}),
      },
    } : {}),
  };
}
