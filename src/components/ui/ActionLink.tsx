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
      className={`inline-flex min-h-12 items-center justify-center gap-6 font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fire ${variant === "text" ? "" : "px-6 py-4"} ${styles[variant]} ${className}`}
      {...props}
    >
      <span>{children}</span><span aria-hidden="true">→</span>
    </Link>
  );
}
