/** Small client-side helpers shared by every page. Everything degrades gracefully without JS. */

function storageGet(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function storageSet(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* private mode or blocked storage: the choice just isn't remembered */
  }
}

function isDark(): boolean {
  const explicit = document.documentElement.dataset.theme;
  if (explicit === 'dark') return true;
  if (explicit === 'light') return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

/** The dark-mode button: a toggle button (aria-pressed) that remembers the choice. */
export function initThemeToggle(): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]');
  const sync = () => buttons.forEach((b) => b.setAttribute('aria-pressed', String(isDark())));
  sync();
  buttons.forEach((button) =>
    button.addEventListener('click', () => {
      const next = isDark() ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      storageSet('theme', next);
      sync();
    }),
  );
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', sync);
}

/** Remember a manual language choice so the root page sends the visitor there next time. */
export function initLanguageMemory(): void {
  document.querySelectorAll<HTMLAnchorElement>('[data-set-lang]').forEach((link) =>
    link.addEventListener('click', () => storageSet('lang', link.dataset.setLang ?? '')),
  );
  const current = document.documentElement.lang;
  if (current === 'en' || current === 'fi') storageSet('lang', current);
}

export { storageGet, storageSet };
