# CLAUDE.md : Cap Rivage

> Ce fichier décrit le site tel qu'il est depuis la refonte de décembre 2026.
> L'ancienne identité « H&L Conciergerie » (noir et or, Cormorant Garamond) est abandonnée.
> Les anciens prompts de cette époque sont rangés dans `docs/historique/` : ne pas les suivre.

## Projet

Site vitrine de **Cap Rivage**, conciergerie de location courte durée à Nice.
Société : **HL Group**, en cours d'immatriculation. Deux fondateurs : Guillaume Haas (outils, annonces, tarifs) et Luis-Henry Lietaer (terrain, propriétaires).

**Objectif du site** : convaincre des propriétaires niçois de confier leur bien, avec l'outil d'estimation comme porte d'entrée.

**Promesse** : « Votre bien à Nice, entre de bonnes mains. »

## Stack

- **Next.js 16.2** (App Router, Turbopack), **React 19**, **TypeScript strict**
- **Tailwind CSS 4**, composants maison dans `components/ui` (primitives Base UI)
- **Lucide React** pour les icônes, jamais d'emoji
- **Framer Motion** : uniquement la transition entre les étapes de l'estimation
- **Resend** (e-mails), **Anthropic SDK** (estimation, modèle `claude-haiku-4-5-20251001`), **Zod**, **sonner**
- Hébergement : Vercel, région `cdg1`

`AGENTS.md` s'applique : cette version de Next.js a des changements cassants, lire le guide concerné dans `node_modules/next/dist/docs/` avant d'écrire du code Next.

## Identité visuelle

L'esprit : le Sud, la lumière, la netteté. Le bleu de la baie, le corail des toits du Vieux-Nice, le crème de la pierre. Pas de noir, pas d'or, pas d'effet « luxe hôtelier ».

### Couleurs

Toutes déclarées dans `app/globals.css` et utilisées par leur nom (`bg-royal`, `text-marine`, `border-ligne`...). **Jamais de code couleur en dur dans une classe.**

| Nom | Valeur | Usage |
| --- | --- | --- |
| `marine` | `#0B1E46` | texte principal, pied de page |
| `royal` | `#00359B` | bandeaux, titres d'accent, liens |
| `royal-fonce` | `#002A7C` | survol sur royal |
| `ciel` | `#4FD2FE` | liseré des vagues, icônes sur bleu |
| `ecume` | `#9FDDFF` | sur-titres sur bleu |
| `brume` | `#DCE8FF` | texte secondaire sur bleu |
| `corail` | `#FD674C` | action principale, barre d'accent |
| `corail-fonce` | `#F2553A` | survol du corail |
| `creme` | `#FAF5EF` | fond de page |
| `sable` | `#F3EADB` | sections alternées, encarts |
| `ligne` | `#E6DCCB` | filets et bordures |
| `ardoise` | `#3A4868` | texte courant secondaire |

Règles :

- Le corail porte toujours du texte `marine` (jamais de blanc sur corail).
- Sur un fond bleu, les composants prennent `surface="bleu"` et le conteneur la classe `sur-bleu` (halo de focus blanc). Une carte claire posée dans ce fond bleu prend `sur-clair` (le halo redevient bleu).
- Le corail reste rare : un bouton principal par écran, la barre d'accent sous les titres.

### Typographie

- **Montserrat** (titres, graisse 700) et **Inter** (texte), auto-hébergées dans `app/fonts` via `next/font/local`. Aucune requête vers Google Fonts.
- Classes utiles : `font-display`, `surtitre`, `surtitre-clair`.

### Formes et composition

- Boutons en pilule (`PremiumButton`), cartes à grands arrondis (`Panel`), vagues entre les sections (`Wave`), barre corail sous les titres (`AccentBar`, incluse dans `SectionHeading`).
- Classes de mise en page : `conteneur` (1240 px maximum), `section-y` (rythme vertical).
- Mouvement sobre : pas d'apparition au défilement, pas d'animation décorative. `prefers-reduced-motion` est respecté.
- Photo : de vraies photos de Nice, jamais d'image générée par IA. La photo d'en-tête (`public/images/baie-des-anges-nice.jpg`) est créditée dans les mentions légales.
- Logo : `components/ui/Logo.tsx` (`Logo`, `LogoMark`). Icônes et image de partage dans `app/` (`icon.svg`, `apple-icon.png`, `favicon.ico`, `opengraph-image.jpg`).

## Organisation du code

```
app/
  layout.tsx            polices, métadonnées, en-tête, pied de page
  page.tsx              accueil
  services/             les trois formules et le comparatif
  diagnostic/           outil d'estimation (4 étapes puis résultat)
  a-propos/  contact/   pages de présentation et de contact
  mentions-legales/  confidentialite/  cgv/
  api/contact           envoi du formulaire de contact (Resend)
  api/diagnostic        calcul de l'estimation (Claude, secours heuristique)
  api/diagnostic/email  envoi de l'estimation par e-mail (Resend)
components/
  Header.tsx  Footer.tsx  PageHero.tsx
  landing/              une section d'accueil par fichier
  services/  diagnostic/  contact/  legal/
  ui/                   briques communes
lib/
  site.ts               nom, domaine, e-mail, navigation : source unique
  packs.ts              les trois formules : source unique
  faq.ts  faqServices.ts
  benchmarks.ts         chiffres du marché niçois et leurs sources
  fieldStyles.ts        apparence commune des champs de formulaire
  prompts/diagnostic.ts consigne envoyée à Claude pour l'estimation
scripts/verifier-jsx.mjs  contrôle lancé par `npm run lint`
```

