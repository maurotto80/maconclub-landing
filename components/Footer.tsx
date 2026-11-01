//components/Footer.tsx


export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10 px-6 text-center">
      <div className="max-w-6xl mx-auto">

        {/* COPYRIGHT */}
        <p className="font-semibold text-lg">
          MaconClub © {new Date().getFullYear()}
        </p>

        {/* RAGIONE SOCIALE */}
        <p className="mt-3 text-sm text-gray-300">
          Mauro Imparato | P. IVA 10846121217
        </p>

        {/* CONTATTI */}
        <div className="mt-5 flex flex-col sm:flex-row justify-center items-center gap-2 sm:gap-6 text-sm">
          <a
            href="mailto:info@maconclub.com"
            className="hover:text-blue-400 transition"
          >
            ✉️ info@maconclub.com
          </a>

          <a
            href="https://wa.me/393273213234"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-400 transition"
          >
            📱 +39 327 321 3234
          </a>
        </div>

        {/* LINK LEGALI */}
        <div className="mt-6 flex flex-wrap justify-center gap-5 text-sm">
          <a
            href="/privacy"
            className="text-gray-300 underline hover:text-white"
          >
            Privacy Policy
          </a>

          <a
            href="/terms"
            className="text-gray-300 underline hover:text-white"
          >
            Termini e Condizioni
          </a>
        </div>

      </div>
    </footer>
  );
}
