import type { ReactNode } from "react";
import { AccentBar } from "@/components/ui/AccentBar";
import { Wave } from "@/components/ui/Wave";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  /** Couleur de la section qui suit, pour la vague de raccord. */
  next?: "creme" | "sable";
  /** Actions ou contenu libre sous l'introduction. */
  children?: ReactNode;
}

/**
 * Bandeau d'ouverture des pages intérieures : fond bleu royal, titre
 * de page, vague vers la section suivante.
 */
export function PageHero({
  eyebrow,
  title,
  intro,
  next = "creme",
  children,
}: PageHeroProps) {
  return (
    <section className="sur-bleu relative overflow-hidden bg-royal text-white">
      <div className="conteneur flex flex-col gap-5 pt-[clamp(3.5rem,7vw,6rem)] pb-[clamp(4.5rem,9vw,7.5rem)]">
        <p className="surtitre surtitre-clair">{eyebrow}</p>
        <h1 className="max-w-[20ch] text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.08]">
          {title}
        </h1>
        <AccentBar className="w-[72px]" />
        {intro && (
          <p className="max-w-[620px] text-lg leading-[1.6] text-brume">
            {intro}
          </p>
        )}
        {children}
      </div>
      <Wave position="bottom" fill={next} />
    </section>
  );
}
