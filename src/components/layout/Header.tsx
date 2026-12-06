import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ActionLink } from "@/components/ui/ActionLink";

const navigation = [
  { label: "Home", href: "#top" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Menus", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact Us", href: "#contact" },
] as const;

export function Header() {
  return (
    <header className="border-b border-divider bg-cream">
      <Container className="flex min-h-[96px] items-center justify-between gap-8">
        <Link href="/" className="font-display text-4xl font-bold leading-none tracking-tight text-charcoal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fire" aria-label="MoBQue home">
          MoBQue<span className="text-fire">.</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-5 xl:gap-6 lg:flex">
          {navigation.map((item) => (
            <Link key={item.label} href={item.href} className="text-[15px] leading-[21.75px] font-medium text-charcoal transition-colors hover:text-fire focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fire">
              {item.label}
            </Link>
          ))}
          <ActionLink href="#contact">Catering enquiry</ActionLink>
        </nav>
        <details className="relative lg:hidden">
          <summary className="cursor-pointer list-none text-sm font-bold text-fire underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fire">Menu</summary>
          <nav aria-label="Mobile navigation" className="absolute right-0 top-10 z-20 grid min-w-52 gap-4 border border-divider bg-cream p-5 text-right shadow-lg">
            {navigation.map((item) => <Link key={item.label} href={item.href} className="text-sm font-medium text-charcoal hover:text-fire focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fire">{item.label}</Link>)}
            <ActionLink href="#contact">Catering enquiry</ActionLink>
          </nav>
        </details>
      </Container>
    </header>
  );
}
