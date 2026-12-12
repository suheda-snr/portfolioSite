// The only JavaScript shipped to visitors. The pages are static HTML, so this just
// adds the interactive bits (theme, copy email, small-screen menu). Everything works (minus these) without JS.

const root = document.documentElement;
const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

function isDark(): boolean {
  const set = root.dataset.theme;
  return set ? set === 'dark' : darkQuery.matches;
}

function syncThemeButtons(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((btn) => {
    const label = isDark() ? btn.dataset.labelLight : btn.dataset.labelDark;
    if (label) btn.setAttribute('aria-label', label);
  });
}

// ---------- Small-screen menu ----------
// Looked up on use, not at load, so this also works when the page is rendered later (dev).
const getHeader = () => document.querySelector<HTMLElement>('.site-header');
const getMenuButton = () => document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const desktopQuery = window.matchMedia('(min-width: 900px)');

function setMenu(open: boolean): void {
  const header = getHeader();
  const menuButton = getMenuButton();
  if (!header || !menuButton) return;
  header.classList.toggle('is-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
}

function menuOpen(): boolean {
  return getMenuButton()?.getAttribute('aria-expanded') === 'true';
}

function onKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape' && menuOpen()) {
    setMenu(false);
    getMenuButton()?.focus();
  }
}

function onClick(event: MouseEvent): void {
  const target = event.target as Element | null;

  if (target?.closest('[data-menu-toggle]')) {
    setMenu(!menuOpen());
    return;
  }
  // Close the menu after choosing a link, or when clicking anywhere outside it.
  if (menuOpen() && (target?.closest('.site-nav a') || !target?.closest('.site-nav'))) setMenu(false);

  const toggle = target?.closest<HTMLButtonElement>('[data-theme-toggle]');
  if (toggle) {
    const next = isDark() ? 'light' : 'dark';
    root.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* private mode: the choice just isn't remembered */
    }
    syncThemeButtons();
    return;
  }

  const copy = target?.closest<HTMLButtonElement>('[data-copy]');
  if (copy) {
    const text = copy.dataset.copy ?? '';
    const label = copy.querySelector('[data-copy-text]');
    const status = document.querySelector('[data-copy-status]');
    const original = label?.textContent ?? '';
    const done = () => {
      const copied = copy.dataset.copiedLabel ?? 'Copied';
      if (label) label.textContent = copied;
      if (status) status.textContent = `${copied}: ${text}`;
      window.setTimeout(() => {
        if (label) label.textContent = original;
        if (status) status.textContent = '';
      }, 2000);
    };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, () => selectEmail(copy));
    else selectEmail(copy);
  }
}

/** Fallback when the clipboard API is unavailable: select the address so it can be copied by hand. */
function selectEmail(button: Element): void {
  const email = button.parentElement?.querySelector('.email');
  if (!email) return;
  const range = document.createRange();
  range.selectNodeContents(email);
  const sel = window.getSelection();
  sel?.removeAllRanges();
  sel?.addRange(range);
}

export function enhance(): void {
  document.addEventListener('click', onClick);
  document.addEventListener('keydown', onKeydown);
  desktopQuery.addEventListener('change', () => setMenu(false));
  darkQuery.addEventListener('change', syncThemeButtons);
  syncThemeButtons();
}
