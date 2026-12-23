// Mirror the blog's theme into the embedded simulation.
// The iframe is same-origin, so it can read the parent's CSS variables and follow
// the light/dark and palette toggles. Standalone, theme.css defaults apply.
(() => {
  const VARS = ['--bg', '--surface', '--fg', '--accent', '--secondary', '--muted', '--line'];
  const root = document.documentElement;
  let parentRoot = null;
  try {
    if (window.parent !== window) parentRoot = window.parent.document.documentElement;
  } catch {
    return;
  }
  if (!parentRoot) return;

  function sync() {
    const cs = window.parent.getComputedStyle(parentRoot);
    for (const name of VARS) {
      const value = cs.getPropertyValue(name).trim();
      if (value) root.style.setProperty(name, value);
    }
    root.dataset.mode = parentRoot.dataset.mode === 'light' ? 'light' : 'dark';
  }

  sync();
  new MutationObserver(sync).observe(parentRoot, {
    attributes: true,
    attributeFilter: ['data-mode', 'data-palette'],
  });
})();
