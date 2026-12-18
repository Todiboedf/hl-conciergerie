import Image from "next/image";
import heroPhoto from "@/public/images/baie-des-anges-nice.jpg";
import { AccentBar } from "@/components/ui/AccentBar";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { Wave } from "@/components/ui/Wave";

/**
 * Ouverture de l'accueil : la promesse à gauche sur fond bleu royal,
 * la baie des Anges à droite. Sous 900 px environ, la photo passe
 * sous le texte.
 *
 * Photo : 35MM North (Unsplash), créditée dans les mentions légales.
 */
export function Hero() {
  return (
    <section className="sur-bleu relative flex flex-wrap items-stretch overflow-hidden bg-royal text-white">
      <div className="flex flex-[1_1_440px] flex-col justify-center gap-[22px] pt-[clamp(48px,7vw,100px)] pr-[clamp(20px,4vw,56px)] pb-[clamp(64px,8vw,116px)] pl-[max(clamp(20px,4vw,48px),calc((100vw_-_1240px)_/_2_+_48px))]">
        <p className="surtitre surtitre-clair tracking-[0.18em]">
          Location courte durée à Nice
        </p>
        <h1 className="text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.08]">
          Votre bien à Nice, entre de bonnes mains.
        </h1>
        <AccentBar className="w-[72px]" />
        <p className="max-w-[520px] text-lg leading-[1.6] text-brume">
          Annonces, voyageurs, ménage, tarifs&nbsp;: nous gérons votre location
          de A à Z. Vous recevez vos revenus et un relevé clair chaque mois.
        </p>
        <div className="mt-1.5 flex flex-wrap gap-3.5">
          <PremiumButton href="/diagnostic" size="lg" withArrow>
            Estimer mes revenus
          </PremiumButton>
          <PremiumButton
            href="#formules"
            variant="secondary"
            surface="bleu"
            size="lg"
            className="font-semibold"
          >
            Voir les formules
          </PremiumButton>
        </div>
        <p className="text-sm text-brume/85">
          Gratuit · 2 minutes · sans inscription
        </p>
      </div>

      <div className="relative min-h-[clamp(260px,44vw,640px)] flex-[1.3_1_440px] overflow-hidden rounded-tl-[clamp(48px,9vw,150px)]">
        <Image
          src={heroPhoto}
          alt="La baie des Anges et les toits du Vieux-Nice vus d'en haut"
          fill
          preload
          placeholder="blur"
          sizes="(min-width: 960px) 57vw, 100vw"
          className="object-cover object-[25%_70%]"
        />
      </div>

      <Wave position="bottom" fill="creme" />
    </section>
  );
}
