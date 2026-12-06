"use client";

import { useEffect, useRef, useState } from "react";
import { ActionLink } from "@/components/ui/ActionLink";
import { Container } from "@/components/ui/Container";

export function VideoHero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reducedMotion || isPaused) {
      video.pause();
    } else {
      void video.play().catch(() => undefined);
    }
  }, [isPaused, reducedMotion]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      setIsPaused(false);
      void video.play().catch(() => undefined);
    } else {
      video.pause();
      setIsPaused(true);
    }
  };

  return (
    <section className="relative isolate min-h-[560px] overflow-hidden bg-charcoal text-cream sm:min-h-[620px] lg:min-h-[650px]">
      <video
        ref={videoRef}
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        autoPlay={!reducedMotion}
        muted
        loop
        playsInline
        preload="metadata"
        poster="/pexels-enginakyurt-5374420.jpg"
        aria-label="Burgers being prepared for a catering event"
      >
        <source src="/8523306-hd_1920_1080_30fps.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal/80 via-charcoal/45 to-charcoal/15" aria-hidden="true" />
      <Container className="flex min-h-[560px] flex-col justify-end py-16 sm:min-h-[620px] sm:py-20 lg:min-h-[650px] lg:py-24">
        <p className="mb-5 text-[13px] font-bold leading-[18.85px] text-button-cream">MoBQue catering</p>
        <h1 className="max-w-4xl font-display text-[clamp(4rem,9vw,8rem)] font-bold uppercase leading-[0.86] tracking-[-0.02em]">
          Great food.<br /><span className="text-fire">Reliable service.</span>
        </h1>
        <p className="mt-3 font-display text-[clamp(2.25rem,4vw,4rem)] font-bold uppercase leading-none text-cream">Every event.</p>
        <p className="mt-7 max-w-xl text-[18px] leading-[27px] text-cream/90 sm:text-[19px] sm:leading-[28.5px]">
          Thoughtful menus, calm delivery and food that gives every gathering its own sense of occasion.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <ActionLink href="#contact">Make a catering enquiry</ActionLink>
          <ActionLink href="#services" variant="text" className="text-cream">Explore catering services</ActionLink>
        </div>
        {!reducedMotion && (
          <button type="button" onClick={togglePlayback} className="mt-8 w-fit text-xs font-bold uppercase tracking-[0.08em] text-cream underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fire">
            {isPaused ? "Play background video" : "Pause background video"}
          </button>
        )}
      </Container>
    </section>
  );
}
