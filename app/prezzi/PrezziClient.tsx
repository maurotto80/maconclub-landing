"use client";

import React from "react";
import DemoModal from "@/components/DemoModal";
import { FiCheck, FiMinus, FiArrowRight } from "react-icons/fi";
import { FaWhatsapp, FaPaypal } from "react-icons/fa";

const plans = [
  {
    name: "BASE",
    price: 19,
    description: "Gestione sportiva essenziale",
    features: [
      "Atleti e gruppi",
      "Allenatori",
      "Genitori",
      "Calendario allenamenti",
      "Iscrizioni online",
      "Documenti atleti",
      "Gestione stagioni",
      "Account utenti",
    ],
  },
  {
    name: "PLUS",
    price: 24,
    description: "Gestione sportiva ed economica",
    features: [
      "Presenze allenamenti",
      "Sessioni allenamento",
      "Situazione economica atleti",
      "Gestione quote e rate",
      "Tariffe",
      "Pagamenti registrati",
      "Ricevute",
    ],
  },
  {
    name: "PRO",
    price: 29,
    description: "Comunicazione e coinvolgimento",
    features: [
      "Bacheca comunicazioni",
      "Convocazioni",
      "Galleria foto",
      "Notifiche push",
    ],
  },
  {
    name: "ENTERPRISE",
    price: 49,
    description: "Gestione amministrativa completa",
    features: [
      "Prima nota contabile",
      "Categorie contabili",
      "Bilancio stagione",
      "Rendiconto annuale",
      "Libro soci",
      "Verbali consiglio",
      "Collaboratori e staff",
      "Gestione compensi",
    ],
  },
];

const groups = [
  "Gestione sportiva",
  "Gestione economica",
  "Comunicazione",
  "Amministrazione e contabilità",
];

