// Brands across the site. Since 2026-11-30 Living-room TV (?brand=tv) is the default for everyone (the user chose it when the TV page became the landing); "As it is"
// (violet, the violet gradient bar, Inter) is ?brand=current, and the others stay as records. (Before, "As it is" was the default: before-tvdefault-brand.js.)
//   ?brand=dusty    Dusty violet, from the palette explorer (2026-11-24): what it changes is all in brand-dusty.css
//   ?brand=seal     the seal on hanji (2026-11-24, declined, kept as a record): brand-seal.css
//   ?brand=tv       Living-room TV (2026-11-28, from the 90s Korean TV and Poolsuite references): brand-tv.css. Pictures are shown as on the television too;
//                   ?screen=0 shows the palette alone and ?screen=1 brings the pictures back (also remembered)
//   ?brand=current  "As it is", the look before the TV one
// The choice is remembered on this computer, so it stays on as you go between pages (only when the page is open on its own: the side-by-side
// in brand-compare.html sets each half in its address and remembers nothing). It runs in the head, before anything is drawn, so the page never shows the other colours first.
(() => {
  const KEY = 'cys-brand', BRANDS = ['seal', 'dusty', 'tv', 'current'], q = new URLSearchParams(location.search), asked = q.get('brand'), alone = window.top === window;
  let brand = BRANDS.includes(asked) ? asked : null, screen = ['0', '1'].includes(q.get('screen')) ? q.get('screen') : null;
  try { if (brand && alone) localStorage.setItem(KEY, brand); if (!brand) brand = localStorage.getItem(KEY);
        if (screen && alone) localStorage.setItem('cys-screen', screen); if (!screen) screen = localStorage.getItem('cys-screen'); } catch (e) {}
  if (!BRANDS.includes(brand)) brand = 'tv';      // nothing chosen (or nothing can be remembered here): the TV look
  window.brandReady = Promise.resolve();
  if (brand !== 'seal' && brand !== 'dusty' && brand !== 'tv') return;
  document.documentElement.dataset.brand = brand;
  const icon = document.querySelector('link[rel="icon"]');      // (the TV look, the default, leaves the tab icon alone since 2026-12-21: the pages' own is our two squares. Only the old records swap it.)
  if (brand === 'dusty') { if (icon) icon.href = 'assets/logo-dusty.svg'; return; }      // the same face as now: only the colours change
  if (brand === 'tv') { if (screen !== '0') document.documentElement.dataset.screen = 'on'; return; }      // the same face too
  // the seal: the seal is the tab icon, and Hahmlet, a Korean-designed serif, sets the sentence. Pages that measure their words wait for it.
  if (icon) icon.href = 'assets/seal.svg';
  const l = document.createElement('link'); l.rel = 'stylesheet';
  l.href = 'https://fonts.googleapis.com/css2?family=Hahmlet:wght@400..600&display=swap';
  window.brandReady = new Promise((ok) => { l.onload = l.onerror = ok; })
    .then(() => document.fonts ? document.fonts.load('500 18px "Hahmlet"').catch(() => {}) : null);
  document.head.append(l);
})();
