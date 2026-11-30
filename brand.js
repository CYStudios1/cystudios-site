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
  const icon = document.querySelector('link[rel="icon"]');
  if (brand === 'dusty') { if (icon) icon.href = 'assets/logo-dusty.svg'; return; }      // the same face as now: only the colours change
  if (brand === 'tv') { if (icon) icon.href = 'assets/logo.svg'; if (screen !== '0') document.documentElement.dataset.screen = 'on'; return; }      // the same face too
  // the seal: the seal is the tab icon, and Hahmlet, a Korean-designed serif, sets the sentence. Pages that measure their words wait for it.
  if (icon) icon.href = 'assets/seal.svg';
  const l = document.createElement('link'); l.rel = 'stylesheet';
  l.href = 'https://fonts.googleapis.com/css2?family=Hahmlet:wght@400..600&display=swap';
  window.brandReady = new Promise((ok) => { l.onload = l.onerror = ok; })
    .then(() => document.fonts ? document.fonts.load('500 18px "Hahmlet"').catch(() => {}) : null);
  document.head.append(l);
})();

// The wall (2026-11-30). In place of the hanji's white fibres, the wallpaper: small five-petal flowers made of one petal of our logo, pressed into the paper (wall A).
// Of three walls tried the user chose it: "can we go with A. I really like this concept". The looks are at the end of brand-tv.css. The others stay to compare:
//   ?wall=b the light of the screen, ?wall=c the window's sun, ?wall=now the hanji as it was (remembered like the brand). (While the three were tried, a switch at the
//   top right turned between them: before-finish-brand.js.)
// The TV's finish (2026-11-30): three darker ones were tried beside the walnut (the user: "can we explore 3 other colour options that are maybe darker varieties"),
//   and the user kept the walnut ("actually i like what we have"). The others stay to compare: ?finish=dark, ?finish=smoked, ?finish=ink (tv-set.js, FINISHES); ?finish=walnut
//   goes back. (While they were tried, a switch at the top right of home turned between them: before-prints-brand.js.)
(() => {
  const q = new URLSearchParams(location.search), alone = window.top === window, root = document.documentElement;
  const pick = (key, values, fallback) => {
    let v = values.includes(q.get(key)) ? q.get(key) : null;
    try { if (v && alone) localStorage.setItem(`cys-${key}`, v); if (!v) v = localStorage.getItem(`cys-${key}`); } catch (e) {}
    return values.includes(v) ? v : fallback;
  };
  root.dataset.wall = pick('wall', ['now', 'a', 'b', 'c'], 'a');
  const FINISHES = ['walnut', 'dark', 'smoked', 'ink'];
  root.dataset.finish = pick('finish', FINISHES, 'walnut');
})();
