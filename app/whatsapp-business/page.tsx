import type { Metadata } from "next";
import AddonLanding from "@/components/AddonLanding";

export const metadata: Metadata = {
  title: "WhatsApp Business per ASD e società sportive | MaconClub",
  description: "Automatizza convocazioni, promemoria quote, certificati medici e comunicazioni WhatsApp per la tua ASD con MaconClub.",
  alternates: {
    canonical: "https://maconclub.com/whatsapp-business",
  },
  openGraph: {
    title: "WhatsApp Business per ASD e società sportive | MaconClub",
    description: "Automatizza convocazioni, promemoria quote, certificati medici e comunicazioni WhatsApp per la tua ASD con MaconClub.",
    url: "https://maconclub.com/whatsapp-business",
  },
};

export default function Page() {
  return <AddonLanding mode="whatsapp" />;
}