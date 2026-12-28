"use client";

import { useEffect, useRef } from "react";

// Riquadro con effetto parallasse: il contenuto (di solito un'immagine con fill) scorre
// un po' più lentamente della pagina, restando centrato quando il riquadro è a metà schermo.
// Il contenuto è ingrandito del 20%: lo spostamento massimo (intensita × altezza) resta
// sotto il 10% di margine, così i bordi della foto non si vedono mai.
// Con "riduci movimento" resta fermo.

// Un solo ascoltatore di scorrimento per tutte le foto della pagina
const riquadri = new Set();
let frame = 0;

function aggiornaTutti() {
  frame = 0;
  const altezza = window.innerHeight;
  for (const { box, dentro, intensita } of riquadri) {
    const r = box.getBoundingClientRect();
    if (r.bottom < 0 || r.top > altezza || r.height === 0) continue;
    // -1 quando il riquadro entra dal basso, 0 a metà schermo, 1 quando esce in alto
    const avanzamento = (altezza / 2 - (r.top + r.height / 2)) / ((altezza + r.height) / 2);
    const spostamento = Math.max(-1, Math.min(1, avanzamento)) * r.height * intensita;
    dentro.style.transform = `translate3d(0, ${spostamento.toFixed(1)}px, 0) scale(1.2)`;
  }
}

function richiedi() {
  if (!frame) frame = requestAnimationFrame(aggiornaTutti);
}

export default function Parallasse({ children, intensita = 0.09, className = "" }) {
  const riquadro = useRef(null);
  const interno = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const voce = { box: riquadro.current, dentro: interno.current, intensita };
    if (riquadri.size === 0) {
      window.addEventListener("scroll", richiedi, { passive: true });
      window.addEventListener("resize", richiedi);
    }
    riquadri.add(voce);
    richiedi();
    return () => {
      riquadri.delete(voce);
      if (riquadri.size === 0) {
        window.removeEventListener("scroll", richiedi);
        window.removeEventListener("resize", richiedi);
        cancelAnimationFrame(frame);
        frame = 0;
      }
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
