// Day/Night switch for the Signal theme.
// With no saved choice the page follows the visitor's system setting (see tokens.css).
// Clicking the switch saves an explicit choice in localStorage; the inline script in
// <head> applies it before first paint so there is no flash.
(() => {
  const root = document.documentElement;
  const button = document.querySelector('.theme-toggle');
  if (!button) return;
  const label = button.querySelector('.theme-toggle-label');
  const light = window.matchMedia('(prefers-color-scheme: light)');
  const meta = document.querySelector('meta[name="theme-color"]');

  const current = () => root.dataset.theme || (light.matches ? 'day' : 'night');

  function sync() {
    const mode = current();
    const next = mode === 'night' ? 'day' : 'night';
    button.dataset.mode = mode;
    button.setAttribute('aria-label', `Switch to ${next} theme`);
    label.textContent = next === 'day' ? 'Day' : 'Night';
    if (meta) meta.content = mode === 'night' ? '#0a0910' : '#f5f2ea';
  }

  button.addEventListener('click', () => {
    const next = current() === 'night' ? 'day' : 'night';
    root.dataset.theme = next;
    try { localStorage.setItem('signal-theme', next); } catch (e) { /* storage blocked: choice lasts for this visit */ }
    sync();
  });
  light.addEventListener('change', () => { if (!root.dataset.theme) sync(); });

  button.hidden = false;
  sync();
})();
