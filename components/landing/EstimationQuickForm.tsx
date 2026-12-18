import Form from "next/form";
import { PremiumButton } from "@/components/ui/PremiumButton";
import {
  GUEST_CAPACITY_LABELS,
  NICE_AREA_LABELS,
  PROPERTY_TYPE_LABELS,
  type GuestCapacity,
  type NiceArea,
  type PropertyType,
} from "@/lib/types/diagnostic";

const DEFAULT_AREA: NiceArea = "carre-or";
const DEFAULT_TYPE: PropertyType = "t2";
const DEFAULT_GUESTS: GuestCapacity = "4";

const FIELD_CLASS =
  "min-h-[52px] w-full rounded-xl border border-input bg-white px-3.5 text-base text-marine";
const LABEL_CLASS = "font-display text-sm font-semibold tracking-normal";

/**
 * Trois questions pour démarrer l'estimation depuis l'accueil.
 * Le formulaire part en GET vers /diagnostic, qui pré-remplit les
 * champs correspondants (`quartier`, `type`, `voyageurs`).
 * Fonctionne sans JavaScript.
 */
export function EstimationQuickForm() {
  return (
    <Form
      action="/diagnostic"
      className="sur-clair flex flex-[1_1_360px] flex-col gap-[18px] rounded-[26px] bg-creme p-[clamp(24px,3vw,36px)] text-marine"
    >
      <h3 className="text-[22px] leading-tight">
        Votre bien en trois questions
      </h3>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="est-quartier" className={LABEL_CLASS}>
          Quartier
        </label>
        <select
          id="est-quartier"
          name="quartier"
          defaultValue={DEFAULT_AREA}
          className={FIELD_CLASS}
        >
          {Object.entries(NICE_AREA_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="est-type" className={LABEL_CLASS}>
          Type de bien
        </label>
        <select
          id="est-type"
          name="type"
          defaultValue={DEFAULT_TYPE}
          className={FIELD_CLASS}
        >
          {Object.entries(PROPERTY_TYPE_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="est-voyageurs" className={LABEL_CLASS}>
          Nombre de voyageurs
        </label>
        <select
          id="est-voyageurs"
          name="voyageurs"
          defaultValue={DEFAULT_GUESTS}
          className={FIELD_CLASS}
        >
          {Object.entries(GUEST_CAPACITY_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <PremiumButton type="submit" size="lg">
        Lancer mon estimation
      </PremiumButton>

      <p className="text-[13.5px] leading-normal text-ardoise">
        Aucune carte bancaire requise. Vos données restent confidentielles.
      </p>
    </Form>
  );
}
