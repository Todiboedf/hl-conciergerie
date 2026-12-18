"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Panel } from "@/components/ui/Panel";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioCard } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import {
  DIAGNOSTIC_STEPS,
  DiagnosticProgress,
} from "@/components/diagnostic/DiagnosticProgress";
import {
  CHECKBOX_CLASS,
  FIELD_CLASS,
  FIELD_LABEL_CLASS,
  SELECT_CONTENT_CLASS,
  SELECT_ITEM_CLASS,
} from "@/lib/fieldStyles";
import { preferredScrollBehavior } from "@/lib/scroll";
import { SITE } from "@/lib/site";
import {
  BATHROOM_LABELS,
  BEDROOM_LABELS,
  CURRENT_RENTAL_LABELS,
  ELEVATOR_LABELS,
  FLOOR_LABELS,
  GUEST_CAPACITY_LABELS,
  NICE_AREA_LABELS,
  PROPERTY_TYPE_LABELS,
  STANDING_LABELS,
  VIEW_LABELS,
  type BathroomCount,
  type BedroomCount,
  type CurrentRental,
  type DiagnosticInput,
  type DiagnosticResult,
  type Elevator,
  type FloorLevel,
  type GuestCapacity,
  type NiceArea,
  type PropertyType,
  type Standing,
  type ViewType,
} from "@/lib/types/diagnostic";

/**
 * Formulaire d'estimation en quatre étapes, avec validation Zod à
 * chaque étape.
 *
 * Appelle POST /api/diagnostic à l'envoi et transmet le résultat et
 * la saisie au parent via `onSuccess`, qui affiche DiagnosticResult.
 *
 * Pré-remplissage : le mini-formulaire de l'accueil arrive ici avec
 * `?quartier=...&type=...&voyageurs=...`. Les valeurs reconnues
 * initialisent les champs correspondants, les autres sont ignorées.
 */

type StepErrors = Record<string, string>;

interface FormState {
  // Étape 1
  propertyType: PropertyType | "";
  surfaceSqm: string; // string pour compat Input controlled
  bedrooms: BedroomCount | "";
  bathrooms: BathroomCount | "";
  guestCapacity: GuestCapacity | "";
  // Étape 2
  area: NiceArea | "";
  view: ViewType | "";
  floor: FloorLevel | "";
  elevator: Elevator | "";
  // Étape 3
  airConditioning: boolean;
  balcony: boolean;
  parking: boolean;
  pool: boolean;
  garden: boolean;
  standing: Standing | "";
  currentRental: CurrentRental | "";
  // Étape 4
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  rgpd: boolean;
}

const INITIAL_STATE: FormState = {
  propertyType: "",
  surfaceSqm: "",
  bedrooms: "",
  bathrooms: "",
  guestCapacity: "",
  area: "",
  view: "",
  floor: "",
  elevator: "",
  airConditioning: false,
  balcony: false,
  parking: false,
  pool: false,
  garden: false,
  standing: "",
  currentRental: "",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  rgpd: false,
};

// Schémas Zod par étape. Utilisés uniquement côté client pour
// valider avant de passer à l'étape suivante. Le serveur re-valide
// la soumission finale sur la route /api/diagnostic.
const step1Schema = z.object({
  propertyType: z.enum([
    "studio",
    "t1",
    "t2",
    "t3",
    "t4-plus",
    "maison",
    "villa",
  ]),
  surfaceSqm: z
    .number({ message: "Surface requise" })
    .int()
    .min(15, "Minimum 15 m²")
    .max(500, "Maximum 500 m²"),
  bedrooms: z.enum(["0", "1", "2", "3", "4", "5-plus"]),
  bathrooms: z.enum(["1", "2", "3-plus"]),
  guestCapacity: z.enum(["2", "3", "4", "5", "6", "7", "8", "9-plus"]),
});

