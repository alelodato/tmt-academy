# TMT Academy

Sito di **TMT Academy – Tactical Mindset Training Academy** (Viterbo).
Next.js (App Router, JavaScript) · Tailwind CSS v4 · ESLint.

## Avvio

```bash
npm install
cp .env.example .env.local   # poi compila le variabili
npm run dev                  # http://localhost:3000
npm run build && npm start   # build di produzione
npm run lint
```

## Variabili d'ambiente

| Variabile | Descrizione |
| --- | --- |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Access key di [Web3Forms](https://web3forms.com) per il form di `/contatti` |
| `NEXT_PUBLIC_SITE_URL` | URL pubblico del sito (sitemap, robots, Open Graph). Default `https://www.tmt-academy.com` |

## Struttura

```
app/                 pagine (App Router)
  layout.js          font, metadata globali, JSON-LD, Navbar e Footer
  globals.css        palette (@theme), font, classi .cut-sm/.cut-md/.cut-lg
  page.js            Home
  tmt-academy/       testo di docs/TMT_ACADEMY.docx
  settori/           page.js + contenuti.js (testo di docs/SETTORI.docx)
  docenti/           griglia docenti (segnaposto)
  formazione/        testo di docs/FORMAZIONE.docx
  contatti/          recapiti, mappa e form Web3Forms
  privacy/ cookie/   segnaposto per gli embed iubenda
  sitemap.js robots.js
components/          Navbar, Footer, Button, Eyebrow, SectionHeading, SettoreCard,
                     DocenteCard, PhotoPlaceholder, PageHero, ContactForm, Icons…
lib/                 settori.js, contatti.js, libri.js (dati condivisi, navigazione, social)
public/              immagini in root (hero.jpg, logo.png, foto e copertine)
docs/                testi del cliente (.docx)
next.config.js       config + array redirects per i 301 dal vecchio sito WordPress
```

Convenzioni: solo JavaScript; mobile first con layout desktop da `lg:`; niente classi Tailwind dinamiche;
testi del cliente riportati parola per parola.
