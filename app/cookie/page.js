import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Cookie Policy",
  description: "Cookie Policy del sito TMT Academy.",
  alternates: { canonical: "/cookie" },
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <>
      <PageHero eyebrow="TMT ACADEMY" title="Cookie Policy" />
      <section className="bg-graphite py-16 text-bone lg:py-24">
        <div className="mx-auto max-w-4xl px-4 lg:px-8">
          {/* Segnaposto: qui andrà l'embed iubenda della Cookie Policy */}
          <div className="cut-md border-2 border-dashed border-sage-light p-8 text-bone/85">
            <p className="font-heading text-sm font-semibold uppercase tracking-[0.2em] text-sage-light">Segnaposto</p>
            <p className="mt-2">Qui verrà inserita la Cookie Policy generata con iubenda.</p>
          </div>
        </div>
      </section>
    </>
  );
}