const step2Schema = z.object({
  area: z.enum([
    "vieux-nice",
    "carre-or",
    "promenade",
    "port",
    "liberation",
    "mont-boron",
    "cimiez",
    "fabron",
    "saint-jean-angely",
    "californie",
    "riquier",
    "magnan",
    "saint-roch",
    "autre-nice",
    "saint-laurent-var",
    "villefranche",
    "beaulieu",
    "cap-ail",
  ]),
  view: z.enum([
    "mer-panoramique",
    "mer-partielle",
    "jardin-cour",
    "ville",
    "aucune",
  ]),
  floor: z.enum([
    "rdc",
    "1er",
    "2e",
    "3e",
    "4e",
    "5e-plus",
    "dernier",
    "villa-individuelle",
  ]),
  elevator: z.enum(["oui", "non", "non-applicable"]),
});

const step3Schema = z.object({
  standing: z.enum(["standard", "bon", "haut", "tres-haut", "exceptionnel"]),
  currentRental: z.enum(["regulier", "ponctuel", "jamais"]),
});

const step4Schema = z.object({
  firstName: z.string().trim().min(1, "Prénom requis").max(80),
  lastName: z.string().trim().min(1, "Nom requis").max(80),
  email: z.string().trim().email("Adresse e-mail invalide"),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  rgpd: z.literal(true, {
    message: "Consentement requis pour continuer",
  }),
});

export interface DiagnosticFormProps {
  onSuccess: (args: { input: DiagnosticInput; result: DiagnosticResult }) => void;
}

/** Vrai si `value` est une des clés du dictionnaire de libellés. */
function isKeyOf<T extends string>(
  labels: Record<T, string>,
  value: string | null,
): value is T {
  return value !== null && Object.hasOwn(labels, value);
}

/** État de départ du formulaire d'après les paramètres de l'adresse. */
function initialStateFromSearch(search: string): FormState {
  const params = new URLSearchParams(search);
  const area = params.get("quartier");
  const propertyType = params.get("type");
  const guestCapacity = params.get("voyageurs");

  return {
    ...INITIAL_STATE,
    area: isKeyOf(NICE_AREA_LABELS, area) ? area : "",
    propertyType: isKeyOf(PROPERTY_TYPE_LABELS, propertyType)
      ? propertyType
      : "",
    guestCapacity: isKeyOf(GUEST_CAPACITY_LABELS, guestCapacity)
      ? guestCapacity
      : "",
  };
}

const subscribeToNothing = () => () => {};
const getLocationSearch = () => window.location.search;
const getServerSearch = () => "";

/**
 * Lit les paramètres de l'adresse sans casser le rendu statique de la
 * page : vide côté serveur et pendant l'hydratation, réel ensuite.
 * Le changement de `key` réinitialise alors le formulaire avec les
 * valeurs pré-remplies.
 */
export function DiagnosticForm({ onSuccess }: DiagnosticFormProps) {
  const search = useSyncExternalStore(
    subscribeToNothing,
    getLocationSearch,
    getServerSearch,
  );

  return (
    <DiagnosticFormSteps
      key={search}
      initialState={initialStateFromSearch(search)}
      onSuccess={onSuccess}
    />
  );
}

interface DiagnosticFormStepsProps extends DiagnosticFormProps {
  initialState: FormState;
}

