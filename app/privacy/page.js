import Link from "next/link";
import PageHero from "@/components/PageHero";
import TestoLegale, { DaCompletare } from "@/components/TestoLegale";
import { contatti, titolare } from "@/lib/contatti";

export const metadata = {
  title: "Privacy Policy",
  description: "Informativa sul trattamento dei dati personali degli utenti del sito TMT Academy.",
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: true },
};

export default function Page() {
  const email = <a href={`mailto:${contatti.email}`}>{contatti.email}</a>;
  return (
    <>
      <PageHero eyebrow="TMT ACADEMY" title="Privacy Policy" />
      <TestoLegale aggiornamento="23 dicembre 2026">
        <p>
          Questa informativa spiega come vengono trattati i dati personali di chi visita questo sito e di chi contatta
          TMT Academy tramite il modulo contatti, l&apos;email o WhatsApp, ai sensi dell&apos;art. 13 del Regolamento
          (UE) 2016/679 (&quot;GDPR&quot;) e del D.Lgs. 196/2003 (Codice privacy).
        </p>

        <h2>1. Titolare del trattamento</h2>
        <p>
          Il titolare del trattamento è{" "}
          <strong>
            <DaCompletare valore={titolare.denominazione} etichetta="denominazione o ragione sociale" />
          </strong>{" "}
          (TMT Academy – Tactical Mindset Training Academy), con sede legale in{" "}
          <DaCompletare valore={titolare.indirizzo} etichetta="indirizzo della sede legale, Roma" />, codice fiscale /
          partita IVA <DaCompletare valore={titolare.codiceFiscale} etichetta="C.F. / P.IVA" />.
        </p>
        <p>Per qualsiasi domanda sul trattamento dei dati puoi scrivere a {email}.</p>

        <h2>2. Quali dati trattiamo</h2>
        <h3>Dati di navigazione</h3>
        <p>
          Come qualsiasi sito, durante la navigazione i server del fornitore di hosting registrano automaticamente
          alcuni dati tecnici: indirizzo IP, data e ora della richiesta, pagina visitata, tipo di browser e di
          dispositivo. Questi dati servono solo a far funzionare il sito e a proteggerlo da abusi, non vengono usati per
          identificare chi visita il sito né per profilarlo.
        </p>
        <h3>Dati che ci fornisci tu</h3>
        <ul>
          <li>
            <strong>Modulo contatti</strong>: nome e cognome, indirizzo email, numero di telefono (facoltativo),
            settore di interesse e il testo del messaggio.
          </li>
          <li>
            <strong>Email e WhatsApp</strong>: i dati contenuti nei messaggi che invii a {contatti.email} o al numero
            WhatsApp {contatti.telefono}, compresi il tuo indirizzo email o numero di telefono.
          </li>
        </ul>
        <p>
          Ti chiediamo di non inserire nei messaggi dati non necessari, in particolare dati relativi alla salute o altre
          categorie particolari di dati.
        </p>

        <h2>3. Perché li trattiamo e su quale base giuridica</h2>
        <ul>
          <li>
            <strong>Rispondere alle tue richieste</strong> di informazioni su corsi, iscrizioni e collaborazioni: il
            trattamento è necessario per dare seguito a una tua richiesta (art. 6, par. 1, lett. b GDPR).
          </li>
          <li>
            <strong>Garantire il funzionamento e la sicurezza del sito</strong> e prevenire spam e abusi del modulo
            contatti: legittimo interesse del titolare (art. 6, par. 1, lett. f GDPR).
          </li>
          <li>
            <strong>Adempiere a obblighi di legge</strong> e, se necessario, tutelare i diritti del titolare in sede
            giudiziaria (art. 6, par. 1, lett. c e lett. f GDPR).
          </li>
        </ul>
        <p>
          I dati non vengono usati per inviare comunicazioni promozionali né per attività di profilazione. Se in futuro
          volessimo farlo, ti chiederemmo prima un consenso specifico.
        </p>

        <h2>4. Conferimento dei dati</h2>
        <p>
          Il conferimento dei dati è facoltativo. Senza nome, indirizzo email e messaggio, però, non possiamo
          rispondere alla richiesta inviata con il modulo contatti.
        </p>

        <h2>5. Come trattiamo i dati</h2>
        <p>
          I dati sono trattati con strumenti elettronici, da persone autorizzate e con misure di sicurezza adeguate a
          proteggerli da accessi non autorizzati, perdita o divulgazione. Il sito usa una connessione cifrata (HTTPS).
          Non vengono prese decisioni basate unicamente su trattamenti automatizzati.
        </p>

        <h2>6. A chi possono essere comunicati</h2>
        <p>
          I dati possono essere trattati dal personale e dai docenti di TMT Academy incaricati di rispondere alle
          richieste, e dai fornitori di servizi che ci aiutano a gestire il sito e le comunicazioni, nominati
          responsabili del trattamento:
        </p>
        <ul>
          <li>
            <strong>Vercel Inc.</strong>, che ospita il sito (hosting);
          </li>
          <li>
            <strong>Web3Forms</strong>, il servizio che inoltra alla nostra casella email i messaggi inviati con il
            modulo contatti;
          </li>
          <li>il fornitore del servizio di posta elettronica della casella {contatti.email}.</li>
        </ul>
        <p>
          Se ci scrivi su WhatsApp, i messaggi passano anche attraverso il servizio WhatsApp, gestito da WhatsApp Ireland
          Limited secondo la propria informativa privacy.
        </p>
        <p>I dati non vengono venduti, ceduti a terzi per loro finalità né diffusi.</p>

        <h2>7. Trasferimento dei dati fuori dall&apos;Unione Europea</h2>
        <p>
          Alcuni fornitori, per esempio quello di hosting, possono trattare i dati anche al di fuori dello Spazio
          Economico Europeo, in particolare negli Stati Uniti. In questi casi il trasferimento avviene sulla base di una
          decisione di adeguatezza della Commissione Europea (come l&apos;EU-U.S. Data Privacy Framework, per le
          aziende certificate) oppure di clausole contrattuali standard approvate dalla Commissione (art. 46 GDPR).
        </p>

        <h2>8. Per quanto tempo li conserviamo</h2>
        <ul>
          <li>
            <strong>Richieste di contatto</strong>: per il tempo necessario a gestire la richiesta e al massimo per 24
            mesi dall&apos;ultimo contatto. Se dalla richiesta nasce un rapporto (per esempio l&apos;iscrizione a un
            corso), i dati sono conservati per i tempi previsti dalla legge per quel rapporto.
          </li>
          <li>
            <strong>Dati di navigazione</strong>: per brevi periodi, secondo le impostazioni del fornitore di hosting,
            salvo che servano ad accertare reati o abusi.
          </li>
        </ul>

        <h2>9. Link a siti esterni e social network</h2>
        <p>
          Il sito contiene link ai profili social di TMT Academy (Instagram, Facebook, YouTube, TikTok), a WhatsApp e ai
          siti dei partner. Il sito non incorpora contenuti di questi servizi e non trasmette loro dati: se apri uno di
          questi link, il trattamento dei dati è regolato dall&apos;informativa del sito o del servizio che visiti.
        </p>

        <h2>10. Cookie</h2>
        <p>
          Il sito non utilizza cookie di profilazione né cookie di statistica. Tutti i dettagli sono nella{" "}
          <Link href="/cookie">Cookie Policy</Link>.
        </p>

        <h2>11. Minori</h2>
        <p>
          Se chi è interessato ai corsi ha meno di 14 anni, la richiesta deve essere inviata da un genitore o da chi
          esercita la responsabilità genitoriale.
        </p>

        <h2>12. I tuoi diritti</h2>
        <p>In qualsiasi momento puoi chiedere al titolare, scrivendo a {email}:</p>
        <ul>
          <li>l&apos;accesso ai tuoi dati e una copia degli stessi (art. 15 GDPR);</li>
          <li>la rettifica dei dati inesatti o l&apos;integrazione di quelli incompleti (art. 16);</li>
          <li>la cancellazione dei dati (art. 17);</li>
          <li>la limitazione del trattamento (art. 18);</li>
          <li>la portabilità dei dati che ci hai fornito (art. 20);</li>
          <li>di opporti al trattamento basato sul legittimo interesse (art. 21).</li>
        </ul>
        <p>
          Se ritieni che il trattamento violi il GDPR, puoi anche proporre reclamo al Garante per la protezione dei dati
          personali (
          <a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer">
            www.garanteprivacy.it
          </a>
          ).
        </p>

        <h2>13. Modifiche a questa informativa</h2>
        <p>
          Questa informativa può essere aggiornata, per esempio se cambiano i servizi usati dal sito. La data
          dell&apos;ultimo aggiornamento è indicata in cima alla pagina.
        </p>
      </TestoLegale>
    </>
  );
}
