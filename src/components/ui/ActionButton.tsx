import type { ComponentPropsWithoutRef } from "react";

export function ActionButton({ className = "", children, ...props }: ComponentPropsWithoutRef<"button">) {
  return (
    <button
      className={`inline-flex h-[53px] items-center justify-center gap-[25px] bg-fire px-6 text-[15px] font-medium leading-[21px] text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fire enabled:hover:bg-deep-red disabled:cursor-not-allowed disabled:bg-text-muted disabled:text-cream ${className}`}
      {...props}
    >
      <span>{children}</span><span aria-hidden="true">→</span>
    </button>
  );
}
