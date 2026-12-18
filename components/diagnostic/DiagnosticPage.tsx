"use client";

import { useCallback, useRef, useState } from "react";
import { Clock, Database, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { DiagnosticForm } from "@/components/diagnostic/DiagnosticForm";
import { DiagnosticResult } from "@/components/diagnostic/DiagnosticResult";
import type {
  DiagnosticInput,
  DiagnosticResult as DiagnosticResultType,
  DiagnosticState,
} from "@/lib/types/diagnostic";
import { preferredScrollBehavior } from "@/lib/scroll";

const HERO_POINTS = ["Gratuit", "Sans inscription", "Deux minutes"];

const TRUST_POINTS: { icon: LucideIcon; title: string; description: string }[] =
  [
    {
      icon: Database,
      title: "Des données de marché",
      description:
        "Prix par nuit, occupation et saisonnalité relevés sur le marché niçois (Airbtics, Welkeys, AirDNA).",
    },
    {
      icon: Sparkles,
      title: "Une analyse assistée par IA",
      description:
        "Les caractéristiques de votre bien sont croisées avec ces données pour produire une fourchette, pas un chiffre isolé.",
    },
    {
      icon: Clock,
      title: "Une réponse immédiate",
      description:
        "L'estimation s'affiche en quelques secondes. Elle reste indicative\u00A0: une visite permet de l'affiner.",
    },
  ];

/**
 * Page /diagnostic. Enchaîne le bandeau d'ouverture, le formulaire en
 * quatre étapes, puis le résultat une fois la réponse reçue (avec
 * défilement automatique vers celui-ci).
 */
export function DiagnosticPage() {
  const [state, setState] = useState<DiagnosticState>({ status: "idle" });
  const anchorRef = useRef<HTMLDivElement | null>(null);

  const scrollToAnchor = useCallback(() => {
    // Laisse le temps au nouveau contenu de se monter avant de défiler.
    requestAnimationFrame(() => {
      anchorRef.current?.scrollIntoView({
        behavior: preferredScrollBehavior(),
        block: "start",
      });
    });
  }, []);

  const handleSuccess = useCallback(
    ({
      input,
      result,
    }: {
      input: DiagnosticInput;
      result: DiagnosticResultType;
    }) => {
      setState({ status: "success", data: result, input });
      scrollToAnchor();
    },
    [scrollToAnchor],
  );

  const handleRestart = useCallback(() => {
    setState({ status: "idle" });
    scrollToAnchor();
  }, [scrollToAnchor]);

  const showResult = state.status === "success";

  return (
    <>
      <PageHero
        eyebrow="Estimation gratuite"
        title={<>Combien peut rapporter votre bien à Nice&nbsp;?</>}
        intro="Décrivez votre bien en quatre étapes. Vous obtenez une estimation de ses revenus en location courte durée, fondée sur les données du marché niçois."
      >
        <ul className="mt-1 flex flex-wrap gap-x-6 gap-y-2 text-[15.5px] text-brume">
          {HERO_POINTS.map((point) => (
            <li key={point} className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="block size-1.5 rounded-full bg-ciel"
              />
              {point}
            </li>
          ))}
        </ul>
      </PageHero>

      <section className="bg-creme">
        <div ref={anchorRef} id="estimation" className="conteneur section-y">
          <div className="mx-auto max-w-[900px]">
            {state.status === "success" ? (
              <DiagnosticResult
                input={state.input}
                result={state.data}
                onRestart={handleRestart}
              />
            ) : (
              <DiagnosticForm onSuccess={handleSuccess} />
            )}
          </div>
        </div>
      </section>

      {/* Masqué une fois le résultat affiché, pour ne pas concurrencer ses actions. */}
      {!showResult && (
        <section className="bg-sable">
          <div className="conteneur section-y">
            <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-[clamp(24px,3vw,40px)]">
              {TRUST_POINTS.map(({ icon: Icon, title, description }) => (
                <li key={title} className="flex flex-col gap-3">
                  <Icon
                    aria-hidden="true"
                    size={34}
                    strokeWidth={1.6}
                    className="text-royal"
                  />
                  <h2 className="text-xl leading-tight">{title}</h2>
                  <p className="text-base text-ardoise">{description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
