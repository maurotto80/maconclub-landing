//app/software-gestionale-asd/SoftwareGestionaleASDClient.tsx
"use client";

import React from "react";
import DemoModal from "@/components/DemoModal";
import MarketingPageHero from "@/components/MarketingPageHero";

export default function SoftwareGestionaleASDClient() {
  const [showDemoForm, setShowDemoForm] = React.useState(false);

  return (
    <>
      <main className="mc-commercial-page bg-white text-slate-900">

      {/* HERO SEO */}
      <MarketingPageHero desktop="dashboard-desktop" mobile="sport-mobile" alt="Software gestionale MaconClub">

          <h1 className="text-3xl lg:text-4xl font-extrabold leading-tight tracking-tight text-white">
Software gestionale per ASD e società sportive: piattaforma completa per la gestione sportiva
</h1>

<p className="mt-4 text-sm text-slate-300">
Software gestionale cloud per associazioni sportive dilettantistiche
e società sportive.
</p>

          <p className="mt-5 text-base leading-relaxed text-slate-300">
            Se gestisci un’associazione sportiva dilettantistica e stai ancora
            usando Excel, fogli cartacei o software separati, stai perdendo tempo
            e controllo. MaconClub è il gestionale completo per ASD che unisce
            gestione sportiva e amministrativa in un’unica piattaforma.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row justify-start gap-4">
           <button
  onClick={() => setShowDemoForm(true)}
  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold"
>
  Richiedi una demo gratuita
</button>

            <a
  href="https://wa.me/393273213234"
  target="_blank"
  rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold text-center"
            >
              Parla con noi su WhatsApp
            </a>
          </div>

        
      </MarketingPageHero>

      {/* PERCHÉ SCEGLIERE */}
      <section className="py-12 sm:py-16 px-6">
        <div className="max-w-6xl mx-auto">

          <h2 className="text-3xl font-bold text-center">
            Il gestionale completo per società sportive
          </h2>

          <div className="mt-12 grid md:grid-cols-2 gap-10">

            <div>
              <h3 className="text-xl font-bold text-blue-600">
                ⚽ Gestione sportiva professionale
              </h3>
              <ul className="mt-4 space-y-3 text-gray-700">
                <li>• Gestione atleti, gruppi e allenatori</li>
                <li>• Calendari allenamenti e partite</li>
                <li>• Convocazioni digitali</li>
                <li>• Presenze e notifiche push</li>
                <li>• Documenti atleta sempre disponibili</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold text-green-600">
                📊 Gestione amministrativa e fiscale integrata
              </h3>
              <ul className="mt-4 space-y-3 text-gray-700">
                <li>• Pagamenti rateizzati</li>
                <li>• Ricevute fiscali automatiche PDF</li>
                <li>• Libro soci digitale</li>
                <li>• Prima nota automatica</li>
                <li>• Bilancio stagionale e rendiconto annuale</li>
              </ul>
            </div>

          </div>

        </div>
      </section>

      {/* PROBLEMA VS SOLUZIONE */}
      <section className="py-12 sm:py-16 bg-gray-50 px-6">
        <div className="max-w-4xl mx-auto text-center">

          <h2 className="text-3xl font-bold">
            Basta software separati. Basta caos.
          </h2>

          <p className="mt-6 text-lg text-gray-700">
            Molte ASD utilizzano un programma per la gestione sportiva,
            un altro per la contabilità, Excel per i soci e WhatsApp
            per comunicare. Questo significa errori, dati duplicati
            e perdita di tempo.
          </p>

          <p className="mt-4 text-lg font-semibold text-blue-600">
            MaconClub unisce tutto in un unico ecosistema digitale.
          </p>

        </div>
      </section>

      {/* A CHI È RIVOLTO */}
      <section className="py-12 sm:py-16 px-6">
        <div className="max-w-4xl mx-auto">

          <h2 className="text-3xl font-bold text-center">
            A chi è rivolto questo software gestionale per ASD?
          </h2>

          <ul className="mt-10 space-y-4 text-gray-700 text-lg">
            <li>✔ ASD di calcio</li>
            <li>✔ ASD di basket, volley, arti marziali</li>
            <li>✔ Scuole calcio e scuole sportive</li>
            <li>✔ Associazioni sportive dilettantistiche di ogni dimensione</li>
          </ul>

        </div>
      </section>

      {/* CONFRONTO CON EXCEL */}
<section className="py-12 sm:py-16 px-6 bg-white">
  <div className="max-w-4xl mx-auto">

        <h2 className="text-3xl font-bold text-center">
      Perché Excel non è più sufficiente per gestire una ASD
    </h2>

    <p className="mt-6 text-lg text-gray-700">
      Molte associazioni sportive dilettantistiche utilizzano ancora Excel
      per gestire quote, soci e pagamenti. Tuttavia, un foglio di calcolo
      non è progettato per gestire convocazioni, presenze, ricevute fiscali
      e bilanci in modo integrato.
    </p>

    <p className="mt-4 text-gray-700">
      Con un software gestionale per ASD come MaconClub,
      tutti i dati sono collegati tra loro: quando registri un pagamento,
      puoi generare automaticamente la ricevuta fiscale e       aggiornare la prima nota senza inserimenti manuali.
    </p>

  </div>
</section>

{/* BENEFICI SOFTWARE ASD */}
<section className="py-12 sm:py-16 px-6 bg-gray-50">
  <div className="max-w-4xl mx-auto">

    <h2 className="text-3xl font-bold text-center">
      I vantaggi di un software gestionale per ASD
    </h2>

    <ul className="mt-10 space-y-4 text-lg text-gray-700">
      <li>• Riduzione del tempo di gestione amministrativa</li>
      <li>• Controllo completo di atleti e pagamenti</li>
      <li>• Eliminazione dei fogli Excel e dei dati duplicati</li>
      <li>• Comunicazioni rapide con allenatori e genitori</li>
      <li>• Gestione contabile integrata per le associazioni sportive</li>
    </ul>

  </div>
</section>

{/* COME SCEGLIERE UN SOFTWARE PER ASD */}
<section className="py-12 sm:py-16 bg-gray-50 px-6">
  <div className="max-w-4xl mx-auto">

    <h2 className="text-3xl font-bold text-center">
      Come scegliere il miglior software gestionale per ASD
    </h2>

    <p className="mt-6 text-lg text-gray-700">
      Quando scegli un programma gestionale per associazione sportiva,
      verifica che includa:
    </p>

    <ul className="mt-6 space-y-3 text-gray-700 text-lg">
      <li>• Gestione completa degli atleti</li>
      <li>• Calendari e convocazioni digitali</li>
      <li>• Pagamenti rateizzati</li>
      <li>• Ricevute fiscali in PDF</li>
      <li>• Libro soci digitale</li>
      <li>• Prima nota integrata</li>
    </ul>

    <p className="mt-6 text-gray-700">
      Un vero software gestionale per ASD deve unire
      gestione sportiva e amministrativa. Separare i sistemi
      significa aumentare errori e perdita di tempo.
    </p>

  </div>
</section>

{/* NORMATIVA E OBBLIGHI FISCALI */}

<section className="py-12 sm:py-16 bg-gray-50 px-6">
  <div className="max-w-4xl mx-auto">

    <h2 className="text-3xl font-bold text-center">
  Gestione amministrativa e adempimenti delle ASD
</h2>

<p className="mt-6 text-lg text-gray-700">
  La gestione di un'associazione sportiva dilettantistica
  richiede attenzione alla documentazione, ai movimenti
  economici e agli adempimenti amministrativi e fiscali
  applicabili alla propria organizzazione.
</p>

<p className="mt-4 text-gray-700">
  MaconClub mette a disposizione strumenti digitali
  per organizzare e controllare diverse attività:
</p>

<ul className="mt-6 space-y-3 text-gray-700 text-lg">
  <li>• Gestione e aggiornamento del libro soci</li>
  <li>• Registrazione delle entrate e delle uscite</li>
  <li>• Gestione dei pagamenti e generazione delle ricevute</li>
  <li>• Organizzazione della prima nota e dei riepiloghi economici</li>
  <li>• Archiviazione digitale della documentazione</li>
</ul>

<p className="mt-6 text-gray-700">
  Grazie alle funzionalità disponibili nei diversi piani,
  MaconClub aiuta le ASD a mantenere le informazioni
  organizzate, ridurre le operazioni manuali e migliorare
  il controllo amministrativo.
</p>

<p className="mt-4 text-sm text-gray-500">
  Gli adempimenti previsti dalla normativa dipendono
  dalle caratteristiche e dal regime dell'organizzazione.
  Il software supporta la gestione amministrativa,
  ma non sostituisce la consulenza di un professionista.
</p>

  </div>
</section>

<section className="py-12 sm:py-16 px-6 bg-white">
  <div className="max-w-4xl mx-auto">

    <h2 className="text-3xl font-bold text-center">
      Un software gestionale per ogni tipo di ASD
    </h2>

    <p className="mt-6 text-lg text-gray-700">
      MaconClub è progettato per adattarsi a diverse realtà sportive.
      Che tu gestisca una scuola calcio, una polisportiva o
      un’accademia sportiva, il gestionale permette di organizzare
      atleti, allenatori, presenze e pagamenti in modo semplice.
    </p>

    <ul className="mt-8 space-y-3 text-gray-700 text-lg">
      <li>• Gestionale per scuole calcio</li>
      <li>• Gestionale per polisportive</li>
      <li>• Gestionale per accademie sportive</li>
      <li>• Software gestionale per associazioni sportive dilettantistiche</li>
    </ul>

  </div>
</section>

      {/* FAQ SEO */}
      <section className="py-12 sm:py-16 bg-blue-50 px-6">
        <div className="max-w-4xl mx-auto">

          <h2 className="text-3xl font-bold text-center">
            Domande frequenti sul software gestionale per ASD
          </h2>

          <div className="mt-10 space-y-8">

            <div>
              <h3 className="font-bold">
  Quanto costa un software gestionale per ASD?
</h3>
<p className="mt-2 text-gray-700">
  MaconClub offre diversi piani di abbonamento,
  a partire da 19€/mese, con funzionalità
  dedicate alle diverse esigenze delle associazioni sportive.
  Consulta la{" "}
  <a
    href="/prezzi"
    className="text-blue-600 font-semibold underline hover:text-blue-800"
  >
    pagina dei prezzi
  </a>{" "}
  per confrontare i piani disponibili.
</p>
            </div>

            <div>
              <h3 className="font-bold">
  MaconClub gestisce anche la contabilità?
</h3>
<p className="mt-2 text-gray-700">
  Sì. MaconClub integra strumenti per la gestione
  amministrativa e contabile delle associazioni sportive.
  Le funzionalità disponibili dipendono dal piano scelto:
  il piano PLUS include la gestione di pagamenti e ricevute,
  mentre il piano ENTERPRISE offre strumenti avanzati
  come la prima nota.
</p>
            </div>

            <div>
              <h3 className="font-bold">
                È adatto anche a piccole associazioni sportive?
              </h3>
              <p className="mt-2 text-gray-700">
                Assolutamente sì. È progettato per ASD di qualsiasi dimensione.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* CTA FINALE */}
      <section className="py-12 sm:py-16 text-center px-6">
        <div className="max-w-3xl mx-auto">

          <h2 className="text-3xl font-extrabold">
            Porta la tua ASD nel futuro digitale
          </h2>

          <p className="mt-6 text-lg text-gray-700">
            Non perdere altro tempo con sistemi frammentati.
            Scegli un gestionale professionale per la tua associazione sportiva.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <button
  onClick={() => setShowDemoForm(true)}
  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold"
>
  Richiedi una demo gratuita
</button>
          </div>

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
          Software contabilità ASD
        </h3>
        <p className="mt-4 text-gray-700">
          Prima nota, ricevute fiscali, libro soci e bilancio
          integrati in un unico sistema professionale.
        </p>

        <a
          href="/software-contabilita-asd"
          className="inline-block mt-6 text-green-600 font-semibold underline hover:text-green-800"
        >
          Scopri il software contabilità ASD →
        </a>
      </div>

    </div>
  </div>
</section>


      {/* MODALE DEMO */}
      <DemoModal
        open={showDemoForm}
        onClose={() => setShowDemoForm(false)}
      />

    </main>
    </>
  );
}