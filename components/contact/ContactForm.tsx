"use client";

import { useState, type FormEvent } from "react";
import { Loader2, Send, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Panel } from "@/components/ui/Panel";
import { PremiumButton } from "@/components/ui/PremiumButton";
import {
  CHECKBOX_CLASS,
  FIELD_CLASS,
  FIELD_LABEL_CLASS,
  SELECT_CONTENT_CLASS,
  SELECT_ITEM_CLASS,
  TEXTAREA_CLASS,
} from "@/lib/fieldStyles";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

type PropertyType = "" | "appartement" | "maison" | "villa";

const PROPERTY_TYPE_OPTIONS: { value: Exclude<PropertyType, "">; label: string }[] =
  [
    { value: "appartement", label: "Appartement" },
    { value: "maison", label: "Maison" },
    { value: "villa", label: "Villa" },
  ];

interface FormState {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  propertyType: PropertyType;
  location: string;
  message: string;
  rgpd: boolean;
}

const INITIAL_STATE: FormState = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  propertyType: "",
  location: "",
  message: "",
  rgpd: false,
};

type Status = "idle" | "loading" | "success" | "error";

/** Champ de formulaire : libellé au-dessus, astérisque si requis. */
function Field({
  label,
  htmlFor,
  required = false,
  children,
  className,
}: {
  label: string;
  htmlFor?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <Label htmlFor={htmlFor} className={FIELD_LABEL_CLASS}>
        {label}
        {required && (
          <span aria-hidden="true" className="text-royal">
            *
          </span>
        )}
      </Label>
      {children}
    </div>
  );
}

/**
 * Formulaire de contact. Gère l'état local, la validation minimale
 * côté client, l'appel à /api/contact et les messages de retour.
 */
