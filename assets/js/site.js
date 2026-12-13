// Three small features. The site is fully usable with this file switched off.
(() => {
  const root = document.documentElement;
  const dark = matchMedia('(prefers-color-scheme: dark)');
  const current = () => root.dataset.theme || (dark.matches ? 'night' : 'day');

  const toggle = document.querySelector('[data-theme-toggle]');
  if (toggle) {
    const label = () => { toggle.textContent = current() === 'night' ? 'Day mode' : 'Night mode'; };
    toggle.hidden = false;
    label();
    toggle.addEventListener('click', () => {
      const next = current() === 'night' ? 'day' : 'night';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) { /* storage blocked: the choice lasts for this page only */ }
      label();
    });
    dark.addEventListener('change', label);
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    if (!navigator.clipboard) return;
    btn.hidden = false;
    btn.addEventListener('click', () => {
      navigator.clipboard.writeText(btn.dataset.copy).then(() => {
        const was = btn.textContent;
        btn.textContent = 'Copied';
        setTimeout(() => { btn.textContent = was; }, 2000);
      });
    });
  });

  const filters = document.querySelector('[data-filters]');
  if (filters) {
    filters.hidden = false;
    filters.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-kind]');
      if (!b) return;
      filters.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      document.querySelectorAll('[data-row-kind]').forEach((r) => { r.hidden = b.dataset.kind !== 'all' && r.dataset.rowKind !== b.dataset.kind; });
    });
  }
})();
