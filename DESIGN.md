---
name: Luxia-IT
description: "Une thèse en très grand, le produit montré en action, la preuve écrite. Fond presque noir et blanc, cobalt réservé aux actions."
colors:
  paper: "#ffffff"
  paper-2: "#f1f4f8"
  dark: "#080e1c"
  ink: "#0b1322"
  ink-2: "#46556e"
  ink-3: "#56657d"
  line: "#cbd6e5"
  blue: "#1f5fbf"
  blue-light: "#8db3e8"
typography:
  display: { fontFamily: "Inter Tight", fontSize: "clamp(2.75rem, 1.1rem + 6.6vw, 6.75rem)", fontWeight: 440 }
  h1: { fontFamily: "Inter Tight", fontSize: "clamp(2.375rem, 1.5rem + 3.5vw, 4.5rem)", fontWeight: 440 }
  h2: { fontFamily: "Inter Tight", fontSize: "clamp(1.875rem, 1.3rem + 2.3vw, 3.5rem)", fontWeight: 440 }
  body: { fontFamily: "Inter Tight", fontSize: "1.125rem" }
rounded:
  default: "2px"
---

# Système visuel

Les valeurs font foi dans `src/styles/global.css` ; `tests/contrast.test.mjs` vérifie les contrastes.

## Principe

Thèse : « Vos identités vous appartiennent. » Une idée par écran, dite en très grand et en peu de mots. La carte des accès (`AccessMap.astro`) est l'image de la marque : chaque demande passe par le registre, un refus s'y arrête.

## Couleur

- En-tête, ouvertures et preuves presque noirs (`.night`) ; le reste blanc ou gris clair.
- Cobalt : actions, liens, focus et bande d'appel final. Corail : un refus, sur la carte seulement.
- Vert, ocre et terre : niveaux de preuve et états.

## Typographie

- Une seule famille, Inter Tight. Les grands titres sont légers (440) et serrés ; le poids sert aux petits intitulés.
- Pas de petite étiquette au-dessus d'un titre.

## Composition

- Conteneur de 1 400 px, filets de 1 px, angles de 2 px. Une carte seulement pour isoler un objet. Aucun défilement horizontal à 320 px.
- Chaque produit ouvre sur sa thèse (`Thesis.astro`) ; les prototypes montrent leur contrôle (`Gate.astro`) dans le langage de la carte : ce qui est accordé passe, le reste s'arrête.
- Une même information ne paraît qu'une fois par page ; les détails de référence sont repliés.
- Une offre est une ligne entière cliquable, avec un seul lien pour le clavier.

## Mouvement

Un seul tracé à l'ouverture, celui de la carte (moins de deux secondes), puis rien ne bouge sans action. Tout est coupé par `prefers-reduced-motion`.

## À ne pas faire

- Photos ou visages générés, WebGL, verre dépoli, halos, dégradés, bandeaux défilants, cartes à retourner, pastilles.
- `transition: all`, bordure gauche épaisse, emoji en guise d'icône.
- `style=""`, script en ligne ou le mot `placeholder` : refusés par `scripts/check-dist.mjs`.
