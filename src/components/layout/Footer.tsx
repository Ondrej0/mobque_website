import Link from "next/link";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="bg-charcoal py-12 text-cream sm:py-16">
      <Container className="grid gap-10 sm:grid-cols-[1.2fr_0.8fr] sm:items-end">
        <div>
          <Link href="/" className="font-display text-4xl font-bold leading-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fire" aria-label="MoBQue home">
            MoBQue<span className="text-fire">.</span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-6 text-text-light">
            Thoughtful food, clear ideas and gatherings with a sense of occasion.
          </p>
        </div>
        <div className="sm:text-right">
          <p className="text-sm text-text-light">A new catering story is taking shape.</p>
          <p className="mt-4 text-xs text-text-light">© {new Date().getFullYear()} MoBQue</p>
        </div>
      </Container>
    </footer>
  );
}
