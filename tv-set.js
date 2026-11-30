// PROTOTYPE ONLY (2026-11-29): the walnut set that stands behind the wheel on tv-set.html.
// The user: "can we try an exploration of removing the line of photos. and replacing it with a hyperrealistic 3d retro tv like the ones in the screenshots behind the
// scroll wheel in the homepage? and in the tv we will be playing clips". Of three sets written up (walnut, indigo, set yellow) they picked "1, walnut".
// Our own model, built here in code: none of the reference screenshots is used or traced (they are stock pictures). A walnut cabinet on four splayed legs, a cream front
// with the glass in a brass ring, our five-petal logo under it in brass as the maker's badge, and chrome aerials of two lengths on a dome at the right.
// (The first set, with a row of knobs and a speaker cloth under a smaller glass and the aerials in the middle, is kept in before-bigger-tv-set.js.)
// The page tells it what to show through window.TVSTATE and reads where its glass is on the page from window.TVSET.rect.
// The glass shows the film of the client on the line as THEN: the TV look's --then (colour 80%, contrast .88, brightness 1.04, sepia .08), nothing darker than our ink
// and nothing brighter than our page, our grain at .3 moving twelve times a second, and the tube's own scanlines, curve and soft focus. Between channels, snow.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import { HorizontalBlurShader } from 'three/addons/shaders/HorizontalBlurShader.js';
import { VerticalBlurShader } from 'three/addons/shaders/VerticalBlurShader.js';

// ---------- sizes, in heights of the glass (the page makes the glass S px tall)
// The glass takes the window's own shape (2026-11-30, the user: "is it possible to have the TV always fit the dimensions of the website screen? so increase the width if
// needed?"): as wide for its height as the window is, so the screen on the set is the website's screen made small (the films show whole, and a site grows out of it to the
// window only larger). Never narrower than the 4 by 3 it was (a phone or a tall window keeps that set), nor wider than 2.2 to 1. The page asks for it (TVSTATE.box.gw),
// and the cabinet is built round it. (Always 4 by 3 before: before-widetv-tv-set.js.)
let GW = 1.34; const GH = 1, GR = 0.15, BULGE = 0.055, GW_MIN = 1.34, GW_MAX = 2.2;      // the glass: round-cornered, bulging a little, as a tube does
// The glass takes nearly the whole front (2026-11-29, the user: "I would like the actual screen to be bigger if possible and if needed removing these details to create
// that extra space"): the row of knobs and the speaker cloth are gone and the cream round the glass is narrower, so the set is shorter and its glass can be larger on the page.
const SIDE = 0.09, TOP = 0.09, BOT = 0.14;                                          // the cream front round the glass (a little more under it, for our badge)
const PH = TOP + GH + BOT, T = 0.11, OH = PH + 2 * T, D = 1.45, FRONT = 0.05;      // the walnut: its thickness, the box outside, how deep, how far it stands proud of the front
let PW = 0, OW = 0; const sizeTo = (gw) => { GW = gw; PW = GW + 2 * SIDE; OW = PW + 2 * T; }; sizeTo(GW);      // the cream front and the box outside, as wide as the glass
const GLOW = 0.34;      // how far the light of the screen reaches past the glass
const GLASS_Y = PH / 2 - TOP - GH / 2, BADGE_Y = GLASS_Y - GH / 2 - 0.03 - (BOT - 0.03) / 2;
const LEG = 0.26, SPLAY = 0.13, LEAN = 0.09;      // shorter legs since 2026-11-29 (the user: "can we have the legs be shorter please"; 0.4 before: before-rollfoot-tv-set.js)
const FOV = 20, PITCH = 0.075, YAW = 0.17;                                          // a long lens, a little above it, the set turned a little so its side shows

const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), smooth = (v) => v * v * (3 - 2 * v);

// ---------- the finish (TRIAL, 2026-11-30, the user: "Do you think we can make the TV's colours to be a little less prominent? can we explore 3 other colour options that are
// maybe darker varieties"). Each is the wood's three tones (written as the wood's shader takes them), how strong its streaks are and its surface; the enamel of the front;
// and the metal of the ring, the badge and the shoes. The page picks one (data-finish on the page, from ?finish=; brand.js); walnut is the set as it was.
const FINISHES = {
  walnut: { light: [.47, .31, .20], body: [.33, .205, .13], dark: [.17, .10, .065], streak: .45, tint: '#EDE6DE', coat: .45, coatRough: .34, env: .7, bump: .25,
            front: '#E7DCC6', metal: '#BE9C66', metalRough: .42, metalEnv: .85 },
  // dark walnut: the same wood, a few shades deeper and less orange, as a set darkens over the years; the brass gone to bronze, the enamel a little greyer
  dark:   { light: [.38, .27, .195], body: [.265, .18, .125], dark: [.135, .09, .065], streak: .4, tint: '#E6E2DE', coat: .45, coatRough: .34, env: .65, bump: .25,
            front: '#DCD3C3', metal: '#A2865A', metalRough: .5, metalEnv: .75 },
  // smoked oak: grey-brown, with almost no colour of its own, its open grain oiled rather than glossed; the metal pewter, the enamel stone
  smoked: { light: [.40, .365, .33], body: [.30, .27, .245], dark: [.155, .14, .13], streak: .5, tint: '#ECEAE7', coat: .25, coatRough: .5, env: .6, bump: .35,
            front: '#D7D1C7', metal: '#A39C90', metalRough: .44, metalEnv: .8 },
  // ink lacquer: our ink (#261F25), a near-black with its plum cast, lacquered over the wood so its grain only just shows; the brass dark, the enamel warm grey
  ink:    { light: [.245, .205, .235], body: [.19, .16, .18], dark: [.12, .10, .115], streak: .22, tint: '#FFFFFF', coat: .75, coatRough: .2, env: .75, bump: .1,
            front: '#CFC7BC', metal: '#9C8560', metalRough: .44, metalEnv: .8 },
};
const finishOf = () => FINISHES[document.documentElement.dataset.finish] || FINISHES.walnut;

const start = () => {
  if (!document.documentElement.classList.contains('tv-set')) return;
  if (!window.TVSTATE) { requestAnimationFrame(start); return; }
  try { build(); } catch (e) { console.warn('tv set:', e); if (window.TVSET_FAIL) window.TVSET_FAIL(); }
};      // (started at the end of this file, once everything in it is defined)