export function ContactForm() {
  const [state, setState] = useState<FormState>(INITIAL_STATE);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Vérifications de courtoisie côté client (le serveur valide à nouveau).
    if (
      !state.firstName.trim() ||
      !state.lastName.trim() ||
      !state.email.trim() ||
      !state.propertyType ||
      !state.location.trim() ||
      state.message.trim().length < 10
    ) {
      toast.error("Merci de compléter l'ensemble des champs requis.");
      return;
    }
    if (!state.rgpd) {
      toast.error(
        "Vous devez accepter notre politique de confidentialité pour nous écrire.",
      );
      return;
    }

    setStatus("loading");
    setErrorMessage("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(state),
      });

      const data = (await response.json().catch(() => ({}))) as {
        success?: boolean;
        error?: string;
      };

      if (!response.ok || !data.success) {
        // Le message reste dans le formulaire : rien n'est perdu.
        setStatus("error");
        setErrorMessage(
          data.error ??
            "Une erreur est survenue lors de l'envoi. Merci de réessayer.",
        );
        return;
      }

      setStatus("success");
      toast.success(
        "Votre demande a bien été reçue. Nous vous répondons sous 24 heures.",
      );
      setState(INITIAL_STATE);
    } catch {
      setStatus("error");
      setErrorMessage(
        "Impossible d'envoyer votre message pour le moment. Merci de réessayer.",
      );
    }
  }

  const isLoading = status === "loading";
  const isSuccess = status === "success";

  return (
    <Panel className="p-6 sm:p-8 lg:p-10">
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Field label="Prénom" htmlFor="contact-firstname" required>
            <Input
              id="contact-firstname"
              type="text"
              autoComplete="given-name"
              required
              value={state.firstName}
              onChange={(e) =>
                setState((s) => ({ ...s, firstName: e.target.value }))
              }
              disabled={isLoading}
              className={FIELD_CLASS}
              placeholder="Votre prénom"
            />
          </Field>

          <Field label="Nom" htmlFor="contact-lastname" required>
            <Input
              id="contact-lastname"
              type="text"
              autoComplete="family-name"
              required
              value={state.lastName}
              onChange={(e) =>
                setState((s) => ({ ...s, lastName: e.target.value }))
              }
              disabled={isLoading}
              className={FIELD_CLASS}
              placeholder="Votre nom"
            />
          </Field>
        </div>

        <Field label="E-mail" htmlFor="contact-email" required>
          <Input
            id="contact-email"
            type="email"
            autoComplete="email"
            required
            value={state.email}
            onChange={(e) => setState((s) => ({ ...s, email: e.target.value }))}
            disabled={isLoading}
            className={FIELD_CLASS}
            placeholder="vous@exemple.com"
          />
        </Field>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Field label="Téléphone (facultatif)" htmlFor="contact-phone">
            <Input
              id="contact-phone"
              type="tel"
              autoComplete="tel"
              value={state.phone}
              onChange={(e) =>
                setState((s) => ({ ...s, phone: e.target.value }))
              }
              disabled={isLoading}
              className={FIELD_CLASS}
              placeholder="06 12 34 56 78"
            />
          </Field>

          <Field label="Type de bien" htmlFor="contact-type" required>
            <Select
              value={state.propertyType}
              onValueChange={(value) =>
                setState((s) => ({
                  ...s,
                  propertyType: (value ?? "") as PropertyType,
                }))
              }
              disabled={isLoading}
            >
              <SelectTrigger
                id="contact-type"
                className={cn(
                  FIELD_CLASS,
                  !state.propertyType && "text-ardoise/80",
                )}
              >
                <SelectValue placeholder="Choisir un type">
                  {(value: PropertyType | null) =>
                    PROPERTY_TYPE_OPTIONS.find(
                      (option) => option.value === value,
                    )?.label ?? "Choisir un type"
                  }
                </SelectValue>
              </SelectTrigger>
              <SelectContent className={SELECT_CONTENT_CLASS}>
                {PROPERTY_TYPE_OPTIONS.map((option) => (
                  <SelectItem
                    key={option.value}
                    value={option.value}
                    className={SELECT_ITEM_CLASS}
                  >
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
        </div>

        <Field label="Quartier ou adresse du bien" htmlFor="contact-location" required>
          <Input
            id="contact-location"
            type="text"
            required
            value={state.location}
            onChange={(e) =>
              setState((s) => ({ ...s, location: e.target.value }))
            }
            disabled={isLoading}
            className={FIELD_CLASS}
            placeholder="Carré d'Or, Vieux-Nice, Libération..."
          />
        </Field>

        <Field label="Votre message" htmlFor="contact-message" required>
          <Textarea
            id="contact-message"
            required
            rows={5}
            value={state.message}
            onChange={(e) =>
              setState((s) => ({ ...s, message: e.target.value }))
            }
            disabled={isLoading}
            className={TEXTAREA_CLASS}
            placeholder="Parlez-nous de votre bien et de ce que vous attendez de sa mise en location."
          />
        </Field>

        <div className="flex items-start gap-3 pt-1">
          <Checkbox
            id="contact-rgpd"
            checked={state.rgpd}
            onCheckedChange={(checked) =>
              setState((s) => ({ ...s, rgpd: checked === true }))
            }
            disabled={isLoading}
            className={CHECKBOX_CLASS}
          />
          <Label
            htmlFor="contact-rgpd"
            className="block cursor-pointer text-sm leading-[1.6] font-normal text-ardoise"
          >
            J&apos;ai pris connaissance de la{" "}
            <a
              href="/confidentialite"
              className="text-royal underline underline-offset-2 hover:text-marine"
            >
              politique de confidentialité
            </a>{" "}
            de {SITE.name}{" "}et j&apos;accepte que mes données soient utilisées
            pour me recontacter dans le cadre de ma demande.
          </Label>
        </div>

        <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-center">
          <PremiumButton
            size="lg"
            type="submit"
            disabled={isLoading || isSuccess}
            className="w-full sm:w-auto"
          >
            {isLoading ? (
              <>
                <Loader2
                  aria-hidden="true"
                  size={18}
                  strokeWidth={2}
                  className="animate-spin"
                />
                Envoi en cours
              </>
            ) : isSuccess ? (
              <>
                <CheckCircle2 aria-hidden="true" size={18} strokeWidth={2} />
                Message envoyé
              </>
            ) : (
              <>
                <Send aria-hidden="true" size={18} strokeWidth={2} />
                Envoyer ma demande
              </>
            )}
          </PremiumButton>
          <p className="text-sm text-ardoise">
            Réponse personnelle sous 24 heures.
          </p>
        </div>

        {status === "error" && errorMessage && (
          <div
            role="alert"
            className="flex flex-col gap-2 rounded-xl border border-corail/50 bg-corail/10 px-4 py-3.5 text-[15px] leading-[1.55] text-marine"
          >
            <p>{errorMessage}</p>
            <p>
              <a
                href={`mailto:${SITE.email}`}
                className="font-semibold text-royal underline underline-offset-2 hover:text-marine"
              >
                Écrire à {SITE.email}
              </a>
            </p>
          </div>
        )}
      </form>
    </Panel>
  );
}
