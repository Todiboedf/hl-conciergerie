import type { Metadata } from "next";
import { DiagnosticPage } from "@/components/diagnostic/DiagnosticPage";

export const metadata: Metadata = {
  title: "Estimation gratuite · Combien peut rapporter votre bien\u00A0?",
  description:
    "Estimez en deux minutes les revenus de votre bien en location courte durée à Nice. Outil gratuit, sans inscription, fondé sur les données du marché niçois.",
  alternates: { canonical: "/diagnostic" },
  openGraph: {
    title: "Estimation gratuite des revenus de votre bien à Nice",
    description:
      "Décrivez votre bien en quatre étapes et obtenez une estimation de ses revenus en location courte durée.",
    url: "/diagnostic",
    type: "website",
  },
};

export default function Page() {
  return <DiagnosticPage />;
}
