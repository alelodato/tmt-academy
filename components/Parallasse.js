"use client";

import { useEffect, useRef } from "react";

// Riquadro con effetto parallasse: il contenuto (di solito un'immagine con fill) scorre
// un po' più lentamente della pagina. Con "riduci movimento" resta fermo.
export default function Parallasse({ children, intensita = 0.08, className = "" }) {
  const riquadro = useRef(null);
  const interno = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;

    function aggiorna() {
      frame = 0;
      const box = riquadro.current;
      const dentro = interno.current;
      if (!box || !dentro) return;
      const r = box.getBoundingClientRect();
      const altezza = window.innerHeight;
      if (r.bottom < 0 || r.top > altezza) return;
      const distanza = r.top + r.height / 2 - altezza / 2;
      dentro.style.transform = `translate3d(0, ${(-distanza * intensita).toFixed(1)}px, 0) scale(1.2)`;
    }

    function richiedi() {
      if (!frame) frame = requestAnimationFrame(aggiorna);
    }

    aggiorna();
    window.addEventListener("scroll", richiedi, { passive: true });
    window.addEventListener("resize", richiedi);
    return () => {
      window.removeEventListener("scroll", richiedi);
      window.removeEventListener("resize", richiedi);
      cancelAnimationFrame(frame);
    };
  }, [intensita]);

  return (
    <div ref={riquadro} className={`relative overflow-hidden ${className}`}>
      <div ref={interno} className="absolute inset-0 will-change-transform" style={{ transform: "scale(1.2)" }}>
        {children}
      </div>
    </div>
  );
}
