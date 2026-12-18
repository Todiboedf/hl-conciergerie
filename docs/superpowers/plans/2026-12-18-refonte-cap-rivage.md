# Refonte Cap Rivage : plan de mise en œuvre

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** faire passer tout le site de l'identité H&L Conciergerie (noir et or) à Cap Rivage (bleu, corail, crème), avec l'accueil conforme à la maquette validée.

**Architecture:** refonte en place. Un socle de thème (variables CSS, polices locales, briques d'interface) remplace l'ancien, l'accueil est reconstruit section par section, les pages secondaires sont réécrites avec les mêmes briques, l'outil d'estimation garde sa logique et change d'habillage. Les données métier restent dans `lib/`.

**Tech Stack:** Next.js 16.2.3 (App Router), React 19, TypeScript strict, Tailwind CSS 4, Base UI, Lucide, Framer Motion (outil d'estimation uniquement).

**Spec:** `docs/superpowers/specs/2026-12-18-refonte-cap-rivage-design.md`

## Global Constraints

- Lire `node_modules/next/dist/docs/` avant d'utiliser une API Next (voir `AGENTS.md`) : `preload` remplace `priority` sur `next/image`, qualité d'image limitée à 75.
- Aucun appel réseau au build : polices via `next/font/local` (`app/fonts/*.woff2`).
- Couleurs par jetons uniquement : `marine`, `royal`, `ciel`, `ecume`, `brume`, `corail`, `creme`, `sable`, `ligne`, `ardoise`. Aucun hexadécimal dans les classes.
- Texte sur corail : toujours `marine`. Texte secondaire sur clair : `ardoise`. Sur bleu : blanc, `brume`, `ecume`.
- TypeScript sans `any`, icônes Lucide, pas d'emoji, pas de tiret cadratin, pas de faux texte.
- Nom affiché : « Cap Rivage ». Entité : « HL Group, société en cours d'immatriculation ». Adresse : `contact@hl-conciergerie.com` tant que le domaine n'a pas changé.
- Aucune des chaînes suivantes ne doit rester dans `app/`, `components/`, `lib/` : `H&L`, `Harmonie`, `majordome`, `IA propriétaire`, `Lieater`, `le plus choisi`.

## Review Focus

- Écran étroit (320 à 390 px) : l'en-tête ne déborde pas, le menu se replie, aucun défilement horizontal sur aucune page.
- Navigation au clavier : focus visible partout, y compris sur fond bleu ; le menu mobile se ferme avec Échap.
- Variables d'environnement absentes (`ANTHROPIC_API_KEY`, `RESEND_API_KEY`) : toutes les pages se construisent et s'affichent.
- Anciennes adresses : `/proprietaires` et `/voyageurs` redirigent vers `/`, les ancres `/services#essentiel|premium|signature` existent toujours.
- Photo d'en-tête lente ou absente : le titre reste lisible sur le fond bleu, le texte alternatif décrit la photo.

---

### Task 1: Socle de thème

**Files:**
- Modify: `app/globals.css`, `app/layout.tsx`
- Create: `app/fonts/montserrat-latin-variable.woff2`, `app/fonts/inter-latin-variable.woff2`, `app/fonts/OFL-*.txt`, `lib/site.ts`

**Interfaces:**
- Produces: classes Tailwind de couleur (`bg-royal`, `text-marine`, `border-ligne`, etc.), classes `conteneur`, `surtitre`, `surtitre-clair`, `font-display`; variables `--font-montserrat`, `--font-inter`; `SITE` et `NAV_LINKS` dans `lib/site.ts`.

- [x] Réécrire `globals.css` avec la palette de la spec, les rayons (12 px de base), le corps à 17 px, le focus visible, le respect de `prefers-reduced-motion`.
- [x] Brancher les deux polices variables avec `next/font/local`.
- [x] Renommer les anciens jetons dans les fichiers conservés (script de remplacement), puis vérifier : `grep -rInE "(gold|bone|pearl|cream|black-elevated)\b" app components` ne renvoie rien.

### Task 2: Briques d'interface

**Files:**
- Create: `components/ui/Logo.tsx`, `components/ui/AccentBar.tsx`, `components/ui/SectionHeading.tsx`, `components/ui/Wave.tsx`, `components/PageHero.tsx`
- Modify: `components/ui/PremiumButton.tsx`, champs de formulaire de `components/ui/`
- Delete: `components/ui/HLLogo.tsx`, `HLMonogram.tsx`, `GoldDivider.tsx`, `GlassCard.tsx`

**Interfaces:**
- Produces: `Logo({ surface?: "clair" | "bleu", className? })`, `AccentBar({ align?: "left" | "center", className? })`, `SectionHeading({ eyebrow?, title, intro?, align?, surface?, as?, className? })`, `Wave({ fill: "creme" | "sable" | "marine" | "blanc", className? })`, `PageHero({ eyebrow, title, intro, children? })`, `PremiumButton({ href?, variant?: "primary" | "secondary" | "ghost", size?: "sm" | "md" | "lg", surface?: "clair" | "bleu", withArrow?, className? })`.

- [x] Écrire chaque brique ; le bouton est une pilule, corail avec texte marine pour l'action principale.
- [x] Vérifier : `npx tsc --noEmit` passe.

### Task 3: En-tête, pied de page, métadonnées

**Files:**
- Create: `components/Header.tsx`, `components/Footer.tsx`, `app/icon.svg`, `app/apple-icon.png`
- Modify: `app/layout.tsx`, `app/opengraph-image.tsx`, `app/twitter-image.tsx`, `app/favicon.ico`, `app/sitemap.ts`, `app/robots.ts`, `app/not-found.tsx`

- [x] En-tête crème collant : logo, quatre liens, bouton « Estimer mes revenus », menu repliable sous 1024 px (fermeture par Échap et au changement de page).
- [x] Pied de page marine conforme à la maquette.
- [x] Titres, descriptions, JSON-LD et image de partage au nom de Cap Rivage.

### Task 4: Page d'accueil

**Files:**
- Create: `components/landing/Hero.tsx`, `Pillars.tsx`, `HowItWorks.tsx`, `PacksPreview.tsx`, `DiagnosticTeaser.tsx`, `EstimationQuickForm.tsx`, `WhyUs.tsx`, `FAQ.tsx`, `CTAFinal.tsx`, `public/images/baie-des-anges-nice.jpg`
- Modify: `app/page.tsx`, `lib/packs.ts`, `lib/faq.ts`
- Delete: anciens composants de `components/landing/`

**Interfaces:**
- Consumes: briques de la tâche 2, `PACKS`, `HOME_FAQ`.
- Produces: `Pack.summary: string[]` (puces de l'accueil), `HOME_FAQ: FAQItem[]` (quatre questions de la maquette). Le mini-formulaire envoie en GET vers `/diagnostic` avec `quartier`, `type`, `voyageurs`.

- [x] Reprendre textes, ordre et proportions de la maquette ; photo en `next/image` avec `preload`.
- [x] Vérifier à 1440, 900 et 390 px contre la maquette.

### Task 5: Formules (`/services`)

**Files:**
- Create: `components/services/PackDetail.tsx`, `Comparator.tsx`, `ServicesFAQ.tsx`
- Modify: `app/services/page.tsx`, `lib/faqServices.ts`
- Delete: anciens composants de `components/services/`

- [x] Trois blocs ancrés `#essentiel`, `#premium`, `#signature`, tableau comparatif nettoyé selon la spec, questions, appel final.

### Task 6: Estimation (`/diagnostic`)

**Files:**
- Modify: `components/diagnostic/*.tsx`, `app/diagnostic/page.tsx`

**Interfaces:**
- Consumes: paramètres `quartier` (`NiceArea`), `type` (`PropertyType`), `voyageurs` (`GuestCapacity`) ; une valeur inconnue est ignorée.

- [x] Rhabiller sans toucher à la logique ni aux schémas Zod ; pré-remplir depuis l'adresse.
- [x] Vérifier : `/diagnostic?quartier=port&type=t3&voyageurs=6` affiche ces trois valeurs, `/diagnostic?quartier=xxx` s'affiche sans erreur.

### Task 7: À propos, Contact, pages légales

**Files:**
- Create: `components/about/AboutPage.tsx`, `components/contact/ContactPage.tsx`
- Modify: `components/contact/ContactForm.tsx`, `components/legal/LegalLayout.tsx`, `app/a-propos/page.tsx`, `app/contact/page.tsx`, `app/mentions-legales/page.tsx`, `app/cgv/page.tsx`, `app/confidentialite/page.tsx`
- Delete: anciens composants de `components/about/` et `components/contact/` devenus inutiles

- [x] Textes selon « Corrections de contenu » de la spec ; crédit photo dans les mentions légales.

### Task 8: Routes retirées, sécurité, e-mails

**Files:**
- Modify: `next.config.ts`, `app/api/contact/route.ts`, `app/api/diagnostic/email/route.ts`, `lib/prompts/diagnostic.ts`
- Delete: `app/proprietaires/`, `app/voyageurs/`, `components/proprietaires/`, `components/voyageurs/`, `components/placeholder/`, `public/brand/`

- [x] Redirections 307 vers `/`, CSP sans les hôtes Google Fonts, gabarits d'e-mail au nom et aux couleurs de Cap Rivage.
- [x] Vérifier : `curl -sI localhost:3000/voyageurs` renvoie 307 et `location: /`.

### Task 9: Documentation du dépôt

**Files:**
- Modify: `CLAUDE.md`, `README.md`

- [x] Remplacer les sections d'identité et de design par celles de Cap Rivage ; garder les règles de code et les règles métier.

### Task 10: Vérification finale

- [x] `npm run lint`, `npx tsc --noEmit`, `npm run build` : aucun échec.
- [x] `grep -rInE "H&L|H&amp;L|Harmonie|majordome|IA propriétaire|Lieater|le plus choisi" app components lib` : aucun résultat.
- [x] Captures de chaque page à 1440 et 390 px : pas de défilement horizontal, pas d'erreur console.
- [x] Parcours clavier de l'en-tête et du menu mobile.

---

## Écarts et ajouts pendant l'exécution

Exécuté le 18 décembre 2026, dans la session qui a écrit ce plan.

**Découpage différent de ce qui était prévu**

- Tâche 5 : `PackDetails.tsx` (au pluriel) et `Comparator.tsx`. Pas de `ServicesFAQ.tsx` : la page réutilise `components/ui/FaqGrid.tsx`.
- Tâche 7 : pas de `AboutPage.tsx` ni de `ContactPage.tsx`. Les deux pages sont écrites directement dans `app/a-propos/page.tsx` et `app/contact/page.tsx`.

**Ajouts décidés en cours de route**

- **Espaces avalées en JSX.** La relecture des captures a montré « Cap Rivageest née ». Cause : le compilateur de Next 16.2 supprime l'espace de tête d'un texte JSX qui contient une entité HTML et un retour à la ligne. Sept endroits corrigés (dont quatre dans la page de confidentialité, déjà fautifs avant la refonte). `scripts/verifier-jsx.mjs` détecte ces cas et tourne avec `npm run lint`.
- **Typographie française.** Espace insécable avant `: ; ! ? % €` et dans les guillemets, sur tous les textes affichés (55 endroits).
- **Formulaires sans clé Resend.** Les routes répondaient « succès » sans rien envoyer, y compris en ligne. Désormais : succès simulé en local seulement ; en ligne, erreur 503 avec un message clair et l'adresse de contact. Le formulaire de contact garde le message saisi et affiche l'erreur dans la page. Le branchement de Resend lui-même reste hors périmètre.
- **Tableau comparatif sur mobile.** Le défilement horizontal prévu masquait les noms des formules. Remplacé par une présentation empilée sous 640 px, avec l'en-tête des formules collé sous le bandeau du site, à toutes les largeurs.
- **Estimation.** À chaque changement d'étape, l'écran revient en haut du formulaire et le focus va sur le titre de l'étape. Listes déroulantes à la même hauteur que les champs.
- **Accessibilité.** Contraste des textes d'aide relevé, halo de focus corrigé sur la carte claire du bandeau bleu (`sur-clair`), cibles tactiles du pied de page agrandies, logo resserré sous 360 px.
- **Nom de domaine et adresse e-mail** lus depuis `lib/site.ts` partout (pages légales et e-mails compris), pour que le passage à caprivage.fr se fasse à un seul endroit.
- **Anciens prompts H&L** déplacés dans `docs/historique/`, avec un avertissement en tête.

**Vérifications passées sur la version finale**

- `npx tsc --noEmit`, `npm run lint`, `npm run build` : sans erreur.
- 8 pages capturées à 1440, 390 et 320 px : aucun défilement horizontal, aucune erreur console, polices chargées.
- 33 contrôles de parcours : menu mobile, clavier, accueil vers estimation, pré-remplissage, valeurs invalides, estimation de bout en bout, contact (refus à vide, erreur sans clé, succès simulé).
- Contraste AA sur tous les textes de 6 pages, halo de focus visible sur tous les éléments atteints au clavier.
- `/proprietaires` et `/voyageurs` : 307 vers `/`. `robots.txt`, `sitemap.xml`, en-têtes de sécurité, image de partage : conformes.

**Non vérifié ici**

- L'envoi réel d'un e-mail (pas de clé Resend) et l'estimation rédigée par Claude (pas de clé dans l'environnement de travail : c'est le calcul de secours qui a été testé).
- Safari et Firefox : les contrôles ont été faits dans Chrome uniquement.
