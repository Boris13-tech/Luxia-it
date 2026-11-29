/**
 * Projecteur : la chambre de verre survolée reçoit la position du pointeur
 * (--mx, --my) ; worlds.css en tire la lumière intérieure et le filet éclairé.
 * Un seul écouteur délégué pour tout le site, rien sur les écrans tactiles.
 */
const CARDS = '.bento__card, .why-card, .hub-card, .flip-card__face, .spot';

export function initSpotlight(): void {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  let frame = 0;
  let last: PointerEvent | null = null;

  const paint = () => {
    frame = 0;
    const card = last?.target instanceof Element ? last.target.closest<HTMLElement>(CARDS) : null;
    if (!card || !last) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${last.clientX - r.left}px`);
    card.style.setProperty('--my', `${last.clientY - r.top}px`);
  };

  document.addEventListener(
    'pointermove',
    (e) => {
      last = e;
      frame ||= requestAnimationFrame(paint);
    },
    { passive: true },
  );
}
