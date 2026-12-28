import Image from "next/image";
import Button from "./Button";
import Eyebrow from "./Eyebrow";
import { Mail } from "./Icons";
import { libri } from "@/lib/libri";
import { contatti } from "@/lib/contatti";

// Libri della collana TMT Academy (home e fondo della pagina Formazione).
// cardClassName: sfondo delle card, da scegliere in base allo sfondo della sezione.
export default function LibriCollana({ className = "", cardClassName = "bg-black/80", titoloId }) {
  return (
    <div data-rivela="su" className={className}>
      <Eyebrow>COLLANA TMT ACADEMY</Eyebrow>
      <h2 id={titoloId} className="mt-3 font-heading text-3xl font-bold uppercase leading-none lg:text-5xl">
        Acquista i libri della collana TMT Academy!
      </h2>
      <ul data-rivela-gruppo="su" data-passo="150" className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-8">
        {libri.map((libro) => (
          <li
            key={libro.slug}
            className={`cut-lg flex flex-col gap-5 p-5 text-bone sm:flex-row lg:gap-7 lg:p-7 ${cardClassName}`}
          >
            <div className="relative aspect-[900/1277] w-40 shrink-0 self-start shadow-lg sm:w-36 lg:w-44">
              <Image
                src={libro.copertina}
                alt={libro.alt}
                fill
                sizes="(min-width: 1024px) 176px, 144px"
                className="object-cover"
              />
            </div>
            <div className="flex min-w-0 flex-col">
              <p className="font-heading text-sm font-semibold uppercase tracking-[0.2em] text-lichen">
                {libro.autore}
              </p>
              <h3 className="mt-1 font-heading text-xl font-bold uppercase leading-tight lg:text-2xl">
                {libro.titolo}
              </h3>
              <p className="mt-2 font-medium text-bone/85">{libro.sottotitolo}</p>
              <p className="mt-2 text-sm text-stone">{libro.note}</p>
              <div className="mt-auto pt-5">
                <Button
                  href={`mailto:${contatti.email}?subject=${encodeURIComponent(`Richiesta libro: ${libro.titolo}`)}`}
                  variant="sage"
                  className="px-4 text-sm lg:px-6"
                >
                  <Mail className="h-4 w-4" /> RICHIEDILO VIA EMAIL
                </Button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
