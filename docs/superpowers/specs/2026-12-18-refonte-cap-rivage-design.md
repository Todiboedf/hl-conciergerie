# Refonte Cap Rivage : conception

Date : 18 décembre 2026. Validé par Guillaume dans la conversation (maquette « Page d'accueil thème Sud », photo de la baie, feu vert « fais tout »).

## Intention

La conciergerie repart de zéro sous un nouveau nom, **Cap Rivage**, avec une direction artistique qui « fait Sud ». Le site actuel (H&L Conciergerie, noir et or, ton palace) ne correspond plus à la marque ni à la réalité de l'activité : aucun bien en gestion, société en cours d'immatriculation. Le site doit redevenir l'outil de prospection des propriétaires niçois, avec une promesse simple et des affirmations que l'on peut tenir.

## Objectifs

- Tout le site passe sous l'identité Cap Rivage : nom, logo, couleurs, typographies, ton.
- La page d'accueil reprend la maquette validée, avec la vraie photo de la baie des Anges.
- Les autres pages (Formules, Estimation, À propos, Contact, pages légales, 404) sont cohérentes avec l'accueil.
- Les affirmations fausses ou intenables sont retirées (voir « Corrections de contenu »).
- Le site se construit sans accès réseau : polices hébergées dans le dépôt.

## Hors périmètre

- Envoi réel des formulaires (clé Resend) : plus tard, à la demande de Guillaume.
- Bascule sur le domaine caprivage.fr : plus tard.
- Changement du modèle IA de l'outil d'estimation.
- Pages Voyageurs et Propriétaires : retirées au lancement (aucun bien à montrer ; l'accueil s'adresse déjà aux propriétaires).
- Rédaction juridique : les pages légales sont renommées et mises en cohérence, pas réécrites. Elles restent à faire valider par le comptable.

## À ne pas faire

- Réintroduire le noir et or, les serifs, les halos dorés ou le vocabulaire « maison de prestige ».
- Promettre des résultats, des volumes de clients ou des services que l'équipe n'assure pas.
- Utiliser des images générées par IA ou des emojis.

## Contraintes

- Next.js 16.2.3, React 19, Tailwind 4, TypeScript strict sans `any`, icônes Lucide.
- Couleurs uniquement via les variables du thème, jamais de valeur en dur dans les classes.
- Mobile d'abord. Contraste AA : le corail porte du texte marine, jamais du blanc.
- Aucune URL existante ne doit tomber en 404 : les pages retirées redirigent vers l'accueil.

## Approches envisagées

1. **Refonte en place dans le dépôt existant (retenue).** Nouveau socle de thème, accueil reconstruit d'après la maquette, pages secondaires réécrites simplement avec les mêmes briques, outil d'estimation conservé et rhabillé. On garde le déploiement Vercel, les routes d'API, le SEO technique.
2. Nouveau dépôt. Plus propre en apparence, mais on perd l'outil d'estimation, les routes d'API et l'historique, pour aucun gain visible.
3. Simple échange de variables CSS. Rapide, mais l'accueil ne ressemblerait pas à la maquette et les textes resteraient ceux de H&L.

## Décisions

- Palette : marine `#0B1E46`, royal `#00359B`, ciel `#4FD2FE`, écume `#9FDDFF`, brume `#DCE8FF`, corail `#FD674C`, crème `#FAF5EF`, sable `#F3EADB`, ligne `#E6DCCB`, ardoise `#3A4868`.
- Typographies : Montserrat (titres, 600 à 800) et Inter (texte), en fichiers variables locaux sous licence OFL.
- Logo : repère vectoriel cap, soleil et vague, avec le mot-symbole « Cap Rivage » et le descripteur « Conciergerie · Nice ».
- Navigation : Formules (`/services`), Estimation (`/diagnostic`), À propos, Contact, plus le bouton « Estimer mes revenus ». Les adresses ne changent pas pour l'instant.
- Photo d'en-tête : baie des Anges par 35MM North (Unsplash), créditée dans les mentions légales.
- Entité affichée : « HL Group, société en cours d'immatriculation », comme sur la maquette.

## Corrections de contenu

- « IA propriétaire », « algorithme propriétaire », « outils propriétaires » : retirés. L'estimation est décrite comme assistée par IA à partir de données de marché.
- « Majordome », « sélection VIP des voyageurs », « gestion fiscale LMNP », « garantie de satisfaction », « avocat fiscaliste partenaire », « plus de 12 plateformes » : retirés.
- « Le plus choisi », « notre offre la plus adoptée » : retirés (aucun client à ce jour).
- « Immatriculée à Nice », SIRET factice, numéro de téléphone factice, prise de rendez-vous inactive : retirés.
- Nom de l'associé corrigé : Luis-Henry Lietaer.
- Histoire du nom « H&L, Harmonie & Luxe » : retirée.

## Laissé à l'appréciation de l'exécutant

Découpage exact des composants, textes de liaison, détails de mise en page des pages secondaires, tant que les contraintes ci-dessus sont tenues.
