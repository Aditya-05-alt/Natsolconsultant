"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { company } from "@/content/company";

export default function DivisionExplorer() {
  const [active, setActive] = useState<"earth" | "training">("earth");
  const [selectedService, setSelectedService] = useState<number | null>(null);
  const [selectedModule, setSelectedModule] = useState<number | null>(null);
  const geoPython = company.divisions.training.slice(0, 6);
  const otherTraining = company.divisions.training.slice(6);

  return (
    <div className="border border-geo-rule bg-white">
      <div className="grid border-b border-geo-rule md:grid-cols-2">
        <button
          type="button"
          onClick={() => setActive("earth")}
          className={[
            "border-b border-geo-rule p-5 text-left transition-all sm:p-6 md:border-b-0 md:border-r",
            active === "earth"
              ? "bg-geo-obsidian text-white"
              : "bg-white text-geo-obsidian hover:bg-geo-stone",
          ].join(" ")}
        >
          <div className="flex items-center justify-between">
            <span
              className={[
                "font-mono text-xs font-bold uppercase tracking-widest",
                active === "earth" ? "text-sky-300" : "text-geo-ochre",
              ].join(" ")}
            >
              Division 01
            </span>
            <span
              className={[
                "px-2 py-0.5 font-mono text-xs",
                active === "earth"
                  ? "bg-white/10 text-white"
                  : "bg-geo-ochre-light font-bold text-geo-ochre-text",
              ].join(" ")}
            >
              {company.divisions.earthScience.length} SERVICES
            </span>
          </div>
          <div className="mt-1 font-display text-xl font-bold sm:text-2xl">
            Earth Science Division
          </div>
          <div
            className={[
              "mt-1 text-xs",
              active === "earth" ? "text-slate-300" : "text-geo-muted",
            ].join(" ")}
          >
            Exploration, UNFC/SAMREC/JORC Reserve Estimation, Drilling, Mine
            Planning &amp; NABL/NABET Studies
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActive("training")}
          className={[
            "p-5 text-left transition-all sm:p-6",
            active === "training"
              ? "bg-geo-obsidian text-white"
              : "bg-white text-geo-obsidian hover:bg-geo-stone",
          ].join(" ")}
        >
          <div className="flex items-center justify-between">
            <span
              className={[
                "font-mono text-xs font-bold uppercase tracking-widest",
                active === "training" ? "text-sky-300" : "text-geo-ochre",
              ].join(" ")}
            >
              Division 02
            </span>
            <span
              className={[
                "px-2 py-0.5 font-mono text-xs font-bold",
                active === "training"
                  ? "bg-white/10 text-white"
                  : "bg-geo-ochre-light text-geo-ochre-text",
              ].join(" ")}
            >
              6 GEO-PYTHON MODULES
            </span>
          </div>
          <div className="mt-1 font-display text-xl font-bold sm:text-2xl">
            Training &amp; Geo-Python Academy
          </div>
          <div
            className={[
              "mt-1 text-xs",
              active === "training" ? "text-slate-300" : "text-geo-muted",
            ].join(" ")}
          >
            Python in Geology, Geostatistics, ArcGIS, Fractals, AI/ML &amp;
            Geo-Industrial Training
          </div>
        </button>
      </div>

      {active === "earth" ? (
        <div className="animate-reveal p-6 sm:p-8 lg:p-10">
          <div className="mb-6 flex flex-col justify-between gap-4 border-b border-geo-rule pb-6 lg:flex-row lg:items-center">
            <div>
              <h3 className="text-xl font-bold text-geo-obsidian sm:text-2xl">
                Earth Science Division — Complete Service Matrix
              </h3>
              <p className="mt-1 text-sm text-geo-muted">
                Executed by RQP-accredited geologists, mining engineers,
                geophysicists, and NABL/QCI-NABET partner labs.
              </p>
            </div>
            <a
              href="#contact"
              className="inline-flex shrink-0 items-center justify-center gap-2 bg-geo-teal px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-geo-teal-dark"
            >
              <span>Request Technical Scope</span>
              <FontAwesomeIcon icon={faArrowRight} className="size-3.5" />
            </a>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {company.divisions.earthScience.map((item, i) => {
              const selected = selectedService === i;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() =>
                    setSelectedService((prev) => (prev === i ? null : i))
                  }
                  className={[
                    "flex items-start gap-3 border p-4 text-left transition-all duration-200",
                    selected
                      ? "scale-[1.02] border-geo-teal bg-geo-teal-tint shadow-soft"
                      : "border-geo-rule bg-geo-stone hover:scale-[1.02] hover:border-geo-teal hover:bg-geo-teal-tint hover:shadow-soft",
                  ].join(" ")}
                >
                  <span
                    className={[
                      "mt-0.5 shrink-0 px-2 py-0.5 font-mono text-xs font-bold text-white transition-colors",
                      selected ? "bg-geo-teal" : "bg-geo-obsidian",
                    ].join(" ")}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm font-medium leading-snug text-geo-obsidian">
                    {item}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="animate-reveal p-6 sm:p-8 lg:p-10">
          <div className="mb-6 flex flex-col justify-between gap-4 border-b border-geo-rule pb-6 lg:flex-row lg:items-center">
            <div>
              <h3 className="text-xl font-bold text-geo-obsidian sm:text-2xl">
                Training Division — Geo-Python Program &amp; Industrial Tracks
              </h3>
              <p className="mt-1 text-sm text-geo-muted">
                Computational geoscience modules designed for universities,
                corporate exploration teams, and students.
              </p>
            </div>
            <a
              href="#contact"
              className="inline-flex shrink-0 items-center justify-center gap-2 bg-geo-ochre px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-geo-ochre-hover"
            >
              <span>Request Academic / Corporate Workshop</span>
              <FontAwesomeIcon icon={faArrowRight} className="size-3.5" />
            </a>
          </div>

          <div className="mb-8">
            <div className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-geo-teal">
              Geo-Python Program — 6 Core Modules
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {geoPython.map((item, i) => {
                const selected = selectedModule === i;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() =>
                      setSelectedModule((prev) => (prev === i ? null : i))
                    }
                    className={[
                      "group border p-5 text-left text-white transition-all duration-200",
                      selected
                        ? "scale-[1.02] border-sky-400 bg-geo-teal shadow-soft"
                        : "border-geo-obsidian bg-geo-obsidian hover:scale-[1.02] hover:border-sky-400 hover:bg-geo-teal hover:shadow-soft",
                    ].join(" ")}
                  >
                    <div
                      className={[
                        "mb-2 font-mono text-xs font-bold transition-colors",
                        selected
                          ? "text-sky-100"
                          : "text-sky-300 group-hover:text-sky-100",
                      ].join(" ")}
                    >
                      GP-{String(i + 1).padStart(2, "0")}
                    </div>
                    <div className="font-display text-base font-bold leading-snug">
                      {item}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-4 border-t border-geo-rule pt-6 md:grid-cols-2">
            {otherTraining.map((item, i) => (
              <div
                key={item}
                className="border border-geo-rule bg-geo-stone p-5"
              >
                <div className="font-mono text-xs font-bold uppercase text-geo-teal">
                  Track {i === 0 ? "B • Field Readiness" : "C • Academic Mentorship"}
                </div>
                <h4 className="mt-1 font-display text-lg font-bold text-geo-obsidian">
                  {item}
                </h4>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}