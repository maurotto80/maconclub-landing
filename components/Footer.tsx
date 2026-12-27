import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { FiMail } from "react-icons/fi";

const solutions = [
  { label: "Software ASD", href: "/software-gestionale-asd" },
  { label: "Società sportive", href: "/gestionale-societa-sportiva" },
  { label: "Contabilità ASD", href: "/software-contabilita-asd" },
  { label: "Prezzi e piani", href: "/prezzi" },
];

const services = [
  { label: "WhatsApp Business", href: "/whatsapp-business" },
  { label: "Pagamenti online PayPal", href: "/pagamenti-online-paypal" },
  { label: "Help Center", href: "/help" },
];

export default function Footer() {

  return (

    <footer className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white">

      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-28 -left-24 h-72 w-72 rounded-full bg-sky-400/20 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6 pb-6 pt-12">

        <div className="grid grid-cols-2 gap-x-6 gap-y-9 md:grid-cols-4 md:gap-8">

          <div className="col-span-2 md:col-span-1">

            <Link
              href="/"
              className="text-2xl font-extrabold tracking-tight text-white"
            >
              MaconClub
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-blue-100">
              Il gestionale digitale per ASD e societ&agrave; sportive.
            </p>

            <p className="mt-4 text-xs text-blue-100">
              Sviluppato da MaconService
            </p>

          </div>

          <nav aria-label="Soluzioni MaconClub">

            <h2 className="text-sm font-bold text-white">
              Soluzioni
            </h2>

            <ul className="mt-4 space-y-3">

              {solutions.map(item => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-blue-100 transition hover:text-white hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}

            </ul>

          </nav>

          <nav aria-label="Servizi MaconClub">

            <h2 className="text-sm font-bold text-white">
              Moduli e assistenza
            </h2>

            <ul className="mt-4 space-y-3">

              {services.map(item => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-blue-100 transition hover:text-white hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}

            </ul>

          </nav>

          <div className="col-span-2 md:col-span-1">

            <h2 className="text-sm font-bold text-white">
              Contattaci
            </h2>

            <a
              href="mailto:info@maconclub.com"
              className="mt-4 flex items-center gap-2 text-sm text-blue-100 transition hover:text-white"
            >
              <FiMail className="shrink-0" />
              info@maconclub.com
            </a>

            <a
              href="https://wa.me/393273213234"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-medium text-white transition hover:bg-white/20"
            >
              <FaWhatsapp className="text-lg" />
              +39 327 321 3234
            </a>

          </div>

        </div>

        <div className="mt-10 flex flex-col gap-5 border-t border-white/20 pt-6 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <p className="text-sm font-semibold">
              MaconClub &copy; {new Date().getFullYear()}
            </p>

            <p className="mt-1 text-xs text-blue-100">
              Mauro Imparato | P. IVA 10846121217
            </p>
          </div>

          <nav aria-label="Informazioni legali" className="flex flex-wrap gap-5 text-xs text-blue-100">

            <Link href="/privacy" className="hover:text-white hover:underline">
              Privacy Policy
            </Link>

            <Link href="/terms" className="hover:text-white hover:underline">
              Termini e Condizioni
            </Link>

          </nav>

        </div>

      </div>

    </footer>
  );
}