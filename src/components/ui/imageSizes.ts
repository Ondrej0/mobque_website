// Match Container's gutters, grid gaps and 1440px maximum width.
const stacked = "(min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)";
const thirds = "(min-width: 1440px) 428px, (min-width: 1024px) calc((100vw - 156px) / 3)";
const halves = "(min-width: 1440px) 632px, (min-width: 1024px) calc(50vw - 88px)";

export const imageSizes = {
  serviceCard: `${thirds}, (min-width: 768px) calc((100vw - 112px) / 3), ${stacked}`,
  gallery: `${thirds}, (min-width: 640px) calc(50vw - 40px), calc(100vw - 40px)`,
  lightbox: "(min-width: 1216px) 1152px, (min-width: 640px) calc(100vw - 64px), calc(100vw - 32px)",
  half: `${halves}, ${stacked}`,
  mediaText: `${halves}, (min-width: 768px) calc(50vw - 52px), ${stacked}`,
  wide: `(min-width: 1440px) 689px, (min-width: 1024px) calc(55vw - 103px), ${stacked}`,
  narrow: `(min-width: 1440px) 564px, (min-width: 1024px) calc(45vw - 84px), ${stacked}`,
  menuCategory: `(min-width: 1440px) 539px, (min-width: 1024px) calc(42.5vw - 73px), ${stacked}`,
};
