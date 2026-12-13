"use client";

import { useEffect, useState } from "react";
import { gallery as slides } from "@/lib/gallery";

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || paused) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % slides.length), 5000);
    return () => window.clearInterval(timer);
  }, [paused]);

  function show(next: number) {
    setIndex((next + slides.length) % slides.length);
  }

  return (
    <div
      className="relative h-full min-h-80"
      aria-roledescription="carousel"
      aria-label="Academy photographs"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((slide, slideIndex) => (
        <figure key={slide.src} className={slideIndex === index ? "absolute inset-0 m-0" : "absolute inset-0 m-0 hidden"}>
          <img src={slide.src} alt={slide.alt} className="block h-full w-full object-cover object-center" />
          <figcaption className="absolute right-4 bottom-14 max-w-[16rem] bg-navy/55 px-3 py-2 text-right text-[#fbf8f2] min-[800px]:right-8">
            <small className="block text-xs tracking-[0.08em] uppercase">{slide.kicker}</small>
            {slide.caption}
          </figcaption>
        </figure>
      ))}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-[58%] backdrop-blur-md min-[800px]:block"
        style={{
          maskImage: "linear-gradient(to right, #000 0%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to right, #000 0%, transparent 100%)",
        }}
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 z-10 hidden bg-gradient-to-r from-page from-0% via-page/80 via-[22%] to-transparent to-[58%] min-[800px]:block" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t from-page to-transparent min-[800px]:hidden" />
      <div className="absolute top-4 right-4 z-20 flex gap-2 min-[800px]:right-8">
        <button type="button" className="pointer-events-auto h-9 w-9 bg-surface" aria-label="Previous photograph" onClick={() => show(index - 1)}>
          ‹
        </button>
        <button type="button" className="pointer-events-auto h-9 w-9 bg-surface" aria-label="Next photograph" onClick={() => show(index + 1)}>
          ›
        </button>
      </div>
      <div className="absolute right-4 bottom-4 z-20 flex gap-2 min-[800px]:right-8" role="tablist">
        {slides.map((slide, slideIndex) => (
          <button
            key={slide.src}
            type="button"
            className={`pointer-events-auto h-2.5 w-2.5 ${slideIndex === index ? "bg-surface" : "bg-white/55"}`}
            aria-label={slide.kicker}
            aria-current={slideIndex === index ? "true" : undefined}
            onClick={() => show(slideIndex)}
          />
        ))}
      </div>
    </div>
  );
}
