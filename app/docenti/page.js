import PageHero from "@/components/PageHero";
import DocenteCard from "@/components/DocenteCard";
import Button from "@/components/Button";
import { docenti } from "@/lib/docenti";

export const metadata = {
  title: "Docenti",
  description:
    "I docenti di TMT Academy: professionisti con esperienza operativa e comprovata competenza nei diversi settori della formazione tattica.",
  alternates: { canonical: "/docenti" },
  openGraph: { title: "Docenti | TMT Academy", url: "/docenti" },
};

export default function DocentiPage() {
  return (
    <>
      <PageHero eyebrow="DOCENTI" title="I nostri" highlight="docenti" />

      <section aria-label="Elenco docenti" className="bg-graphite py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <ul data-rivela-gruppo="su" data-passo="70" className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {docenti.map((d) => (
              <li key={d.slug}>
                <DocenteCard docente={d} className="bg-black" />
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