// a rounded rectangle about the middle
function rr(w, h, r, into) {
  const s = into || new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
  s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
}
function ring(ow, oh, or, iw, ih, ir) { const s = rr(ow, oh, or); s.holes.push(rr(iw, ih, ir, new THREE.Path())); return s; }
// The grain round the sleeve (2026-11-30, the user's close-up of the set's bottom-left corner): u runs round the loop of the sleeve, as the veneer of a bent-wood cabinet
// runs round it, so the grain turns every corner unbroken (a mitre was faked before, by turning the front's grain on the sides, and it broke into smears on the rounded
// corners: before-gap-tv-set.js). v runs across it: in from the outer edge over the front, back along the outside, and into the opening. The way round is made a
// whole number of the wood's tiles, so the grain meets itself unseen where the foot meets its left corner (a point the outline has: the outline's own start).
// (a, b, r: the outer edge's half width, half height and corner.)
function loopUV(a, b, r, zShift, capW, tile) {
  const ax = a - r, by = b - r, P = 4 * ax + 4 * by + 2 * Math.PI * r, k = Math.max(1, Math.round(P * tile)) / (P * tile);
  const along = (x, y) => ax + round0(x, y);      // how far round the loop, from where the foot meets its left corner, going right
  const round0 = (x, y) => {      // (from the middle of the foot)
    if (Math.abs(x) <= ax) return y < 0 ? x : 2 * ax + Math.PI * r + 2 * by - x;
    if (Math.abs(y) <= by) return x > 0 ? ax + Math.PI * r / 2 + y + by : 3 * ax + 1.5 * Math.PI * r + 3 * by - y;
    const sx = Math.sign(x), sy = Math.sign(y); let t = Math.atan2(y - sy * by, x - sx * ax);
    if (sx > 0 && sy < 0) return ax + r * (t + Math.PI / 2);
    if (sx > 0) return ax + Math.PI * r / 2 + 2 * by + r * t;
    if (sy > 0) return 3 * ax + Math.PI * r + 2 * by + r * (t - Math.PI / 2);
    if (t < 0) t += 2 * Math.PI; return 3 * ax + 1.5 * Math.PI * r + 4 * by + r * (t - Math.PI);
  };
  const sd = (x, y) => { const qx = Math.abs(x) - a + r, qy = Math.abs(y) - b + r; return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r; };      // how far outside the outer edge
  const pt = (v, i) => [v[i * 3], v[i * 3 + 1], v[i * 3 + 2] + zShift];
  const round = (us) => (Math.max(...us) - Math.min(...us) > P / 2 ? us.map((u) => (u < P / 2 ? u + P : u)) : us);      // a face across the middle of the foot: all on one side of it
  return {
    generateTopUV(g, v, ia, ib, ic) {      // the front of the frame (and its back): in from the outer edge
      const ps = [ia, ib, ic].map((i) => pt(v, i)), us = round(ps.map(([x, y]) => along(x, y))), front = ps[0][2] > FRONT - D / 2;
      return ps.map(([x, y], j) => new THREE.Vector2(us[j] * k, front ? -sd(x, y) : sd(x, y) - D));
    },
    generateSideWallUV(g, v, ia, ib, ic, id) {      // the outside, back from the front's edge; the opening, in from the front's inner edge
      const ps = [ia, ib, ic, id].map((i) => pt(v, i)), us = round(ps.map(([x, y]) => along(x, y)));
      const outer = ps.reduce((m, [x, y]) => m + sd(x, y), 0) / 4 > -capW / 2;
      return ps.map(([, , z], j) => new THREE.Vector2(us[j] * k, outer ? z - FRONT : capW + FRONT - z));
    },
  };
}

// ---------- the walnut, drawn once on the graphics card: rings warped by slow noise, darker late wood, fine streaks along the grain, and pores. It tiles.
const WOOD = /* glsl */`
varying vec2 vUv;
uniform vec3 cLight, cBody, cDark; uniform float streakK;
float hash(vec2 p) { p = fract(p * vec2(443.897, 441.423)); p += dot(p, p.yx + 19.19); return fract((p.x + p.y) * p.x); }
float vnoise(vec2 x, vec2 P) {
  vec2 i = floor(x), f = fract(x), u = f * f * (3. - 2. * f);
  float a = hash(mod(i, P)), b = hash(mod(i + vec2(1., 0.), P)), c = hash(mod(i + vec2(0., 1.), P)), d = hash(mod(i + vec2(1., 1.), P));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float fbm(vec2 x, vec2 P) { float s = 0., a = .5; for (int k = 0; k < 5; k++) { s += a * vnoise(x, P); x *= 2.; P *= 2.; a *= .5; } return s; }
vec3 lin(vec3 c) { return pow(c, vec3(2.2)); }
void main() {
  vec2 uv = vUv;
  float warp = fbm(uv * vec2(1., 2.), vec2(1., 2.)) - .5, wav = fbm(uv * vec2(2., 5.), vec2(2., 5.)) - .5;
  float ring = fract(uv.y * 12. + warp * 6. + wav * 1.6);      // walnut: wide, wavy figure
  float late = smoothstep(.55, .85, ring) * (1. - smoothstep(.9, 1., ring));
  float streak = fbm(uv * vec2(4., 200.) + vec2(warp * 5., wav * 40.), vec2(4., 200.)), figure = fbm(uv * vec2(1., 4.), vec2(1., 4.)), fleck = fbm(uv * vec2(12., 60.), vec2(12., 60.));
  float pore = smoothstep(.76, .84, vnoise(uv * vec2(60., 600.), vec2(60., 600.)));
  vec3 light = lin(cLight), body = lin(cBody), dark = lin(cDark);      // (the finish's; walnut's were these numbers before)
  vec3 col = mix(body, light, smoothstep(.35, .7, figure) * .8);
  col = mix(col, dark, clamp(late * .5 + (streak - .5) * streakK + (fleck - .5) * .2, 0., 1.));
  col *= 1. - pore * .3;
#if WHICH == 0
  gl_FragColor = vec4(col, 1.);
#else
  gl_FragColor = vec4(1. - pore * .8 - late * .2, .36 + late * .1 + pore * .3, 0., 1.);      // red: height, for the bump (pores and late wood sink a little); green: roughness
#endif
}`;
function woodMaps(renderer) {
  const N = 1024, sc = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
  sc.add(quad);
  const rt = (colorSpace) => {
    const t = new THREE.WebGLRenderTarget(N, N, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, colorSpace });
    t.texture.anisotropy = renderer.capabilities.getMaxAnisotropy(); return t;
  };
  const out = [rt(THREE.SRGBColorSpace), rt(THREE.NoColorSpace)];
  const uni = { cLight: { value: new THREE.Vector3() }, cBody: { value: new THREE.Vector3() }, cDark: { value: new THREE.Vector3() }, streakK: { value: .45 } };
  const mats = [0, 1].map((which) => new THREE.ShaderMaterial({ defines: { WHICH: which }, uniforms: uni, vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: WOOD, depthTest: false, depthWrite: false }));
  const paint = (f) => {      // the wood in a finish's tones: painted at the start, and again when the finish changes
    uni.cLight.value.fromArray(f.light); uni.cBody.value.fromArray(f.body); uni.cDark.value.fromArray(f.dark); uni.streakK.value = f.streak;
    out.forEach((t, which) => { quad.material = mats[which]; renderer.setRenderTarget(t); renderer.render(sc, cam); });
    renderer.setRenderTarget(null);
  };
  return { colour: out[0].texture, detail: out[1].texture, paint };
}

