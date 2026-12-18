import type { FAQItem } from "./types";

/**
 * Les quatre questions de la page d'accueil.
 * Réponses courtes, sans promesse de résultat.
 */
export const HOME_FAQ: FAQItem[] = [
  {
    question: "Quelle est votre commission\u00A0?",
    answer:
      "25\u00A0% en formule Essentiel, 28\u00A0% en Premium, 30\u00A0% en Signature. Sans réservation, vous ne payez rien.",
  },
  {
    question: "Suis-je engagé sur une durée\u00A0?",
    answer:
      "Le contrat est annuel et se renouvelle chaque saison. Vous pouvez reprendre la main à tout moment, avec un préavis de trois mois pour honorer les réservations en cours.",
  },
  {
    question: "Quand suis-je payé\u00A0?",
    answer:
      "Vos revenus sont reversés entre le 5 et le 10 du mois suivant, avec un relevé détaillé de chaque séjour.",
  },
  {
    question: "Le ménage est-il inclus\u00A0?",
    answer:
      "Oui. Le ménage entre chaque séjour et le linge sont inclus dans toutes les formules. Ils sont réglés par les voyageurs, via les frais de ménage.",
  },
];
