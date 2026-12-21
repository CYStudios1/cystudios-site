// The home page's backdrop (2026-12-20): our nine sites, printed in squares in each client's own colour, laid on a strict grid on a table that recedes behind our own line,
// an aisle up the middle under the wheel of names. It is laid into our paper (the layer behind our own line), so it goes when a client's site comes up. Only the wheel and the
// pointer move it. (Chosen from four prototypes; ?cell=round for rounded squares, ?cell=dot for dots, ?ink=soft for the colours pulled towards sepia.)
(() => {
  const H = window.CYHome; if (!H || !H.wheel) return;
  const q = new URLSearchParams(location.search);
  const css = document.createElement('style');
  css.textContent = `
  .bgx { position: absolute; inset: 0; overflow: hidden; pointer-events: none; mix-blend-mode: multiply; }
  .bgx img, .bgx canvas { display: block; }
  .bgx-b1 { opacity: .4; -webkit-mask-image: linear-gradient(to bottom, transparent 30%, #000 62%); mask-image: linear-gradient(to bottom, transparent 30%, #000 62%); }
  .bgx-b1 { animation: bgx-in .9s ease-out both; }      /* the table comes up softly, on the first visit or coming back */
  @keyframes bgx-in { from { opacity: 0; } }
  .bgx-b1 .stage { position: absolute; inset: 0; perspective: 900px; perspective-origin: 50% 38%; }
  .bgx-b1 .plane { position: absolute; left: 50%; transform-style: preserve-3d; transform-origin: 50% 0; }
  .bgx-b1 .plane img { position: absolute; object-fit: cover; object-position: top; }      /* a photo print: a hairline edge, a little lift off the table */
  .bgx-b1 .plane canvas { position: absolute; box-shadow: 0 0 0 1px rgba(38, 31, 37, .05); background: rgba(255, 255, 255, .25); }`;
  document.head.append(css);

  // ---------- what there is to show
  const wh = () => H.wheel();
  const clientsOnWheel = () => wh().list;      // in wheel order, our own line among them
  const film = (e) => e.file ? `assets/clips/${e.file}.jpg` : 'assets/family/family.jpg';
  const load = (src) => new Promise((ok) => { const im = new Image(); im.decoding = 'async'; im.onload = () => ok(im); im.onerror = () => ok(null); im.src = src; });
  const host = () => document.querySelector('.layer.paper');
  // the wheel, in names from our own line (continuous: it keeps counting as it goes round), and the pointer, -1 to 1 either way, eased
  const turn = () => { const w = wh(); return w.at - w.us; };
  const ptr = { x: 0, y: 0, tx: 0, ty: 0, px: -1, py: -1 };
  addEventListener('pointermove', (e) => { ptr.tx = e.clientX / innerWidth * 2 - 1; ptr.ty = e.clientY / innerHeight * 2 - 1; ptr.px = e.clientX; ptr.py = e.clientY; }, { passive: true });
  const ease = (k = 0.08) => { ptr.x += (ptr.tx - ptr.x) * k; ptr.y += (ptr.ty - ptr.y) * k; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const el = (tag, cls) => { const n = document.createElement(tag); if (cls) n.className = cls; return n; };
  const loop = (fn) => { let id = 0, last = performance.now(); const f = (now) => { const dt = Math.min(0.05, (now - last) / 1000); last = now; fn(dt); id = requestAnimationFrame(f); }; id = requestAnimationFrame(f); return () => cancelAnimationFrame(id); };


  const plates = new Map();
  const soften = (hex, k = 0.08) => { const n = parseInt(hex.slice(1), 16), m = (c, p) => Math.round(c + (p - c) * k); return `rgb(${m(n >> 16 & 255, 250)}, ${m(n >> 8 & 255, 247)}, ${m(n & 255, 242)})`; };      // a little of the paper in the ink
  function plate(src, ink, cssW, dot = 3.6, shape = 'dot') {      // shape 'square': square cells on a straight grid, each square as big as the picture is dark there (2026-12-20, the user: "not with dots but with squares")
    const key = `${src}|${ink}|${Math.round(cssW)}|${shape}`; if (plates.has(key)) return plates.get(key);
    const job = load(src).then((im) => {
      if (!im) return null;
      const dpr = Math.min(2, devicePixelRatio || 1), W = Math.round(Math.min(640, cssW * dpr)), pitch = dot * W / cssW, ar = im.naturalHeight / im.naturalWidth, Hh = Math.round(W * ar);
      const sw = Math.ceil(W / pitch * 1.5), sh = Math.ceil(Hh / pitch * 1.5), sm = el('canvas'); sm.width = sw; sm.height = sh;
      const sc = sm.getContext('2d', { willReadFrequently: true }); sc.drawImage(im, 0, 0, sw, sh); const px = sc.getImageData(0, 0, sw, sh).data;
      const c = el('canvas'); c.width = W; c.height = Hh; const g = c.getContext('2d'); g.fillStyle = soften(ink);
      const sq = shape === 'square' || shape === 'round', A = sq ? 0 : Math.PI / 4, ca = Math.cos(A), sa = Math.sin(A), span = Math.hypot(W, Hh) / pitch / 2 + 2, cx = W / 2, cy = Hh / 2;
      for (let u = -span; u <= span; u++) for (let v = -span; v <= span; v++) {
        const x = cx + (u * ca - v * sa) * pitch, y = cy + (u * sa + v * ca) * pitch; if (x < 0 || y < 0 || x >= W || y >= Hh) continue;
        const i = (Math.floor(y / Hh * sh) * sw + Math.floor(x / W * sw)) * 4, L = (0.3 * px[i] + 0.59 * px[i + 1] + 0.11 * px[i + 2]) / 255;
        const r = pitch * 0.5 * Math.sqrt(Math.max(0, 1 - L)); if (r < 0.3) continue;
        if (sq) { const h = r * 0.9; if (shape === 'round') { g.beginPath(); g.roundRect(x - h, y - h, h * 2, h * 2, h * 0.45); g.fill(); } else g.fillRect(x - h, y - h, h * 2, h * 2); continue; }      // 'round': the corners rounded like the logo's squares      // a square of the same ink as the dot would have (0.9: the square holds more ink than its circle)
        g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
      }
      return new Promise((ok) => c.toBlob((b) => ok(b ? URL.createObjectURL(b) : null)));
    });
    plates.set(key, job); return job;
  }
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  function table1(root) {
    const box = el('div', 'bgx bgx-b1'), stage = el('div', 'stage'), plane = el('div', 'plane'); stage.append(plane); box.append(stage); root.append(box);
    let dead = false, built = 0, period = 1;
    // dots again (the user, 2026-12-20: "i kind of liked how it looked with the dots actually"), each site's own colour pulled halfway to a faded sepia, so the colour is there but quiet
    const SEPIA = '#8A6A4F', mixHex = (a, b, t) => { const x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16), m = (s) => Math.round((x >> s & 255) + ((y >> s & 255) - (x >> s & 255)) * t); return `#${((m(16) << 16) | (m(8) << 8) | m(0)).toString(16).padStart(6, '0')}`; };
    let prints = [];
    const read = () => (prints = clientsOnWheel().filter((e) => e.file).map((e) => ({ src: film(e), ink: mixHex(e.tint || '#5F48DA', SEPIA, q.get('ink') === 'soft' ? 0.5 : 0) })));      // each client's own colour, full (the user, 2026-12-20: "i like this version"); ?ink=soft pulls it halfway to sepia
    const lay = () => {
      if (!read().length) { if (!dead) setTimeout(lay, 150); return; }      // the wheel may not have its names yet when the page first loads: wait for them (2026-12-20: "on the load it doesn't come in")
      const mine = ++built, W = innerWidth, Hh = innerHeight, tallW = Hh > W * 1.2;
      const side = tallW ? 2 : 3, PW = W * 2.2, aisle = W * (tallW ? 0.16 : 0.18), g = W * (tallW ? 0.035 : 0.022);
      const pw = (PW - aisle - g * 2 * (side - 1)) / (side * 2), ph = pw * 0.66, rowH = ph + g, rows = Math.ceil(Hh * 5 / rowH);
      period = rowH * 9 / gcd(9, side * 2);      // the grid repeats itself every this far (the nine prints, row after row)
      box.classList.toggle('tall', tallW); plane.replaceChildren(); plane.style.width = `${PW}px`; plane.style.height = `${rows * rowH}px`; plane.style.marginLeft = `${-PW / 2}px`;
      let k = 0;
      for (let r = 0; r < rows; r++) for (let c = 0; c < side * 2; c++) {
        const x = c < side ? c * (pw + g) : PW - (side * 2 - c) * (pw + g) + g, y = r * rowH, pr = prints[k++ % prints.length];
        plate(pr.src, pr.ink, pw, tallW ? 4 : 4.5, ['dot', 'round'].includes(q.get('cell')) ? q.get('cell') : 'square').then((url) => {      // squares (the user, 2026-12-20: "can we use squares and also corner rounded squares"; ?cell=round for rounded squares, ?cell=dot for the dots); develop(src, pw, ph) gives the film-camera print instead
          if (!url || dead || mine !== built) return;
          const im = el('img'); im.alt = ''; im.src = url; im.style.cssText = `left:${x}px;top:${y}px;width:${pw}px;height:${ph}px`; plane.append(im);
        });
      }
    };
    lay(); let rt = 0; const rs = () => { clearTimeout(rt); rt = setTimeout(lay, 200); }; addEventListener('resize', rs);
    const stop = loop(() => {
      ease(0.05); const slide = (((turn() * innerHeight * 0.6) % period) + period) % period;      // the wheel slides the table, wrapping by one repeat of the grid: wherever the wheel is (it can start on any line), the table is under it (2026-12-20, the user: "on the load it doesn't come in")
      stage.style.perspective = `${(1.25 * Math.max(innerWidth, innerHeight)).toFixed(0)}px`; plane.style.top = `${innerHeight * 0.38}px`;
      plane.style.transform = `rotateX(${(72 + ptr.y * 1).toFixed(3)}deg) rotateZ(${(ptr.x * -0.5).toFixed(3)}deg) translateY(${(-slide - innerHeight * 0.2).toFixed(1)}px)`;
    });
    return () => { dead = true; stop(); removeEventListener('resize', rs); box.remove(); };
  }


  const go = () => { const root = host(); if (root) table1(root); };
  if (host()) go(); else addEventListener('load', go);
})();
