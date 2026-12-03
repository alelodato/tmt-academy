import PhotoPlaceholder from "./PhotoPlaceholder";

export default function DocenteCard({ nome = "NOME COGNOME", settore = "Settore", ruolo = "Ruolo", className = "" }) {
  return (
    <article className={`cut-md bg-graphite ${className}`}>
      <PhotoPlaceholder caption={`ritratto di ${nome.toLowerCase()}`} className="aspect-[4/5] w-full" />
      <div className="border-t-4 border-sage p-5">
        <h3 className="font-heading text-xl font-bold uppercase text-bone">{nome}</h3>
        <p className="mt-1 text-sm text-stone">
          {settore} · {ruolo}
        </p>
      </div>
    </article>
  );
}
