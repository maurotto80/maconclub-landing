import type { Metadata } from "next";
import SoftwareGestionaleASDClient from "./SoftwareGestionaleASDClient";

export const metadata: Metadata = {
  title: "Software gestionale per ASD e società sportive | MaconClub",
  description:
  "Software gestionale per ASD sportive che unisce gestione atleti, pagamenti, ricevute fiscali, libro soci e prima nota in un’unica piattaforma professionale. Da 19€/mese. Richiedi una demo gratuita.",
  keywords: [
    "software gestionale asd",
    "programma per asd",
    "gestionale società sportiva",
    "software associazione sportiva",
    "contabilità asd",
    "libro soci digitale",
  ],
  openGraph: {
  title: "Software gestionale per ASD sportive | MaconClub",
  description:
    "Gestionale completo per ASD: gestione atleti, pagamenti e contabilità integrati.",
  url: "https://maconclub.com/software-gestionale-asd",
  siteName: "MaconClub",
  type: "article",
},
  alternates: {
    canonical: "https://maconclub.com/software-gestionale-asd",
  },
};

export const dynamic = "force-static";

export default function Page() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Quanto costa un software gestionale per ASD?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "MaconClub parte da 19€/mese senza costi nascosti.",
        },
      },
      {
  "@type": "Question",
  name: "Quanto costa un software gestionale per ASD?",
  acceptedAnswer: {
    "@type": "Answer",
    text: "MaconClub offre diversi piani di abbonamento a partire da 19€/mese, con funzionalità dedicate alle diverse esigenze delle associazioni sportive. È possibile confrontare i piani nella pagina prezzi.",
  },
},
    ],
  };

  return (
    <>
      <SoftwareGestionaleASDClient />

      {/* Schema FAQ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
    </>
  );
}