import Eyebrow from "./Eyebrow";

export default function PageHero({ eyebrow, title, highlight, children }) {
  return (
    <section className="relative overflow-hidden bg-black py-16 lg:py-24">
      <span aria-hidden="true" className="angolo absolute left-4 top-4 h-10 w-10 border-l-2 border-t-2 border-lichen lg:left-8 lg:top-8" />
      <span aria-hidden="true" className="angolo absolute bottom-4 right-4 h-10 w-10 border-b-2 border-r-2 border-lichen lg:bottom-8 lg:right-8" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-16">
        {eyebrow && (
          <div className="entrata">
            <Eyebrow>{eyebrow}</Eyebrow>
          </div>
        )}
        <h1 style={{ "--ritardo": "150ms" }} className="entrata mt-4 font-heading text-5xl font-bold uppercase leading-[0.95] text-bone lg:text-7xl">
          {title}
          {highlight && <span className="block text-sage-light">{highlight}</span>}
        </h1>
        {children && <div style={{ "--ritardo": "300ms" }} className="entrata mt-6 max-w-3xl text-lg leading-relaxed text-stone">{children}</div>}
      </div>
    </section>
  );
}
