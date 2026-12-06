import { siteConfig } from "./config";

export function normalizePath(path: string): string {
  if (!path.startsWith("/") || path.startsWith("//") || /[?#\\]/.test(path)) {
    throw new Error("SEO paths must be root-relative without query or fragment.");
  }
  const segments = path.split("/").filter(Boolean);
  if (segments.some((segment) => segment === "." || segment === "..")) {
    throw new Error("SEO paths cannot contain dot segments.");
  }
  return segments.length ? `/${segments.join("/")}` : "/";
}

export function absoluteUrl(path: string, origin = siteConfig.url): string | undefined {
  if (!origin) return undefined;
  return `${origin}${normalizePath(path)}`;
}

export function isIndexable(path: string): boolean {
  return Boolean(siteConfig.url && siteConfig.indexablePaths.includes(normalizePath(path)));
}
