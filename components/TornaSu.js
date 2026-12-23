"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "./Icons";

// Pulsante fisso in basso a destra: compare dopo un po' di scorrimento e riporta a inizio pagina
export default function TornaSu() {
  const [visibile, setVisibile] = useState(false);

  useEffect(() => {
    function controlla() {
      setVisibile(window.scrollY > 600);
    }
    controlla();
    window.addEventListener("scroll", controlla, { passive: true });
    return () => window.removeEventListener("scroll", controlla);
  }, []);

  function torna() {
    const ridotto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: ridotto ? "auto" : "smooth" });
    // Il focus torna all'inizio, così chi usa la tastiera riparte dal menu
    document.body.setAttribute("tabindex", "-1");
    document.body.focus({ preventScroll: true });
    document.body.removeAttribute("tabindex");
  }

  return (
    <button
      type="button"
      onClick={torna}
      aria-label="Torna a inizio pagina"
      tabIndex={visibile ? 0 : -1}
      aria-hidden={!visibile}
      className={`cut-sm fixed bottom-4 right-4 z-30 flex h-12 w-12 items-center justify-center bg-sage text-bone shadow-lg transition-all duration-300 hover:bg-olive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lichen lg:bottom-8 lg:right-8 lg:h-14 lg:w-14 ${
        visibile ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <ArrowRight className="h-5 w-5 -rotate-90 lg:h-6 lg:w-6" />
    </button>
  );
}
