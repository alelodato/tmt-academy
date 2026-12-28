// Titolare del sito e del trattamento dei dati (Privacy, Cookie Policy e footer)
export const titolare = {
  denominazione: "TMT Academy",
  partitaIva: "02448700563",
};

export const contatti = {
  email: "info@tmtacademy.it",
  // Il cliente vuole essere contattato solo con messaggi WhatsApp: il numero rimanda sempre alla chat
  telefono: "+39 351 830 3381",
  // Su richiesta del cliente si indica solo la città, senza indirizzo
  citta: "Roma",
  whatsapp: "https://wa.me/393518303381",
};

// Profili social. Instagram e TikTok: account sul biglietto del cliente; Facebook e YouTube forniti dal cliente.
export const social = [
  { nome: "Instagram", href: "https://www.instagram.com/tactical.mindset.training/" },
  { nome: "Facebook", href: "https://www.facebook.com/Tactical.Mindset.Training.Academy/" },
  { nome: "YouTube", href: "https://www.youtube.com/channel/UCUqjqJxIRvMMRB4xYg9wLjA" },
  { nome: "TikTok", href: "https://www.tiktok.com/@tmt.academy" },
];

export const federazione = {
  nome: "Federazione Italiana Tacticon",
  href: "https://federazioneitalianatacticon.it",
};

export const navigazione = [
  { label: "Home", href: "/" },
  { label: "TMT Academy", href: "/tmt-academy" },
  { label: "Settori", href: "/settori" },
  { label: "Formazione", href: "/formazione" },
  { label: "Docenti", href: "/docenti" },
  { label: "Contatti", href: "/contatti" },
];

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.tmt-academy.com";
