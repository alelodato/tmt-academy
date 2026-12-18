import { contatti, social } from "@/lib/contatti";
import { SocialIcon, SocialLink, WhatsAppNumero } from "./Social";

// Banner della hero con email, telefono e profili social (sul modello di quello del vecchio sito).
// Su mobile sta sotto il pulsante della hero; da lg è fissato in alto a destra sulla foto.
export default function BannerSocial({ className = "" }) {
  return (
    <div className={`cut-md bg-black/85 p-5 backdrop-blur-sm lg:p-6 ${className}`}>
      <p className="flex flex-col gap-1 font-heading text-xl font-medium tracking-[0.04em] text-bone lg:items-end lg:text-2xl">
        <a href={`mailto:${contatti.email}`} className="break-all hover:text-sage-light">
          {contatti.email}
        </a>
        <WhatsAppNumero
          notaSotto
          className="hover:text-sage-light lg:flex-row-reverse lg:text-right"
          notaClassName="font-body text-xs font-semibold uppercase tracking-[0.15em] text-lichen"
        />
      </p>
      <ul aria-label="Social" className="mt-4 flex flex-wrap gap-2 lg:justify-end">
        {social.map((s) => (
          <li key={s.nome}>
            <SocialLink
              s={s}
              className="flex h-11 w-11 items-center justify-center border-2 border-stone/60 text-bone transition-colors hover:border-sage hover:bg-sage lg:h-12 lg:w-12"
            >
              <SocialIcon nome={s.nome} />
              <span className="sr-only">{s.nome}</span>
            </SocialLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
