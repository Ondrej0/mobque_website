import type { ElementType, ReactNode } from "react";

export function SectionHeading({
  as: Heading = "h2", eyebrow, children, className = "", headingClassName = "",
}: {
  as?: Extract<ElementType, "h1" | "h2" | "h3">;
  eyebrow?: string;
  children: ReactNode;
  className?: string;
  headingClassName?: string;
}) {
  return (
    <div className={className}>
      {eyebrow && <p className="mb-5 text-[13px] font-bold leading-[18.85px] text-fire">{eyebrow}</p>}
      <Heading className={`font-display text-[clamp(3.5rem,6vw,5rem)] font-bold leading-[0.94] text-charcoal ${headingClassName}`}>
        {children}
      </Heading>
    </div>
  );
}
