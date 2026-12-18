import { Layers, MapPin, Sun } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { EstimationQuickForm } from "@/components/landing/EstimationQuickForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Wave } from "@/components/ui/Wave";

const POINTS: { icon: LucideIcon; label: string }[] = [
  { icon: MapPin, label: "Analyse par quartier" },
  { icon: Sun, label: "Haute, moyenne et basse saison prises en compte" },
  { icon: Layers, label: "Formule recommandée pour votre bien" },
];

/**
 * Bandeau bleu qui présente l'outil d'estimation et permet de le
 * lancer en trois questions.
 */
export function DiagnosticTeaser() {
  return (
    <section
      id="estimation"
      className="sur-bleu relative overflow-hidden bg-royal text-white"
    >
      <Wave position="top" fill="creme" />

      <div className="conteneur flex flex-wrap items-center gap-[clamp(32px,5vw,72px)] py-[clamp(80px,10vw,140px)]">
        <div className="flex flex-[1_1_420px] flex-col gap-[18px]">
          <SectionHeading
            surface="bleu"
            eyebrow="Estimation gratuite"
            title={<>Combien peut rapporter votre bien&nbsp;?</>}
            className="gap-[18px]"
          />
          <p className="max-w-[540px] text-[17.5px] text-brume">
            Notre outil croise les données du marché niçois (prix par nuit,
            occupation, saisonnalité, quartier) avec les caractéristiques de
            votre bien. Gratuit, sans inscription, en deux minutes.
          </p>
          <ul className="mt-1.5 flex flex-col gap-3.5 text-[16.5px]">
            {POINTS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3">
                <Icon
                  aria-hidden="true"
                  size={24}
                  strokeWidth={1.8}
                  className="shrink-0 text-ciel"
                />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>

        <EstimationQuickForm />
      </div>

      <Wave position="bottom" fill="creme" />
    </section>
  );
}
