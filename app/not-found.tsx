import Link from "next/link";
import type { Metadata } from "next";
import { AccentBar } from "@/components/ui/AccentBar";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { NAV_LINKS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page introuvable",
  description:
    "Cette page n'existe pas ou a été déplacée. Retrouvez Cap Rivage depuis l'accueil.",
  robots: { index: false, follow: false },
};

/** Page 404 : dit ce qui s'est passé et propose où aller. */
export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-title"
      className="sur-bleu bg-royal text-white"
    >
      <div className="conteneur flex min-h-[70vh] flex-col items-center justify-center gap-6 py-24 text-center">
        <p className="surtitre surtitre-clair">Erreur 404</p>
        <h1
          id="not-found-title"
          className="text-[clamp(2.25rem,5vw,4rem)] leading-[1.08]"
        >
          Cette page n&apos;existe pas
        </h1>
        <AccentBar align="center" className="w-[72px]" />
        <p className="max-w-[520px] text-lg text-brume">
          Le lien que vous avez suivi est peut-être ancien, ou la page a été
          déplacée. Reprenez depuis l&apos;accueil.
        </p>
        <div className="mt-2 flex flex-wrap justify-center gap-3.5">
          <PremiumButton href="/" size="lg">
            Retour à l&apos;accueil
          </PremiumButton>
          <PremiumButton
            href="/diagnostic"
            variant="secondary"
            surface="bleu"
            size="lg"
            className="font-semibold"
          >
            Estimer mes revenus
          </PremiumButton>
        </div>
        <nav
          aria-label="Pages principales"
          className="mt-6 flex flex-wrap justify-center gap-x-7 gap-y-2 text-[15px]"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-ecume underline-offset-4 hover:text-white hover:underline"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
