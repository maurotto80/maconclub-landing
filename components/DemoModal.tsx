"use client";

import React from "react";
import Link from "next/link";

type Props = {
  open: boolean;
  onClose: () => void;
};

const fields = [
  { name: "nome", label: "Nome", required: true, autoComplete: "given-name" },
  { name: "cognome", label: "Cognome", required: true, autoComplete: "family-name" },
  { name: "email", label: "Email", required: true, type: "email", autoComplete: "email", wide: false },
  { name: "telefono", label: "Telefono", type: "tel", autoComplete: "tel" },
  { name: "organizzazione", label: "Nome ASD / Società sportiva", autoComplete: "organization" },
  { name: "indirizzo", label: "Indirizzo sede", autoComplete: "street-address", wide: false },
  { name: "citta", label: "Città", autoComplete: "address-level2" },
  { name: "cap", label: "CAP", autoComplete: "postal-code" },
];

export default function DemoModal({ open, onClose }: Props) {
  return open ? <DemoDialog onClose={onClose} /> : null;
}

function DemoDialog({ onClose }: Pick<Props, "onClose">) {

  const dialogRef = React.useRef<HTMLDialogElement>(null);
  const sendingRef = React.useRef(false);
  const titleId = React.useId();

  const [sending, setSending] = React.useState(false);
  const [success, setSuccess] = React.useState(false);
  const [error, setError] = React.useState("");

  React.useEffect(() => {

    const dialog = dialogRef.current;

    if (!dialog) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    dialog.showModal();

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };

  }, []);

  function close() {
    if (!sendingRef.current) onClose();
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {

    event.preventDefault();

    if (sendingRef.current) return;

    const data = Object.fromEntries(
      Array.from(new FormData(event.currentTarget).entries()).map(
        ([key, value]) => [key, String(value).trim()]
      )
    );

    if (!data.nome || !data.cognome || !data.email) {
      setError("Compila tutti i campi obbligatori.");
      return;
    }

    sendingRef.current = true;
    setSending(true);
    setError("");

    try {

      const response = await fetch("/api/demo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || result?.success !== true) {

        setError(
          "Non siamo riusciti a inviare la richiesta. Riprova tra poco."
        );

        return;
      }

      setSuccess(true);

    } catch {

      setError(
        "Errore di connessione. Controlla la rete e riprova."
      );

    } finally {

      sendingRef.current = false;
      setSending(false);

    }
  }

  return (

    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={event => {
        event.preventDefault();
        close();
      }}
      className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-[620px] max-h-[92dvh] overflow-y-auto rounded-3xl border-0 bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/70 backdrop:backdrop-blur-sm"
    >

      <header className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-900 to-blue-900 px-6 py-5 text-white sm:px-7">

        <button
          type="button"
          aria-label="Chiudi richiesta demo"
          disabled={sending}
          onClick={close}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-xl transition hover:bg-white/20 disabled:opacity-40"
        >
          &times;
        </button>

        <div className="text-sm font-bold text-blue-300">
          MaconClub
        </div>

        <h2
          id={titleId}
          className="mt-3 pr-7 text-2xl font-extrabold tracking-tight sm:text-3xl"
        >
          {success ? "Richiesta ricevuta!" : "Richiedi una demo gratuita"}
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          {success
            ? "Grazie per il tuo interesse in MaconClub."
            : "Scopri come digitalizzare la gestione della tua ASD."}
        </p>

      </header>

      {success ? (

        <div className="px-8 py-12 text-center" role="status">

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 text-4xl text-emerald-600">
            &#10003;
          </div>

          <h3 className="mt-6 text-2xl font-bold text-slate-900">
            Grazie per la tua richiesta!
          </h3>

          <p className="mx-auto mt-3 max-w-sm leading-relaxed text-slate-600">
            Il team MaconClub ti contatter&agrave; per organizzare
            una presentazione del gestionale.
          </p>

          <button
            type="button"
            onClick={close}
            className="mt-7 rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Chiudi
          </button>

        </div>

      ) : (

        <form onSubmit={handleSubmit} className="p-4 sm:p-6">

          <fieldset disabled={sending} className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">

            {fields.map(field => (

              <label
                key={field.name}
                className={`block min-w-0 ${field.wide ? "sm:col-span-2" : ""}`}
              >

                <span className="mb-1.5 block text-sm font-semibold text-slate-700">
                  {field.label}
                  {field.required && (
                    <span className="ml-1 text-blue-600">*</span>
                  )}
                </span>

                <input
                  name={field.name}
                  type={field.type || "text"}
                  required={field.required}
                  autoComplete={field.autoComplete}
                  className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-base text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100 disabled:opacity-60"
                />

              </label>

            ))}

          </fieldset>

          <p className="mt-4 text-xs text-slate-500">
            * Campi obbligatori
          </p>

          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            Consulta la nostra{" "}
            <Link
              href="/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-600 hover:underline"
            >
              informativa privacy
            </Link>
            {" "}per conoscere le modalit&agrave; di trattamento dei dati.
          </p>

          {error && (

            <div
              role="alert"
              className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              {error}
            </div>

          )}

          <button
            type="submit"
            disabled={sending}
            className="mt-4 flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-5 py-3 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >

            {sending ? (
              <>
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                Invio in corso...
              </>
            ) : (
              <>Invia richiesta demo &rarr;</>
            )}

          </button>

        </form>

      )}

    </dialog>
  );
}