import type { ComponentPropsWithoutRef } from "react";

export function Field({
  label, id, className = "", ...props
}: ComponentPropsWithoutRef<"input"> & { label: string; id: string }) {
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="text-base">{label}</label>
      <input id={id} className={`min-h-[62px] w-full border border-input-border bg-white px-[18px] text-charcoal placeholder:text-text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fire ${className}`} {...props} />
    </div>
  );
}
