"use client";

import { useEffect, useState } from "react";

/**
 * Props:
 *  - api: embla carousel api object (value received from TestimonialCarousel onApiReady)
 *  - className: optional wrapper classes
 */
export default function CarouselDots({ api, className = "" }) {
  const [selected, setSelected] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!api) {
      setCount(0);
      setSelected(0);
      return;
    }

    const update = () => {
      setSelected(api.selectedScrollSnap());
      setCount(api.scrollSnapList().length);
    };

    update();
    api.on("select", update);
    api.on("reInit", update); // in case layout changes

    return () => {
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api]);

  if (!api || count <= 1) return null;

  return (
    <div className={`flex gap-2 ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          onClick={() => api.scrollTo(i)}
          aria-label={`Go to slide ${i + 1}`}
          className={`transition-all duration-500 rounded-full h-[8px] ${
            selected === i
              ? "bg-white/70 w-8" // growing style for active
              : "bg-white/15 w-3 hover:bg-white/60"
          }`}
        />
      ))}
    </div>
  );
}
