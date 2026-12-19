"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import type { Swiper as SwiperInstance } from "swiper";
import { EffectCoverflow } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-coverflow";

export type ImageCarouselItem = {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
};

export type ImageCarouselProps = {
  items: readonly ImageCarouselItem[];
  label: string;
  className?: string;
};

/** A reusable, manual coverflow gallery. The caller supplies content and section styling. */
export function ImageCarousel(props: ImageCarouselProps) {
  return <CoverflowCarousel key={JSON.stringify(props.items.map((item) => item.id))} {...props} />;
}

function CoverflowCarousel({ items, label, className = "" }: ImageCarouselProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [radius, setRadius] = useState(2);
  const [ready, setReady] = useState(false);
  const swiperRef = useRef<SwiperInstance | null>(null);
  const carouselId = useId();
  const count = items.length;

  function updateSpeed(swiper: SwiperInstance) {
    const duration = getComputedStyle(swiper.el).getPropertyValue("--carousel-duration").trim();
    swiper.params.speed = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 0
      : parseFloat(duration) * (duration.endsWith("ms") ? 1 : 1000);
  }

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      const swiper = swiperRef.current;
      if (swiper && !swiper.destroyed) updateSpeed(swiper);
    };
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  if (count === 0) return null;
  const activeIndex = slideIndex % count;

  // Fill both sides of small looping collections, exposing each photo only once
  // to screen readers. Larger galleries render their original slides directly.
  const repeatCount = count > 1 ? Math.ceil(10 / count) : 1;
  const slides = Array.from({ length: repeatCount }, (_, copy) =>
    items.map((item, index) => ({ item, index, copy })),
  ).flat();

  // Swiper needs the full track for looping. Only mount photographs within
  // reach of the visible coverflow, including neighbours across the seam.
  function shouldRender(position: number) {
    if (!ready) return position < count; // Scrollable originals without JS.
    const distance = Math.abs(position - slideIndex);
    return Math.min(distance, slides.length - distance) <= radius;
  }

  function updateRadius(swiper: SwiperInstance) {
    // Wide stages expose a third sliver at both ends of the coverflow.
    setRadius(swiper.width >= 1024 ? 3 : 2);
  }

  function move(direction: "previous" | "next") {
    const swiper = swiperRef.current;
    if (!swiper || swiper.destroyed || swiper.animating) return;
    if (direction === "previous") swiper.slidePrev();
    else swiper.slideNext();
  }

  function select(index: number) {
    const swiper = swiperRef.current;
    if (!swiper || swiper.destroyed || swiper.animating) return;
    let target = index;
    for (let copy = 1; copy < repeatCount; copy += 1) {
      const candidate = copy * count + index;
      if (Math.abs(candidate - swiper.realIndex) < Math.abs(target - swiper.realIndex)) target = candidate;
    }
    swiper.slideToLoop(target);
  }

  return (
    <div
      className={`image-carousel ${className}`}
      data-ready={ready}
      role="region"
      aria-roledescription={count > 1 ? "carousel" : undefined}
      aria-label={label}
      onKeyDown={(event) => {
        if (count < 2 || event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? "previous" : "next");
        }
      }}
    >
      <div className="image-carousel__stage">
        <Swiper
          id={carouselId}
          modules={[EffectCoverflow]}
          effect="coverflow"
          centeredSlides
          slidesPerView="auto"
          loop={count > 1}
          loopAdditionalSlides={2}
          loopAddBlankSlides={false}
          grabCursor={count > 1}
          allowTouchMove={count > 1}
          slideToClickedSlide={count > 1}
          watchOverflow
          coverflowEffect={{ rotate: 0, stretch: "55%", depth: 100, scale: 0.86, modifier: 1, slideShadows: false }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
            updateSpeed(swiper);
            updateRadius(swiper);
            setReady(true);
          }}
          onResize={updateRadius}
          onRealIndexChange={(swiper) => setSlideIndex(swiper.realIndex)}
        >
          {slides.map(({ item, index, copy }, position) => {
            const mounted = shouldRender(position);
            const hidden = ready ? position !== slideIndex : copy > 0;
            return (
              <SwiperSlide key={`${copy}-${item.id}`} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${count}`} aria-hidden={hidden || undefined}>
                {mounted && (
                  <figure className="image-carousel__card">
                    <Image src={item.src} alt={item.alt} width={item.width} height={item.height} sizes="(min-width: 640px) min(624px, calc(86.4vw - 55px)), calc(86.4vw - 35px)" draggable={false} className="image-carousel__image" />
                    {item.caption && <figcaption className="image-carousel__caption">{item.caption}</figcaption>}
                  </figure>
                )}
              </SwiperSlide>
            );
          })}
        </Swiper>
        {count > 1 && <>
          <button type="button" className="image-carousel__arrow image-carousel__arrow--previous" aria-label="Previous image" aria-controls={carouselId} onClick={() => move("previous")}><Chevron direction="previous" /></button>
          <button type="button" className="image-carousel__arrow image-carousel__arrow--next" aria-label="Next image" aria-controls={carouselId} onClick={() => move("next")}><Chevron direction="next" /></button>
        </>}
      </div>
      {count > 1 && <div className="image-carousel__selectors" aria-label="Choose an image">
        {items.map((item, index) => <button key={item.id} type="button" className="image-carousel__selector" aria-label={`Show image ${index + 1}: ${item.caption ?? item.alt}`} aria-current={index === activeIndex ? "true" : undefined} aria-controls={carouselId} onClick={() => select(index)}><span /></button>)}
      </div>}
      <p className="sr-only" aria-live="polite" aria-atomic="true">Image {activeIndex + 1} of {count}: {items[activeIndex].caption ?? items[activeIndex].alt}</p>
    </div>
  );
}

function Chevron({ direction }: { direction: "previous" | "next" }) {
  return <svg viewBox="0 0 24 40" fill="none" aria-hidden="true"><path d={direction === "previous" ? "M21 3 4 20l17 17" : "m3 3 17 17L3 37"} stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
