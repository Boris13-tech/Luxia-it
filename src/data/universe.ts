/**
 * Navigateur d'univers : destinations du site et domaines de l'écosystème.
 * Un domaine n'est pas un produit : c'est une capacité réelle (ou une cible
 * annoncée comme telle), reliée à la page qui la décrit et à son niveau de
 * preuve (src/data/evidence.ts). Sources : src/data/platforms.ts et le dépôt
 * iam-azure-pme (types d'identité, adaptateurs de fournisseurs), lus le
 * 25 octobre 2026. Aucun nom de produit nouveau n'est publié ici.
 */
import type { Level } from './evidence';
import type { RouteId } from '../i18n/routes';

export type DomainId = 'identity' | 'policy' | 'ledger' | 'adapters' | 'agents' | 'key' | 'alma' | 'runtime';

export interface Destination {
  route: RouteId;
  label: string;
  hint: string;
  /** Domaine mis en lumière dans la constellation au survol. */
  domain: DomainId;
}

export interface Domain {
  id: DomainId;
  name: string;
  text: string;
  level: Level;
  /** Précision sur le niveau, quand il ne couvre pas tout le domaine. */
  note?: string | undefined;
  href: string;
  /** Teinte de l'univers (voir docs/CREATIVE_DIRECTION.md, section 4). */
  tone: 'electric' | 'glacier' | 'warm' | 'cyan' | 'violet' | 'sky' | 'steel';
}

export const destinations: readonly Destination[] = [
  { route: 'identity', label: 'Produit', hint: 'LUXIA Identity, la console', domain: 'identity' },
  { route: 'solutions', label: 'Solutions', hint: 'Arrivées, revues, séparation des tâches', domain: 'policy' },
  { route: 'trust', label: 'Sécurité', hint: 'Le centre de confiance', domain: 'ledger' },
  { route: 'services', label: 'Services', hint: 'Cadrage, intégration, exploitation', domain: 'adapters' },
  { route: 'platforms', label: 'Plateformes', hint: 'Les 6 produits LUXIA + Key', domain: 'key' },
  { route: 'resources', label: 'Ressources', hint: 'Guides pratiques', domain: 'policy' },
  { route: 'company', label: 'Entreprise', hint: 'Conviction, méthode, jalons', domain: 'identity' },
  { route: 'contact', label: 'Contact', hint: 'Démonstration, questions', domain: 'identity' },
];

export const domains: readonly Domain[] = [
  {
    id: 'identity',
    name: 'LUXIA Identity',
    text: 'Le registre des identités et des accès. Les fournisseurs s’y branchent ; l’identité, les droits et l’historique y restent.',
    level: 'production',
    note: 'Capacités vérifiées en production ; bêta privée en préparation.',
    href: '/plateformes/luxia-identity/',
    tone: 'electric',
  },
  {
    id: 'policy',
    name: 'LUXIA Policy',
    text: 'Le bon accès, au bon moment, pour la bonne raison : droits explicites, séparation des tâches et revues justifiées.',
    level: 'production',
    href: '/solutions/#separation-taches',
    tone: 'glacier',
  },
  {
    id: 'ledger',
    name: 'LUXIA Trust Ledger',
    text: 'Journaux d’audit complets en ajout seul, preuves infalsifiables et traçabilité forensique.',
    level: 'production',
    note: 'Un journal vérifiable par un tiers est prévu, pas encore disponible.',
    href: '/confiance/',
    tone: 'warm',
  },
  {
    id: 'adapters',
    name: 'LUXIA Trust Graph',
    text: 'Écosystème de confiance fédérant filiales, fournisseurs et adaptateurs d’identité remplaçables.',
    level: 'production',
    note: 'Microsoft Entra ID en production ; OIDC générique conçu ; Google, LDAP, SAML et SCIM prévus.',
    href: '/plateformes/luxia-identity/#integrations',
    tone: 'cyan',
  },
  {
    id: 'agents',
    name: 'Identités d’agents IA',
    text: 'Un agent IA est une identité du registre, avec ses propres droits, jamais toute l’autorité de la personne qui l’a lancé.',
    level: 'implemented',
    href: '/plateformes/alma/',
    tone: 'violet',
  },
  {
    id: 'key',
    name: 'LUXIA Key',
    text: 'Compagnon sans mot de passe : passkeys FIDO2 et approbation géolocalisée des actions sensibles.',
    level: 'ci',
    note: 'Prototype : serveur WebAuthn vérifié en intégration continue, non déployé.',
    href: '/plateformes/luxia-key/',
    tone: 'sky',
  },
  {
    id: 'alma',
    name: 'LUXIA AI Security · ALMA',
    text: 'Gouvernance des agents IA : outils déclarés, délégation bornée et accord humain avant toute action critique.',
    level: 'implemented',
    note: 'Prototype de recherche, sans offre.',
    href: '/plateformes/alma/',
    tone: 'violet',
  },
  {
    id: 'runtime',
    name: 'LUXIA Sovereign Runtime',
    text: 'Continuité hors ligne et exécution souveraine pour le siège, les agences, l’edge et le cloud hybride.',
    level: 'target',
    note: 'Architecture cible : aucun déploiement de ce type à ce jour.',
    href: '/architectures/plateforme-execution/',
    tone: 'steel',
  },
];
