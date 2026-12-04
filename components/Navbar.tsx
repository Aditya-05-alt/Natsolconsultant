"use client";

import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowUpRightFromSquare,
  faBars,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import Logo from "@/components/Logo";
import { company } from "@/content/company";
import { navLinks } from "@/content/nav";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("top");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["top", ...navLinks.map((l) => l.id)];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: [0.1, 0.35, 0.6] },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
    setActiveId(id);
    history.replaceState(null, "", id === "top" ? "#" : `#${id}`);
  };

  return (
    <div className="fixed inset-x-0 top-0 z-50">
      <div className="border-b border-white/10 bg-geo-obsidian text-geo-stone">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-1.5 px-4 py-2 text-center text-[11px] font-mono tracking-wide sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="flex items-center gap-2 font-semibold text-sky-300">
            <span className="inline-block size-2 shrink-0 rounded-full bg-geo-ochre" />
            <span>
              EST. {company.established} • ISO 9001:2015 CERTIFIED • MSME GOVT.
              OF INDIA REGISTERED
            </span>
          </div>
          <div className="hidden text-slate-300 md:block">
            EMPANELLED: DMM GOVT. OF WEST BENGAL &amp; MINING &amp; GEOLOGY
            DEPT. GOVT. OF MEGHALAYA • QCI-NABET &amp; NABL
          </div>
        </div>
      </div>

      <header
        className={[
          "border-b border-geo-rule bg-geo-stone/95 backdrop-blur-md transition-shadow",
          scrolled ? "shadow-soft" : "",
        ].join(" ")}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-24 items-center justify-between gap-4 sm:h-28">
            <button
              type="button"
              onClick={() => scrollTo("top")}
              className="group flex items-center text-left"
              aria-label="Home"
            >
              <Logo
                variant="wide"
                priority
                className="h-16 w-[280px] transition-transform duration-200 group-hover:scale-[1.02] sm:h-20 sm:w-[360px] lg:h-[88px] lg:w-[420px]"
              />
            </button>

            <nav className="hidden items-center gap-6 text-xs font-mono font-semibold uppercase tracking-wider text-geo-muted xl:flex">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollTo(link.id)}
                  className={[
                    "py-2 transition-colors",
                    activeId === link.id ? "text-geo-teal" : "hover:text-geo-teal",
                  ].join(" ")}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => scrollTo("contact")}
                className="hidden items-center gap-2 bg-geo-ochre px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-all hover:bg-geo-ochre-hover sm:inline-flex"
              >
                <span>Consult Desk</span>
                <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="size-3.5" />
              </button>
              <button
                type="button"
                className="border border-geo-rule bg-white p-2.5 text-geo-obsidian hover:border-geo-teal xl:hidden"
                aria-expanded={menuOpen}
                aria-controls="nav-drawer"
                aria-label={menuOpen ? "Close navigation" : "Open navigation"}
                onClick={() => setMenuOpen((o) => !o)}
              >
                <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} className="size-5" />
              </button>
            </div>
          </div>
        </div>

        <div
          id="nav-drawer"
          className={menuOpen ? "block border-t border-geo-rule bg-white shadow-xl xl:hidden" : "hidden"}
        >
          <div className="space-y-1 px-4 py-4">
            {navLinks.map((link, i) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollTo(link.id)}
                className={[
                  "block w-full px-3 py-2.5 text-left font-mono text-xs font-semibold uppercase",
                  activeId === link.id
                    ? "bg-geo-stone text-geo-teal"
                    : "text-geo-obsidian hover:bg-geo-stone",
                ].join(" ")}
              >
                {String(i + 1).padStart(2, "0")} / {link.label}
              </button>
            ))}
          </div>
        </div>
      </header>
    </div>
  );
}
