"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

/** A one-shot, viewport-triggered reveal. Content remains visible without JavaScript. */
export function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (query.matches || !("IntersectionObserver" in window)) {
      return;
    }

    const element = ref.current;
    if (!element) return;
    element.classList.add("reveal-hidden");
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.classList.remove("reveal-hidden");
      observer.unobserve(entry.target);
    }, { threshold: 0.12, rootMargin: "0px 0px -15% 0px" });

    const frame = window.requestAnimationFrame(() => observer.observe(element));
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      element.classList.remove("reveal-hidden");
    };
  }, []);

  const style = { "--reveal-delay": `${delay}ms` } as CSSProperties;

  return <div ref={ref} className={`reveal ${className}`} style={style}>{children}</div>;
}
