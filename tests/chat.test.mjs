import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { ChatRateLimiter, handleChat } from '../api/chat.ts';

function makePost(body, origin = 'https://luxia-it.com') {
  return new Request('https://luxia-it.com/api/chat/', {
    method: 'POST',
    headers: {
      Origin: origin,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(body),
  });
}

const silentDeps = {
  fetch: async () => new Response('{}', { status: 500 }),
  now: () => 1_000_000,
  log: () => {},
};

test('assistant : disponibilité GET renvoie ready=true', async () => {
  const res = await handleChat(new Request('https://luxia-it.com/api/chat/'), {}, silentDeps);
  assert.equal(res.status, 200);
  const json = await res.json();
  assert.equal(json.ready, true);
  assert.equal(json.mode, 'hybrid-local');
});

test('assistant : répond depuis la base locale sans clé LLM', async () => {
  const res = await handleChat(makePost({ message: 'Quels sont les produits LUXIA ?' }), {}, silentDeps);
  assert.equal(res.status, 200);
  const json = await res.json();
  assert.equal(json.ok, true);
  assert.equal(json.mode, 'local');
  assert.match(json.reply, /LUXIA Identity/);
  assert.match(json.reply, /ALMA/);
});

test('assistant : utilise le fournisseur LLM lorsqu’une clé est configurée', async () => {
  const mockDeps = {
    fetch: async () =>
      new Response(
        JSON.stringify({
          choices: [{ message: { content: 'LUXIA Key assure la connexion par passkey FIDO2.' } }],
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      ),
    now: () => 1_000_000,
    log: () => {},
  };
  const res = await handleChat(
    makePost({ message: 'Parle-moi de LUXIA Key' }),
    { OPENAI_API_KEY: 'test-key' },
    mockDeps,
  );
  assert.equal(res.status, 200);
  const json = await res.json();
  assert.equal(json.ok, true);
  assert.equal(json.mode, 'llm');
  assert.match(json.reply, /passkey FIDO2/);
});

test('assistant : refuse une origine étrangère et un secret dans le message', async () => {
  const foreign = await handleChat(makePost({ message: 'Bonjour' }, 'https://evil.example'), {}, silentDeps);
  assert.equal(foreign.status, 403);

  const secret = await handleChat(makePost({ message: 'Voici ma clé re_1234567890abcdefghij' }), {}, silentDeps);
  assert.equal(secret.status, 400);
});

test('assistant : applique la limitation de débit par client', async () => {
  const limiter = new ChatRateLimiter(60_000, 2, 50);
  assert.equal((await handleChat(makePost({ message: 'Question 1' }), {}, silentDeps, limiter)).status, 200);
  assert.equal((await handleChat(makePost({ message: 'Question 2' }), {}, silentDeps, limiter)).status, 200);
  assert.equal((await handleChat(makePost({ message: 'Question 3' }), {}, silentDeps, limiter)).status, 429);
});

test('assistant : comprend les requêtes françaises avec ou sans accents', async () => {
  const res = await handleChat(makePost({ message: 'Comment fonctionne la separation des taches et la securite ?' }), {}, silentDeps);
  assert.equal(res.status, 200);
  const json = await res.json();
  assert.equal(json.ok, true);
  assert.match(json.reply, /LUXIA Identity/);
});

test('assistant : chaque question suggérée reçoit une réponse précise et des liens valides', async () => {
  const { localAnswer } = await import('../api/chat.ts');
  const generic = localAnswer('zzz').reply;
  const widget = readFileSync('src/components/ChatWidget.astro', 'utf8');
  const suggestions = widget.match(/const suggestions = \[([\s\S]*?)\]/)[1].match(/'([^']+)'/g).map((s) => s.slice(1, -1));
  assert.equal(suggestions.length, 4);
  for (const q of suggestions) assert.notEqual(localAnswer(q).reply, generic, q);
  assert.match(localAnswer('Combien coûte le Bootcamp ?').reply, /8 500 €/);
  assert.match(localAnswer('LUXIA Identity est-elle disponible ?').reply, /bêta privée se prépare/);
  assert.match(localAnswer('Combien coûte LUXIA Identity ?').reply, /n’est pas commercialisée/);
  assert.match(localAnswer('LUXIA Identity est-elle certifiée ?').reply, /aucune certification/);
  assert.match(localAnswer('Où est hébergée LUXIA Identity ?').reply, /États-Unis/);
  assert.match(localAnswer('Où sont hébergées les données ?').reply, /États-Unis/);
  assert.equal(localAnswer('Ma maison est orageuse').reply, generic, 'mots entiers seulement');
});
