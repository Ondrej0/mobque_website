import Link from "next/link";
import type { Breadcrumb } from "@/lib/seo/structured-data";

export function Breadcrumbs({ items }: { items: readonly Breadcrumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap gap-2 text-sm">
        {items.map((item, index) => (
          <li key={item.path} className="flex gap-2">
            {index > 0 && <span aria-hidden="true">/</span>}
            {index === items.length - 1
              ? <span aria-current="page">{item.name}</span>
              : <Link href={item.path} className="focus-visible:outline-2 focus-visible:outline-fire hover:underline">{item.name}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
