import { cn } from "@/lib/utils";

interface AccentBarProps {
  align?: "left" | "center";
  className?: string;
}

/**
 * Barre corail sous les titres : le seul ornement du système.
 * 56 x 4 px par défaut.
 */
export function AccentBar({ align = "left", className }: AccentBarProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "block h-1 w-14 shrink-0 rounded-full bg-corail",
        align === "center" && "mx-auto",
        className,
      )}
    />
  );
}
