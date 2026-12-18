import { useId } from "react";
import { cn } from "@/lib/utils";
import { SITE } from "@/lib/site";

/** Tracés du repère Cap Rivage (boîte 240 x 140) : le cap et la vague. */
const CAP_PATH =
  "M10.7,99 C34,84 58,68 78,53 C81,50 84,48 88,47.2 L150,39.2 C154,38.7 156.5,39.8 158,42.5 L167.5,56 C169,58.3 171,59.6 173.5,60.4 C194,67 213,78 230,91.3 C196,77 158,69.5 120,69.7 C82,70 44,81 10.7,99 Z";
const WAVE_PATH =
  "M10.7,130.3 C46,104 92,83 136.7,80.3 C170,78.4 202,86.5 228.3,100.7 C198,93 167,91.6 136.7,93.7 C92,97 48,112 10.7,130.3 Z";

/** Teintes propres au dessin du logo, selon le fond qui le porte. */
const MARK_COLORS = {
  clair: { cap: "#00359B", wave: "#3DB8F5" },
  bleu: { cap: "#FBF2E9", wave: "#5CC8FF" },
} as const;

export type LogoSurface = keyof typeof MARK_COLORS;

interface LogoMarkProps {
  /** Fond sur lequel le repère est posé. */
  surface?: LogoSurface;
  className?: string;
}

/**
 * Repère seul : le cap, le soleil qui se lève derrière, la vague.
 * Décoratif par défaut (le nom est porté par le mot-symbole voisin).
 */
export function LogoMark({ surface = "clair", className }: LogoMarkProps) {
  const maskId = useId();
  const colors = MARK_COLORS[surface];

  return (
    <svg
      viewBox="0 0 240 140"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <defs>
        <mask
          id={maskId}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="240"
          height="140"
        >
          <rect x="0" y="0" width="240" height="140" fill="#fff" />
          <path
            d={CAP_PATH}
            fill="#000"
            stroke="#000"
            strokeWidth="9"
            strokeLinejoin="round"
          />
        </mask>
      </defs>
      <circle cx="173" cy="40" r="35" fill="#FD674C" mask={`url(#${maskId})`} />
      <path d={CAP_PATH} fill={colors.cap} />
      <path d={WAVE_PATH} fill={colors.wave} />
    </svg>
  );
}

interface LogoProps {
  surface?: LogoSurface;
  className?: string;
}

/** Logo complet : repère, mot-symbole et descripteur. */
export function Logo({ surface = "clair", className }: LogoProps) {
  const onLight = surface === "clair";

  return (
    // Sous 360 px de large, le logo se resserre pour tenir à côté du menu.
    <span
      className={cn(
        "inline-flex items-center gap-3 max-[359px]:gap-2",
        className,
      )}
    >
      <LogoMark
        surface={surface}
        className="h-[38.5px] w-[66px] shrink-0 max-[359px]:h-[31.5px] max-[359px]:w-[54px]"
      />
      <span className="flex flex-col gap-[5px]">
        <span
          className={cn(
            "font-display text-[22px] leading-none tracking-[0.05em] uppercase whitespace-nowrap max-[359px]:text-[19px]",
            onLight ? "text-marine" : "text-white",
          )}
        >
          {SITE.name}
        </span>
        <span
          className={cn(
            "font-display text-[10px] font-semibold leading-none tracking-[0.26em] uppercase whitespace-nowrap max-[359px]:text-[8.5px]",
            onLight ? "text-royal" : "text-ecume",
          )}
        >
          {SITE.descriptor}
        </span>
      </span>
    </span>
  );
}
