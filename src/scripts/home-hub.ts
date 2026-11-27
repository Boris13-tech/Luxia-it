/**
 * Sélecteur interactif par onglets de l'accueil (Cabinet / Cas d'usage / Guides).
 * Accessible au clavier (flèches gauche/droite) et sans dépendance externe.
 */
export function initHomeHub(): void {
  const tabs = [...document.querySelectorAll<HTMLButtonElement>('[data-hub-tab]')];
  const panels = [...document.querySelectorAll<HTMLElement>('[data-hub-panel]')];
  if (tabs.length === 0 || panels.length === 0) return;

  const activate = (id: string) => {
    for (const tab of tabs) {
      const selected = tab.dataset.hubTab === id;
      tab.setAttribute('aria-selected', selected ? 'true' : 'false');
      tab.tabIndex = selected ? 0 : -1;
    }
    for (const panel of panels) {
      const match = panel.dataset.hubPanel === id;
      panel.hidden = !match;
    }
  };

  for (let i = 0; i < tabs.length; i += 1) {
    const tab = tabs[i];
    if (!tab) continue;
    tab.addEventListener('click', () => {
      if (tab.dataset.hubTab) activate(tab.dataset.hubTab);
    });
    tab.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const next = e.key === 'ArrowRight' ? (i + 1) % tabs.length : (i - 1 + tabs.length) % tabs.length;
      const target = tabs[next];
      if (target?.dataset.hubTab) {
        activate(target.dataset.hubTab);
        target.focus();
      }
    });
  }
}
