// app/page.tsx

import type { Metadata } from "next";
import HomeClient from "./HomeClient";

export const metadata: Metadata = {
  title: "Software gestionale per ASD e società sportive | MaconClub",
  description:
    "Gestionale per ASD e società sportive: gestione atleti, allenamenti, pagamenti, ricevute fiscali e contabilità in un unico software.",

  alternates: {
    canonical: "https://maconclub.com",
  },
};

export default function Home() {
  return <HomeClient />;
}