import type { NavLink } from "./types";

/**
 * Identité du site, à un seul endroit.
 * Le domaine, l'adresse e-mail et l'URL par défaut restent ceux du
 * domaine actuel tant que la bascule vers caprivage.fr n'est pas faite.
 * Le jour de la bascule : changer ces trois lignes, la liste blanche de
 * `lib/rateLimit.ts` et la variable NEXT_PUBLIC_SITE_URL sur Vercel.
 */
export const SITE = {
  name: "Cap Rivage",
  descriptor: "Conciergerie · Nice",
  tagline:
    "Gestion de locations courte durée à Nice, pour les propriétaires qui veulent louer sans s'en occuper.",
  legalName: "HL Group",
  legalStatus: "Société en cours d'immatriculation",
  /** Nom de domaine tel qu'on l'écrit dans les textes. */
  domain: "hl-conciergerie.com",
  email: "contact@hl-conciergerie.com",
  city: "Nice, Alpes-Maritimes",
  defaultUrl: "https://hl-conciergerie.com",
} as const;

export const SITE_URL: string =
  process.env.NEXT_PUBLIC_SITE_URL ?? SITE.defaultUrl;

/** Navigation principale (en-tête, menu mobile, page 404). */
export const NAV_LINKS: NavLink[] = [
  { label: "Formules", href: "/services" },
  { label: "Estimation", href: "/diagnostic" },
  { label: "À propos", href: "/a-propos" },
  { label: "Contact", href: "/contact" },
];
