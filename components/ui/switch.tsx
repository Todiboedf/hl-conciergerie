"use client";

import * as React from "react";
import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { cn } from "@/lib/utils";

/**
 * Interrupteur du formulaire d'estimation (climatisation, balcon,
 * parking...). Piste arrondie, pastille blanche, bleu royal une fois
 * activé.
 */
function Switch({
  className,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "peer relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full border border-input bg-sable transition-colors outline-none",
        "focus-visible:ring-3 focus-visible:ring-royal/30 focus-visible:border-royal",
        "data-checked:bg-royal data-checked:border-royal",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none block size-5 rounded-full bg-white shadow-sm transition-transform duration-200",
          "translate-x-[3px] data-checked:translate-x-[23px]",
        )}
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
