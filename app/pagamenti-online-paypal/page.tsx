import type { Metadata } from "next";
import AddonLanding from "@/components/AddonLanding";

export const metadata: Metadata = {
  title: "Pagamenti online quote ASD con PayPal | MaconClub",
  description: "Scopri il modulo MaconClub per il pagamento online delle quote sportive delle ASD tramite PayPal Business.",
  alternates: {
    canonical: "https://maconclub.com/pagamenti-online-paypal",
  },
  openGraph: {
    title: "Pagamenti online quote ASD con PayPal | MaconClub",
    description: "Scopri il modulo MaconClub per il pagamento online delle quote sportive delle ASD tramite PayPal Business.",
    url: "https://maconclub.com/pagamenti-online-paypal",
  },
};

export default function Page() {
  return <AddonLanding mode="paypal" />;
}