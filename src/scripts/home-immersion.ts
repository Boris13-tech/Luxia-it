/**
 * Accueil : deux gestes, rien d'autre.
 * - La console du héros s'incline vers le pointeur (--rx, --ry), écrans à souris seulement.
 * - Le manifeste s'allume mot à mot au rythme du défilement (classe .is-lit).
 * Sans script ou sous prefers-reduced-motion : console droite, manifeste entièrement allumé.
 */
export function initHomeImmersion(): void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const visual = document.querySelector<HTMLElement>('[data-tilt]');
  if (visual && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let frame = 0;
    window.addEventListener(
      'pointermove',
      (e) => {
        if (frame) return;
        frame = requestAnimationFrame(() => {
          frame = 0;
          const x = e.clientX / window.innerWidth - 0.5;
          const y = e.clientY / window.innerHeight - 0.5;
          visual.style.setProperty('--ry', `${(x * 7).toFixed(2)}deg`);
          visual.style.setProperty('--rx', `${(-y * 5).toFixed(2)}deg`);
        });
      },
      { passive: true },
    );
  }

  const text = document.querySelector<HTMLElement>('[data-reading]');
  if (!text) return;
  const words = [...text.querySelectorAll<HTMLElement>('.manifesto__word')];
  text.dataset.reading = 'on';

  let frame = 0;
  const light = () => {
    frame = 0;
    const r = text.getBoundingClientRect();
    const vh = window.innerHeight;
    // 0 quand le haut du texte atteint 85 % de l'écran, 1 quand son bas passe 45 %
    const progress = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.4)));
    const lit = Math.round(progress * words.length);
    words.forEach((w, i) => w.classList.toggle('is-lit', i < lit));
  };

  window.addEventListener('scroll', () => (frame ||= requestAnimationFrame(light)), { passive: true });
  light();
}
