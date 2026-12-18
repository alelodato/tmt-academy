export const contatti = {
  email: "info@tmt-academy.com",
  telefono: "+39 338 685 5746",
  telefonoHref: "tel:+393386855746",
  indirizzo: "Via S. Marescotti 55",
  cap: "01100",
  citta: "Viterbo",
  // Spazio non separabile tra CAP e città: vanno sempre a capo insieme
  indirizzoCompleto: "Via S. Marescotti 55, 01100\u00a0Viterbo",
  whatsapp: "https://wa.me/393386855746",
  mapsEmbed:
    "https://www.google.com/maps?q=Via%20S.%20Marescotti%2055%2C%2001100%20Viterbo&output=embed",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=Via%20S.%20Marescotti%2055%2C%2001100%20Viterbo",
};

// Profili social. Instagram e TikTok: account sul biglietto del cliente; Facebook e YouTube forniti dal cliente.
// href "#" = segnaposto, l'indirizzo è ancora da ricevere.
export const social = [
  { nome: "Instagram", href: "https://www.instagram.com/tactical.mindset.training/" },
  { nome: "Facebook", href: "https://www.facebook.com/Tactical.Mindset.Training.Academy/" },
  { nome: "YouTube", href: "https://www.youtube.com/channel/UCUqjqJxIRvMMRB4xYg9wLjA" },
  { nome: "Telegram", href: "#" }, // nel vecchio banner c'era, sul biglietto no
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
  { label: "Docenti", href: "/docenti" },
  { label: "Formazione", href: "/formazione" },
  { label: "Contatti", href: "/contatti" },
];

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.tmt-academy.com";
