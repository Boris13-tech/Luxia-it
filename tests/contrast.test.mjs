// Contrastes des jetons de couleur (WCAG 2.2 AA) : texte ≥ 4,5:1, bordures de
// champ et focus ≥ 3:1. Lit directement src/styles/global.css.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync('src/styles/global.css', 'utf8');
const color = (name) => css.match(new RegExp(`--${name}: (#[0-9a-f]{6});`))?.[1] ?? assert.fail(`jeton --${name} absent`);
const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [x, y] = [luminance(color(a)), luminance(color(b))].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

test('textes lisibles sur chaque fond', () => {
  const pairs = [
    ...['ink', 'ink-2', 'ink-3', 'link', 'error', 'success'].flatMap((t) => ['paper', 'paper-2', 'surface', 'surface-2'].map((b) => [t, b])),
    ['white', 'blue'], ['white', 'blue-hover'], ['on-dark', 'dark'], ['on-dark-2', 'dark'], ['blue-light', 'dark'], ['blue-tint', 'blue'],
    ['ochre-text', 'ochre-tint'], ['terra-text', 'terra-tint'], ['sage-text', 'sage-tint'], ['link', 'blue-tint'], ['error', 'terra-tint'], ['ink', 'tint-blue'],
  ];
  for (const [text, background] of pairs) assert.ok(ratio(text, background) >= 4.5, `--${text} sur --${background} : ${ratio(text, background).toFixed(2)}`);
});

test('bordures de champ et focus visibles', () => {
  for (const b of ['paper', 'paper-2', 'surface', 'surface-2']) {
    for (const line of ['line-strong', 'blue']) assert.ok(ratio(line, b) >= 3, `--${line} sur --${b} : ${ratio(line, b).toFixed(2)}`);
  }
});
