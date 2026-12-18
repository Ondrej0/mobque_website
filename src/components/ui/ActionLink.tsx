import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

type Props = Omit<ComponentPropsWithoutRef<typeof Link>, "className"> & {
  variant?: "primary" | "inverse" | "text" | "textInverse";
  className?: string;
};

export function ActionLink({ variant = "primary", className = "", children, ...props }: Props) {
  const styles = {
    primary: "bg-fire text-white hover:bg-deep-red focus-visible:outline-fire",
    inverse: "bg-button-cream text-deep-red hover:bg-button-cream-hover focus-visible:outline-button-cream",
    text: "text-fire hover:underline focus-visible:outline-fire",
    textInverse: "text-cream hover:underline focus-visible:outline-cream",
  };
  const isText = variant === "text" || variant === "textInverse";
  return (
    <Link
      className={`inline-flex items-center justify-center transition-colors duration-200 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-4 ${isText ? "gap-3 text-base font-bold leading-[23.2px]" : "h-[53px] gap-[25px] px-6 text-[15px] font-medium leading-[21px]"} ${styles[variant]} ${className}`}
      {...props}
    >
      <span>{children}</span><span aria-hidden="true">→</span>
    </Link>
  );
}
