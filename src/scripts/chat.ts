/**
 * Logique client de l'assistant LUXIA-IT (/api/chat/).
 * Zéro innerHTML (compatible Trusted Types) et zéro stockage navigateur.
 */

interface ChatTurn {
  role: 'user' | 'assistant';
  content: string;
}

interface ChatLink {
  label: string;
  href: string;
}

export function initChatWidget(): void {
  const root = document.querySelector<HTMLElement>('[data-chat-root]');
  const panel = document.querySelector<HTMLElement>('[data-chat-panel]');
  const toggle = document.querySelector<HTMLButtonElement>('[data-chat-toggle]');
  const closeBtn = document.querySelector<HTMLButtonElement>('[data-chat-close]');
  const messages = document.querySelector<HTMLElement>('[data-chat-messages]');
  const chipsWrap = document.querySelector<HTMLElement>('[data-chat-chips]');
  const form = document.querySelector<HTMLFormElement>('[data-chat-form]');
  const input = document.querySelector<HTMLInputElement>('[data-chat-input]');
  const sendBtn = document.querySelector<HTMLButtonElement>('[data-chat-send]');
  const demoBtn = document.querySelector<HTMLButtonElement>('[data-chat-demo]');

  if (!root || !panel || !toggle || !closeBtn || !messages || !form || !input) return;

  const history: ChatTurn[] = [];

  const setOpen = (open: boolean) => {
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      requestAnimationFrame(() => input.focus());
    } else {
      toggle.focus();
    }
  };

  toggle.addEventListener('click', () => setOpen(Boolean(panel.hidden)));
  closeBtn.addEventListener('click', () => setOpen(false));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panel.hidden) {
      setOpen(false);
    }
  });

  if (demoBtn) {
    demoBtn.addEventListener('click', () => {
      setOpen(false);
      const cta = document.querySelector<HTMLElement>('.hdr__cta');
      if (cta) cta.click();
      else window.location.href = '/contact/?sujet=demo';
    });
  }

  const appendBubble = (role: 'user' | 'bot', text: string, links?: readonly ChatLink[]) => {
    const box = document.createElement('div');
    box.className = `cbot__msg cbot__msg--${role}`;
    const p = document.createElement('p');
    p.textContent = text;
    box.append(p);

    if (links && links.length > 0) {
      const linkRow = document.createElement('div');
      linkRow.className = 'cbot__links';
      for (const l of links) {
        const a = document.createElement('a');
        a.className = 'cbot__link';
        a.href = l.href;
        a.textContent = `${l.label} →`;
        linkRow.append(a);
      }
      box.append(linkRow);
    }

    messages.append(box);
    messages.scrollTop = messages.scrollHeight;
    return box;
  };

  const ask = async (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;

    appendBubble('user', trimmed);
    if (sendBtn) sendBtn.disabled = true;
    input.disabled = true;

    const pending = appendBubble('bot', 'Analyse en cours…');

    try {
      const res = await fetch('/api/chat/', {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed, history }),
        credentials: 'omit',
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        reply?: string;
        error?: string;
        links?: ChatLink[];
      };
      pending.remove();

      if (res.ok && data.ok && data.reply) {
        appendBubble('bot', data.reply, data.links);
        history.push({ role: 'user', content: trimmed });
        history.push({ role: 'assistant', content: data.reply });
        if (history.length > 8) history.splice(0, history.length - 8);
      } else {
        appendBubble(
          'bot',
          data.error ?? 'Réponse indisponible pour l’instant. Vous pouvez nous écrire via la page Contact.',
          [{ label: 'Page Contact', href: '/contact/' }],
        );
      }
    } catch {
      pending.remove();
      appendBubble('bot', 'Connexion interrompue. Utilisez la page Contact ou écrivez à Contact@Luxia-it.com.', [
        { label: 'Page Contact', href: '/contact/' },
      ]);
    } finally {
      input.disabled = false;
      if (sendBtn) sendBtn.disabled = false;
      input.focus();
    }
  };

  if (chipsWrap) {
    const chips = chipsWrap.querySelectorAll<HTMLButtonElement>('[data-chat-chip]');
    for (const chip of chips) {
      chip.addEventListener('click', () => {
        const q = chip.dataset.chatChip;
        chip.remove();
        if (q) void ask(q);
      });
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = input.value;
    input.value = '';
    void ask(val);
  });
}
