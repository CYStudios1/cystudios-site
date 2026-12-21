// Our pointer (see cursor.css). Only with a mouse and a screen wider than a phone.
(() => {
  const fine = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 769px)');
  if (!fine.matches) return;
  const CLICK = 'a[href], button, [role="button"], summary, label[for], select, input[type="submit"], input[type="button"], input[type="checkbox"], input[type="radio"], [onclick], .name:not(.us), .slice, .label, .sv-col:not(.open), .sv-open, .dot.out, .see, .bk';
  const TYPE = 'textarea, [contenteditable="true"], input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]):not([type="file"])';
  const WORDS = 'p, h1, h2, h3, h4, li, small, blockquote, figcaption, dt, dd, td, th, .cap';
  const root = document.documentElement;
  const at = document.createElement('div'); at.className = 'cy-cur-at'; at.setAttribute('aria-hidden', 'true');
  const sq = document.createElement('span'); sq.className = 'cy-cur-sq'; at.appendChild(sq);
  const mount = () => { document.body.appendChild(at); root.classList.add('cy-cur'); };
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);

  let x = -100, y = -100, ev = null, queued = false, over = null;

  // is the point over a run of words? (as hers is: the words under the pointer, with a few pixels of give)
  const onWords = (e, t) => {
    if (t.closest(TYPE)) return true;
    // every layer under the point, not only the top one: on home a fade lies over the words
    const r = document.createRange();
    for (const el of document.elementsFromPoint(e.clientX, e.clientY).slice(0, 8)) {
      if (el === document.body || el === root || el.closest('.cy-cur-at')) break;
      const cs = getComputedStyle(el);
      if (cs.userSelect === 'none' || cs.visibility !== 'visible' || +cs.opacity < 0.05) continue;
      for (const n of el.childNodes) {
        if (n.nodeType !== 3 || !n.textContent.trim()) continue;
        r.selectNodeContents(n);
        if ([...r.getClientRects()].some((b) => b.width > 0 && e.clientX >= b.left - 6 && e.clientX <= b.right + 6 && e.clientY >= b.top - 6 && e.clientY <= b.bottom + 6)) return true;
      }
    }
    // words the mouse passes through (home's caption lets the pointer by): found by where they lie
    for (const el of document.querySelectorAll(WORDS)) {
      const b = el.getBoundingClientRect();
      if (e.clientX < b.left - 6 || e.clientX > b.right + 6 || e.clientY < b.top - 6 || e.clientY > b.bottom + 6) continue;
      const cs = getComputedStyle(el); if (cs.visibility !== 'visible' || cs.userSelect === 'none') continue;
      const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      for (let n; (n = w.nextNode());) {
        if (!n.textContent.trim() || n.parentElement.closest('.sr-only')) continue;
        r.selectNodeContents(n);
        if ([...r.getClientRects()].some((q) => q.width > 0 && e.clientX >= q.left - 6 && e.clientX <= q.right + 6 && e.clientY >= q.top - 6 && e.clientY <= q.bottom + 6)) return true;
      }
    }
    return false;
  };
  // over something filled with the indigo, the square turns paper coloured
  const accent = (el) => {
    for (let e = el; e && e !== document.body; e = e.parentElement) {
      const bg = getComputedStyle(e).backgroundColor;
      if (bg && bg !== 'transparent' && !/,\s*0\)$/.test(bg)) return bg.replace(/\s/g, '') === 'rgb(95,72,218)';
    }
    return false;
  };

  const frame = () => {
    queued = false;
    at.style.transform = `translate(${x}px, ${y}px)`;
    if (!ev) return;
    const t = ev.target instanceof Element ? ev.target : null;
    if (!t) return;
    let link = t.closest(CLICK); if (link && link.matches('.name.us')) link = null;      // the headline is ours, not a link
    if (link !== over) {
      over = link;
      at.classList.toggle('on-accent', !!link && accent(t));
    }
    at.classList.toggle('link', !!link);
    at.classList.toggle('text', !link && onWords(ev, t));
  };
  document.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    x = e.clientX; y = e.clientY; ev = e;
    root.classList.add('cy-cur-in');
    if (!queued) { queued = true; requestAnimationFrame(frame); }
  }, { passive: true });
  document.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'touch') at.classList.add('down'); });
  addEventListener('pointerup', () => at.classList.remove('down'));
  addEventListener('blur', () => at.classList.remove('down'));
  document.documentElement.addEventListener('mouseleave', () => root.classList.remove('cy-cur-in'));
  document.addEventListener('mouseenter', () => root.classList.add('cy-cur-in'));
})();
