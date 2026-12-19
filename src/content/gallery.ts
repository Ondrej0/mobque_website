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

// Illustrative photography until event and team photos are available.
export const galleryAlbums: readonly GalleryAlbum[] = [
  {
    id: "food", title: "Food", order: 1,
    photographs: [
      { id: "burgers", ...photographs.burgers, alt: "A stacked burger cut in half on a wooden board", caption: "Burgers", order: 1 },
      { id: "served-food", ...photographs.sandwich, alt: "A hand holding a toasted sandwich with a melted cheese filling", caption: "Food to go", order: 2 },
      { id: "breakfast", ...photographs.breakfast, alt: "A cooked breakfast with toast, sausages, bacon, beans and a fried egg", caption: "Cooked breakfast", order: 4 },
      { id: "breakfast-plate", ...photographs.platter, alt: "Eggs, sausages, hash browns and toast on a breakfast platter", caption: "Breakfast platter", order: 6 },
    ],
  },
  {
    id: "fleet", title: "Mobile catering", order: 2,
    photographs: [
      { id: "on-the-road", ...photographs.van, alt: "Blue and white catering van parked outdoors", caption: "On the road", order: 3 },
      { id: "counter", ...photographs.counter, alt: "A server at the hatch of a red and white coffee trailer", caption: "Behind the counter", order: 5 },
    ],
  },
];

export const orderedGalleryAlbums = [...galleryAlbums].sort((first, second) => first.order - second.order);

export const allGalleryPhotographs = orderedGalleryAlbums
  .flatMap((album) => album.photographs)
  .sort((first, second) => first.order - second.order);

export function findGalleryAlbum(id: string | undefined): GalleryAlbum {
  const allPhotos: GalleryAlbum = { id: "all", title: "All photos", order: 0, photographs: allGalleryPhotographs };
  if (!id || id === "all") return allPhotos;
  return orderedGalleryAlbums.find((album) => album.id === id) ?? allPhotos;
}
