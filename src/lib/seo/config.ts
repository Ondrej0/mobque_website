/** Only accept a bare HTTPS origin for canonical URLs. */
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

function productionOrigin() {
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") return undefined;
  if (process.env.SITE_URL) return siteOrigin(process.env.SITE_URL);
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return process.env.VERCEL_ENV === "production" && host ? siteOrigin(`https://${host}`) : undefined;
}

export const siteConfig = {
  name: "Mo-B-Que",
  locale: "en_GB",
  language: "en-GB",
  url: productionOrigin(),
  /** Add approved, content-complete routes when they are ready to index. */
  indexablePaths: ["/", "/about", "/services", "/menus", "/gallery", "/contact"] as readonly string[],
} as const;
