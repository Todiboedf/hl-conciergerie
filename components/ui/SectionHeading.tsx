import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { AccentBar } from "@/components/ui/AccentBar";

interface SectionHeadingProps {
  /** Sur-titre en capitales au-dessus du titre. */
  eyebrow?: string;
  title: ReactNode;
  /** Phrase d'introduction sous la barre d'accent. */
  intro?: ReactNode;
  align?: "left" | "center";
  /** Fond qui porte le bloc : crème ou sable (clair), bleu royal (bleu). */
  surface?: "clair" | "bleu";
  /** Niveau du titre. Un seul h1 par page. */
  as?: "h1" | "h2";
  id?: string;
  className?: string;
}

/**
 * En-tête de section : sur-titre, titre, barre corail, introduction.
 * Même anatomie sur toutes les pages.
 */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  surface = "clair",
  as: Heading = "h2",
  id,
  className,
}: SectionHeadingProps) {
  const onBlue = surface === "bleu";
  const centered = align === "center";

  return (
    <div
      className={cn(
        "flex max-w-[680px] flex-col gap-3.5",
        centered && "mx-auto items-center text-center",
        className,
      )}
    >
      {eyebrow && (
        <p className={cn("surtitre", onBlue && "surtitre-clair")}>{eyebrow}</p>
      )}
      <Heading
        id={id}
        className={cn(
          Heading === "h1"
            ? "text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.08]"
            : "text-[clamp(1.75rem,3.2vw,2.625rem)] leading-[1.15]",
          onBlue ? "text-white" : "text-marine",
        )}
      >
        {title}
      </Heading>
      <AccentBar align={align} />
      {intro && (
        <p
          className={cn(
            "text-lg leading-[1.6]",
            onBlue ? "text-brume" : "text-ardoise",
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
