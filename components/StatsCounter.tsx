"use client";

import { useEffect, useRef, useState } from "react";
import { company } from "@/content/company";

type Stat = {
  label: string;
  value: number;
  prefix?: string;
  suffix: string;
  sub: string;
  accent: string;
};

function useCountUp(target: number, active: boolean, duration = 1400) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) {
      setCount(0);
      return;
    }

    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(target * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, target, duration]);

  return count;
}

function StatCell({
  stat,
  active,
  className,
}: {
  stat: Stat;
  active: boolean;
  className: string;
}) {
  const count = useCountUp(stat.value, active);

  return (
    <div className={className}>
      <div className="font-mono text-xs uppercase text-geo-muted">{stat.label}</div>
      <div className="mt-1 font-display text-2xl font-bold text-geo-obsidian sm:text-3xl">
        {stat.prefix}
        {count}
        {stat.suffix}
      </div>
      <div className={`mt-0.5 font-mono text-[11px] font-semibold ${stat.accent}`}>
        {stat.sub}
      </div>
    </div>
  );
}

export default function StatsCounter() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  const nations = new Set(
    company.internationalProjects.map((p) => p.location),
  ).size;

  const stats: Stat[] = [
    {
      label: "Pedigree",
      value: 22,
      suffix: "+ Yrs",
      sub: `Est. ${company.established}`,
      accent: "text-geo-teal",
    },
    {
      label: "Footprint",
      value: nations,
      suffix: " Nations",
      sub: `${company.internationalProjects.length} Global Jobs`,
      accent: "text-geo-ochre",
    },
    {
      label: "Ores & Coal",
      value: company.minerals.length,
      suffix: "+",
      sub: "Commodities",
      accent: "text-geo-teal",
    },
    {
      label: "Governance",
      value: company.advisors.length,
      suffix: " RQPs &",
      sub: "Senior Advisors",
      accent: "text-geo-ochre",
    },
  ];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="mt-8 grid grid-cols-2 border border-geo-rule bg-white sm:grid-cols-4"
    >
      {stats.map((stat, i) => (
        <StatCell
          key={stat.label}
          stat={stat}
          active={active}
          className={[
            "p-4 sm:p-5",
            i < 3 ? "border-geo-rule sm:border-r" : "",
            i < 2 ? "border-b sm:border-b-0" : "",
            i === 2 ? "border-r border-geo-rule" : "",
          ].join(" ")}
        />
      ))}
    </div>
  );
}
