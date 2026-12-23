"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { settori } from "@/lib/settori";

const WEB3FORMS_URL = "https://api.web3forms.com/submit";
// Access key del form "Contatti sito TMT Academy" (account Web3Forms di info@tmtacademy.it).
// È una chiave pubblica, pensata per stare nel codice del browser; la variabile d'ambiente, se presente, ha la precedenza.
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "f8609962-09a8-462e-a2ae-51153107592f";

const inputClass =
  "mt-2 w-full border-0 border-b-2 border-stone/40 bg-black px-4 py-3 text-bone placeholder:text-stone/60 focus:border-sage-light focus:outline-none focus-visible:outline-2 focus-visible:outline-sage-light";
const labelClass = "font-heading text-sm font-semibold uppercase tracking-[0.15em] text-sage-light";

export default function ContactForm() {
  const searchParams = useSearchParams();
  const settoreIniziale = settori.some((s) => s.slug === searchParams.get("settore"))
    ? searchParams.get("settore")
    : "";

  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errore, setErrore] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const accessKey = WEB3FORMS_KEY;

    if (!accessKey) {
      setStatus("error");
      setErrore("Il modulo non è ancora configurato. Scrivici a info@tmtacademy.it.");
      return;
    }

    const data = Object.fromEntries(new FormData(form));
    const settore = settori.find((s) => s.slug === data.settore);

    setStatus("sending");
    setErrore("");

    try {
      const res = await fetch(WEB3FORMS_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        // Le chiavi diventano le etichette della mail, nello stesso ordine
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Richiesta informazioni${settore ? ` · ${settore.nome}` : ""} · ${data.nome}`,
          from_name: "TMT Academy · Modulo contatti",
          replyto: data.email,
          botcheck: data.botcheck || "",
          "Nuova richiesta":
            "Hai ricevuto una nuova richiesta dal modulo contatti del sito TMT Academy. Per rispondere basta rispondere a questa email.",
          "Nome e cognome": data.nome,
          Email: data.email,
          Telefono: data.telefono || "Non indicato",
          "Settore di interesse": settore ? settore.nome : "Altro",
          Messaggio: data.messaggio,
          Privacy: "Informativa letta, consenso al trattamento dei dati accettato",
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.message || "Invio non riuscito");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrore("Si è verificato un errore durante l'invio. Riprova o scrivici a info@tmtacademy.it.");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="cut-lg bg-olive p-8 lg:p-10">
        <h2 className="font-heading text-3xl font-bold uppercase text-bone">Messaggio inviato</h2>
        <p className="mt-3 text-lg text-bone">Grazie per averci scritto: ti risponderemo il prima possibile.</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="cut-md mt-6 bg-bone px-6 py-3 font-heading font-semibold uppercase tracking-[0.12em] text-black"
        >
          Invia un altro messaggio
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="cut-lg bg-graphite p-6 lg:p-10" noValidate={false}>
      <h2 className="font-heading text-3xl font-bold uppercase text-bone">Scrivici</h2>
      <p className="mt-2 text-stone">I campi contrassegnati con * sono obbligatori.</p>

      {/* Honeypot anti-spam di Web3Forms */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="nome" className={labelClass}>
            Nome e cognome *
          </label>
          <input id="nome" name="nome" type="text" required autoComplete="name" className={inputClass} />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Email *
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" className={inputClass} />
        </div>
        <div>
          <label htmlFor="telefono" className={labelClass}>
            Telefono
          </label>
          <input id="telefono" name="telefono" type="tel" autoComplete="tel" className={inputClass} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="settore" className={labelClass}>
            Settore di interesse
          </label>
          <select id="settore" name="settore" defaultValue={settoreIniziale || "altro"} className={inputClass}>
            {settori.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.numero} · {s.nome}
              </option>
            ))}
            <option value="altro">Altro</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="messaggio" className={labelClass}>
            Messaggio *
          </label>
          <textarea id="messaggio" name="messaggio" rows={6} required className={inputClass} />
        </div>
      </div>

      <div className="mt-6 flex items-start gap-3">
        <input
          id="privacy"
          name="privacy"
          type="checkbox"
          required
          className="mt-1 h-5 w-5 shrink-0 accent-sage"
        />
        <label htmlFor="privacy" className="text-sm text-stone">
          Ho letto l'
          <Link href="/privacy" className="text-sage-light underline hover:text-bone">
            informativa sulla privacy
          </Link>{" "}
          e acconsento al trattamento dei miei dati per ricevere una risposta. *
        </label>
      </div>

      {status === "error" && (
        <p role="alert" className="mt-6 border-l-4 border-amber bg-black px-4 py-3 text-bone">
          {errore}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="cut-md mt-8 inline-flex items-center justify-center bg-sage px-8 py-3.5 font-heading text-base font-semibold uppercase tracking-[0.12em] text-bone transition-colors hover:bg-[#5c6a61] disabled:opacity-60"
      >
        {status === "sending" ? "Invio in corso…" : "Invia richiesta"}
      </button>
      <p className="sr-only" aria-live="polite">
        {status === "sending" ? "Invio del messaggio in corso" : ""}
      </p>
    </form>
  );
}
