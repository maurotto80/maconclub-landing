import type { Metadata } from "next";
import SoftwareContabilitaASDClient from "./SoftwareContabilitaASDClient";

export const metadata: Metadata = {
  title: "Software contabilità ASD | Prima nota, ricevute e libro soci",
  description:
    "Software per la contabilità di associazioni sportive dilettantistiche. Prima nota, ricevute fiscali, libro soci e bilancio integrati in un’unica piattaforma.",
  alternates: {
    canonical: "https://maconclub.com/software-contabilita-asd",
  },
};

export const dynamic = "force-static";

export default function Page() {
  return <SoftwareContabilitaASDClient />;
}