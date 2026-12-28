const THEME_KEY = 'arya-store-theme';
const DARK_CLASS = 'theme-dark';

const root = document.documentElement;
const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

const isDark = () => root.classList.contains(DARK_CLASS);

function savedMode() {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch (e) {
    return null; // storage blocked (private mode etc.)
  }
}

function setDark(dark, persist = false) {
  root.classList.toggle(DARK_CLASS, dark);
  const sw = document.querySelector('.theme-switch');
  if (sw) {
    sw.setAttribute('aria-checked', String(dark));
    sw.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
  }
  if (persist) {
    try {
      localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light');
    } catch (e) {
      // ignore: the theme still applies for this visit
    }
  }
}

/** Run early so the page never flashes the wrong colors. */
export function initTheme() {
  const saved = savedMode();
  setDark(saved ? saved === 'dark' : darkQuery.matches);

  // Follow the OS setting until the visitor makes their own choice.
  darkQuery.addEventListener('change', (e) => {
    if (!savedMode()) setDark(e.matches);
  });
}

/** Adds a sliding light/dark switch at the bottom-left of the page. */
export function addThemeToggle() {
  if (document.querySelector('.theme-switch')) return;

  const sw = document.createElement('button');
  sw.type = 'button';
  sw.className = 'theme-switch';
  sw.setAttribute('role', 'switch');
  sw.setAttribute('aria-label', 'Dark mode');
  sw.innerHTML = `
    <svg class="theme-switch__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="4"></circle>
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"></path>
    </svg>
    <svg class="theme-switch__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
    </svg>
    <span class="theme-switch__thumb" aria-hidden="true"></span>`;
  sw.addEventListener('click', () => setDark(!isDark(), true));

  document.body.append(sw);
  setDark(isDark());
}
