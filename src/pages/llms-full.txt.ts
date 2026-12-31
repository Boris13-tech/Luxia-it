import type { APIRoute } from 'astro';
import { facts } from '../data/facts';
import { pricing, tracks } from '../data/bootcamp';
import { guideHref, guides } from '../data/guides';
import { getPlatform } from '../data/platforms';

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL(facts.brand.origin);
  const abs = (path: string) => new URL(path, origin).href;
  const platforms = [getPlatform('luxia-identity'), getPlatform('luxia-key'), getPlatform('alma')];

  const blocks: string[] = [
    `# ${facts.brand.name} — Documentation technique intégrale (${abs('/')})`,
    `> ${facts.brand.signature}. Ce document rassemble uniquement les faits vérifiés publiés sur luxia-it.com (preuves relues le ${facts.evidenceAsOf}).`,
    '',
    '## 1. En bref',
    'Luxia-IT est un cabinet d’architecture des identités et des accès, de Microsoft Entra ID aux agents IA. Il construit aussi une plateforme, LUXIA Identity. LUXIA Key et ALMA sont des prototypes des Labs, sans offre.',
    '',
    '## 2. Fiches détaillées des plateformes',
  ];

  for (const p of platforms) {
    blocks.push(
      `### ${p.name} (${abs(`/plateformes/${p.slug}/`)})`,
      `- Rôle : ${p.role}`,
      `- État actuel : ${p.stageNote}`,
      `- Résumé : ${p.lead}`,
      '- Capacités, avec leur niveau de preuve :',
      ...p.capabilities.map((c) => `  - ${c.title} [${c.level}] : ${c.text}`),
      '- Limites actuelles déclarées :',
      ...p.limits.map((l) => `  - ${l}`),
      '',
    );
  }

  blocks.push(
    '## 3. Conseil',
    'Cadrage, architecture, intégration, migration, exploitation et sécurité opérationnelle des identités et des accès, avec des livrables écrits.',
    '',
    '### Bootcamp 5 jours',
    ...tracks.map((t) => `- **${t.title}** : ${t.goal} ${t.work}`),
    ...pricing.map((x) => `- ${x.tier} (${x.audience}) : ${x.price}. ${x.scope}`),
    '',
    '## 4. Guides méthodologiques',
  );

  for (const g of guides) {
    blocks.push(
      `### ${g.title} (${abs(guideHref(g.slug))})`,
      g.description,
      ...g.sections.map((s) => `- **${s.title}** : ${s.paragraphs.join(' ')}`),
      `- Application produit : ${g.inProduct}`,
      '',
    );
  }

  blocks.push(
    '## 5. Contact et coordonnées vérifiées',
    `- Page contact : ${abs('/contact/')}`,
    `- E-mail : ${facts.contact.email}`,
    `- Téléphone : ${facts.contact.phone}`,
    '',
  );

  return new Response(blocks.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