export default function PrezziClient() {
  const [demoOpen, setDemoOpen] = React.useState(false);
  const [selectedPlan, setSelectedPlan] = React.useState(1);

  const openDemo = () => setDemoOpen(true);

  return (
    <main className="bg-white text-slate-900">

      {/* HERO */}
      <section className="bg-[#0b1930] px-5 pb-24 pt-10 text-center text-white sm:pb-32 sm:pt-20">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          Prezzi MaconClub
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
          Scegli il piano più adatto alla tua associazione
          sportiva. Tutte le funzionalità in un&apos;unica
          piattaforma.
        </p>
      </section>

      {/* ABBONAMENTI */}
      <section className="bg-[#f5f8fc] px-5 pb-16 sm:px-8">
        <div className="relative -top-12 mx-auto grid sm:-top-16 max-w-7xl gap-5 sm:grid-cols-2 xl:grid-cols-4">

          {plans.map((plan, index) => {
            const featured = plan.name === "PLUS";

            return (
              <article
                key={plan.name}
                className={`flex flex-col rounded-2xl border bg-white p-5 shadow-lg sm:p-6 transition duration-300 hover:-translate-y-1 ${
                  featured
                    ? "border-2 border-blue-600"
                    : "border-slate-200"
                }`}
              >
                <h2 className={`text-xl font-extrabold ${
                  plan.name === "ENTERPRISE"
                    ? "text-emerald-700"
                    : "text-blue-600"
                }`}>
                  {plan.name}
                </h2>

                <p className="mt-2 text-sm text-slate-600 sm:mt-3 sm:min-h-12">
                  {plan.description}
                </p>

                <div className="mt-3 sm:mt-5">
                  <span className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                    {plan.price}€
                  </span>
                  <span className="ml-1 text-sm text-slate-500">
                    /mese
                  </span>
                </div>

                <button
                  type="button"
                  onClick={openDemo}
                  className={`mt-5 w-full rounded-xl sm:mt-7 px-4 py-3 text-sm font-bold transition ${
                    featured
                      ? "bg-blue-600 text-white hover:bg-blue-700"
                      : "border border-slate-200 bg-slate-50 text-slate-900 hover:bg-blue-50"
                  }`}
                >
                  Richiedi demo
                </button>

                <div className="mt-5 flex-1 border-t border-slate-200 pt-4 sm:mt-7 sm:pt-6">

                  {index > 0 && (
                    <p className="mb-4 flex items-center gap-2 text-sm font-bold text-blue-600">
                      <FiCheck />
                      Tutto {plans[index - 1].name}, più:
                    </p>
                  )}

                  <ul className="space-y-2.5 sm:space-y-3">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm leading-relaxed text-slate-700"
                      >
                        <FiCheck className="mt-0.5 shrink-0 text-emerald-600" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        <div className="-mt-7 text-center">
          <a
            href="#confronto"
            className="inline-flex items-center gap-2 font-semibold text-blue-600"
          >
            Confronta tutte le funzionalità <FiArrowRight />
          </a>
        </div>
      </section>

      {/* CONFRONTO */}
      <section id="confronto" className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20">

        <div className="mx-auto max-w-7xl">

          <div className="mb-9">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Confronta i piani MaconClub
            </h2>
            <p className="mt-3 text-slate-600">
              Scopri quali funzionalità sono comprese
              in ogni abbonamento.
            </p>
          </div>

          <div className="md:hidden">

            <div className="grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-2">

              {plans.map((plan, index) => (

                <button
                  key={plan.name}
                  type="button"
                  aria-pressed={selectedPlan === index}
                  onClick={() => setSelectedPlan(index)}
                  className={`rounded-xl px-2 py-3 text-xs font-bold transition ${
                    selectedPlan === index
                      ? "bg-blue-600 text-white shadow"
                      : "bg-white text-slate-600"
                  }`}
                >
                  {plan.name}
                </button>

              ))}

            </div>

            <div
              aria-live="polite"
              className="mt-4 rounded-2xl bg-[#0b1930] p-5 text-white"
            >

              <p className="text-sm font-bold text-sky-300">
                Piano {plans[selectedPlan].name}
              </p>

              <div className="mt-2">
                <span className="text-4xl font-extrabold">
                  {plans[selectedPlan].price}&euro;
                </span>
                <span className="ml-1 text-sm text-slate-300">
                  /mese
                </span>
              </div>

              <p className="mt-2 text-sm text-slate-300">
                {plans[selectedPlan].description}
              </p>

              <button
                type="button"
                onClick={openDemo}
                className="mt-4 w-full rounded-xl bg-blue-600 py-3 text-sm font-bold text-white"
              >
                Richiedi demo
              </button>

            </div>

            <div className="mt-4 space-y-3">

              {plans.map((plan, groupIndex) => (

                <details
                  key={plan.name}
                  open={groupIndex === 0}
                  className="group overflow-hidden rounded-xl border border-slate-200 bg-white"
                >

                  <summary className="flex cursor-pointer list-none items-center justify-between gap-2 bg-blue-50 px-4 py-4 text-sm font-bold text-blue-800">

                    {groups[groupIndex]}

                    <span className="flex shrink-0 items-center gap-2">

                      <span className="rounded-full bg-white px-2.5 py-1 text-xs">
                        {selectedPlan >= groupIndex
                          ? plan.features.length
                          : 0}/{plan.features.length}
                      </span>

                      <span className="transition-transform group-open:rotate-90">
                        &rsaquo;
                      </span>

                    </span>

                  </summary>

                  <ul className="divide-y divide-slate-100">

                    {plan.features.map(feature => (

                      <li
                        key={feature}
                        className="flex items-center justify-between gap-3 px-4 py-3 text-sm text-slate-700"
                      >

                        <span>{feature}</span>

                        {selectedPlan >= groupIndex ? (
                          <>
                            <FiCheck aria-hidden="true" className="shrink-0 text-xl text-emerald-600" />
                            <span className="sr-only">Incluso</span>
                          </>
                        ) : (
                          <>
                            <FiMinus aria-hidden="true" className="shrink-0 text-slate-400" />
                            <span className="sr-only">Non incluso</span>
                          </>
                        )}

                      </li>

                    ))}

                  </ul>

                </details>

              ))}

            </div>

          </div>

          <div
            className="hidden overflow-x-auto rounded-2xl border border-slate-200 md:block"
            tabIndex={0}
            aria-label="Confronto abbonamenti MaconClub"
          >
            <table className="w-full min-w-[690px] border-collapse text-sm">

              <thead>
                <tr className="bg-[#0b1930] text-white">
                  <th scope="col" className="px-5 py-5 text-left">
                    Funzionalità
                  </th>

                  {plans.map((plan) => (
                    <th
                      key={plan.name}
                      scope="col"
                      className="px-4 py-5 text-center"
                    >
                      {plan.name}
                      <span className="mt-1 block font-normal text-slate-300">
                        {plan.price}€/mese
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {plans.map((plan, groupIndex) => (
                  <React.Fragment key={plan.name}>

                    <tr className="bg-blue-50">
                      <th
                        colSpan={5}
                        className="px-5 py-4 text-left font-bold text-blue-800"
                      >
                        {groups[groupIndex]}
                      </th>
                    </tr>

                    {plan.features.map((feature) => (
                      <tr
                        key={feature}
                        className="border-t border-slate-100 hover:bg-slate-50"
                      >
                        <th
                          scope="row"
                          className="px-5 py-3 text-left font-medium text-slate-700"
                        >
                          {feature}
                        </th>

                        {plans.map((item, index) => (
                          <td
                            key={item.name}
                            className="px-4 py-3 text-center"
                          >
                            {index >= groupIndex ? (
                              <FiCheck
                                aria-label="Incluso"
                                className="mx-auto text-xl text-emerald-600"
                              />
                            ) : (
                              <FiMinus
                                aria-label="Non incluso"
                                className="mx-auto text-slate-300"
                              />
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* MODULI AGGIUNTIVI */}
      <section className="bg-[#f5f8fc] px-5 py-16 sm:px-8 sm:py-20">

        <div className="mx-auto max-w-7xl">

          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Personalizza il tuo gestionale
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Estendi il tuo abbonamento con i moduli
            aggiuntivi MaconClub.
          </p>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">

            <article className="flex flex-col rounded-3xl border border-emerald-200 bg-white p-7 shadow-sm sm:p-9">

              <FaWhatsapp
                size={38}
                className="text-emerald-600"
              />

              <h3 className="mt-5 text-2xl font-extrabold">
                WhatsApp Business
              </h3>

              <p className="mt-4 leading-relaxed text-slate-600">
                Comunica con le famiglie direttamente
                da MaconClub.
              </p>

              <div className="mt-6">
                <span className="text-4xl font-extrabold">19€</span>
                <span className="ml-1 text-sm text-slate-500">/mese</span>
              </div>

              <ul className="mt-7 flex-1 space-y-3 text-sm text-slate-700">
                {[
                  "Comunicazioni manuali",
                  "Convocazioni e aggiornamenti",
                  "Promemoria quote",
                  "Scadenze certificati medici",
                  "Avvisi iscrizioni e ritiro kit",
                  "Storico e stato dei messaggi",
                  "Gestione consensi",
                ].map((text) => (
                  <li key={text} className="flex items-center gap-2">
                    <FiCheck className="shrink-0 text-emerald-600" />
                    {text}
                  </li>
                ))}
              </ul>

              <p className="mt-7 border-t border-slate-200 pt-5 text-sm leading-relaxed text-slate-500">
                Servizio opzionale attivabile su richiesta.
                È necessario configurare un account WhatsApp
                Business e un metodo di pagamento per gli
                eventuali costi dei messaggi, esclusi dal canone.
              </p>

              <button
                type="button"
                onClick={openDemo}
                className="mt-6 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
              >
                Richiedi informazioni
              </button>
            
              <a
                href="/whatsapp-business"
                className="mt-5 inline-flex font-semibold text-blue-600 hover:underline"
              >
                Scopri il modulo WhatsApp →
              </a>
</article>

            <article className="flex flex-col rounded-3xl border border-blue-200 bg-white p-7 shadow-sm sm:p-9">

              <FaPaypal size={38} className="text-blue-700" />

              <h3 className="mt-5 text-2xl font-extrabold">
                Pagamenti online con PayPal
              </h3>

              <p className="mt-4 leading-relaxed text-slate-600">
                Consenti ai genitori di pagare le quote
                sportive direttamente online.
              </p>

              <div className="mt-6">
                <span className="text-4xl font-extrabold">10€</span>
                <span className="ml-1 text-sm text-slate-500">/mese</span>
              </div>

              <ul className="mt-7 flex-1 space-y-3 text-sm text-slate-700">
                {[
                  "Pagamento online delle quote sportive",
                  "Integrazione con l'area genitori",
                  "Aggiornamento automatico della situazione economica",
                  "Incasso sul conto PayPal della società",
                ].map((text) => (
                  <li key={text} className="flex items-start gap-2">
                    <FiCheck className="mt-0.5 shrink-0 text-emerald-600" />
                    {text}
                  </li>
                ))}
              </ul>

              <p className="mt-7 border-t border-slate-200 pt-5 text-sm leading-relaxed text-slate-500">
                Servizio opzionale attivabile su richiesta.
                La società deve collegare il proprio account
                PayPal Business. Eventuali commissioni PayPal
                escluse dal canone.
              </p>

              <button
                type="button"
                onClick={openDemo}
                className="mt-6 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
              >
                Richiedi informazioni
              </button>
            
              <a
                href="/pagamenti-online-paypal"
                className="mt-5 inline-flex font-semibold text-blue-600 hover:underline"
              >
                Scopri i pagamenti online →
              </a>
</article>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0b1930] px-5 py-16 text-center text-white">

        <h2 className="text-3xl font-extrabold">
          Qual è il piano giusto per la tua ASD?
        </h2>

        <p className="mt-4 text-slate-300">
          Richiedi una demo gratuita e scopri MaconClub.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">

          <button
            type="button"
            onClick={openDemo}
            className="rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white hover:bg-blue-500"
          >
            Richiedi demo gratuita
          </button>

          <a
            href="https://wa.me/393273213234"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-6 py-4 font-semibold hover:bg-white/10"
          >
            <FaWhatsapp size={22} />
            Contattaci
          </a>

        </div>
      </section>

      <DemoModal
        open={demoOpen}
        onClose={() => setDemoOpen(false)}
      />
    </main>
  );
}