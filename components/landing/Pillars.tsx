import { KeyRound, Sparkles, TrendingUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Pillar {
  icon: LucideIcon;
  title: string;
  description: string;
}

const PILLARS: Pillar[] = [
  {
    icon: KeyRound,
    title: "Accueil des voyageurs",
    description: "Arrivées, départs et assistance pendant tout le séjour.",
  },
  {
    icon: Sparkles,
    title: "Ménage et linge",
    description: "Ménage entre chaque séjour, linge professionnel inclus.",
  },
  {
    icon: TrendingUp,
    title: "Annonces et tarifs",
    description: "Annonces soignées, prix ajustés au fil des saisons.",
  },
];

/** Les trois choses que nous prenons en charge, juste sous l'ouverture. */
export function Pillars() {
  return (
    <section id="services" aria-labelledby="services-titre" className="bg-creme">
      <div className="conteneur py-[clamp(28px,4vw,52px)]">
        <h2 id="services-titre" className="sr-only">
          Ce que nous prenons en charge
        </h2>
        <ul className="-mx-5 grid grid-cols-[repeat(auto-fit,minmax(min(290px,100%),1fr))] gap-px bg-ligne">
          {PILLARS.map(({ icon: Icon, title, description }) => (
            <li key={title} className="flex items-start gap-4 bg-creme px-5 py-[18px]">
              <Icon
                aria-hidden="true"
                size={36}
                strokeWidth={1.6}
                className="mt-0.5 shrink-0 text-royal"
              />
              <div className="flex flex-col gap-1">
                <h3 className="text-[19px] leading-[1.3]">{title}</h3>
                <p className="text-[15.5px] leading-normal text-ardoise">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
