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
  const FAQ = [      // (no prices, 2026-12-07: "Take out all prices and all $ for pricing on services". Every answer is a DRAFT, as all his words are)
    ['What do you do?', 'Websites, social media and influencers for restaurants and local businesses. We build your site, film your content, bring in local creators, and look after it all.'],
    ['How much does it cost?', 'It depends on what you need. Book a free 30-minute call: we look at your business first, then put together what fits.'],
    ['How long does a site take?', 'Usually about two weeks. Need it sooner? Ask us on your call.'],
    ['Do you do social media too?', 'Yes. We film at your place and make the videos and graphics, with captions in English and Korean. We can bring in local creators too.'],
    ['Where are you based?', 'Los Angeles, New York and Chicago. We speak English and Korean.'],
  ];
  const SAYS = { '/work': 'Our clients’ sites.', '/services': 'What we can do for you.', '/about': 'How we got started.', '/contact': 'Say hello.',
                 mark: 'That’s where I live.', book: 'A free 30-minute call.', trust: 'A few of our clients.', cue: 'Scroll to meet them.' };
  let el = null, fly = null, body = null, say = null, box = null, view = [0, 0, 223.27, 348.24], without = '', W = 26, Hh = 24, zone = null, home = { x: 0, y: 0 }, push = 0;
  let out = false, hush = 0, want = null, on = null, dwell = 0, idle = 0, hops = [], hopN = 0, moving = false, base = 0.8, faq = null, asking = false, stirred = performance.now(), mused = 0, museN = 0;
  const stay = (k) => { on = k; L.busyPrint = k instanceof Element && k.classList.contains('sb-print') ? k : null; };      // what he is at (nothing: beside Book); a photograph he is on is kept (pics/scrapbook.js: change)
  // HE IS THE FULL STOP (2026-12-16, the user: "make CYimon the period ... the beginning animation with CYimon can be the same except it is with the square and
  // its default after the animation placement would be as the period with the eyes that follow around"). Our sentence ends in a rounded square (index.html:
  // THE FULL STOP IS A SQUARE), and he is that square: the same size, the same violet, the same corners, with two eyes. At rest he stands exactly over it and it
  // is not drawn (html.cy-home), so the sentence's full stop is him; when he goes to something he is pointing out, it is drawn again behind him, and when he
  // comes back he covers it. (Before: one petal-shaped dot of the old logo, which stood beside Book a free call.)
  Promise.resolve().then(() => {
    el = document.createElement('div'); el.className = 'dot';
    el.innerHTML = `<span class="dot-fly"><span class="dot-body"><i class="dot-sq"></i><i class="dot-eyes"><i></i><i></i></i></span></span><p class="dot-say"></p>`;
    fly = el.firstChild; body = fly.firstChild; say = el.lastChild;
    el.addEventListener('click', () => (asking ? shut() : ask()));      // pressed: the questions
    H.onLayout(stand); H.onArrive(arrive);
    new MutationObserver(() => { const away = L.classList.contains('away'); missing(out && !away); if (away && el.isConnected) rest(); }).observe(L, { attributes: true, attributeFilter: ['class'] });
    addEventListener('resize', () => { if (el.isConnected && !moving && !introOn) { sized(); if (!on) put(homeNow()); } });
    // KEPT ON THE FULL STOP: at rest he moves with it, frame by frame (the full stop moves as the wheel turns, and as the sentence settles into its size)
    (function glue() { requestAnimationFrame(glue); if (!out || moving || introOn || on || asking || !el.isConnected || !document.documentElement.classList.contains('cy-home')) return;
      const b = stop(); if (!b) return; const r = b.getBoundingClientRect(); if (!r.width) return;
      if (Math.abs(r.left - parseFloat(el.style.left)) > 0.3 || Math.abs(r.top - parseFloat(el.style.top)) > 0.3) { home.x = r.left; home.y = r.top; put(home); }
      if (Math.abs(r.width - W) > 0.5) sized(r.width); })();
    L.addEventListener('sb-change', (e) => { if (on === e.detail.old) { want = null; quiet(0); stay(null); go(home); } });      // the photograph he is on is about to fall: off it
    if (!H.reduced) { blinking(); if (matchMedia('(hover: hover) and (pointer: fine)').matches) watching(); }
    // a finger (there is no pointing): a photograph pressed sends him to it, to say what it is; after a while he goes back
    L.addEventListener('pointerup', (e) => { const p = e.pointerType !== 'mouse' && e.target instanceof Element && e.target.closest('.sb-print'); if (!p || !awake() || el.classList.contains('asleep')) return;
      if (asking) return; const s = { key: p, say: about(p) }; clearTimeout(dwell); clearTimeout(idle); want = s; quiet(0); stay(p); go(onPrint(p), () => { if (want === s && s.say) speak(s.say, 0); });
      idle = setTimeout(() => { if (want !== s || asking) return; want = null; stay(null); quiet(0); go(home); }, 4500); });
    musing(); questions();
  }).catch((e) => console.error("CYimon", e));
  const missing = () => { logo.style.webkitMask = logo.style.mask = ''; };      // FILLED (2026-12-07, feedback the user passed on: "Have our logo filled"): the logo is whole while he is out, as it is when he is in. (It was drawn without the dot he came out of: `without`)
  const put = (p) => { el.style.left = `${p.x.toFixed(2)}px`; el.style.top = `${p.y.toFixed(2)}px`; };
  // where he rests: exactly over the sentence's full stop, measured afresh each time (the sentence grows into its size, and moves with the window)
  const stop = () => document.querySelector('#tail b');
  function homeNow() { const b = stop(); if (!b) return home; const r = b.getBoundingClientRect(); if (r.width) { home.x = r.left; home.y = r.top; home.floor = 0; if (Math.abs(r.width - W) > 0.5) sized(r.width); } return home; }
  // html.cy-home: he is standing in the full stop's place, so it is not drawn (he is it). Off as soon as he sets out for anything else.
  const atHome = (y) => { const r = document.documentElement; r.classList.toggle('cy-home', !!y && out); if (y && out) r.classList.remove('cy-wait'); if (out) r.classList.add('cy-out'); };      // cy-out: he has come out, and our full stop is his from then on, wherever he is
  // his size: the full stop's. The eyes are whole pixels, upright, either side of his middle, a little above it.
  function sized(w) {
    const b = stop(); W = Hh = Math.max(12, w || (b ? b.getBoundingClientRect().width : 0) || 24);
    el.style.width = `${W}px`; el.style.height = `${Hh}px`;
    const ew = Math.max(2, Math.round(W / 9)), eh = Math.max(3, Math.round(Hh / 4.6)), gap = Math.round(W * 0.22), ey = Math.round(Hh * 0.3);
    [...el.querySelectorAll('.dot-eyes i')].forEach((eye, i) => { eye.style.width = `${ew}px`; eye.style.height = `${eh}px`; eye.style.left = `${Math.round(W / 2) + (i ? gap / 2 : -gap / 2 - ew)}px`; eye.style.top = `${ey}px`; });
  }
  // where his words go: beside him if there is room; else over him, or, standing as our full stop, under him (over him they would stand on our letters)
  const sideFor = (x, p, homeward) => (p && p.side === 'above') ? 'above' : x + W + 192 > zone.W - zone.edge ? (homeward ? 'below' : 'above') : 'right';
  const glance = () => Math.max(1, Math.round(W / 12));      // how far his eyes go towards what he looks at
  const R = (q) => (typeof q === 'string' ? document.querySelector(q) : q).getBoundingClientRect();
  function rest() { if (introEnd) introEnd(); hopN++; hops.forEach((a) => a.cancel()); hops = []; moving = false; clearTimeout(dwell); clearTimeout(idle); want = null; stay(null); put(homeNow()); el.dataset.floor = ''; body.style.rotate = ''; quiet(0); if (asking) shut(); atHome(true); }      // in the full stop's place, at once
  // where he stands when nothing is pointed at: the full stop (homeNow)
  function stand(z) {
    if (!el) return; zone = z; sized(); push = 0;
    L.append(el); rest();      // (the scrapbook empties the layer each time it lays its prints out: this runs after it)
  }
  function arrive() {
    if (H.reduced) { out = true; el.classList.add('out'); missing(true); atHome(true); el.dataset.side = zone ? sideFor(home.x, null, true) : 'right'; speak(HI, 3200); return; }
    if (H.predot) { if (zone && zone.poster && intro()) return; H.dotI(); }      // (index.html: DOTTING THE I) first he is the dot of our i, and our full stop
    if (H.tour && H.step() < 4) { tour(); return; }      // (?focus=3) he shows the visitor round
    setTimeout(() => { if (el.isConnected) leave(); }, 2300);      // after the prints are down
  }
  // PROTOTYPE (?focus=3, 2026-12-05; index.html: TOUR). The user was told "I rlly like the lil guy ... him explaining everything could def add a lot to our users",
  // and that the rest of the page has no "direction to guide the users' eyes". So he is the direction: on arrival only our sentence is there, and he shows the
  // visitor round, three stops, and each thing arrives as he gets to it (H.stepTo: index.html holds what we do, the button, the signpost and Trusted By back until
  // their step, and pics/scrapbook.js the prints).
  //   1  out of the logo, to stand after our sentence's full stop: who we are. What we do comes in under the sentence, then the button.
  //   2  the prints are laid, and he hops onto the lead: where we come from.
  //   3  back beside the button, which opens to all of its words for a moment: what to do next. The signpost and Trusted By come in behind him.
  // About ten seconds. Pointing at things does not send him elsewhere while he is at it; any scroll, press or key ends it (index.html goes to step 4): everything
  // is there at once and he is beside the button. TOUR_SAYS: DRAFT words, as all of his are.
  const TOUR_SAYS = ['Hi, I’m CYimon. This is us.', 'It started in our parents’ shops.', 'Your turn? Book a free call.'];
  let touring = false, tourT = [];
  // DOTTING THE I (2026-12-05; index.html: DOTTING THE I, where the user's words are: "yk the pixar guy dotting the i ... do that w CYimon", and of the first
  // try, in which he flew out of the logo, sat where the dot belongs and then became the full stop: "it doesnt look like the pixar one"). So now it goes as
  // that one goes, with our own letters and our own man: he hops in from the right, along the tops of the last letters (s, then o); jumps onto the dot of the
  // i; and jumps on it three times, the dot flatter each time, until there is none and he is standing in its place. There he looks out at the visitor and
  // blinks. Then he is off (round the page with the visitor, or to the button to say hello) and the dot springs back up behind him.
  // The dot he flattens is a stand-in: the letters cannot be squashed, so as he jumps for it the i is set as the face's dotless i (the same width) with a round
  // mark of the letters' colour exactly over where its dot was (measured with a pen in the same face: within a pixel of the page's own, checked against its
  // pixels). When he has gone the mark springs back and the real i is put back under it. A little over three seconds; any scroll, press or key ends it there
  // and then, with the real dot in its place. Returns false, having done nothing, where the letters are not several times his height.
  let introOn = false, introT = [], introEnd = null, cutAt = -1e9;      // cutAt: when the visitor ended it with a press
  function intro() {
    sized();      // (his size is the full stop's as it is now: the sentence has grown to its full size by the time he comes in)
    const n = document.querySelector('.name.us'), word = n ? n.textContent : '', i = word.lastIndexOf('i'), last = word.length - 1; if (i < 0 || !zone) return false;
    const cs = getComputedStyle(n), fs0 = parseFloat(cs.fontSize) || 18; if (fs0 < 80) return false;
    // THE i, MEASURED IN ITS OWN FACE (2026-12-16: Differently, from Adobe Fonts, has no dotless i, and its letters stand differently in their line from Inter's,
    // so what was measured for Inter put him on the d). The i is drawn large, out of sight, and read off its pixels: where its dot begins and ends, where its stem
    // begins under it, and the face's own ascent and descent (where the letters stand in their line). Everything is kept in ems, and set to the page's size below.
    const P = 200, cv = document.createElement('canvas'), pen = cv.getContext('2d'), face = `${cs.fontWeight} ${P}px ${cs.fontFamily}`; pen.font = face;
    const mi = pen.measureText('i'), mx = pen.measureText('x'); if (!mi.actualBoundingBoxAscent || !mi.fontBoundingBoxAscent) return false;
    const x0 = Math.ceil(mi.actualBoundingBoxLeft) + 2, y0 = Math.ceil(mi.actualBoundingBoxAscent) + 2; cv.width = x0 + Math.ceil(mi.actualBoundingBoxRight) + 4; cv.height = y0 + 4;
    pen.font = face; pen.fillStyle = '#000'; pen.fillText('i', x0, y0); const px = pen.getImageData(0, 0, cv.width, cv.height).data;
    const row = (y) => { let l = -1, r = -1; for (let x = 0; x < cv.width; x++) if (px[(y * cv.width + x) * 4 + 3] > 120) { if (l < 0) l = x; r = x; } return [l, r]; };
    let y = 0, dT = -1, dB = -1, sT = -1, dl = 1e9, dr = -1;
    for (; y < cv.height; y++) if (row(y)[0] >= 0) { dT = y; break; }
    for (; y < cv.height; y++) { const [l, r] = row(y); if (l < 0) { dB = y; break; } dl = Math.min(dl, l); dr = Math.max(dr, r); }
    for (; y < cv.height; y++) if (row(y)[0] >= 0) { sT = y; break; }
    if (dT < 0 || dB < 0 || sT < 0) return false;      // (an i with no dot of its own, apart from its stem: nothing to jump on)
    const em = { A: mi.fontBoundingBoxAscent / P, D: mi.fontBoundingBoxDescent / P, top: (y0 - dT) / P, foot: (y0 - dB) / P, stem: (y0 - sT) / P,
                 cx: ((dl + dr + 1) / 2 - x0) / P, w: (dr - dl + 1) / P, xh: mx.actualBoundingBoxAscent / P };
    document.documentElement.style.setProperty('--icut', `${(em.A - (em.foot + em.stem) / 2).toFixed(4)}em`);      // (index.html: .i-cut, the i without its dot, cut off between the dot and the stem)
    const box = (k) => { const tw = document.createTreeWalker(n, NodeFilter.SHOW_TEXT); let o = 0, tn;      // (the i may be in a span of its own: undot)
      while ((tn = tw.nextNode())) { if (k < o + tn.data.length) { const rg = document.createRange(); rg.setStart(tn, k - o); rg.setEnd(tn, k - o + 1); return rg.getBoundingClientRect(); } o += tn.data.length; }
      return new DOMRect(); };
    let d = 0, dh = 0;
    // where things are, measured afresh each time (the sentence is still settling into its full size as he sets out)
    const geo = () => { const gi = box(i), u = gi.height / (em.A + em.D), line = gi.top + em.A * u, cx = gi.left + em.cx * u, top = line - em.top * u; d = em.w * u; dh = (em.top - em.foot) * u;
      const on = (k) => { const r = box(k); return { x: r.left + r.width / 2 - W / 2, y: line - em.xh * u - Hh + 1 }; };
      return { cx, top, onDot: { x: cx - W / 2, y: top - Hh + 1 }, asDot: { x: cx - W / 2, y: top + dh - Hh }, tops: [last, i + 1].filter((k, j, a) => k > i && a.indexOf(k) === j).map(on) }; };
    if (!geo().tops.length) return false;      // (no letters after the i to come in along)
    const evs = ['wheel', 'pointerdown', 'keydown', 'touchstart'], at = (ms2, fn) => introT.push(setTimeout(() => { if (introOn && el.isConnected) fn(); }, ms2)); let mark = null, anims = [];
    const done = () => { introOn = false; introEnd = null; introT.forEach(clearTimeout); introT = []; evs.forEach((ev) => removeEventListener(ev, skip, true)); anims.forEach((a) => a.cancel()); anims = []; if (mark) mark.remove(); mark = null; H.dotI(); el.classList.remove('blink'); };
    const skip = () => { if (!introOn) return; cutAt = performance.now(); done(); touring = false; hopN++; hops.forEach((a) => a.cancel()); hops = []; moving = false; quiet(0); stay(null); go(home); };      // the visitor took over: the dot in its place, and he beside the button
    introOn = true; touring = true; introEnd = () => { done(); touring = false; };      // (touring: pointing at things does not send him elsewhere meanwhile)
    evs.forEach((ev) => addEventListener(ev, skip, { capture: true, passive: true }));
    if (H.tour && H.step() < 1) at(500, () => H.stepTo(1));      // (the first time: what we do and the button come in under the sentence while he is at it, not after)
    // (Before 2026-12-06 it was put together from his ordinary hops, then drawn as one movement in some sixty poses: "make it world class", "refine the animations".)
    // A TRAMPOLINE (2026-12-06, the user, of the version before: "the pixar animation need to me way smoother", and then "It needs to look like he tramplines off
    // the fot also it feels forced can we refine it"). It felt forced because it was staged: he stopped, sank and sprang for each jump as if told to, each
    // jump had a gravity of its own, and there were beats put in to be looked at (a lean back to "see" the dot, a pleased bob). Now there is ONE rule for all of
    // it, and nothing is staged:
    //   everything falls with the same gravity, so how high a jump goes decides how long it lasts, and nothing else does;
    //   he comes in hopping and never stops: two hops along the letters, the leap onto the dot, and the hopping simply goes on there;
    //   the dot is a TRAMPOLINE. It sinks deep under him as he lands, slowing him, then throws him back up, higher each time (22px, 38, 60), and trembles
    //   after he has left it. It is tired a little more by each landing (it stands at 0.76 of itself after the first, 0.5, 0.26), and the fourth one, from the
    //   highest, puts it flat: the whole sentence dips under that one. He is in its place; he looks out, and blinks;
    //   his shape follows his speed (long when he is fast, round at the top of a jump, flat when he lands), and he leans as far as he is going across;
    //   and when he goes, the dot springs back up under him and throws him off, as it did each time before.
    // Worked out for every frame, sixty to the second. About four seconds. The prints are not laid until he has gone (pics/scrapbook.js: dotting).
    const g = geo(), A = g.asDot; if (!g.tops.length) return false;
    const S = { x: g.tops[0].x - A.x, y: g.tops[0].y - A.y }, O = g.tops[1] ? { x: g.tops[1].x - A.x, y: g.tops[1].y - A.y } : S, X0 = zone.W + 12 - A.x;      // the tops of the two letters and the window's right edge, from where he ends
    const G = 1800, D = (f) => ({ x: 0, y: -dh * f }), ph = []; let tc = 0;      // G: how fast things fall, px a second each second. D: standing on the dot, when it is f of itself tall. ph: what he is doing, in order
    const air = (from, to, up) => { const fall = Math.max(1, up + to.y - from.y), p2 = { kind: 'air', t0: tc, t1: tc + (Math.sqrt(2 * up / G) + Math.sqrt(2 * fall / G)) * 1000, from, to, v0: Math.sqrt(2 * G * up), vin: Math.sqrt(2 * G * fall) }; ph.push(p2); tc = p2.t1; return p2; };
    const stay = (kind, ms2, more) => { const p2 = Object.assign({ kind, t0: tc, t1: tc + ms2 }, more); ph.push(p2); tc = p2.t1; return p2; };
    const a1 = air({ x: X0, y: S.y }, S, 30); stay('on', 110, { at: S, vin: a1.vin });                                    // in from the right, onto the last letter
    const a2 = air(S, O, 24), seen = stay('on', 200, { at: O, vin: a2.vin });                                             // the next letter along, where he sees the dot
    const a3 = air(O, D(1), O.y + dh + 26);                                                                              // the leap onto it
    const b1 = stay('dot', 150, { ra: 1, c: 0.42, rb: 0.76 }); air(D(0.76 * 1.05), D(0.76), 22);                         // and the hopping goes on: down into it and thrown up, three times, higher each time
    const b2 = stay('dot', 150, { ra: 0.76, c: 0.24, rb: 0.5 }); air(D(0.5 * 1.05), D(0.5), 38);
    const b3 = stay('dot', 140, { ra: 0.5, c: 0.08, rb: 0.26 }), a6 = air(D(0.26 * 1.05), D(0.26), 60);
    const flat = stay('flat', 380, { ra: 0.26, vin: a6.vin }), T = tc, C0 = seen.t0 + 30, LAND = flat.t0;                 // the fourth landing puts it flat, and he settles in its place
    const lerp = (a2b, b2b, u) => a2b + (b2b - a2b) * u, cl = (u) => Math.max(0, Math.min(1, u)), outq = (u) => 1 - (1 - u) * (1 - u);
    // how tall the dot is, of itself: under him it sinks (slowing as it goes) and comes back (quickening), a little past where it will rest; left alone, it trembles and is still
    const dot = (t2) => { let s2 = 1; for (const p2 of ph) { if (t2 < p2.t0) break;
        if (p2.kind === 'dot') { const u = (t2 - p2.t0) / (p2.t1 - p2.t0), dt = t2 - p2.t1; s2 = u < 0.56 ? lerp(p2.ra, p2.c, outq(u / 0.56)) : u < 1 ? lerp(p2.c, p2.rb * 1.05, Math.pow((u - 0.56) / 0.44, 2)) : p2.rb * (1 + 0.05 * Math.exp(-dt / 80) * Math.cos(2 * Math.PI * dt / 150)); }
        else if (p2.kind === 'flat') s2 = p2.ra * (1 - outq(cl((t2 - p2.t0) / 75))); } return s2; };
    const where = (t2) => { const p2 = ph.find((p3) => t2 < p3.t1) || ph[ph.length - 1];
      if (p2.kind === 'air') { const u = cl((t2 - p2.t0) / (p2.t1 - p2.t0)), tau = Math.max(0, t2 - p2.t0) / 1000; return { p: p2, x: lerp(p2.from.x, p2.to.x, u), y: u >= 1 ? p2.to.y : p2.from.y - p2.v0 * tau + 0.5 * G * tau * tau }; }
      return p2.kind === 'on' ? { p: p2, x: p2.at.x, y: p2.at.y } : { p: p2, x: 0, y: -dh * dot(t2) }; };
    // every frame of it: where he is, and from how fast he is going, his shape and his lean (both eased over a few frames, so nothing snaps)
    const N = Math.ceil(T / (1000 / 60)), fx = [], fy = [], fb = [], fm = []; let q = 0, r = -8, was = where(0);
    for (let k = 0; k <= N; k++) { const t2 = Math.min(T, k * 1000 / 60), w = where(t2), vy = (w.y - was.y) * 60, vx = (w.x - was.x) * 60, p2 = w.p; let want2 = 0; was = w;
      if (p2.kind === 'air') want2 = -Math.min(0.1, Math.abs(vy) / 5200);                                                 // long when he is fast, round at the top
      ph.forEach((p3) => { const dt = t2 - p3.t0; if (dt < 0) return;
        if (p3.kind === 'on') { want2 += (p3.vin / 2600) * Math.min(1, dt / 40) * Math.exp(-dt / 100) * Math.cos(2 * Math.PI * dt / 280); if (t2 < p3.t1 && t2 > p3.t1 - 60) want2 += 0.06 * (1 - (p3.t1 - t2) / 60); }      // a landing on a letter: he gives, and comes back; then presses off
        else if (p3.kind === 'dot' && t2 < p3.t1) want2 += 0.1 * Math.sin(Math.PI * dt / (p3.t1 - p3.t0));               // on the trampoline: his knees, at the foot of it
        else if (p3.kind === 'flat') want2 += (p3.vin / 1550) * Math.min(1, dt / 40) * Math.exp(-dt / 105) * Math.cos(2 * Math.PI * dt / 290); });      // the last landing
      q += (want2 - q) * (k ? 0.5 : 1); r += (Math.max(-10, Math.min(10, vx / 55)) - r) * (k ? 0.22 : 1); const sd = dot(t2), end = k === N;
      fx.push({ translate: `${(end ? 0 : w.x).toFixed(2)}px 0` }); fy.push({ translate: `0 ${(end ? 0 : w.y).toFixed(2)}px` }); fb.push({ transform: `rotate(${(end ? 0 : r).toFixed(2)}deg) scale(${(1 + 0.75 * (end ? 0 : q)).toFixed(4)}, ${(1 - (end ? 0 : q)).toFixed(4)})` });
      fm.push({ scale: `${(1 + (1 - sd) * 0.5).toFixed(4)} ${Math.max(0, sd).toFixed(4)}` }); }
    const M = (x, y) => ({ scale: `${x} ${y}` }), look = (x, y) => { el.style.setProperty('--lx', `${x}px`); el.style.setProperty('--ly', `${y}px`); };
    out = true; moving = true; missing(true); el.classList.add('out'); el.classList.remove('asleep'); el.dataset.floor = ''; el.dataset.side = 'above'; body.style.rotate = ''; put(A); look(-2, 0);
    anims.push(el.animate(fx, { duration: T }), fly.animate(fy, { duration: T }), body.animate(fb, { duration: T }));
    [document.querySelector('.lead .say'), n, document.getElementById('tail')].forEach((w) => { if (w) anims.push(w.animate([{ translate: '0 0' }, { translate: '0 3px', offset: 0.2, easing: 'ease-out' }, { translate: '0 -1px', offset: 0.6, easing: 'ease-in-out' }, { translate: '0 0' }], { duration: 380, delay: LAND, easing: 'ease-out' })); });      // the sentence feels the last one
    at(seen.t0, () => look(-2, -1));                                                                                   // he sees the dot
    at(C0, () => { const q2 = geo();                                                                                   // from now it is a mark that can give under him
      mark = document.createElement('i'); Object.assign(mark.style, { position: 'absolute', left: `${(q2.cx - d / 2).toFixed(2)}px`, top: `${q2.top.toFixed(2)}px`, width: `${d.toFixed(2)}px`, height: `${dh.toFixed(2)}px`, borderRadius: '50%', background: cs.color, transformOrigin: '50% 100%', pointerEvents: 'none' });
      el.before(mark); H.undot(); const ma = mark.animate(fm, { duration: T, fill: 'forwards' }); ma.currentTime = C0; anims.push(ma); });
    at(b1.t0, () => look(0, 0)); at(LAND - 180, () => look(0, 1));                                                       // on it, he looks ahead; down, with the last one
    at(T + 60, () => look(0, 0));                                                                                      // in its place: he looks out at the visitor,
    at(T + 280, () => { el.classList.add('blink'); setTimeout(() => el.classList.remove('blink'), 130); });           // and blinks
    at(T + 760, () => { const m = mark, back = m ? m.animate([M(1.5, 0), Object.assign({ offset: 0.2, easing: 'ease-in-out' }, M(0.84, 1.24)), Object.assign({ offset: 0.5, easing: 'ease-in-out' }, M(1.07, 0.93)), Object.assign({ offset: 0.76, easing: 'ease-in-out' }, M(0.98, 1.03)), M(1, 1)], { duration: 520, delay: 70, easing: 'ease-out', fill: 'forwards' }) : null;      // off he goes: the dot springs back up under him and throws him, as it did before
      mark = null; anims = []; introOn = false; introEnd = null; introT.forEach(clearTimeout); introT = []; evs.forEach((ev) => removeEventListener(ev, skip, true)); moving = false;
      setTimeout(() => H.dotI(), 640); setTimeout(() => { if (back) back.cancel(); if (m) m.remove(); }, 820);      // (the real dot is under the mark for a moment before the mark goes: no frame without one)
      if (H.tour && H.step() < 4) { tour(true); return; }
      touring = false; if (el.isConnected && !asking) go(home, () => { if (!want && !on) speak(HI, 3200); }); });
    return true;
  }
  function tour(woke) {      // woke: he has just been the dot of our i (intro), and is standing in its place
    touring = true;
    const at = (ms, fn) => tourT.push(setTimeout(() => { if (touring && el.isConnected) fn(); }, ms));
    const over = () => { touring = false; tourT.forEach(clearTimeout); tourT = []; book.classList.remove('shown'); };
    H.onStep((n) => { if (n < 4 || !touring) return; over(); if (out) { quiet(0); stay(null); go(home); } else leave(); });      // the visitor took over
    if (woke) at(60, () => go(afterStop())); else
    at(450, () => { put(afterStop()); el.dataset.floor = ''; leave(true); });                                         // out of the logo, to the end of our sentence
    at(1350, () => H.stepTo(1));
    at(1700, () => speak(zone.W < 600 ? HI : TOUR_SAYS[0], 1700));      // (a phone: only his name. The longer words are as wide as the window there, and stand on the clients' names over the sentence)
    at(3450, () => { quiet(0); H.stepTo(2); });                                                                        // the prints are laid
    at(3950, () => { const p = L.querySelector('.sb-print'); if (!p || !p.offsetWidth) return; stay(p); go(onPrint(p), () => { if (touring) speak(TOUR_SAYS[1], 1900); }); });      // (the photographs are taken out, 2026-12-15: then he stays the full stop)
    // (on a phone the button stays closed: open, it leaves his words a strip 90px wide beside it, three lines tall, which stand on the last line of what we do)
    const booking = getComputedStyle(book).visibility !== 'hidden';      // (Book a free call is taken out, 2026-12-16: then he says nothing of it)
    at(6750, () => { const open = booking && zone.W >= 600; quiet(0); stay(null); go(home, () => { if (!touring) return; H.stepTo(3); if (open) book.classList.add('shown'); if (booking) speak(TOUR_SAYS[2], 2400); }); });
    at(10000, () => { book.classList.remove('shown'); go(home); });
    at(10350, () => { over(); H.stepTo(4); });
  }
  // Out of the logo: from where he lies in the logo, at the logo's size and on his side, in one arc to his place, growing and getting up as he comes; he lands,
  // gives a little, and opens his eyes.
  function leave(silent) {      // silent: he does not say hello when he lands (the tour says its own words)
    // (out of the logo's lower square: it is 0.62 of the logo across, its middle at 0.69 of the way across and down)
    put(homeNow()); const r = logo.getBoundingClientRect(), b = el.getBoundingClientRect();
    const px = r.left + r.width * 0.69, py = r.top + r.height * 0.69, s0 = Math.max(0.15, Math.min(1, r.width * 0.62 / W));
    const dx = px - (b.left + b.width / 2), dy = py - (b.top + b.height / 2), top = Math.min(dy, 0) - (dy < 0 ? 22 : 46), T = 900;
    out = true; moving = true; missing(true); el.classList.add('out', 'asleep'); body.style.transformOrigin = '50% 50%';
    el.dataset.side = sideFor(parseFloat(el.style.left) || home.x, null, true);      // (he is put in the full stop's place)
    el.animate([{ translate: `${dx.toFixed(1)}px 0` }, { translate: '0 0' }], { duration: T, easing: 'cubic-bezier(.3, 0, .7, 1)' });
    fly.animate([{ translate: `0 ${dy.toFixed(1)}px`, easing: 'cubic-bezier(.2, .7, .5, 1)' }, { translate: `0 ${top.toFixed(1)}px`, offset: dy < 0 ? 0.22 : 0.5, easing: 'cubic-bezier(.5, 0, .9, .6)' }, { translate: '0 0' }], { duration: T });
    body.animate([{ scale: s0 }, { scale: 1, offset: 0.72 }, { scale: 1 }], { duration: T, easing: 'ease-out' });
    setTimeout(() => { atHome(el.style.left === `${home.x.toFixed(2)}px`); body.style.transformOrigin = ''; body.animate([{ transform: 'scale(1.2, .78)' }, { transform: 'scale(.94, 1.08)', offset: 0.45 }, { transform: 'scale(1, 1)' }], { duration: 380, easing: 'ease-out' }); }, T);
    setTimeout(() => { el.classList.remove('asleep'); moving = false; }, T + 260);
    setTimeout(() => { if (!silent && !want && !on) speak(HI, 3200); }, T + 620);
  }
  // One hop, from wherever he is (in the middle of another hop, too) to p: { x, y } his left and top, tilt the angle of what he stands on, side where his words go.
  // He crouches, goes up and over as a thrown thing does (steady across; up slowing, down quickening), long in the air and leaning the way he goes, and gives as he lands.
  function go(p, then) {
    const homeward = p === home; if (homeward) p = homeNow();      // (home: the full stop, where it is now)
    const done0 = then; then = () => { if (homeward) atHome(true); if (done0) done0(); };
    if (!homeward) atHome(false);      // he sets out: the full stop is drawn again in his place
    const b = fly.getBoundingClientRect(), my = ++hopN; hops.forEach((a) => a.cancel()); hops = [];
    const x = p.x, y = p.y, dx = b.left - x, dy = b.top - y, far = Math.hypot(dx, dy);
    put(p); el.dataset.floor = p.floor || ''; body.style.rotate = p.tilt ? `${p.tilt.toFixed(1)}deg` : '';
    el.dataset.side = sideFor(x, p, homeward);
    if (far < 3 || H.reduced) { moving = false; then(); return; }
    const PRE = 50, T = Math.min(430, 190 + far * 0.27), END = 190,      /* (quicker, 2026-12-19, the user: "can we have CYimon move a little faster": about 30% less time a hop; before 80, min(620, 280 + far * .4), 260) */ D = PRE + T + END, lift = Math.min(84, 16 + far * 0.15), apex = Math.min(dy, 0) - lift;
    const k = Math.sqrt(dy - apex) / (Math.sqrt(dy - apex) + Math.sqrt(-apex)), dir = dx < 0 ? 1 : -1, lean = dir * Math.min(12, far * 0.04), a = PRE / D, l = (PRE + T) / D;
    const pose = (sx, sy, r) => `rotate(${r.toFixed(2)}deg) scale(${sx}, ${sy})`;
    moving = true; el.style.setProperty('--lx', `${dir * glance()}px`); el.style.setProperty('--ly', '0px');      // he looks where he is going
    hops = [
      el.animate([{ translate: `${dx.toFixed(1)}px 0` }, { translate: '0 0' }], { duration: T, delay: PRE, easing: 'cubic-bezier(.3, .15, .65, .9)', fill: 'backwards' }),
      fly.animate([{ translate: `0 ${dy.toFixed(1)}px`, easing: 'cubic-bezier(.5, 1, .89, 1)' }, { translate: `0 ${apex.toFixed(1)}px`, offset: k, easing: 'cubic-bezier(.11, 0, .5, 0)' }, { translate: '0 0' }], { duration: T, delay: PRE, fill: 'backwards' }),
      body.animate([
        { transform: pose(1, 1, 0) }, { transform: pose(1.14, 0.84, 0), offset: a * 0.9 }, { transform: pose(0.92, 1.12, lean), offset: a + (l - a) * 0.16 },
        { transform: pose(0.98, 1.03, lean * 0.4), offset: a + (l - a) * k }, { transform: pose(0.93, 1.1, 0), offset: l - 0.015 },
        { transform: pose(1.16, 0.82, 0), offset: l + (1 - l) * 0.3 }, { transform: pose(0.97, 1.05, 0), offset: l + (1 - l) * 0.68 }, { transform: pose(1, 1, 0) }], { duration: D, easing: 'ease-in-out' }),
    ];
    setTimeout(() => { if (my !== hopN) return; moving = false; then(); }, PRE + T + 90);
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
  // (Where the sentence is as wide as the window, a phone, there is no room after it: he stands on the full stop itself, a little to its right, clear of the last letter.)
  function afterStop() { return homeNow(); }      // (he is the full stop now: after it is in it)
  // What the pointer is over, of the things he goes to: its key, where he stands for it, and what he says there.
  function spot(e) {
    const t = e.target instanceof Element ? e.target : null, x = e.clientX, y = e.clientY, inside = (r, m) => r.width > 0 && x >= r.left - m && x <= r.right + m && y >= r.top - m && y <= r.bottom + m;
    if (!t || !zone) return null;
    if (t.closest('.dot')) return { key: 'me' };
    const a = t.closest('.nav .pages a');
    if (a) return { key: a, say: SAYS[a.getAttribute('href')], at: () => { const r = R(a); return zone.side ? { x: r.right + 9, y: r.top + r.height / 2 - Hh / 2 } : { x: r.left + r.width / 2 - W / 2, y: r.top - Hh + 5, side: 'above' }; } };
    if (t.closest('.nav .mark')) return { key: 'mark', say: SAYS.mark, at: () => { const r = R('.nav .mark'); return { x: r.right + 9, y: r.top + r.height / 2 - Hh / 2 }; } };
    if (t.closest('#book') && getComputedStyle(book).visibility !== 'hidden') return { key: 'book', say: SAYS.book, at: () => { const r = R(book); return { x: r.right + 9, y: r.bottom - Hh }; } };      // (the button opens to both sides: clear of it)
    const p = t.closest('.sb-print'); if (p) return { key: p, say: about(p), at: () => onPrint(p) };
    if (t.closest('#tail, .say, .name')) return null;      // (he is the sentence's full stop: pointing at it, he stays where he is)      // (index.html: POSTER. The sentence is as wide as the page there: a pointer crossing the page is not pointing at it, and he does not leap its whole width each time. The user, 2026-12-05: "Its really glitchy btw")
    const tr = document.querySelector('#trust > span'), cue = document.querySelector('.cue.up');      // (these two cannot be pointed at themselves: by where they stand)
    if (tr && inside(R('#trust'), 4)) return { key: 'trust', say: SAYS.trust, at: () => { const r = R(tr); return { x: r.right - W + 2, y: r.top - Hh + 4, side: 'above' }; } };      // (his words over him: beside him are the logos)
    if (cue && inside(R(cue), 8)) return { key: 'cue', say: SAYS.cue, at: () => { const r = R(cue); return { x: r.right + 7, y: r.bottom - Hh - 1 }; } };
    return null;
  }
  // The pointer is over s now (or nothing): he waits a tenth of a second (a pointer crossing the menu is not pointing at all of it), then goes; left with nothing,
  // he keeps his place a while and then goes back beside Book.
  function aim(s) {
    if (asking || touring || (s ? s.key : null) === (want ? want.key : null)) return;      // (with the questions open he stays where he is; and while he is showing the visitor round)
    want = s; clearTimeout(dwell); clearTimeout(idle);
    if (!s) { quiet(500); idle = setTimeout(() => { if (asking) return; stay(null); go(home); }, 1000); return; }
    if (s.key === 'me') { speak(OFFER, 0); return; }      // pointed at himself: he stays where he is, and says to press him
    dwell = setTimeout(() => { if (want !== s || asking || s.key.isConnected === false) return; quiet(0); stay(s.key); go(s.at(), () => { if (want === s && s.say) speak(s.say, 0); }); }, 70);
  }
  function speak(words, ms, aside) {      // aside: said to himself
    clearTimeout(hush); say.textContent = words; say.className = `dot-say ${el.dataset.side === 'above' || el.dataset.side === 'below' ? el.dataset.side : ''} ${aside ? 'muse' : ''}`;
    say.style.maxWidth = '';
    if (el.dataset.side === 'above' || el.dataset.side === 'below') { const x = parseFloat(el.style.left) || 0, lo = Math.max(zone.edge, +el.dataset.floor || 0); say.style.maxWidth = `${Math.min(176, zone.W - zone.edge - lo)}px`;      // over him: inside the window, and right of the button if he is beside it
      const w = say.offsetWidth, al = Math.max(lo - x, Math.min(-10, zone.W - zone.edge - x - w)); say.style.setProperty('--al', `${al}px`); say.style.setProperty('--tail', `${Math.round(W / 2 - al - 4)}px`); }
    say.classList.add('on'); if (ms) quiet(ms);
  }
  function quiet(ms) { clearTimeout(hush); const off = () => { say.classList.remove('on'); }; if (ms) hush = setTimeout(off, ms); else off(); }
  // Left alone: half a minute with nothing pointed at, pressed, typed or scrolled, and then every half minute, he says one of MUSES to himself, looking up.
  function musing() {
    ['pointermove', 'pointerdown', 'keydown', 'wheel', 'touchstart'].forEach((ev) => addEventListener(ev, () => { stirred = performance.now(); }, { passive: true, capture: true }));
    setInterval(() => { const now = performance.now();
      // WHEREVER THE POINTER WAS LEFT (2026-12-05, the user, twice: "wheres the CYimon ponders", "Wheres the afk Cyimon questions"). Until then he only did this with
      // the pointer resting on bare paper: left on our sentence, a name, a photograph, Book, the menu, Trusted By or himself (most of the middle of the page, with
      // the larger sentence and photographs), he was "pointed at something" for ever and never said one. Now half a minute of nothing is half a minute of
      // nothing: he says it from where he stands, in place of what he was saying there, and that comes back after (s: what the pointer is still resting on).
      const s = want;
      if (!awake() || asking || moving || touring || el.classList.contains('asleep') || (say.classList.contains('on') && !s) || now - stirred < 30000 || now - mused < 30000) return;
      mused = now; el.style.setProperty('--lx', '0px'); el.style.setProperty('--ly', '-1px'); speak(MUSES[museN++ % MUSES.length], 5200, true);
      setTimeout(() => { el.style.setProperty('--ly', '0px'); const back = s && (s.key === 'me' ? OFFER : s.say);
        if (back && want === s && !asking && !moving && !say.classList.contains('on')) setTimeout(() => { if (want === s && !asking && !moving && !say.classList.contains('on')) speak(back, 0); }, 500); }, 5200); }, 2000);
  }
  // Pressed: the questions. A slip in the page itself (not this layer, which a screen reader does not see), opened beside him, growing upward from his foot.
  function questions() {
    faq = document.createElement('div'); faq.className = 'cy-faq'; faq.id = 'cy-faq'; faq.hidden = true; faq.setAttribute('role', 'dialog'); faq.setAttribute('aria-label', 'Questions, answered by CYimon');
    faq.innerHTML = `<div class="cy-faq-top"><b>Ask CYimon</b><button type="button" class="cy-faq-x" aria-label="Close the questions">×</button></div>`
      + FAQ.map(([q, a], i) => `<div class="cy-faq-q"><button type="button" aria-expanded="false" aria-controls="cy-faq-a${i}"><span>${q}</span><i aria-hidden="true"></i></button><p id="cy-faq-a${i}" hidden>${a}</p></div>`).join('')
      + `<p class="cy-faq-more">Need more help? <a href="${book.href}" target="_blank" rel="noopener">Book a free call<span class="arw ne">→</span></a> or <a href="/contact">write to us</a>. We reply within 1 business day.</p>`;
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
    if (!faq || !zone || el.classList.contains('asleep') || performance.now() - cutAt < 500) return;      // (not by the press that ended his way in: intro)
    asking = true; quiet(0); clearTimeout(dwell); clearTimeout(idle); want = null; stirred = performance.now();
    const b = fly.getBoundingClientRect(), small = zone.W < 600, w = small ? zone.W - 24 : 304; let x = b.right + 14;
    // (?focus: beside the button he stands under the end of our sentence, which is larger there, and of what we do: the questions open clear of both, over the photograph instead)
    const words = zone.wheel.x + zone.wheel.w; if (document.documentElement.classList.contains('focus') && !small && b.left < words && x < words + 12 && words + 12 + w <= zone.W - 16) x = words + 12;
    if (x + w > zone.W - 16) x = b.left - 14 - w;
    const foot = small ? Math.max(12, zone.H - b.top + 10) : Math.max(16, Math.min(zone.H - 120, zone.H - b.bottom - 8));
    faq.style.width = `${w}px`; faq.style.left = `${small ? 12 : Math.max(16, Math.min(zone.W - 16 - w, x))}px`; faq.style.bottom = `${Math.round(foot)}px`; faq.style.maxHeight = `${Math.round(zone.H - foot - 16)}px`;
    faq.querySelectorAll('.cy-faq-q > button').forEach((o) => { o.setAttribute('aria-expanded', 'false'); o.nextElementSibling.hidden = true; });
    faq.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => { faq.classList.add('on'); const first = faq.querySelector('.cy-faq-q > button'); if (first) first.focus({ preventScroll: true }); }));
  }
  function shut() {
    if (!asking) return; asking = false; faq.classList.remove('on'); setTimeout(() => { if (!asking) faq.hidden = true; }, 220); stirred = performance.now();
    clearTimeout(idle); if (on) idle = setTimeout(() => { if (asking || want) return; stay(null); go(home); }, 1000);      // (and back beside Book, if he was pressed somewhere else)
  }
  const awake = () => out && !L.classList.contains('away') && document.visibilityState === 'visible';
  function blinking() { let n = 0; (function next() { setTimeout(() => { if (awake()) { el.classList.add('blink'); setTimeout(() => el.classList.remove('blink'), 110); } next(); }, 2600 + (n++ * 1733) % 3400); })(); }
  // a mouse: his eyes go towards the pointer (two pixels to a side, one up or down), and he goes to what it is over
  function watching() {
    let ev = null, asked = false;
    addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; ev = e; if (asked) return; asked = true;
      requestAnimationFrame(() => { asked = false; if (!awake() || el.classList.contains('asleep')) return;
        if (!moving) { const b = fly.getBoundingClientRect(), dx = ev.clientX - (b.left + b.width / 2), dy = ev.clientY - (b.top + b.height / 2);
          const g = glance(); el.style.setProperty('--lx', `${Math.abs(dx) < 30 ? 0 : dx > 0 ? g : -g}px`); el.style.setProperty('--ly', `${Math.abs(dy) < 40 ? 0 : dy > 0 ? Math.ceil(g / 2) : -Math.ceil(g / 2)}px`); }
        aim(spot(ev)); }); }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => { if (awake()) aim(null); });
  }
})();
