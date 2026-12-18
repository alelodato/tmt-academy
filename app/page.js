import Link from "next/link";
import Button from "@/components/Button";
import Eyebrow from "@/components/Eyebrow";
import SectionHeading, { TextLink } from "@/components/SectionHeading";
import SettoreCard from "@/components/SettoreCard";
import DocenteCard from "@/components/DocenteCard";
import Photo from "@/components/Photo";
import PartnerGrid from "@/components/PartnerGrid";
import BannerSocial from "@/components/BannerSocial";
import { SocialIcon, SocialLink } from "@/components/Social";
import Image from "next/image";
import { ArrowRight, Compass, Layers, Mail, MapPin, Phone, Shield, Target, Chat } from "@/components/Icons";
import { settori } from "@/lib/settori";
import { libri } from "@/lib/libri";
import { partner } from "@/lib/partner";
import { contatti, federazione, social } from "@/lib/contatti";

export const metadata = {
  title: { absolute: "TMT Academy · Tactical Mindset Training Academy | Viterbo" },
  description:
    "Formazione Professionale nell'ambito della sicurezza con esperti del settore. Mindset, Firearms, Self Defence, Workout, Survival & Prepping, First Aid e attività complementari a Viterbo.",
  alternates: { canonical: "/" },
};

const destinatari = [
  { icon: Shield, testo: "A chi lavora nella sicurezza" },
  { icon: Compass, testo: "A chi vuole intraprendere questo percorso" },
  { icon: Target, testo: "A chi desidera una preparazione più solida e consapevole" },
];

const metodo = [
  { titolo: "PRATICO", testo: "Addestramento orientato a ciò che serve davvero", icon: Target },
  { titolo: "PROGRESSIVO", testo: "Percorsi su più livelli di preparazione", icon: Layers },
  { titolo: "SICURO", testo: "Attenzione costante a sicurezza e responsabilità", icon: Shield },
];

const docenti = Array.from({ length: 6 }, (_, i) => ({ id: i }));

function CornerL({ className }) {
  return <span aria-hidden="true" className={`pointer-events-none absolute h-10 w-10 border-lichen lg:h-16 lg:w-16 ${className}`} />;
}

