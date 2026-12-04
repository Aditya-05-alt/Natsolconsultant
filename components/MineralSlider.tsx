"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import { company } from "@/content/company";

const PER_SLIDE = 6; // 2 rows × 3 columns
const AUTO_MS = 4500;

type Mineral = (typeof company.minerals)[number];

export default function MineralSlider() {
  const slides = useMemo(() => {
    const chunks: Mineral[][] = [];
    for (let i = 0; i < company.minerals.length; i += PER_SLIDE) {
      chunks.push(company.minerals.slice(i, i + PER_SLIDE));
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
      className="relative mx-auto max-w-[calc(72rem-3px)] px-9 sm:px-11"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Viewport — clips next/prev slide backgrounds */}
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
              <div className="grid grid-cols-3 grid-rows-2 gap-2.5 sm:gap-3">
                {slide.map((m) => {
                  const globalIdx = company.minerals.findIndex(
                    (x) => x.name === m.name,
                  );
                  return (
                    <div
                      key={m.name}
                      className="group overflow-hidden border border-geo-rule bg-white p-0 transition-[border-color,box-shadow,transform] duration-200 hover:border-geo-teal hover:shadow-soft"
                    >
                      <div className="relative aspect-[5/3] w-full overflow-hidden">
                        <Image
                          src={m.image}
                          alt={m.name}
                          fill
                          sizes="(max-width: 768px) 33vw, 250px"
                          className="object-contain object-center p-1.5 transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="bg-white px-2 py-1.5 text-center sm:py-2">
                        <div className="font-mono text-[10px] text-geo-muted">
                          #{String(globalIdx + 1).padStart(2, "0")}
                        </div>
                        <div className="mt-0.5 font-display text-xs font-bold leading-tight text-geo-obsidian sm:text-sm">
                          {m.name}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {slides.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous minerals"
            onClick={() => go(-1)}
            className="absolute top-1/2 left-0 z-10 flex size-8 -translate-y-1/2 items-center justify-center border border-geo-rule bg-white text-geo-obsidian shadow-soft transition-colors hover:border-geo-teal hover:text-geo-teal"
          >
            <FontAwesomeIcon icon={faChevronLeft} className="size-3" />
          </button>
          <button
            type="button"
            aria-label="Next minerals"
            onClick={() => go(1)}
            className="absolute top-1/2 right-0 z-10 flex size-8 -translate-y-1/2 items-center justify-center border border-geo-rule bg-white text-geo-obsidian shadow-soft transition-colors hover:border-geo-teal hover:text-geo-teal"
          >
            <FontAwesomeIcon icon={faChevronRight} className="size-3" />
          </button>

          <div className="mt-4 flex items-center justify-center gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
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
        </>
      )}
    </div>
  );
}