Ordre des sections de l'accueil (`app/page.tsx`) : `Hero`, `Pillars`, `HowItWorks`, `PacksPreview`, `DiagnosticTeaser`, `WhyUs`, `FAQ`, `CTAFinal`.

## Règles de contenu

- **N'écrire que ce que l'équipe assure réellement.** Ont été retirés et ne doivent pas revenir sans décision de Guillaume : « IA propriétaire », majordome, sélection de voyageurs, optimisation fiscale LMNP, garantie de satisfaction, « le plus choisi », témoignages tant qu'il n'y en a pas de vrais.
- La société est en cours d'immatriculation : pas de SIRET, de RCS ni de capital tant qu'ils n'existent pas.
- Vocabulaire visiteur : « formule » (pas « pack »), « estimation » (pas « diagnostic »), « prix par nuit » (pas « ADR »).
- Commissions : Essentiel 25 %, Premium 28 %, Signature 30 %. La base de calcul est écrite une seule fois, dans `COMMISSION_NOTE` (`lib/packs.ts`).
- Français soigné : espace insécable avant `: ; ! ? % €` (`&nbsp;` en JSX, `\u00A0` dans une chaîne), pas de tiret cadratin, pas d'emoji, pas de faux texte.
- Tout ce qui touche au droit (mentions légales, confidentialité, conditions générales) est à faire relire avant mise en ligne.

## Règles de l'outil d'estimation

- Repères du marché niçois injectés dans la consigne : prix médian par nuit 132 €, occupation médiane 78 %, revenu médian annuel 37 000 € par bien (Airbtics, novembre 2024 à octobre 2025).
- Toujours une fourchette (de -15 % à +10 % autour de la valeur centrale), jamais un chiffre unique.
- La commission appliquée est celle de la formule recommandée. Formule recommandée selon le standing : standard donne Essentiel, bon ou haut donne Premium, très haut donne Signature.
- La justification cite deux ou trois facteurs propres au bien.
- Aucune promesse : c'est une « estimation indicative fondée sur les données du marché niçois ».

## Conventions de code

- TypeScript strict, pas de `any`. Composants fonctionnels. Fichiers de composants en PascalCase.
- Une section d'accueil par fichier dans `components/landing`.
- Couleurs par leur nom de thème uniquement. Icônes Lucide uniquement.
- Routes d'API : `try/catch` systématique, message d'erreur en français pour le visiteur.
- Pas de `console.log`.
- D'abord le mobile : aucune page ne doit défiler horizontalement entre 320 et 1440 px.
- Accessibilité : un seul `h1` par page, focus visible, contraste AA, libellés reliés aux champs.
- Le nom, le domaine et l'adresse e-mail viennent de `lib/site.ts` (`SITE.name`, `SITE.domain`, `SITE.email`), jamais écrits en dur.

### Piège connu : les espaces qui disparaissent en JSX

Le compilateur de Next 16.2 supprime l'espace placée après une expression ou une balise quand le texte qui suit contient une entité HTML (`&apos;`, `&nbsp;`...) et un retour à la ligne. `{SITE.name} est née de l&apos;amitié...` s'affiche « Cap Rivageest née ».

Écrire `{SITE.name}{" "}est née`. `npm run lint` lance `scripts/verifier-jsx.mjs`, qui signale ces cas (`--fix` corrige les plus simples).

## Variables d'environnement

| Variable | Rôle | Sans elle |
| --- | --- | --- |
| `ANTHROPIC_API_KEY` | estimation rédigée par Claude | estimation calculée par une règle simple |
| `RESEND_API_KEY` | envoi des e-mails | en local : succès simulé. En ligne : le formulaire affiche une erreur et renvoie vers l'adresse e-mail |
| `RESEND_FROM_EMAIL` | expéditeur | `SITE.email` |
| `RESEND_TO_EMAIL` | destinataire des demandes | `SITE.email` |
| `NEXT_PUBLIC_SITE_URL` | URL publique (liens, plan du site, partage) | `SITE.defaultUrl` |
| `NEXT_PUBLIC_CLARITY_ID` | mesure d'audience Microsoft Clarity | script non chargé |

## Changer de domaine (caprivage.fr)

1. `lib/site.ts` : `domain`, `email`, `defaultUrl`.
2. `lib/rateLimit.ts` : liste des domaines autorisés (caprivage.fr et .com y sont déjà).
3. Vercel : ajouter le domaine au projet, mettre à jour `NEXT_PUBLIC_SITE_URL`, rediriger l'ancien domaine.
4. Resend : vérifier le nouveau domaine avant de changer `RESEND_FROM_EMAIL`.

## Avant de pousser

```bash
npm run check   # lint (ESLint + contrôle JSX) puis build
```

Une branche par intention, messages de commit au format conventionnel, pull request, aperçu Vercel vérifié. Ne jamais fusionner sans validation de Guillaume ou de son associé.

## Hors périmètre pour l'instant

Espace propriétaire connecté, réservation par les voyageurs (elle passe par Airbnb et Booking), blog, versions en d'autres langues, branchement à un gestionnaire de canaux, paiement en ligne.
