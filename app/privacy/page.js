import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy del sito TMT Academy.",
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <>
      <PageHero eyebrow="TMT ACADEMY" title="Privacy Policy" />
      <section className="bg-bone py-16 text-black lg:py-24">
        <div className="mx-auto max-w-4xl px-4 lg:px-8">
          {/* Segnaposto: qui andrà l'embed iubenda della Privacy Policy */}
          <div className="cut-md border-2 border-dashed border-olive p-8 text-[#2a2d2c]">
            <p className="font-heading text-sm font-semibold uppercase tracking-[0.2em] text-olive">Segnaposto</p>
            <p className="mt-2">Qui verrà inserita la Privacy Policy generata con iubenda.</p>
          </div>
        </div>
      </section>
    </>
  );
}
