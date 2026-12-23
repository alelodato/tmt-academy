"use client";

import { useEffect } from "react";

// Animazioni all'ingresso nello schermo, per tutto il sito.
// - data-rivela="su | sinistra | destra | zoom | tendina | tendina-destra": l'elemento compare quando entra nello schermo.
// - data-rivela-gruppo="su" (o un'altra variante) su un elenco: i figli diretti compaiono uno dopo l'altro.
//   data-passo="60" cambia l'intervallo in millisecondi (predefinito 90).
// Gli stati iniziali e le transizioni sono in globals.css; con "riduci movimento" tutto è subito visibile.
export default function AnimazioniScroll() {
  useEffect(() => {
    const ridotto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const osservatore = new IntersectionObserver(
      (voci) => {
        // Gli elementi dello stesso gruppo che entrano insieme compaiono in sequenza
        const contatori = new Map();
        for (const voce of voci) {
          if (!voce.isIntersecting) continue;
          const el = voce.target;
          const passo = Number(el.dataset.passo);
          if (passo) {
            const n = contatori.get(el.parentElement) ?? 0;
            contatori.set(el.parentElement, n + 1);
            el.style.setProperty("--ritardo", `${Math.min(n, 10) * passo}ms`);
          }
          el.setAttribute("data-visibile", "");
          osservatore.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
    );

    function prepara(radice) {
      if (!radice.querySelectorAll) return;
      radice.querySelectorAll("[data-rivela-gruppo]").forEach((gruppo) => {
        for (const figlio of gruppo.children) {
          if (!figlio.hasAttribute("data-rivela")) figlio.setAttribute("data-rivela", gruppo.dataset.rivelaGruppo || "su");
          if (!figlio.dataset.passo) figlio.dataset.passo = gruppo.dataset.passo || "90";
        }
      });
      radice.querySelectorAll("[data-rivela]:not([data-visibile])").forEach((el) => {
        if (ridotto) el.setAttribute("data-visibile", "");
        else osservatore.observe(el);
      });
    }

    prepara(document);
    // Pagine aperte con la navigazione interna: prepara anche gli elementi aggiunti dopo
    const mutazioni = new MutationObserver((elenco) => {
      for (const m of elenco) {
        m.addedNodes.forEach((nodo) => {
          if (nodo.nodeType === 1) prepara(nodo.parentElement ?? nodo);
        });
      }
    });
    mutazioni.observe(document.body, { childList: true, subtree: true });

    return () => {
      osservatore.disconnect();
      mutazioni.disconnect();
    };
  }, []);

  return null;
}
