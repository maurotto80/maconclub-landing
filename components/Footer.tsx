//components/Footer.tsx



export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white px-6 py-12">

      {/* EFFETTI DI SFONDO */}
      <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-white/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-28 -left-24 w-72 h-72 rounded-full bg-sky-400/20 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto text-center">

        {/* BRAND */}
        <h2 className="text-2xl font-extrabold tracking-tight">
          MaconClub
        </h2>

        <p className="mt-2 text-sm text-blue-100">
          Il gestionale digitale per ASD e società sportive
        </p>

        {/* SEPARATORE */}
        <div className="w-16 h-1 bg-white/40 rounded-full mx-auto mt-6" />

        {/* CONTATTI */}
        <div className="mt-7 flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-8 text-sm">

          <a
            href="mailto:info@maconclub.com"
            className="text-white hover:text-blue-200 transition"
          >
            ✉️ info@maconclub.com
          </a>

          <a
            href="https://wa.me/393273213234"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-blue-200 transition"
          >
            📱 +39 327 321 3234
          </a>

        </div>

        {/* LINK LEGALI */}
        <div className="mt-7 flex flex-wrap justify-center gap-6 text-sm">
          <a
            href="/privacy"
            className="text-blue-100 underline underline-offset-4 hover:text-white transition"
          >
            Privacy Policy
          </a>

          <a
            href="/terms"
            className="text-blue-100 underline underline-offset-4 hover:text-white transition"
          >
            Termini e Condizioni
          </a>
        </div>

        {/* COPYRIGHT E DATI AZIENDALI */}
        <div className="mt-9 pt-6 border-t border-white/20">
          <p className="text-sm font-semibold text-white">
            MaconClub © {new Date().getFullYear()}
          </p>

          <p className="mt-2 text-xs text-blue-100">
            Mauro Imparato | P. IVA 10846121217
          </p>
        </div>

      </div>
    </footer>
  );
}

