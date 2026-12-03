export const contatti = {
  email: "info@tmt-academy.com",
  telefono: "+39 338 685 5746",
  telefonoHref: "tel:+393386855746",
  indirizzo: "Via S. Marescotti 55",
  cap: "01100",
  citta: "Viterbo",
  indirizzoCompleto: "Via S. Marescotti 55, 01100 Viterbo",
  whatsapp: "https://wa.me/393386855746",
  mapsEmbed:
    "https://www.google.com/maps?q=Via%20S.%20Marescotti%2055%2C%2001100%20Viterbo&output=embed",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=Via%20S.%20Marescotti%2055%2C%2001100%20Viterbo",
};

// Link social: da completare con gli URL reali
export const social = [
  { nome: "Instagram", href: "#" },
  { nome: "Facebook", href: "#" },
  { nome: "YouTube", href: "#" },
  { nome: "Telegram", href: "#" },
  { nome: "TikTok", href: "#" },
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
