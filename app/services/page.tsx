import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CTAFinal } from "@/components/landing/CTAFinal";
import { Comparator } from "@/components/services/Comparator";
import { PackDetails } from "@/components/services/PackDetails";
import { FaqGrid } from "@/components/ui/FaqGrid";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICES_FAQ } from "@/lib/faqServices";

export const metadata: Metadata = {
  title: "Formules · Essentiel, Premium, Signature",
  description:
    "Trois formules de gestion locative courte durée à Nice\u00A0: 25\u00A0%, 28\u00A0% ou 30\u00A0% de commission, sans frais fixes. Comparez ce que comprend chaque formule.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Formules"
        title="Trois formules, une commission claire"
        intro={
          <>
            Pas de frais fixes&nbsp;: sans réservation, vous ne payez rien.
            Choisissez le niveau d&apos;accompagnement qui convient à votre
            bien.
          </>
        }
      >
        <div className="mt-1.5">
          <PremiumButton href="/diagnostic" size="lg" withArrow>
            Estimer mes revenus
          </PremiumButton>
        </div>
      </PageHero>

      <PackDetails />
      <Comparator />

      <section className="bg-creme">
        <div className="conteneur section-y flex flex-col gap-[clamp(32px,4vw,52px)]">
          <SectionHeading
            eyebrow="Questions fréquentes"
            title="Ce qu'on nous demande sur les formules"
          />
          <FaqGrid items={SERVICES_FAQ} card="sable" />
        </div>
      </section>

      <CTAFinal
        previous="creme"
        title="Vous hésitez entre deux formules&nbsp;?"
        text="Parlez-nous de votre bien&nbsp;: nous vous dirons laquelle lui convient, sans engagement de votre part."
      />
    </>
  );
}
