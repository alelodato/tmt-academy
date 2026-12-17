import Image from "next/image";
import { ArrowUpRight } from "./Icons";

// "Muro delle patch": ogni partner è una patch attaccata su un pannello in velcro.
// Con il mouse le patch sono "subdued" (monocromatiche, come le versioni a bassa visibilità
// delle patch militari) e tornano a colori al passaggio; su touch sono sempre a colori.

// Inclinazioni fisse in gradi: le patch sembrano applicate a mano
const INCLINAZIONI = [-2.2, 1.4, -0.8, 2, -1.6, 0.9, -2.6, 1.8, -1.1, 2.4, -0.6, 1.2, -1.9, 0.7, -2.3, 1.6, -1, 2.1, -1.4];

// Cucitura tratteggiata che segue gli angoli smussati della patch
function Cucitura() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <polygon
        points="6,13 13,6 94,6 94,87 87,94 6,94"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeDasharray="3 2.5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

// La freccia resta attaccata all'ultima parola anche quando il nome va a capo
function NomeConFreccia({ nome }) {
  const parole = nome.split(" ");
  const ultima = parole.pop();
  return (
    <>
      {parole.length > 0 && `${parole.join(" ")} `}
      <span className="whitespace-nowrap">
        {ultima}
        <ArrowUpRight className="ml-1 inline-block h-3 w-3 align-[-1px] text-lichen" />
      </span>
    </>
  );
}

function Patch({ p, inclinazione }) {
  const style = { "--tilt": `${inclinazione}deg` };
  const classi = "patch flex w-full flex-col";

  const contenuto = (
    <>
      <span className="patch-body block">
        <span className="cut-md relative block aspect-square bg-bone text-black/30">
          <Cucitura />
          <span className="absolute inset-[14%]">
            <Image
              src={p.logo}
              alt={p.href ? "" : `Logo ${p.nomeCompleto}`}
              fill
              sizes="(min-width: 1024px) 104px, (min-width: 640px) 13vw, 20vw"
              className="patch-logo object-contain"
            />
          </span>
        </span>
      </span>
      {/* Name tape, come il nastro col nome sulle uniformi: flex-1 la allinea alle altre della riga */}
      <span className="mt-3 flex flex-1 items-center justify-center bg-olive px-1.5 py-1.5 text-center font-heading text-[10px] font-semibold uppercase leading-tight tracking-[0.1em] text-bone sm:text-[11px]">
        <span>{p.href ? <NomeConFreccia nome={p.nome} /> : p.nome}</span>
      </span>
    </>
  );

  if (!p.href) {
    return (
      <div className={classi} style={style}>
        {contenuto}
      </div>
    );
  }

  return (
    <a
      href={p.href}
      target="_blank"
      rel="noopener noreferrer"
      className={classi}
      style={style}
      aria-label={`${p.nomeCompleto}, ${p.tipo} (si apre in una nuova scheda)`}
    >
      {contenuto}
    </a>
  );
}

export default function PatchWall({ partner }) {
  return (
    <div className="velcro cut-lg px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
      {/* Larghezze: 3 per riga su mobile, 4 da sm, 5 da md, 7 da lg; l'ultima riga resta centrata */}
      <ul className="flex flex-wrap justify-center gap-x-4 gap-y-8 sm:gap-x-6 lg:gap-x-7 lg:gap-y-10">
        {partner.map((p, i) => (
          <li
            key={p.slug}
            className="flex w-[calc((100%_-_2rem)/3_-_1px)] sm:w-[calc((100%_-_4.5rem)/4_-_1px)] md:w-[calc((100%_-_6rem)/5_-_1px)] lg:w-[calc((100%_-_10.5rem)/7_-_1px)]"
          >
            <Patch p={p} inclinazione={INCLINAZIONI[i % INCLINAZIONI.length]} />
          </li>
        ))}
      </ul>
    </div>
  );
}