function DiagnosticFormSteps({
  onSuccess,
  initialState,
}: DiagnosticFormStepsProps) {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [state, setState] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<StepErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const totalSteps = DIAGNOSTIC_STEPS.length;
  const isLast = step === totalSteps - 1;

  const topRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const shownStep = useRef(step);

  // À chaque changement d'étape : si le haut du formulaire n'est plus à
  // l'écran, on y revient, puis on place le focus sur le titre de l'étape
  // pour que la lecture reprenne au bon endroit (clavier, lecteur d'écran).
  useEffect(() => {
    if (shownStep.current === step) return;
    shownStep.current = step;

    const top = topRef.current;
    if (top) {
      const offset = parseFloat(getComputedStyle(top).scrollMarginTop) || 0;
      const position = top.getBoundingClientRect().top;
      if (position < offset || position > window.innerHeight / 2) {
        top.scrollIntoView({
          behavior: preferredScrollBehavior(),
          block: "start",
        });
      }
    }
    headingRef.current?.focus({ preventScroll: true });
  }, [step]);

  const update = useCallback(<K extends keyof FormState>(key: K, value: FormState[K]) => {
    setState((s) => ({ ...s, [key]: value }));
    setErrors((e) => {
      if (!(key in e)) return e;
      const next = { ...e };
      delete next[key as string];
      return next;
    });
  }, []);

  const validateCurrentStep = useCallback((): boolean => {
    const schemas = [step1Schema, step2Schema, step3Schema, step4Schema];
    const payloads = [
      {
        propertyType: state.propertyType || undefined,
        surfaceSqm: state.surfaceSqm ? Number(state.surfaceSqm) : undefined,
        bedrooms: state.bedrooms || undefined,
        bathrooms: state.bathrooms || undefined,
        guestCapacity: state.guestCapacity || undefined,
      },
      {
        area: state.area || undefined,
        view: state.view || undefined,
        floor: state.floor || undefined,
        elevator: state.elevator || undefined,
      },
      {
        standing: state.standing || undefined,
        currentRental: state.currentRental || undefined,
      },
      {
        firstName: state.firstName,
        lastName: state.lastName,
        email: state.email,
        phone: state.phone,
        rgpd: state.rgpd || undefined,
      },
    ];

    const schema = schemas[step];
    const payload = payloads[step];
    if (!schema) return true;

    const result = schema.safeParse(payload);
    if (result.success) {
      setErrors({});
      return true;
    }

    const fieldErrors: StepErrors = {};
    for (const issue of result.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    setErrors(fieldErrors);

    // Message de politesse + défilement vers le premier champ erroné
    toast.error("Merci de compléter les champs requis avant de continuer.");
    return false;
  }, [step, state]);

  const goNext = useCallback(() => {
    if (!validateCurrentStep()) return;
    if (step < totalSteps - 1) {
      setDirection(1);
      setStep((s) => s + 1);
    }
  }, [step, totalSteps, validateCurrentStep]);

  const goBack = useCallback(() => {
    if (step === 0) return;
    setDirection(-1);
    setStep((s) => s - 1);
    setErrors({});
  }, [step]);

  const handleSubmit = useCallback(async () => {
    if (!validateCurrentStep()) return;

    // On bascule toutes les valeurs en types stricts pour l'envoi.
    const input: DiagnosticInput = {
      propertyType: state.propertyType as PropertyType,
      surfaceSqm: Number(state.surfaceSqm),
      bedrooms: state.bedrooms as BedroomCount,
      bathrooms: state.bathrooms as BathroomCount,
      guestCapacity: state.guestCapacity as GuestCapacity,
      area: state.area as NiceArea,
      view: state.view as ViewType,
      floor: state.floor as FloorLevel,
      elevator: state.elevator as Elevator,
      airConditioning: state.airConditioning,
      balcony: state.balcony,
      parking: state.parking,
      pool: state.pool,
      garden: state.garden,
      standing: state.standing as Standing,
      currentRental: state.currentRental as CurrentRental,
      firstName: state.firstName.trim(),
      lastName: state.lastName.trim(),
      email: state.email.trim(),
      phone: state.phone.trim() || undefined,
      rgpd: true,
    };

    setSubmitting(true);
    try {
      const response = await fetch("/api/diagnostic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const data = (await response.json().catch(() => ({}))) as {
        success?: boolean;
        result?: DiagnosticResult;
        error?: string;
      };

      if (!response.ok || !data.success || !data.result) {
        setSubmitting(false);
        toast.error(
          data.error ??
            "Nous n'avons pas pu calculer votre estimation. Merci de réessayer dans un instant.",
        );
        return;
      }

      toast.success("Votre estimation est prête.");
      onSuccess({ input, result: data.result });
    } catch {
      setSubmitting(false);
      toast.error(
        `Nous rencontrons une difficulté technique. Merci de réessayer ou de nous écrire à ${SITE.email}.`,
      );
    }
  }, [state, validateCurrentStep, onSuccess]);

  const stepContent = useMemo(() => {
    switch (step) {
      case 0:
        return <Step1 state={state} errors={errors} update={update} />;
      case 1:
        return <Step2 state={state} errors={errors} update={update} />;
      case 2:
        return <Step3 state={state} errors={errors} update={update} />;
      case 3:
        return <Step4 state={state} errors={errors} update={update} />;
      default:
        return null;
    }
  }, [step, state, errors, update]);

  return (
    <div
      ref={topRef}
      className="w-full scroll-mt-[calc(var(--header-height)+1.5rem)]"
    >
      <DiagnosticProgress currentStep={step} className="mb-8" />

      <Panel className="p-5 sm:p-8 lg:p-10">
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="mb-6 text-[clamp(1.375rem,2.2vw,1.75rem)] leading-tight outline-none"
        >
          {DIAGNOSTIC_STEPS[step]?.label}
        </h2>

        {/* La marge négative laisse la place aux halos de focus des champs. */}
        <div className="relative -m-1.5 overflow-hidden p-1.5">
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.div
              key={step}
              custom={direction}
              initial={{ opacity: 0, x: direction === 1 ? 24 : -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction === 1 ? -24 : 24 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {stepContent}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex flex-col-reverse gap-4 border-t border-ligne pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            {step > 0 && !submitting && (
              <PremiumButton
                variant="ghost"
                type="button"
                onClick={goBack}
                className="px-1"
              >
                <ArrowLeft aria-hidden="true" size={18} strokeWidth={2} />
                Retour
              </PremiumButton>
            )}
          </div>

          <PremiumButton
            size="lg"
            type="button"
            onClick={isLast ? handleSubmit : goNext}
            disabled={submitting}
            className="w-full sm:w-auto"
          >
            {submitting ? (
              <>
                <Loader2
                  aria-hidden="true"
                  size={18}
                  strokeWidth={2}
                  className="animate-spin"
                />
                Analyse en cours
              </>
            ) : isLast ? (
              "Obtenir mon estimation"
            ) : (
              <>
                Suivant
                <ArrowRight aria-hidden="true" size={18} strokeWidth={2} />
              </>
            )}
          </PremiumButton>
        </div>
      </Panel>
    </div>
  );
}

/* ============================================================
   BRIQUES COMMUNES AUX ÉTAPES
   ============================================================ */

interface StepProps {
  state: FormState;
  errors: StepErrors;
  update: <K extends keyof FormState>(key: K, value: FormState[K]) => void;
}

/** Champ : libellé, contrôle, message d'erreur éventuel. */
function Field({
  label,
  required,
  error,
  htmlFor,
  labelId,
  className,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  /** Identifiant du contrôle (saisie, déclencheur de liste). */
  htmlFor?: string;
  /** Identifiant du libellé, pour `aria-labelledby` d'un groupe radio. */
  labelId?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <Label htmlFor={htmlFor} id={labelId} className={FIELD_LABEL_CLASS}>
        {label}
        {required && (
          <span aria-hidden="true" className="text-royal">
            *
          </span>
        )}
      </Label>
      {children}
      {error && (
        <p role="alert" className="text-[13px] font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

/** Liste déroulante alimentée par un dictionnaire de libellés. */
function LabelSelect<T extends string>({
  id,
  value,
  labels,
  placeholder,
  onChange,
  contentClassName,
}: {
  id: string;
  value: T | "";
  labels: Record<T, string>;
  placeholder: string;
  onChange: (value: T | "") => void;
  contentClassName?: string;
}) {
  return (
    <Select
      value={value || undefined}
      onValueChange={(next) => onChange((next ?? "") as T | "")}
    >
      <SelectTrigger
        id={id}
        className={cn(FIELD_CLASS, !value && "text-ardoise/80")}
      >
        <SelectValue placeholder={placeholder}>
          {(selected: T | null) => (selected ? labels[selected] : placeholder)}
        </SelectValue>
      </SelectTrigger>
      <SelectContent className={cn(SELECT_CONTENT_CLASS, contentClassName)}>
        {(Object.keys(labels) as T[]).map((key) => (
          <SelectItem key={key} value={key} className={SELECT_ITEM_CLASS}>
            {labels[key]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

/* ========== ÉTAPE 1 : VOTRE BIEN ========== */

const PROPERTY_TYPE_DESCRIPTIONS: Record<PropertyType, string> = {
  studio: "Pièce unique",
  t1: "1 pièce + cuisine",
  t2: "1 chambre séparée",
  t3: "2 chambres",
  "t4-plus": "3 chambres et plus",
  maison: "De ville ou individuelle",
  villa: "Avec jardin ou terrasse",
};

function Step1({ state, errors, update }: StepProps) {
  return (
    <div className="flex flex-col gap-7">
      <Field
        label="Type de bien"
        labelId="diag-type-label"
        required
        error={errors.propertyType}
      >
        <RadioGroup
          aria-labelledby="diag-type-label"
          value={state.propertyType || undefined}
          onValueChange={(value) =>
            update("propertyType", value as PropertyType)
          }
          className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {(Object.keys(PROPERTY_TYPE_LABELS) as PropertyType[]).map((type) => (
            <RadioCard
              key={type}
              value={type}
              label={PROPERTY_TYPE_LABELS[type]}
              description={PROPERTY_TYPE_DESCRIPTIONS[type]}
            />
          ))}
        </RadioGroup>
      </Field>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <Field
          label="Surface habitable (m²)"
          htmlFor="diag-surface"
          required
          error={errors.surfaceSqm}
        >
          <Input
            id="diag-surface"
            type="number"
            min={15}
            max={500}
            inputMode="numeric"
            value={state.surfaceSqm}
            onChange={(e) => update("surfaceSqm", e.target.value)}
            className={FIELD_CLASS}
            placeholder="Ex. 65"
          />
        </Field>

        <Field
          label="Nombre de chambres"
          htmlFor="diag-bedrooms"
          required
          error={errors.bedrooms}
        >
          <LabelSelect<BedroomCount>
            id="diag-bedrooms"
            value={state.bedrooms}
            labels={BEDROOM_LABELS}
            placeholder="Choisir"
            onChange={(value) => update("bedrooms", value)}
          />
        </Field>

        <Field
          label="Salles de bain"
          htmlFor="diag-bathrooms"
          required
          error={errors.bathrooms}
        >
          <LabelSelect<BathroomCount>
            id="diag-bathrooms"
            value={state.bathrooms}
            labels={BATHROOM_LABELS}
            placeholder="Choisir"
            onChange={(value) => update("bathrooms", value)}
          />
        </Field>
      </div>

      <Field
        label="Nombre de voyageurs accueillis"
        htmlFor="diag-guests"
        required
        error={errors.guestCapacity}
      >
        <LabelSelect<GuestCapacity>
          id="diag-guests"
          value={state.guestCapacity}
          labels={GUEST_CAPACITY_LABELS}
          placeholder="Nombre de voyageurs"
          onChange={(value) => update("guestCapacity", value)}
        />
      </Field>
    </div>
  );
}

/* ========== ÉTAPE 2 : LOCALISATION ========== */

function Step2({ state, errors, update }: StepProps) {
  return (
    <div className="flex flex-col gap-7">
      <Field label="Quartier" htmlFor="diag-area" required error={errors.area}>
        <LabelSelect<NiceArea>
          id="diag-area"
          value={state.area}
          labels={NICE_AREA_LABELS}
          placeholder="Choisir un quartier"
          onChange={(value) => update("area", value)}
          contentClassName="max-h-[320px]"
        />
      </Field>

      <Field
        label="Vue depuis le bien"
        labelId="diag-view-label"
        required
        error={errors.view}
      >
        <RadioGroup
          aria-labelledby="diag-view-label"
          value={state.view || undefined}
          onValueChange={(value) => update("view", value as ViewType)}
          className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
        >
          {(Object.keys(VIEW_LABELS) as ViewType[]).map((key) => (
            <RadioCard key={key} value={key} label={VIEW_LABELS[key]} />
          ))}
        </RadioGroup>
      </Field>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Field label="Étage" htmlFor="diag-floor" required error={errors.floor}>
          <LabelSelect<FloorLevel>
            id="diag-floor"
            value={state.floor}
            labels={FLOOR_LABELS}
            placeholder="Choisir"
            onChange={(value) => update("floor", value)}
          />
        </Field>

        <Field
          label="Ascenseur"
          labelId="diag-elevator-label"
          required
          error={errors.elevator}
        >
          <RadioGroup
            aria-labelledby="diag-elevator-label"
            value={state.elevator || undefined}
            onValueChange={(value) => update("elevator", value as Elevator)}
            className="grid grid-cols-1 gap-2.5 sm:grid-cols-3"
          >
            {(Object.keys(ELEVATOR_LABELS) as Elevator[]).map((key) => (
              <RadioCard key={key} value={key} label={ELEVATOR_LABELS[key]} />
            ))}
          </RadioGroup>
        </Field>
      </div>
    </div>
  );
}

/* ========== ÉTAPE 3 : ÉQUIPEMENTS ========== */

const STANDING_DESCRIPTIONS: Record<Standing, string> = {
  standard: "Finition correcte, pas de valorisation particulière",
  bon: "Rénovation récente, équipement soigné",
  haut: "Matériaux de qualité, décoration travaillée",
  "tres-haut": "Prestations haut de gamme, mobilier de designer",
  exceptionnel: "Bien d'exception, rare sur le marché",
};

const EQUIPMENTS: Array<{
  key: keyof Pick<
    FormState,
    "airConditioning" | "balcony" | "parking" | "pool" | "garden"
  >;
  label: string;
  hint: string;
}> = [
  { key: "airConditioning", label: "Climatisation", hint: "Très demandée l'été" },
  { key: "balcony", label: "Balcon ou terrasse", hint: "Relève le prix par nuit" },
  { key: "parking", label: "Parking privé", hint: "Rare à Nice" },
  { key: "pool", label: "Piscine privée", hint: "Pèse lourd en haute saison" },
  { key: "garden", label: "Jardin privatif", hint: "Valorise les villas" },
];

function Step3({ state, errors, update }: StepProps) {
  return (
    <div className="flex flex-col gap-8">
      <Field label="Équipements principaux" labelId="diag-equip-label">
        <div
          role="group"
          aria-labelledby="diag-equip-label"
          className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
        >
          {EQUIPMENTS.map((item) => {
            const id = `diag-equip-${item.key}`;
            return (
              <label
                key={item.key}
                htmlFor={id}
                className={cn(
                  "flex cursor-pointer items-start justify-between gap-4 rounded-xl border px-4 py-3.5 transition-colors",
                  state[item.key]
                    ? "border-royal bg-royal/5"
                    : "border-input bg-white hover:border-royal/60",
                )}
              >
                <span className="flex flex-1 flex-col gap-0.5">
                  <span className="text-[15px] leading-tight font-medium text-marine">
                    {item.label}
                  </span>
                  <span className="text-[13.5px] leading-snug text-ardoise">
                    {item.hint}
                  </span>
                </span>
                <Switch
                  id={id}
                  checked={state[item.key]}
                  onCheckedChange={(value) => update(item.key, Boolean(value))}
                />
              </label>
            );
          })}
        </div>
      </Field>

      <Field
        label="Standing général du bien"
        labelId="diag-standing-label"
        required
        error={errors.standing}
      >
        <RadioGroup
          aria-labelledby="diag-standing-label"
          value={state.standing || undefined}
          onValueChange={(value) => update("standing", value as Standing)}
          className="grid grid-cols-1 gap-2.5 md:grid-cols-2"
        >
          {(Object.keys(STANDING_LABELS) as Standing[]).map((key) => (
            <RadioCard
              key={key}
              value={key}
              label={STANDING_LABELS[key]}
              description={STANDING_DESCRIPTIONS[key]}
            />
          ))}
        </RadioGroup>
      </Field>

      <Field
        label="Le bien est-il déjà loué en courte durée&nbsp;?"
        labelId="diag-rental-label"
        required
        error={errors.currentRental}
      >
        <RadioGroup
          aria-labelledby="diag-rental-label"
          value={state.currentRental || undefined}
          onValueChange={(value) =>
            update("currentRental", value as CurrentRental)
          }
          className="grid grid-cols-1 gap-2.5 md:grid-cols-3"
        >
          {(Object.keys(CURRENT_RENTAL_LABELS) as CurrentRental[]).map((key) => (
            <RadioCard
              key={key}
              value={key}
              label={CURRENT_RENTAL_LABELS[key]}
            />
          ))}
        </RadioGroup>
      </Field>
    </div>
  );
}

/* ========== ÉTAPE 4 : VOS COORDONNÉES ========== */

function Step4({ state, errors, update }: StepProps) {
  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field
          label="Prénom"
          htmlFor="diag-firstname"
          required
          error={errors.firstName}
        >
          <Input
            id="diag-firstname"
            type="text"
            autoComplete="given-name"
            value={state.firstName}
            onChange={(e) => update("firstName", e.target.value)}
            className={FIELD_CLASS}
            placeholder="Votre prénom"
          />
        </Field>

        <Field
          label="Nom"
          htmlFor="diag-lastname"
          required
          error={errors.lastName}
        >
          <Input
            id="diag-lastname"
            type="text"
            autoComplete="family-name"
            value={state.lastName}
            onChange={(e) => update("lastName", e.target.value)}
            className={FIELD_CLASS}
            placeholder="Votre nom"
          />
        </Field>
      </div>

      <Field label="E-mail" htmlFor="diag-email" required error={errors.email}>
        <Input
          id="diag-email"
          type="email"
          autoComplete="email"
          value={state.email}
          onChange={(e) => update("email", e.target.value)}
          className={FIELD_CLASS}
          placeholder="vous@exemple.com"
        />
      </Field>

      <Field
        label="Téléphone (facultatif)"
        htmlFor="diag-phone"
        error={errors.phone}
      >
        <Input
          id="diag-phone"
          type="tel"
          autoComplete="tel"
          value={state.phone}
          onChange={(e) => update("phone", e.target.value)}
          className={FIELD_CLASS}
          placeholder="06 12 34 56 78"
        />
      </Field>

      <div className="flex flex-col gap-1.5 pt-1">
        <div className="flex items-start gap-3">
          <Checkbox
            id="diag-rgpd"
            checked={state.rgpd}
            onCheckedChange={(checked) => update("rgpd", checked === true)}
            className={CHECKBOX_CLASS}
          />
          <Label
            htmlFor="diag-rgpd"
            className="block cursor-pointer text-sm leading-[1.6] font-normal text-ardoise"
          >
            J&apos;accepte que {SITE.name} traite mes données pour me fournir
            une estimation et me recontacter dans le cadre de ma demande.{" "}
            <a
              href="/confidentialite"
              className="text-royal underline underline-offset-2 hover:text-marine"
            >
              Voir la politique de confidentialité
            </a>
            .
          </Label>
        </div>
        {errors.rgpd && (
          <p role="alert" className="text-[13px] font-medium text-destructive">
            {errors.rgpd}
          </p>
        )}
      </div>

      <p className="text-sm text-ardoise">
        Votre estimation s&apos;affiche en quelques secondes, à partir des
        caractéristiques que vous venez de renseigner.
      </p>
    </div>
  );
}
