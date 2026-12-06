import type { ElementType, ReactNode } from "react";

export function SectionHeading({
  as: Heading = "h2", eyebrow, children, className = "",
}: {
  as?: Extract<ElementType, "h1" | "h2" | "h3">;
  eyebrow?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      {eyebrow && <p className="mb-4 text-sm font-bold text-fire">{eyebrow}</p>}
      <Heading className="font-display text-4xl font-bold leading-none text-charcoal sm:text-6xl lg:text-7xl">
        {children}
      </Heading>
    </div>
  );
}
