import type { Pack } from "./types";

/**
 * Source unique pour les trois formules Cap Rivage.
 * Importée par :
 * - components/landing/PacksPreview.tsx (cartes de l'accueil)
 * - components/services/* (page Formules)
 * - lib/prompts/diagnostic.ts (formule recommandée selon le standing)
 *
 * Règle de rédaction : on n'écrit ici que ce que l'équipe assure
 * réellement. Pas de superlatif, pas de promesse de résultat.
 */
export const PACKS: Pack[] = [
  {
    id: "essentiel",
    name: "Essentiel",
    commission: 25,
    tagline: "La gestion complète",
    description:
      "Vous nous confiez votre bien, nous nous occupons de tout\u00A0: annonces, voyageurs, ménage, linge et relevé mensuel.",
    audience:
      "Vous avez un appartement à Nice et vous voulez le louer sans vous en occuper\u00A0: ni voyageurs, ni ménage, ni démarches. Vous recevez chaque mois vos revenus et un relevé clair.",
    summary: [
      "Création et optimisation des annonces",
      "Réservations et échanges voyageurs, 7j/7",
      "Accueil à l'arrivée et au départ",
      "Ménage et linge professionnel",
      "Relevé mensuel et reversement",
    ],
    features: [
      "Création et optimisation des annonces (Airbnb, Booking, Vrbo)",
      "Gestion des réservations et des échanges voyageurs, 7j/7",
      "Accueil des voyageurs à l'arrivée et au départ",
      "Ménage entre chaque séjour, linge professionnel inclus",
      "Kit d'accueil et produits d'hygiène",
      "Relevé mensuel détaillé et reversement de vos revenus",
    ],
    highlighted: false,
  },
  {
    id: "premium",
    name: "Premium",
    commission: 28,
    tagline: "La valorisation en plus",
    description:
      "Tout Essentiel, avec un travail continu sur l'image et le prix de votre bien pour en tirer davantage au fil des saisons.",
    audience:
      "Votre bien est bien situé et vous pensez qu'il peut faire mieux que la moyenne. Vous attendez un travail actif sur les photos, les prix et la diffusion, et un point régulier pour suivre les résultats.",
    summary: [
      "Tout ce que comprend Essentiel",
      "Photos professionnelles",
      "Prix ajustés au quotidien",
      "Diffusion sur plusieurs plateformes",
      "Maintenance et suivi des artisans",
      "Point trimestriel avec votre gestionnaire",
    ],
    features: [
      "Tout ce que comprend la formule Essentiel",
      "Reportage photo professionnel",
      "Prix ajustés au quotidien selon la demande, suivis par nos gestionnaires",
      "Diffusion sur plusieurs plateformes de réservation",
      "Maintenance préventive et coordination des artisans",
      "Recommandations aux voyageurs (restaurants, transports, activités)",
      "Relevé enrichi d'une comparaison avec le marché niçois",
      "Point trimestriel avec votre gestionnaire",
    ],
    highlighted: true,
  },
  {
    id: "signature",
    name: "Signature",
    commission: 30,
    tagline: "Le sur-mesure",
    description:
      "Pour les biens d'exception\u00A0: un gestionnaire dédié, une préparation soignée à chaque arrivée et un suivi annuel de la valeur de votre bien.",
    audience:
      "Villa, grand appartement avec vue, adresse rare\u00A0: votre bien demande plus d'attention qu'une gestion standard. Vous voulez un interlocuteur unique et un service préparé pour chaque séjour, y compris les vôtres.",
    summary: [
      "Tout ce que comprend Premium",
      "Gestionnaire dédié, joignable 7j/7",
      "Préparation sur mesure à chaque arrivée",
      "Conciergerie pour vos propres séjours",
      "Bilan annuel et plan de valorisation",
    ],
    features: [
      "Tout ce que comprend la formule Premium",
      "Gestionnaire dédié, joignable 7j/7",
      "Préparation sur mesure à chaque arrivée (mot d'accueil, attentions, préférences)",
      "Linge et produits d'accueil haut de gamme",
      "Conciergerie pour vos propres séjours dans le bien",
      "Bilan annuel et plan de valorisation du bien",
    ],
    highlighted: false,
  },
];

/** Phrase unique sur l'assiette de la commission, reprise partout. */
export const COMMISSION_NOTE =
  "Commission calculée sur les revenus de votre bien, après taxe de séjour et frais de plateforme.";

/**
 * Retourne la formule recommandée selon le standing déclaré dans
 * l'outil d'estimation.
 */
export function recommendPack(
  standing: "standard" | "bon" | "haut" | "tres-haut",
): Pack {
  switch (standing) {
    case "tres-haut":
      return PACKS[2]; // Signature
    case "haut":
    case "bon":
      return PACKS[1]; // Premium
    case "standard":
    default:
      return PACKS[0]; // Essentiel
  }
}
