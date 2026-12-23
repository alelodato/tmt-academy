import Link from "next/link";
import PageHero from "@/components/PageHero";
import TestoLegale, { DaCompletare } from "@/components/TestoLegale";
import { contatti, titolare } from "@/lib/contatti";

export const metadata = {
  title: "Cookie Policy",
  description: "Informativa sull'uso dei cookie del sito TMT Academy.",
  alternates: { canonical: "/cookie" },
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <>
      <PageHero eyebrow="TMT ACADEMY" title="Cookie Policy" />
      <TestoLegale aggiornamento="23 dicembre 2026">
        <p>
          Questa pagina spiega se e come il sito di TMT Academy utilizza cookie e strumenti simili, ai sensi dell&apos;art.
          122 del Codice privacy e delle Linee guida del Garante per la protezione dei dati personali del 10 giugno 2021.
          Il titolare del trattamento è{" "}
          <DaCompletare valore={titolare.denominazione} etichetta="denominazione o ragione sociale" /> (TMT Academy –
          Tactical Mindset Training Academy), contattabile all&apos;indirizzo{" "}
          <a href={`mailto:${contatti.email}`}>{contatti.email}</a>.
        </p>

        <h2>Cosa sono i cookie</h2>
        <p>
          I cookie sono piccoli file di testo che un sito può salvare sul dispositivo di chi lo visita, per ricordare
          informazioni (per esempio le preferenze) o per raccogliere statistiche e profilare gli utenti a fini
          pubblicitari. Strumenti simili sono, per esempio, il local storage del browser e i pixel di tracciamento.
        </p>

        <h2>Cookie usati da questo sito</h2>
        <p>
          <strong>Questo sito non installa cookie né strumenti simili sul tuo dispositivo.</strong> In particolare non
          usa:
        </p>
        <ul>
          <li>cookie di profilazione o pubblicitari;</li>
          <li>cookie di statistica (analytics);</li>
          <li>cookie di terze parti, perché non incorpora contenuti esterni come mappe, video o pulsanti dei social.</li>
        </ul>
        <p>
          Anche i caratteri tipografici sono serviti direttamente dal sito, senza collegamenti a servizi esterni. Per
          questo motivo non viene mostrato alcun banner per il consenso ai cookie.
        </p>

        <h2>Link verso altri siti</h2>
        <p>
          Il sito contiene link ai profili social di TMT Academy (Instagram, Facebook, YouTube, TikTok), a WhatsApp e ai
          siti dei partner. Se apri uno di questi link, il sito che visiti può installare i propri cookie, secondo la
          sua cookie policy, su cui TMT Academy non ha controllo.
        </p>

        <h2>Come gestire i cookie nel browser</h2>
        <p>
          Puoi sempre vedere ed eliminare i cookie salvati, o bloccarli, dalle impostazioni del tuo browser (per esempio
          nella sezione &quot;Privacy e sicurezza&quot; di Chrome, Firefox, Safari o Edge).
        </p>

        <h2>Modifiche</h2>
        <p>
          Se in futuro il sito iniziasse a usare cookie diversi da quelli strettamente necessari, questa pagina verrà
          aggiornata e, dove richiesto, ti verrà chiesto il consenso prima di installarli. Per sapere come trattiamo i
          dati personali leggi la <Link href="/privacy">Privacy Policy</Link>.
        </p>
      </TestoLegale>
    </>
  );
}
