"use client";

import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUp } from "@fortawesome/free-solid-svg-icons";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => {
        document
          .getElementById("top")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", "#");
      }}
      className={[
        "fixed right-4 bottom-4 z-50 flex size-11 items-center justify-center rounded-full border-2 border-geo-teal bg-transparent text-geo-teal backdrop-blur-sm transition-all duration-300 hover:bg-geo-teal/10 hover:text-geo-teal-dark sm:right-6 sm:bottom-6 sm:size-12",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0",
      ].join(" ")}
    >
      <FontAwesomeIcon icon={faArrowUp} className="size-4" />
    </button>
  );
}
