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
      { id: "burgers", src: "/pexels-enginakyurt-5374420.jpg", alt: "A stacked burger cut in half on a wooden board", width: 6557, height: 4371, caption: "Burgers", order: 1 },
      { id: "served-food", src: "/pexels-isabella-rubie-297239025-14064592.jpg", alt: "A hand holding a toasted sandwich with a melted cheese filling", width: 6720, height: 4480, caption: "Food to go", order: 2 },
      { id: "breakfast", src: "/pexels-sheelu-cyriac-1146481451-25068361.jpg", alt: "A cooked breakfast with toast, sausages, bacon, beans and a fried egg", width: 4132, height: 5509, caption: "Cooked breakfast", order: 4 },
      { id: "breakfast-plate", src: "/pexels-zubephotography-40864108.jpg", alt: "Eggs, sausages, hash browns and toast on a breakfast platter", width: 5595, height: 4000, caption: "Breakfast platter", order: 6 },
    ],
  },
  {
    id: "fleet", title: "Mobile catering", order: 2,
    photographs: [
      { id: "on-the-road", src: "/pexels-magda-ehlers-pexels-34256178.jpg", alt: "Blue and white catering van parked outdoors", width: 7705, height: 5139, caption: "On the road", order: 3 },
      { id: "counter", src: "/pexels-thisismitchhere-17201458.jpg", alt: "A server at the hatch of a red and white coffee trailer", width: 9999, height: 14999, caption: "Behind the counter", order: 5 },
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
