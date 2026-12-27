"use client";

import React from "react";
import Link from "next/link";
import DemoModal from "@/components/DemoModal";
import { ProductShowcase, MobileShowcase } from "@/components/ProductShowcase";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCheckCircle,
  FiUsers,
  FiCalendar,
  FiClipboard,
  FiCreditCard,
  FiSmartphone,
  FiBookOpen,
  FiFolder,
  FiMonitor,
  FiHelpCircle,
} from "react-icons/fi";
import {
  FaWhatsapp,
  FaPaypal,
  FaApple,
  FaGooglePlay,
} from "react-icons/fa";

const features = [
  {
    icon: FiUsers,
    title: "Atleti e iscrizioni",
    description: "Anagrafiche, gruppi, iscrizioni online, tesseramenti e documentazione.",
    href: "/gestionale-societa-sportiva",
  },
  {
    icon: FiCalendar,
    title: "Allenamenti e presenze",
    description: "Organizza calendari, sessioni di allenamento e report delle presenze.",
  },
  {
    icon: FiClipboard,
    title: "Convocazioni e gare",
    description: "Gestisci convocazioni, comunicazioni alle famiglie e distinte gara in PDF.",
  },
  {
    icon: FiCreditCard,
    title: "Quote e ricevute",
    description: "Tariffe, rate, voucher, scadenze, pagamenti e ricevute digitali.",
    href: "/software-contabilita-asd",
  },
  {
    icon: FiBookOpen,
    title: "Contabilità ASD",
    description: "Prima nota, libro soci, collaboratori, movimenti e rendiconti economici.",
    href: "/software-contabilita-asd",
  },
  {
    icon: FiSmartphone,
    title: "App per genitori",
    description: "Comunicazioni, notifiche, documenti e informazioni sportive.",
  },
  {
    icon: FiFolder,
    title: "Archivio documentale",
    description: "Documenti della società e degli atleti, organizzati in un unico spazio.",
  },
  {
    icon: FiMonitor,
    title: "Accesso web e mobile",
    description: "Gestisci le attività da computer, smartphone e tablet.",
  },
];

