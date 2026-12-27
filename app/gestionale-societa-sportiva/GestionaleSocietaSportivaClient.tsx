//app/gestionale-societa-sportiva/GestionaleSocietaSportivaClient.tsx

"use client";

import React from "react";
import DemoModal from "@/components/DemoModal";
import MarketingPageHero from "@/components/MarketingPageHero";

export default function GestionaleSocietaSportivaClient() {
  const [showDemoForm, setShowDemoForm] = React.useState(false);

  return (
    <main className="mc-commercial-page bg-white text-slate-900">

      {/* HERO */}
      <MarketingPageHero desktop="dashboard-desktop" mobile="sport-mobile" alt="Gestione atleti e gruppi sportivi">

          <h1 className="text-3xl lg:text-4xl font-extrabold leading-tight tracking-tight text-white">
  Gestionale per società sportive: organizza atleti, squadre e staff tecnico
</h1>

          <p className="mt-5 text-base leading-relaxed text-slate-300">
Un <strong>gestionale per società sportive</strong> permette di
organizzare atleti, squadre, staff tecnico e allenamenti
in modo digitale. Con MaconClub puoi gestire iscrizioni,
presenze, convocazioni e comunicazioni interne
senza fogli Excel o sistemi separati.
</p>

          <div className="mt-8">
            <button
              onClick={() => setShowDemoForm(true)}
              className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold"
            >
              Richiedi una demo gratuita
            </button>
          </div>

        
      </MarketingPageHero>

      

      {/* GESTIONE ATLETI */}
      <section className="py-12 sm:py-16 px-6">
        <div className="max-w-4xl mx-auto">

          <h2 className="text-3xl font-bold text-center">
            Organizzazione di squadre e staff tecnico
          </h2>

          <p className="mt-6 text-lg text-gray-700">
            Organizza squadre, categorie e staff tecnico.
            Monitora stato documenti, certificati medici,
            presenze agli allenamenti e partecipazione alle gare.
          </p>

        </div>
      </section>

     {/* ISCRIZIONI */}
<section className="py-12 sm:py-16 bg-gray-50 px-6">
  <div className="max-w-4xl mx-auto">

    <h2 className="text-3xl font-bold text-center">
      Iscrizioni online e gestione documenti degli atleti
    </h2>

    <p className="mt-6 text-lg text-gray-700">
      Digitalizza le iscrizioni alla tua società sportiva
      attraverso moduli online dedicati alle famiglie.
      Raccogli i dati anagrafici degli atleti e dei genitori,
      gestisci le richieste di iscrizione e organizza
      la documentazione in un unico archivio digitale.
    </p>

    <p className="mt-4 text-gray-700">
      MaconClub permette inoltre di registrare il numero
      di tesseramento degli atleti, controllare i documenti
      caricati e consultare le informazioni direttamente
      dal profilo di ogni atleta.
    </p>

  </div>
</section>

      {/* STAFF */}
      <section className="py-12 sm:py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto">

          <h2 className="text-3xl font-bold text-center">
            Gestione allenatori e staff tecnico
          </h2>

          <p className="mt-6 text-lg text-gray-700">
            Assegna ruoli e permessi, monitora attività e
            coordina allenatori, preparatori e collaboratori
            all’interno di un unico sistema.
          </p>

        </div>
      </section>

      {/* CALENDARIO E CONVOCAZIONI */}
<section className="py-12 sm:py-16 bg-gray-50 px-6">
  <div className="max-w-4xl mx-auto">

    <h2 className="text-3xl font-bold text-center">
      Calendario allenamenti, convocazioni e distinte gara
    </h2>

    <p className="mt-6 text-lg text-gray-700">
      Organizza allenamenti, partite ed eventi sportivi
      attraverso un calendario digitale centralizzato.
      Allenatori e dirigenti possono gestire le attività
      dei gruppi, consultare le presenze e organizzare
      le convocazioni direttamente da MaconClub.
    </p>

    <p className="mt-4 text-gray-700">
      Le convocazioni permettono di selezionare gli atleti,
      comunicare luogo e orari degli incontri e inviare
      notifiche alle famiglie attraverso l'app.
    </p>

    <h3 className="mt-10 text-xl font-bold text-blue-600">
      Distinta gara in PDF
    </h3>

    <p className="mt-4 text-gray-700">
      Per le partite, MaconClub permette di preparare
      una distinta gara con elenco dei giocatori convocati,
      numero di maglia, data di nascita e numero
      di tesseramento.
    </p>

    <p className="mt-4 text-gray-700">
      È possibile modificare i numeri di maglia,
      organizzare l'ordine dei giocatori e generare
      una distinta in formato PDF pronta per la stampa.
    </p>

    <p className="mt-6 text-sm text-gray-500">
      Le funzionalità di convocazione e distinta gara
      sono disponibili nei piani che includono
      il modulo Convocazioni.
    </p>

  </div>
</section>

      {/* AREA GENITORI */}
<section className="py-12 sm:py-16 px-6 bg-white">
  <div className="max-w-4xl mx-auto">

    <h2 className="text-3xl font-bold text-center">
      Area genitori e comunicazioni digitali
    </h2>

    <p className="mt-6 text-lg text-gray-700">
      MaconClub mette a disposizione delle famiglie
      un'area riservata, accessibile tramite app,
      per consultare le informazioni sportive
      dei propri figli e ricevere aggiornamenti
      dalla società.
    </p>

    <h3 className="mt-10 text-xl font-bold text-blue-600">
      Tutte le informazioni in un'unica app
    </h3>

    <ul className="mt-5 space-y-3 text-gray-700 text-lg">
      <li>• Calendario degli allenamenti e delle partite</li>
      <li>• Convocazioni e conferma della partecipazione</li>
      <li>• Comunicazioni ufficiali della società sportiva</li>
      <li>• Notifiche push per gli aggiornamenti importanti</li>
      <li>• Consultazione di documenti e informazioni dell'atleta</li>
      <li>• Situazione dei pagamenti e ricevute, se abilitata</li>
    </ul>

    <p className="mt-6 text-gray-700">
      Allenatori e dirigenti possono comunicare
      direttamente con le famiglie attraverso
      gli strumenti integrati nel gestionale,
      riducendo messaggi dispersi e informazioni
      difficili da recuperare.
    </p>

    <p className="mt-4 text-sm text-gray-500">
      Alcune funzionalità sono disponibili in base
      al piano MaconClub sottoscritto e alle
      impostazioni della società sportiva.
    </p>

  </div>
</section>

      {/* VANTAGGI PER LA SOCIETÀ SPORTIVA */}
<section className="py-12 sm:py-16 bg-gray-50 px-6">
  <div className="max-w-6xl mx-auto">

    <h2 className="text-3xl font-bold text-center">
      Un gestionale sportivo utile a tutta la società
    </h2>

    <p className="mt-6 text-lg text-gray-700 text-center max-w-3xl mx-auto">
      MaconClub semplifica il lavoro quotidiano di dirigenti,
      allenatori e famiglie, mettendo a disposizione
      strumenti dedicati alle diverse esigenze del club.
    </p>

    <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">

      {/* DIRIGENTI */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-xl font-bold text-blue-600">
          Dirigenti e segreteria
        </h3>

        <p className="mt-4 text-gray-700">
          Gestiscono anagrafiche, iscrizioni, documentazione
          e organizzazione dei gruppi sportivi da un unico
          pannello, mantenendo le informazioni aggiornate.
        </p>
      </div>

      {/* ALLENATORI */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-xl font-bold text-blue-600">
          Allenatori
        </h3>

        <p className="mt-4 text-gray-700">
          Consultano gli atleti dei propri gruppi,
          organizzano gli allenamenti, registrano
          le presenze e gestiscono le convocazioni
          secondo le autorizzazioni disponibili.
        </p>
      </div>

      {/* GENITORI */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-xl font-bold text-blue-600">
          Genitori e famiglie
        </h3>

        <p className="mt-4 text-gray-700">
          Ricevono comunicazioni, consultano gli
          appuntamenti sportivi e seguono le attività
          dei propri figli attraverso l'area riservata.
        </p>
      </div>

    </div>

  </div>
</section>

      {/* CTA */}
<section className="py-12 sm:py-16 text-center px-6 bg-blue-50">
  <div className="max-w-3xl mx-auto">

    <h2 className="text-3xl sm:text-4xl font-extrabold">
      Semplifica la gestione della tua società sportiva
    </h2>

    <p className="mt-6 text-lg text-gray-700">
      Scopri come MaconClub può aiutarti a organizzare
      atleti, allenatori, convocazioni e comunicazioni
      in un'unica piattaforma digitale.
    </p>

    <div className="mt-8">
      <button
        onClick={() => setShowDemoForm(true)}
        className="px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg transition"
      >
        Richiedi una demo gratuita
      </button>
    </div>

    <p className="mt-4 text-sm text-gray-500">
      Scopri le funzionalità più adatte alla tua società sportiva.
    </p>

  </div>
</section>

      {/* LINKING SEO */}
      <section className="py-12 sm:py-16 bg-gray-50 px-6">
        <div className="max-w-5xl mx-auto text-center">

          <h2 className="text-3xl font-bold">
            Scopri anche le altre funzionalità
          </h2>

          <div className="mt-10 grid md:grid-cols-2 gap-8 text-left">

            <div className="bg-white p-8 rounded-2xl shadow">
              <h3 className="text-xl font-bold text-blue-600">
                Software gestionale per ASD
              </h3>
              <a
                href="/software-gestionale-asd"
                className="inline-block mt-6 text-blue-600 font-semibold underline"
              >
                Vai al gestionale completo →
              </a>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow">
              <h3 className="text-xl font-bold text-green-600">
                Software contabilità ASD
              </h3>
              <a
                href="/software-contabilita-asd"
                className="inline-block mt-6 text-green-600 font-semibold underline"
              >
                Vai al software contabilità →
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