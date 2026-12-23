// Impaginazione dei testi legali (Privacy e Cookie Policy)
export default function TestoLegale({ aggiornamento, children }) {
  return (
    <section className="bg-graphite py-16 text-bone lg:py-24">
      <div
        className="mx-auto max-w-3xl px-4 text-base leading-relaxed text-bone/85 lg:px-8 lg:text-lg [&_a]:text-sage-light [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-bone [&_h2]:mt-12 [&_h2]:font-heading [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:uppercase [&_h2]:leading-tight [&_h2]:text-bone lg:[&_h2]:text-3xl [&_h3]:mt-6 [&_h3]:font-heading [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:uppercase [&_h3]:tracking-[0.08em] [&_h3]:text-sage-light [&_li]:mt-2 [&_p]:mt-4 [&_strong]:font-semibold [&_strong]:text-bone [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6"
      >
        <p className="!mt-0 font-heading text-sm font-semibold uppercase tracking-[0.2em] text-stone">
          Ultimo aggiornamento: {aggiornamento}
        </p>
        {children}
      </div>
    </section>
  );
}

// Segnala un dato del titolare non ancora fornito
export function DaCompletare({ valore, etichetta }) {
  return valore ?? <span className="bg-amber/20 px-1 text-amber">[da completare: {etichetta}]</span>;
}
