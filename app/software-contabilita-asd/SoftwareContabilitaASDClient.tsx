//app/software-contabilita-asd/SoftwareContabilitaASDClient.tsx


"use client";

import React from "react";
import DemoModal from "@/components/DemoModal";
import MarketingPageHero from "@/components/MarketingPageHero";

export default function SoftwareContabilitaASDClient() {
  const [showDemoForm, setShowDemoForm] = React.useState(false);

  return (
    <main className="mc-commercial-page bg-white text-slate-900">

      {/* HERO */}
      <MarketingPageHero desktop="gestione-desktop" alt="Gestione economica e amministrativa MaconClub">

          <h1 className="text-3xl lg:text-4xl font-extrabold leading-tight tracking-tight text-white">
  Software per la contabilità delle ASD e associazioni sportive
</h1>

          <p className="mt-5 text-base leading-relaxed text-slate-300">
  La <strong>gestione economica e amministrativa delle ASD</strong>
  {" "}richiede organizzazione, precisione e strumenti affidabili.

  Con MaconClub puoi gestire pagamenti, rate e ricevute,
  organizzare le informazioni dei soci e controllare
  i movimenti economici della tua associazione sportiva.

  Le funzionalità avanzate, come la prima nota,
  sono disponibili nei piani dedicati,
  permettendo alla società di scegliere gli strumenti
  più adatti alle proprie esigenze.
</p>

          <div className="mt-8">
            <button
              onClick={() => setShowDemoForm(true)}
              className="px-6 py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold"
            >
              Richiedi una demo gratuita
            </button>
          </div>

        
      </MarketingPageHero>

      
{/* FUNZIONALITÀ CONTABILI */}
<section className="py-12 sm:py-16 px-6 bg-white">
  <div className="max-w-6xl mx-auto">

    <h2 className="text-3xl font-bold text-center">
      Gestione economica e contabile della tua ASD
    </h2>

    <p className="mt-6 text-lg text-gray-700 text-center max-w-3xl mx-auto">
      MaconClub integra strumenti per organizzare pagamenti,
      ricevute, soci e movimenti economici.
      Le funzionalità sono disponibili in base
      al piano di abbonamento scelto.
    </p>

    <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">

      {/* PAGAMENTI */}
      <div className="p-8 bg-blue-50 rounded-2xl border border-blue-100">
        <span className="text-xs font-bold text-blue-700">
          PIANO PLUS E SUPERIORI
        </span>

        <h3 className="mt-3 text-xl font-bold text-gray-900">
          💳 Gestione pagamenti e rate
        </h3>

        <p className="mt-4 text-gray-700">
          Registra i pagamenti degli atleti, controlla
          le scadenze e gestisci le quote attraverso
          un sistema centralizzato.
          Monitora gli importi versati e le somme
          ancora da incassare.
        </p>
      </div>

      {/* RICEVUTE */}
      <div className="p-8 bg-blue-50 rounded-2xl border border-blue-100">
        <span className="text-xs font-bold text-blue-700">
          PIANO PLUS E SUPERIORI
        </span>

        <h3 className="mt-3 text-xl font-bold text-gray-900">
          🧾 Ricevute in PDF
        </h3>

        <p className="mt-4 text-gray-700">
          Genera ricevute in formato PDF associate
          ai pagamenti registrati.
          Consulta lo storico delle ricevute
          e mantieni organizzata la documentazione
          economica degli atleti.
        </p>
      </div>

      {/* PRIMA NOTA */}
      <div className="p-8 bg-green-50 rounded-2xl border border-green-100">
        <span className="text-xs font-bold text-green-700">
          PIANO ENTERPRISE
        </span>

        <h3 className="mt-3 text-xl font-bold text-gray-900">
          📒 Prima nota
        </h3>

        <p className="mt-4 text-gray-700">
          Organizza entrate e uscite della società
          attraverso il modulo di prima nota.
          Consulta i movimenti economici
          e mantieni sotto controllo
          la situazione amministrativa.
        </p>
      </div>

      {/* LIBRO SOCI */}
      <div className="p-8 bg-gray-50 rounded-2xl border border-gray-200">
        <span className="text-xs font-bold text-gray-600">
          GESTIONE ASSOCIATIVA
        </span>

        <h3 className="mt-3 text-xl font-bold text-gray-900">
          📘 Libro soci digitale
        </h3>

        <p className="mt-4 text-gray-700">
          Organizza le informazioni dei soci,
          consulta lo storico delle iscrizioni
          e gestisci le registrazioni
          e le variazioni dello stato associativo.
        </p>
      </div>

    </div>

    <p className="mt-8 text-sm text-gray-500 text-center">
      Le funzionalità disponibili possono variare
      in base al piano sottoscritto
      e alla configurazione dell'organizzazione.
    </p>

  </div>
</section>


     {/* GESTIONE ECONOMICA ASD */}
<section className="py-12 sm:py-16 bg-gray-50 px-6">
  <div className="max-w-5xl mx-auto">

    <h2 className="text-3xl font-bold text-center">
      Come organizzare la gestione economica della tua ASD
    </h2>

    <p className="mt-6 text-lg text-gray-700 text-center max-w-3xl mx-auto">
      Dalla registrazione delle quote al controllo dei movimenti
      economici, MaconClub aiuta dirigenti e segreteria
      a mantenere una gestione amministrativa organizzata.
    </p>

    <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">

      <div className="bg-white p-7 rounded-2xl shadow-sm">
        <h3 className="text-lg font-bold text-blue-600">
          1. Registra i pagamenti
        </h3>
        <p className="mt-4 text-gray-700">
          Associa i versamenti agli atleti, consulta le rate
          e individua facilmente le scadenze ancora aperte.
        </p>
      </div>

      <div className="bg-white p-7 rounded-2xl shadow-sm">
        <h3 className="text-lg font-bold text-blue-600">
          2. Organizza le ricevute
        </h3>
        <p className="mt-4 text-gray-700">
          Genera le ricevute PDF dei pagamenti registrati
          e conserva uno storico consultabile
          delle operazioni effettuate.
        </p>
      </div>

      <div className="bg-white p-7 rounded-2xl shadow-sm">
        <h3 className="text-lg font-bold text-green-600">
          3. Controlla entrate e uscite
        </h3>
        <p className="mt-4 text-gray-700">
          Con il modulo Prima Nota del piano ENTERPRISE,
          organizza i movimenti economici e consulta
          la situazione amministrativa della società.
        </p>
      </div>

    </div>

    <p className="mt-8 text-sm text-gray-500 text-center">
      Pagamenti e ricevute sono disponibili dal piano PLUS.
      La Prima Nota è inclusa nel piano ENTERPRISE.
    </p>

  </div>
</section>

      {/* CTA */}
<section className="py-12 sm:py-16 bg-green-50 text-center px-6">
  <div className="max-w-3xl mx-auto">

    <h2 className="text-3xl sm:text-4xl font-extrabold">
      Semplifica la gestione economica della tua ASD
    </h2>

    <p className="mt-6 text-lg text-gray-700">
      Scopri come MaconClub può aiutarti a gestire
      pagamenti, ricevute e movimenti economici
      della tua associazione sportiva attraverso
      un'unica piattaforma digitale.
    </p>

    <div className="mt-8">
      <button
        onClick={() => setShowDemoForm(true)}
        className="px-8 py-4 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold text-lg transition"
      >
        Richiedi una demo gratuita
      </button>
    </div>

    <p className="mt-4 text-sm text-gray-500">
      Scopri i moduli amministrativi disponibili
      nei diversi piani MaconClub.
    </p>

  </div>
</section>
      {/* APPROFONDIMENTI SEO */}
<section className="py-12 sm:py-16 bg-gray-50 px-6">
  <div className="max-w-5xl mx-auto text-center">

    <h2 className="text-3xl font-bold">
      Approfondisci le funzionalità specifiche
    </h2>

    <p className="mt-6 text-lg text-gray-700">
      MaconClub è un software gestionale completo per associazioni sportive.
      Scopri nel dettaglio le aree dedicate alla gestione delle società sportive
      e alla contabilità delle ASD.
    </p>

    <div className="mt-10 grid md:grid-cols-2 gap-8 text-left">

      <div className="bg-white p-8 rounded-2xl shadow">
        <h3 className="text-xl font-bold text-blue-600">
          Gestionale per società sportiva
        </h3>
        <p className="mt-4 text-gray-700">
          Approfondisci le funzionalità dedicate alla gestione di atleti,
          allenamenti, presenze e comunicazioni digitali.
        </p>

        <a
          href="/gestionale-societa-sportiva"
          className="inline-block mt-6 text-blue-600 font-semibold underline hover:text-blue-800"
        >
          Scopri il gestionale per società sportive →
        </a>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow">
  <h3 className="text-xl font-bold text-green-600">
    Scopri tutti i moduli MaconClub
  </h3>

  <p className="mt-4 text-gray-700">
    Dalla gestione degli atleti alla contabilità:
    scopri tutte le funzionalità sportive,
    amministrative e organizzative disponibili
    nei diversi piani MaconClub.
  </p>

  <a
    href="/software-gestionale-asd"
    className="inline-block mt-6 text-green-600 font-semibold underline hover:text-green-800"
  >
    Scopri il software gestionale completo →
  </a>
</div>

    </div>
  </div>
</section>



      <DemoModal
        open={showDemoForm}
        onClose={() => setShowDemoForm(false)}
      />

    </main>
  );
}