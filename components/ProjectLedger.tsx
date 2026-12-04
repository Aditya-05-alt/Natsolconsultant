"use client";

import { useEffect, useMemo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import { company } from "@/content/company";
import { subscribeLedgerCountry } from "@/lib/ledgerSelection";

export default function ProjectLedger() {
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("All");

  const countries = useMemo(() => {
    const set = new Set(company.internationalProjects.map((p) => p.location));
    return ["All", ...Array.from(set).sort()];
  }, []);

  useEffect(() => {
    return subscribeLedgerCountry((name) => {
      if (countries.includes(name)) setCountry(name);
    });
  }, [countries]);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return company.internationalProjects.filter((p) => {
      const matchCountry = country === "All" || p.location === country;
      const hay =
        `${p.job} ${p.subject} ${p.client} ${p.location}`.toLowerCase();
      return matchCountry && (!q || hay.includes(q));
    });
  }, [query, country]);

  return (
    <>
      <div className="mb-6 flex flex-wrap gap-2">
        {countries.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCountry(c)}
            className={[
              "border px-3.5 py-2 font-mono text-xs font-bold uppercase transition-all",
              country === c
                ? "border-geo-teal bg-geo-teal text-white"
                : "border-geo-rule bg-white text-geo-muted hover:border-geo-teal",
            ].join(" ")}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mb-6 flex justify-end">
        <div className="relative w-full lg:w-80">
          <label htmlFor="ledgerSearch" className="sr-only">
            Search international projects
          </label>
          <input
            id="ledgerSearch"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by client, mineral, or scope..."
            className="w-full border border-geo-rule bg-white py-2.5 pl-10 pr-4 font-mono text-xs text-geo-obsidian focus:border-geo-teal focus:outline-none"
          />
          <FontAwesomeIcon
            icon={faSearch}
            className="absolute left-3.5 top-3 size-3.5 text-geo-muted"
          />
        </div>
      </div>

      <div className="overflow-hidden border border-geo-rule bg-white">
        <div className="overflow-x-auto">
          <div
            className={
              country === "All" && rows.length > 5
                ? "max-h-[calc(3.25rem+5*3.75rem)] overflow-y-auto"
                : undefined
            }
          >
            <table className="w-full min-w-[780px] border-collapse text-left">
              <thead className="sticky top-0 z-10">
                <tr className="bg-geo-obsidian font-mono text-xs uppercase tracking-wider text-white">
                  <th className="w-14 px-5 py-3.5">ID</th>
                  <th className="px-5 py-3.5">Location</th>
                  <th className="px-5 py-3.5">Subject / Commodity</th>
                  <th className="px-5 py-3.5">Job Description</th>
                  <th className="px-5 py-3.5">Client Name</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-geo-rule text-sm">
                {rows.map((p, i) => (
                  <tr
                    key={`${p.client}-${p.job}-${i}`}
                    className="odd:bg-white even:bg-geo-stone/60 transition-colors hover:bg-geo-teal-tint"
                  >
                    <td className="px-5 py-3.5 font-mono text-xs font-bold text-geo-muted">
                      {String(i + 1).padStart(2, "0")}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 font-mono text-xs font-bold text-geo-obsidian">
                      {p.location}
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="inline-block bg-geo-ochre-light px-2.5 py-1 font-mono text-xs font-bold text-geo-ochre-text">
                        {p.subject}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-medium text-geo-obsidian">
                      {p.job}
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-geo-muted">
                      {p.client}
                    </td>
                  </tr>
                ))}
                {!rows.length && (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-5 py-8 text-center font-mono text-xs text-geo-muted"
                    >
                      No matching international assignments found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
