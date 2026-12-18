/**
 * Apparence commune des champs de formulaire (contact et estimation).
 * Les primitives de `components/ui/` restent neutres : on leur passe
 * ces classes pour obtenir le rendu Cap Rivage.
 */

/**
 * Champ de saisie, déclencheur de liste déroulante.
 * `data-[size=default]:h-[52px]` remplace la hauteur par défaut du
 * déclencheur de `components/ui/select.tsx`, sans effet sur un champ.
 */
export const FIELD_CLASS =
  "h-[52px] data-[size=default]:h-[52px] w-full rounded-xl border-input bg-white px-3.5 text-base text-marine placeholder:text-ardoise/80 focus-visible:border-royal focus-visible:ring-royal/25 md:text-base";

/** Zone de texte multiligne. */
export const TEXTAREA_CLASS =
  "min-h-[140px] w-full resize-y rounded-xl border-input bg-white px-3.5 py-3 text-base text-marine placeholder:text-ardoise/80 focus-visible:border-royal focus-visible:ring-royal/25 md:text-base";

/** Libellé au-dessus d'un champ. */
export const FIELD_LABEL_CLASS =
  "font-display text-sm font-semibold tracking-normal text-marine";

/** Panneau d'une liste déroulante. */
export const SELECT_CONTENT_CLASS =
  "rounded-xl border border-ligne bg-white p-1 text-marine";

/** Ligne d'une liste déroulante. */
export const SELECT_ITEM_CLASS =
  "rounded-lg py-2 text-[15px] text-marine focus:bg-sable focus:text-marine";

/** Case à cocher. */
export const CHECKBOX_CLASS =
  "mt-0.5 size-5 shrink-0 rounded-[5px] border-input bg-white data-checked:border-royal data-checked:bg-royal data-checked:text-white";
