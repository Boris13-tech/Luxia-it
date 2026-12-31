---
name: Luxia-IT
description: "Le registre : fond clair froid, encre bleu nuit, cobalt réservé aux actions, lignes de registre."
colors:
  paper: "#f5f8fc"
  paper-2: "#e9eff7"
  surface: "#ffffff"
  surface-2: "#eef3f9"
  dark: "#0d1b33"
  ink: "#0d1b33"
  ink-2: "#46556e"
  ink-3: "#56657d"
  line: "#cbd6e5"
  line-strong: "#74839b"
  blue: "#1f5fbf"
  blue-hover: "#174a97"
  link: "#1a52a6"
typography:
  display: { fontFamily: "Inter Tight", fontSize: "clamp(2.375rem, 1.6rem + 3.1vw, 4.25rem)" }
  h1: { fontFamily: "Inter Tight", fontSize: "clamp(2.125rem, 1.6rem + 2.1vw, 3.375rem)" }
  h2: { fontFamily: "Inter Tight", fontSize: "clamp(1.625rem, 1.38rem + 1vw, 2.25rem)" }
  body: { fontFamily: "Roboto Variable", fontSize: "1.0625rem" }
  data: { fontFamily: "Roboto Variable", fontSize: "0.875rem" }
rounded:
  default: "4px"
  small: "2px"
---

# Système visuel : « Le registre »

Les valeurs font foi dans `src/styles/global.css` ; `tests/contrast.test.mjs` vérifie les contrastes.

## Principe

Le site ressemble à ce qu'il vend : un registre tenu à jour. Le motif est la **ligne** : une affirmation, son niveau de preuve, sa date (`ClaimList.astro`).

## Couleur

- Fond clair froid, encre bleu nuit. Le cobalt sert aux actions, aux liens, au focus et à l'étape active, jamais au décor.
- Vert, ocre et terre servent aux niveaux de preuve et aux états.
- Bleu nuit : ouverture de chaque page (`.night`, avec le sigle en grand), pied de page et écrans de la console. L'appel final est en cobalt plein.

## Typographie

- Titres en Inter Tight, texte en Roboto. Les données (dates, protocoles) restent en Roboto, plus petites.
- Pas de petite étiquette au-dessus d'un titre : le titre suffit.

## Composition

- Filets de 1 px ; filet d'encre de 2 px en tête de registre. Une carte seulement pour isoler un objet (prix, formulaire). Jamais de carte dans une carte.
- Conteneur de 1 200 px, grilles en `minmax(0, 1fr)`, aucun défilement horizontal à 320 px.
- Bouton principal unique par zone ; les autres actions sont secondaires ou des liens.

## Mouvement

Rien ne bouge au chargement ni au défilement. Restent le changement d'onglet et le tracé des schémas, coupés par `prefers-reduced-motion`.

## À ne pas faire

- Photos ou visages générés, WebGL, verre dépoli, halos, dégradés, bandeaux défilants, cartes à retourner, pastilles.
- `transition: all`, bordure gauche épaisse, emoji en guise d'icône.
- `style=""`, script en ligne ou le mot `placeholder` : refusés par `scripts/check-dist.mjs`.
