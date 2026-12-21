import { AccordionItem } from "@/components/ui/AccordionItem";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Props = {
  items: readonly { question: string; answer: string }[];
};

export function FrequentlyAskedQuestions({ items }: Props) {
  return (
    <section id="faqs" aria-label="Frequently asked questions" className="bg-cream">
      <Container>
        <div className="grid items-start gap-10 border-t border-divider py-14 sm:py-16 lg:grid-cols-[2fr_3fr] lg:gap-[68px] lg:py-20">
          <Reveal>
            <SectionHeading>Frequently asked questions</SectionHeading>
          </Reveal>
          <Reveal delay={80} className="border-t-4 border-fire">
            {items.map(({ question, answer }) => (
              <AccordionItem key={question} title={question}>
                <p>{answer}</p>
              </AccordionItem>
            ))}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
