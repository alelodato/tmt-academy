import PageHero from "@/components/PageHero";
import Button from "@/components/Button";
import Eyebrow from "@/components/Eyebrow";
import { Chat } from "@/components/Icons";
import Photo from "@/components/Photo";
import { contatti } from "@/lib/contatti";

export const metadata = {
  title: "La formazione",
  description:
    "Perché la formazione fa la differenza: il metodo di TMT Academy mette al centro la mentalità tattica e la integra con le competenze tecniche di ogni disciplina.",
  alternates: { canonical: "/formazione" },
  openGraph: { title: "La formazione | TMT Academy", url: "/formazione" },
};

// Testi da docs/FORMAZIONE.docx, riportati parola per parola.
const blocchi = [
  {
    titolo: "Perché la formazione fa la differenza",
    foto: { src: "/formazione-differenza.jpg", alt: "Esercitazione in acqua: squadra con giubbotti di salvataggio che traina un carico di zaini", posizione: "50% 45%" },
    testo: (
      <p>
        In un contesto operativo la tecnica da sola non basta. Quando la situazione si fa critica, a decidere l’esito
        non è solo ciò che si sa fare, ma la capacità di restare lucidi, valutare in fretta e agire con metodo. Per
        questo la formazione tattica non può limitarsi a trasmettere nozioni: deve costruire reazioni, abitudini e un
        modo di ragionare che resistano allo stress.
      </p>
    ),
  },
  {
    titolo: "Il ruolo di TMT Academy",
    foto: { src: "/formazione-ruolo.jpg", alt: "Docente di TMT Academy durante una conferenza, accanto alle slide proiettate", posizione: "30% 40%" },
    testo: (
      <p>
        TMT Academy nasce per rispondere a questa esigenza. Il nostro approccio mette al centro la mentalità tattica e
        la integra con le competenze tecniche specifiche di ogni disciplina, perché le une senza l’altra restano
        incomplete. Chi si forma con noi non impara solo una procedura, ma comprende il perché delle scelte e sa
        adattarle a contesti diversi.
      </p>
    ),
  },
  {
    titolo: "Un metodo costruito sull’esperienza",
    foto: { src: "/formazione-metodo.jpg", alt: "Istruttore di TMT Academy che corregge una tecnica di difesa durante un corso per agenti di polizia", posizione: "45% 40%" },
    testo: (
      <p>
        I nostri percorsi sono progettati da professionisti che conoscono il lavoro sul campo e portano in aula e in
        addestramento situazioni, errori e soluzioni reali. L’addestramento è pratico, progressivo e orientato a ciò
        che serve davvero, con un’attenzione costante alla sicurezza e alla responsabilità.
      </p>
    ),
  },
  {
    titolo: "Un valore per tutto il settore",
    foto: { src: "/formazione-valore.jpg", alt: "Tiratrice con occhiali e cuffie protettive che mira con un fucile di precisione appoggiato su bipiede", posizione: "55% 45%" },
    testo: (
      <p>
        Una formazione seria alza il livello di chi opera e di chi si prepara a farlo. Per questo crediamo che realtà
        come TMT Academy abbiano un ruolo importante: diffondere una cultura della sicurezza basata su competenza,
        consapevolezza e preparazione, a vantaggio dei singoli professionisti e dell’intero ambito in cui operano.
      </p>
    ),
  },
  {
    titolo: "A chi ci rivolgiamo",
    testo: (
      <p>
        I nostri corsi sono pensati per chi lavora nella sicurezza, per chi vuole intraprendere questo percorso e per
        chi desidera acquisire una preparazione più solida e consapevole. Qualunque sia il punto di partenza,
        l’obiettivo è lo stesso:{" "}
        <strong className="font-semibold text-bone">
          formare persone capaci di pensare, decidere e agire con lucidità quando conta.
        </strong>
      </p>
    ),
  },
];

export default function FormazionePage() {
  return (
    <>
      <PageHero eyebrow="FORMAZIONE" title="La formazione" />

      {blocchi.map((b, i) => (
        <section
          key={b.titolo}
          aria-labelledby={`blocco-${i + 1}`}
          className={`py-16 lg:py-24 ${i % 2 === 0 ? "bg-graphite" : "bg-black"}`}
        >
          <div className="mx-auto grid max-w-7xl gap-6 px-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:px-8">
            <div>
              <p className="font-heading text-5xl font-bold leading-none text-lichen lg:text-7xl">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h2
                id={`blocco-${i + 1}`}
                className="mt-3 font-heading text-3xl font-bold uppercase leading-none text-bone lg:text-5xl"
              >
                {b.titolo}
              </h2>
              {b.foto && (
                <Photo
                  src={b.foto.src}
                  alt={b.foto.alt}
                  position={b.foto.posizione}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="mt-8 aspect-[4/3] w-full"
                />
              )}
            </div>
            <div className="border-l-4 border-sage pl-6 text-lg leading-relaxed text-stone lg:pt-4 lg:text-xl">
              {b.testo}
            </div>
          </div>
        </section>
      ))}

      <section aria-labelledby="cta-title" className="bg-bone py-20 text-center text-black lg:py-28">
        <div className="mx-auto max-w-3xl px-4">
          <Eyebrow light className="justify-center">
            CONTATTI
          </Eyebrow>
          <h2 id="cta-title" className="mt-3 font-heading text-4xl font-bold uppercase leading-none lg:text-6xl">
            Entra in contatto
            <span className="block text-olive">con l'accademia</span>
          </h2>
          <p className="mt-5 text-lg text-[#2a2d2c]">Per informazioni su corsi, iscrizioni e collaborazioni</p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/contatti" variant="primary">
              PRENOTA IL TUO CORSO
            </Button>
            <Button href={contatti.whatsapp} variant="dark" external>
              <Chat className="h-4 w-4" /> SCRIVICI SU WHATSAPP
              <span className="sr-only">(si apre in una nuova scheda)</span>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