export default function Home() {
  return (
    <>
      {/* 1. HERO */}
      <section
        aria-labelledby="hero-title"
        className="relative flex min-h-[calc(100svh-84px)] flex-col justify-center overflow-hidden bg-black"
      >
        <Image
          src="/hero.jpg"
          alt="Istruttore di TMT Academy durante un addestramento con il bastone davanti a un reparto di operatori in uniforme"
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "60% 50%" }}
        />
        <div aria-hidden="true" className="absolute inset-0 bg-black/60" />
        <CornerL className="left-4 top-4 border-l-2 border-t-2 lg:left-8 lg:top-8" />
        <CornerL className="right-4 top-4 border-r-2 border-t-2 lg:right-8 lg:top-8" />
        <CornerL className="bottom-4 left-4 border-b-2 border-l-2 lg:bottom-8 lg:left-8" />
        <CornerL className="bottom-4 right-4 border-b-2 border-r-2 lg:bottom-8 lg:right-8" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-20 lg:px-16">
          <p className="cut-sm inline-block bg-sage px-4 py-1.5 font-heading text-sm font-bold uppercase tracking-[0.25em] text-bone">
            TMT ACADEMY
          </p>
          <h1
            id="hero-title"
            className="mt-6 max-w-4xl font-heading text-4xl font-bold uppercase leading-[0.95] text-bone sm:text-5xl lg:text-7xl"
          >
            Formazione Professionale nell'ambito della sicurezza{" "}
            <span className="text-lichen">con esperti del settore</span>
          </h1>
          <p className="mt-6 font-heading text-xl font-semibold uppercase tracking-[0.2em] text-lichen lg:text-2xl">
            Your training is our mission
          </p>
          <p className="mt-2 font-heading text-base font-light uppercase tracking-[0.15em] text-stone lg:text-lg">
            Tactical Mindset Training Academy
          </p>
          <Button href="/contatti" variant="primary" className="mt-10">
            PRENOTA IL TUO CORSO
          </Button>
        </div>

        {/* Banner con email, telefono e social: sotto il pulsante su mobile, in basso a destra da lg */}
        <BannerSocial className="relative mx-6 -mt-8 mb-16 sm:self-start lg:absolute lg:bottom-16 lg:right-16 lg:m-0" />
      </section>

      {/* 2. ESPLORA I SETTORI */}
      <section aria-labelledby="esplora-title" className="bg-graphite py-8">
        <div className="mx-auto max-w-7xl lg:px-8">
          <h2
            id="esplora-title"
            className="flex items-center gap-2 px-4 font-heading text-base font-semibold uppercase tracking-[0.25em] text-sage-light lg:px-0"
          >
            ESPLORA I SETTORI <ArrowRight className="h-4 w-4" />
          </h2>
          <ul className="no-scrollbar mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 lg:px-0">
            {settori.map((s) => (
              <li key={s.slug} className="snap-start">
                <Link
                  href={`/settori#${s.slug}`}
                  className="cut-sm flex h-full w-44 flex-col justify-between gap-6 border-l-4 border-sage bg-black p-4 transition-colors hover:bg-olive lg:w-48"
                >
                  <span className="font-heading text-sm font-semibold tracking-[0.2em] text-lichen">{s.numero}</span>
                  <span className="font-heading text-lg font-bold uppercase leading-tight text-bone">{s.nome}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. CHI SIAMO */}
      <section aria-labelledby="chi-siamo-title" className="bg-bone py-20 text-black lg:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <Photo
              src="/home-chi-siamo.jpg"
              alt="Lezione sul combat mindset in aula: il docente illustra le slide a una platea di operatori in uniforme"
              position="60% 40%"
              className="aspect-[4/3] w-full"
            />
            <div>
              <Eyebrow light>CHI SIAMO</Eyebrow>
              <h2
                id="chi-siamo-title"
                className="mt-3 font-heading text-4xl font-bold uppercase leading-none lg:text-6xl"
              >
                TMT Academy
                <span className="block text-olive">Tactical Mindset Training</span>
              </h2>
              <p className="mt-6 text-lg font-semibold">
                Non basta saper fare. Bisogna saper pensare e decidere sotto pressione.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-[#2a2d2c]">
                TMT Academy è l’accademia di formazione dedicata allo sviluppo della mentalità tattica: un approccio
                nato nel mondo del combattimento e oggi applicabile a ogni ambito della sicurezza. Alle competenze
                tecniche affianchiamo in ogni corso un lavoro specifico sull’atteggiamento mentale, per formare persone
                più consapevoli, lucide e pronte ad affrontare situazioni critiche.
              </p>
              <TextLink href="/tmt-academy" light className="mt-8">
                SCOPRI L'ACCADEMIA
              </TextLink>
            </div>
          </div>

          <div className="cut-lg mt-14 bg-black p-8 text-bone lg:mt-20 lg:p-12">
            <h3 className="font-heading text-2xl font-bold uppercase tracking-[0.05em] text-sage-light lg:text-3xl">
              A chi ci rivolgiamo
            </h3>
            <ul className="mt-8 grid gap-6 lg:grid-cols-3">
              {destinatari.map(({ icon: Icon, testo }) => (
                <li key={testo} className="flex items-start gap-4">
                  <span className="cut-sm flex h-12 w-12 shrink-0 items-center justify-center bg-sage text-bone">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="pt-2.5 text-lg leading-snug">{testo}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. SETTORI */}
      <section aria-labelledby="settori-title" className="bg-black py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <SectionHeading
            eyebrow="SETTORI"
            id="settori-title" title="I nostri percorsi"
            link={{ href: "/settori", label: "TUTTI" }}
          />
          <ul className="mt-10 grid gap-3 lg:grid-cols-2 lg:gap-4">
            {settori.map((s) => (
              <li key={s.slug}>
                <SettoreCard settore={s} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. IL METODO */}
      <section aria-labelledby="metodo-title" className="bg-bone py-20 text-black lg:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
            <SectionHeading eyebrow="IL METODO" id="metodo-title" title="Formazione sul campo" light />
            <p className="text-lg leading-relaxed text-[#2a2d2c] lg:pt-10">
              Crediamo che la conoscenza nasca dall’esperienza. Per questo i nostri docenti sono tutti professionisti con
              esperienza operativa e comprovata competenza. Con loro si impara ciò che funziona davvero, non solo la
              teoria.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4">
            <Photo
              src="/home-metodo-tiro.jpg"
              alt="Corsista in assetto tattico durante un'esercitazione di tiro con carabina"
              position="50% 30%"
              sizes="(min-width: 1024px) 40vw, 50vw"
              className="aspect-[4/5] w-full lg:aspect-[4/3]"
            />
            <Photo
              src="/home-metodo-workout.jpg"
              alt="Allenamento funzionale con kettlebell in palestra"
              position="50% 35%"
              sizes="(min-width: 1024px) 40vw, 50vw"
              className="aspect-[4/5] w-full lg:aspect-[4/3]"
            />
          </div>
          <ul className="mt-4 grid gap-4 lg:grid-cols-3">
            {metodo.map(({ titolo, testo, icon: Icon }) => (
              <li key={titolo} className="cut-md bg-black p-8 text-bone">
                <Icon className="h-8 w-8 text-sage-light" />
                <h3 className="mt-6 font-heading text-2xl font-bold uppercase tracking-[0.1em] text-sage-light">
                  {titolo}
                </h3>
                <p className="mt-2 text-stone">{testo}</p>
              </li>
            ))}
          </ul>
          <TextLink href="/formazione" light className="mt-10">
            LA NOSTRA FORMAZIONE
          </TextLink>
        </div>
      </section>

      {/* 6. DOCENTI */}
      <section aria-labelledby="docenti-title" className="bg-black py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <SectionHeading
            eyebrow="DOCENTI"
            id="docenti-title" title="I nostri docenti"
            link={{ href: "/docenti", label: "TUTTI" }}
          />
        </div>
        <div className="mx-auto max-w-7xl lg:px-8">
          <ul className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 lg:px-0">
            {docenti.map((d) => (
              <li key={d.id} className="w-64 shrink-0 snap-start lg:w-72">
                <DocenteCard />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. PARTNER */}
      <section aria-labelledby="partner-title" className="bg-bone py-20 text-black lg:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <SectionHeading eyebrow="PARTNER" id="partner-title" title="I nostri partner" light />
          <div className="mt-10 lg:mt-14">
            <PartnerGrid partner={partner} />
          </div>

          {/* 8. FEDERAZIONE */}
          <div className="cut-lg mt-16 grid gap-8 bg-olive p-8 text-bone lg:mt-24 lg:grid-cols-[1fr_auto] lg:items-center lg:p-14">
            <div>
              <p className="font-heading text-sm font-semibold uppercase tracking-[0.25em] text-lichen">
                TMT ACADEMY PROPONE
              </p>
              <h2 className="mt-3 font-heading text-3xl font-bold uppercase leading-none lg:text-5xl">
                Federazione Italiana Tacticon
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed">
                Tra le attività proposte da TMT Academy c'è anche la Federazione Italiana Tacticon: scopri le gare e le
                iniziative della federazione.
              </p>
              <Button href={federazione.href} variant="light" external className="mt-8">
                SCOPRI LA FEDERAZIONE <ArrowRight className="h-4 w-4" />
                <span className="sr-only">(si apre in una nuova scheda)</span>
              </Button>
            </div>
            <a
              href={federazione.href}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-32 shrink-0 transition-transform hover:-translate-y-1 lg:w-44"
            >
              <Image
                src="/partner-fitc.png"
                alt="Logo FITC, Federazione Italiana Tacticon: vai al sito della federazione (si apre in una nuova scheda)"
                width={367}
                height={472}
                sizes="(min-width: 1024px) 176px, 128px"
                className="h-auto w-full drop-shadow-xl"
              />
            </a>
          </div>

          {/* 9. LIBRI */}
          <div className="mt-16 lg:mt-24">
            <Eyebrow light>COLLANA TMT ACADEMY</Eyebrow>
            <h2 className="mt-3 font-heading text-3xl font-bold uppercase leading-none lg:text-5xl">
              Acquista i libri della collana TMT Academy!
            </h2>
            <ul className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-8">
              {libri.map((libro) => (
                <li key={libro.slug} className="cut-lg flex flex-col gap-5 bg-[#e4e3dc] p-5 sm:flex-row lg:gap-7 lg:p-7">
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
                    <p className="font-heading text-sm font-semibold uppercase tracking-[0.2em] text-olive">
                      {libro.autore}
                    </p>
                    <h3 className="mt-1 font-heading text-xl font-bold uppercase leading-tight lg:text-2xl">
                      {libro.titolo}
                    </h3>
                    <p className="mt-2 font-medium text-[#2a2d2c]">{libro.sottotitolo}</p>
                    <p className="mt-2 text-sm text-[#4a4d4c]">{libro.note}</p>
                    <div className="mt-auto pt-5">
                      <Button
                        href={`mailto:${contatti.email}?subject=${encodeURIComponent(`Richiesta libro: ${libro.titolo}`)}`}
                        variant="dark"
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
        </div>
      </section>

      {/* 10. CONTATTI */}
      <section aria-labelledby="contatti-title" className="bg-black py-20 text-center lg:py-28">
        <div className="mx-auto max-w-4xl px-4 lg:px-8">
          <Eyebrow className="justify-center">CONTATTI</Eyebrow>
          <h2 id="contatti-title" className="mt-3 font-heading text-4xl font-bold uppercase leading-none lg:text-6xl">
            Entra in contatto
            <span className="block text-sage-light">con l'accademia</span>
          </h2>
          <p className="mt-5 text-lg text-stone">Per informazioni su corsi, iscrizioni e collaborazioni</p>

          <a
            href={`mailto:${contatti.email}`}
            className="mt-10 inline-block break-all font-heading text-3xl font-bold tracking-[0.04em] text-bone hover:text-sage-light sm:text-4xl lg:text-5xl"
          >
            {contatti.email}
          </a>
          <div className="mt-6 flex flex-col items-center gap-3 text-stone lg:flex-row lg:justify-center lg:gap-8">
            <a href={contatti.telefonoHref} className="inline-flex items-center gap-2 hover:text-bone">
              <Phone className="h-5 w-5 text-sage-light" /> {contatti.telefono}
            </a>
            <a
              href={contatti.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-bone"
            >
              <MapPin className="h-5 w-5 shrink-0 text-sage-light" /> Sede legale: {contatti.indirizzoCompleto}
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap justify-center gap-2" aria-label="Social">
            {social.map((s) => (
              <li key={s.nome}>
                <SocialLink
                  s={s}
                  className="cut-sm flex items-center gap-2 bg-graphite px-4 py-2 font-heading text-sm font-semibold uppercase tracking-[0.12em] text-sage-light hover:bg-sage hover:text-bone"
                >
                  <SocialIcon nome={s.nome} className="h-4 w-4" />
                  {s.nome}
                </SocialLink>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/contatti" variant="primary">
              PRENOTA IL TUO CORSO
            </Button>
            <Button href={contatti.whatsapp} variant="sage" external>
              <Chat className="h-4 w-4" /> SCRIVICI SU WHATSAPP
              <span className="sr-only">(si apre in una nuova scheda)</span>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
