"use client";

import { useState } from "react";
import { Check, Loader2, Mail, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { AccentBar } from "@/components/ui/AccentBar";
import { Panel } from "@/components/ui/Panel";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { PACKS } from "@/lib/packs";
import { SITE } from "@/lib/site";
import {
  PROPERTY_TYPE_LABELS,
  NICE_AREA_LABELS,
  type DiagnosticInput,
  type DiagnosticResult as DiagnosticResultType,
} from "@/lib/types/diagnostic";

/**
 * Écran de résultat de l'estimation : le revenu mensuel estimé et sa
 * fourchette, trois repères (occupation, prix par nuit, revenu
 * annuel), l'explication, les atouts, les pistes d'amélioration, la
 * formule recommandée et les suites possibles.
 */

interface DiagnosticResultProps {
  input: DiagnosticInput;
  result: DiagnosticResultType;
  onRestart: () => void;
}

function fmtEur(value: number): string {
  return `${Math.round(value).toLocaleString("fr-FR")}\u00A0€`;
}

export function DiagnosticResult({
  input,
  result,
  onRestart,
}: DiagnosticResultProps) {
  const [emailStatus, setEmailStatus] = useState<"idle" | "loading" | "sent">(
    "idle",
  );

  const pack = PACKS.find((p) => p.id === result.packRecommande);

  const handleSendEmail = async () => {
    if (emailStatus !== "idle") return;
    setEmailStatus("loading");
    try {
      const response = await fetch("/api/diagnostic/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          input: {
            firstName: input.firstName,
            lastName: input.lastName,
            email: input.email,
            propertyType: input.propertyType,
            area: input.area,
            standing: input.standing,
            surfaceSqm: input.surfaceSqm,
          },
          result,
        }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        success?: boolean;
        error?: string;
      };
      if (!response.ok || !data.success) {
        setEmailStatus("idle");
        toast.error(
          data.error ??
            "Impossible d'envoyer l'estimation par e-mail. Merci de réessayer.",
        );
        return;
      }
      setEmailStatus("sent");
      toast.success(
        `Estimation envoyée à ${input.email}. Pensez à vérifier vos indésirables.`,
      );
    } catch {
      setEmailStatus("idle");
      toast.error(
        "Impossible d'envoyer l'estimation par e-mail. Merci de réessayer.",
      );
    }
  };

  return (
    <div className="flex w-full flex-col gap-6">
      {/* Estimation principale */}
      <Panel className="flex flex-col items-center gap-4 p-6 text-center sm:p-10 lg:p-14">
        <p className="surtitre">Votre estimation</p>
        <h2 className="text-xl text-ardoise">Votre bien peut générer</h2>
        <p className="font-display text-[clamp(2.75rem,10vw,6rem)] leading-none font-extrabold break-words text-royal">
          {fmtEur(result.revenuMensuelEstime.central)}
        </p>
        <p className="text-base text-ardoise">
          par mois en moyenne, avec une gestion {SITE.name}
        </p>
        <AccentBar align="center" />
        <p className="rounded-2xl bg-creme px-6 py-4 text-base text-marine">
          Fourchette indicative&nbsp;: entre{" "}
          <strong className="font-semibold text-royal">
            {fmtEur(result.revenuNetProprietaire.min)}
          </strong>{" "}
          et{" "}
          <strong className="font-semibold text-royal">
            {fmtEur(result.revenuNetProprietaire.max)}
          </strong>{" "}
          nets par an pour le propriétaire
        </p>
        <p className="text-sm text-ardoise">
          {PROPERTY_TYPE_LABELS[input.propertyType]} · {input.surfaceSqm}
          &nbsp;m² · {NICE_AREA_LABELS[input.area]}
        </p>
      </Panel>

      {/* Trois repères */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <MetricCard
          label="Taux d'occupation estimé"
          value={`${result.tauxOccupationEstime}\u00A0%`}
          hint="Moyenne sur l'année"
        />
        <MetricCard
          label="Prix moyen par nuit"
          value={fmtEur(result.adrEstime)}
          hint="Toutes saisons confondues"
        />
        <MetricCard
          label="Revenu annuel brut"
          value={fmtEur(result.revenuAnnuelEstime.central)}
          hint={`Entre ${fmtEur(result.revenuAnnuelEstime.min)} et ${fmtEur(result.revenuAnnuelEstime.max)}`}
        />
      </div>

      {/* Explication */}
      <Panel className="flex flex-col gap-3 p-6 sm:p-8">
        <h3 className="text-[22px] leading-tight">Pourquoi cette estimation</h3>
        <p className="text-base leading-[1.7] text-ardoise">
          {result.justification}
        </p>
      </Panel>

      {/* Atouts et pistes */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ResultList title="Les atouts de votre bien" items={result.pointsForts} />
        <ResultList
          title="Pour aller plus loin"
          items={result.optimisationsPossibles}
        />
      </div>

      {/* Formule recommandée */}
      <div className="sur-bleu flex flex-col gap-6 rounded-3xl bg-royal p-6 text-white sm:p-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex max-w-xl flex-col gap-3">
          <p className="surtitre surtitre-clair">Notre recommandation</p>
          <h3 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-[1.1]">
            Formule {pack?.name ?? result.packRecommande}
          </h3>
          <AccentBar />
          <p className="text-[15px] font-medium text-ecume">
            Commission de {result.commissionHL}&nbsp;% sur les revenus du bien
          </p>
          <p className="text-base leading-[1.7] text-brume">
            {result.raisonPackRecommande}
          </p>
        </div>
        <PremiumButton
          href={`/services#${result.packRecommande}`}
          variant="secondary"
          surface="bleu"
          size="lg"
          withArrow
          className="shrink-0 self-start font-semibold lg:self-auto"
        >
          Voir le détail
        </PremiumButton>
      </div>

      {/* Suites possibles */}
      <div className="flex flex-col items-center gap-4 pt-4 text-center">
        <h3 className="text-[clamp(1.5rem,3vw,2.25rem)] leading-tight">
          Parlons de votre bien
        </h3>
        <p className="max-w-xl text-base text-ardoise">
          Une estimation automatique reste indicative. Une visite et un
          échange permettent de l&apos;affiner.
        </p>
        <div className="mt-2 flex flex-col items-center gap-3.5 sm:flex-row">
          <PremiumButton href="/contact" size="lg" withArrow>
            Prendre rendez-vous
          </PremiumButton>
          <PremiumButton
            variant="secondary"
            size="lg"
            onClick={handleSendEmail}
            disabled={emailStatus !== "idle"}
            className="font-semibold"
          >
            {emailStatus === "loading" ? (
              <>
                <Loader2
                  aria-hidden="true"
                  size={18}
                  strokeWidth={2}
                  className="animate-spin"
                />
                Envoi en cours
              </>
            ) : emailStatus === "sent" ? (
              <>
                <Check aria-hidden="true" size={18} strokeWidth={2} />
                Estimation envoyée
              </>
            ) : (
              <>
                <Mail aria-hidden="true" size={18} strokeWidth={2} />
                Recevoir par e-mail
              </>
            )}
          </PremiumButton>
        </div>
        <PremiumButton variant="ghost" type="button" onClick={onRestart}>
          <RotateCcw aria-hidden="true" size={16} strokeWidth={2} />
          Refaire une estimation
        </PremiumButton>
      </div>

      <p className="mx-auto max-w-3xl px-4 text-center text-[13.5px] leading-[1.7] text-ardoise">
        Cette estimation est indicative et non contractuelle. Le revenu réel
        dépend de nombreux facteurs&nbsp;: qualité de la gestion et des photos,
        prix pratiqués, saisonnalité, événements locaux.
      </p>
    </div>
  );
}

interface MetricCardProps {
  label: string;
  value: string;
  hint: string;
}

function MetricCard({ label, value, hint }: MetricCardProps) {
  return (
    <Panel className="flex flex-col gap-2 px-6 py-6">
      <p className="text-sm font-medium text-ardoise">{label}</p>
      <p className="font-display text-[clamp(1.75rem,3.2vw,2.5rem)] leading-none text-marine">
        {value}
      </p>
      <p className="text-[13.5px] text-ardoise">{hint}</p>
    </Panel>
  );
}

function ResultList({ title, items }: { title: string; items: string[] }) {
  return (
    <Panel className="flex flex-col gap-4 p-6 sm:p-8">
      <h3 className="text-[22px] leading-tight">{title}</h3>
      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <Check
              aria-hidden="true"
              size={20}
              strokeWidth={2.2}
              className="mt-0.5 shrink-0 text-royal"
            />
            <span className="text-[15.5px] leading-[1.6] text-ardoise">
              {item}
            </span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
