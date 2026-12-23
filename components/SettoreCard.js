import Link from "next/link";
import Photo from "./Photo";
import { ArrowRight } from "./Icons";

export default function SettoreCard({ settore }) {
  return (
    <Link
      href={`/settori#${settore.slug}`}
      className="group block"
      aria-label={`${settore.numero} ${settore.nome}: ${settore.sottotitolo}`}
    >
      <article className="cut-md flex items-center gap-4 bg-graphite p-3 pr-5 transition-colors group-hover:bg-[#1b201e] lg:gap-6">
        <Photo
          src={settore.immagine}
          alt=""
          position={settore.posizione}
          sizes="128px"
          zoom
          className="h-20 w-24 shrink-0 lg:h-24 lg:w-32"
        />
        <div className="min-w-0 flex-1">
          <p className="font-heading text-sm font-semibold tracking-[0.2em] text-lichen">{settore.numero}</p>
          <h3 className="font-heading text-xl font-bold uppercase leading-tight text-bone lg:text-2xl">
            {settore.nome}
          </h3>
          <p className="mt-1 text-sm text-stone">{settore.sottotitolo}</p>
        </div>
        <ArrowRight className="h-6 w-6 shrink-0 text-sage-light transition-transform group-hover:translate-x-1" />
      </article>
    </Link>
  );
}
