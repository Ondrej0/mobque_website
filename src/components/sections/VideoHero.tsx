"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ActionLink } from "@/components/ui/ActionLink";
import { Container } from "@/components/ui/Container";
import { photographs } from "@/content/photographs";

export function VideoHero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const manualPause = useRef(false);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);

  function play(video: HTMLVideoElement) {
    // WebKit can buffer media even with preload="none". Attach one source
    // only once playback is allowed and the hero enters the viewport.
    if (!video.hasAttribute("src")) {
      video.src = window.matchMedia("(max-width: 767px)").matches
        ? "/hero-720.mp4"
        : "/8523306-hd_1920_1080_30fps.mp4";
    }
    void video.play().catch((error: DOMException) => {
      // A pause during startup can abort play. Only treat policy blocks
      // as a reason to wait for a user gesture.
      if (error.name === "NotAllowedError") {
        manualPause.current = true;
        setIsPaused(true);
      }
    });
  }

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    manualPause.current = !video.paused;
    setIsPaused(manualPause.current);
    if (manualPause.current) video.pause();
    else play(video);
  }

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = !("IntersectionObserver" in window);

    const update = () => {
      setReducedMotion(query.matches);
      if (query.matches || manualPause.current || !visible || document.hidden) {
        video.pause();
      } else if (video.paused) {
        play(video);
      }
    };
    const observer = visible ? null : new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer?.observe(video);
    query.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    update();
    return () => {
      observer?.disconnect();
      query.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <section className="relative isolate min-h-[560px] overflow-hidden bg-charcoal text-cream sm:min-h-[620px] lg:min-h-[650px]">
      <video
        ref={videoRef}
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        muted
        loop
        playsInline
        preload="none"
        onPlaying={() => setHasPlayed(true)}
        aria-label="Burgers being prepared for a catering event"
      />
      {/* A native video poster has no srcset. Release this layer on playback. */}
      {!hasPlayed && (
        <Image src={photographs.burgers.src} alt="" fill sizes="100vw" loading="eager" fetchPriority="high" className="-z-20 object-cover" />
      )}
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
          <ActionLink href="/contact">Make a catering enquiry</ActionLink>
          <ActionLink href="/services" variant="inverse">Explore catering services</ActionLink>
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
