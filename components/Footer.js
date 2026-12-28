import Link from "next/link";
import { cacheLife } from "next/cache";
import Logo from "./Logo";
import { contatti, federazione, navigazione, social, titolare } from "@/lib/contatti";
import { SocialIcon, SocialLink, WhatsAppNumero } from "./Social";
import { ArrowUpRight, MapPin } from "./Icons";

async function getAnno() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export default async function Footer() {
  const anno = await getAnno();

  return (
    <footer className="bg-graphite text-stone">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-8 lg:py-20">
        <div>
          <Link href="/" className="inline-flex items-center gap-3" aria-label="TMT Academy, torna alla home">
            <Logo size={56} />
            <span className="flex flex-col leading-none">
              <span className="font-heading text-2xl font-bold uppercase tracking-[0.08em] text-sage-light">
                TMT ACADEMY
              </span>
              <span className="mt-1 font-heading text-xs font-medium uppercase tracking-[0.14em]">
                Tactical Mindset Training Academy
              </span>
            </span>
          </Link>
          <p className="mt-6 max-w-sm font-heading text-sm font-semibold uppercase tracking-[0.2em] text-lichen">
            Your training is our mission
          </p>
        </div>

        <nav aria-labelledby="footer-nav">
          <h2 id="footer-nav" className="font-heading text-sm font-semibold uppercase tracking-[0.25em] text-bone">
            Navigazione
          </h2>
          <ul className="mt-5 space-y-2.5">
            {navigazione.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-bone">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={federazione.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-lichen hover:text-bone"
              >
                {federazione.nome}
                <ArrowUpRight className="h-4 w-4" />
                <span className="sr-only">(si apre in una nuova scheda)</span>
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="font-heading text-sm font-semibold uppercase tracking-[0.25em] text-bone">Contatti</h2>
          <address className="mt-5 space-y-2.5 not-italic">
            <a href={`mailto:${contatti.email}`} className="block hover:text-bone">
              {contatti.email}
            </a>
            <WhatsAppNumero
              className="hover:text-bone"
              iconClassName="h-4 w-4"
            />
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-sage-light" />
              {contatti.citta}
            </p>
          </address>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Social">
            {social.map((s) => (
              <li key={s.nome}>
                <SocialLink
                  s={s}
                  className="cut-sm flex items-center gap-1.5 bg-black px-3 py-1.5 font-heading text-xs font-semibold uppercase tracking-[0.12em] text-sage-light hover:bg-sage hover:text-bone"
                >
                  <SocialIcon nome={s.nome} className="h-3.5 w-3.5" />
                  {s.nome}
                </SocialLink>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-black">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-sm lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p>
            © {anno} {titolare.denominazione} · P.IVA {titolare.partitaIva} · Tutti i diritti riservati
          </p>
          <p>
            Sito web realizzato da{" "}
            <a
              href="https://www.futureframes.it/"
              target="_blank"
              rel="noopener"
              className="text-violet-300 underline-offset-4 hover:text-bone hover:underline"
            >
              Future Frames
              <span className="sr-only"> (si apre in una nuova scheda)</span>
            </a>
          </p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacy" className="hover:text-bone">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/cookie" className="hover:text-bone">
                Cookie Policy
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
