/** Client-side behaviour of the reading page. The page is fully usable without it. */

import { storageSet } from './client';

/** "Verse numbers" toggle button (aria-pressed). The choice is remembered. */
export function initVerseToggle(): void {
  const button = document.querySelector<HTMLButtonElement>('[data-verse-toggle]');
  if (!button) return;
  const root = document.documentElement;
  const sync = () => button.setAttribute('aria-pressed', String(root.dataset.verses !== 'off'));
  sync();
  button.hidden = false;
  button.addEventListener('click', () => {
    const off = root.dataset.verses !== 'off';
    if (off) root.dataset.verses = 'off';
    else delete root.dataset.verses;
    storageSet('verses', off ? 'off' : 'on');
    sync();
  });
}

export function initPrintButton(): void {
  const button = document.querySelector<HTMLButtonElement>('[data-print]');
  if (!button) return;
  button.hidden = false;
  button.addEventListener('click', () => window.print());
}

/**
 * ← / → go to the previous / next day. Ignored with modifier keys, while typing, and when
 * focus is on a control that uses arrow keys itself.
 */
export function initArrowKeys(): void {
  document.addEventListener('keydown', (event) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    const target = event.target as HTMLElement | null;
    if (target?.closest('input, textarea, select, [contenteditable], [role="slider"], [role="tablist"], audio, video')) {
      return;
    }
    const link = document.querySelector<HTMLAnchorElement>(event.key === 'ArrowLeft' ? 'a[rel="prev"]' : 'a[rel="next"]');
    if (link) {
      event.preventDefault();
      window.location.href = link.href;
    }
  });
}
