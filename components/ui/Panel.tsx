import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/**
 * Carte blanche aux angles arrondis, posée sur un fond crème ou sable.
 * Le remplissage (`p-*`) est laissé à l'appelant.
 */
export function Panel({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("rounded-3xl border border-ligne bg-white", className)}
      {...props}
    >
      {children}
    </div>
  );
}
