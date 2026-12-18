/** Confirm the production origin before enabling indexing. No fallback domain. */
function siteOrigin(value: string | undefined): string | undefined {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash || url.pathname !== "/") return undefined;
    return url.origin;
  } catch {
    return undefined;
  }
}

export const siteConfig = {
  name: "Mo-B-Que",
  locale: "en_GB",
  language: "en-GB",
  url: siteOrigin(process.env.SITE_URL),
  /** Add approved, content-complete routes when they are ready to index. */
  indexablePaths: [] as readonly string[],
} as const;
