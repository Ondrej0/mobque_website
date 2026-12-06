import { siteConfig } from "./config";
import { absoluteUrl, isIndexable, normalizePath } from "./urls";

export type SchemaNode = { "@type": string; "@id": string; [key: string]: unknown };
export type Breadcrumb = { name: string; path: string };

/** Render only when the origin and the corresponding visible content are confirmed. */
export function websiteNode(): SchemaNode | undefined {
  if (!siteConfig.url || siteConfig.indexablePaths.length === 0) return undefined;
  return {
    "@type": "WebSite", "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url, name: siteConfig.name, inLanguage: siteConfig.language,
  };
}

export function webPageNode(page: { path: string; name: string; description: string }): SchemaNode | undefined {
  const url = absoluteUrl(page.path);
  if (!url || !isIndexable(page.path)) return undefined;
  return {
    "@type": "WebPage", "@id": `${url}#webpage`, url,
    name: page.name, description: page.description,
    isPartOf: { "@id": `${siteConfig.url}/#website` },
    inLanguage: siteConfig.language,
  };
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
