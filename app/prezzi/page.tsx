
import type { Metadata } from "next";
import PrezziClient from "./PrezziClient";

export const metadata: Metadata = {
  title: "Prezzi MaconClub | Software gestionale per ASD e società sportive",

  description:
    "Prezzi MaconClub: software gestionale per ASD e società sportive con gestione atleti, allenamenti, pagamenti, ricevute fiscali, libro soci e contabilità integrata.",

  alternates: {
    canonical: "https://maconclub.com/prezzi",
  },
};

export default function PricingPage() {
  return <PrezziClient />;
}
