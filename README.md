# Cap Rivage

Site vitrine de Cap Rivage, conciergerie de location courte durée à Nice (société HL Group, en cours d'immatriculation).

Les règles de marque, de contenu et de code sont dans [`CLAUDE.md`](./CLAUDE.md).

## Stack

- **Next.js 16** (App Router, Turbopack), **React 19**, **TypeScript** strict
- **Tailwind CSS 4**, composants maison sur primitives **Base UI**
- **Lucide React** pour les icônes
- **Resend** pour les e-mails, **SDK Anthropic** pour l'outil d'estimation

## Pages

| Route | Contenu |
| --- | --- |
| `/` | Accueil : promesse, fonctionnement, formules, estimation rapide, questions |
| `/services` | Les trois formules (Essentiel, Premium, Signature) et le comparatif |
| `/diagnostic` | Outil d'estimation des revenus, en quatre étapes |
| `/a-propos` | Histoire, fondateurs, principes, cadre légal |
| `/contact` | Formulaire de contact |
| `/mentions-legales`, `/confidentialite`, `/cgv` | Pages légales |

`/proprietaires` et `/voyageurs` n'existent plus : elles renvoient vers l'accueil.

## Développement

```bash
npm install        # installe les dépendances
npm run dev        # serveur de développement sur http://localhost:3000
npm run lint       # ESLint, puis contrôle des espaces perdues en JSX
npm run build      # build de production
npm run check      # lint puis build, à lancer avant chaque push
```

## Variables d'environnement

Copier `.env.example` en `.env.local`. Aucune variable n'est obligatoire en local.

| Variable | Rôle |
| --- | --- |
| `ANTHROPIC_API_KEY` | Estimation rédigée par Claude. Sans elle, une règle de calcul simple prend le relais. |
| `RESEND_API_KEY` | Envoi des e-mails (contact, estimation). Sans elle : succès simulé en local, message d'erreur clair en ligne. |
| `RESEND_FROM_EMAIL` | Expéditeur des e-mails |
| `RESEND_TO_EMAIL` | Adresse qui reçoit les demandes |
| `NEXT_PUBLIC_SITE_URL` | URL publique du site (liens, plan du site, image de partage) |
| `NEXT_PUBLIC_CLARITY_ID` | Mesure d'audience Microsoft Clarity (optionnelle) |

**À savoir** : tant que `RESEND_API_KEY` n'est pas renseignée sur Vercel, aucune demande n'arrive par e-mail. Le formulaire le dit au visiteur et lui donne l'adresse de contact.

## Déploiement

Vercel, région `cdg1` (Paris). Chaque `git push` crée un aperçu ; la branche `main` part en production.

## Crédits

- Photo de la baie des Anges : 35MM North, diffusée sur Unsplash.
- Polices Montserrat et Inter, sous licence SIL Open Font License (`app/fonts`).
