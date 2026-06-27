"use client";

import { useEffect, useState } from "react";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { ChevronLeftIcon, ChevronRightIcon } from "./icons";

const slides = [
  "foto destaque 1 · hero",
  "foto destaque 2 · produto",
  "foto destaque 3 · coleção",
];

export function HeroCarousel() {
  const [slide, setSlide] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % slides.length), 3000);
    return () => clearInterval(id);
  }, []);

  const go = (n: number) => setSlide((n + slides.length) % slides.length);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative overflow-hidden border-l border-gold/[.08]"
    >
      <ImagePlaceholder
        variant="a"
        label={slides[slide]}
        iconSize={44}
        className="h-full min-h-[560px]"
      />

      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          pointerEvents: hovered ? "auto" : "none",
        }}
      >
        <button
          onClick={() => go(slide - 1)}
          aria-label="Slide anterior"
          className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-black/30 text-cream/65 transition-colors hover:text-cream"
        >
          <ChevronLeftIcon width={18} height={18} />
        </button>
        <button
          onClick={() => go(slide + 1)}
          aria-label="Próximo slide"
          className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-black/30 text-cream/65 transition-colors hover:text-cream"
        >
          <ChevronRightIcon width={18} height={18} />
        </button>

        <div className="absolute bottom-[22px] left-1/2 flex -translate-x-1/2 items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i)}
              aria-label={`Ir para slide ${i + 1}`}
              className="rounded-full bg-cream transition-all"
              style={
                i === slide
                  ? { width: 8, height: 8, opacity: 0.9 }
                  : { width: 5, height: 5, opacity: 0.3 }
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}
