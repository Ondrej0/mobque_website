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

/**
 * Gallery content is deliberately separate from the UI. Add verified, owned
 * imagery here as it becomes available; empty albums remain visible to show
 * the intended collection without misrepresenting stock photography.
 */
export const galleryAlbums: readonly GalleryAlbum[] = [
  {
    id: 'food', title: 'Our food', order: 1,
    photographs: [
      { id: 'burgers', src: '/pexels-enginakyurt-5374420.jpg', alt: 'Freshly prepared burgers ready to serve', width: 6557, height: 4371, caption: 'Made to share.', order: 1 },
      { id: 'served-food', src: '/pexels-isabella-rubie-297239025-14064592.jpg', alt: 'Freshly prepared food being served', width: 6720, height: 4480, caption: 'Ready for the table.', order: 2 },
      { id: 'breakfast', src: '/pexels-sheelu-cyriac-1146481451-25068361.jpg', alt: 'A generous breakfast plate prepared for guests', width: 4132, height: 5509, caption: 'A good start.', order: 3 },
      { id: 'food-detail', src: '/pexels-thisismitchhere-17201458.jpg', alt: 'Close-up of freshly served food', width: 9999, height: 14999, caption: 'In the details.', order: 4 },
      { id: 'vegetarian-dish', src: '/pexels-zubephotography-40864108.jpg', alt: 'Freshly prepared vegetarian dish ready to serve', width: 5595, height: 4000, caption: 'Something for everyone.', order: 5 },
    ],
  },
  {
    id: 'events', title: 'Events', order: 2,
    description: 'Verified photography from MoBQue events is being added to this collection.',
    photographs: [],
  },
  {
    id: 'fleet', title: 'Our fleet', order: 3,
    description: 'Verified photographs of the MoBQue fleet are being added to this collection.',
    photographs: [],
  },
  {
    id: 'team', title: 'Our team', order: 4,
    photographs: [
      { id: 'mark-taylor', src: '/Mark.webp', alt: 'Mark Taylor, MoBQue co-owner', width: 900, height: 900, caption: 'Mark Taylor, co-owner.', order: 1 },
      { id: 'alex-taylor', src: '/Alex.png', alt: 'Alex Taylor, MoBQue co-owner', width: 201, height: 241, caption: 'Alex Taylor, co-owner.', order: 2 },
    ],
  },
];

export const orderedGalleryAlbums = [...galleryAlbums].sort((first, second) => first.order - second.order);

export const allGalleryPhotographs = orderedGalleryAlbums
  .flatMap((album) => album.photographs)
  .sort((first, second) => first.order - second.order);

export function findGalleryAlbum(id: string | undefined): GalleryAlbum {
  const allPhotos: GalleryAlbum = { id: 'all', title: 'All photos', order: 0, photographs: allGalleryPhotographs };
  if (!id || id === 'all') return allPhotos;
  return orderedGalleryAlbums.find((album) => album.id === id) ?? allPhotos;
}
