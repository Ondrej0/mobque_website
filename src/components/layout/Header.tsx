"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import { ActionLink } from "@/components/ui/ActionLink";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/#services" },
  { label: "Menus", href: "/#services" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Contact Us", href: "/#contact" },
] as const;

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);

  return (
    <header className="relative z-30 border-b border-divider bg-cream">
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
          <ActionLink href="/#contact">Catering enquiry</ActionLink>
        </nav>
        <button
          type="button"
          className="lg:hidden text-sm font-bold text-fire underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fire"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen(true)}
        >
          Menu
        </button>
      </Container>

      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-40 flex min-h-dvh flex-col bg-cream px-5 py-6 sm:px-8"
        >
          <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between lg:px-[54px]">
            <Link
              href="/"
              className="font-display text-4xl font-bold leading-none tracking-tight text-charcoal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fire"
              aria-label="MoBQue home"
              onClick={() => setIsMenuOpen(false)}
            >
              MoBQue<span className="text-fire">.</span>
            </Link>
            <button
              type="button"
              className="text-sm font-bold text-fire underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fire"
              onClick={() => setIsMenuOpen(false)}
            >
              Close menu
            </button>
          </div>

          <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center lg:px-[54px]">
            <div className="border-t-2 border-fire pt-7">
              <div className="grid gap-5">
                {navigation.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="font-display text-4xl font-bold leading-none text-charcoal transition-colors hover:text-fire focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fire"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <ActionLink href="/#contact" className="mt-10 w-full sm:w-auto" onClick={() => setIsMenuOpen(false)}>
                Catering enquiry
              </ActionLink>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
