import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ActionLink } from "@/components/ui/ActionLink";

const navigation = [
  { label: "Approach", href: "#approach" },
  { label: "What we make", href: "#what-we-make" },
  { label: "Contact", href: "#contact" },
] as const;

export function Header() {
  return (
    <header className="border-b border-divider bg-cream">
      <Container className="flex min-h-[120px] items-center justify-between gap-8">
        <Link href="/" className="font-display text-4xl font-bold leading-none tracking-tight text-charcoal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fire" aria-label="MoBQue home">
          MoBQue<span className="text-fire">.</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="text-[15px] leading-[21.75px] font-medium text-charcoal transition-colors hover:text-fire focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fire">
              {item.label}
            </Link>
          ))}
          <ActionLink href="#contact">Start a conversation</ActionLink>
        </nav>

        <Link href="#contact" className="text-sm font-bold text-fire underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fire md:hidden">
          Contact
        </Link>
      </Container>
    </header>
  );
}