// ---------- the cream front, printed: a faint mottle in the enamel, and shade where it meets the wood
function frontTexture(renderer) {
  const cw = 1600, ch = Math.round(cw * PH / PW), c = document.createElement('canvas'); c.width = cw; c.height = ch;
  const x = c.getContext('2d'), X = (u) => (u + PW / 2) / PW * cw, Y = (v) => (PH / 2 - v) / PH * ch, L = (d) => d / PW * cw;
  const base = finishOf().front; x.fillStyle = base; x.fillRect(0, 0, cw, ch);      // (the finish's enamel: #E7DCC6, as it was, for walnut)
  for (let i = 0; i < 26000; i++) { x.fillStyle = Math.random() < 0.5 ? 'rgba(255, 252, 245, .05)' : 'rgba(90, 66, 44, .035)'; const r = Math.random() * 2 + 0.5; x.fillRect(Math.random() * cw, Math.random() * ch, r, r); }
  const edge = L(0.07);
  [[0, 0, 0, edge], [0, ch, 0, ch - edge], [0, 0, edge, 0], [cw, 0, cw - edge, 0]].forEach(([x0, y0, x1, y1]) => {
    const g = x.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, 'rgba(48, 30, 18, .34)'); g.addColorStop(1, 'rgba(48, 30, 18, 0)'); x.fillStyle = g; x.fillRect(0, 0, cw, ch);
  });
  // a soft shadow round the glass, as the ring sits on the front
  x.save(); x.shadowColor = 'rgba(40, 26, 16, .35)'; x.shadowBlur = L(0.03); x.fillStyle = base;
  x.beginPath(); x.roundRect(X(-GW / 2 - 0.03), Y(GLASS_Y + GH / 2 + 0.03), L(GW + 0.06), L(GH + 0.06), L(GR + 0.03)); x.fill(); x.restore();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy(); return t;
}
// the soft shadow on the floor under the set
function blotTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  [[0, 1], [0.15, 0.78], [0.3, 0.5], [0.45, 0.27], [0.6, 0.12], [0.75, 0.04], [1, 0]].forEach(([at, a]) => g.addColorStop(at, `rgba(255,255,255,${a})`)); x.fillStyle = g; x.fillRect(0, 0, 256, 256);      // nearly a gaussian
  return new THREE.CanvasTexture(c);
}
// the light of the screen: soft, just outside the glass, none on the picture
function glowTexture() {
  const w = 512, h = Math.round(w * (GH + 2 * GLOW) / (GW + 2 * GLOW)), c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'), k = w / (GW + 2 * GLOW);
  x.filter = `blur(${Math.round(0.07 * k)}px)`; x.fillStyle = '#fff'; x.beginPath(); x.roundRect(GLOW * k, GLOW * k, GW * k, GH * k, GR * k); x.fill(); x.filter = 'none';
  x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.roundRect((GLOW + 0.01) * k, (GLOW + 0.01) * k, (GW - 0.02) * k, (GH - 0.02) * k, (GR - 0.01) * k); x.fill();
  return new THREE.CanvasTexture(c);
}
// the glass's own shape, for its reflections
function glassMask() {
  const w = 1024, h = Math.round(w * GH / GW), c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
  x.fillStyle = '#000'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.beginPath(); x.roundRect(0, 0, w, h, GR / GW * w); x.fill();
  return new THREE.CanvasTexture(c);
}

// ---------- the picture on the glass
const PICTURE = /* glsl */`
uniform sampler2D map; uniform float hasMap; uniform vec2 sc, of, px;
uniform float time, snow, dim, power, roll, signal, portal, dprU, see, gw;
uniform vec2 res, psc, pof;
uniform vec3 ink, page, veil, off;
varying vec2 vUv;
float h(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float sd(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
vec3 grade(vec3 c) {      // the TV look's then, in the order the browser applies its filters
  float l = dot(c, vec3(.213, .715, .072)); c = mix(vec3(l), c, .8);
  c = (c - .5) * .88 + .5;
  c *= 1.04;
  vec3 s = vec3(dot(c, vec3(.393, .769, .189)), dot(c, vec3(.349, .686, .168)), dot(c, vec3(.272, .534, .131)));
  c = clamp(mix(c, s, .08), 0., 1.);
  return min(max(c, ink), page);
}
float ov(float b, float g) { return b < .5 ? 2. * b * g : 1. - 2. * (1. - b) * (1. - g); }
void main() {
  vec2 p = (vUv - .5) * vec2(gw, ${GH.toFixed(3)});      // (gw: as wide as the set is built)
  float d = sd(p, vec2(gw * .5, ${(GH / 2).toFixed(3)}), ${GR.toFixed(3)});
  if (d > 0.) discard;
  vec2 uv = vec2(vUv.x, 1. - vUv.y), c = uv - .5;
  if (see > .5) {      // the glass is clear: a live page stands behind it (Work). Only the tube's own marks are drawn over it: scanlines, its darker edge, the veil, and snow
    float dark = clamp(.05 * (.5 - .5 * sin(uv.y * px.y * 3.14159 / 1.6)) + (1. - mix(.6, 1., smoothstep(0., -.24, d))) + dim * .5, 0., 1.);
    vec2 sp2 = floor(uv * px * .5) + floor(time * 30.) * vec2(91., 53.);
    gl_FragColor = vec4(vec3(.8, .78, .74) * (h(sp2) * .9 + .06) * snow, snow + (1. - snow) * dark);      // (the canvas takes its colours premultiplied)
    return;
  }
  vec2 q = .5 + c * (1. + .07 * dot(c, c));      // the tube bows the picture a little
  if (roll > .001) q.y = fract(q.y + roll);      // the picture rolls a little as the channel changes
  vec3 col = off;
  // through the glass (portal): a page behind it, at the window's own size, so going in, it is already there at its real size
  vec2 wuv = vec2(gl_FragCoord.x / dprU / res.x, 1. - gl_FragCoord.y / dprU / res.y);
  if (hasMap > .5) {
    vec2 t = portal > .5 ? pof + wuv * psc : of + q * sc, e = (portal > .5 ? psc / res : sc / px) * .55;      // soft focus: four looks, about half a pixel apart
    vec3 a = texture2D(map, vec2(t.x - e.x, 1. - t.y + e.y)).rgb + texture2D(map, vec2(t.x + e.x, 1. - t.y + e.y)).rgb
           + texture2D(map, vec2(t.x - e.x, 1. - t.y - e.y)).rgb + texture2D(map, vec2(t.x + e.x, 1. - t.y - e.y)).rgb;
    col = grade(a * .25);
  }
  float edge = max(max(-q.x, q.x - 1.), max(-q.y, q.y - 1.));
  if (portal < .5) col = mix(col, off, smoothstep(-.004, .004, edge));      // past the picture, the dark of the tube
  col *= .965 + .035 * sin(uv.y * px.y * 3.14159 / 1.6);      // scanlines, about three pixels apart (fainter since 2026-11-30, the screen first: .05 before)
  vec2 gp = floor(uv * px) + floor(time * 12.) * vec2(37., 17.);
  float gn = (h(gp) + h(gp + 3.1) + h(gp + 7.7) + h(gp + 11.3) - 2.) * .204 + .5;      // our grain: soft noise about the middle grey, overlaid at .3
  col = mix(col, vec3(ov(col.r, gn), ov(col.g, gn), ov(col.b, gn)), .3);
  vec2 sp = floor(uv * px * .5) + floor(time * 30.) * vec2(91., 53.);
  float bar = .72 + .28 * smoothstep(0., .2, abs(fract(uv.y * .7 - time * 1.4) - .5));
  float noSignal = max(snow, 1. - signal);
  col = mix(col, vec3(.8, .78, .74) * (h(sp) * .9 + .06) * bar, noSignal);      // snow between channels
  float band = exp(-pow((uv.y - .5) / .13, 2.));      // a narrow band along the sentence's line (.24 wide before)
  col = mix(col, veil, dim * (.28 + .38 * band));      // the veil, so the names read on the glass, darker along their line (lighter since 2026-11-30, the screen first: .54 + .2 before)
  col *= mix(.76, 1., smoothstep(0., -.2, d));      // the tube darker toward its edge (gentler since 2026-11-30, the screen first: .6 before)
  if (power < 1.) {      // turning on: a dot, a line across, then the whole picture
    float ex = smoothstep(0., .4, power), ey = smoothstep(.35, 1., power);
    float lit = step(abs(c.x), ex * .5 + .003) * step(abs(c.y), max(ey * .5, .004));
    col = mix(off * mix(.6, 1., smoothstep(0., -.24, d)), col + (1. - ey) * .55, lit);
  }
  gl_FragColor = vec4(col, 1.);
}`;

