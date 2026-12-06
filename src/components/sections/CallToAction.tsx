import { ActionLink } from "@/components/ui/ActionLink";
import { Container } from "@/components/ui/Container";

export function CallToAction({ title, description, action }: {
  title: string;
  description?: string;
  action: { label: string; href: string };
}) {
  return (
    <section className="bg-fire py-[54px] text-cream sm:py-16">
      <Container>
        <h2 className="max-w-3xl font-display text-[clamp(3.5rem,6vw,5rem)] font-bold leading-[0.94]">{title}</h2>
        {description && <p className="mt-7 max-w-2xl text-[19px] leading-[28.5px]">{description}</p>}
        <ActionLink href={action.href} variant="inverse" className="mt-8">{action.label}</ActionLink>
      </Container>
    </section>
  );
}
