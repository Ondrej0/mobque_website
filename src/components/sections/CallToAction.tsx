import { ActionLink } from "@/components/ui/ActionLink";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function CallToAction({ id, title, description, action }: {
  id?: string;
  title: string;
  description?: string;
  action: { label: string; href: string };
}) {
  return (
    <section id={id} className="bg-fire py-14 text-cream sm:py-16">
      <Container className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <Reveal><h2 className="max-w-3xl font-display text-[clamp(3.5rem,6vw,5rem)] font-bold uppercase leading-[0.94]">{title}</h2></Reveal>
        <Reveal delay={80}><div>
          {description && <p className="max-w-xl text-[18px] leading-[27px] sm:text-[19px] sm:leading-[28.5px]">{description}</p>}
          <ActionLink href={action.href} variant="inverse" className="mt-7">{action.label}</ActionLink>
        </div></Reveal>
      </Container>
    </section>
  );
}
