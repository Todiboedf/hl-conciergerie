import { cn } from "@/lib/utils";

type WaveFill = "creme" | "sable" | "marine" | "blanc";

interface WaveProps {
  /**
   * `bottom` : la section bleue se termine par un filet ciel puis la
   * couleur de la section suivante. `top` : la section précédente
   * déborde en vague sur le haut de la section bleue.
   */
  position: "top" | "bottom";
  /** Couleur de la section voisine. */
  fill: WaveFill;
  className?: string;
}

const FILL_CLASS: Record<WaveFill, string> = {
  creme: "fill-creme",
  sable: "fill-sable",
  marine: "fill-marine",
  blanc: "fill-white",
};

/**
 * Vague de raccord entre une section bleue et sa voisine.
 * À placer dans une section `relative overflow-hidden`.
 */
export function Wave({ position, fill, className }: WaveProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
      className={cn(
        "pointer-events-none absolute left-0 block h-[clamp(18px,3.4vw,50px)] w-full",
        position === "top" ? "-top-px" : "-bottom-px",
        className,
      )}
    >
      {position === "top" ? (
        <path
          d="M0,0 L1440,0 L1440,20 C1200,50 960,42 720,24 C480,6 240,10 0,40 Z"
          className={FILL_CLASS[fill]}
        />
      ) : (
        <>
          <path
            d="M0,34 C240,4 480,0 720,18 C960,36 1200,44 1440,14 L1440,24 C1200,54 960,46 720,28 C480,10 240,14 0,44 Z"
            className="fill-ciel"
          />
          <path
            d="M0,60 L0,42 C240,12 480,8 720,26 C960,44 1200,52 1440,22 L1440,60 Z"
            className={FILL_CLASS[fill]}
          />
        </>
      )}
    </svg>
  );
}
