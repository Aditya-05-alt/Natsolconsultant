"use client";

import { useState } from "react";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { company } from "@/content/company";

export default function LeadershipBoard() {
  const [mgmtOpen, setMgmtOpen] = useState(false);
  const [advOpen, setAdvOpen] = useState(false);

  const { management, advisors } = company;
  const leaders = [
    { name: management.chairman.name, role: management.chairman.role },
    management.ceo,
    ...management.team,
  ];

  return (
    <div className="border border-geo-rule bg-white">
      <div className="px-5 py-5 sm:px-6 sm:py-6">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-geo-teal">
          Governance &amp; Technical Authority
        </span>
        <h2 className="mt-1.5 text-2xl font-bold text-geo-obsidian sm:text-3xl lg:text-4xl">
          Executive Management &amp; Senior Advisory Board
        </h2>
      </div>

      <div className="space-y-6 border-t border-geo-rule px-5 py-6 sm:px-6 sm:py-8">
            {/* MD / Founder — centered image + info */}
            <div className="border border-geo-rule bg-geo-stone/40 p-5 sm:p-7">
              <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 md:flex-row md:items-center md:gap-8">
                <div className="relative aspect-[4/5] w-44 shrink-0 overflow-hidden border border-geo-rule bg-white sm:w-52">
                  <Image
                    src={management.chairman.photo}
                    alt={management.chairman.name}
                    fill
                    sizes="208px"
                    className="object-cover object-top"
                    priority
                  />
                </div>

                <div className="min-w-0 flex-1 text-center md:text-left">
                  <div className="mb-3 flex flex-wrap items-center justify-center gap-2 md:justify-start">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-geo-teal">
                      Managing Director
                    </span>
                    <span className="bg-geo-ochre px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-white">
                      Founder • {company.established}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-geo-obsidian sm:text-3xl">
                    {management.chairman.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs font-semibold uppercase tracking-wider text-geo-ochre">
                    {management.chairman.role} • {company.shortName}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-geo-muted sm:text-base">
                    {management.chairman.bio}
                  </p>
                </div>
              </div>
            </div>

            {/* Executive management nested dropdown */}
            <div className="border border-geo-rule bg-white">
              <button
                type="button"
                onClick={() => setMgmtOpen((v) => !v)}
                aria-expanded={mgmtOpen}
                className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left transition-colors hover:bg-geo-stone/60 sm:px-5"
              >
                <h3 className="font-display text-lg font-bold text-geo-obsidian sm:text-xl">
                  Executive Management Structure ({leaders.length} Core Leaders)
                </h3>
                <span
                  className={[
                    "flex size-8 shrink-0 items-center justify-center border border-geo-rule bg-geo-stone text-geo-teal transition-transform duration-300",
                    mgmtOpen
                      ? "rotate-180 border-geo-teal bg-geo-teal text-white"
                      : "",
                  ].join(" ")}
                >
                  <FontAwesomeIcon icon={faChevronDown} className="size-3" />
                </span>
              </button>
              <div
                className={[
                  "grid transition-[grid-template-rows] duration-500 ease-in-out",
                  mgmtOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                ].join(" ")}
              >
                <div className="overflow-hidden">
                  <div className="grid gap-3 border-t border-geo-rule p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-3">
                    {leaders.map((m) => (
                      <div
                        key={m.name}
                        className="border border-geo-rule bg-geo-stone/50 p-4 text-center transition-all duration-200 hover:scale-[1.02] hover:border-geo-teal hover:bg-geo-teal-tint hover:shadow-soft sm:text-left"
                      >
                        <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-geo-teal">
                          {m.role}
                        </p>
                        <p className="mt-1.5 font-display text-sm font-bold text-geo-obsidian">
                          {m.name}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Advisors nested dropdown */}
            <div className="border border-geo-rule bg-white">
              <button
                type="button"
                onClick={() => setAdvOpen((v) => !v)}
                aria-expanded={advOpen}
                className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left transition-colors hover:bg-geo-stone/60 sm:px-5"
              >
                <h3 className="font-display text-lg font-bold text-geo-obsidian sm:text-xl">
                  Senior Expert Advisory Directory ({advisors.length} Advisors)
                </h3>
                <span
                  className={[
                    "flex size-8 shrink-0 items-center justify-center border border-geo-rule bg-geo-stone text-geo-teal transition-transform duration-300",
                    advOpen
                      ? "rotate-180 border-geo-teal bg-geo-teal text-white"
                      : "",
                  ].join(" ")}
                >
                  <FontAwesomeIcon icon={faChevronDown} className="size-3" />
                </span>
              </button>
              <div
                className={[
                  "grid transition-[grid-template-rows] duration-500 ease-in-out",
                  advOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                ].join(" ")}
              >
                <div className="overflow-hidden">
                  <div className="grid gap-3 border-t border-geo-rule p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-3">
                    {advisors.map((a) => (
                      <div
                        key={a.name}
                        className="border border-geo-rule bg-geo-stone/50 p-4 transition-colors hover:border-geo-teal hover:bg-geo-teal-tint"
                      >
                        <p className="font-display text-sm font-bold text-geo-obsidian">
                          {a.name}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-geo-muted">
                          {a.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
      </div>
    </div>
  );
}
