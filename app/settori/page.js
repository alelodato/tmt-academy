import PageHero from "@/components/PageHero";
import Button from "@/components/Button";
import Photo from "@/components/Photo";
import { ArrowRight } from "@/components/Icons";
import { settori } from "@/lib/settori";
import { contenuti } from "./contenuti";

export const metadata = {
  title: "Settori",
  description:
    "I settori formativi di TMT Academy: Mindset, Firearms, Self Defence, Workout, Survival & Prepping, First Aid e Related Activities.",
  alternates: { canonical: "/settori" },
  openGraph: { title: "Settori | TMT Academy", url: "/settori" },
};

export default function SettoriPage() {
  return (
    <>
      <PageHero eyebrow="SETTORI" title="I nostri" highlight="percorsi">
        <p>
          Mindset, Firearms, Self Defence, Workout, Survival & Prepping, First Aid e Related Activities.
        </p>
      </PageHero>

      {/* Sotto-menu: scorrevole su mobile, sticky da lg: */}
      <nav
        aria-label="Settori"
        className="z-30 border-y border-black bg-graphite lg:sticky lg:top-[84px]"
      >
        <ul className="no-scrollbar mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 py-2 lg:px-8">
          {settori.map((s) => (
            <li key={s.slug} className="shrink-0">
              <a
                href={`#${s.slug}`}
                className="flex items-baseline gap-2 px-3 py-2.5 font-heading text-sm font-semibold uppercase tracking-[0.12em] text-bone transition-colors hover:text-sage-light"
              >
                <span className="text-lichen">{s.numero}</span>
                {s.nome}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {settori.map((s, i) => (
        <section
          key={s.slug}
          id={s.slug}
          aria-labelledby={`${s.slug}-title`}
          className={`py-16 lg:scroll-mt-36 lg:py-24 ${i % 2 === 0 ? "bg-black" : "bg-graphite"}`}
        >
          <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:px-8">
            <div>
              <div className="lg:sticky lg:top-40">
                <p className="font-heading text-6xl font-bold leading-none text-lichen lg:text-8xl">{s.numero}</p>
                <h2
                  id={`${s.slug}-title`}
                  className="mt-3 font-heading text-4xl font-bold uppercase leading-none text-bone lg:text-5xl"
                >
                  {s.nome}
                </h2>
                <p className="mt-3 font-heading text-lg font-medium uppercase tracking-[0.08em] text-sage-light">
                  {s.sottotitolo}
                </p>
                <Photo
                  src={s.immagine}
                  alt={s.alt}
                  position={s.posizione}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="mt-8 aspect-[4/3] w-full"
                />
              </div>
            </div>
            <div>
              <div className="space-y-5 text-lg leading-relaxed text-stone">{contenuti[s.slug]}</div>
              <Button href={`/contatti?settore=${s.slug}`} variant="sage" className="mt-10">
                RICHIEDI INFORMAZIONI <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
