// Our photographs on our own line, stuck to the page like a scrapbook (2026-12-03; the look: pics/scrapbook.css). It is the home page's own now: ?pics=none is the page without it.
// Every photograph is whole, in its own shape, and never much larger than its file can show sharply on a retina screen (0.575 of its pixels on its longer side: 460px
// for our parents' four, which are 800 pixels; they are soft old prints, and a seventh larger than half does not show).
// One composition, not a mirror (the same day, after a design review of the first build, which had two equal piles either side and three empty mounts over the sentence):
//   a wide window     right of the sentence the LEAD print, the largest, with a small one over its lower corner; left of it one of middle size, lower down
//   less room         one print right of the sentence, and a smaller one left of it if there is room
//   an upright window two prints above the wheel, a wide one and an upright one
// A place is a middle point, a size (its print's longer side) and an angle, so a photograph of either shape can lie in any place. There are fewer places than
// photographs, so every so often the one that has waited longest is laid in a place and the one it covers waits its turn (the user: "can we add animations of replacing
// the photos every so often"): every change shows a photograph that was not on the page. Photographs added to pics/photos.js (of the three of us, of us at work) join the
// same round as soon as they have a file: nothing here needs changing.
(() => {
  const H = window.CYHome, P = window.CY_PHOTOS, L = H.layer;
  const ALL = [...P.family, ...P.team, ...P.work].filter((it) => it.src), by = Object.fromEntries(ALL.map((f) => [f.key, f]));      // only photographs we have: no stand-ins, no empty mounts
  // The writing on a print's strip is in the page's own face, as the sentence is (the user, of two marker hands, Marker Felt and Covered By Your Grace: "I dont like the
  // font", twice; then "Can you mock one w the same text as the CY Studios"). ?hand=marker shows the marker hand again (it comes from Google Fonts); &ink=dark our ink.
  const ASK = new URLSearchParams(location.search), MARKER = ASK.get('hand') === 'marker';
  if (MARKER) L.classList.add('hand-marker'); if (ASK.get('ink') === 'dark') L.classList.add('hand-dark');
  const HAND = 'Covered By Your Grace';
  if (MARKER) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Covered+By+Your+Grace&display=swap'; document.head.append(l);
    l.onload = () => { if (document.fonts) document.fonts.load(`18px "${HAND}"`).catch(() => {}); }; }
  const words = (it) => it.note || it.date || it.who || '';      // what is written on its strip (pics/photos.js); where it was taken is written after it (build)
  const EVERY = Math.max(4000, +ASK.get('every') || 10000);      // one change every ten seconds: a change takes about three, and each photograph should be looked at (?every=4000: sooner, to look at the change itself)
  // A print: the white edge round the photograph, and along its foot, the whole width of the photograph, the strip the date is written on (2026-12-03, the user:
  // "The tab should span like the whole pic"; a small slip tucked under one end of the foot before). pen: how large the marker writes on a print w wide.
  const edge = (w) => Math.max(3, Math.round(w * 0.022)), pen = (w) => (MARKER ? Math.max(14, Math.min(22, w * 0.08)) : w >= 230 ? 14 : 12), strip = (w) => Math.round(MARKER ? pen(w) * 1.5 + 2 : pen(w) * 2.15);      // (the page's own sizes: 14px, and 12px on a small print)
  const high = (key, w) => Math.round((w - 2 * edge(w)) / P.shape(by[key]) + edge(w) + strip(w));      // its height: the edge, the photograph, the strip
  // how wide the print of a photograph is when its longer side is `long` (an upright one's longer side is its height, strip and all)
  const wide = (key, long) => { const it = by[key], s = P.shape(it), l = Math.min(long, Math.max(it.w, it.h) * 0.575); if (s >= 1) return Math.round(l); const w0 = l * s; return Math.round((l - edge(w0) - strip(w0)) * s + 2 * edge(w0)); };
  let n = 0, places = [], waiting = [], turn = 0, timer = 0;      // waiting: the photographs not on the page, in the order they will come back
  // The print of one photograph for a place. A place has its angle rot, its tape, which end of the strip is written on (tabAt), and EITHER
  //   cx, cy, long   its middle and its print's longer side: a photograph of either shape lies there, centred
  //   x, w and one of top, bottom, mid   its left edge, its width and the edge (or middle) it keeps to: for a row where the prints must line up (an upright window)
  // tape: an angle (a strip across the top edge), { corner: 'l' | 'r' } (a strip across that top corner), or null (none). Every place has tape now: a change is the
  // tape giving way (below). The piece of tape belongs to the place, not the photograph, so it is the same size whichever photograph it holds.
  const tapeOf = (pl) => { const t = pl.long ? pl.long * 0.85 : pl.w; return [Math.round(Math.max(18, t * 0.11)), Math.round(Math.max(11, t * 0.062))]; };      // half its length, and its width
  function build(pl, key) {
    const it = by[key], w = pl.long ? wide(key, pl.long) : Math.round(pl.w), b = edge(w), h = high(key, w);
    const x = pl.long ? pl.cx - w / 2 : pl.x, y = pl.long ? pl.cy - h / 2 : pl.top != null ? pl.top : pl.bottom != null ? pl.bottom - h : pl.mid - h / 2;
    const el = document.createElement('div'), paper = document.createElement('div'), f = P.make(it), cap = document.createElement('span'), ink = document.createElement('b');
    el.className = 'sb-item sb-print'; paper.className = 'sb-paper'; el.style.width = `${w}px`; el.style.height = `${h}px`;
    el.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px) rotate(${(pl.rot + (pl.lean || 0)).toFixed(2)}deg)`; if (pl.z) el.style.zIndex = pl.z;
    f.style.left = f.style.top = `${b}px`; f.style.width = `${w - 2 * b}px`; f.style.height = `${h - b - strip(w)}px`;
    const far = pl.tabAt !== 'mid' && pl.tabAt > 0.5;
    cap.className = 'sb-cap'; cap.style.height = `${strip(w)}px`; cap.style.setProperty('--strip', `${strip(w)}px`); cap.style.padding = `0 ${b + Math.round(pen(w) * (w < 90 ? 0.2 : 0.5))}px`; cap.style.justifyContent = pl.tabAt === 'mid' ? 'center' : far ? 'flex-end' : 'flex-start';
    cap.style.fontSize = `${pen(w).toFixed(1)}px`; ink.textContent = words(it); ink.style.rotate = MARKER ? `${((pl.tabRot || 0) * 0.45).toFixed(2)}deg` : '0deg'; cap.append(ink);
    // Where it was taken, after the date (2026-12-04, the user: "also include the location maybe?"): "Jul ’09 · Columbus, OH", at whichever end the date is. (At the
    // strip's other end at first: but that end of the lead print lies under the small one.) On a print too narrow for both, only the date is shown: the place goes
    // to a second line, which the strip does not show (pics/scrapbook.css: .two). Not with the marker hand, which is larger.
    if (it.place && !MARKER) { const at = document.createElement('b'); at.textContent = it.place; cap.append(at); cap.classList.add('two'); }
    paper.append(f, cap); el.append(paper);
    if (pl.pin) { const pw = Math.round(Math.max(26, Math.min(44, w * 0.13))), k = pw / 40, pinEl = new Image(); pinEl.src = `assets/pin-${pl.pin}.svg`; pinEl.alt = ''; pinEl.className = 'sb-pin'; pinEl.decoding = 'async';      // PINNED (2026-12-07, feedback the user passed on: "Add the pins to the pictures and have them positioned a little angled more"): the persimmon pin About had, through the middle of the top edge, its needle's point (14, 40 of its 44 by 48) a little into the paper
      Object.assign(pinEl.style, { width: `${pw}px`, height: `${pw}px`, left: `${Math.round(w / 2 - 18 * k + (pl.pinAt || 0) * w)}px`, top: `${Math.round(Math.max(7, b * 1.2) - 18 * k)}px` }); el.append(pinEl); }      // OUR DOTS (2026-12-09, the user: "make the pins match our branding a little more it looks so basic"): each pin is one of the dots of our logo, in our violet, seen from above (assets/pin-1.svg to pin-4.svg: top left, the middle one, bottom left, bottom right), its middle (18, 18 of its 40 by 40) in the print's top edge. The persimmon pushpin before it: assets/pin.svg
    el.pivot = '50% 0'; el.sag = pl.rot > 0 ? -1 : 1; el.swing = 0.45;      // how it hangs when its tape gives: from the middle of its top edge, turning a little (a strip across the top) ...
    if (pl.tape != null) {
      const t = document.createElement('i'), [tw, th] = tapeOf(pl); let a = pl.tape; t.className = 'sb-tape'; t.style.setProperty('--tw', `${tw}px`); t.style.setProperty('--th', `${th}px`);
      if (typeof pl.tape === 'object') { const left = pl.tape.corner === 'l', c = Math.round(w * 0.045); a = left ? -42 : 42; t.style.left = `${(left ? c : w - c) - tw}px`; t.style.top = `${c - th / 2}px`;      // across a top corner
        el.pivot = `${left ? c : w - c}px ${c}px`; el.sag = left ? 1 : -1; el.swing = 1; }      // ... or from that corner, swinging down under it
      t.style.rotate = `${a}deg`; el.tape = t; el.tapeTurn = pl.rot + (pl.lean || 0) + a;      // tapeTurn: the angle the tape lies at on the page
      el.append(t);
    }
    const im = f.querySelector('img'); el.ready = im && im.decode ? im.decode().catch(() => {}) : Promise.resolve();      // decoded ahead of time: a photograph decoded at the moment it is first shown held the page for a sixth of a second (measured)
    return el;
  }
  function place(pl, key) { if (!by[key]) return; pl.key = key; pl.lean = pl.lean || 0; pl.el = build(pl, key); pl.el.style.setProperty('--i', n++); L.append(pl.el); places.push(pl); }
  H.onLayout((z) => {
    L.textContent = ''; n = 0; places = []; waiting = []; turn = 0;
    const keys = ALL.map((it) => it.key), pick = (want) => (by[want] && !places.some((p) => p.key === want) ? want : keys.find((k) => !places.some((p) => p.key === k)));      // the photograph asked for, or the next one not yet placed
    const line = z.H / 2, gap = z.W >= 1200 ? 40 : 24;
    const lw = z.core.x - gap - z.safe.x, rw = z.safe.x + z.safe.w - (z.core.x + z.core.w) - gap;      // the room left and right of the sentence (it is not in the middle: "We are" runs to the left)
    const room = Math.min(line - z.safe.y, z.safe.y + z.safe.h - line);      // the room above the line, or below it, whichever is less
    const lc = z.safe.x + lw / 2, rc = z.core.x + z.core.w + gap + rw / 2;
    const f = Math.min(1, (rw - 30) / 598, room / 316);      // (598 by 2 x 316: the room the three need at their full size, whatever their shapes)
    // PROTOTYPE (?focus, 2026-12-05; index.html: FOCUS): the photographs step back behind the sentence. Two prints, not three: the lead right of the sentence, a little
    // above the line, and one of middle size left of it, a little below, so the three of them (print, sentence, print) lie along one slope, up to the right. The small
    // print over the lead's corner is left out: it was a third thing to look at, and it covered the end of the lead's strip. Every photograph still has its turn.
    const FOCUS = document.documentElement.classList.contains('focus'), g = Math.min(1, (rw - 30) / 470, room / 316);
    // (the page's own layout, FRAMED, below: the two prints' longer side as a pair of upright ones and as a pair of wide ones, and how far they stand from the
    // words. A leaning print is 0.73 times its longer side across and 1.03 times tall, if it is upright; 1.05 across and 0.8 tall, if it is a wide one: leaning as far as it does after a change, four degrees.)
    const hd = z.head, edgeL = z.safe.x + 8, edgeR = z.safe.x + z.safe.w - 8, inner = hd ? Math.max(44, Math.min(110, hd.size)) : 0;
    const sharp = Math.max(...ALL.map((it) => Math.max(it.w, it.h))) * 0.575;      // (no print is shown larger than its file is sharp at: wide, above. 460px, of our parents' four)
    const wordsL = hd ? Math.min(hd.left, z.core.x + 24) : 0, wordsR = hd ? Math.max(hd.right, z.core.x + z.core.w - 24) : 0;
    const beside = hd ? Math.min(wordsL - inner - edgeL, edgeR - wordsR - inner) : 0, updown = Math.min(line - z.safe.y - 8, z.safe.y + z.safe.h - 8 - line);      // the room each side of the words (the lesser: the menu is on the left), and above and below the line
    const up = hd ? Math.min(sharp, beside / 0.73, updown / 0.515, hd.size * 7) : 0, wd = hd ? Math.min(sharp, beside / 1.05, hd.size * 7) : 0;
    L.still = false;
    if (FOCUS && z.poster && z.head) {
      // POSTER (2026-12-05; index.html: POSTER, where the user's words are). The sentence is as wide as the page, so the photographs are set by it, square, as
      // prints are mounted in an album, not strewn: all four, in a block whose right edge is the sentence's right edge. Two stand on a line just over its last
      // letters and two hang from a line just under them, so the sentence runs between the pairs. Each pair is a wide print and an upright one of the same
      // height, and both pairs are the same width, so the block's four edges are straight; the upright is at the right above and at the left below. As large as
      // the room over and under the letters allows, and as each file is sharp at; clear of what we do (under the sentence) and of the clients' names (over it).
      // Nothing leans, nothing is taped, and nothing changes places: every photograph is already here (change: L.still).
      const g = Math.max(18, Math.round(hd.size * 0.09)), v = Math.max(20, Math.round(hd.size * 0.2)), xr = Math.round(hd.right - hd.size * 0.066);      // (xr: where the full stop itself ends, not the room it is given)      // g: between the two of a pair. v: between a pair and the letters
      const over = hd.top - v - (z.safe.y + 44), under = z.safe.y + z.safe.h - 4 - (hd.base + v);      // the room for a pair over the letters (under the bar at the top), and under them
      const widest = Math.min((hd.right - hd.left) * 0.34, xr - (z.sub ? z.sub.x + z.sub.w : hd.left) - 56, xr - z.names.right - 40), most = (k) => wide(k, 1e9);
      const pair = (a, b, across) => { let lo = 20, hi = across - g - 20; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (high(a, m) > high(b, across - g - m)) hi = m; else lo = m; }      // two prints of one height, `across` between them
        const wa = Math.round((lo + hi) / 2); return [wa, across - g - wa, Math.max(high(a, wa), high(b, across - g - wa))]; };
      const ups = ALL.filter((it) => P.shape(it) < 1).map((it) => it.key), wds = ALL.filter((it) => P.shape(it) >= 1).map((it) => it.key);
      if (z.tall && ups.length >= 2 && wds.length >= 2) {
        // UPRIGHT (a phone, a tablet; 2026-12-06, index.html: ON A PHONE OR A TABLET). The same prints set the same way, in the room an upright window has: a
        // pair as wide as the sentence over the clients' names, from the sentence's left edge; and, where there is room under the button (a tablet), the
        // other pair there. Square, untaped, still. (A phone has room for the one pair: the other two photographs are on About.)
        const T = [by.family ? 'family' : wds[1], by.shoulders ? 'shoulders' : ups[0]], B = [ups.find((k) => k !== T[1]), wds.find((k) => k !== T[0])], x = hd.left, full = xr - x, g2 = Math.max(8, Math.round(hd.size * 0.16));
        const fit = (a, b, room) => { let across = Math.floor(full); for (let i = 0; i < 3; i++) { const [wa, wb, h] = pair(a, b, across); across = Math.floor(across * Math.min(1, room / h, most(a) / wa, most(b) / wb)); } return across; };
        const footA = z.names.top - Math.max(14, Math.round(hd.size * 0.3)), roomA = footA - (z.safe.y + 44), acrossA = roomA >= 90 ? fit(T[0], T[1], roomA) : 0;
        if (acrossA >= 180) { const [a1, b1] = pair(T[0], T[1], acrossA); place({ x, w: a1, bottom: footA, rot: -2, tape: null, pin: 1, tabAt: 0.08 }, T[0]); place({ x: x + a1 + g, w: b1, bottom: footA, rot: 3, tape: null, pin: 2, tabAt: 0.08 }, T[1]); }
        const headB = z.book ? z.book.y + z.book.h + Math.max(24, Math.round(hd.size * 0.4)) : 1e9, roomB = z.footTop - 20 - headB, acrossB = roomB >= 150 ? fit(B[0], B[1], roomB) : 0;
        if (acrossB >= 180) { const [a2, b2] = pair(B[0], B[1], acrossB); place({ x, w: a2, top: headB, rot: -3, tape: null, pin: 3, tabAt: 0.08 }, B[0]); place({ x: x + a2 + g, w: b2, top: headB, rot: 2, tape: null, pin: 4, tabAt: 0.08 }, B[1]); }
        L.still = true;
      } else
      if (ups.length >= 2 && wds.length >= 2 && widest >= 220) {
        const T = [by.family ? 'family' : wds[1], by.shoulders ? 'shoulders' : ups[0]], B = [ups.find((k) => k !== T[1]), wds.find((k) => k !== T[0])]; let across = Math.floor(widest);
        for (let i = 0; i < 3; i++) { const [a1, b1, h1] = pair(T[0], T[1], across), [a2, b2, h2] = pair(B[0], B[1], across);
          across = Math.floor(across * Math.min(1, over / h1, under / h2, most(T[0]) / a1, most(T[1]) / b1, most(B[0]) / a2, most(B[1]) / b2)); }
        if (across >= 220) {
          const [a1, b1] = pair(T[0], T[1], across), [a2, b2] = pair(B[0], B[1], across), x = Math.round(xr - across);
          place({ x, w: a1, bottom: hd.top - v, rot: -2, tape: null, pin: 1, tabAt: 0.08 }, T[0]); place({ x: x + a1 + g, w: b1, bottom: hd.top - v, rot: 3, tape: null, pin: 2, tabAt: 0.08 }, T[1]);
          place({ x, w: a2, top: hd.base + v, rot: -3, tape: null, pin: 3, tabAt: 0.08 }, B[0]); place({ x: x + a2 + g, w: b2, top: hd.base + v, rot: 2, tape: null, pin: 4, tabAt: 0.08 }, B[1]);
          L.still = true;
        }
      }
    } else if (FOCUS && z.axis != null && z.head) {
      // The second pass (2026-12-05, the user: "make it world class design", "Focus on the feedback i got"). The sentence is a headline now and everything to read
      // stands on one left edge (index.html: ONE LINE DOWN THE PAGE), so the prints are placed by the headline, not by the room left over. The lead stands right of
      // the full stop, in the middle of the room there, its middle a little above the headline's. The second is under "We are", in the column those two words make,
      // its top level with what we do: it is the smaller by about half, and it leans the other way. So the page is three columns: "We are" over a small print, our
      // name over what we do and the button, and the lead; and the two prints lie on one slope through the headline, up to the right.
      const hd = z.head, x1 = z.safe.x + z.safe.w, top = z.safe.y + 8, bot = z.footTop - 20, gut = Math.max(28, Math.min(64, z.W * 0.036)), x0 = hd.right + gut, rw = x1 - x0;
      const long = Math.min(460, hd.size * 4.5, rw - 8, bot - top - 16);      // (never more than four and a half times the headline's size: it is the second thing on the page, not the first)
      if (long >= 170) place({ cx: x0 + rw / 2, cy: Math.max(top + long * 0.4, line - long * 0.08), long, rot: 2, tape: -3, tabAt: 0.08, tabRot: -3 }, pick('family'));
      const ux = hd.left, uw = z.axis - 36 - ux, uy = (z.sub ? z.sub.y : hd.base + hd.size * 0.4) + 4, l2 = Math.min(hd.size * 2.6, uw, bot - uy, long * 0.6);
      if (long >= 170 && l2 >= 150) place({ cx: ux + uw / 2, cy: uy + l2 / 2, long: l2, rot: -4, tape: { corner: 'l' }, tabAt: 0.1, tabRot: 3 }, pick('shoulders'));
    } else if (FOCUS && !z.tall && hd && up >= 200) {
      // FRAMED (2026-12-05). The user, of the page with the sentence in its middle and two prints of different shapes and sizes, one high on the right and one low
      // on the left: "I feel like the spacing is off idk", "I still feel like theres a lot of blank space", and then "It has to look intentional and be
      // world-class tho". Nothing about where those two lay could be read as a rule: different sizes, different distances from the window's edges, one up and one
      // down, two corners of the window empty. So now the two are a pair, and everything about them is the same on both sides:
      //   the same shape and size (two upright prints, as tall as their files are sharp at, 460px, or as the room beside the words allows);
      //   on the sentence's own line, the middle of each print on the middle of the letters, so print, sentence and print are one row across the window;
      //   the same distance from the words (the headline's size: 68px at 1710 across), so the same distance from the window's edges too;
      //   leaning the same amount, opposite ways, their feet towards the button under the sentence; taped across the top, the date in the middle of the strip.
      // The paper left over is then four equal margins, not gaps. The two wide photographs still have their turn: every twenty seconds the pair changes for the
      // pair of the other shape (change, below), in the same places, so the two sides always match.
      const at = (long, k) => [[long, wordsR + inner + long * k / 2], [long, wordsL - inner - long * k / 2]], U = at(up, 0.73), Wd = wd >= 200 ? at(wd, 1.05) : [null, null];      // a size, and the middle of the right place and of the left
      place({ cx: U[0][1], cy: line, long: up, rot: 2.5, tape: -3, tabAt: 'mid', tabRot: -3, shape: 'up', set: { up: U[0], wide: Wd[0] } }, pick('open-sign'));      // (the right one first: it is the one CYimon goes to, from the full stop)
      place({ cx: U[1][1], cy: line, long: up, rot: -2.5, tape: 3, tabAt: 'mid', tabRot: 3, shape: 'up', lean: 0.001, set: { up: U[1], wide: Wd[1] } }, pick('shoulders'));      // (lean: so the two lean opposite ways at every change, as they do here)
    } else if (!z.tall && f >= 0.5) {
      // Right of the sentence, the lead: the largest print, nearly level, a little above the line, with a small one over its lower right corner, turned the other way.
      // Left, lower down, one of middle size. Three sizes, three angles, three heights, and tape that is not the same twice.
      const cx = rc - 69 * f, cy = line - 69 * f;
      place({ cx, cy, long: 460 * f, rot: 2, tape: -3, tabAt: 0.08, tabRot: -3 }, pick('family'));
      place({ cx: cx + 224 * f, cy: cy + 207 * f, long: 288 * f, rot: -5.5, tape: { corner: 'r' }, tabAt: 0.9, tabRot: 2.5 }, pick('open-sign'));
      const long = Math.min(345 * f, lw - 30);
      if (long >= 140) place({ cx: lc, cy: line + 46 * f, long, rot: -4, tape: { corner: 'l' }, tabAt: 0.1, tabRot: 3 }, pick('shoulders'));
    } else if (!z.tall && rw >= 150) {      // less room: one print right of the sentence, and a smaller one left of it, lower, if it fits
      const big = Math.min(rw - 24, 300, 2 * room - 60), small = Math.min(lw - 24, big * 0.72);
      if (big >= 110) place({ cx: rc, cy: line - 14, long: big, rot: 3, tape: -2, tabAt: 0.9, tabRot: -2.5 }, pick('open-sign'));
      if (big >= 110 && small >= (FOCUS ? 200 : 110)) place({ cx: lc, cy: line + 22, long: small, rot: -4, tape: { corner: 'l' }, tabAt: 0.1, tabRot: 3 }, pick('shoulders'));      // (?focus: no stamp-sized second print)
    } else {      // an upright window (a phone, a tablet held upright): two prints above the wheel, a wide one and an upright one over its end, large enough to look at
      // (All four in one overlapping row before, 2026-12-03: each was 60 to 150px across, too small to see who is in them.)
      const top = (z.cue ? z.cue.y + z.cue.h : z.safe.y) + 14, end = z.core.y - 12, band = end - top, across = z.safe.w - 10;
      const w = Math.min(across * 0.62, 340, (band - 20 - strip(200)) * 1.45);
      if (w >= 96) {
        const u = Math.min(w * 0.52, (band - 14 - strip(110)) * 0.69), lap = 18, x0 = (z.W - (w + u - lap)) / 2;
        place({ x: x0, w, bottom: end - 10, rot: -3, tape: 2, tabAt: 0.12, tabRot: 3, shape: 'wide' }, 'family');
        place({ x: x0 + w - lap, w: u, bottom: end - 1, rot: 4, tape: { corner: 'r' }, tabAt: 0.88, tabRot: -3, shape: 'up' }, 'open-sign');
      }
    }
  });
  // How a print comes and goes (2026-12-03, the user, of a new print fading in over the old one: "dont htink the transitions between the photos is world class").
  // A print is an instant photograph, so it arrives as one does:
  //   lay   it is set down, a little larger and higher at first with a longer shadow, as if from a hand; the picture is white, and comes out of the white as a
  //         photograph does at the moment it is taken, when the flash has just gone off: blown out first, then its darks, in a little over a second, with no colour
  //         cast (the same day, the user: "make it look like the photos ebing taken not yellow"); its tape is pressed on; and as it settles, the date is written
  //         along the strip, left to right, and then the place.
  // And it goes as a taped photograph does (2026-12-04, the user, of the old print being lifted and carried off sideways: "the pic switch animation could be a
  // little better", then "Maybe the tape starts slipping and it switches and tape is pinned back on"; and of the first build of that, which slipped, caught, slipped
  // again and dropped, with the tape tugged and sprung back: "The fall and tape ainmations should be smoother"):
  //   take  its tape gives: the tape comes up off the paper, slowly, and the print begins to slide out from under it, hardly moving at first and then faster and
  //         faster until it is falling, turning as it goes (about a corner, if that is where its tape was), and is gone. One motion, with no stop in it.
  //   and the same piece of tape is carried to where the next print needs it and laid down on it, once that print is there (lay, given `from`).
  // The tape is the print's child but is moved on its own, and everything else is done to the print's paper, not the print: so the tape stays where it is stuck while
  // the paper slides out from under it. All of it is transform, opacity, clip-path and a filter on elements a few hundred pixels across, a few times a minute. With
  // less motion asked for, none of it runs.
  const STEEP = 'cubic-bezier(.02, 1, .05, 1)', SOFT = 'cubic-bezier(.45, 0, .25, 1)';      // SOFT: away gently and to rest gently, for everything the tape does
  const LIFTED = '0 0 0 1px rgba(23, 28, 12, .10), 7px 11px 0 rgba(23, 28, 12, .06), 13px 19px 0 rgba(23, 28, 12, .03)';
  const AIR = 'drop-shadow(4px 6px 0 rgba(23, 28, 12, .16))', FLAT = 'drop-shadow(0 0 0 rgba(23, 28, 12, 0))';      // the tape's shadow while it is off the page, and none
  const GIVE = 1250, NEXT = 1000, PRESS = 420, DOWN = 280;      // ms. GIVE: from the tape starting to give until the old print is gone. NEXT: when the new print is laid, and the tape, in the air by then, becomes the new print's. PRESS: how long after a print is laid its tape starts down. DOWN: how long that takes
  // where the tape is, said to the tape: x, y on the page from where it is stuck, turned r degrees, s times its size (the tape is turned with its print and by its own angle, so "up the page" is not its own "up")
  const tapeAt = (el, x, y, r, s) => { const a = -el.tapeTurn * Math.PI / 180, c = Math.cos(a), n = Math.sin(a); return `translate(${(x * c - y * n).toFixed(2)}px, ${(x * n + y * c).toFixed(2)}px) rotate(${r.toFixed(2)}deg) scale(${s})`; };
  function lay(el, wait, from) {      // from: where the tape comes from, if it was another print's: { x, y, turn } from where it will be stuck, and at: when it becomes this print's
    const paper = el.querySelector('.sb-paper'), fig = el.querySelector('.pic'), tape = el.tape, inks = [...el.querySelectorAll('.sb-cap b')], press = wait + PRESS;
    paper.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, delay: wait, easing: 'ease-out', fill: 'backwards' });
    paper.animate([{ scale: 1.1, translate: '0 -16px' }, { scale: 1, translate: '0 0' }], { duration: 1000, delay: wait, easing: STEEP, fill: 'backwards' });
    paper.animate([{ boxShadow: LIFTED }, {}], { duration: 1000, delay: wait, easing: STEEP, fill: 'backwards' });
    if (tape) {
      // The tape is in the air (larger, with a shadow); it comes over its place and is laid down on the print, its shadow closing under it.
      const t0 = from ? from.at : wait + 180, span = press + DOWN - t0;
      if (from) tape.animate([{ opacity: 0 }, { opacity: 0 }], { duration: t0 });      // (until then the last print's tape is the one showing, in this very spot)
      else tape.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, delay: t0, easing: 'ease-out', fill: 'backwards' });
      tape.animate([
        { transform: from ? tapeAt(el, from.x - 2, from.y - 6, from.turn, 1.14) : tapeAt(el, -5, -14, -6, 1.18), filter: AIR, easing: SOFT },
        { transform: tapeAt(el, -1, -3, 0, 1.14), filter: AIR, offset: (press - t0) / span, easing: SOFT },
        { transform: tapeAt(el, 0, 0, 0, 1), filter: FLAT }], { duration: span, delay: t0, fill: 'backwards' });
    }
    fig.animate([{ filter: 'contrast(.12) brightness(3.4) saturate(0)' }, { filter: 'contrast(.5) brightness(2) saturate(.55)', offset: 0.3 }, { filter: 'contrast(.85) brightness(1.25) saturate(.9)', offset: 0.62 }, { filter: 'contrast(1) brightness(1) saturate(1)' }],
      { duration: 1350, delay: wait + 340, easing: 'cubic-bezier(.25, .5, .3, 1)', fill: 'backwards' });      // (contrast first, so the whole picture is white at the start: nothing dark is left to show through)
    inks.forEach((ink, i) => ink.animate([{ clipPath: 'inset(-40% 106% -40% -6%)' }, { clipPath: 'inset(-40% -6% -40% -6%)' }], { duration: i ? 520 : 650, delay: wait + 1250 + i * 380, easing: 'cubic-bezier(.4, 0, .2, 1)', fill: 'backwards' }));
  }
  // How far the print has slid, 0 to 1, at each moment 0 to 1: it grows on itself, as something giving way does, so its speed never jumps: a twentieth of the way
  // in the first two fifths of the time, half in the last sixth.
  const slid = (t) => (Math.exp(4.4 * t) - 1) / (Math.exp(4.4) - 1), eased = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
  function take(el, wait) {
    const paper = el.querySelector('.sb-paper'), tape = el.tape, way = el.sag * el.swing, N = 40;
    paper.style.transformOrigin = el.pivot;      // it turns about where its tape held it
    paper.animate(Array.from({ length: N + 1 }, (_, i) => { const t = i / N, p = slid(t);      // 150px down and a little to its hanging side, 10 degrees round (less, hung from the middle), and from three fifths of the way it goes from sight
      return { transform: `translate(${(el.sag * 10 * p).toFixed(2)}px, ${(150 * p).toFixed(2)}px) rotate(${(way * 10 * p).toFixed(2)}deg)`, opacity: (1 - eased((t - 0.6) / 0.4)).toFixed(3) }; }),
      { duration: GIVE, delay: wait, fill: 'forwards' }).onfinish = () => el.remove();
    paper.animate([{}, { boxShadow: LIFTED }], { duration: 520, delay: wait + GIVE * 0.4, easing: 'ease-in-out', fill: 'forwards' });      // off the page, its shadow falls further
    if (tape) {      // the tape comes up off the paper, and waits in the air
      tape.animate([{ transform: tapeAt(el, 0, 0, 0, 1), filter: FLAT }, { transform: tapeAt(el, -2, -6, 0, 1.14), filter: AIR }], { duration: 760, delay: wait + 120, easing: SOFT, fill: 'both' });
      tape.animate([{ opacity: 0 }, { opacity: 0 }], { duration: 1, delay: wait + NEXT, fill: 'forwards' });      // from here it is the new print's (lay)
    }
  }
  // a place is given another photograph: the old print's tape gives and it falls away, and the new one is laid in its place, never at quite the angle the last one
  // lay at, and the tape laid back on it
  function setDown(pl, key, wait) {
    const old = pl.el; pl.key = key; pl.lean = (pl.lean > 0 ? -1 : 1) * (0.7 + (turn % 3) * 0.45);
    const el = pl.el = build(pl, key); if (old && old.parentNode) old.after(el); else L.append(el);      // in the old one's place in the pile, so what lies over what stays as it was laid out
    let from = null;
    if (old && old.tape && el.tape) {      // where the old print's tape is from where the new one's will be (their prints may be different shapes, so not the same spot)
      const a = old.tape.getBoundingClientRect(), b = el.tape.getBoundingClientRect();
      from = { x: a.left + a.width / 2 - b.left - b.width / 2, y: a.top + a.height / 2 - b.top - b.height / 2, turn: old.tapeTurn - el.tapeTurn, at: wait + NEXT };
    }
    if (old) { take(old, wait); L.dispatchEvent(new CustomEvent('sb-change', { detail: { old, el } })); }      // (told to anything standing on the old print: pics/dot.js)
    lay(el, wait + (old ? NEXT : 0), from);
  }
  const fits = (pl, key) => !pl.shape || (pl.shape === 'up') === (P.shape(by[key]) < 1);      // a place with a middle and a size takes any photograph; in a row, an upright place takes an upright one and a wide one a wide one
  function change() {
    if (L.still || !L.classList.contains('lit') || parseFloat(L.style.opacity || '0') < 0.999 || document.visibilityState !== 'visible' || !places.length) return;      // only while our line is showing
    if (!turn) waiting = ALL.map((p) => p.key).filter((k) => !places.some((pl) => pl.key === k));
    // (Not the photograph CYimon is on, saying what it is: the next place instead. 2026-12-04, the user: "if Cyimon is exmplaining a picture thats gonna be falling off
    // it shouldnt fall off it should be a diff one". pics/dot.js marks it: L.busyPrint.)
    if (places.length === 2 && places[0].set && places[1].set) {      // FRAMED (above): a matched pair. Every other turn both change, for the two of the other shape (or change sides, if there are not two, or no room for them)
      if (turn % 2 === 0) { turn++; return; }
      if (L.busyPrint) return;      // (CYimon is on one, saying what it is: at the next turn)
      const to = places[0].shape === 'up' ? 'wide' : 'up', next = places[0].set[to] ? waiting.filter((k) => (P.shape(by[k]) < 1) === (to === 'up')).slice(0, 2).reverse() : [];
      if (next.length === 2) places.forEach((pl, i) => { waiting.splice(waiting.indexOf(next[i]), 1); waiting.push(pl.key); pl.shape = to; [pl.long, pl.cx] = pl.set[to]; setDown(pl, next[i], i * 1100); });
      else { const [a, b] = places, ka = a.key; setDown(a, b.key, 0); setDown(b, ka, 1100); }
      turn++; return;
    }
    if (L.busyPrint && places.length > 1 && places[turn % places.length].el === L.busyPrint) turn++;
    if (L.busyPrint && places[turn % places.length].el === L.busyPrint) return;
    const pl = places[turn % places.length], i = waiting.findIndex((k) => fits(pl, k));
    if (i >= 0) { const key = waiting.splice(i, 1)[0]; waiting.push(pl.key); setDown(pl, key, 0); }      // fewer places than photographs: the one that has waited longest (and fits) takes this place, and the one it covers goes to the back of the queue
    else { const pair = places.filter((p) => p.shape === (turn % 2 ? 'wide' : 'up')); if (pair.length === 2) { const [a, b] = pair, ka = a.key; setDown(a, b.key, 0); setDown(b, ka, 1100); } }      // every photograph has a place: two of a shape change places
    turn++;
  }
  H.onArrive(() => {
    if (H.reduced) { L.classList.add('lit', 'settled'); return; }
    const toured = H.tour && H.step() < 2, dotting = !toured && !!H.predot, held = toured || dotting, t0 = held ? 40 : 380;      // (dotting: index.html, DOTTING THE I. One thing at a time: the prints are laid when CYimon has finished with the dot of the i, not round him while he is at it)      // (?focus=3, index.html: TOUR) the prints wait for CYimon: they are laid when he turns to them, step 2
    const begin = () => {
      places.forEach((pl, i) => lay(pl.el, t0 + i * 320));      // each print is set down in its turn (after the menu has started in), and its picture comes out; the mounts come after, by their own styles
      L.classList.add('lit');
      setTimeout(() => L.classList.add('settled'), t0 + places.length * 320 + 2000);      // every print is down: from here pointing at one lifts it at once
      clearInterval(timer); timer = setInterval(change, EVERY);
    };
    const start = () => Promise.race([Promise.all(places.map((pl) => pl.el.ready)), new Promise((ok) => setTimeout(ok, 700))]).then(begin);      // once their photographs are decoded (or after 0.7s at most)
    let begun = false; if (toured) H.onStep((n) => { if (n >= 2 && !begun) { begun = true; start(); } }); else if (dotting) H.onDotted(() => { if (!begun) { begun = true; start(); } }); else start();
  });
})();
