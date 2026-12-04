// PROTOTYPE trial (?dot, 2026-12-04, the user: "Crazy idea but I wanna try having one of the dots become like a cut assitant itll kinda resemble the claude guy w cute
// pixel eyes and hed become like a little assitant"; then, of the first try: "make dot smaller name him CYimon and he can be upright like rn u use him sidewise bc
// thats part of the logo but make him upright and have him move around as you hover on things"). To be looked at: without ?dot it is not loaded.
// CYimon is one of the five dots of our logo: the one in the middle, which lies on its side there, its point to the right. Once our line has arrived he leaves the
// logo, gets up as he comes, and stands beside Book a free call: on his point, his round end up (2026-12-04, the user, of him point upward: "Hes cute make him
// upside down from how he is rn"). He is ours: the logo's own dot, in our violet, with two square eyes in the paper's
// colour. (Not a copy of anyone else's character: only the idea of a small helper with pixel eyes.) While he is out, the logo is drawn without that dot; away from our
// line (he fades with the pictures) the logo is whole again.
// He goes to what you point at, in one hop: beside a page's name in the menu, beside the logo, onto the top edge of a photograph, after the sentence's full stop, onto
// "Trusted By", beside "Clients' Stories", and says in a few words what it is. On a photograph he says what the photograph is (the same day, the user: "when Im on
// a pic he shoudl explain what it is I can give u the details later"): its `about` in pics/photos.js. A finger: pressing a photograph sends him to it. Left alone he goes back beside Book. He blinks, and looks where the pointer is. Pointed
// at, he says to press him. A finger has no pointing: there he stays by Book, and a photograph pressed sends him to it.
// PRESSED, he is the questions people ask (the same day, the user: "Have him act as a faq too if u press him and thehy need more help"): a slip of paper opens beside
// him with five questions; one pressed opens its answer; at its foot, for more help, Book a free call and Contact. The answers are the Services and Contact pages'
// own words and figures (FAQ, below): when a price changes there, change it here. The slip is in the page itself, not in the pictures' layer (which is hidden from a
// screen reader), and Escape, its cross, pressing him again or pressing anywhere else closes it.
// LEFT ALONE a long while (half a minute with nothing pointed at, pressed or scrolled), he talks to himself about our clients (the same day, the user: "when idle for
// super long have CYimon talk to himself like ohhh i want a burg and shaw burger ..."): MUSES, below, one every half minute.
// The photograph he is on, saying what it is, is not changed for another while he is there (the user: "it shouldnt fall off it should be a diff one"): L.busyPrint.
// Not done: anything a real assistant does (answering what is typed needs a server and a paid model behind it); a keyboard's way to him (he is in the pictures' layer:
// Book itself, and Contact in the menu, are beside him for a keyboard).
(() => {
  const H = window.CYHome, book = document.getElementById('book'), logo = document.querySelector('.nav .logo');
  if (!H || !book || !logo) return;
  const L = H.layer, ME = 2;
  const HI = 'Hi, I’m CYimon.', OFFER = 'Got a question? Press me.';      // DRAFT words, all of these
  // what he says to himself, left alone (the first three are the user's own; the others are in their manner, DRAFT)
  const MUSES = ['Ohhh, I want a Burg & Shaw burger.', 'I wonder what’s on sale at PJ Beauty this month.', 'Boyang’s soup sounds good right now…', 'Is it too early for a Cafe Joie coffee?', 'Tofu Story for lunch, maybe.'];
  // the questions, and their answers: from services.html and contact.html as they stood on 2026-12-04 (DRAFT wording: the figures and facts are those pages' own)
  const FAQ = [
    ['What do you do?', 'Websites and social media for restaurants and local businesses. We build your site, film your content, and look after both.'],
    ['How much is a website?', 'The build is paid once: Launch $1,500, Growth $2,200 with online ordering, Signature $3,000 fully bilingual. Then Care is $99 a month: hosting, your domain, security and 3 edits.'],
    ['How long does it take?', 'A Launch site is delivered in 2 weeks. Need it sooner? Rush delivery is +25%.'],
    ['Do you do social media too?', 'Yes. We film at your place and make the videos and graphics, with captions in English and Korean. Lite is $850 a month, Pro is $1,500. Not sure yet? A Content Day is one shoot and 6 videos for $600.'],
    ['Where are you based?', 'Los Angeles, New York and Chicago. We speak English and Korean.'],
  ];
  const SAYS = { 'work.html': 'Our clients’ sites.', 'services.html': 'What we can do for you.', 'about.html': 'How we got started.', 'contact.html': 'Say hello.',
                 mark: 'That’s where I live.', book: 'A free 30-minute call.', trust: 'A few of our clients.', cue: 'Scroll to meet them.' };
  let el = null, fly = null, body = null, say = null, box = null, view = [0, 0, 223.27, 348.24], without = '', W = 26, Hh = 24, zone = null, home = { x: 0, y: 0 }, push = 0;
  let out = false, hush = 0, want = null, on = null, dwell = 0, idle = 0, hops = [], hopN = 0, moving = false, base = 0.8, faq = null, asking = false, stirred = performance.now(), mused = 0, museN = 0;
  const stay = (k) => { on = k; L.busyPrint = k instanceof Element && k.classList.contains('sb-print') ? k : null; };      // what he is at (nothing: beside Book); a photograph he is on is kept (pics/scrapbook.js: change)
  fetch('assets/logo.svg').then((r) => r.text()).then((svg) => {
    const d = (svg.match(/ d="([^"]+)"/) || [])[1], vb = (svg.match(/viewBox="([^"]+)"/) || [])[1]; if (!d) return;
    if (vb) view = vb.split(/[\s,]+/).map(Number);
    const dots = d.split(/(?=M)/).map((s) => s.trim()).filter(Boolean), mine = dots[ME]; if (!mine) return;
    const pts = [...mine.matchAll(/(-?[\d.]+),(-?[\d.]+)/g)].map((m) => [+m[1], +m[2]]), xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    box = { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) };
    without = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view.join(' ')}"><path d="${dots.filter((_, i) => i !== ME).join(' ')}"/></svg>`)}") center / contain no-repeat`;
    // upright: the dot turned a quarter turn, so its point is at the foot and he stands on it (its height in the logo is his width)
    const cx = box.x + box.w / 2, cy = box.y + box.h / 2;
    el = document.createElement('div'); el.className = 'dot';
    el.innerHTML = `<span class="dot-fly"><span class="dot-body"><svg viewBox="${cx - box.h / 2} ${cy - box.w / 2} ${box.h} ${box.w}" aria-hidden="true"><path transform="rotate(90 ${cx} ${cy})" d="${mine}"/></svg><i class="dot-eyes"><i></i><i></i></i></span></span><p class="dot-say"></p>`;
    fly = el.firstChild; body = fly.firstChild; say = el.lastChild;
    el.addEventListener('click', () => (asking ? shut() : ask()));      // pressed: the questions
    try { const c = document.createElement('canvas').getContext('2d'); c.font = `500 100px ${getComputedStyle(document.documentElement).getPropertyValue('--face')}`; const m = c.measureText('.');
      if (m.fontBoundingBoxAscent) base = m.fontBoundingBoxAscent / (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent); } catch (e) {}      // where the sentence's letters stand in their line, for standing on it
    H.onLayout(stand); H.onArrive(arrive);
    new MutationObserver(() => { const away = L.classList.contains('away'); missing(out && !away); if (away && el.isConnected) rest(); }).observe(L, { attributes: true, attributeFilter: ['class'] });
    L.addEventListener('sb-change', (e) => { if (on === e.detail.old) { want = null; quiet(0); stay(null); go(home); } });      // the photograph he is on is about to fall: off it
    if (!H.reduced) { blinking(); if (matchMedia('(hover: hover) and (pointer: fine)').matches) watching(); }
    // a finger (there is no pointing): a photograph pressed sends him to it, to say what it is; after a while he goes back
    L.addEventListener('pointerup', (e) => { const p = e.pointerType !== 'mouse' && e.target instanceof Element && e.target.closest('.sb-print'); if (!p || !awake() || el.classList.contains('asleep')) return;
      if (asking) return; const s = { key: p, say: about(p) }; clearTimeout(dwell); clearTimeout(idle); want = s; quiet(0); stay(p); go(onPrint(p), () => { if (want === s && s.say) speak(s.say, 0); });
      idle = setTimeout(() => { if (want !== s || asking) return; want = null; stay(null); quiet(0); go(home); }, 4500); });
    musing(); questions();
  }).catch(() => {});
  const missing = (yes) => { logo.style.webkitMask = logo.style.mask = yes ? without : ''; };      // the logo without the dot that is out
  const put = (p) => { el.style.left = `${Math.round(p.x)}px`; el.style.top = `${Math.round(p.y)}px`; };
  const R = (q) => (typeof q === 'string' ? document.querySelector(q) : q).getBoundingClientRect();
  function rest() { hopN++; hops.forEach((a) => a.cancel()); hops = []; moving = false; clearTimeout(dwell); clearTimeout(idle); want = null; stay(null); put(home); el.dataset.floor = home.floor; body.style.rotate = ''; quiet(0); if (asking) shut(); }      // beside Book, at once
  // his size, and where he stands when nothing is pointed at: beside Book a free call, on the button's own foot
  function stand(z) {
    if (!el || !z.book) return; zone = z;
    const closed = parseFloat(book.style.getPropertyValue('--rest-w')) || z.book.w, open = parseFloat(book.style.getPropertyValue('--open-w')) || closed, small = z.W < 600;
    W = small ? 22 : 26; Hh = Math.round(W * box.w / box.h); push = Math.round((open - closed) / 2);
    home = { x: Math.round(z.W / 2 + closed / 2 + (small ? 7 : 9)), y: z.book.y + z.book.h - Hh, floor: Math.round(z.W / 2 + closed / 2 + 4) };      // floor: his words, when they are over him, keep right of the button (it lies over this layer, and would cover them)
    el.style.width = `${W}px`; el.style.height = `${Hh}px`;
    const ew = Math.max(2, Math.round(W / 9)), eh = Math.round(Hh / 5), gap = Math.round(W * 0.23), ey = Math.round(Hh * 0.27);      // the eyes: whole pixels, either side of his middle, in his round end
    [...el.querySelectorAll('.dot-eyes i')].forEach((eye, i) => { eye.style.width = `${ew}px`; eye.style.height = `${eh}px`; eye.style.left = `${Math.round(W / 2) + (i ? gap / 2 : -gap / 2 - ew)}px`; eye.style.top = `${ey}px`; });
    L.append(el); rest();      // (the scrapbook empties the layer each time it lays its prints out: this runs after it)
  }
  function arrive() {
    if (H.reduced) { out = true; el.classList.add('out'); missing(true); el.dataset.side = zone && home.x + W + 192 > zone.W - zone.edge ? 'above' : 'right'; speak(HI, 3200); return; }
    setTimeout(() => { if (el.isConnected) leave(); }, 2300);      // after the prints are down
  }
  // Out of the logo: from where he lies in the logo, at the logo's size and on his side, in one arc to his place, growing and getting up as he comes; he lands,
  // gives a little, and opens his eyes.
  function leave() {
    const r = logo.getBoundingClientRect(), b = el.getBoundingClientRect(), k = r.height / view[3];
    const px = r.left + (r.width - view[2] * k) / 2 + (box.x + box.w / 2) * k, py = r.top + (box.y + box.h / 2) * k, s0 = Math.max(0.12, box.h * k / W);
    const dx = px - (b.left + b.width / 2), dy = py - (b.top + b.height / 2), top = Math.min(dy, 0) - (dy < 0 ? 22 : 46), T = 900;
    out = true; moving = true; missing(true); el.classList.add('out', 'asleep'); body.style.transformOrigin = '50% 50%';
    el.dataset.side = home.x + W + 192 > zone.W - zone.edge ? 'above' : 'right';
    el.animate([{ translate: `${dx.toFixed(1)}px 0` }, { translate: '0 0' }], { duration: T, easing: 'cubic-bezier(.3, 0, .7, 1)' });
    fly.animate([{ translate: `0 ${dy.toFixed(1)}px`, easing: 'cubic-bezier(.2, .7, .5, 1)' }, { translate: `0 ${top.toFixed(1)}px`, offset: dy < 0 ? 0.22 : 0.5, easing: 'cubic-bezier(.5, 0, .9, .6)' }, { translate: '0 0' }], { duration: T });
    body.animate([{ scale: s0, rotate: '-90deg' }, { scale: 1, rotate: '0deg', offset: 0.72 }, { scale: 1, rotate: '0deg' }], { duration: T, easing: 'ease-out' });
    setTimeout(() => { body.style.transformOrigin = ''; body.animate([{ transform: 'scale(1.2, .78)' }, { transform: 'scale(.94, 1.08)', offset: 0.45 }, { transform: 'scale(1, 1)' }], { duration: 380, easing: 'ease-out' }); }, T);
    setTimeout(() => { el.classList.remove('asleep'); moving = false; }, T + 260);
    setTimeout(() => { if (!want && !on) speak(HI, 3200); }, T + 620);
  }
  // One hop, from wherever he is (in the middle of another hop, too) to p: { x, y } his left and top, tilt the angle of what he stands on, side where his words go.
  // He crouches, goes up and over as a thrown thing does (steady across; up slowing, down quickening), long in the air and leaning the way he goes, and gives as he lands.
  function go(p, then) {
    const b = fly.getBoundingClientRect(), my = ++hopN; hops.forEach((a) => a.cancel()); hops = [];
    const x = Math.round(p.x), y = Math.round(p.y), dx = b.left - x, dy = b.top - y, far = Math.hypot(dx, dy);
    put(p); el.dataset.floor = p.floor || ''; body.style.rotate = p.tilt ? `${p.tilt.toFixed(1)}deg` : '';
    el.dataset.side = p.side === 'above' || x + W + 192 > zone.W - zone.edge ? 'above' : 'right';
    if (far < 3 || H.reduced) { moving = false; if (then) then(); return; }
    const PRE = 80, T = Math.min(620, 280 + far * 0.4), END = 260, D = PRE + T + END, lift = Math.min(84, 16 + far * 0.15), apex = Math.min(dy, 0) - lift;
    const k = Math.sqrt(dy - apex) / (Math.sqrt(dy - apex) + Math.sqrt(-apex)), dir = dx < 0 ? 1 : -1, lean = dir * Math.min(12, far * 0.04), a = PRE / D, l = (PRE + T) / D;
    const pose = (sx, sy, r) => `rotate(${r.toFixed(2)}deg) scale(${sx}, ${sy})`;
    moving = true; el.style.setProperty('--lx', `${dir * 2}px`); el.style.setProperty('--ly', '0px');      // he looks where he is going
    hops = [
      el.animate([{ translate: `${dx.toFixed(1)}px 0` }, { translate: '0 0' }], { duration: T, delay: PRE, easing: 'cubic-bezier(.3, .15, .65, .9)', fill: 'backwards' }),
      fly.animate([{ translate: `0 ${dy.toFixed(1)}px`, easing: 'cubic-bezier(.5, 1, .89, 1)' }, { translate: `0 ${apex.toFixed(1)}px`, offset: k, easing: 'cubic-bezier(.11, 0, .5, 0)' }, { translate: '0 0' }], { duration: T, delay: PRE, fill: 'backwards' }),
      body.animate([
        { transform: pose(1, 1, 0) }, { transform: pose(1.14, 0.84, 0), offset: a * 0.9 }, { transform: pose(0.92, 1.12, lean), offset: a + (l - a) * 0.16 },
        { transform: pose(0.98, 1.03, lean * 0.4), offset: a + (l - a) * k }, { transform: pose(0.93, 1.1, 0), offset: l - 0.015 },
        { transform: pose(1.16, 0.82, 0), offset: l + (1 - l) * 0.3 }, { transform: pose(0.97, 1.05, 0), offset: l + (1 - l) * 0.68 }, { transform: pose(1, 1, 0) }], { duration: D, easing: 'ease-in-out' }),
    ];
    setTimeout(() => { if (my !== hopN) return; moving = false; if (then) then(); }, PRE + T + 90);
  }
  // On a photograph: on its top edge, away from its tape, leaning as it leans.
  function onPrint(p) {
    const m = /translate\(([-\d.]+)px, ([-\d.]+)px\) rotate\(([-\d.]+)deg\)/.exec(p.style.transform); if (!m) return home;
    const w = p.offsetWidth, h = p.offsetHeight, f = p.swing === 1 ? (p.sag > 0 ? 0.74 : 0.26) : 0.8, r = +m[3] * Math.PI / 180, lx = (f - 0.5) * w, ly = -h / 2;
    return { x: +m[1] + w / 2 + lx * Math.cos(r) - ly * Math.sin(r) - W / 2, y: +m[2] + h / 2 + lx * Math.sin(r) + ly * Math.cos(r) - Hh + 2, tilt: +m[3], side: 'above' };
  }
  // what a photograph is, in his words: its `about` in pics/photos.js (nothing, if it has none: he only sits on it)
  const about = (p) => { const P = window.CY_PHOTOS, f = p.querySelector('.pic'), it = P && f && [...P.family, ...P.team, ...P.work].find((i) => i.key === f.dataset.key); return (it && it.about) || ''; };
  // After the sentence's full stop, standing on the line the letters stand on: one more dot.
  function afterStop() { const b = document.querySelector('#tail b'); if (!b) return home; const r = R(b); return { x: r.right + 3, y: r.top + r.height * base - Hh + 1 }; }
  // What the pointer is over, of the things he goes to: its key, where he stands for it, and what he says there.
  function spot(e) {
    const t = e.target instanceof Element ? e.target : null, x = e.clientX, y = e.clientY, inside = (r, m) => r.width > 0 && x >= r.left - m && x <= r.right + m && y >= r.top - m && y <= r.bottom + m;
    if (!t || !zone) return null;
    if (t.closest('.dot')) return { key: 'me' };
    const a = t.closest('.nav .pages a');
    if (a) return { key: a, say: SAYS[a.getAttribute('href')], at: () => { const r = R(a); return zone.side ? { x: r.right + 9, y: r.top + r.height / 2 - Hh / 2 } : { x: r.left + r.width / 2 - W / 2, y: r.top - Hh + 5, side: 'above' }; } };
    if (t.closest('.nav .mark')) return { key: 'mark', say: SAYS.mark, at: () => { const r = R('.nav .mark'); return { x: r.right + 9, y: r.top + r.height / 2 - Hh / 2 }; } };
    if (t.closest('#book')) return { key: 'book', say: SAYS.book, at: () => ({ x: home.x + push, y: home.y, floor: home.floor + push }) };      // (the button opens to both sides: clear of it)
    const p = t.closest('.sb-print'); if (p) return { key: p, say: about(p), at: () => onPrint(p) };
    if (t.closest('#tail, .say, .name')) return { key: 'line', at: afterStop };
    const tr = document.querySelector('#trust > span'), cue = document.querySelector('.cue.up');      // (these two cannot be pointed at themselves: by where they stand)
    if (tr && inside(R('#trust'), 4)) return { key: 'trust', say: SAYS.trust, at: () => { const r = R(tr); return { x: r.right - W + 2, y: r.top - Hh + 4, side: 'above' }; } };      // (his words over him: beside him are the logos)
    if (cue && inside(R(cue), 8)) return { key: 'cue', say: SAYS.cue, at: () => { const r = R(cue); return { x: r.right + 7, y: r.bottom - Hh - 1 }; } };
    return null;
  }
  // The pointer is over s now (or nothing): he waits a tenth of a second (a pointer crossing the menu is not pointing at all of it), then goes; left with nothing,
  // he keeps his place a while and then goes back beside Book.
  function aim(s) {
    if (asking || (s ? s.key : null) === (want ? want.key : null)) return;      // (with the questions open he stays where he is)
    want = s; clearTimeout(dwell); clearTimeout(idle);
    if (!s) { quiet(500); idle = setTimeout(() => { if (asking) return; stay(null); go(home); }, 1700); return; }
    if (s.key === 'me') { speak(OFFER, 0); return; }      // pointed at himself: he stays where he is, and says to press him
    dwell = setTimeout(() => { if (want !== s || asking || s.key.isConnected === false) return; quiet(0); stay(s.key); go(s.at(), () => { if (want === s && s.say) speak(s.say, 0); }); }, 110);
  }
  function speak(words, ms, aside) {      // aside: said to himself
    clearTimeout(hush); say.textContent = words; say.className = `dot-say ${el.dataset.side === 'above' ? 'above' : ''} ${aside ? 'muse' : ''}`;
    say.style.maxWidth = '';
    if (el.dataset.side === 'above') { const x = parseFloat(el.style.left) || 0, lo = Math.max(zone.edge, +el.dataset.floor || 0); say.style.maxWidth = `${Math.min(176, zone.W - zone.edge - lo)}px`;      // over him: inside the window, and right of the button if he is beside it
      const w = say.offsetWidth, al = Math.max(lo - x, Math.min(-10, zone.W - zone.edge - x - w)); say.style.setProperty('--al', `${al}px`); say.style.setProperty('--tail', `${Math.round(W / 2 - al - 4)}px`); }
    say.classList.add('on'); if (ms) quiet(ms);
  }
  function quiet(ms) { clearTimeout(hush); const off = () => { say.classList.remove('on'); }; if (ms) hush = setTimeout(off, ms); else off(); }
  // Left alone: half a minute with nothing pointed at, pressed, typed or scrolled, and then every half minute, he says one of MUSES to himself, looking up.
  function musing() {
    ['pointermove', 'pointerdown', 'keydown', 'wheel', 'touchstart'].forEach((ev) => addEventListener(ev, () => { stirred = performance.now(); }, { passive: true, capture: true }));
    setInterval(() => { const now = performance.now();
      if (!awake() || asking || moving || on || want || el.classList.contains('asleep') || say.classList.contains('on') || now - stirred < 30000 || now - mused < 30000) return;
      mused = now; el.style.setProperty('--lx', '0px'); el.style.setProperty('--ly', '-1px'); speak(MUSES[museN++ % MUSES.length], 5200, true); setTimeout(() => el.style.setProperty('--ly', '0px'), 5200); }, 2000);
  }
  // Pressed: the questions. A slip in the page itself (not this layer, which a screen reader does not see), opened beside him, growing upward from his foot.
  function questions() {
    faq = document.createElement('div'); faq.className = 'cy-faq'; faq.id = 'cy-faq'; faq.hidden = true; faq.setAttribute('role', 'dialog'); faq.setAttribute('aria-label', 'Questions, answered by CYimon');
    faq.innerHTML = `<div class="cy-faq-top"><b>Ask CYimon</b><button type="button" class="cy-faq-x" aria-label="Close the questions">×</button></div>`
      + FAQ.map(([q, a], i) => `<div class="cy-faq-q"><button type="button" aria-expanded="false" aria-controls="cy-faq-a${i}"><span>${q}</span><i aria-hidden="true"></i></button><p id="cy-faq-a${i}" hidden>${a}</p></div>`).join('')
      + `<p class="cy-faq-more">Need more help? <a href="${book.href}" target="_blank" rel="noopener">Book a free call<span class="arw ne">→</span></a> or <a href="contact.html">write to us</a>. We reply within 1 business day.</p>`;
    document.body.append(faq);
    faq.addEventListener('click', (e) => { const t = e.target instanceof Element ? e.target : null; if (!t) return;
      if (t.closest('.cy-faq-x')) { shut(); return; }
      const b = t.closest('.cy-faq-q > button'); if (!b) return; const open = b.getAttribute('aria-expanded') !== 'true';
      faq.querySelectorAll('.cy-faq-q > button').forEach((o) => { o.setAttribute('aria-expanded', 'false'); o.nextElementSibling.hidden = true; });      // one answer at a time
      b.setAttribute('aria-expanded', String(open)); b.nextElementSibling.hidden = !open; });
    addEventListener('keydown', (e) => { if (asking && e.key === 'Escape') shut(); });
    addEventListener('pointerdown', (e) => { if (asking && e.target instanceof Node && !faq.contains(e.target) && !el.contains(e.target)) shut(); }, true);
    addEventListener('resize', () => { if (asking) shut(); });
  }
  function ask() {
    if (!faq || !zone || el.classList.contains('asleep')) return;
    asking = true; quiet(0); clearTimeout(dwell); clearTimeout(idle); want = null; stirred = performance.now();
    const b = fly.getBoundingClientRect(), small = zone.W < 600, w = small ? zone.W - 24 : 304; let x = b.right + 14; if (x + w > zone.W - 16) x = b.left - 14 - w;
    const foot = small ? Math.max(12, zone.H - b.top + 10) : Math.max(16, Math.min(zone.H - 120, zone.H - b.bottom - 8));
    faq.style.width = `${w}px`; faq.style.left = `${small ? 12 : Math.max(16, Math.min(zone.W - 16 - w, x))}px`; faq.style.bottom = `${Math.round(foot)}px`; faq.style.maxHeight = `${Math.round(zone.H - foot - 16)}px`;
    faq.querySelectorAll('.cy-faq-q > button').forEach((o) => { o.setAttribute('aria-expanded', 'false'); o.nextElementSibling.hidden = true; });
    faq.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => { faq.classList.add('on'); const first = faq.querySelector('.cy-faq-q > button'); if (first) first.focus({ preventScroll: true }); }));
  }
  function shut() {
    if (!asking) return; asking = false; faq.classList.remove('on'); setTimeout(() => { if (!asking) faq.hidden = true; }, 220); stirred = performance.now();
    clearTimeout(idle); if (on) idle = setTimeout(() => { if (asking || want) return; stay(null); go(home); }, 1700);      // (and back beside Book, if he was pressed somewhere else)
  }
  const awake = () => out && !L.classList.contains('away') && document.visibilityState === 'visible';
  function blinking() { let n = 0; (function next() { setTimeout(() => { if (awake()) { el.classList.add('blink'); setTimeout(() => el.classList.remove('blink'), 110); } next(); }, 2600 + (n++ * 1733) % 3400); })(); }
  // a mouse: his eyes go towards the pointer (two pixels to a side, one up or down), and he goes to what it is over
  function watching() {
    let ev = null, asked = false;
    addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; ev = e; if (asked) return; asked = true;
      requestAnimationFrame(() => { asked = false; if (!awake() || el.classList.contains('asleep')) return;
        if (!moving) { const b = fly.getBoundingClientRect(), dx = ev.clientX - (b.left + b.width / 2), dy = ev.clientY - (b.top + b.height / 2);
          el.style.setProperty('--lx', `${Math.abs(dx) < 30 ? 0 : dx > 0 ? 2 : -2}px`); el.style.setProperty('--ly', `${Math.abs(dy) < 50 ? 0 : dy > 0 ? 1 : -1}px`); }
        aim(spot(ev)); }); }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => { if (awake()) aim(null); });
  }
})();
