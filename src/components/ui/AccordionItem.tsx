import type { ReactNode } from "react";

export function AccordionItem({ id, title, children, heading: Heading = "h3", defaultOpen }: {
  id?: string;
  title: string;
  children: ReactNode;
  heading?: "h2" | "h3";
  defaultOpen?: boolean;
}) {
  return (
    // Fragment navigation can change the native open attribute before hydration.
    <details open={defaultOpen} suppressHydrationWarning className="group border-b border-divider">
      <summary className="cursor-pointer list-none py-5 hover:text-fire focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fire group-open:text-fire [&::-webkit-details-marker]:hidden">
        <Heading className="flex items-center justify-between gap-5 font-display text-3xl font-bold leading-none sm:text-4xl">
          {title}
          <span aria-hidden="true" className="font-sans text-3xl font-normal text-fire">
            <span className="group-open:hidden">+</span>
            <span className="hidden group-open:inline">−</span>
          </span>
        </Heading>
      </summary>
      {/* A fragment inside the disclosure lets the browser open it on arrival. */}
      <div id={id} className="max-w-xl scroll-mt-32 pt-2 pb-7 text-[17px] leading-[1.5] text-text-muted">
        {children}
      </div>
    </details>
  );
}
