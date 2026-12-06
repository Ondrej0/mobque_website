"use client";

import { useRef, type KeyboardEvent } from "react";

export type FilterTab = { id: string; label: string; href: string };

export function FilterTabs({
  items,
  selectedId,
  label,
  controls,
  onSelect,
}: {
  items: readonly FilterTab[];
  selectedId: string;
  label: string;
  controls: string;
  onSelect: (id: string) => void;
}) {
  const tabsRef = useRef<Array<HTMLAnchorElement | null>>([]);

  function handleKeyDown(event: KeyboardEvent<HTMLAnchorElement>, index: number) {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const nextIndex = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + items.length) % items.length;
    onSelect(items[nextIndex].id);
    tabsRef.current[nextIndex]?.focus();
  }

  return (
    <nav className="overflow-x-auto border-y border-divider" aria-label={label}>
      <div className="flex min-w-max" role="tablist" aria-label={label}>
        {items.map((item, index) => {
          const isSelected = item.id === selectedId;
          return (
            <a
              key={item.id}
              ref={(element) => { tabsRef.current[index] = element; }}
              href={item.href}
              id={`${controls}-tab-${item.id}`}
              role="tab"
              aria-selected={isSelected}
              aria-controls={controls}
              tabIndex={isSelected ? 0 : -1}
              onClick={(event) => { event.preventDefault(); onSelect(item.id); }}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={`border-r border-divider px-5 py-5 text-left font-display text-2xl font-bold uppercase leading-none transition-colors focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-fire sm:px-7 sm:text-3xl ${isSelected ? 'bg-fire text-cream' : 'text-charcoal hover:bg-charcoal hover:text-cream'}`}
            >
              {item.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
