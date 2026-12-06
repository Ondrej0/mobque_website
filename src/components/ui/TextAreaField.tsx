import type { ComponentPropsWithoutRef } from "react";

export function TextAreaField({
  label, id, className = "", ...props
}: ComponentPropsWithoutRef<"textarea"> & { label: string; id: string }) {
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="text-base">{label}</label>
      <textarea
        id={id}
        className={`min-h-[124px] w-full resize-y border border-input-border bg-white px-[18px] py-4 text-charcoal placeholder:text-text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fire ${className}`}
        {...props}
      />
    </div>
  );
}
