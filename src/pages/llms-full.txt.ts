import type { APIRoute } from 'astro';
import { facts } from '../data/facts';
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
    '## 1. Architecture des 6 produits LUXIA',
    '- **LUXIA Identity** : Registre canonique des identités et des accès (collaborateurs, administrateurs, partenaires, postes et agents IA).',
    '- **LUXIA Policy** : Autorisation contextuelle en temps réel, moindre privilège et séparation préventive des tâches (SoD).',
    '- **LUXIA Trust Graph** : Fédération contrôlée entre filiales, fournisseurs et partenaires via adaptateurs d’identité remplaçables.',
    '- **LUXIA Sovereign Runtime & Edge** : Architecture cible de continuité hors ligne et reprise d’activité (siège, agences, datacenter local, cloud hybride).',
    '- **LUXIA Trust Ledger** : Journaux d’audit en ajout seul (aucune modification ni suppression applicative) pour traçabilité forensique.',
    '- **LUXIA AI Security (ALMA)** : Gouvernance des agents IA avec identité dédiée, outils bornés et approbation humaine explicite avant toute action sensible.',
    '',
    '## 2. Fiches détaillées des plateformes',
  ];

  for (const p of platforms) {
    blocks.push(
      `### ${p.name} (${abs(`/plateformes/${p.slug}/`)})`,
      `- Rôle : ${p.role}`,
      `- État actuel : ${p.stageNote}`,
      `- Résumé : ${p.lead}`,
      '- Capacités vérifiées :',
      ...p.capabilities.map((c) => `  - ${c.title} [${c.level}] : ${c.text}`),
      '- Limites actuelles déclarées :',
      ...p.limits.map((l) => `  - ${l}`),
      '',
    );
  }

  blocks.push(
    '## 3. Cabinet de conseil et d’ingénierie (4 pôles)',
    '1. **Cybersécurité et gouvernance IAM** : Audit IAM, Microsoft Entra ID, accès conditionnel, PIM/PAM, séparation des tâches, déploiement FIDO2/WebAuthn.',
    '2. **Architecture Cloud souverain et réseau critique** : Landing Zones Microsoft Azure, segmentation Hub-Spoke, Private Link, DNS hybride, BCDR et FinOps.',
    '3. **Ingénierie logicielle et usines DevSecOps** : Infrastructure-as-Code Bicep/Terraform, pipelines CI/CD fédérés OIDC sans secret statique, durcissement Windows/Linux.',
    '4. **Systèmes d’IA d’entreprise sous contrôle** : Architectures RAG isolées, agents outillés à privilèges minimaux et validation humaine.',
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
    `- Page contact et démonstration : ${abs('/contact/?sujet=demo')}`,
    `- E-mail : ${facts.contact.email}`,
    `- Téléphone : ${facts.contact.phone}`,
    '',
  );

  return new Response(blocks.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