export default function HomeClient() {
  const [demoOpen, setDemoOpen] = React.useState(false);

  const openDemo = () => setDemoOpen(true);
  const mainRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {

    const root = mainRef.current;

    if (!root || !("IntersectionObserver" in window)) return;

    const motion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (motion.matches) return;

    const observer = new IntersectionObserver(
      (entries) => {

        entries.forEach((entry) => {

          if (!entry.isIntersecting) return;

          observer.unobserve(entry.target);

          if (motion.matches) return;

          entry.target.animate(
            [
              { opacity: 0.4, transform: "translateY(16px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            {
              duration: 550,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            }
          );

        });

      },
      { threshold: 0.12 }
    );

    root.querySelectorAll("[data-mc-reveal]").forEach(
      element => observer.observe(element)
    );

    return () => observer.disconnect();

  }, []);

  return (
    <main ref={mainRef} className="bg-white text-slate-900">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#0b1930] text-white">
        <div className="pointer-events-none absolute -right-36 -top-36 h-[500px] w-[500px] rounded-full bg-blue-600/25 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-5 py-9 sm:gap-12 sm:px-8 sm:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10 lg:py-24">

          <div data-mc-reveal>
            <p className="mb-3 text-sm font-semibold text-sky-300 sm:mb-5">
              La piattaforma digitale per il tuo club
            </p>

            <h1 className="text-[2.1rem] font-extrabold leading-[1.12] tracking-tight sm:text-5xl xl:text-6xl">
              Software gestionale per{" "}
              <span className="text-sky-300">
                ASD e società sportive
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed sm:mt-6 sm:text-lg text-slate-300">
              Atleti, allenamenti, pagamenti, ricevute
              e amministrazione. Tutta la tua società
              sportiva, in un&apos;unica piattaforma.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={openDemo}
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold sm:py-4 text-white transition hover:bg-blue-500"
              >
                Richiedi una demo gratuita
                <FiArrowRight />
              </button>

              <Link
                href="/prezzi"
                className="inline-flex items-center justify-center rounded-xl border border-white/25 px-6 py-3 font-semibold sm:py-4 transition hover:bg-white/10"
              >
                Scopri i piani
              </Link>
            </div>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 sm:mt-7 sm:gap-y-3 text-sm text-slate-300">
              {["Da 19€/mese", "Web, iOS e Android"].map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <FiCheckCircle className="text-sky-300" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <ProductShowcase />
        </div>
      </section>

      {/* SOCIETA CLIENTI */}
      <section className="border-b border-slate-200 py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-5 text-center sm:px-8">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
            Le società sportive che ci hanno scelto
          </h2>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-5 sm:gap-9">
            {Array.from({ length: 7 }, (_, index) => (
              <img
                key={index}
                src={`/clubs/club-${index + 1}-240.webp`}
                alt={`Società sportiva cliente MaconClub ${index + 1}`}
                loading="lazy"
                className="h-16 w-16 object-contain sm:h-20 sm:w-20"
              />
            ))}
          </div>
        </div>
      </section>

      {/* FUNZIONALITA */}
      <section id="funzioni" className="scroll-mt-24 bg-[#f5f8fc] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">

          <div className="max-w-3xl">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Tutto quello che serve alla tua società sportiva
            </h2>

            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Dalla gestione degli atleti alla contabilità
              della tua ASD. Meno strumenti separati,
              più organizzazione.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ icon: Icon, title, description, href }) => (
              <article
                key={title}
                data-mc-reveal
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:border-blue-200 hover:shadow-lg motion-safe:hover:-translate-y-1"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon size={24} />
                </div>

                <h3 className="mt-5 text-lg font-bold">{title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                  {description}
                </p>

                {href && (
                  <Link
                    href={href}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-600"
                  >
                    Scopri di più <FiArrowRight />
                  </Link>
                )}
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-slate-700">
              Le funzionalità disponibili dipendono dal piano scelto.
            </p>
            <Link
              href="/software-gestionale-asd"
              className="inline-flex items-center gap-2 font-semibold text-blue-600"
            >
              Scopri tutte le funzionalità <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* MODULI AGGIUNTIVI */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">

          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Fai crescere le possibilità del tuo club
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            Estendi MaconClub con i moduli dedicati alla
            comunicazione e ai pagamenti online.
          </p>

          <div className="mt-9 grid gap-6 md:grid-cols-2">

            <article data-mc-reveal className="transition duration-300 hover:shadow-xl motion-safe:hover:-translate-y-1 rounded-3xl border border-emerald-200 bg-emerald-50 p-7 sm:p-9">
              <FaWhatsapp size={42} className="text-emerald-700" />
              <h3 className="mt-5 text-2xl font-bold">
                Comunicazioni WhatsApp
              </h3>
              <p className="mt-4 leading-relaxed text-slate-600">
                Invia comunicazioni direttamente alle famiglie,
                con strumenti integrati e monitoraggio
                dello stato di consegna dei messaggi.
              </p>
            
              <a
                href="/whatsapp-business"
                className="mt-5 inline-flex font-semibold text-blue-600 hover:underline"
              >
                Scopri il modulo WhatsApp →
              </a>
</article>

            <article data-mc-reveal className="transition duration-300 hover:shadow-xl motion-safe:hover:-translate-y-1 rounded-3xl border border-blue-200 bg-blue-50 p-7 sm:p-9">
              <FaPaypal size={42} className="text-blue-700" />
              <h3 className="mt-5 text-2xl font-bold">
                Pagamenti online con PayPal
              </h3>
              <p className="mt-4 leading-relaxed text-slate-600">
                Consenti alle famiglie di pagare le quote
                sportive online, semplificando la gestione
                dei versamenti.
              </p>
            
              <a
                href="/pagamenti-online-paypal"
                className="mt-5 inline-flex font-semibold text-blue-600 hover:underline"
              >
                Scopri i pagamenti online →
              </a>
</article>
          </div>

          <p className="mt-5 text-sm text-slate-500">
            Disponibilità e costi dei moduli dipendono
            dal piano e dalle condizioni di attivazione.
          </p>

          <Link
            href="/prezzi"
            className="mt-5 inline-flex items-center gap-2 font-semibold text-blue-600"
          >
            Scopri piani e moduli <FiArrowRight />
          </Link>
        </div>
      </section>

      {/* APP MOBILE */}
      <section className="bg-[#0b1930] py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">

          <div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              La tua società sportiva, sempre con te.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-300">
              Dirigenti, allenatori e genitori possono accedere
              a MaconClub da smartphone, consultando
              informazioni e funzionalità dedicate
              al proprio ruolo.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://apps.apple.com/it/app/maconclub/id6757656386"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-xl border border-white/25 px-5 py-3 transition hover:bg-white/10"
              >
                <FaApple size={30} />
                <span>
                  <span className="block text-xs text-slate-300">Scarica su</span>
                  <span className="font-semibold">App Store</span>
                </span>
              </a>

              <a
                href="https://play.google.com/store/apps/details?id=com.maconclub.maconclub&pcampaignid=web_share"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-xl border border-white/25 px-5 py-3 transition hover:bg-white/10"
              >
                <FaGooglePlay size={26} />
                <span>
                  <span className="block text-xs text-slate-300">Disponibile su</span>
                  <span className="font-semibold">Google Play</span>
                </span>
              </a>
            </div>
          </div>

          <MobileShowcase />

        </div>
      </section>

      {/* PREZZI */}
      <section id="prezzi" className="scroll-mt-24 bg-[#f5f8fc] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div data-mc-reveal className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-12">

            <div className="grid items-center gap-8 lg:grid-cols-2">
              <div>
                <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Digitalizza la tua ASD
                </h2>

                <p className="mt-4 leading-relaxed text-slate-600">
                  Quattro piani per accompagnare la crescita
                  della tua organizzazione sportiva.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {["BASE", "PLUS", "PRO", "ENTERPRISE"].map((plan) => (
                    <span
                      key={plan}
                      className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-bold text-slate-700"
                    >
                      {plan}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:border-l lg:border-slate-200 lg:pl-10">
                <p className="text-sm text-slate-500">A partire da</p>
                <p className="mt-2 text-5xl font-extrabold text-blue-600">
                  19€
                  <span className="text-lg font-medium text-slate-500">/mese</span>
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/prezzi"
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
                  >
                    Confronta i piani <FiArrowRight />
                  </Link>
                  <button
                    type="button"
                    onClick={openDemo}
                    className="rounded-xl border border-slate-200 px-5 py-3 font-semibold hover:bg-slate-50"
                  >
                    Richiedi demo
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ASSISTENZA E MACONSERVICE */}
      <section id="chi-siamo" className="scroll-mt-24 py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-2">

          <div>
            <FiHelpCircle size={30} className="text-blue-600" />
            <h2 className="mt-4 text-2xl font-bold">
              Sempre al tuo fianco
            </h2>
            <p className="mt-3 text-slate-600">
              Guide, videotutorial e documentazione
              per imparare a utilizzare MaconClub.
            </p>
            <Link
              href="/help"
              className="mt-5 inline-flex items-center gap-2 font-semibold text-blue-600"
            >
              Accedi all&apos;Help Center <FiArrowRight />
            </Link>
          </div>

          <div>
            <FiMonitor size={30} className="text-blue-600" />
            <h2 className="mt-4 text-2xl font-bold">
              Sviluppato da MaconService
            </h2>
            <p className="mt-3 text-slate-600">
              Tecnologia, sviluppo software e innovazione
              digitale per organizzazioni sportive.
            </p>
            <a
              href="https://www.maconservice.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 font-semibold text-blue-600"
            >
              Scopri MaconService <FiArrowUpRight />
            </a>
          </div>
        </div>
      </section>

      {/* CTA FINALE */}
      <section className="border-t border-slate-200 bg-blue-50 py-14">
        <div className="mx-auto max-w-7xl px-5 text-center sm:px-8">
          <h2 className="text-3xl font-extrabold">
            Scopri cosa può fare MaconClub per la tua ASD.
          </h2>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={openDemo}
              className="rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white hover:bg-blue-700"
            >
              Richiedi una demo gratuita
            </button>
            <a
              href="https://wa.me/393273213234"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-white px-6 py-4 font-semibold text-emerald-700"
            >
              <FaWhatsapp size={22} />
              Contattaci su WhatsApp
            </a>
          </div>
        </div>
      </section>

      <DemoModal
        open={demoOpen}
        onClose={() => setDemoOpen(false)}
      />
    </main>
  );
}