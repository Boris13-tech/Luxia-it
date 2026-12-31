# Composants du site

Principes et règles : [`DESIGN.md`](../DESIGN.md). Jetons : `src/styles/global.css`.

| Composant | Rôle |
|---|---|
| `ClaimList` | Registre : affirmation, texte, niveau, date. `compact` pour une colonne étroite. |
| `LevelTag`, `StageTag`, `EvidenceScale` | Niveau de preuve, maturité, légende des niveaux. |
| `PageHead`, `SectionHead`, `CtaBlock` | Ouverture de page, titre de section, appel final. |
| `ProductScreen`, `ProductTour` | Écrans de console reconstitués, données fictives signalées. |
| `ArchDiagram`, `TopologyDiagram` | Schémas en HTML, lisibles sans JavaScript. |
| `Header` | Menu mobile en `popover` natif, sans script. |
| `ChatWidget` | Assistant à réponses locales. |

Classes communes : `.ruled` (colonnes sur filets), `.plain` (liste de phrases), `.title-link`, `.more`, `.actions`.
