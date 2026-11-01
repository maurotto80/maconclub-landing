import type { Metadata } from "next";
import GestionaleSocietaSportivaClient from "./GestionaleSocietaSportivaClient";

export const metadata: Metadata = {
  title:
    "Gestionale società sportive: atleti e allenamenti | MaconClub",

  description:
    "Gestionale per società sportiva per organizzare atleti, categorie, staff tecnico, allenamenti e comunicazioni. Semplifica la gestione del tuo club con MaconClub.",
  openGraph: {
    title:
      "Gestionale per società sportiva | MaconClub",
    description:
      "Organizza atleti, staff e calendario con un gestionale professionale per società sportive.",
    url: "https://maconclub.com/gestionale-societa-sportiva",
    siteName: "MaconClub",
    type: "website",
  },

  alternates: {
    canonical: "https://maconclub.com/gestionale-societa-sportiva",
  },
};

export const dynamic = "force-static";

export default function Page() {
  return <GestionaleSocietaSportivaClient />;
}