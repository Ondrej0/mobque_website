import { photographs } from "@/content/photographs";

export type GalleryPhotograph = {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  order: number;
};

export type GalleryAlbum = {
  id: string;
  title: string;
  description?: string;
  order: number;
  photographs: readonly GalleryPhotograph[];
};

export const galleryAlbums: readonly GalleryAlbum[] = [
  {
    id: "team", title: "People and events", order: 1,
    photographs: [
      { id: "family", ...photographs.family, alt: "Mark standing between his sons Alex and Harry in front of the counter", caption: "Two generations of Mo-B-Que", order: 1 },
      { id: "halloween", ...photographs.halloween, alt: "Pumpkins and Halloween decorations around the catering counter", caption: "The counter at Halloween", order: 4 },
      { id: "festival", ...photographs.festival, alt: "Crowd facing an outdoor stage lit up at night", caption: "After dark at a festival", order: 6 },
    ],
  },
  {
    id: "food", title: "Food", order: 2,
    photographs: [
      { id: "breakfast-counter", ...photographs.breakfastCounter, alt: "Trays of fried eggs, bacon and hash browns at the counter", caption: "Breakfast at the counter", order: 2 },
      { id: "burgers", ...photographs.burgers, alt: "A burger cut in half on a wooden board", caption: "Burger on a board (illustration)", order: 5 },
      { id: "served-food", ...photographs.sandwich, alt: "A hand holding a toasted sandwich with a melted filling", caption: "Street food to go (illustration)", order: 7 },
      { id: "breakfast", ...photographs.breakfast, alt: "A cooked breakfast with toast, sausages, bacon, beans and a fried egg", caption: "Cooked breakfast (illustration)", order: 8 },
    ],
  },
  {
    id: "fleet", title: "Mobile catering", order: 3,
    photographs: [
      { id: "on-the-road", ...photographs.van, alt: "Blue and white catering van parked outdoors", caption: "Mobile catering van (illustration)", order: 9 },
      { id: "counter", ...photographs.counter, alt: "A server at the open hatch of a red and white coffee trailer", caption: "Trailer serving hatch (illustration)", order: 3 },
    ],
  },
];

export const orderedGalleryAlbums = [...galleryAlbums].sort((first, second) => first.order - second.order);

export const allGalleryPhotographs = orderedGalleryAlbums
  .flatMap((album) => album.photographs)
  .sort((first, second) => first.order - second.order);

export const featuredPhotographs = allGalleryPhotographs.slice(0, 6);

export function findGalleryAlbum(id: string | undefined): GalleryAlbum {
  const allPhotos: GalleryAlbum = { id: "all", title: "All photos", order: 0, photographs: allGalleryPhotographs };
  if (!id || id === "all") return allPhotos;
  return orderedGalleryAlbums.find((album) => album.id === id) ?? allPhotos;
}
