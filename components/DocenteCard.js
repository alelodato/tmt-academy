import Photo from "./Photo";

// Iniziali del docente, mostrate al posto della foto quando non è ancora disponibile
function iniziali(nome) {
  const parole = nome.split(" ");
  return `${parole[0][0]}${parole[parole.length - 1][0]}`;
}

export default function DocenteCard({ docente, className = "", sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw" }) {
  const { nome, discipline, foto } = docente;
  return (
    <article className={`group cut-md h-full bg-graphite ${className}`}>
      {foto ? (
        <Photo src={foto} alt={`Ritratto di ${nome}`} sizes={sizes} position="50% 25%" zoom className="aspect-[4/5] w-full" />
      ) : (
        <div
          aria-hidden="true"
          className="cut-md flex aspect-[4/5] w-full items-center justify-center bg-militare"
          style={{ backgroundImage: "repeating-linear-gradient(135deg, transparent 0 14px, rgba(78,90,82,0.18) 14px 15px)" }}
        >
          <span className="font-heading text-5xl font-bold tracking-[0.08em] text-sage-light lg:text-6xl">{iniziali(nome)}</span>
        </div>
      )}
      <div className="border-t-4 border-sage p-4 lg:p-5">
        <h3 className="font-heading text-lg font-bold uppercase leading-tight text-bone lg:text-xl">{nome}</h3>
        <p className="mt-1 text-sm text-stone">{discipline}</p>
      </div>
    </article>
  );
}
