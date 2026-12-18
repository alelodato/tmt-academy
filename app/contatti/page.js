import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import Button from "@/components/Button";
import { Chat, Mail, MapPin } from "@/components/Icons";
import { contatti, social } from "@/lib/contatti";
import { SocialIcon, SocialLink } from "@/components/Social";

function IconaWhatsApp({ className }) {
  return <SocialIcon nome="WhatsApp" className={className} />;
}

export const metadata = {
  title: "Contatti",
  description:
    "Contatta TMT Academy per informazioni su corsi, iscrizioni e collaborazioni. Sede legale: Via S. Marescotti 55, 01100 Viterbo · info@tmtacademy.it · WhatsApp +39 351 830 3381 (solo messaggi).",
  alternates: { canonical: "/contatti" },
  openGraph: { title: "Contatti | TMT Academy", url: "/contatti" },
};

const recapiti = [
  { icon: Mail, label: "Email", valore: contatti.email, href: `mailto:${contatti.email}` },
  {
    icon: IconaWhatsApp,
    label: "Solo messaggi WhatsApp",
    valore: contatti.telefono,
    href: contatti.whatsapp,
    external: true,
  },
  { icon: MapPin, label: "Sede legale", valore: contatti.indirizzoCompleto, href: contatti.mapsLink, external: true },
];

export default function ContattiPage() {
  return (
    <>
      <PageHero eyebrow="CONTATTI" title="Entra in contatto" highlight="con l'accademia">
        <p>Per informazioni su corsi, iscrizioni e collaborazioni</p>
      </PageHero>

      <section aria-label="Recapiti e modulo di contatto" className="bg-black pb-20 lg:pb-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:px-8">
          <div>
            <ul className="space-y-3">
              {recapiti.map(({ icon: Icon, label, valore, href, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="cut-md flex items-center gap-4 bg-graphite p-5 transition-colors hover:bg-[#1b201e]"
                  >
                    <span className="cut-sm flex h-12 w-12 shrink-0 items-center justify-center bg-sage text-bone">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span>
                      <span className="block font-heading text-sm font-semibold uppercase tracking-[0.2em] text-lichen">
                        {label}
                      </span>
                      <span className="block wrap-anywhere text-lg text-bone">{valore}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <Button href={contatti.whatsapp} variant="sage" external className="mt-6 w-full">
              <Chat className="h-4 w-4" /> SCRIVICI SU WHATSAPP
              <span className="sr-only">(si apre in una nuova scheda)</span>
            </Button>

            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Social">
              {social.map((s) => (
                <li key={s.nome}>
                  <SocialLink
                    s={s}
                    className="cut-sm flex items-center gap-2 bg-graphite px-4 py-2 font-heading text-sm font-semibold uppercase tracking-[0.12em] text-sage-light hover:bg-sage hover:text-bone"
                  >
                    <SocialIcon nome={s.nome} className="h-4 w-4" />
                    {s.nome}
                  </SocialLink>
                </li>
              ))}
            </ul>

            <div className="cut-md mt-8 overflow-hidden bg-graphite">
              <iframe
                src={contatti.mapsEmbed}
                title={`Mappa: sede legale di TMT Academy, ${contatti.indirizzoCompleto}`}
                className="block h-72 w-full border-0 grayscale lg:h-80"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

          <div id="modulo">
            <Suspense fallback={<div className="cut-lg h-[640px] bg-graphite" aria-hidden="true" />}>
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
