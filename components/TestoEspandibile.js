"use client";

import { useId, useState } from "react";
import { ChevronDown } from "./Icons";

// Su mobile il testo resta chiuso e si apre con "Leggi tutto"; da lg è sempre visibile.
export default function TestoEspandibile({ children, className = "" }) {
  const [aperto, setAperto] = useState(false);
  const id = useId();

  return (
    <div className={className}>
      <div
        id={id}
        className={`grid transition-[grid-template-rows] duration-500 ease-out lg:grid-rows-[1fr] ${
          aperto ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0 overflow-hidden">{children}</div>
      </div>
      <button
        type="button"
        aria-expanded={aperto}
        aria-controls={id}
        onClick={() => setAperto((a) => !a)}
        className={`cut-sm inline-flex items-center gap-3 bg-sage px-5 py-3 font-heading text-base font-semibold uppercase tracking-[0.12em] text-bone transition-colors hover:bg-[#5c6a61] lg:hidden ${
          aperto ? "mt-5" : ""
        }`}
      >
        {aperto ? "Chiudi" : "Leggi tutto"}
        <ChevronDown className={`h-5 w-5 transition-transform duration-300 ${aperto ? "rotate-180" : ""}`} />
      </button>
    </div>
  );
}
