import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/seo/config";
import { absoluteUrl } from "@/lib/seo/urls";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteConfig.url) return [];
  return siteConfig.indexablePaths.map((path) => ({ url: absoluteUrl(path)! }));
}
