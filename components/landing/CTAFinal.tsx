import { useId } from "react";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { Wave } from "@/components/ui/Wave";

const CAP_PATH =
  "M10.7,99 C34,84 58,68 78,53 C81,50 84,48 88,47.2 L150,39.2 C154,38.7 156.5,39.8 158,42.5 L167.5,56 C169,58.3 171,59.6 173.5,60.4 C194,67 213,78 230,91.3 C196,77 158,69.5 120,69.7 C82,70 44,81 10.7,99 Z";

interface CTAFinalProps {
  /** Couleur de la section qui précède, pour la vague du haut. */
  previous?: "creme" | "sable";
  title?: string;
  text?: string;
}

/**
 * Appel final avant le pied de page : le cap et le soleil du logo se
 * posent sur la mer, qui devient le fond marine du pied de page.
 */
export function CTAFinal({
  previous = "sable",
  title = "Prêt à nous confier votre bien\u00A0?",
  text = "Investissement locatif ou résidence secondaire\u00A0: commencez par une estimation, puis parlons de votre bien.",
}: CTAFinalProps) {
  const maskId = useId();

  return (
    <section className="sur-bleu relative overflow-hidden bg-royal text-white">
      <Wave position="top" fill={previous} />

      <div className="mx-auto flex max-w-[860px] flex-col items-center gap-5 px-[clamp(20px,4vw,48px)] pt-[clamp(84px,10vw,140px)] pb-[clamp(36px,4vw,56px)] text-center">
        <h2 className="text-[clamp(1.875rem,3.8vw,3.125rem)] leading-[1.12]">
          {title}
        </h2>
        <p className="max-w-[620px] text-lg text-brume">{text}</p>
        <div className="mt-1.5 flex flex-wrap justify-center gap-3.5">
          <PremiumButton href="/diagnostic" size="lg" withArrow>
            Lancer mon estimation
          </PremiumButton>
          <PremiumButton
            href="/contact"
            variant="secondary"
            surface="bleu"
            size="lg"
            className="font-semibold"
          >
            Nous contacter
          </PremiumButton>
        </div>
        <p className="text-sm text-brume/85">
          Réponse personnelle sous 24 heures · Rendez-vous sur place ou en
          visio · Aucun engagement à ce stade
        </p>
      </div>

      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 1440 220"
        preserveAspectRatio="xMidYMax slice"
        className="block h-[clamp(110px,15vw,220px)] w-full"
      >
        <defs>
          <mask
            id={maskId}
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="240"
            height="140"
          >
            <rect x="0" y="0" width="240" height="140" fill="#fff" />
            <path
              d={CAP_PATH}
              fill="#000"
              stroke="#000"
              strokeWidth="9"
              strokeLinejoin="round"
            />
          </mask>
        </defs>
        <g transform="translate(486,-6) scale(2.12)">
          <circle
            cx="173"
            cy="40"
            r="35"
            className="fill-corail"
            mask={`url(#${maskId})`}
          />
          <path d={CAP_PATH} className="fill-creme" />
        </g>
        <path
          d="M0,220 L0,206 C240,172 500,158 760,160 C1010,162 1250,178 1440,204 L1440,220 Z"
          className="fill-ciel"
        />
        <path
          d="M0,220 L0,216 C240,186 500,174 760,176 C1010,178 1250,192 1440,214 L1440,220 Z"
          className="fill-marine"
        />
      </svg>
    </section>
  );
}
