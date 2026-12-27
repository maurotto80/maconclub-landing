"use client";

import React from "react";
import Link from "next/link";
import DemoModal from "@/components/DemoModal";
import { FaWhatsapp, FaPaypal } from "react-icons/fa";
import { FiCheck, FiArrowRight } from "react-icons/fi";

const modules = {
  whatsapp: {
    title: "WhatsApp Business per ASD e società sportive",
    description: "Comunica con le famiglie direttamente da MaconClub. Automatizza gli avvisi della tua società sportiva e organizza le comunicazioni in un unico sistema.",
    price: 19,
    image: "/showcase/whatsapp-mobile.webp",
    icon: FaWhatsapp,
    color: "text-emerald-400",
    features: [
      "Convocazioni, aggiornamenti e annullamenti",
      "Promemoria delle quote sportive",
      "Promemoria dei certificati medici",
      "Conferme delle iscrizioni",
      "Avvisi per il ritiro del kit",
      "Invio di comunicazioni manuali",
      "Storico e stato dei messaggi",
      "Gestione dei consensi delle famiglie",
    ],
    steps: [
      {
        title: "Collega WhatsApp Business",
        description: "Configura il collegamento del tuo account WhatsApp Business.",
      },
      {
        title: "Configura le comunicazioni",
        description: "Gestisci i consensi e scegli le automazioni da attivare.",
      },
      {
        title: "Comunica con le famiglie",
        description: "Invia comunicazioni e monitora lo stato dei messaggi dal gestionale.",
      },
    ],
    terms: "Il canone del modulo è di 19€/mese. Gli eventuali costi dei messaggi WhatsApp Business sono esclusi e sostenuti direttamente dalla società sportiva.",
    relatedHref: "/pagamenti-online-paypal",
    relatedLabel: "Scopri anche i pagamenti online",
  },
  paypal: {
    title: "Pagamenti online con PayPal per ASD",
    description: "Permetti alle famiglie di pagare le quote sportive direttamente dall'app MaconClub, semplificando la gestione degli incassi della tua società.",
    price: 10,
    image: "/showcase/paypal-mobile.webp",
    icon: FaPaypal,
    color: "text-sky-300",
    features: [
      "Pagamento online delle quote sportive",
      "Accesso dal profilo genitore",
      "Visualizzazione degli importi da saldare",
      "Integrazione con le rate dell'atleta",
      "Aggiornamento della situazione economica",
      "Incassi sul conto PayPal della società",
    ],
    steps: [
      {
        title: "Collega PayPal Business",
        description: "Configura il collegamento del conto PayPal della tua società.",
      },
      {
        title: "Attiva il servizio",
        description: "Abilita il modulo dei pagamenti online MaconClub.",
      },
      {
        title: "Ricevi i pagamenti",
        description: "Le famiglie accedono alle quote e possono effettuare i pagamenti online.",
      },
    ],
    terms: "Il canone del modulo è di 10€/mese. È necessario collegare il proprio account PayPal Business. Le eventuali commissioni PayPal sono escluse dal canone.",
    relatedHref: "/whatsapp-business",
    relatedLabel: "Scopri anche il modulo WhatsApp",
  },
};

export default function AddonLanding({
  mode,
}: {
  mode: "whatsapp" | "paypal";
}) {
  const item = modules[mode];
  const Icon = item.icon;
  const [demoOpen, setDemoOpen] = React.useState(false);

  return (
    <main className="bg-white text-slate-900">

      <section className="relative overflow-hidden bg-[#0b1930] text-white">

        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-600/25 blur-[100px]" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-6 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1.25fr_0.75fr]">

          <div>
            <Icon size={42} className={item.color} />

            <h1 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              {item.title}
            </h1>

            <p className="mt-5 text-lg leading-relaxed text-slate-300">
              {item.description}
            </p>

            <div className="mt-7 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold">
                {item.price}€
              </span>
              <span className="text-slate-300">/mese</span>
            </div>

            <p className="mt-2 text-sm text-slate-400">
              Modulo aggiuntivo MaconClub
            </p>

            <button
              type="button"
              onClick={() => setDemoOpen(true)}
              className="mt-7 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white hover:bg-blue-500"
            >
              Richiedi informazioni
              <FiArrowRight />
            </button>
          </div>

          <figure className="relative mx-auto max-w-[220px]">

            <div className="overflow-hidden rounded-[26px] border-[7px] border-slate-700 bg-slate-800 p-1 shadow-2xl">
              <img
                src={item.image}
                width={943}
                height={2048}
                alt={`Anteprima ${item.title}`}
                className="h-auto w-full rounded-[18px]"
              />
            </div>

            {mode === "paypal" && (
              <figcaption className="mt-3 text-center text-xs text-slate-300">
                Ambiente dimostrativo
              </figcaption>
            )}

          </figure>
        </div>
      </section>

      <section className="px-6 py-14 sm:px-8 sm:py-20">

        <div className="mx-auto max-w-6xl">

          <h2 className="text-3xl font-extrabold tracking-tight">
            Tutte le funzionalità del modulo
          </h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">

            {item.features.map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-300 hover:bg-blue-50/40"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <FiCheck size={23} />
                </div>

                <span className="font-medium text-slate-800">
                  {feature}
                </span>
              </div>
            ))}

          </div>
        </div>
      </section>

      <section className="bg-[#f5f8fc] px-6 py-14 sm:px-8">

        <div className="mx-auto max-w-6xl">

          <h2 className="text-3xl font-extrabold tracking-tight">
            Come funziona
          </h2>

          <div className="mt-8 grid gap-5 md:grid-cols-3">

            {item.steps.map((step, index) => (
              <article
                key={step.title}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
                  {index + 1}
                </div>

                <h3 className="mt-5 text-xl font-bold">
                  {step.title}
                </h3>

                <p className="mt-3 leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </article>
            ))}

          </div>
        </div>
      </section>

      <section className="px-6 py-14 sm:px-8">

        <div className="mx-auto max-w-6xl rounded-3xl border border-slate-200 p-7 sm:p-10">

          <h2 className="text-2xl font-extrabold">
            Costi e attivazione
          </h2>

          <p className="mt-4 max-w-3xl leading-relaxed text-slate-600">
            {item.terms}
          </p>

          <p className="mt-3 text-sm text-slate-500">
            Servizio opzionale attivabile su richiesta.
          </p>

          <Link
            href="/prezzi"
            className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-600"
          >
            Scopri tutti i piani <FiArrowRight />
          </Link>
        </div>
      </section>

      <section className="bg-blue-50 px-6 py-14 text-center">

        <h2 className="text-3xl font-extrabold">
          Scopri MaconClub in azione
        </h2>

        <div className="mt-6 flex flex-wrap justify-center gap-4">

          <button
            type="button"
            onClick={() => setDemoOpen(true)}
            className="rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white hover:bg-blue-700"
          >
            Richiedi una demo gratuita
          </button>

          <Link
            href={item.relatedHref}
            className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-6 py-4 font-semibold text-blue-600"
          >
            {item.relatedLabel} <FiArrowRight />
          </Link>

        </div>
      </section>

      <DemoModal
        open={demoOpen}
        onClose={() => setDemoOpen(false)}
      />
    </main>
  );
}