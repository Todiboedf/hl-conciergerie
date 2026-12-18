import { Check } from "lucide-react";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { COMMISSION_NOTE, PACKS } from "@/lib/packs";
import { cn } from "@/lib/utils";

/**
 * Les trois formules côte à côte. La formule mise en avant
 * (`highlighted`) passe en bleu royal avec le bouton corail.
 */
export function PacksPreview() {
  return (
    <section id="formules" className="bg-creme">
      <div className="conteneur flex flex-col gap-[clamp(32px,4vw,52px)] pt-[clamp(56px,7vw,100px)] pb-[clamp(64px,8vw,116px)]">
        <SectionHeading
          eyebrow="Formules"
          title="Trois formules, une commission claire"
          intro={
            <>
              Pas de frais fixes&nbsp;: sans réservation, vous ne payez rien.
            </>
          }
        />

        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] items-stretch gap-6">
          {PACKS.map((pack) => {
            const strong = pack.highlighted;
            return (
              <li
                key={pack.id}
                className={cn(
                  "flex flex-col gap-5 rounded-3xl border px-7 py-8",
                  strong
                    ? "sur-bleu border-royal bg-royal text-white"
                    : "border-ligne bg-white",
                )}
              >
                <div className="flex flex-col gap-1">
                  <h3 className="text-[22px] leading-tight">{pack.name}</h3>
                  <p
                    className={cn(
                      "text-[15.5px]",
                      strong ? "text-brume" : "text-ardoise",
                    )}
                  >
                    {pack.tagline}
                  </p>
                </div>

                <p className="flex items-baseline gap-2.5">
                  <span
                    className={cn(
                      "font-display text-[56px] leading-none font-extrabold",
                      strong ? "text-white" : "text-royal",
                    )}
                  >
                    {pack.commission}&nbsp;%
                  </span>
                  <span
                    className={cn(
                      "text-[15.5px]",
                      strong ? "text-brume" : "text-ardoise",
                    )}
                  >
                    de commission
                  </span>
                </p>

                <ul className="flex flex-col gap-[11px] text-base leading-[1.45]">
                  {pack.summary.map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <Check
                        aria-hidden="true"
                        size={20}
                        strokeWidth={2.2}
                        className={cn(
                          "mt-0.5 shrink-0",
                          strong ? "text-ciel" : "text-royal",
                        )}
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <PremiumButton
                  href={`/services#${pack.id}`}
                  variant={strong ? "primary" : "secondary"}
                  className={cn("mt-auto", strong && "font-bold")}
                >
                  Voir le détail
                  <span className="sr-only"> de la formule {pack.name}</span>
                </PremiumButton>
              </li>
            );
          })}
        </ul>

        <p className="text-[14.5px] text-ardoise">{COMMISSION_NOTE}</p>
      </div>
    </section>
  );
}