function build() {
  const ST = window.TVSTATE, canvas = document.getElementById('set'), quiet = !!ST.quiet;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = true;      // the light turns with the set, so its shadows never change: drawn once (and again when the badge arrives)

  const scene = new THREE.Scene(), pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(renderer), 0.03).texture;
  const camera = new THREE.PerspectiveCamera(FOV, innerWidth / innerHeight, 0.1, 100);
  const css = getComputedStyle(document.documentElement);
  const raw = (hex) => { const o = {}; new THREE.Color(hex).getRGB(o, THREE.SRGBColorSpace); return new THREE.Vector3(o.r, o.g, o.b); };      // a colour as the page writes it, for the picture's own arithmetic
  const INK = css.getPropertyValue('--ink').trim() || '#261F25', PAGE = css.getPropertyValue('--page').trim() || '#F6F0E8';

  // ---------- materials
  const wood = woodMaps(renderer); wood.colour.repeat.set(0.45, 0.45); wood.detail.repeat.set(0.45, 0.45); wood.paint(finishOf());
  const walnut = new THREE.MeshPhysicalMaterial({ map: wood.colour, color: '#EDE6DE', roughnessMap: wood.detail, bumpMap: wood.detail, bumpScale: 0.25, roughness: 1, clearcoat: 0.45, clearcoatRoughness: 0.34, envMapIntensity: 0.7 });      // satin, and a touch softer (2026-11-30, the screen first: a high gloss before; darker was tried and made it heavier)
  const brass = new THREE.MeshPhysicalMaterial({ color: '#BE9C66', metalness: 1, roughness: 0.42, envMapIntensity: 0.85 });      // brushed rather than polished (2026-11-30, the screen first)
  const chrome = new THREE.MeshPhysicalMaterial({ color: '#E6E6E4', metalness: 1, roughness: 0.1, envMapIntensity: 1.3 });
  const front = new THREE.MeshPhysicalMaterial({ roughness: 0.48, clearcoat: 0.35, clearcoatRoughness: 0.3, envMapIntensity: 0.85 });

  // the finish on the wood, the metal and the enamel (TRIAL, 2026-11-30): set now, and again whenever the page's data-finish changes
  const dress = (f) => {
    walnut.color.set(f.tint); walnut.clearcoat = f.coat; walnut.clearcoatRoughness = f.coatRough; walnut.envMapIntensity = f.env; walnut.bumpScale = f.bump;
    brass.color.set(f.metal); brass.roughness = f.metalRough; brass.envMapIntensity = f.metalEnv;
  };
  dress(finishOf());
  let finishNow = document.documentElement.dataset.finish;
  new MutationObserver(() => {
    if (document.documentElement.dataset.finish === finishNow) return; finishNow = document.documentElement.dataset.finish;
    const f = finishOf(); wood.paint(f); dress(f); if (front.map) front.map.dispose(); front.map = frontTexture(renderer);
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-finish'] });
  const pivot = new THREE.Group(), cab = new THREE.Group(); cab.position.y = -GLASS_Y; pivot.add(cab); scene.add(pivot);
  const put = (geo, mat, to, shadow = true) => { const m = new THREE.Mesh(geo, mat); m.castShadow = shadow; m.receiveShadow = true; to.add(m); return m; };

  // the picture on the glass, and over it the glass's reflections of the room
  const U = {
    map: { value: null }, hasMap: { value: 0 }, sc: { value: new THREE.Vector2(1, 1) }, of: { value: new THREE.Vector2() }, px: { value: new THREE.Vector2(400, 300) },
    time: { value: 0 }, snow: { value: 1 }, dim: { value: 1 }, power: { value: quiet || ST.startInside ? 1 : 0 }, roll: { value: 0 }, signal: { value: 0 },
    portal: { value: 0 }, see: { value: 0 }, dprU: { value: 1 }, res: { value: new THREE.Vector2(1, 1) }, psc: { value: new THREE.Vector2(1, 1) }, pof: { value: new THREE.Vector2() },
    ink: { value: raw(INK) }, page: { value: raw(PAGE) }, veil: { value: raw('#0C0D0A') }, off: { value: raw('#2E322E') }, gw: { value: GW },
  };
  const pictureMat = new THREE.ShaderMaterial({ uniforms: U, vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: PICTURE });
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x000000, roughness: 0.05, clearcoat: 0.6, clearcoatRoughness: 0.04, envMapIntensity: 0.8, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  // The light of the screen (2026-11-30, the screen first): a soft glow just outside the glass, on the brass ring and the cream round it, in the colour of what is showing and as bright
  // as it is, so the eye goes to the screen as to a lamp. It is drawn over the set, adding light, and never over the picture itself.
  const glowMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  const glowPen = document.createElement('canvas').getContext('2d', { willReadFrequently: true }); glowPen.canvas.width = glowPen.canvas.height = 4;
  const glowNow = new THREE.Color(0.6, 0.58, 0.55), glowTo = new THREE.Color(0.6, 0.58, 0.55); let glowAt = 0, glowLevel = 0.5, glowLevelTo = 0.5;
  const roomEl = document.getElementById('roomLight'), roomC = new THREE.Color(), hsl = {};      // TRIAL (2026-11-30), wall B: the same light on the wall behind the set
  const pool = blotTexture(), hBlur = new THREE.ShaderMaterial(HorizontalBlurShader), vBlur = new THREE.ShaderMaterial(VerticalBlurShader); hBlur.depthTest = vBlur.depthTest = false;
  const SHARED = new Set([walnut, brass, chrome, front, pictureMat, glassMat, glowMat]);

  // ---------- the set itself, built as wide as its glass is asked to be (since 2026-11-30): at the start, and again whenever the window takes another shape
  let parts = null, badge = null, sBlurPlane = null, corners = [], builds = 0;
  const shadows = [];
  function makeSet(gw) {
    if (parts) {      // the set as it was, let go from the graphics card
      cab.remove(parts);
      parts.traverse((o) => { if (o.geometry && o.geometry !== badge) o.geometry.dispose(); if (o.material && !SHARED.has(o.material)) o.material.dispose(); });
      shadows.forEach((L) => { L.rt.dispose(); L.tmp.dispose(); L.depth.dispose(); }); shadows.length = 0;
      [front.map, glassMat.alphaMap, glowMat.map].forEach((t) => { if (t) t.dispose(); });
    }
    sizeTo(gw); U.gw.value = GW; builds++;
    parts = new THREE.Group(); cab.add(parts);
    const add = (geo, mat, to = parts, shadow = true) => put(geo, mat, to, shadow);
    front.map = frontTexture(renderer); glassMat.alphaMap = glassMask(); glowMat.map = glowTexture(); front.needsUpdate = glassMat.needsUpdate = glowMat.needsUpdate = true;

    // the walnut sleeve: a rounded box open at the front, its edges softly rounded
    const bs = 0.03, zShift = FRONT - (D - 2 * bs) - bs, grain = loopUV((OW - 2 * bs) / 2, (OH - 2 * bs) / 2, 0.16, zShift, T - 2 * bs, 0.45);
    // the opening's corners round all the way in (2026-11-30, the user's close-up of the top-right corner on a wide window: 0.06 before, which the bevel pinched to
    // nearly square inside, so the side's inner wall ended in a step under the rounded edge; on a wide window more of that wall shows)
    const sleeve = new THREE.ExtrudeGeometry(ring(OW - 2 * bs, OH - 2 * bs, 0.16, PW + 2 * bs, PH + 2 * bs, 0.12), { depth: D - 2 * bs, bevelEnabled: true, bevelThickness: bs, bevelSize: bs, bevelSegments: 6, curveSegments: 28, UVGenerator: grain });
    sleeve.translate(0, 0, zShift);
    add(sleeve, walnut);
    // the cream front, set back in the wood. It runs 0.05 into the wood all round, so it never stops short of it (2026-11-30, the user's close-up: PW + 0.02 before, which
    // left a slit low on the left to see into the box through); its print is as large as it was. The back of the box is its dark wood from inside as well.
    const M = 0.05, fg = new THREE.PlaneGeometry(PW + 2 * M, PH + 2 * M), fuv = fg.attributes.uv;
    for (let i = 0; i < fuv.count; i++) fuv.setXY(i, (fuv.getX(i) * (PW + 2 * M) - M) / PW, (fuv.getY(i) * (PH + 2 * M) - M) / PH);
    add(fg, front).position.z = 0;
    const back = add(new THREE.PlaneGeometry(PW + 2 * M, PH + 2 * M), new THREE.MeshStandardMaterial({ color: '#2A1D14', roughness: 0.9, side: THREE.DoubleSide })); back.position.z = FRONT - D + 0.04; back.rotation.y = Math.PI;

    // the brass ring round the glass
    const rim = new THREE.ExtrudeGeometry(ring(GW + 0.06, GH + 0.06, GR + 0.03, GW, GH, GR), { depth: 0.024, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.006, bevelSegments: 3, curveSegments: 32 });
    add(rim, brass).position.set(0, GLASS_Y, 0.006);

    // the glass: the picture, and over it the glass's reflections of the room; and round it, the light of the screen
    const gg = new THREE.PlaneGeometry(GW, GH, 64, 48), gp = gg.attributes.position;
    for (let i = 0; i < gp.count; i++) { const nx = gp.getX(i) / (GW / 2), ny = gp.getY(i) / (GH / 2); gp.setZ(i, BULGE * (1 - nx * nx) * (1 - ny * ny)); }
    gg.computeVertexNormals();
    const picture = new THREE.Mesh(gg, pictureMat); picture.position.set(0, GLASS_Y, 0.004); parts.add(picture);
    const glass = new THREE.Mesh(gg, glassMat); glass.position.set(0, GLASS_Y, 0.0075); glass.renderOrder = 2; parts.add(glass);
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(GW + 2 * GLOW, GH + 2 * GLOW), glowMat); glow.position.set(0, GLASS_Y, 0.04); glow.renderOrder = 3; parts.add(glow);
    if (badge) add(badge, brass).position.set(0, BADGE_Y, 0.004);      // (our badge, once it has come)

    // the legs: walnut, tapered and splayed, with brass shoes, on blocks under the cabinet, at its corners however wide it is
    const legGeo = new THREE.CylinderGeometry(0.042, 0.026, LEG, 28, 1); legGeo.translate(0, -LEG / 2, 0);
    const luv = legGeo.attributes.uv; for (let i = 0; i < luv.count; i++) { const u = luv.getX(i), v = luv.getY(i); luv.setXY(i, v * LEG, u * 0.22); }      // the grain runs down the leg
    const lx = OW / 2 - 0.22, zf = FRONT - 0.26, zb = FRONT - D + 0.26;
    [[-1, zf, -1], [1, zf, -1], [-1, zb, 1], [1, zb, 1]].forEach(([sx, z, sz]) => {
      add(new THREE.CylinderGeometry(0.06, 0.06, 0.03, 32), walnut).position.set(sx * lx, -OH / 2 - 0.01, z);
      const leg = add(legGeo, walnut); leg.position.set(sx * lx, -OH / 2 - 0.02, z); leg.rotation.set(sz * LEAN, 0, sx * SPLAY);
      add(new THREE.CylinderGeometry(0.029, 0.027, 0.05, 24), brass, leg).position.y = -LEG + 0.025;
    });
    const floorY = -OH / 2 - 0.02 - LEG * Math.cos(SPLAY) * Math.cos(LEAN);

    // the aerials, at the right (the user: "I also really like these unique antennas on the right side instead of centered and also having them not be the same length"):
    // a chrome dome on a walnut collar, and two telescoping rods, a long one standing nearly upright and a short one leaning out to the right, a ball at each tip.
    // The long one leans in a little, but its tip stays clear of "Clients' Stories" at the top of the page.
    const zMid = FRONT - D / 2, AX = OW / 2 - 0.34;
    add(new THREE.CylinderGeometry(0.1, 0.108, 0.016, 48), walnut).position.set(AX, OH / 2 + 0.006, zMid);
    add(new THREE.SphereGeometry(0.075, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), chrome).position.set(AX, OH / 2 + 0.012, zMid);
    [[0.24, [0.24, 0.23, 0.22]], [-0.72, [0.18, 0.17, 0.15]]].forEach(([tilt, parts2]) => {
      const rod = new THREE.Group(); rod.position.set(AX, OH / 2 + 0.07, zMid); rod.rotation.set(-0.1, 0, tilt); parts.add(rod);
      let y = 0; parts2.map((l, i) => [[0.012, 0.0092, 0.0068][i], l]).forEach(([r, l], i) => {
        add(new THREE.CylinderGeometry(r, r, l, 16), chrome, rod).position.y = y + l / 2;
        if (i) add(new THREE.CylinderGeometry(r + 0.0032, r + 0.0032, 0.012, 16), chrome, rod).position.y = y + 0.006;
        y += l - 0.02;
      });
      add(new THREE.SphereGeometry(0.017, 20, 14), chrome, rod).position.y = y + 0.02;
    });

    // The shadow on the floor (2026-11-30, the user: "can we try making the shadow more realistic please?"; soft ovals before: before-shadow-tv-set.js). A contact shadow, as
    // product photographs have: the set is seen from the floor looking up, by a camera that sees only the lowest part of it (SHADOW_H), and what it sees is drawn on the floor
    // as shade, far darker the nearer the floor it is (so the feet mark it and the raised cabinet only softly), then blurred. So each foot leaves a small dark mark where it stands, the cabinet a softer shade between them, and the
    // aerials and the rest, high above, nothing; the shade is our ink, not grey. It is drawn once: the light and the floor turn with the set, so it never changes.
    // The shade of the whole raised set, seen up to 0.9 above the floor and blurred a lot; and, below, the pools where the feet stand.
    const SHADOW_W = OW * 1.9, SHADOW_D = D * 1.9, RT = 512;
    const shadowGroup = new THREE.Group(); shadowGroup.position.set(0, floorY + 0.001, zMid); parts.add(shadowGroup);
    const sGeo = new THREE.PlaneGeometry(SHADOW_W, SHADOW_D).rotateX(Math.PI / 2);
    sBlurPlane = new THREE.Mesh(sGeo); sBlurPlane.visible = false; shadowGroup.add(sBlurPlane);
    const layer = (height, curve, strength, opacity, blurs) => {
      const rt = new THREE.WebGLRenderTarget(RT, RT), tmp = new THREE.WebGLRenderTarget(RT, RT); rt.texture.generateMipmaps = tmp.texture.generateMipmaps = false;
      const plane = new THREE.Mesh(sGeo, new THREE.MeshBasicMaterial({ map: rt.texture, color: INK, transparent: true, opacity, depthWrite: false }));
      plane.scale.y = -1; plane.renderOrder = 1; shadowGroup.add(plane);      // (turned over so it faces up, and the picture the right way round)
      const cam = new THREE.OrthographicCamera(-SHADOW_W / 2, SHADOW_W / 2, SHADOW_D / 2, -SHADOW_D / 2, 0, height); cam.rotation.x = Math.PI / 2; shadowGroup.add(cam);      // looking up from the floor
      const depth = new THREE.MeshDepthMaterial(); depth.depthTest = false; depth.depthWrite = false;
      depth.onBeforeCompile = (shader) => { shader.fragmentShader = shader.fragmentShader.replace('gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );', `gl_FragColor = vec4( vec3( 1.0 ), pow( 1.0 - fragCoordZ, ${curve.toFixed(2)} ) * ${strength.toFixed(2)} );`); };      // white, as strong as it is near the floor (the plane gives it our ink)
      return { rt, tmp, plane, cam, depth, blurs };
    };
    shadows.push(layer(0.9, 1.4, 1.4, 0.42, [3.4, 1.6, 0.7]));      // (lighter since the screen came first: .55 before)
    // and where each foot stands, a soft pool of shade: a foot seen from below is a few pixels across, too small to survive the blur, and the floor is seen nearly level,
    // squashed fourteen times, so the pool is drawn as it would spread on the floor round a foot: a dark mark at the foot itself and a faint ring of shade round it
    [[-1, zf, 1], [1, zf, 1], [-1, zb, -1], [1, zb, -1]].forEach(([sx, z, sz]) => [[0.22, 0.14], [0.085, 0.55]].forEach(([size, o]) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshBasicMaterial({ color: INK, alphaMap: pool, transparent: true, opacity: o, depthWrite: false }));
      m.rotation.x = -Math.PI / 2; m.position.set(sx * (lx + Math.sin(SPLAY) * LEG), floorY + 0.002, z + sz * Math.sin(LEAN) * LEG); m.renderOrder = 2; parts.add(m);
    }));
    corners = [[-1, 1], [1, 1], [1, -1], [-1, -1]].map(([x, y]) => new THREE.Vector3(x * GW / 2, y * GH / 2, 0.004));
    renderer.shadowMap.needsUpdate = true;
  }
  makeSet(clamp(+(ST.box && ST.box.gw) || GW_MIN, GW_MIN, GW_MAX));

  // our five petals in brass, small, on the cream under the glass: the maker's badge
  fetch('assets/logo.svg').then((r) => r.text()).then((svg) => {
    const shapes = new SVGLoader().parse(svg).paths.flatMap((p) => SVGLoader.createShapes(p));
    const geo = new THREE.ExtrudeGeometry(shapes, { depth: 10, bevelEnabled: true, bevelThickness: 4, bevelSize: 3, bevelSegments: 3, curveSegments: 6 });
    geo.computeBoundingBox(); const bb = geo.boundingBox, k = 0.06 / (bb.max.y - bb.min.y);
    geo.translate(-(bb.min.x + bb.max.x) / 2, -(bb.min.y + bb.max.y) / 2, 0); geo.scale(k, k, k); geo.rotateX(Math.PI);      // the drawing's y runs down: turned over, so it stays the right way round
    badge = geo; put(geo, brass, parts).position.set(0, BADGE_Y, 0.004); renderer.shadowMap.needsUpdate = true;
  }).catch((e) => console.warn('tv set: the badge', e));

  // ---------- light: the room's own, a soft key from above at the left (its shadows fall on the set itself), a cool fill from the right; and a soft shade on the floor
  const key = new THREE.DirectionalLight('#FFF1E2', 2.1); key.position.set(-1.6, 6, 3.2); key.target.position.set(0, -0.6, -0.7);
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02;
  Object.assign(key.shadow.camera, { left: -2.6, right: 2.6, top: 2.6, bottom: -2.6, near: 0.5, far: 14 });
  pivot.add(key, key.target);
  const fill = new THREE.DirectionalLight('#E2E7FF', 0.45); fill.position.set(3, 1.6, 2.4); pivot.add(fill);
  const blurShadow = (L, amount) => {
    sBlurPlane.visible = true;
    sBlurPlane.material = hBlur; hBlur.uniforms.tDiffuse.value = L.rt.texture; hBlur.uniforms.h.value = amount / 256; renderer.setRenderTarget(L.tmp); renderer.render(sBlurPlane, L.cam);
    sBlurPlane.material = vBlur; vBlur.uniforms.tDiffuse.value = L.tmp.texture; vBlur.uniforms.v.value = amount / 256; renderer.setRenderTarget(L.rt); renderer.render(sBlurPlane, L.cam);
    sBlurPlane.visible = false;
  };
  const drawShadow = () => {
    const alpha = renderer.getClearAlpha(); renderer.setClearAlpha(0); pivot.updateMatrixWorld(true);
    shadows.forEach((L) => { shadows.forEach((M) => { M.plane.visible = false; }); scene.overrideMaterial = L.depth; renderer.setRenderTarget(L.rt); renderer.clear(); renderer.render(scene, L.cam); scene.overrideMaterial = null; L.blurs.forEach((b) => blurShadow(L, b)); });
    shadows.forEach((M) => { M.plane.visible = true; });
    renderer.setRenderTarget(null); renderer.setClearAlpha(alpha);
  };

  // ---------- where it stands: the glass S px tall with its middle where the page asks
  let box = null, rect = null, fitted = '', d0 = 10, d1 = 2;
  function fit() {
    const W = innerWidth, H = innerHeight; box = ST.box || { cx: W / 2, cy: H / 2, S: Math.round(H * 0.28) };
    renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1)); renderer.setSize(W, H, false);
    d0 = H / (2 * box.S * Math.tan(FOV * Math.PI / 360));
    d1 = d0 / (1.32 * Math.max(W / (box.S * GW), H / box.S));      // inside: the glass a third larger than the window every way, so its round corners and the brass are well past the edges
    camera.aspect = W / H; camera.far = d0 * 3; camera.setViewOffset(W, H, W / 2 - box.cx, H / 2 - box.cy, W, H);
    U.res.value.set(W, H); U.dprU.value = renderer.getPixelRatio();
    fitted = [W, H, box.S, box.cx, box.cy].join(); place();
  }
  // Going into the glass (2026-11-29, the user: "can we kind of do the opposite of that when someone clicks on work so we enter the screen"; picked "A, push in"):
  // E is how far in, 0 where it stands to 1 inside the glass. The camera comes straight in (evenly, as it feels, so it travels the same share of the way each moment),
  // and the set turns to face it square on as it comes.
  let E = ST.startInside ? 1 : 0, eFrom = E, eTo = E, eAt = 0, eMs = 1, eDone = null;
  const easeIO = (v) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);
  function place() {
    const e = E, d = d0 * Math.pow(d1 / d0, e), p = PITCH * (1 - e);
    camera.position.set(0, Math.sin(p) * d, Math.cos(p) * d); camera.lookAt(0, 0, 0);
    camera.near = Math.min(d0 * 0.3, d * 0.5); camera.updateProjectionMatrix();
  }
  const v3 = new THREE.Vector3();
  function measure() {      // where the glass is on the page: the box round its four corners
    const W = innerWidth, H = innerHeight; let l = 1e9, t = 1e9, r = -1e9, b = -1e9;
    pivot.updateMatrixWorld(); camera.updateMatrixWorld();
    corners.forEach((c) => { v3.copy(c).applyMatrix4(pivot.matrixWorld).project(camera); const x = (v3.x + 1) / 2 * W, y = (1 - v3.y) / 2 * H; l = Math.min(l, x); r = Math.max(r, x); t = Math.min(t, y); b = Math.max(b, y); });
    rect = { x: l, y: t, w: r - l, h: b - t, rad: GR * (b - t) / GH }; window.TVSET.rect = rect;      // its corners as large as the glass is on the page now
  }

  // ---------- what is on the glass. A client's film once it has a frame to show, until then its still (the film's first frame).
  const cache = new Map(), prep = (t) => { t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.colorSpace = THREE.NoColorSpace; t.anisotropy = 4; return t; };
  function sourceOf(k) {
    let s = cache.get(k); if (!s) { s = { k }; cache.set(k, s); }
    const src = window.TVSOURCE ? window.TVSOURCE(k) : null; if (!src) return s;
    if (src.el && s.el !== src.el) { if (s.tex) s.tex.dispose(); s.el = src.el; s.tex = src.el.tagName === 'VIDEO' ? prep(new THREE.VideoTexture(src.el)) : prep(new THREE.Texture(src.el)); s.imgDone = false; }
    s.portal = !!src.portal; s.live = !!src.live;
    if (s.still !== src.still) { s.still = src.still; if (s.st) s.st.dispose(); const im = new Image(); im.decoding = 'async'; s.st = prep(new THREE.Texture(im)); s.stOk = false; im.onload = () => { s.st.needsUpdate = true; s.stOk = true; }; im.src = src.still; }
    return s;
  }
  function sampleGlow(el, now) {      // the average colour of what is on the glass, four times a second
    if (now - glowAt < 250 || !el) return; glowAt = now;
    try { glowPen.drawImage(el, 0, 0, 4, 4); const d = glowPen.getImageData(0, 0, 4, 4).data; let r = 0, g = 0, b = 0; for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; }
      r /= 16 * 255; g /= 16 * 255; b /= 16 * 255; glowTo.setRGB(r, g, b, THREE.SRGBColorSpace); glowLevelTo = 0.35 + 0.65 * (0.2126 * r + 0.7152 * g + 0.0722 * b);
      if (roomEl && document.documentElement.dataset.wall === 'b') {      // its hue, a little fuller, for the wall to take on (the wall keeps its own lightness: see .room-light)
        glowTo.getHSL(hsl, THREE.SRGBColorSpace); roomC.setHSL(hsl.h, Math.min(0.6, hsl.s * 2.2 + 0.06), 0.6, THREE.SRGBColorSpace); roomEl.style.color = '#' + roomC.getHexString(THREE.SRGBColorSpace);
      } } catch (e) {}
  }
  function showSource(k) {
    U.see.value = 0;
    if (!k) { U.hasMap.value = 0; U.signal.value = 0; return; }
    if (sourceOf(k).live) { U.see.value = 1; U.hasMap.value = 0; U.signal.value = 1; U.px.value.set(rect ? rect.w : 400, rect ? rect.h : 300); return; }      // a live page behind the glass
    const s = sourceOf(k), el = s.el; let t = null, w = 0, h = 0;
    if (el && el.tagName === 'VIDEO' && el.readyState >= 2 && el.videoWidth) { t = s.tex; w = el.videoWidth; h = el.videoHeight; }
    else if (el && el.tagName === 'IMG' && el.complete && el.naturalWidth) { t = s.tex; if (!s.imgDone) { t.needsUpdate = true; s.imgDone = true; } w = el.naturalWidth; h = el.naturalHeight; }
    else if (s.stOk) { t = s.st; w = s.st.image.naturalWidth; h = s.st.image.naturalHeight; }
    U.hasMap.value = t ? 1 : 0; U.signal.value = t ? 1 : 0.25;
    if (!t) return;
    sampleGlow(t.image, performance.now());
    U.map.value = t; U.portal.value = s.portal ? 1 : 0;
    if (s.portal) {      // through the glass: the picture laid over the whole window (cover, from the top), as the page itself will be
      const W = innerWidth, H = innerHeight, sv = Math.max(W / w, H / h), dw = w * sv, dh = h * sv;
      U.psc.value.set(W / dw, H / dh); U.pof.value.set((dw - W) / 2 / dw, 0); U.px.value.set(rect ? rect.w : W, rect ? rect.h : H); return;
    }
    // as the page would show it in the glass's box: the window's view of the film (cover, from the top), made smaller to cover the box, centred across and from the top
    const W = innerWidth, H = innerHeight, R = rect || { w: box.S * GW, h: box.S }, sv = Math.max(W / w, H / h), dw = w * sv, dh = h * sv, ox = (W - dw) / 2;
    const s2 = Math.max(R.w / W, R.h / H), x0 = (W - R.w / s2) / 2;
    U.sc.value.set(R.w / s2 / dw, R.h / s2 / dh); U.of.value.set((x0 - ox) / dw, 0); U.px.value.set(R.w, R.h);
  }

  // ---------- the loop
  let gwWant = GW, gwAt = 0, drawn = false, last = performance.now(), cur = undefined, next = undefined, snowAt = -1e9, pw = quiet || ST.startInside ? 1 : 0, poweredAt = 0, yaw = YAW, aim = 0;
  if (!quiet) addEventListener('pointermove', (e) => { aim = e.clientX / innerWidth - 0.5; });
  window.TVSET = { ready: true, rect: null, three: { renderer, scene, camera, pivot, shadows, drawShadow }, get gw() { return GW; }, get builds() { return builds; },      // (three, gw, builds: for checking from the console)
    enter: (to, ms) => new Promise((ok) => { eFrom = E; eTo = to; eAt = performance.now(); eMs = quiet ? 1 : ms; eDone = ok; }) };      // go in (1) or come back out (0)
  const SNOW = 0.26;
  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden) return;
    window.TVSET.frames = (window.TVSET.frames || 0) + 1;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const wide = clamp(+(ST.box && ST.box.gw) || GW_MIN, GW_MIN, GW_MAX);
    if (wide !== gwWant) { gwWant = wide; gwAt = now; }
    if (Math.abs(gwWant - GW) > 0.004 && now - gwAt > 160) { makeSet(gwWant); drawShadow(); fit(); }      // the window has taken another shape and kept it: the set is built to it
    if (!box || ST.box && [innerWidth, innerHeight, ST.box.S, ST.box.cx, ST.box.cy].join() !== fitted) fit();
    // the set turns a little toward where you point
    if (E !== eTo) { const u = clamp((now - eAt) / eMs, 0, 1); E = eFrom + (eTo - eFrom) * easeIO(u); if (u >= 1) { E = eTo; const k = eDone; eDone = null; if (k) k(); } place(); }
    if (ST.hold && eTo === 0 && eFrom > 0.5 && E < 0.4) { ST.hold = null; if (ST.onOut) ST.onOut(); }      // coming back out: once the set is mostly in view, the page takes its channel back
    yaw += ((box.yaw ?? YAW) + aim * 0.07 - yaw) * (1 - Math.exp(-dt * 3)); pivot.rotation.y = yaw * (1 - smooth(E));
    // a new channel: snow, and halfway through it, the new picture
    const want = ST.channel || null;
    if (want !== next) { next = want; snowAt = now; }
    const st = (now - snowAt) / 1000;
    if (next !== cur && (quiet || st > SNOW * 0.45)) {
      const was = cur && cache.get(cur); cur = next;
      if (was && was.k !== cur) { if (was.tex) was.tex.dispose(); if (was.st) was.st.dispose(); }      // the channel left is let go from the graphics card (it comes back when tuned to again)
    }
    const snow = quiet ? 0 : st < SNOW * 0.45 ? 1 : clamp(1 - (st - SNOW * 0.45) / (SNOW * 0.55), 0, 1);
    measure(); showSource(cur);
    if (ST.power && pw < 1) { if (!poweredAt) poweredAt = now; pw = clamp((now - poweredAt) / 900, 0, 1); }      // by the clock, so a slow frame or two never leaves it half on
    glowNow.lerp(glowTo, 1 - Math.exp(-dt * 4)); glowLevel += (glowLevelTo - glowLevel) * (1 - Math.exp(-dt * 4));
    glowMat.color.copy(glowNow); glowMat.opacity = (U.hasMap.value ? 0.42 : 0.18) * glowLevel * smooth(pw) * (1 - smooth(clamp(E * 2, 0, 1))) * (1 - 0.5 * snow);
    U.time.value = now / 1000; U.snow.value = snow; U.dim.value = (ST.dim ?? 1) * (1 - smooth(E)); U.power.value = smooth(pw); U.roll.value = quiet ? 0 : snow * 0.05;
    glassMat.opacity = 1 - smooth(clamp(E * 2.5, 0, 1));      // going in, past the glass's reflections: they are gone before they would fill the window
    if (ST.inside) return;      // we are inside: the page is the window, and the set is not seen
    renderer.render(scene, camera);
    if (!drawn) { drawn = true; document.documentElement.classList.add("set-on"); }      // the names turn paper only once the glass is there behind them
  }
  drawShadow(); fit(); measure(); requestAnimationFrame(frame);
  if (ST.startInside) setTimeout(() => window.TVSET.enter(0, 760), 300);      // back from Work: it starts inside the glass and comes back out
}

start();
