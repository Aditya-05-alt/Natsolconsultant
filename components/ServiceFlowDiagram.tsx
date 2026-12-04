"use client";

import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
  faBinoculars,
  faChartLine,
  faChalkboardUser,
  faFlask,
  faMapLocationDot,
  faOilWell,
  faSeedling,
} from "@fortawesome/free-solid-svg-icons";
import Logo from "@/components/Logo";
import { company } from "@/content/company";

const serviceIcons: Record<string, IconDefinition> = {
  Exploration: faBinoculars,
  "Drilling & Coring": faOilWell,
  "Survey & Mapping": faMapLocationDot,
  "Laboratory Analysis": faFlask,
  "Environmental Study": faSeedling,
  Training: faChalkboardUser,
  "Management & Economics": faChartLine,
};

const collage = [
  {
    src: company.assets.photos.hammerOnRock,
    alt: "Geological hammer on rock",
  },
  {
    src: "/brand/photos/services-team-outcrop.jpeg",
    alt: "Field team at outcrop",
  },
  {
    src: company.assets.photos.excavator,
    alt: "Excavator on site",
  },
  {
    src: company.assets.photos.drillingRig,
    alt: "Drilling rig operations",
  },
  {
    src: company.assets.photos.microscope,
    alt: "Laboratory microscope analysis",
  },
] as const;

export default function ServiceFlowDiagram() {
  const steps = company.services;
  const count = steps.length;
  const startAngle = -90; // start at top, then clockwise
  // Logo sits in the middle; spokes + nodes live outside it
  const hubRadius = 18; // edge of logo card in SVG %
  const ringRadius = 34; // dashed guide ring
  const nodeRadius = 40; // icon centers

  return (
    <div className="mb-12 grid items-center gap-8 border border-geo-rule bg-white p-5 sm:p-7 lg:grid-cols-12 lg:gap-10">
      {/* Hub-and-spoke: logo center, services outside radiating out */}
      <div className="lg:col-span-6">
        <div className="relative mx-auto aspect-square w-full max-w-[560px] overflow-visible">
          <svg
            className="absolute inset-0 h-full w-full overflow-visible"
            viewBox="0 0 100 100"
            aria-hidden
          >
            <circle
              cx="50"
              cy="50"
              r={ringRadius}
              fill="none"
              stroke="var(--geo-rule)"
              strokeWidth="0.35"
              strokeDasharray="1.2 1.2"
            />
            {steps.map((_, i) => {
              const angle = ((startAngle + (i * 360) / count) * Math.PI) / 180;
              const x1 = 50 + hubRadius * Math.cos(angle);
              const y1 = 50 + hubRadius * Math.sin(angle);
              const x2 = 50 + nodeRadius * Math.cos(angle);
              const y2 = 50 + nodeRadius * Math.sin(angle);
              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="var(--geo-teal)"
                  strokeWidth="0.5"
                  strokeOpacity="0.45"
                />
              );
            })}
          </svg>

          <div className="absolute left-1/2 top-1/2 z-20 w-[36%] max-w-[200px] -translate-x-1/2 -translate-y-1/2">
            <div className="relative aspect-square w-full">
              <Logo variant="markHi" className="absolute inset-0 h-full w-full" />
            </div>
          </div>

          {steps.map((step, i) => {
            const angle = ((startAngle + (i * 360) / count) * Math.PI) / 180;
            const x = 50 + nodeRadius * Math.cos(angle);
            const y = 50 + nodeRadius * Math.sin(angle);
            const icon = serviceIcons[step] ?? faBinoculars;

            return (
              <div
                key={step}
                className="absolute z-10 flex w-[30%] max-w-[7.5rem] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 text-center sm:w-[28%] sm:max-w-[8.5rem]"
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                <div className="flex size-11 items-center justify-center rounded-full border-2 border-geo-obsidian bg-geo-teal text-white shadow-soft transition-transform hover:scale-105 sm:size-12 lg:size-14">
                  <FontAwesomeIcon icon={icon} className="size-4 sm:size-5" />
                </div>
                <span className="font-display text-[10px] font-bold leading-tight text-geo-obsidian sm:text-xs">
                  {step}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Photo collage */}
      <div className="lg:col-span-6">
        <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
          {collage.slice(0, 3).map((shot) => (
            <div
              key={shot.src}
              className="relative aspect-[4/3] overflow-hidden border border-geo-rule bg-geo-stone"
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                sizes="(max-width: 1024px) 33vw, 180px"
                className="object-cover"
              />
            </div>
          ))}
          <div className="relative col-span-1 aspect-[3/4] overflow-hidden border border-geo-rule bg-geo-stone sm:aspect-auto sm:min-h-[220px]">
            <Image
              src={collage[3].src}
              alt={collage[3].alt}
              fill
              sizes="(max-width: 1024px) 33vw, 200px"
              className="object-cover"
            />
          </div>
          <div className="relative col-span-2 min-h-[140px] overflow-hidden border border-geo-rule bg-geo-stone sm:min-h-[220px]">
            <Image
              src={collage[4].src}
              alt={collage[4].alt}
              fill
              sizes="(max-width: 1024px) 66vw, 360px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
