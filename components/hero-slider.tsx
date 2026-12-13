"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { gallery } from "@/lib/gallery";

const heroSlides = gallery.slice(0, 5);

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || paused) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % heroSlides.length), 5000);
    return () => window.clearInterval(timer);
  }, [paused]);

  function show(next: number) {
    setIndex((next + heroSlides.length) % heroSlides.length);
  }

  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden border border-white/20 bg-navy min-[900px]:aspect-[16/11]"
      aria-roledescription="carousel"
      aria-label="Academy photographs"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Corner reticle markers */}
      <span aria-hidden className="pointer-events-none absolute top-2 left-2 z-20 h-3 w-3 border-t-2 border-l-2 border-gold" />
      <span aria-hidden className="pointer-events-none absolute top-2 right-2 z-20 h-3 w-3 border-t-2 border-r-2 border-gold" />
      <span aria-hidden className="pointer-events-none absolute bottom-2 left-2 z-20 h-3 w-3 border-b-2 border-l-2 border-gold" />
      <span aria-hidden className="pointer-events-none absolute bottom-2 right-2 z-20 h-3 w-3 border-b-2 border-r-2 border-gold" />

      {heroSlides.map((slide, slideIndex) => {
        const active = slideIndex === index;
        return (
          <figure key={slide.src} className={active ? "absolute inset-0 m-0" : "absolute inset-0 m-0 hidden"}>
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              sizes="(min-width: 900px) 52vw, 100vw"
              priority={slideIndex === 0}
              className={`object-cover object-center ${active ? "hero-slide-zoom" : ""}`}
            />
            <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-navy-deep via-navy-deep/75 to-transparent" />
            <figcaption className="absolute right-4 bottom-11 left-4 z-10 flex items-end justify-between gap-4">
              <div>
                <span className="inline-block bg-gold px-2 py-0.5 text-[11px] font-bold tracking-[0.1em] text-navy uppercase">
                  {slide.kicker}
                </span>
                <p className="mt-1.5 text-[15px] font-semibold text-white">{slide.caption}</p>
              </div>
              <span className="font-display hidden shrink-0 text-lg font-bold tracking-wider text-gold sm:inline">
                {String(slideIndex + 1).padStart(2, "0")} / {String(heroSlides.length).padStart(2, "0")}
              </span>
            </figcaption>
          </figure>
        );
      })}

      <div className="absolute top-3 right-3 z-20 flex gap-1.5">
        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center border border-white/30 bg-navy-deep/85 text-lg font-bold text-white transition-colors hover:border-gold hover:text-gold"
          aria-label="Previous photograph"
          onClick={() => show(index - 1)}
        >
          ‹
        </button>
        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center border border-white/30 bg-navy-deep/85 text-lg font-bold text-white transition-colors hover:border-gold hover:text-gold"
          aria-label="Next photograph"
          onClick={() => show(index + 1)}
        >
          ›
        </button>
      </div>

      <div className="absolute right-4 bottom-3.5 left-4 z-20 flex items-center gap-1.5" role="tablist">
        {heroSlides.map((slide, slideIndex) => (
          <button
            key={slide.src}
            type="button"
            className={`h-1.5 flex-1 transition-colors ${slideIndex === index ? "bg-gold" : "bg-white/35 hover:bg-white/60"}`}
            aria-label={slide.kicker}
            aria-current={slideIndex === index ? "true" : undefined}
            onClick={() => show(slideIndex)}
          />
        ))}
      </div>
    </div>
  );
}
