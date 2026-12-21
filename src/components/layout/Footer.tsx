import Link from "next/link";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="bg-cream py-12 text-charcoal sm:py-16">
      <Container className="grid gap-10 sm:grid-cols-[1.2fr_0.8fr] sm:items-end">
        <div>
          <Link href="/" className="font-display text-4xl font-bold leading-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fire" aria-label="MoBQue home">
            MoBQue<span className="text-fire">.</span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-6 text-text-muted">
            Family-run event catering across the South West of England since the early 1980s.
          </p>
        </div>
        <div className="sm:text-right">
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium sm:justify-end">
            <Link href="/about" className="hover:text-fire focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fire">About Us</Link>
            <Link href="/services" className="hover:text-fire focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fire">Services</Link>
            <Link href="/menus" className="hover:text-fire focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fire">Menus</Link>
            <Link href="/gallery" className="hover:text-fire focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fire">Gallery</Link>
            <Link href="/contact" className="hover:text-fire focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fire">Contact Us</Link>
          </nav>
          <p className="mt-4 text-xs text-text-muted sm:text-right">© {new Date().getFullYear()} Mo-B-Que</p>
        </div>
      </Container>
    </footer>
  );
}
