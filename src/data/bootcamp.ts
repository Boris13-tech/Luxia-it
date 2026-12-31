/** Offre Bootcamp 5 jours : parcours et prix publiés, repris par l'accueil et la page de l'offre. */
export const tracks = [
  {
    id: 'zero-trust-iam',
    title: 'Identités sans secret stocké',
    goal: 'Supprimer les secrets statiques et durcir les accès à privilèges.',
    work: 'Inventaire des identités non humaines (principaux de service, clés d’API, jetons SAS), plan de migration vers les identités managées et la fédération OIDC, passkeys FIDO2 pour les comptes à privilèges, règles de séparation des tâches.',
    deliverables: [
      'Grille de maturité Zero Trust et inventaire des identités non humaines',
      'Plan priorisé d’élimination des secrets statiques',
      'Règles de séparation des tâches et procédure de revue d’accès',
    ],
  },
  {
    id: 'agents-ia',
    title: 'Agents IA sous contrôle',
    goal: 'Encadrer un agent IA outillé avant sa mise en production.',
    work: 'Une identité dédiée par agent, des droits minimaux par outil MCP ou API, un accord humain sur les actions irréversibles, une suite de tests adverses Promptfoo en laboratoire sur données synthétiques, et la procédure d’incident.',
    deliverables: [
      'Matrice des identités, des droits et des points d’accord humain',
      'Suite de tests adverses Promptfoo à intégrer en CI/CD',
      'Procédure de réponse à incident (agent ou jeton compromis)',
    ],
  },
  {
    id: 'reversibilite',
    title: 'Réversibilité du cloud',
    goal: 'Mesurer ce qu’il faudrait pour quitter un fournisseur, avant d’y être obligé.',
    work: 'Correspondance des services Azure vers un cloud privé ou qualifié (OpenStack, VMware, Proxmox, offres SecNumCloud), écarts de sécurité nommés un par un, contrôles compensatoires et plan de sortie chiffré.',
    deliverables: [
      'Tableau de correspondance entre clouds et écarts de sécurité',
      'Architecture cible et contrôles compensatoires documentés',
      'Plan de sortie chiffré pour le comité de direction',
    ],
  },
] as const;

export const pricing = [
  {
    tier: 'Pilote fondateur',
    audience: 'Les deux premiers dossiers : PME, ETI ou fintech',
    price: '8 500 € HT',
    scope: 'Le Bootcamp complet, en échange d’une étude de cas chiffrée, anonymisée ou nommée.',
  },
  {
    tier: 'Entreprise',
    audience: 'ETI, éditeurs SaaS B2B, ESN (50 à 1\u00a0000 personnes)',
    price: '15 000 € HT',
    scope: 'Le Bootcamp complet, la suite Promptfoo intégrée en CI/CD et un point de suivi à 30 jours.',
  },
  {
    tier: 'Secteur régulé',
    audience: 'Banque, assurance, santé, opérateurs concernés par NIS2 ou DORA',
    price: '24 000 € HT',
    scope: 'Le Bootcamp complet, un atelier conformité étendu, un plan de sortie multicloud et une restitution au comité de direction.',
  },
] as const;
