import { siteConfig } from "./config";
import { absoluteUrl, isIndexable, normalizePath } from "./urls";

export type SchemaNode = { "@type": string; "@id": string; [key: string]: unknown };
export type Breadcrumb = { name: string; path: string };

export function organizationNode(areas: readonly string[]): SchemaNode | undefined {
  const url = absoluteUrl("/");
  if (!url || !isIndexable("/")) return undefined;
  return {
    "@type": "Organization", "@id": `${url}#organization`,
    name: siteConfig.name, url, areaServed: areas,
  };
}

/** Render only when the origin and the corresponding visible content are confirmed. */
export function websiteNode(): SchemaNode | undefined {
  if (!siteConfig.url || siteConfig.indexablePaths.length === 0) return undefined;
  return {
    "@type": "WebSite", "@id": `${siteConfig.url}/#website`,
    url: absoluteUrl("/"), name: siteConfig.name, inLanguage: siteConfig.language,
    publisher: { "@id": `${siteConfig.url}/#organization` },
  };
}

export function webPageNode(
  page: { path: string; name: string; description: string },
  type: "WebPage" | "AboutPage" | "ContactPage" | "ImageGallery" = "WebPage",
): SchemaNode | undefined {
  const url = absoluteUrl(page.path);
  if (!url || !isIndexable(page.path)) return undefined;
  return {
    "@type": type, "@id": `${url}#webpage`, url,
    name: page.name, description: page.description,
    ...(type === "AboutPage" ? { mainEntity: { "@id": `${siteConfig.url}/#organization` } } : {}),
    isPartOf: { "@id": `${siteConfig.url}/#website` },
    inLanguage: siteConfig.language,
  };
}

export function serviceNodes(
  path: string,
  services: readonly { id: string; title: string; description: string }[],
): SchemaNode[] {
  const url = absoluteUrl(path);
  if (!url || !isIndexable(path)) return [];
  return services.map(({ id, title, description }) => ({
    "@type": "Service",
    "@id": `${url}#${id}`,
    name: title,
    description,
    provider: { "@id": `${siteConfig.url}/#organization` },
    mainEntityOfPage: { "@id": `${url}#webpage` },
  }));
}

export function breadcrumbNode(path: string, crumbs: readonly Breadcrumb[]): SchemaNode | undefined {
  const url = absoluteUrl(path);
  if (!url || !isIndexable(path) || crumbs.length < 2 || normalizePath(crumbs.at(-1)!.path) !== normalizePath(path)) return undefined;
  return {
    "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`,
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem", position: index + 1, name: crumb.name, item: absoluteUrl(crumb.path),
    })),
  };
}

export function schemaGraph(...nodes: (SchemaNode | undefined)[]) {
  const byId = new Map<string, SchemaNode>();
  for (const node of nodes) {
    if (!node) continue;
    if (byId.has(node["@id"])) throw new Error(`Duplicate structured-data ID: ${node["@id"]}`);
    byId.set(node["@id"], node);
  }
  const unique = [...byId.values()];
  return unique.length ? { "@context": "https://schema.org", "@graph": unique } : undefined;
}
