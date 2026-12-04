"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { company } from "@/content/company";
import { setLedgerCountry } from "@/lib/ledgerSelection";

const countryFlags: Record<string, string> = {
  Indonesia: "/flags/id.png",
  Oman: "/flags/om.png",
  Morocco: "/flags/ma.png",
  Peru: "/flags/pe.png",
  Zambia: "/flags/zm.png",
  Tanzania: "/flags/tz.png",
};

function Flag({
  country,
  className = "h-3.5 w-5",
}: {
  country: string;
  className?: string;
}) {
  const src = countryFlags[country];
  if (!src) return null;
  return (
    <span
      className={`relative inline-block shrink-0 overflow-hidden border border-white/20 ${className}`}
    >
      <Image
        src={src}
        alt=""
        fill
        sizes="40px"
        className="object-cover"
        aria-hidden
      />
    </span>
  );
}

export default function GlobalOpsCard() {
  const byCountry = useMemo(() => {
    const map = new Map<string, (typeof company.internationalProjects)[number][]>();
    for (const p of company.internationalProjects) {
      const list = map.get(p.location) ?? [];
      list.push(p);
      map.set(p.location, list);
    }
    return Array.from(map.entries()).map(([country, projects]) => ({
      country,
      projects,
      count: projects.length,
      subjects: [...new Set(projects.map((x) => x.subject))].join(", "),
      clients: [...new Set(projects.map((x) => x.client))].join(" • "),
    }));
  }, []);

  const [active, setActive] = useState(byCountry[0]?.country ?? "");
  const current = byCountry.find((c) => c.country === active) ?? byCountry[0];

  return (
    <div className="border border-geo-obsidian bg-geo-obsidian p-6 text-white shadow-2xl sm:p-7">
      <div className="flex items-center justify-between border-b border-white/15 pb-4">
        <div>
          <span className="block font-mono text-[11px] uppercase tracking-widest text-sky-300">
            Interactive Field Dossier
          </span>
          <h2 className="mt-0.5 font-display text-lg font-bold text-white sm:text-xl">
            Global Operations &amp; Standards
          </h2>
        </div>
        <span className="bg-geo-ochre px-2.5 py-1 font-mono text-xs font-bold text-white">
          {byCountry.length} COUNTRIES
        </span>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-1.5">
        {byCountry.map((c) => (
          <button
            key={c.country}
            type="button"
            onClick={() => setActive(c.country)}
            className={[
              "flex items-center justify-center gap-1.5 border px-2 py-2 font-mono text-[11px] font-bold uppercase transition-colors",
              active === c.country
                ? "border-sky-400 bg-geo-teal text-white"
                : "border-white/15 bg-white/5 text-slate-300 hover:bg-white/10",
            ].join(" ")}
          >
            <Flag country={c.country} className="h-3 w-[18px]" />
            <span>{c.country}</span>
          </button>
        ))}
      </div>

      <div
        key={current?.country}
        className="animate-reveal mt-4 flex h-[220px] flex-col justify-between overflow-y-auto border border-white/15 bg-white/5 p-4 sm:h-[240px] sm:p-5"
      >
        {current && (
          <>
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2.5 font-display text-xl font-bold text-white">
                  <Flag country={current.country} className="h-5 w-7 sm:h-6 sm:w-9" />
                  {current.country}
                </span>
                <span className="shrink-0 font-mono text-xs font-bold text-sky-300">
                  {current.count} Assignment{current.count > 1 ? "s" : ""}
                </span>
              </div>
              <div className="mt-2 font-mono text-xs text-sky-300">
                COMMODITIES: {current.subjects}
              </div>
              <ul className="mt-3 space-y-2 text-sm text-slate-200">
                {current.projects.slice(0, 2).map((p) => (
                  <li
                    key={`${p.client}-${p.job}`}
                    className="border-l-2 border-sky-500/50 pl-3 text-xs leading-relaxed sm:text-sm"
                  >
                    {p.job}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-auto pt-3">
              <div className="border-t border-white/10 pt-3 font-mono text-[11px] text-slate-300">
                <span className="text-slate-400">CLIENTS:</span> {current.clients}
              </div>
              <button
                type="button"
                onClick={() => {
                  setLedgerCountry(current.country);
                  document
                    .getElementById("track-record")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" });
                  history.replaceState(null, "", "#track-record");
                }}
                className="mt-3 inline-flex font-mono text-xs font-bold uppercase tracking-wider text-sky-300 hover:text-sky-200"
              >
                View full ledger →
              </button>
            </div>
          </>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-4">
        <span className="font-mono text-[11px] uppercase text-slate-400">
          Reporting Codes:
        </span>
        <div className="flex flex-wrap gap-1.5 font-mono text-xs font-bold">
          {["UNFC", "SAMREC", "JORC"].map((code) => (
            <span
              key={code}
              className="border border-sky-500/30 bg-blue-900/70 px-2 py-0.5 text-sky-200"
            >
              {code}
            </span>
          ))}
          <span className="border border-sky-500/40 bg-blue-800/70 px-2 py-0.5 text-sky-200">
            NABL / NABET
          </span>
        </div>
      </div>
    </div>
  );
}
