"use client";

import React from "react";
import DemoModal from "@/components/DemoModal";

export default function HomeClient() {

  const [showDemoForm, setShowDemoForm] = React.useState(false);

  return (
    <main className="bg-white text-gray-900">

      
{/* HERO */}
<section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-sky-100">

  {/* EFFETTI DI SFONDO */}
  <div className="absolute -top-32 -right-32 w-96 h-96 bg-blue-200/40 rounded-full blur-3xl pointer-events-none" />
  <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-sky-200/40 rounded-full blur-3xl pointer-events-none" />

  <div className="relative z-10 max-w-6xl mx-auto px-6 pt-20 pb-20 sm:pt-24 lg:pt-28 text-center">

    {/* ETICHETTA */}
    <div className="inline-flex items-center px-5 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold border border-blue-200">
      ⚡ La piattaforma digitale per il tuo club
    </div>

    {/* TITOLO SEO */}
    <h1 className="mt-8 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-gray-900">
      Software gestionale per
      <span className="block text-blue-600">
        ASD e società sportive
      </span>
    </h1>

    {/* DESCRIZIONE */}
    <p className="mt-7 text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
      Atleti, allenamenti, convocazioni, pagamenti
      e amministrazione in un&apos;unica piattaforma.
      Semplifica il lavoro della tua società sportiva
      con MaconClub.
    </p>

    {/* PULSANTI */}
    <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">

      <button
        type="button"
        onClick={() => setShowDemoForm(true)}
        className="px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-lg shadow-blue-600/20 transition hover:-translate-y-1"
      >
        Richiedi una demo gratuita
      </button>

      <a
        href="https://wa.me/393273213234"
        target="_blank"
        rel="noopener noreferrer"
        className="px-8 py-4 rounded-xl bg-white text-gray-900 border border-gray-200 font-bold shadow-sm hover:shadow-md transition hover:-translate-y-1"
      >
        Contattaci su WhatsApp
      </a>

    </div>

    {/* PUNTI DI FORZA */}
    <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-gray-600">
      <span>✓ Accessibile da web e app</span>
      <span>✓ Pensato per le ASD</span>
      <span>✓ Piani da 19€/mese</span>
    </div>

    {/* ANTEPRIMA SOFTWARE */}
    <div className="mt-16 max-w-5xl mx-auto">

      <div className="rounded-3xl bg-white p-3 sm:p-5 border border-blue-100 shadow-2xl shadow-blue-900/10">

        <div className="flex items-center gap-2 pb-4 px-2">
          <span className="w-3 h-3 rounded-full bg-red-400" />
          <span className="w-3 h-3 rounded-full bg-yellow-400" />
          <span className="w-3 h-3 rounded-full bg-green-400" />

          <span className="ml-4 text-xs text-gray-400 font-medium">
            MaconClub — Anteprima piattaforma
          </span>
        </div>

        <img
          src="/app-preview.png"
          alt="Anteprima della piattaforma gestionale MaconClub"
          className="w-full h-auto rounded-xl"
        />

      </div>

    </div>

  </div>
</section>


{/* SOCIETÀ SPORTIVE CHE UTILIZZANO MACONCLUB */}
<section className="relative bg-white py-14 sm:py-16 border-b border-gray-100">
  <div className="max-w-6xl mx-auto px-6 text-center">

    <p className="text-sm font-bold uppercase tracking-[0.15em] text-blue-600">
      Le società che ci hanno scelto
    </p>

    <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-gray-900">
      MaconClub al fianco delle società sportive
    </h2>

    <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
      Una piattaforma digitale per semplificare
      l'organizzazione quotidiana di associazioni
      e società sportive.
    </p>

    {/* LOGHI CLUB */}
    <div className="mt-10 flex flex-wrap justify-center items-center gap-5 sm:gap-8">

      {[
        "/clubs/club-1.png",
        "/clubs/club-2.png",
        "/clubs/club-3.png",
        "/clubs/club-4.png",
        "/clubs/club-5.png",
        "/clubs/club-6.png",
        "/clubs/club-7.png",
      ].map((logo, index) => (
        <div
          key={logo}
          className="group w-20 h-20 sm:w-24 sm:h-24 rounded-2xl
                     bg-white border border-gray-100 shadow-sm
                     flex items-center justify-center p-3
                     transition-all duration-300
                     hover:-translate-y-1 hover:shadow-lg hover:border-blue-200"
        >
          <img
            src={logo}
            alt={`Società sportiva che utilizza MaconClub ${index + 1}`}
            className="w-full h-full object-contain
                       transition-transform duration-300
                       group-hover:scale-110"
            loading="lazy"
          />
        </div>
      ))}

    </div>

  </div>
</section>


      
{/* INTRO - SPORT E AMMINISTRAZIONE */}
<section className="py-20 sm:py-24 bg-gray-50">
  <div className="max-w-6xl mx-auto px-6">

    {/* INTESTAZIONE */}
    <div className="text-center max-w-4xl mx-auto">

      <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-bold">
        UN'UNICA PIATTAFORMA
      </span>

      <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900 leading-tight">
        Non è solo un gestionale sportivo.
        <span className="block mt-2 text-blue-600">
          È il cuore digitale della tua ASD.
        </span>
      </h2>

      <p className="mt-7 text-lg text-gray-600 leading-relaxed">
        MaconClub unisce l'organizzazione sportiva
        alla gestione economica e amministrativa.
        Una soluzione digitale per semplificare
        il lavoro quotidiano di dirigenti,
        allenatori e segreteria.
      </p>

    </div>

    {/* DUE AREE PRINCIPALI */}
    <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-8">

      {/* GESTIONE SPORTIVA */}
      <div className="group relative overflow-hidden bg-white rounded-3xl border border-blue-100 shadow-sm hover:shadow-xl transition-all duration-300 p-8 sm:p-10">

        <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-blue-100/60 blur-3xl pointer-events-none" />

        <div className="relative">

          <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center text-3xl">
            ⚽
          </div>

          <h3 className="mt-7 text-2xl sm:text-3xl font-extrabold text-gray-900">
            Gestione Sportiva
          </h3>

          <p className="mt-4 text-gray-600 leading-relaxed">
            Tutto quello che serve per organizzare
            atleti, squadre, allenatori e attività sportive
            in modo semplice e centralizzato.
          </p>

          <ul className="mt-8 space-y-4 text-gray-700">
            <li>✓ Anagrafiche atleti e gruppi</li>
            <li>✓ Iscrizioni online e documentazione</li>
            <li>✓ Calendario allenamenti e partite</li>
            <li>✓ Presenze e convocazioni digitali</li>
            <li>✓ Comunicazioni con le famiglie</li>
          </ul>

          <a
            href="/gestionale-societa-sportiva"
            className="inline-flex items-center mt-9 text-blue-600 font-bold hover:text-blue-800 transition"
          >
            Scopri la gestione sportiva
            <span className="ml-2">→</span>
          </a>

        </div>
      </div>

      {/* GESTIONE AMMINISTRATIVA */}
      <div className="group relative overflow-hidden bg-white rounded-3xl border border-green-100 shadow-sm hover:shadow-xl transition-all duration-300 p-8 sm:p-10">

        <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-green-100/60 blur-3xl pointer-events-none" />

        <div className="relative">

          <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center text-3xl">
            📊
          </div>

          <h3 className="mt-7 text-2xl sm:text-3xl font-extrabold text-gray-900">
            Gestione Amministrativa
          </h3>

          <p className="mt-4 text-gray-600 leading-relaxed">
            Organizza pagamenti, ricevute e movimenti
            economici con strumenti dedicati
            alla gestione amministrativa della tua ASD.
          </p>

          <ul className="mt-8 space-y-4 text-gray-700">
            <li>✓ Quote sportive e pagamenti rateizzati</li>
            <li>✓ Ricevute digitali in PDF</li>
            <li>✓ Prima nota e movimenti economici</li>
            <li>✓ Libro soci e documenti associativi</li>
            <li>✓ Riepiloghi e rendiconti economici</li>
          </ul>

          <a
            href="/software-contabilita-asd"
            className="inline-flex items-center mt-9 text-green-700 font-bold hover:text-green-800 transition"
          >
            Scopri la gestione amministrativa
            <span className="ml-2">→</span>
          </a>

        </div>
      </div>

    </div>

    {/* COLLEGAMENTO SEO */}
    <p className="mt-12 text-center text-gray-600 text-sm sm:text-base">
      Scopri tutte le funzionalità del nostro{" "}
      <a
        href="/software-gestionale-asd"
        className="text-blue-600 font-semibold underline hover:text-blue-800"
      >
        software gestionale per ASD e società sportive
      </a>.
    </p>

    <p className="mt-4 text-center text-sm text-gray-500">
      Le funzionalità disponibili dipendono dal piano MaconClub scelto.
    </p>

  </div>
</section>


{/* FEATURES - BENTO GRID */}
<section
  id="funzioni"
  className="py-20 sm:py-24 bg-white"
>
  <div className="max-w-6xl mx-auto px-6">

    {/* INTESTAZIONE */}
    <div className="max-w-3xl mx-auto text-center">

      <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-bold">
        FUNZIONALITÀ MACONCLUB
      </span>

      <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900">
        Tutto quello che serve
        <span className="block text-blue-600">
          alla tua società sportiva
        </span>
      </h2>

      <p className="mt-6 text-lg text-gray-600 leading-relaxed">
        Dall'iscrizione degli atleti alle attività sportive,
        fino alla gestione economica: MaconClub
        centralizza gli strumenti della tua organizzazione.
      </p>

    </div>

    {/* BENTO GRID */}
    <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5">

      {/* ATLETI - CARD GRANDE */}
      <div className="md:col-span-2 relative overflow-hidden rounded-3xl bg-blue-600 text-white p-8 sm:p-10 min-h-64">

        <div className="absolute -right-10 -bottom-16 w-64 h-64 rounded-full bg-white/10 blur-2xl pointer-events-none" />

        <div className="relative z-10">
          <div className="text-4xl">👥</div>

          <h3 className="mt-6 text-2xl sm:text-3xl font-extrabold">
            Gestione atleti e iscrizioni online
          </h3>

          <p className="mt-4 text-blue-100 max-w-xl leading-relaxed">
            Anagrafiche, gruppi, dati dei genitori,
            documentazione e iscrizioni online
            sempre organizzati in un unico sistema.
          </p>

          <a
            href="/gestionale-societa-sportiva"
            className="inline-block mt-7 font-bold text-white underline underline-offset-4 hover:text-blue-100"
          >
            Scopri di più →
          </a>
        </div>

      </div>

      {/* ALLENAMENTI */}
      <div className="rounded-3xl bg-sky-50 border border-sky-100 p-8 hover:shadow-lg transition-all duration-300">

        <div className="text-4xl">📅</div>

        <h3 className="mt-6 text-xl font-extrabold text-gray-900">
          Allenamenti e presenze
        </h3>

        <p className="mt-4 text-gray-600 leading-relaxed">
          Calendari, sessioni di allenamento
          e registrazione delle presenze
          per organizzare le attività del club.
        </p>

      </div>

      {/* CONVOCAZIONI */}
      <div className="rounded-3xl bg-indigo-50 border border-indigo-100 p-8 hover:shadow-lg transition-all duration-300">

        <div className="text-4xl">📣</div>

        <h3 className="mt-6 text-xl font-extrabold text-gray-900">
          Convocazioni e distinte gara
        </h3>

        <p className="mt-4 text-gray-600 leading-relaxed">
          Seleziona gli atleti convocati,
          invia comunicazioni alle famiglie
          e prepara le distinte gara in PDF.
        </p>

      </div>

      {/* PAGAMENTI - CARD GRANDE */}
      <div className="md:col-span-2 relative overflow-hidden rounded-3xl bg-emerald-50 border border-emerald-100 p-8 sm:p-10">

        <div className="absolute -right-12 -bottom-20 w-64 h-64 rounded-full bg-emerald-200/40 blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <div className="text-4xl">💳</div>

          <h3 className="mt-6 text-2xl sm:text-3xl font-extrabold text-gray-900">
            Pagamenti, rate e ricevute
          </h3>

          <p className="mt-4 text-gray-600 max-w-xl leading-relaxed">
            Controlla la situazione economica degli atleti,
            registra i versamenti, gestisci le scadenze
            e genera ricevute in PDF.
          </p>

          <a
            href="/software-contabilita-asd"
            className="inline-block mt-7 font-bold text-green-700 underline underline-offset-4 hover:text-green-900"
          >
            Scopri la gestione economica →
          </a>
        </div>

      </div>

      {/* AREA GENITORI */}
      <div className="rounded-3xl bg-orange-50 border border-orange-100 p-8 hover:shadow-lg transition-all duration-300">

        <div className="text-4xl">📱</div>

        <h3 className="mt-6 text-xl font-extrabold text-gray-900">
          Area genitori
        </h3>

        <p className="mt-4 text-gray-600 leading-relaxed">
          Informazioni sportive, documenti,
          comunicazioni e notifiche
          direttamente nell'app MaconClub.
        </p>

      </div>

      {/* CONTABILITÀ */}
      <div className="rounded-3xl bg-violet-50 border border-violet-100 p-8 hover:shadow-lg transition-all duration-300">

        <div className="text-4xl">📊</div>

        <h3 className="mt-6 text-xl font-extrabold text-gray-900">
          Prima nota e libro soci
        </h3>

        <p className="mt-4 text-gray-600 leading-relaxed">
          Strumenti amministrativi per gestire
          movimenti economici, soci
          e riepiloghi della tua associazione.
        </p>

      </div>

      {/* DOCUMENTI */}
      <div className="rounded-3xl bg-gray-50 border border-gray-200 p-8 hover:shadow-lg transition-all duration-300">

        <div className="text-4xl">📁</div>

        <h3 className="mt-6 text-xl font-extrabold text-gray-900">
          Archivio documentale
        </h3>

        <p className="mt-4 text-gray-600 leading-relaxed">
          Conserva e consulta documenti
          degli atleti e della società,
          organizzati in un archivio digitale.
        </p>

      </div>

    </div>

    {/* LINK PREZZI */}
    <div className="mt-12 text-center">

      <p className="text-sm text-gray-500">
        Le funzionalità disponibili variano in base
        al piano di abbonamento scelto.
      </p>

      <a
        href="/prezzi"
        className="inline-flex items-center mt-5 px-7 py-3 rounded-xl bg-gray-900 text-white font-semibold hover:bg-gray-800 transition"
      >
        Confronta i piani MaconClub →
      </a>

    </div>

  </div>
</section>


      
{/* PRICING */}
<section
  id="prezzi"
  className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 py-20 sm:py-24 px-6"
>
  {/* EFFETTI SFONDO */}
  <div className="absolute -top-28 -right-24 w-80 h-80 rounded-full bg-white/10 blur-3xl pointer-events-none" />
  <div className="absolute -bottom-32 -left-24 w-80 h-80 rounded-full bg-sky-400/20 blur-3xl pointer-events-none" />

  <div className="relative z-10 max-w-5xl mx-auto text-center text-white">

    <span className="inline-block px-4 py-2 rounded-full bg-white/15 border border-white/20 text-sm font-semibold">
      PIANI MACONCLUB
    </span>

    <h2 className="mt-7 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
      Digitalizza la tua ASD
      <span className="block mt-2 text-blue-100">
        a partire da 19€/mese
      </span>
    </h2>

    <p className="mt-7 text-lg sm:text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
      Scegli il piano più adatto alla tua società sportiva.
      Dalla gestione degli atleti fino agli strumenti
      amministrativi avanzati, MaconClub cresce
      insieme alle tue esigenze.
    </p>

    {/* PIANI DISPONIBILI */}
    <div className="mt-10 flex flex-wrap justify-center gap-3">
      {["BASE", "PLUS", "PRO", "ENTERPRISE"].map((plan) => (
        <span
          key={plan}
          className="px-5 py-2 rounded-full bg-white/10 border border-white/20 text-sm font-bold"
        >
          {plan}
        </span>
      ))}
    </div>

    {/* AZIONI */}
    <div className="mt-12 flex flex-col sm:flex-row justify-center items-center gap-4">

      <a
        href="/prezzi"
        className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white text-blue-700 font-bold shadow-lg hover:bg-blue-50 transition text-center"
      >
        Scopri i piani e i prezzi →
      </a>

      <button
        type="button"
        onClick={() => setShowDemoForm(true)}
        className="w-full sm:w-auto px-8 py-4 rounded-xl border border-white/40 bg-white/10 text-white font-bold hover:bg-white/20 transition"
      >
        Richiedi una demo gratuita
      </button>

    </div>

    <p className="mt-7 text-sm text-blue-100/80">
      Le funzionalità disponibili variano in base al piano scelto.
      I moduli aggiuntivi prevedono costi separati.
    </p>

  </div>
</section>

      
{/* ABOUT - MACONSERVICE */}
<section
  id="chi-siamo"
  className="relative overflow-hidden py-20 sm:py-24 bg-gray-50"
>
  <div className="max-w-6xl mx-auto px-6">

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

      {/* CONTENUTO */}
      <div>

        <span className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-bold">
          SVILUPPATO DA MACONSERVICE
        </span>

        <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-gray-900">
          Tecnologia e innovazione
          <span className="block text-blue-600">
            al servizio dello sport
          </span>
        </h2>

        <p className="mt-7 text-lg text-gray-600 leading-relaxed">
          MaconClub nasce dall'esperienza di{" "}
          <strong className="text-gray-900">
            MaconService
          </strong>
          , realtà specializzata nello sviluppo
          di soluzioni digitali, applicazioni
          e piattaforme software.
        </p>

        <p className="mt-5 text-gray-600 leading-relaxed">
          Il nostro obiettivo è offrire alle associazioni
          e alle società sportive uno strumento
          professionale, accessibile e in continua
          evoluzione, capace di semplificare
          le attività quotidiane.
        </p>

        <a
          href="https://www.maconservice.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center mt-8 px-7 py-3 rounded-xl bg-gray-900 text-white font-semibold hover:bg-gray-800 transition"
        >
          Scopri MaconService
          <span className="ml-2">↗</span>
        </a>

      </div>

      {/* CARD IDENTITÀ */}
      <div className="relative">

        <div className="absolute -top-10 -right-10 w-60 h-60 bg-blue-200/40 rounded-full blur-3xl pointer-events-none" />

        <div className="relative bg-white rounded-3xl border border-gray-100 shadow-xl p-8 sm:p-10">

          <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center text-3xl">
            💻
          </div>

          <h3 className="mt-7 text-2xl font-extrabold text-gray-900">
            MaconService
          </h3>

          <p className="mt-3 text-gray-600">
            Soluzioni digitali su misura
            per imprese, professionisti
            e organizzazioni sportive.
          </p>

          <div className="mt-8 space-y-5 border-t border-gray-100 pt-7">

            <div className="flex items-start gap-3">
              <span className="text-blue-600 text-xl">✓</span>
              <div>
                <h4 className="font-bold text-gray-900">
                  Sviluppo software
                </h4>
                <p className="text-sm text-gray-600 mt-1">
                  Piattaforme gestionali e applicazioni digitali.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-blue-600 text-xl">✓</span>
              <div>
                <h4 className="font-bold text-gray-900">
                  Applicazioni mobile
                </h4>
                <p className="text-sm text-gray-600 mt-1">
                  Soluzioni accessibili da smartphone e tablet.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-blue-600 text-xl">✓</span>
              <div>
                <h4 className="font-bold text-gray-900">
                  Evoluzione continua
                </h4>
                <p className="text-sm text-gray-600 mt-1">
                  Nuove funzionalità e miglioramenti
                  per accompagnare la crescita dei clienti.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>

  </div>
</section>


     


{/* DOWNLOAD APP */}
<section className="relative overflow-hidden bg-white py-20 sm:py-24 px-6">

  <div className="max-w-6xl mx-auto">

    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-blue-800 px-6 py-14 sm:p-16 text-white">

      {/* EFFETTI SFONDO */}
      <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-blue-400/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-28 -left-24 w-80 h-80 rounded-full bg-sky-400/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 items-center gap-12">

        {/* CONTENUTO */}
        <div>

          <span className="inline-flex items-center rounded-full bg-white/10 border border-white/20 px-4 py-2 text-sm font-semibold text-blue-100">
            MACONCLUB MOBILE
          </span>

          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
            La tua società sportiva
            <span className="block text-sky-300">
              sempre con te.
            </span>
          </h2>

          <p className="mt-6 text-lg text-blue-100 leading-relaxed">
            Accedi alle funzionalità MaconClub anche
            dal tuo smartphone. Dirigenti, allenatori
            e genitori possono consultare le informazioni
            della società e utilizzare gli strumenti
            disponibili per il proprio ruolo.
          </p>

          <div className="mt-8 flex flex-wrap gap-3 text-sm text-blue-100">
            <span className="rounded-full bg-white/10 px-4 py-2">
              ✓ iPhone
            </span>
            <span className="rounded-full bg-white/10 px-4 py-2">
              ✓ Android
            </span>
            <span className="rounded-full bg-white/10 px-4 py-2">
              ✓ Accesso web
            </span>
          </div>

          {/* STORE */}
          <div className="mt-10 flex flex-col sm:flex-row items-start gap-4">

            <a
              href="https://apps.apple.com/it/app/maconclub/id6757656386"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Scarica MaconClub da App Store"
              className="inline-flex hover:scale-105 transition-transform"
            >
              <img
                src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                alt="Scarica su App Store"
                className="h-14 w-auto"
                loading="lazy"
              />
            </a>

            <a
              href="https://play.google.com/store/apps/details?id=com.maconclub.maconclub&pcampaignid=web_share"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Scarica MaconClub da Google Play"
              className="inline-flex hover:scale-105 transition-transform"
            >
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                alt="Disponibile su Google Play"
                className="h-14 w-auto"
                loading="lazy"
              />
            </a>

          </div>

        </div>

        {/* PRESENTAZIONE MOBILE */}
        <div className="flex justify-center">

          <div className="relative w-full max-w-sm">

            <div className="absolute inset-6 rounded-full bg-blue-400/20 blur-3xl" />

            <div className="relative mx-auto w-64 sm:w-72 rounded-[3rem] border-[8px] border-gray-800 bg-gray-900 p-3 shadow-2xl">

              <div className="mx-auto mb-5 h-5 w-24 rounded-full bg-black" />

              <div className="flex min-h-[380px] flex-col items-center justify-center rounded-[2rem] bg-gradient-to-b from-blue-600 to-blue-900 px-6 text-center">

                <img
                  src="/logo-bianco.png"
                  alt="Logo MaconClub"
                  className="h-20 w-20 object-contain"
                />

                <h3 className="mt-6 text-2xl font-extrabold">
                  MaconClub
                </h3>

                <p className="mt-3 text-sm text-blue-100">
                  La tua società sportiva
                  sempre a portata di mano
                </p>

                <div className="mt-8 w-full rounded-xl bg-white/15 px-5 py-3 text-sm font-semibold">
                  Sport e amministrazione
                </div>

              </div>

              <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-gray-500" />

            </div>

          </div>

        </div>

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