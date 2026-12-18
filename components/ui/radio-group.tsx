"use client";

import * as React from "react";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { cn } from "@/lib/utils";

/**
 * Groupe de boutons radio basé sur @base-ui/react, aux couleurs du
 * site : contour beige, bleu royal une fois coché.
 */
function RadioGroup<Value extends string>({
  className,
  ...props
}: RadioGroupPrimitive.Props<Value>) {
  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      className={cn("grid gap-2", className)}
      {...props}
    />
  );
}

interface RadioGroupItemProps {
  value: string;
  id?: string;
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
  "aria-label"?: string;
}

/**
 * Pastille radio. Utilisée surtout via `RadioCard` ci-dessous, qui
 * rend toute la carte cliquable.
 */
function RadioGroupItem({
  className,
  value,
  id,
  disabled,
  "aria-label": ariaLabel,
}: RadioGroupItemProps) {
  return (
    <RadioPrimitive.Root
      value={value}
      id={id}
      disabled={disabled}
      aria-label={ariaLabel}
      className={cn(
        "relative flex size-[18px] shrink-0 items-center justify-center rounded-full border border-input bg-white transition-colors outline-none",
        "focus-visible:border-royal focus-visible:ring-3 focus-visible:ring-royal/30",
        "data-checked:border-royal",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
    >
      <RadioPrimitive.Indicator className="block size-2.5 rounded-full bg-royal" />
    </RadioPrimitive.Root>
  );
}

/**
 * Carte radio : toute la carte est cliquable. L'état coché est lu
 * sur l'attribut `data-checked` de la pastille, sans état React en plus.
 */
interface RadioCardProps {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
  className?: string;
}

function RadioCard({
  value,
  label,
  description,
  disabled,
  className,
}: RadioCardProps) {
  return (
    <label
      className={cn(
        "flex cursor-pointer items-start gap-3 rounded-xl border border-input bg-white px-4 py-3.5 transition-colors",
        "hover:border-royal/60",
        "has-[[data-checked]]:border-royal has-[[data-checked]]:bg-royal/5",
        disabled && "cursor-not-allowed opacity-60",
        className,
      )}
    >
      <RadioGroupItem value={value} disabled={disabled} className="mt-0.5" />
      <span className="flex flex-col gap-0.5">
        <span className="text-[15px] leading-tight font-medium text-marine">
          {label}
        </span>
        {description && (
          <span className="text-[13.5px] leading-snug text-ardoise">
            {description}
          </span>
        )}
      </span>
    </label>
  );
}

export { RadioGroup, RadioGroupItem, RadioCard };
