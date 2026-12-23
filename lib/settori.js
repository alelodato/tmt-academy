export const settori = [
  {
    slug: "mindset",
    immagine: "/settore-mindset.jpg",
    alt: "Docente di TMT Academy durante un seminario sulla gestione dello stress davanti a una platea",
    posizione: "50% 40%",
    numero: "01",
    nome: "MINDSET",
    sottotitolo: "Preparazione mentale e gestione delle situazioni critiche",
  },
  {
    slug: "firearms",
    immagine: "/settore-firearms.jpg",
    alt: "Istruttore in equipaggiamento tattico durante un'esercitazione di tiro con carabina",
    posizione: "40% 40%",
    numero: "02",
    nome: "FIREARMS",
    sottotitolo: "Competenza, formazione e sicurezza",
  },
  {
    slug: "self-defence",
    immagine: "/settore-self-defence.jpg",
    alt: "Istruttore che mostra una tecnica di difesa personale a operatori in uniforme",
    posizione: "50% 40%",
    numero: "03",
    nome: "SELF DEFENCE",
    sottotitolo: "Tecnica, consapevolezza e capacità di protezione",
  },
  {
    slug: "workout",
    immagine: "/settore-workout.jpg",
    alt: "Atleta con giubbetto zavorrato che supera un ostacolo durante una gara a percorso",
    posizione: "50% 45%",
    numero: "04",
    nome: "WORKOUT",
    sottotitolo: "Preparazione fisica, performance e funzionalità",
  },
  {
    slug: "survival-prepping",
    immagine: "/settore-survival-prepping.jpg",
    alt: "Istruttore che accende un fuoco con acciarino e trucioli di legno all'aperto",
    posizione: "50% 40%",
    numero: "05",
    nome: "SURVIVAL & PREPPING",
    sottotitolo: "Preparazione, autonomia e capacità di adattamento",
  },
  {
    slug: "first-aid",
    immagine: "/settore-first-aid.jpg",
    alt: "Esercitazione di primo soccorso in ambiente isolato: rilevazione della pressione a un ferito",
    posizione: "50% 40%",
    numero: "06",
    nome: "FIRST AID",
    sottotitolo: "Primo soccorso, competenza e gestione delle emergenze",
  },
  {
    slug: "related-activities",
    immagine: "/settore-related-activities.jpg",
    alt: "Conduttore cinofilo con un pastore belga malinois durante l'addestramento K9",
    posizione: "50% 35%",
    numero: "07",
    nome: "RELATED ACTIVITIES",
    sottotitolo: "Attività complementari: K9, arrampicata, attività in ambiente marittimo",
  },
];

export function getSettore(slug) {
  return settori.find((s) => s.slug === slug);
}
