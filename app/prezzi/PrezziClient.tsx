"use client";

import React from "react";
import DemoModal from "@/components/DemoModal";

export default function PrezziClient() {
  const [showDemoForm, setShowDemoForm] = React.useState(false);

  return (
    <main className="bg-white text-gray-900">

      {/* HERO */}
      <section className="bg-blue-600 text-white py-20 px-6 text-center">
        <h1 className="text-4xl font-extrabold">
          Prezzi MaconClub
        </h1>

        <p className="mt-4 text-lg max-w-2xl mx-auto">
          Scegli il piano più adatto alla tua associazione sportiva.
          Tutte le funzionalità in un’unica piattaforma.
        </p>
      </section>

      {/* PRICING CARDS */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-6">

          {/* BASE */}
<div className="bg-white p-8 rounded-2xl shadow">
  <h3 className="text-xl font-bold text-blue-600">
    BASE
  </h3>

  <p className="mt-2 text-gray-600">
    Gestione sportiva essenziale
  </p>

  <p className="text-3xl font-extrabold mt-6">
    19€
    <span className="text-sm font-normal text-gray-500">
      /mese
    </span>
  </p>

  <ul className="mt-6 space-y-2 text-gray-700 text-sm">
    <li>✔ Atleti e gruppi</li>
    <li>✔ Allenatori</li>
    <li>✔ Genitori</li>
    <li>✔ Calendario allenamenti</li>
    <li>✔ Iscrizioni online</li>
    <li>✔ Documenti atleti</li>
    <li>✔ Gestione stagioni</li>
    <li>✔ Account utenti</li>
  </ul>
</div>

          {/* PLUS */}
<div className="bg-white p-8 rounded-2xl shadow border-2 border-blue-600">
  <h3 className="text-xl font-bold text-blue-600">
    PLUS
  </h3>

  <p className="mt-2 text-gray-600">
    Gestione sportiva ed economica
  </p>

  <p className="text-3xl font-extrabold mt-6">
    24€
    <span className="text-sm font-normal text-gray-500">
      /mese
    </span>
  </p>

  <ul className="mt-6 space-y-2 text-gray-700 text-sm">
    <li>✔ Tutto BASE</li>
    <li>✔ Presenze allenamenti</li>
    <li>✔ Sessioni allenamento</li>
    <li>✔ Situazione economica atleti</li>
    <li>✔ Gestione quote e rate</li>
    <li>✔ Tariffe</li>
    <li>✔ Pagamenti registrati</li>
    <li>✔ Ricevute</li>
  </ul>
</div>

          {/* PRO */}
<div className="bg-white p-8 rounded-2xl shadow">
  <h3 className="text-xl font-bold text-blue-600">
    PRO
  </h3>

  <p className="mt-2 text-gray-600">
    Comunicazione e coinvolgimento
  </p>

  <p className="text-3xl font-extrabold mt-6">
    29€
    <span className="text-sm font-normal text-gray-500">
      /mese
    </span>
  </p>

  <ul className="mt-6 space-y-2 text-gray-700 text-sm">
    <li>✔ Tutto PLUS</li>
    <li>✔ Bacheca comunicazioni</li>
    <li>✔ Convocazioni</li>
    <li>✔ Galleria foto</li>
    <li>✔ Notifiche push</li>
  </ul>
</div>

          {/* ENTERPRISE */}
<div className="bg-white p-8 rounded-2xl shadow">
  <h3 className="text-xl font-bold text-green-600">
    ENTERPRISE
  </h3>

  <p className="mt-2 text-gray-600">
    Gestione amministrativa completa
  </p>

  <p className="text-3xl font-extrabold mt-6">
    49€
    <span className="text-sm font-normal text-gray-500">
      /mese
    </span>
  </p>

    <ul className="mt-6 space-y-2 text-gray-700 text-sm">
    <li>✔ Tutto PRO</li>
    <li>✔ Prima nota contabile</li>
    <li>✔ Categorie contabili</li>
    <li>✔ Bilancio stagione</li>
    <li>✔ Rendiconto annuale</li>
    <li>✔ Libro soci</li>
    <li>✔ Verbali consiglio</li>
    <li>✔ Collaboratori e staff</li>
    <li>✔ Gestione compensi</li>
  </ul>
</div>

        </div>
      </section>

      
{/* ADD-ON */}
<section className="py-16 px-6 bg-white">
  <div className="max-w-5xl mx-auto">

    <h2 className="text-3xl font-bold text-center">
      Moduli aggiuntivi MaconClub
    </h2>

    <p className="mt-4 text-gray-600 text-center max-w-2xl mx-auto">
      Personalizza il tuo gestionale con servizi opzionali.
      I moduli aggiuntivi prevedono costi separati
      rispetto al piano di abbonamento MaconClub.
    </p>

    <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">

      {/* WHATSAPP */}
      <div className="border border-gray-200 rounded-2xl p-8 bg-white shadow-sm">

        <span className="text-sm font-semibold text-green-600">
  Disponibile per l'attivazione
</span>

        <h3 className="mt-3 text-2xl font-bold">
          WhatsApp Business
        </h3>

        <p className="mt-4 text-gray-600">
          Invia comunicazioni WhatsApp alle famiglie
          direttamente dal gestionale MaconClub.
          Un canale aggiuntivo per raggiungere
          rapidamente i genitori.
        </p>

        <p className="mt-6 text-3xl font-extrabold text-gray-900">
  19€
  <span className="text-sm font-normal text-gray-500">
    /mese
  </span>
</p>

<p className="mt-2 text-sm text-gray-600">
  Canone per l'utilizzo del modulo WhatsApp
  integrato in MaconClub.
</p>

<p className="mt-4 text-sm text-gray-600">
  Ogni società sportiva dovrà configurare
  un proprio metodo di pagamento per
  sostenere direttamente gli eventuali costi
  dei messaggi applicati da WhatsApp Business.
</p>

<p className="mt-4 text-xs text-gray-500">
  Servizio opzionale attivabile su richiesta.
  La società sportiva dovrà configurare
  il proprio account WhatsApp Business
  e un metodo di pagamento per gli eventuali
  costi dei messaggi, esclusi dal canone MaconClub.
</p>

      </div>

      {/* PAGAMENTI ONLINE */}
      <div className="border border-gray-200 rounded-2xl p-8 bg-white shadow-sm">

       <span className="text-sm font-semibold text-green-600">
  Disponibile per l'attivazione
</span>

        <h3 className="mt-3 text-2xl font-bold">
          Pagamenti Online
        </h3>

        <p className="mt-4 text-gray-600">
          Permetti ai genitori di pagare online
          le quote sportive attraverso PayPal,
          con aggiornamento automatico della
          situazione economica nel gestionale.
        </p>

        <p className="mt-6 text-3xl font-extrabold text-gray-900">
          10€
          <span className="text-sm font-normal text-gray-500">
            /mese
          </span>
        </p>

        <p className="mt-2 text-sm text-gray-600">
          Eventuali commissioni PayPal escluse.
        </p>

       <p className="mt-4 text-xs text-gray-500">
  Servizio opzionale attivabile su richiesta.
  La società sportiva deve collegare
  il proprio account PayPal Business.
</p>

      </div>

    </div>

  </div>
</section>


     

      {/* CTA */}
      <section className="py-20 text-center px-6">
        <h2 className="text-3xl font-bold">
          Vuoi vedere MaconClub in azione?
        </h2>

        <p className="mt-4 text-gray-600">
          Richiedi una demo gratuita della piattaforma.
        </p>

        <div className="mt-8 flex justify-center gap-4 flex-wrap">
          <button
  type="button"
  onClick={() => setShowDemoForm(true)}
  className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700"
>
  Richiedi una demo gratuita
</button>

          <a
  href="https://wa.me/393273213234"
  target="_blank"
  rel="noopener noreferrer"
  className="px-6 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700"
>
  WhatsApp
</a>
        </div>
      </section>

     
<DemoModal
  open={showDemoForm}
  onClose={() => setShowDemoForm(false)}
/>
    </main>
  );
}