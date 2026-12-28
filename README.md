# TMT Academy

Sito di **TMT Academy – Tactical Mindset Training Academy** (Roma).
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
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Facoltativa: access key di [Web3Forms](https://web3forms.com) per il form di `/contatti`. Senza, si usa quella già nel codice (account di info@tmtacademy.it) |
| `NEXT_PUBLIC_SITE_URL` | URL pubblico del sito (sitemap, robots, Open Graph). Default `https://www.tmt-academy.com` |

## Struttura

```
app/                 pagine (App Router)
  layout.js          font, metadata globali, JSON-LD, Navbar e Footer
  globals.css        palette (@theme), font, classi .cut-sm/.cut-md/.cut-lg, griglia partner (.partner-cella, .mirino, .tratteggio)
  page.js            Home
  tmt-academy/       testo di docs/TMT_ACADEMY.docx
  settori/           page.js + contenuti.js (testo di docs/SETTORI.docx)
  docenti/           griglia docenti (dati in lib/docenti.js)
  formazione/        testo di docs/FORMAZIONE.docx
  contatti/          recapiti e form Web3Forms
  privacy/ cookie/   informative (titolare e P.IVA in lib/contatti.js, oggetto titolare, usati anche nel footer)
  sitemap.js robots.js
components/          Navbar, Footer, Button, Eyebrow, SectionHeading, SettoreCard,
                     DocenteCard, Photo, PageHero, PartnerGrid, BannerSocial, Social, ContactForm, Icons…
lib/                 settori.js, contatti.js, libri.js, partner.js, docenti.js (dati condivisi, navigazione, social)
public/              immagini in root (hero.jpg, logo-tmt-academy.png, partner-*.png, foto e copertine)
docs/                testi del cliente, elenco partner e docenti (.docx)
next.config.js       config + array redirects per i 301 dal vecchio sito WordPress
```

## Animazioni

Gestite da `components/AnimazioniScroll.js` (montato nel layout) e dalle regole in fondo a `app/globals.css`, senza librerie.
- `data-rivela="su | sinistra | destra | zoom | tendina | tendina-destra"`: l'elemento compare quando entra nello schermo.
- `data-rivela-gruppo="su"` su un elenco: i figli compaiono uno dopo l'altro (`data-passo` = intervallo in ms).
- `.entrata` (con `--ritardo`) per gli ingressi al caricamento, `.avvicina` per la foto della hero, `.angolo` per gli angoli da mirino.
- `components/Parallasse.js` (parallasse su tutte le foto: hero, Formazione e ogni `Photo`; loghi e copertine esclusi) e `components/TestoEspandibile.js` ("Leggi tutto" su mobile).
Con "riduci movimento" attivo nel sistema tutto è subito visibile e fermo.

## Docenti

I docenti sono in `lib/docenti.js`, nell'ordine di `docs/DOCENTI_foto.docx`, con nomi e discipline come scritti dal cliente.
Foto in `public/docente-<slug>.jpg` (verticale, circa 800 px di larghezza); con `foto: null` la card mostra le iniziali.
In home scorrono solo i docenti con la foto.

## Partner

I partner della home sono in `lib/partner.js`, nell'ordine di `docs/Elenco_Loghi_PARTNER_TMT.docx`.
Per aggiungerne uno: logo PNG con sfondo trasparente in `public/partner-<slug>.png` (lato lungo circa 420 px)
e una nuova voce nell'array. Con `href: null` la patch viene mostrata senza link.

Convenzioni: solo JavaScript; mobile first con layout desktop da `lg:`; niente classi Tailwind dinamiche;
testi del cliente riportati parola per parola.
