import Image from "next/image";
import { ArrowUpRight } from "./Icons";

// Griglia dei partner ("schieramento"): targhette chiare identiche e allineate sullo sfondo grigio militare.
// Al passaggio del mouse (o con il focus) quattro angoli da mirino si stringono sul partner.

// Colonne per breakpoint: devono corrispondere alle classi grid-cols della lista qui sotto
const COLONNE = [
  { colonne: 3, visibile: "block", nascosta: "hidden" },
  { colonne: 4, visibile: "sm:block", nascosta: "sm:hidden" },
  { colonne: 5, visibile: "md:block", nascosta: "md:hidden" },
  { colonne: 7, visibile: "lg:block", nascosta: "lg:hidden" },
];

// Celle vuote che chiudono l'ultima riga, con le classi per mostrarle solo dove servono
function celleVuote(totale) {
  const mancanti = COLONNE.map(({ colonne }) => (colonne - (totale % colonne)) % colonne);
  const quante = Math.max(...mancanti);
  return Array.from({ length: quante }, (_, i) =>
    COLONNE.map((c, j) => (i < mancanti[j] ? c.visibile : c.nascosta)).join(" ")
  );
}

// Su mobile margini ridotti e logo più grande, così la targhetta non sovrasta il logo
const CELLA = "relative flex h-full flex-col items-center px-1.5 pb-2 pt-3 sm:px-3 sm:pb-3 sm:pt-6";

// La freccia resta attaccata all'ultima parola anche quando il nome va a capo
function NomeConFreccia({ nome }) {
  const parole = nome.split(" ");
  const ultima = parole.pop();
  return (
    <>
      {parole.length > 0 && `${parole.join(" ")} `}
      <span className="whitespace-nowrap">
        {ultima}
        <ArrowUpRight className="ml-1 inline-block h-3 w-3 align-[-1px] text-sage" />
      </span>
    </>
  );
}

function Contenuto({ p }) {
  // Il riquadro esterno ha sempre la stessa misura (nomi allineati); scala ridimensiona solo il logo
  const margine = `${((1 - (p.scala ?? 1)) / 2) * 100}%`;
  return (
    <>
      <span aria-hidden="true" className="mirino pointer-events-none absolute inset-2 text-olive" />
      <span className="relative block aspect-square w-[82%] sm:w-[64%]">
        <span className="absolute" style={{ inset: margine }}>
          <Image
            src={p.logo}
            alt={p.href ? "" : `Logo ${p.nomeCompleto}`}
            fill
            sizes="(min-width: 1024px) 120px, (min-width: 768px) 14vw, (min-width: 640px) 17vw, 28vw"
            className="partner-logo object-contain"
          />
        </span>
      </span>
      <span className="mt-1.5 block min-h-[2.6em] text-center sm:mt-3 font-heading text-[10px] font-semibold uppercase leading-[1.3] tracking-[0.12em] text-black sm:text-[11px] lg:text-xs">
        {p.href ? <NomeConFreccia nome={p.nome} /> : p.nome}
      </span>
    </>
  );
}

export default function PartnerGrid({ partner }) {
  return (
    <ul data-rivela-gruppo="zoom" data-passo="35" className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 lg:gap-3">
      {partner.map((p) => (
        <li key={p.slug} className="cut-sm">
          {p.href ? (
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${p.nomeCompleto}, ${p.tipo} (si apre in una nuova scheda)`}
              className={`partner-cella ${CELLA}`}
            >
              <Contenuto p={p} />
            </a>
          ) : (
            <div className={`partner-cella ${CELLA}`}>
              <Contenuto p={p} />
            </div>
          )}
        </li>
      ))}
      {celleVuote(partner.length).map((visibilita, i) => (
        <li key={`vuota-${i}`} aria-hidden="true" className={`tratteggio cut-sm border border-bone/15 ${visibilita}`} />
      ))}
    </ul>
  );
}
