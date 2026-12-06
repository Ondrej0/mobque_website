import { ActionLink } from "@/components/ui/ActionLink";
import { Container } from "@/components/ui/Container";

export function CallToAction({ title, description, action }: {
  title: string;
  description?: string;
  action: { label: string; href: string };
}) {
  return (
    <section className="bg-fire py-16 text-cream sm:py-20">
      <Container>
        <h2 className="max-w-4xl font-display text-4xl font-bold leading-none sm:text-6xl">{title}</h2>
        {description && <p className="mt-6 max-w-2xl text-lg">{description}</p>}
        <ActionLink href={action.href} variant="inverse" className="mt-8">{action.label}</ActionLink>
      </Container>
    </section>
  );
}
