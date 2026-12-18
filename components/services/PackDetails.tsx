import { Check } from "lucide-react";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { COMMISSION_NOTE, PACKS } from "@/lib/packs";
import { cn } from "@/lib/utils";

/**
 * Le détail des trois formules, l'une sous l'autre. Chaque bloc porte
 * l'ancre de sa formule (`#essentiel`, `#premium`, `#signature`),
 * visée par les cartes de l'accueil et le pied de page.
 */
export function PackDetails() {
  return (
    <section className="bg-creme">
      <div className="conteneur section-y flex flex-col gap-7">
        {PACKS.map((pack) => {
          const strong = pack.highlighted;
          return (
            <article
              key={pack.id}
              id={pack.id}
              aria-labelledby={`${pack.id}-titre`}
              className={cn(
                "grid gap-x-[clamp(28px,5vw,72px)] gap-y-8 rounded-[28px] border p-[clamp(24px,4vw,48px)] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]",
                strong
                  ? "sur-bleu border-royal bg-royal text-white"
                  : "border-ligne bg-white",
              )}
            >
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-1">
                  <h2
                    id={`${pack.id}-titre`}
                    className="text-[clamp(1.625rem,2.6vw,2.125rem)] leading-tight"
                  >
                    {pack.name}
                  </h2>
                  <p
                    className={cn(
                      "text-[17px]",
                      strong ? "text-brume" : "text-ardoise",
                    )}
                  >
                    {pack.tagline}
                  </p>
                </div>

                <p className="flex items-baseline gap-2.5">
                  <span
                    className={cn(
                      "font-display text-[clamp(3.5rem,6vw,4.5rem)] leading-none font-extrabold",
                      strong ? "text-white" : "text-royal",
                    )}
                  >
                    {pack.commission}&nbsp;%
                  </span>
                  <span
                    className={cn(
                      "text-base",
                      strong ? "text-brume" : "text-ardoise",
                    )}
                  >
                    de commission
                  </span>
                </p>

                <p className={cn(strong ? "text-brume" : "text-ardoise")}>
                  {pack.description}
                </p>

                <PremiumButton
                  href="/diagnostic"
                  variant={strong ? "primary" : "secondary"}
                  withArrow
                  className="mt-1 self-start"
                >
                  Estimer mon bien
                </PremiumButton>
              </div>

              <div className="flex flex-col gap-7">
                <div className="flex flex-col gap-3.5">
                  <h3 className="text-lg">Ce que la formule comprend</h3>
                  <ul className="flex flex-col gap-[11px] text-base leading-[1.45]">
                    {pack.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check
                          aria-hidden="true"
                          size={20}
                          strokeWidth={2.2}
                          className={cn(
                            "mt-0.5 shrink-0",
                            strong ? "text-ciel" : "text-royal",
                          )}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={cn(
                    "flex flex-col gap-2 rounded-2xl p-5",
                    strong ? "bg-white/10" : "bg-creme",
                  )}
                >
                  <h3 className="text-lg">Pour qui&nbsp;?</h3>
                  <p
                    className={cn(
                      "text-[15.5px]",
                      strong ? "text-brume" : "text-ardoise",
                    )}
                  >
                    {pack.audience}
                  </p>
                </div>
              </div>
            </article>
          );
        })}

        <p className="text-[14.5px] text-ardoise">{COMMISSION_NOTE}</p>
      </div>
    </section>
  );
}
