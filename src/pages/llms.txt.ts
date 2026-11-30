import type { APIRoute } from 'astro';
import { facts } from '../data/facts';
import { guideHref, guides } from '../data/guides';
import { getPlatform } from '../data/platforms';

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL(facts.brand.origin);
  const abs = (path: string) => new URL(path, origin).href;
  const identity = getPlatform('luxia-identity');
  const key = getPlatform('luxia-key');
  const alma = getPlatform('alma');

  const lines = [
    `# ${facts.brand.name} — ${facts.brand.signature}`,
    `> Plateformes souveraines d’identité, de politique d’accès, de piste d’audit immuable et de gouvernance des agents IA, accompagnées d’un cabinet de conseil en cybersécurité, Cloud Azure et DevSecOps.`,
    '',
    '## Plateformes et produits',
    `- [Vue d’ensemble des 6 produits LUXIA](${abs('/plateformes/')}): Architecture unifiée Identity, Policy, Trust Graph, Sovereign Runtime & Edge, Trust Ledger et AI Security (ALMA).`,
    `- [${identity.name}](${abs('/plateformes/luxia-identity/')}): ${identity.summary}`,
    `- [${key.name}](${abs('/plateformes/luxia-key/')}): ${key.summary}`,
    `- [${alma.name}](${abs('/plateformes/alma/')}): ${alma.summary}`,
    `- [Architecture d’exécution souveraine](${abs('/architectures/plateforme-execution/')}): Continuité hybride, sites distants et reprise d’activité.`,
    '',
    '## Conseil, architectures et cas d’usage',
    `- [Bootcamp Luxia 5 Jours](${abs('/bootcamp-5-jours/')}): Offre forfaitaire en 5 jours ouvrés (réversibilité cloud souverain NIS2/DORA, gouvernance et Red-Team d’agents IA Promptfoo, ou Zero-Trust IAM/OIDC) avec preuves vérifiables.`,
    `- [Services et missions d’architecture](${abs('/services/')}): Cadrage, architecture, intégration, migration, exploitation et sécurité opérationnelle (IAM, Microsoft Entra ID, Azure Landing Zones, DevSecOps OIDC, IA gouvernée).`,
    `- [Cas d’usage opérationnels](${abs('/solutions/')}): Réponses techniques aux risques d’accès, comptes à privilèges, séparation des tâches et agents IA.`,
    `- [Modèles de déploiement et d’architecture](${abs('/architectures/')}): Comparaison factuelle des modes opéré, hybride et sur site.`,
    `- [Dossier de confiance](${abs('/confiance/')}): Isolation des données, journal en ajout seul, sauvegardes et niveaux de preuve.`,
    `- [Labs Luxia-IT](${abs('/labs/')}): Travaux de recherche appliquée sur l’authentification sans mot de passe et la gouvernance des agents IA.`,
    '',
    '## Guides pratiques',
    ...guides.map((g) => `- [${g.title}](${abs(guideHref(g.slug))}): ${g.description}`),
    '',
    '## Documentation complète et contact',
    `- [Spécification complète en texte brut](${abs('/llms-full.txt')}): Synthèse détaillée des produits, garanties de sécurité et guides techniques.`,
    `- [Contacter un architecte ou demander une démonstration](${abs('/contact/')}): ${facts.contact.email} · ${facts.contact.phone}`,
    `- [Divulgation responsable des vulnérabilités](${abs('/securite/')}): Politique de signalement sécurité et fichier /.well-known/security.txt.`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
