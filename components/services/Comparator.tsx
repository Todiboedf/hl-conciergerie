import { Check, Minus } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PACKS } from "@/lib/packs";
import type { PackId } from "@/lib/types";
import { cn } from "@/lib/utils";

type CellValue = boolean | string;

type ComparatorRow = { feature: string } & Record<PackId, CellValue>;

interface ComparatorGroup {
  title: string;
  rows: ComparatorRow[];
}

/**
 * Ce que comprend chaque formule, ligne par ligne.
 * `true` : inclus. `false` : non inclus. Une chaîne précise le niveau.
 * N'écrire ici que ce que l'équipe assure réellement.
 */
const GROUPS: ComparatorGroup[] = [
  {
    title: "Mise en location",
    rows: [
      {
        feature: "Création et optimisation des annonces",
        essentiel: true,
        premium: true,
        signature: true,
      },
      {
        feature: "Photos professionnelles",
        essentiel: false,
        premium: true,
        signature: true,
      },
      {
        feature: "Prix ajustés au quotidien",
        essentiel: false,
        premium: true,
        signature: true,
      },
      {
        feature: "Diffusion",
        essentiel: "Airbnb, Booking, Vrbo",
        premium: "Et d'autres plateformes",
        signature: "Et d'autres plateformes",
      },
    ],
  },
  {
    title: "Séjours",
    rows: [
      {
        feature: "Réservations et échanges voyageurs, 7j/7",
        essentiel: true,
        premium: true,
        signature: true,
      },
      {
        feature: "Accueil à l'arrivée et au départ",
        essentiel: true,
        premium: true,
        signature: true,
      },
      {
        feature: "Ménage et linge professionnel",
        essentiel: true,
        premium: true,
        signature: "Linge haut de gamme",
      },
      {
        feature: "Kit d'accueil",
        essentiel: true,
        premium: true,
        signature: "Sur mesure",
      },
      {
        feature: "Recommandations aux voyageurs",
        essentiel: false,
        premium: true,
        signature: true,
      },
    ],
  },
  {
    title: "Suivi du bien",
    rows: [
      {
        feature: "Vérification du cadre légal avant démarrage",
        essentiel: true,
        premium: true,
        signature: true,
      },
      {
        feature: "Maintenance et suivi des artisans",
        essentiel: false,
        premium: true,
        signature: true,
      },
      {
        feature: "Bilan annuel et plan de valorisation",
        essentiel: false,
        premium: false,
        signature: true,
      },
    ],
  },
  {
    title: "Relation propriétaire",
    rows: [
      {
        feature: "Relevé mensuel et reversement",
        essentiel: true,
        premium: true,
        signature: true,
      },
      {
        feature: "Comparaison avec le marché niçois",
        essentiel: false,
        premium: true,
        signature: true,
      },
      {
        feature: "Point avec votre gestionnaire",
        essentiel: "Sur demande",
        premium: "Trimestriel",
        signature: "Dédié, 7j/7",
      },
      {
        feature: "Conciergerie pour vos propres séjours",
        essentiel: false,
        premium: false,
        signature: true,
      },
    ],
  },
];

function Cell({ value }: { value: CellValue }) {
  if (value === true) {
    return (
      <>
        <Check
          aria-hidden="true"
          size={20}
          strokeWidth={2.2}
          className="mx-auto text-royal"
        />
        <span className="sr-only">Inclus</span>
      </>
    );
  }
  if (value === false) {
    return (
      <>
        <Minus
          aria-hidden="true"
          size={18}
          strokeWidth={2}
          className="mx-auto text-ardoise/60"
        />
        <span className="sr-only">Non inclus</span>
      </>
    );
  }
  return (
    <span className="block text-[13.5px] leading-snug text-balance text-marine md:text-[14.5px]">
      {value}
    </span>
  );
}

/**
 * Tableau comparatif des trois formules.
 *
 * À partir de 640 px : un tableau classique, quatre colonnes.
 * En dessous : chaque prestation occupe une ligne entière, ses trois
 * valeurs en dessous, sous les noms des formules. Aucun défilement
 * horizontal. Les rôles ARIA sont écrits en toutes lettres parce que
 * changer le `display` d'un tableau peut lui faire perdre sa sémantique
 * dans certains navigateurs.
 *
 * L'en-tête reste collé sous le bandeau du site pendant la lecture.
 * Le cadre utilise `overflow: clip` (et non `hidden`) pour ne pas
 * bloquer ce comportement.
 */
export function Comparator() {
  return (
    <section className="bg-sable">
      <div className="conteneur section-y flex flex-col gap-[clamp(32px,4vw,52px)]">
        <SectionHeading
          eyebrow="Comparer"
          title="Les trois formules, ligne par ligne"
        />

        <div className="relative overflow-clip rounded-3xl bg-white">
          <table
            role="table"
            className="block w-full border-collapse text-left sm:table sm:table-fixed"
          >
            <caption className="sr-only">
              Ce que comprend chaque formule
            </caption>
            <thead
              role="rowgroup"
              className="sticky top-[calc(var(--header-height)+1px)] z-10 block bg-white shadow-[0_1px_0_var(--color-ligne)] sm:table-header-group"
            >
              <tr role="row" className="grid grid-cols-3 sm:table-row">
                <th
                  role="columnheader"
                  scope="col"
                  className="hidden bg-white sm:table-cell sm:w-[34%] md:w-[40%]"
                >
                  <span className="sr-only">Prestation</span>
                </th>
                {PACKS.map((pack) => (
                  <th
                    key={pack.id}
                    role="columnheader"
                    scope="col"
                    className={cn(
                      "block px-2 py-4 text-center sm:table-cell sm:px-4 sm:py-5 sm:align-bottom",
                      pack.highlighted ? "bg-royal text-white" : "bg-white",
                    )}
                  >
                    <span className="block font-display text-base sm:text-lg">
                      {pack.name}
                    </span>
                    <span
                      className={cn(
                        "block text-sm font-normal",
                        pack.highlighted ? "text-brume" : "text-ardoise",
                      )}
                    >
                      {pack.commission}&nbsp;%
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            {GROUPS.map((group) => (
              <tbody
                key={group.title}
                role="rowgroup"
                className="block sm:table-row-group"
              >
                <tr role="row" className="block bg-creme sm:table-row">
                  <th
                    role="rowheader"
                    scope="rowgroup"
                    colSpan={4}
                    className="surtitre block px-4 py-3 text-left sm:table-cell sm:px-6"
                  >
                    {group.title}
                  </th>
                </tr>
                {group.rows.map((row) => (
                  <tr
                    key={row.feature}
                    role="row"
                    className="grid grid-cols-3 border-t border-ligne sm:table-row"
                  >
                    <th
                      role="rowheader"
                      scope="row"
                      className="col-span-3 block px-4 pt-4 pb-1 text-[15px] leading-snug font-medium text-marine sm:table-cell sm:px-6 sm:py-4 sm:text-[15.5px] sm:font-normal"
                    >
                      {row.feature}
                    </th>
                    {PACKS.map((pack) => (
                      <td
                        key={pack.id}
                        role="cell"
                        className="block px-2 pt-1.5 pb-4 text-center sm:table-cell sm:px-4 sm:py-4"
                      >
                        <Cell value={row[pack.id]} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </div>
    </section>
  );
}
