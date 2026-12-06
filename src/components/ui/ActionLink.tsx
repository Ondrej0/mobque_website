import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

type Props = Omit<ComponentPropsWithoutRef<typeof Link>, "className"> & {
  variant?: "primary" | "inverse" | "text";
  className?: string;
};

export function ActionLink({ variant = "primary", className = "", children, ...props }: Props) {
  const styles = {
    primary: "bg-fire text-white hover:bg-deep-red",
    inverse: "bg-button-cream text-deep-red hover:bg-cream",
    text: "text-fire hover:underline",
  };
  return (
    <Link
      className={`inline-flex items-center justify-center font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fire ${variant === "text" ? "gap-3 text-base font-bold leading-[23.2px]" : "h-[53px] gap-[25px] px-6 text-[15px] leading-[21px]"} ${styles[variant]} ${className}`}
      {...props}
    >
      <span>{children}</span><span aria-hidden="true">→</span>
    </Link>
  );
}
