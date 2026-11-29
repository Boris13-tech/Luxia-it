import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL('https://luxia-it.com');
  const sitemap = new URL('sitemap-index.xml', origin).href;
  const body = [
    '# Politique d’exploration Luxia-IT (RFC 9309)',
    '# Indexation et recherche IA autorisées ; collecteurs d’entraînement de masse refusés.',
    '',
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    '',
    'User-agent: Googlebot',
    'User-agent: Bingbot',
    'User-agent: Applebot',
    'User-agent: OAI-SearchBot',
    'User-agent: Claude-SearchBot',
    'User-agent: PerplexityBot',
    'Allow: /',
    'Disallow: /api/',
    '',
    'User-agent: CCBot',
    'User-agent: Bytespider',
    'Disallow: /',
    '',
    `Sitemap: ${sitemap}`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
