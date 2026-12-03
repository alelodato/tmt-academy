export const settori = [
  {
    slug: "mindset",
    numero: "01",
    nome: "MINDSET",
    sottotitolo: "Preparazione mentale e gestione delle situazioni critiche",
  },
  {
    slug: "firearms",
    numero: "02",
    nome: "FIREARMS",
    sottotitolo: "Competenza, formazione e sicurezza",
  },
  {
    slug: "self-defence",
    numero: "03",
    nome: "SELF DEFENCE",
    sottotitolo: "Tecnica, consapevolezza e capacità di protezione",
  },
  {
    slug: "workout",
    numero: "04",
    nome: "WORKOUT",
    sottotitolo: "Preparazione fisica, performance e funzionalità",
  },
  {
    slug: "survival-prepping",
    numero: "05",
    nome: "SURVIVAL & PREPPING",
    sottotitolo: "Preparazione, autonomia e capacità di adattamento",
  },
  {
    slug: "first-aid",
    numero: "06",
    nome: "FIRST AID",
    sottotitolo: "Primo soccorso, competenza e gestione delle emergenze",
  },
  {
    slug: "related-activities",
    numero: "07",
    nome: "RELATED ACTIVITIES",
    sottotitolo: "Attività complementari: K9, arrampicata, ambiente marittimo",
  },
];

export function getSettore(slug) {
  return settori.find((s) => s.slug === slug);
}
