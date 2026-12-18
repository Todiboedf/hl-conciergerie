import { FileText, ShieldCheck, Star, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface Reason {
  icon: LucideIcon;
  title: string;
  description: string;
}

const REASONS: Reason[] = [
  {
    icon: Users,
    title: "Une équipe sur place",
    description:
      "Basés à Nice, nous connaissons chaque quartier et nous restons près de votre bien.",
  },
  {
    icon: FileText,
    title: "Des comptes clairs",
    description:
      "Qui est venu, combien a été payé, ce qui a été fait\u00A0: vous savez tout.",
  },
  {
    icon: ShieldCheck,
    title: "Le cadre légal respecté",
    description:
      "Enregistrement en mairie, règles de la ville\u00A0: tout est vérifié avant de démarrer.",
  },
  {
    icon: Star,
    title: "Des partenaires choisis",
    description:
      "Ménage, linge, artisans\u00A0: des prestataires locaux que nous connaissons.",
  },
];

/** Ce qui nous distingue d'une plateforme de gestion à distance. */
export function WhyUs() {
  return (
    <section className="bg-creme">
      <div className="conteneur section-y flex flex-col gap-[clamp(32px,4vw,52px)]">
        <SectionHeading
          eyebrow="Pourquoi nous"
          title="Une conciergerie niçoise, pas une plateforme"
          className="max-w-[700px]"
        />
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(250px,100%),1fr))] gap-[clamp(24px,3vw,40px)]">
          {REASONS.map(({ icon: Icon, title, description }) => (
            <li key={title} className="flex flex-col gap-3">
              <Icon
                aria-hidden="true"
                size={38}
                strokeWidth={1.6}
                className="text-royal"
              />
              <h3 className="text-xl leading-tight">{title}</h3>
              <p className="text-base text-ardoise">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
