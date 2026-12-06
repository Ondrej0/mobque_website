export function VisualPlaceholder({ label, tone = "dark", className = "" }: {
  label: string;
  tone?: "dark" | "red" | "light";
  className?: string;
}) {
  const tones = {
    dark: "bg-charcoal text-cream",
    red: "bg-[#d8d4ca] text-charcoal",
    light: "bg-[#e5e0d6] text-charcoal",
  } as const;
  return (
    <div role="img" aria-label={label} className={`flex aspect-[1.529] items-end overflow-hidden border-0 p-5 sm:p-6 ${tones[tone]} ${className}`}>
      <div className="w-full border-t border-current/40 pt-3">
        <p className="font-display text-3xl font-bold uppercase leading-none sm:text-4xl">{label}</p>
        <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.08em] opacity-70">Photography placeholder</p>
      </div>
    </div>
  );
}
