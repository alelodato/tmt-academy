import Link from "next/link";
import PageHero from "@/components/PageHero";
import Eyebrow from "@/components/Eyebrow";
import Button from "@/components/Button";
import Photo from "@/components/Photo";
import { ArrowRight } from "@/components/Icons";

export const metadata = {
  title: "TMT Academy",
  description:
    "TMT Academy è l’accademia di formazione dedicata allo sviluppo della mentalità tattica: un approccio nato nel mondo del combattimento e oggi applicabile a ogni ambito della sicurezza.",
  alternates: { canonical: "/tmt-academy" },
  openGraph: { title: "TMT Academy | Tactical Mindset Training Academy", url: "/tmt-academy" },
};

const percorsi = [
  { slug: "mindset", nome: "Mindset", testo: "lo sviluppo della mentalità tattica" },
  { slug: "firearms", nome: "Firearms", testo: "dal tiro tattico a quello difensivo" },
  { slug: "self-defence", nome: "Self Defence", testo: "difesa personale, gestione e contenimento" },
  {
    slug: "workout",
    nome: "Workout",
    testo: "Circuiti funzionali, CAGSM (Circuito Addestrativo Ginnico Sportivo Militare)",
  },
  { slug: "survival-prepping", nome: "Survival e Prepping", testo: "sopravvivenza e preparazione agli imprevisti" },
  { slug: "first-aid", nome: "First Aid", testo: "primo soccorso e medicina tattica" },
  {
    slug: "related-activities",
    nome: "Attività complementari",
    testo: "cinofilia K9, topografia, arrampicata e molto altro",
  },
];

export default function TmtAcademyPage() {
  return (
    <>
      <PageHero eyebrow="TMT ACADEMY" title="TMT ACADEMY">
        <p className="font-heading text-xl font-medium uppercase tracking-[0.15em] text-sage-light">
          <em className="not-italic">Tactical Mindset Training Academy</em>
        </p>
      </PageHero>

      <section className="bg-militare py-20 text-bone lg:py-28" aria-labelledby="intro-title">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
          <div data-rivela-gruppo="su" data-passo="150">
            <h2 id="intro-title" className="font-heading text-3xl font-bold uppercase leading-tight lg:text-5xl">
              Non basta saper fare. <span className="text-lichen">Bisogna saper pensare e decidere sotto pressione.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-bone/85">
              TMT Academy è l’accademia di formazione dedicata allo sviluppo della mentalità tattica: un approccio nato
              nel mondo del combattimento e oggi applicabile a ogni ambito della sicurezza. Alle competenze tecniche
              affianchiamo in ogni corso un lavoro specifico sull’atteggiamento mentale, per formare persone più
              consapevoli, lucide e pronte ad affrontare situazioni critiche.
            </p>
          </div>
          <div data-rivela="tendina-destra">
            <Photo
              src="/tmt-academy-tiro.jpg"
              alt="Istruttore in esercitazione di tiro con la pistola verso i bersagli in un poligono all'aperto"
              position="40% 50%"
              className="aspect-[4/3] w-full"
            />
          </div>
        </div>
      </section>

      <section className="bg-black py-20 lg:py-28" aria-labelledby="percorsi-title">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div data-rivela="su">
            <Eyebrow>SETTORI</Eyebrow>
            <h2 id="percorsi-title" className="mt-3 font-heading text-4xl font-bold uppercase leading-none lg:text-6xl">
              I nostri percorsi
            </h2>
          </div>
          <ul data-rivela-gruppo="su" data-passo="70" className="mt-10 grid gap-3 lg:grid-cols-2 lg:gap-4">
            {percorsi.map((p, i) => (
              <li key={p.slug}>
                <Link
                  href={`/settori#${p.slug}`}
                  className="cut-md group flex h-full items-start gap-4 bg-graphite p-5 transition-colors hover:bg-[#1b201e]"
                >
                  <span className="font-heading text-sm font-semibold tracking-[0.2em] text-lichen">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 text-lg leading-snug text-stone">
                    <strong className="font-heading text-xl font-bold uppercase tracking-[0.04em] text-bone">
                      {p.nome}
                    </strong>
                    : {p.testo}
                  </span>
                  <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-sage-light transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>

          <ul
            data-rivela-gruppo="tendina"
            data-passo="150"
            className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-[2fr_1fr_1fr] lg:gap-4"
            aria-label="Foto dalle attività"
          >
            <li className="col-span-2 lg:col-span-1">
              <Photo
                src="/tmt-academy-self-defence.jpg"
                alt="Addestramento con il bastone per operatori della Polizia di Stato guidato da un istruttore di TMT Academy"
                position="45% 45%"
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="aspect-[16/9] w-full lg:aspect-auto lg:h-full lg:min-h-80"
              />
            </li>
            <li>
              <Photo
                src="/tmt-academy-survival.jpg"
                alt="Istruttrice di survival che prepara un ramo lungo un sentiero tra i bambù"
                position="50% 40%"
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="aspect-[3/4] w-full lg:aspect-[3/5]"
              />
            </li>
            <li>
              <Photo
                src="/tmt-academy-arrampicata.jpg"
                alt="Operatore in mimetica che scende in corda doppia lungo una parete di roccia"
                position="50% 40%"
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="aspect-[3/4] w-full lg:aspect-[3/5]"
              />
            </li>
          </ul>
        </div>
      </section>

      <section className="bg-militare py-20 text-bone lg:py-28" aria-labelledby="campo-title">
        <div data-rivela-gruppo="su" className="mx-auto max-w-4xl px-4 lg:px-8">
          <Eyebrow>IL METODO</Eyebrow>
          <h2 id="campo-title" className="mt-3 font-heading text-4xl font-bold uppercase leading-none lg:text-6xl">
            Formazione sul campo
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-bone/85">
            Crediamo che la conoscenza nasca dall’esperienza. Per questo i nostri docenti sono tutti professionisti con
            esperienza operativa e comprovata competenza. Con loro si impara ciò che funziona davvero, non solo la
            teoria.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href="/contatti" variant="primary">
              PRENOTA IL TUO CORSO
            </Button>
            <Button href="/formazione" variant="sage">
              LA NOSTRA FORMAZIONE <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
