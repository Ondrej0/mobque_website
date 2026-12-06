import { EditorialImage } from "@/components/ui/EditorialImage";

type TeamProfileProps = {
  name: string;
  role: string;
  description: string;
  quote: string;
  quoteAttribution: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

/** An editorial profile pairing a team member's work with a personal endorsement. */
export function TeamProfile({ name, role, description, quote, quoteAttribution, image }: TeamProfileProps) {
  return (
    <article className="border-t-4 border-fire pt-4">
      <EditorialImage {...image} sizes="(min-width: 1024px) 44vw, 100vw" className="aspect-[1.12] w-full object-cover" />
      <p className="mt-6 text-[13px] font-bold leading-[18.85px] text-fire">{role}</p>
      <h3 className="mt-2 font-display text-[clamp(2.5rem,4vw,3.5rem)] font-bold leading-[0.94] text-charcoal">{name}</h3>
      <p className="mt-5 max-w-lg text-[17px] leading-[24.65px] text-text-muted">{description}</p>
      <blockquote className="mt-8 border-l-2 border-fire pl-5">
        <p className="max-w-lg text-[18px] leading-[27px] text-charcoal">“{quote}”</p>
        <footer className="mt-3 text-sm font-bold text-text-muted">— {quoteAttribution}</footer>
      </blockquote>
    </article>
  );
}
