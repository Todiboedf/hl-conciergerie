/**
 * Défilement doux, sauf si la personne a demandé à réduire les
 * animations dans son système.
 */
export function preferredScrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";
}
