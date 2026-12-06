import type { SchemaNode } from "@/lib/seo/structured-data";

export function JsonLd({ data }: { data?: { "@context": string; "@graph": SchemaNode[] } }) {
  if (!data) return null;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  }} />;
}
