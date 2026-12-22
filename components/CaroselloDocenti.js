"use client";

import { useRef } from "react";
import DocenteCard from "./DocenteCard";
import { ArrowRight } from "./Icons";

// Card della stessa misura della pagina Docenti: 2 per riga su mobile, 3 da sm, 4 da lg.
// Scorrimento manuale (swipe o frecce), una "pagina" di card alla volta.
const FRECCIA =
  "cut-sm flex h-11 w-11 items-center justify-center bg-graphite text-bone transition-colors hover:bg-sage";

export default function CaroselloDocenti({ docenti }) {
  const lista = useRef(null);

  function scorri(verso) {
    const el = lista.current;
    if (!el) return;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    el.scrollBy({ left: verso * el.clientWidth, behavior });
  }

  return (
    <>
      <ul
        ref={lista}
        className="no-scrollbar mt-10 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 lg:scroll-px-0 lg:gap-6 lg:px-0"
      >
        {docenti.map((d) => (
          <li
            key={d.slug}
            className="w-[calc((100%-0.75rem)/2)] shrink-0 snap-start sm:w-[calc((100%-1.5rem)/3)] lg:w-[calc((100%-4.5rem)/4)]"
          >
            <DocenteCard docente={d} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw" />
          </li>
        ))}
      </ul>
      <div className="mt-6 flex justify-end gap-2 px-4 lg:px-0">
        <button type="button" onClick={() => scorri(-1)} className={FRECCIA} aria-label="Docenti precedenti">
          <ArrowRight className="h-5 w-5 rotate-180" />
        </button>
        <button type="button" onClick={() => scorri(1)} className={FRECCIA} aria-label="Docenti successivi">
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </>
  );
}
