import type { APIRoute } from 'astro';
import { facts } from '../data/facts';
import { tracks } from '../data/bootcamp';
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
    '> Cabinet d’architecture des identités et des accès, de Microsoft Entra ID aux agents IA. Luxia-IT construit aussi LUXIA Identity et publie le niveau de preuve de chaque capacité.',
    '',
    '## Conseil',
    `- [Conseil et missions](${abs('/services/')}): Cadrage, architecture, intégration, migration, exploitation et sécurité opérationnelle des identités et des accès.`,
    `- [Bootcamp 5 jours](${abs('/bootcamp-5-jours/')}): Un cas réel en cinq jours ouvrés, prix publiés. Parcours : ${tracks.map((t) => t.title.toLowerCase().replace('ia ', 'IA ')).join(', ')}.`,
    `- [Architectures de référence](${abs('/architectures/')}): Modèles opéré, sur site et souverain, avec ce qui est en service et ce qui est visé.`,
    '',
    '## LUXIA Identity',
    `- [${identity.name}](${abs('/plateformes/luxia-identity/')}): ${identity.summary} ${identity.stageNote}`,
    `- [Périmètre et état](${abs('/plateformes/')}): Ce qui est en production, conçu ou visé.`,
    `- [Cas d’usage](${abs('/solutions/')}): Arrivées et départs, revues d’accès, séparation des tâches, connexion sans mot de passe, preuve pour l’audit.`,
    `- [Preuves et limites](${abs('/confiance/')}): Sécurité, exploitation, hébergement. Aucune certification ni audit externe à ce jour.`,
    '',
    '## Labs : prototypes, sans offre',
    `- [Labs](${abs('/labs/')}): Agents IA gouvernés, présence et accord d’une personne, journaux vérifiables.`,
    `- [${key.name}](${abs('/plateformes/luxia-key/')}): ${key.summary}`,
    `- [${alma.name}](${abs('/plateformes/alma/')}): ${alma.summary}`,
    '',
    '## Guides pratiques',
    ...guides.map((g) => `- [${g.title}](${abs(guideHref(g.slug))}): ${g.description}`),
    '',
    '## Documentation complète et contact',
    `- [Spécification complète en texte brut](${abs('/llms-full.txt')}): Synthèse détaillée des produits, garanties de sécurité et guides techniques.`,
    `- [Parler à un architecte](${abs('/contact/')}): ${facts.contact.email} · ${facts.contact.phone}`,
    `- [Divulgation responsable des vulnérabilités](${abs('/securite/')}): Politique de signalement sécurité et fichier /.well-known/security.txt.`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
