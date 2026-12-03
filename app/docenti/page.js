import PageHero from "@/components/PageHero";
import DocenteCard from "@/components/DocenteCard";
import Button from "@/components/Button";

export const metadata = {
  title: "Docenti",
  description:
    "I docenti di TMT Academy: professionisti con esperienza operativa e comprovata competenza nei diversi settori della formazione tattica.",
  alternates: { canonical: "/docenti" },
  openGraph: { title: "Docenti | TMT Academy", url: "/docenti" },
};

// Segnaposto: sostituire con i docenti reali. Il campo "settore" (slug di lib/settori.js)
// servirà per il filtro per settore che verrà aggiunto in seguito.
const docenti = Array.from({ length: 6 }, (_, i) => ({
  id: i + 1,
  nome: "NOME COGNOME",
  settore: "Settore",
  ruolo: "Ruolo",
}));

export default function DocentiPage() {
  return (
    <>
      <PageHero eyebrow="DOCENTI" title="I nostri" highlight="docenti" />

      <section aria-label="Elenco docenti" className="bg-graphite py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {docenti.map((d) => (
              <li key={d.id}>
                <DocenteCard nome={d.nome} settore={d.settore} ruolo={d.ruolo} className="bg-black" />
              </li>
            ))}
          </ul>
          <div className="mt-14 flex justify-center">
            <Button href="/contatti" variant="primary">
              PRENOTA IL TUO CORSO
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
