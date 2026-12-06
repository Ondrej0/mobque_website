"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { EditorialImage } from "@/components/ui/EditorialImage";
import type { CateringMenu } from "@/content/menus";

type MenuExperienceProps = {
  menus: readonly CateringMenu[];
  initialMenuId: string;
};

export function MenuExperience({ menus, initialMenuId }: MenuExperienceProps) {
  const [selectedMenuId, setSelectedMenuId] = useState(initialMenuId);
  const tabsRef = useRef<Array<HTMLAnchorElement | null>>([]);
  const selectedMenu = menus.find((menu) => menu.id === selectedMenuId) ?? menus[0];

  function selectMenu(menuId: string) {
    setSelectedMenuId(menuId);
    const url = new URL(window.location.href);
    url.searchParams.set("menu", menuId);
    url.hash = "menu-display";
    window.history.pushState(null, "", url);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLAnchorElement>, index: number) {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const nextIndex = event.key === "Home" ? 0 : event.key === "End" ? menus.length - 1 : (index + (event.key === "ArrowRight" ? 1 : -1) + menus.length) % menus.length;
    const nextMenu = menus[nextIndex];
    selectMenu(nextMenu.id);
    tabsRef.current[nextIndex]?.focus();
  }

  return (
    <section className="bg-cream py-12 sm:py-16 lg:py-20" aria-labelledby="menu-selector-heading">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[54px]">
        <p className="text-sm font-bold uppercase text-fire">Choose a menu</p>
        <h2 id="menu-selector-heading" className="mt-3 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-bold uppercase leading-[0.94]">Food for your kind of gathering.</h2>
        <p className="mt-5 max-w-2xl text-[17px] leading-[24.65px] text-text-muted">The menus below are examples while we finalise MoBQue&apos;s catering offering. Talk to us about the food that will suit your event.</p>

        <nav className="mt-10 overflow-x-auto border-y border-divider" aria-label="Catering menus">
          <div className="flex min-w-max" role="tablist" aria-label="Menu selection">
            {menus.map((menu, index) => {
              const isSelected = menu.id === selectedMenu.id;
              return <a
                key={menu.id}
                ref={(element) => { tabsRef.current[index] = element; }}
                href={`/menus?menu=${menu.id}#menu-display`}
                id={`menu-${menu.id}`}
                role="tab"
                aria-selected={isSelected}
                aria-controls="menu-display"
                tabIndex={isSelected ? 0 : -1}
                onClick={(event) => { event.preventDefault(); selectMenu(menu.id); }}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className={`border-r border-divider px-5 py-5 text-left font-display text-2xl font-bold uppercase leading-none transition-colors focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-fire sm:px-7 sm:text-3xl ${isSelected ? "bg-fire text-cream" : "text-charcoal hover:bg-charcoal hover:text-cream"}`}
              >{menu.name}</a>;
            })}
          </div>
        </nav>

        <div id="menu-display" role="tabpanel" aria-labelledby={`menu-${selectedMenu.id}`} tabIndex={-1} className="scroll-mt-8 pt-12 sm:pt-16">
          <div className="border-t-4 border-fire pt-4">
            <p className="text-sm font-bold uppercase text-fire">Sample menu</p>
            <h2 className="mt-3 font-display text-[clamp(3rem,6vw,5.5rem)] font-bold uppercase leading-[0.94]">{selectedMenu.name}</h2>
            <p className="mt-5 max-w-2xl text-[18px] leading-[27px] text-text-muted sm:text-[19px] sm:leading-[28.5px]">{selectedMenu.description}</p>
          </div>

          <div className="mt-12 grid gap-12 lg:mt-16 lg:gap-16">
            {[...selectedMenu.categories].sort((first, second) => first.order - second.order).map((category, index) => (
              <article key={category.id} className="grid gap-8 border-t border-divider pt-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
                <div>
                  <p className="text-sm font-bold uppercase text-fire">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 font-display text-[clamp(2.5rem,4vw,4rem)] font-bold uppercase leading-[0.94]">{category.title}</h3>
                  {category.description && <p className="mt-5 max-w-lg text-[17px] leading-[24.65px] text-text-muted">{category.description}</p>}
                  {category.image && <EditorialImage src={category.image.src} alt={category.image.alt} width={category.image.width} height={category.image.height} sizes="(min-width: 1024px) 35vw, 100vw" className="mt-7 aspect-[1.25] w-full" />}
                </div>
                <ul className="divide-y divide-divider border-y border-divider self-start">
                  {category.items.map((item) => <li key={item.name} className="py-5 first:pt-5 last:pb-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-2">
                      <h4 className="font-display text-3xl font-bold uppercase leading-none sm:text-4xl">{item.name}</h4>
                      {item.price && <span className="text-sm font-bold text-fire">{item.price}</span>}
                    </div>
                    {item.description && <p className="mt-3 max-w-xl text-[16px] leading-6 text-text-muted">{item.description}</p>}
                    {item.dietaryLabels && item.dietaryLabels.length > 0 && <ul aria-label={`Dietary information for ${item.name}`} className="mt-3 flex flex-wrap gap-2">{item.dietaryLabels.map((label) => <li key={label} className="border border-divider px-2 py-1 text-xs font-bold uppercase text-text-muted">{label}</li>)}</ul>}
                  </li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
