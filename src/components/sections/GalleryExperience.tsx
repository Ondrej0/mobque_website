"use client";

import { imageSizes } from "@/components/ui/imageSizes";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { FilterTabs } from "@/components/ui/FilterTabs";
import type { GalleryAlbum, GalleryPhotograph } from "@/content/gallery";

type GalleryExperienceProps = {
  albums: readonly GalleryAlbum[];
  initialAlbumId: string;
};

const allPhotosId = "all";

export function GalleryExperience({ albums, initialAlbumId }: GalleryExperienceProps) {
  const [selectedAlbumId, setSelectedAlbumId] = useState(initialAlbumId);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartRef = useRef<number | null>(null);
  const allPhotographs: GalleryPhotograph[] = albums
    .flatMap((album) => album.photographs)
    .filter((photo, index, photos) => photos.findIndex((candidate) => candidate.id === photo.id) === index)
    .sort((first, second) => first.order - second.order);
  const allAlbum: GalleryAlbum = { id: allPhotosId, title: "All photos", order: 0, photographs: allPhotographs };
  const selectedAlbum = selectedAlbumId === allPhotosId
    ? allAlbum
    : albums.find((album) => album.id === selectedAlbumId) ?? allAlbum;
  const selectedPhoto = lightboxIndex === null ? undefined : selectedAlbum.photographs[lightboxIndex];

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrevious = useCallback(() => {
    setLightboxIndex((index) => index === null ? null : (index - 1 + selectedAlbum.photographs.length) % selectedAlbum.photographs.length);
  }, [selectedAlbum.photographs.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((index) => index === null ? null : (index + 1) % selectedAlbum.photographs.length);
  }, [selectedAlbum.photographs.length]);

  const lightboxOpen = !!selectedPhoto;
  useEffect(() => {
    if (!lightboxOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      openerRef.current?.focus();
    };
  }, [closeLightbox, lightboxOpen, showNext, showPrevious]);

  function selectAlbum(albumId: string) {
    setSelectedAlbumId(albumId);
    setLightboxIndex(null);
    const url = new URL(window.location.href);
    url.searchParams.set("album", albumId);
    url.hash = "gallery-display";
    window.history.pushState(null, "", url);
  }

  function openLightbox(index: number, opener: HTMLElement) {
    openerRef.current = opener;
    setLightboxIndex(index);
  }

  return (
    <section className="bg-cream py-12 sm:py-16 lg:py-20" aria-labelledby="gallery-selector-heading">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[54px]">
        <p className="text-sm font-bold uppercase text-fire">Explore the gallery</p>
        <h2 id="gallery-selector-heading" className="mt-3 mb-8 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-bold uppercase leading-[0.94]">People, food and event setups</h2>
        <FilterTabs
          items={[{ id: allPhotosId, label: "All photos", href: "/gallery?album=all#gallery-display" }, ...albums.map((album) => ({ id: album.id, label: album.title, href: `/gallery?album=${album.id}#gallery-display` }))]}
          selectedId={selectedAlbum.id}
          label="Gallery albums"
          controls="gallery-display"
          onSelect={selectAlbum}
        />

        <div id="gallery-display" role="tabpanel" aria-labelledby={`gallery-display-tab-${selectedAlbum.id}`} tabIndex={-1} className="scroll-mt-8 pt-12 sm:pt-16">
          <div className="border-t-4 border-fire pt-4">
            <p className="text-sm font-bold uppercase text-fire">{selectedAlbum.id === allPhotosId ? "Every album" : "Album"}</p>
            <h2 className="mt-3 font-display text-[clamp(3rem,6vw,5.5rem)] font-bold uppercase leading-[0.94]">{selectedAlbum.title}</h2>
            {selectedAlbum.description && <p className="mt-5 max-w-2xl text-[18px] leading-[27px] text-text-muted sm:text-[19px] sm:leading-[28.5px]">{selectedAlbum.description}</p>}
          </div>

          {selectedAlbum.photographs.length > 0 ? (
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-6" aria-live="polite">
              {selectedAlbum.photographs.map((photo, index) => <GalleryImage key={photo.id} photo={photo} index={index} onOpen={openLightbox} />)}
            </div>
          ) : (
            <p className="mt-10 max-w-2xl border-y border-divider py-8 text-[18px] leading-[27px] text-text-muted">{selectedAlbum.description ?? "This collection is being prepared. Please check back soon."}</p>
          )}
        </div>
      </div>

      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-caption"
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/95 p-4 text-cream transition-opacity duration-[var(--motion-duration)] motion-reduce:transition-none sm:p-8"
          onClick={closeLightbox}
          onTouchStart={(event) => { touchStartRef.current = event.changedTouches[0]?.screenX ?? null; }}
          onTouchEnd={(event) => {
            const start = touchStartRef.current;
            const end = event.changedTouches[0]?.screenX;
            if (start !== null && end !== undefined && Math.abs(end - start) > 50) (end < start ? showNext : showPrevious)();
            touchStartRef.current = null;
          }}
        >
          <div className="relative flex h-full w-full max-w-6xl flex-col items-center justify-center" onClick={(event) => event.stopPropagation()}>
            <button ref={closeButtonRef} type="button" onClick={closeLightbox} className="absolute right-0 top-0 z-10 px-3 py-2 text-sm font-bold uppercase text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fire">Close <span aria-hidden="true">×</span></button>
            <Image src={selectedPhoto.src} alt={selectedPhoto.alt} width={selectedPhoto.width} height={selectedPhoto.height} sizes={imageSizes.lightbox} className="max-h-[calc(100dvh-8rem)] w-auto max-w-full object-contain" loading="eager" />
            <div className="mt-4 flex w-full items-center justify-between gap-4 text-sm">
              <button type="button" onClick={showPrevious} className="font-bold uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fire">← Previous</button>
              <p id="gallery-lightbox-caption" className="text-center text-text-light">{selectedPhoto.caption ?? selectedPhoto.alt}</p>
              <button type="button" onClick={showNext} className="font-bold uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fire">Next →</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function GalleryImage({ photo, index, onOpen }: { photo: GalleryPhotograph; index: number; onOpen: (index: number, opener: HTMLElement) => void }) {
  return (
    <figure className="border-t-2 border-fire pt-3">
      <button type="button" onClick={(event) => onOpen(index, event.currentTarget)} className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fire" aria-label={`Open image: ${photo.alt}`}>
        <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes={imageSizes.gallery} className="aspect-[1.15] w-full rounded-[var(--image-radius)] object-cover [box-shadow:var(--image-shadow)] transition-transform duration-500 motion-reduce:transition-none group-hover:scale-[1.01]" />
      </button>
      {photo.caption && <figcaption className="mt-3 text-sm leading-5 text-text-muted">{photo.caption}</figcaption>}
    </figure>
  );
}
