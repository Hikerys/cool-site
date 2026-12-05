(() => {
  const root = document.documentElement;
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const storageKey = 'dsk-color-theme';
  let preference = null;
  let toggle;
  let themeColor;

  function updateTheme() {
    const theme = preference || (systemTheme.matches ? 'dark' : 'light');
    root.dataset.theme = theme;
    if (toggle) toggle.setAttribute('aria-pressed', String(theme === 'dark'));
    if (themeColor) themeColor.content = getComputedStyle(root).getPropertyValue('--paper').trim();
  }

  try {
    const savedTheme = localStorage.getItem(storageKey);
    if (savedTheme === 'light' || savedTheme === 'dark') preference = savedTheme;
  } catch {
    // Тема доступна и при отключённом хранилище браузера.
  }
  updateTheme();

  window.addEventListener('storage', (event) => {
    if (event.key !== storageKey && event.key !== null) return;
    preference = event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : null;
    updateTheme();
  });
  systemTheme.addEventListener('change', updateTheme);
  document.addEventListener('DOMContentLoaded', () => {
    toggle = document.querySelector('[data-theme-toggle]');
    themeColor = document.querySelector('meta[name="theme-color"]');
    updateTheme();
    new MutationObserver(updateTheme).observe(root, { attributes: true, attributeFilter: ['data-season'] });

    if (!toggle) return;
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(storageKey, preference);
      } catch {
        // Выбранный вариант применяется к текущей вкладке.
      }
      updateTheme();
    });
  });
})();
