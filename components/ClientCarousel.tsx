"use client";

import { useEffect, useMemo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import { company } from "@/content/company";

const PER_SLIDE = 8; // 2 rows × 4 columns
const AUTO_MS = 5000;

export default function ClientCarousel() {
  const slides = useMemo(() => {
    const chunks: string[][] = [];
    const list = [...company.clients];
    for (let i = 0; i < list.length; i += PER_SLIDE) {
      chunks.push(list.slice(i, i + PER_SLIDE));
    }
    return chunks;
  }, []);

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, AUTO_MS);
    return () => window.clearInterval(id);
  }, [paused, slides.length]);

  const go = (dir: -1 | 1) => {
    setIndex((i) => (i + dir + slides.length) % slides.length);
  };

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative px-10 sm:px-12">
        <div className="overflow-hidden">
          <div
            className="flex w-full transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {slides.map((slide, slideIdx) => (
              <div
                key={slideIdx}
                className="box-border w-full min-w-full max-w-full shrink-0 grow-0 basis-full"
              >
                <div className="grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-4">
                  {slide.map((name) => (
                    <p
                      key={name}
                      className="font-display text-sm font-bold leading-snug text-geo-obsidian transition-colors hover:text-geo-teal sm:text-[15px]"
                    >
                      <span className="mr-1.5 text-geo-ochre" aria-hidden>
                        *
                      </span>
                      {name}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {slides.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous clients"
              onClick={() => go(-1)}
              className="absolute top-1/2 left-0 z-10 flex size-8 -translate-y-1/2 items-center justify-center border border-geo-rule bg-white text-geo-obsidian shadow-soft transition-colors hover:border-geo-teal hover:text-geo-teal"
            >
              <FontAwesomeIcon icon={faChevronLeft} className="size-3" />
            </button>
            <button
              type="button"
              aria-label="Next clients"
              onClick={() => go(1)}
              className="absolute top-1/2 right-0 z-10 flex size-8 -translate-y-1/2 items-center justify-center border border-geo-rule bg-white text-geo-obsidian shadow-soft transition-colors hover:border-geo-teal hover:text-geo-teal"
            >
              <FontAwesomeIcon icon={faChevronRight} className="size-3" />
            </button>
          </>
        )}
      </div>

      {slides.length > 1 && (
        <div className="mt-6 flex items-center justify-center gap-1.5">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to clients slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={[
                "h-1.5 rounded-full transition-all",
                i === index
                  ? "w-5 bg-geo-teal"
                  : "w-1.5 bg-geo-rule hover:bg-geo-teal/50",
              ].join(" ")}
            />
          ))}
        </div>
      )}
    </div>
  );
}
