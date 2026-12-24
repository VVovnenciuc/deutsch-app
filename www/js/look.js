// Aspectul aplicației: culori și fundal viu, sticlă, bara de jos, insula din titlu, pictograme, orașul de pe Azi, cardul „Aspect” din Setări.
// Alegerile stau în settings().look (store.js). app.js cheamă initLook() înainte de primul ecran.
import * as St from './store.js';
import { ICONS } from './icons.js';
import { Capacitor, SystemBars } from './vendor/capacitor-core.js';
import { scene2d, HI, CITY } from './look/scene2d.js';

const PAL = [
  { id: 'cer', name: 'Cer', base: '#e2ecfd', blobs: ['#9fc4ff', '#c9b8ff', '#a4e4f4', '#f6dcff'], btn: '#1f5fbf' },
  { id: 'lavanda', name: 'Lavandă', base: '#ede7fc', blobs: ['#c3abff', '#ffbfe2', '#a9c6ff', '#ffe3f3'], btn: '#6a45d0' },
  { id: 'menta', name: 'Mentă', base: '#dff5ec', blobs: ['#92e2c2', '#abd9ff', '#d9f29c', '#c9fff0'], btn: '#0e7a58' },
  { id: 'piersica', name: 'Piersică', base: '#ffeade', blobs: ['#ffb78c', '#ffa9b8', '#ffdf90', '#ffd0e6'], btn: '#c1431c' },
  { id: 'nisip', name: 'Nisip', base: '#f4efe5', blobs: ['#ecd6a6', '#f4c6ab', '#d6dfba', '#fff6df'], btn: '#87560f' },
  { id: 'alb', name: 'Alb', base: '#f5f6f8', blobs: ['#dbe4f2', '#e9e2f3', '#dcecee', '#ffffff'], btn: '#2a5fb0' },
  { id: 'noapte', name: 'Noapte', base: '#0f1534', blobs: ['#3449d6', '#7a37c9', '#0f7fb0', '#28308f'], btn: '#4059e0' },
  { id: 'grafit', name: 'Grafit', base: '#15171c', blobs: ['#39435a', '#2a3c58', '#463850', '#2d3440'], btn: '#3567cf' },
  { id: 'padure', name: 'Pădure', base: '#0b2420', blobs: ['#13805f', '#256f92', '#5d8a2a', '#0f5a4a'], btn: '#147a57' },
  { id: 'visina', name: 'Vișină', base: '#2a0d1c', blobs: ['#ab255e', '#67309c', '#bf5230', '#6d1a44'], btn: '#c02f64' },
  { id: 'negru', name: 'Negru curat', base: '#000000', blobs: ['#1b2340', '#2a1840', '#0d2a38', '#1a1a24'], btn: '#3f5be0' },
  { id: 'abis', name: 'Abis', base: '#04121f', blobs: ['#0a4f86', '#0b6f7c', '#123a8c', '#073048'], btn: '#1573b8' },
  { id: 'petrol', name: 'Petrol', base: '#06191c', blobs: ['#0c6a70', '#14506e', '#1c7d62', '#0a3a42'], btn: '#0f7680' },
  { id: 'aurora', name: 'Auroră', base: '#070f1e', blobs: ['#0f8f74', '#4b2fb0', '#1a6fb8', '#137a5a'], btn: '#4c54dc' },
  { id: 'pruna', name: 'Prună', base: '#1a0b2e', blobs: ['#6a2bc4', '#a32a92', '#3b38c0', '#4a1c86'], btn: '#8040d8' },
  { id: 'rubin', name: 'Rubin', base: '#24080c', blobs: ['#a51f35', '#7a1f5c', '#b8462a', '#5c1220'], btn: '#c22c42' },
  { id: 'jar', name: 'Jar', base: '#1c0f08', blobs: ['#a8481a', '#8a2430', '#a87416', '#5a2810'], btn: '#b84d1a' },
  { id: 'cafea', name: 'Cafea', base: '#1a1310', blobs: ['#6b4630', '#7a5a2c', '#5a3340', '#3d2a20'], btn: '#96592f' },
  { id: 'masline', name: 'Măslin', base: '#12160a', blobs: ['#5a6e1c', '#2c6a40', '#7d6a1c', '#33401a'], btn: '#5f7420' },
  { id: 'otel', name: 'Oțel', base: '#0f151b', blobs: ['#34566e', '#46507a', '#2c6470', '#2a3744'], btn: '#3a74a6' },
];
const $ = (s, r = document) => r.querySelector(s),
  R = document.documentElement;
let L = null,
  P = null;
const S = () => St.settings().look; // ce a ales omul
// restul e fix (hotărât de Victor): butoane din sticlă, insula din sticlă, se mișcă doar pictogramele care contează
const FIXED = { btn: 'glass', isle: 'glass', imove: 'soft' };
// ---------- culori
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lum = (h) => {
  const [r, g, b] = hex(h).map((v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const hsl = (h) => {
  const [r, g, b] = hex(h).map((v) => v / 255),
    M = Math.max(r, g, b),
    m = Math.min(r, g, b),
    d = M - m,
    l = (M + m) / 2;
  const H = !d ? 0 : M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [H * 60, d ? (d / (1 - Math.abs(2 * l - 1))) * 100 : 0, l * 100];
};
const toHex = (h, s, l) => {
  s /= 100;
  l /= 100;
  const f = (n) => {
    const k = (n + h / 30 + 12) % 12;
    return Math.round(255 * (l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1))))
      .toString(16)
      .padStart(2, '0');
  };
  return '#' + f(0) + f(8) + f(4);
};
// scade luminozitatea până când textul alb se citește (contrast 4,5)
const forWhite = (h, s) => {
  let l = 50;
  while (l > 12 && 1.05 / (lum(toHex(h, s, l)) + 0.05) < 4.6) l--;
  return toHex(h, s, l);
};
// orice culoare aleasă → toată paleta: ton (text închis / deschis), pete de lumină, butoane, linkuri
function palette(id, custom) {
  const p = PAL.find((x) => x.id === id),
    raw = p ? p.base : custom || '#7aa7e8',
    light = (lum(raw) + 0.05) / 0.05 > 1.05 / (lum(raw) + 0.05);
  // o culoare de mijloc se împinge puțin spre deschis sau închis, ca textul să se citească peste ea și peste petele de lumină
  const fit = (x, y, z, d, u) => {
    while (light ? lum(toHex(x, y, z)) < u && z < 97 : lum(toHex(x, y, z)) > d && z > 4) z += light ? 1 : -1;
    return z;
  };
  let [h, s, l] = hsl(raw);
  if (!p) l = fit(h, s, l, 0.075, 0.5);
  const base = p ? raw : toHex(h, s, l);
  const S = Math.max(s, 12),
    g = s < 14 ? 220 : h;
  const blobs = p
    ? p.blobs
    : (light
        ? [
            [h - 35, l - 9],
            [h + 40, l - 5],
            [h + 8, Math.min(97, l + 12)],
            [h - 70, l - 3],
          ]
        : [
            [h, l + 20],
            [h + 45, l + 15],
            [h - 45, l + 14],
            [h + 15, l + 9],
          ]
      ).map(([a, b]) => {
        const H = (a + 720) % 360,
          Q = Math.min(90, s);
        return toHex(H, Q, fit(H, Q, b, 0.105, 0.42));
      });
  const btn = p?.btn || forWhite(g, Math.max(45, Math.min(80, S)));
  let ll = light ? 40 : 74;
  let link = toHex(g, 72, ll);
  const bl = lum(base);
  if (light) while (ll > 8 && (bl + 0.05) / (lum(link) + 0.05) < 4.7) link = toHex(g, 72, --ll);
  else while (ll < 96 && (lum(link) + 0.05) / (bl + 0.05) < 5.5) link = toHex(g, 72, ++ll);
  return { base, light, blobs, btn, link, deep: light ? toHex(g, Math.min(50, S), 17) : toHex(g, Math.min(45, S), 6) };
}
// ---------- fundal viu: pete de lumină desenate foarte mic și mărite, deci difuze fără filtru blur (ușor pentru telefon)
const cv = document.createElement('canvas');
cv.id = 'lookbg';
cv.setAttribute('aria-hidden', 'true');
const cx = cv.getContext('2d');
let raf = 0,
  lastT = 0;
const still = matchMedia('(prefers-reduced-motion: reduce)');
const SP = [
  [0.2, 0.15, 0.62, 31, 43],
  [0.85, 0.3, 0.58, 37, 29],
  [0.3, 0.75, 0.66, 41, 33],
  [0.8, 0.9, 0.55, 27, 39],
  [0.5, 0.5, 0.28, 19, 23],
  [0.15, 0.45, 0.22, 23, 17],
];
function paint(t) {
  const w = cv.width,
    h = cv.height;
  cx.globalCompositeOperation = 'source-over';
  cx.fillStyle = P.base;
  cx.fillRect(0, 0, w, h);
  SP.forEach(([x, y, r, a, b], i) => {
    const X = (x + 0.34 * Math.sin((t * 6.283) / a + i * 2)) * w,
      Y = (y + 0.26 * Math.cos((t * 6.283) / b + i * 1.3)) * h,
      r2 = r * h * (i < 4 ? 0.8 : 0.7) * (1 + 0.12 * Math.sin(t / 5 + i));
    const c = i < 4 ? P.blobs[i % P.blobs.length] : P.light ? '#ffffff' : P.blobs[i - 4];
    const g = cx.createRadialGradient(X, Y, 0, X, Y, r2);
    const al = i < 4 ? 0.95 : P.light ? 0.75 : 0.7;
    const [q, v, z] = hex(c);
    for (const [o, k] of [
      [0, 1],
      [0.25, 0.84],
      [0.5, 0.5],
      [0.75, 0.16],
      [1, 0],
    ])
      g.addColorStop(o, `rgba(${q},${v},${z},${al * k})`);
    cx.fillStyle = g;
    cx.fillRect(0, 0, w, h);
  });
}
function loop(ms) {
  raf = requestAnimationFrame(loop);
  if (ms - lastT < 48) return;
  lastT = ms;
  paint(ms / 1000);
}
function bg() {
  cancelAnimationFrame(raf);
  cv.hidden = L.bg !== 'live';
  if (cv.hidden) return;
  cv.width = 90;
  cv.height = Math.round(90 * Math.min(2.2, innerHeight / innerWidth));
  paint(performance.now() / 1000 + 5);
  if (!still.matches && !document.hidden) raf = requestAnimationFrame(loop);
}
document.addEventListener('visibilitychange', bg);
addEventListener('resize', () => {
  bg();
  lens(1);
  refr();
});
// ---------- sticlă lichidă: hartă de refracție pe marginea insulei (Chromium / Android WebView; altfel rămâne blur)
const chromium = /Chrom(e|ium)\//.test(navigator.userAgent);
function refr() {
  const nav = $('#nav');
  nav.classList.remove('refr');
  if (!chromium || L.nav !== 'island') return;
  const w = nav.offsetWidth,
    h = nav.offsetHeight;
  if (!w || !h) return;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const x = c.getContext('2d'),
    im = x.createImageData(w, h),
    r = h / 2,
    bz = 17;
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      const px = Math.max(r - i, i - (w - r), 0) * (i < r ? -1 : 1),
        py = j - r + 0.5;
      const d = r - Math.hypot(px, py),
        m = d > bz || d < 0 ? 0 : (1 - d / bz) ** 2,
        n = Math.hypot(px, py) || 1,
        o = (j * w + i) * 4;
      im.data[o] = 128 - (127 * m * px) / n;
      im.data[o + 1] = 128 - (127 * m * py) / n;
      im.data[o + 2] = 128;
      im.data[o + 3] = 255;
    }
  x.putImageData(im, 0, 0);
  let s = $('#lgsvg');
  if (!s) {
    s = document.createElement('div');
    s.id = 'lgsvg';
    s.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    document.body.append(s);
  }
  s.innerHTML = `<svg width="0" height="0"><filter id="lgf" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="${c.toDataURL()}" x="0" y="0" width="${w}" height="${h}" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="42" xChannelSelector="R" yChannelSelector="G"/></filter></svg>`;
  nav.classList.add('refr');
}
// ---------- bara de jos: un arc (spring) mișcă marginile lentilei; fiecare variantă are alt desen. Se poate și trage cu degetul.
const nav = $('#nav'),
  ln = document.createElement('i'),
  sh = document.createElement('b');
ln.id = 'lens';
sh.id = 'lens2';
nav.prepend(ln);
nav.append(sh);
const tabs = [...nav.querySelectorAll('button')];
let drag = null,
  swallow = false;
const N = { l: 0, r: 0, vl: 0, vr: 0, up: 0, vu: 0, raf: 0, t: 0, init: 0 };
const onTab = () => tabs.find((x) => x.classList.contains('on'));
const wide = () => (L.nav === 'full' && /jelly|glow/.test(L.nanim) ? 58 : 0);
function goal() {
  const b = onTab();
  if (!b) return null;
  const w = L.nanim === 'bounce' ? 54 : L.nanim === 'glow' ? 64 : wide() || b.offsetWidth,
    c = b.offsetLeft + b.offsetWidth / 2;
  return [c - w / 2, c + w / 2];
}
function put() {
  const w = Math.max(20, N.r - N.l),
    h = nav.clientHeight,
    a = L.nanim,
    st = ln.style;
  let y = 0,
    sy = 1;
  if (a === 'ios') {
    const u = Math.max(0, N.up),
      e = 7 * u;
    st.width = w + e * 2 + 'px';
    st.transform = `translate(${N.l - e}px,0) scaleY(${1 + 0.2 * u})`;
    st.setProperty('--u', u.toFixed(3));
    sh.style.opacity = u > 0.03 ? 1 : 0;
    sh.style.width = w + e * 2 + 'px';
    sh.style.transform = `translate(${N.l - e}px,0) scaleY(${1 + 0.2 * u})`;
    tune(w + e * 2, h - 10);
    return;
  }
  if (a === 'bounce') {
    const g = goal(),
      d = Math.abs((N.l + N.r) / 2 - (g[0] + g[1]) / 2);
    y = Math.min(30, d * 0.55);
  }
  if (a === 'jelly') sy = 1 - Math.min(0.3, Math.abs(N.vr - N.vl) / 5200 + Math.max(0, w - 90) / 420);
  st.width = w + 'px';
  st.transform = `translate(${N.l}px,${y}px) scaleY(${sy})`;
}
function step(ms) {
  const dt = Math.min(0.032, (ms - N.t) / 1000 || 0.016);
  N.t = ms;
  let [gl, gr] = drag?.mv ? [drag.x - drag.w / 2, drag.x + drag.w / 2] : goal() || [N.l, N.r];
  const dir = gl + gr > N.l + N.r ? 1 : -1,
    far = Math.abs(gl - N.l) + Math.abs(gr - N.r);
  const K = { ios: [420, 250, 25], jelly: [520, 170, 24], bounce: [260, 260, 21], glow: [300, 300, 30], label: [420, 330, 34] }[L.nanim] || [300, 300, 30],
    [kl, kr] = drag?.mv ? [900, 900] : dir > 0 ? [K[1], K[0]] : [K[0], K[1]];
  for (let i = 0; i < 2; i++) {
    const h = dt / 2;
    N.vl += ((gl - N.l) * kl - N.vl * K[2]) * h;
    N.l += N.vl * h;
    N.vr += ((gr - N.r) * kr - N.vr * K[2]) * h;
    N.r += N.vr * h;
    const gu = drag ? 1 : far > 26 ? 0.85 : 0;
    N.vu += ((gu - N.up) * 260 - N.vu * 19) * h;
    N.up += N.vu * h;
  }
  put();
  const rest = !drag && far < 0.4 && Math.abs(N.vl) + Math.abs(N.vr) < 3 && Math.abs(N.up) + Math.abs(N.vu) < 0.02;
  if (rest && ms > N.until) {
    [N.l, N.r] = [gl, gr];
    N.vl = N.vr = N.up = N.vu = 0;
    put();
    N.raf = 0;
  } else N.raf = requestAnimationFrame(step);
}
function lens(jump) {
  const g = goal();
  if (!g) return;
  if (jump || !N.init || still.matches) {
    N.init = 1;
    [N.l, N.r] = g;
    N.vl = N.vr = N.up = N.vu = 0;
    put();
  }
  N.until = performance.now() + (L.nanim === 'label' ? 450 : 0);
  if (!N.raf && !still.matches) {
    N.t = performance.now();
    N.raf = requestAnimationFrame(step);
  }
}
new MutationObserver(() => {
  lens();
}).observe(nav, { subtree: true, attributes: true, attributeFilter: ['class'], childList: false });
const at = (x) =>
  tabs.reduce((a, b) => {
    const c = (n) => {
      const r = n.getBoundingClientRect();
      return Math.abs(r.left + r.width / 2 - x);
    };
    return c(b) < c(a) ? b : a;
  });
nav.addEventListener('pointerdown', (e) => {
  drag = { x0: e.clientX, x: 0, w: N.r - N.l, mv: false };
  nav.classList.add('press');
  lens();
});
addEventListener('pointermove', (e) => {
  if (!drag) return;
  if (!drag.mv && Math.abs(e.clientX - drag.x0) < 8) return;
  drag.mv = true;
  const r = nav.getBoundingClientRect(),
    k = nav.clientWidth / r.width;
  drag.x = Math.max(drag.w / 2 + 3, Math.min(nav.clientWidth - drag.w / 2 - 3, (e.clientX - r.left) * k));
  const b = at(e.clientX);
  tabs.forEach((t) => t.classList.toggle('hot', t === b));
});
const drop = (e) => {
  const d = drag;
  if (!d) return;
  drag = null;
  nav.classList.remove('press');
  tabs.forEach((t) => t.classList.remove('hot'));
  if (d.mv && e.type === 'pointerup') {
    const b = at(e.clientX);
    swallow = true;
    setTimeout(() => {
      swallow = false;
    }, 0);
    if (b !== onTab()) b.click();
  }
  lens();
};
addEventListener('pointerup', drop);
addEventListener('pointercancel', drop);
nav.addEventListener(
  'click',
  (e) => {
    if (swallow && e.isTrusted) {
      e.stopPropagation();
      e.preventDefault();
    }
  },
  true,
);
// lentila iOS: mărește și îndoaie pictogramele de sub ea (Chromium / Android WebView)
let im2 = null;
function lensMap() {
  if (!chromium || im2) return;
  const q3 = 3,
    w = 96 * q3,
    h = 56 * q3,
    c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const x = c.getContext('2d'),
    im = x.createImageData(w, h),
    r = h / 2,
    z = 12 * q3;
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      const px = i < r ? i - r : i > w - r ? i - (w - r) : 0,
        py = j - r + 0.5,
        q = Math.hypot(px, py),
        d = r - q,
        m = d > z || d < 0 ? 0 : (1 - d / z) ** 2.4,
        k = q || 1,
        o = (j * w + i) * 4;
      im.data[o] = 128 - ((i - w / 2) * 0.42) / q3 + (70 * m * px) / k;
      im.data[o + 1] = 128 - (py * 0.55) / q3 + (70 * m * py) / k;
      im.data[o + 2] = 128;
      im.data[o + 3] = 255;
    }
  x.putImageData(im, 0, 0);
  const d = document.createElement('div');
  d.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
  d.innerHTML = `<svg width="0" height="0"><filter id="lgl" x="0" y="0" width="96" height="56" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="${c.toDataURL()}" x="0" y="0" width="96" height="56" preserveAspectRatio="none" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="34" xChannelSelector="R" yChannelSelector="G"/></filter></svg>`;
  document.body.append(d);
  im2 = [$('#lgl'), $('#lgl feImage')];
  R.dataset.lg = 1;
}
let tw = 0;
function tune(w, h) {
  if (!im2) return;
  w = Math.round(w);
  if (w === tw) return;
  tw = w;
  for (const q of im2) {
    q.setAttribute('width', w);
    q.setAttribute('height', Math.round(h));
  }
}
// bara se strânge când derulezi în jos (iOS)
let sy0 = 0;
addEventListener(
  'scroll',
  () => {
    const y = scrollY,
      d = y - sy0;
    if (Math.abs(d) < 6) return;
    sy0 = y;
    const m = L.nanim === 'ios' && L.nav === 'island' && d > 0 && y > 60;
    if (m !== (R.dataset.mini === '1')) {
      if (m) R.dataset.mini = 1;
      else delete R.dataset.mini;
      const t0 = performance.now();
      N.until = t0 + 420;
      lens();
      N.until = t0 + 420;
    }
    closeIsle();
  },
  { passive: true },
);
const navReady = fetch('img/sets/nav.json')
  .then((r) => r.json())
  .then((d) => {
    for (const b of tabs) {
      const s = document.createElement('i');
      s.className = 'nvi';
      s.innerHTML = d[b.dataset.tab].join('');
      b.prepend(s);
    }
    lens(1);
    refr();
  });
// ---------- pictograme: imaginile aplicației și emoji-urile din text
const cache = {};
const load = (n) => cache[n] || (cache[n] = fetch(`img/sets/${n}.json`).then((r) => r.json()));
const FLAG = {
  '🇩🇪': '<path fill="#111" d="M0 0h24v6H0z"/><path fill="#d00" d="M0 6h24v6H0z"/><path fill="#fc0" d="M0 12h24v6H0z"/>',
  '🇷🇴': '<path fill="#002b7f" d="M0 0h8v18H0z"/><path fill="#fcd116" d="M8 0h8v18H8z"/><path fill="#ce1126" d="M16 0h8v18h-8z"/>',
  '🇦🇹': '<path fill="#c8102e" d="M0 0h24v18H0z"/><path fill="#fff" d="M0 6h24v6H0z"/>',
  '🇨🇭': '<path fill="#d52b1e" d="M0 0h24v18H0z"/><path fill="#fff" d="M10.5 4h3v10h-3zM7 7.5h10v3H7z"/>',
};
for (const k in FLAG)
  FLAG[k] =
    'data:image/svg+xml,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -3 24 24" width="96" height="96"><clipPath id="c"><rect width="24" height="18" rx="3.5"/></clipPath><g clip-path="url(#c)">${FLAG[k]}</g></svg>`,
    );
const key = (s) => s.replace(/\uFE0F/g, '');
const byFile = Object.fromEntries(Object.entries(ICONS).map(([e, n]) => [n, key(e)]));
const RX = /(?:[\u{1F1E6}-\u{1F1FF}]{2}|\p{Extended_Pictographic}\uFE0F?(?:\u200D\p{Extended_Pictographic}\uFE0F?)*)/gu;
let set = null;
const MOVE = Object.entries({
  spin: '🔁🔄♻⚙🧭⚽🔀🧊',
  swing: '👋🎓🏅🥇🥈🥉📞💡🎧🩺⚖🛍🎄',
  flick: '🔥',
  beat: '❤🎯⭐🌟✅💊🧠🛡💎❌☑💯👁',
  bob: '🏠🏢🏙🏛🏦🏥💼🛋🎭🧘🐷💶🗺🧰💾📂☕🍲🤖👨‍👩‍👧',
  shake: '⏰⏱📱⚠🪤⏳🔬🧪🎲⏹⏸',
  drive: '🚗🚌🚆✈🛒▶⏭⏮🐢',
  flip: '🃏📋📖📘📚📗📑📰🎬🔤📄',
  grow: '📈📊🌱➕🏆🧩',
  pulse: '👂🗣🎤🎙🔊💬',
  write: '✍📝🖍🎨📏',
  pop: '🎉✨💫👍💪🤝⚡😕🙂😎',
}).flatMap(([k, s]) => (s.match(RX) || []).map((e) => [key(e), k]));
const MOV = Object.fromEntries(MOVE);
const KF = {
  spin: '0%,52%{transform:rotate(0)}88%,100%{transform:rotate(360deg)}',
  swing: '0%,56%,100%{transform:rotate(0)}64%{transform:rotate(-16deg)}73%{transform:rotate(13deg)}82%{transform:rotate(-8deg)}91%{transform:rotate(4deg)}',
  flick:
    '0%,100%{transform:scale(1) rotate(-2deg)}20%{transform:scale(.96,1.1) rotate(2deg)}40%{transform:scale(1.04,.97)}60%{transform:scale(.95,1.12) rotate(-2deg)}80%{transform:scale(1.03,1) rotate(2deg)}',
  beat: '0%,58%,100%{transform:scale(1)}66%{transform:scale(1.2)}74%{transform:scale(.96)}82%{transform:scale(1.13)}90%{transform:scale(1)}',
  bob: '0%,50%,100%{transform:translateY(0)}62%{transform:translateY(-9%) scale(1.04,.98)}74%{transform:translateY(0) scale(1.06,.93)}84%{transform:translateY(-4%)}',
  shake: '0%,60%,100%{transform:none}65%,75%,85%{transform:translateX(-5%) rotate(-7deg)}70%,80%,90%{transform:translateX(5%) rotate(7deg)}',
  drive: '0%,52%{transform:none;opacity:1}66%{transform:translateX(75%);opacity:0}67%{transform:translateX(-75%);opacity:0}84%,100%{transform:none;opacity:1}',
  flip: '0%,54%{transform:scaleX(1)}67%{transform:scaleX(.08)}80%{transform:scaleX(1.06)}90%,100%{transform:scaleX(1)}',
  grow: '0%,54%{transform:scale(1)}58%{transform:scale(1,.3)}76%{transform:scale(1,1.14)}88%,100%{transform:scale(1)}',
  pulse: '0%,55%,75%,100%{transform:scale(1)}65%,85%{transform:scale(1.15)}',
  write:
    '0%,54%,100%{transform:none}62%{transform:translate(-8%,6%) rotate(-10deg)}70%{transform:translate(4%,6%) rotate(5deg)}78%{transform:translate(-2%,6%) rotate(-7deg)}88%{transform:translate(6%,2%) rotate(3deg)}',
  pop: '0%,56%{transform:none}62%{transform:scale(.78) rotate(-8deg)}72%{transform:scale(1.24) rotate(8deg)}84%{transform:scale(.97) rotate(-3deg)}92%,100%{transform:none}',
};
const uris = {};
const uri = (id, svg, e, mv) =>
  uris[id] ||
  (uris[id] =
    'data:image/svg+xml,' +
    encodeURIComponent(
      !mv
        ? svg
        : svg.replace(
            '>',
            `><style>.m{transform-box:fill-box;transform-origin:${/flick|grow/.test(MOV[e]) ? '50% 100%' : '50% 50%'};animation:k ${MOV[e] === 'flick' ? 1.1 : 3.6}s ease-in-out infinite}.draw *{stroke-dasharray:1;animation:d 4.2s ease-in-out infinite}@keyframes k{${KF[MOV[e]] || KF.bob}}@keyframes d{0%{stroke-dashoffset:1}26%,88%{stroke-dashoffset:0}100%{stroke-dashoffset:-1}}</style>`,
          ),
    ));
// pictogramele de sticlă iau puțin din culoarea fundalului
const mixHex = (a, b, q) => {
  const x = hex(a),
    y = hex(b);
  return (
    '#' +
    x
      .map((v, i) =>
        Math.round(v + (y[i] - v) * q)
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')
  );
};
const tint = (svg) => svg.replace(/#(c9d2e6|eef2fb)/g, (c) => mixHex(c, P.link, 0.38)).replace(/#(33415f|131b2e)/g, (c) => mixHex(c, P.link, 0.45));
const HOT = '.step.next, .big-emoji, .hero, #hud, #toast, .fb, .xpwin, .bdg.on, .tn, .now';
const src = (e, el) => {
  if (FLAG[e]) return FLAG[e];
  if (!set) return null;
  const tx = !el.closest('.ic, .tn, .big-emoji') && !el.dataset?.n,
    dk = P && !P.light,
    v = tx ? (dk && set.td ? 'td' : set.t ? 't' : dk && set.d ? 'd' : 'l') : dk && set.d ? 'd' : 'l',
    s = set[v]?.[e] || set.l[e];
  if (!s) return null;
  const mv = !still.matches && (L.imove === 'all' || (L.imove === 'soft' && !!el.closest(HOT)));
  return uri([L.icons, v, e, mv, L.icons === 'glass' ? L.color + L.custom : ''].join(), L.icons === 'glass' ? tint(s) : s, e, mv);
};
function icons(root) {
  if (!set) return;
  for (const i of root.querySelectorAll('img[data-n]')) {
    const s = src(byFile[i.dataset.n], i);
    if (!i.dataset.o) i.dataset.o = i.src;
    if (s && i.src !== s) i.src = s;
  }
  const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, (n) => (/^(TEXTAREA|OPTION|SCRIPT|STYLE)$/.test(n.parentNode.nodeName) ? 2 : 1));
  const ts = [];
  while (tw.nextNode()) {
    RX.lastIndex = 0;
    if (RX.test(tw.currentNode.data)) ts.push(tw.currentNode);
  }
  for (const t of ts) {
    const f = document.createDocumentFragment();
    let last = 0,
      hit = false;
    RX.lastIndex = 0; // matchAll pornește de unde a rămas test()
    for (const m of t.data.matchAll(RX)) {
      const e = key(m[0]),
        s = e === '▶' && !t.parentElement.closest('.ic, .tn') ? null : src(e, t.parentElement);
      if (!s) continue;
      hit = true;
      f.append(t.data.slice(last, m.index));
      const i = new Image();
      i.className = 'emo';
      i.alt = m[0];
      i.dataset.e = e;
      i.src = s;
      f.append(i);
      last = m.index + m[0].length;
    }
    if (hit) {
      f.append(t.data.slice(last));
      t.replaceWith(f);
    }
  }
}
function unicons() {
  document.querySelectorAll('img.emo').forEach((i) => i.replaceWith(i.alt));
  document.querySelectorAll('img[data-o]').forEach((i) => {
    i.src = i.dataset.o;
  });
  document.body.normalize();
}
// ---------- scena de pe ecranul Azi: SVG pe straturi sau machetă 3D
const PL = Object.keys(CITY);
const clock = () => {
  const h = new Date().getHours();
  return h >= 5 && h < 11 ? 'dimineata' : h < 18 && h >= 11 ? 'zi' : h >= 18 && h < 22 ? 'seara' : 'noapte';
};
let peek = ''; // alt oraș, atins cu degetul: ține până la repornire, alegerea din Setări rămâne
const pick = () => ({
  city: peek || (CITY[L.city] ? L.city : PL[(Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5) + 3) % PL.length]),
  time: HI[L.time] ? L.time : clock(),
  weather: L.weather === 'auto' ? (new Date().getMonth() === 11 ? 'craciun' : 'senin') : L.weather,
  style: L.scene,
});
let S3 = null,
  m3 = null,
  tx = null,
  txc = '';
const nextCity = () => {
  const c = pick().city,
    old = $('.scene');
  if (old) {
    const g = old.cloneNode(true);
    g.className = 'scgh';
    g.querySelectorAll('[id]').forEach((x) => {
      if (x.id !== 'train') return;
      x.removeAttribute('id');
    });
    const s = S3?.still();
    if (s) g.style.backgroundImage = `url(${s})`;
    sgh = g;
  }
  peek = PL[(PL.indexOf(c) + 1) % PL.length];
  refresh();
};
let sgh = null;
function addScene() {
  const h = $('.card.hero') || $('.lkprev'),
    old = $('.scene');
  if (!h || !L.town) {
    old?.remove();
    if (S3) {
      S3.stop();
      S3 = null;
    }
    return;
  }
  const o = pick(),
    k = JSON.stringify(o);
  if (old && old.dataset.k === k) return;
  if (S3) {
    S3.stop();
    S3 = null;
  }
  old?.remove();
  const st = [...document.querySelectorAll('.step[data-b]')],
    n = st.length || 5,
    done = st.filter((x) => x.classList.contains('done')).length;
  o.done = done;
  o.n = n;
  const d = document.createElement('div');
  d.className = 'scene s-' + o.style;
  d.dataset.k = k;
  d.title = 'Atinge pentru alt oraș';
  let ink = '#fff';
  if (o.style === '3d') {
    ink = o.time === 'seara' || o.time === 'noapte' || o.weather === 'ploua' ? '#fff' : '#10294a';
    const b = document.createElement('div');
    b.className = 'dio';
    d.append(b);
    h.prepend(d);
    (m3 || (m3 = import('./vendor/scene3d.js')))
      .then((m) => {
        if (!b.isConnected || S3) return;
        S3 = m.scene3d(b, { ...o, onTap: nextCity });
      })
      .catch(() => {
        b.remove();
        d.insertAdjacentHTML('afterbegin', scene2d({ ...o, style: 'ilustratie', from: 20 }).svg);
      });
  } else {
    const r = scene2d({ ...o, from: tx !== null && txc === o.city ? tx : -160 });
    ink = r.ink;
    d.innerHTML = r.svg;
    d.onclick = nextCity;
    h.prepend(d);
    const t = $('#train', d);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        tx = r.x;
        txc = o.city;
        t.style.transform = `translateX(${r.x}px)`;
      }),
    );
  }
  d.insertAdjacentHTML(
    'beforeend',
    `<p style="color:${ink}">${HI[o.time]}<small>${!h.matches('.hero') ? CITY[o.city] : done >= n ? 'Ai ajuns la destinație' : `${CITY[o.city]} · stația ${done} din ${n}`}</small></p>`,
  );
  if (sgh) {
    d.append(sgh);
    const g = sgh;
    sgh = null;
    g.animate(
      [
        { clipPath: 'inset(0 0 0 0)', transform: 'none' },
        { clipPath: 'inset(0 100% 0 0)', transform: 'translateX(-24px)' },
      ],
      { duration: 620, easing: 'cubic-bezier(.6,0,.2,1)', fill: 'forwards' },
    ).onfinish = () => g.remove();
  }
}
addEventListener('pointermove', (e) => {
  const s = $('.scene svg');
  if (s) s.style.setProperty('--px', ((e.clientX / innerWidth - 0.5) * -16).toFixed(1));
});
addEventListener(
  'scroll',
  () => {
    const s = $('.scene svg, .scene .dio');
    if (s && scrollY < 320) s.style.setProperty('--py', (scrollY * 0.16).toFixed(1));
  },
  { passive: true },
);
// ---------- insula de sus: titlul crește într-un card, ca Dynamic Island. Arc cu masă mică la deschidere, se trage în sus ca să se închidă
let isle = null;
const NM = { home: 'Azi', lessons: 'Curs', cards: 'Antrenament', ai: 'Profesor', stats: 'Progres' };
const spring = (z, w) => {
  const o = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40,
      q = Math.sqrt(1 - z * z);
    o.push((1 - Math.exp(-z * w * t) * (Math.cos(w * q * t) + (z / q) * Math.sin(w * q * t))).toFixed(4));
  }
  o[40] = 1;
  return `linear(${o.join()})`;
};
const SPR = CSS.supports('transition-timing-function', 'linear(0,1)')
  ? [spring(0.62, 11), spring(0.86, 9)]
  : ['cubic-bezier(.3,1.35,.5,1)', 'cubic-bezier(.3,.9,.3,1)'];
const pillBox = () => {
  const r = $('#title').getBoundingClientRect();
  return { top: r.top + 'px', left: r.left + 'px', width: r.width + 'px', height: r.height + 'px', borderRadius: r.height / 2 + 'px' };
};
function closeIsle() {
  if (!isle) return;
  const i = isle,
    t = $('#title');
  isle = null;
  const b = i.getBoundingClientRect(),
    from = { top: b.top + 'px', left: b.left + 'px', width: b.width + 'px', height: b.height + 'px', borderRadius: '34px' };
  i.getAnimations({ subtree: true }).forEach((a) => a.cancel());
  i.style.transform = '';
  i.style.pointerEvents = 'none';
  const D = still.matches ? 1 : 380;
  i.querySelectorAll('.isb > *').forEach((x) =>
    x.animate([{ opacity: getComputedStyle(x).opacity }, { opacity: 0, filter: 'blur(6px)' }], { duration: D * 0.32, fill: 'forwards' }),
  );
  $('#iscr')
    ?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: D * 0.8, fill: 'forwards' })
    .finished.then(
      (a) => a.effect.target.remove(),
      () => {},
    );
  t.style.opacity = '';
  t.animate([{ opacity: 0 }, { opacity: 0, offset: 0.55 }, { opacity: 1 }], { duration: D });
  i.animate(
    [
      { ...from, opacity: 1 },
      { opacity: 1, offset: 0.6 },
      { ...pillBox(), opacity: 0 },
    ],
    { duration: D, easing: SPR[1], fill: 'forwards' },
  ).onfinish = () => i.remove();
}
function dayInfo() {
  const days = St.S().days,
    w = [];
  for (let j = 6; j >= 0; j--) {
    const d = new Date();
    d.setDate(d.getDate() - j);
    w.push(['D', 'L', 'M', 'M', 'J', 'V', 'S'][d.getDay()], days[St.dayKey(d.getTime())]?.xp || 0);
  }
  return { xp: w[13], goal: (St.settings().dailyGoal || 60) * 2, w };
}
function openIsle() {
  if (isle) return closeIsle();
  $('#iscr')?.remove();
  const t = $('#title'),
    day = dayInfo(),
    pc = Math.min(100, Math.round((day.xp / day.goal) * 100)),
    hud = $('#hud').textContent.match(/\d+/g) || [0, 0],
    tb = onTab();
  const s = document.createElement('div');
  s.id = 'iscr';
  document.body.append(s);
  const i = document.createElement('div');
  i.id = 'isle';
  i.dataset.t = t.textContent;
  i.setAttribute('role', 'dialog');
  i.setAttribute('aria-label', t.textContent);
  const wk = [];
  for (let j = 0; j < day.w.length; j += 2) wk.push(`<span class="${day.w[j + 1] ? 'on' : ''}${j === 12 ? ' td' : ''}"><i></i>${day.w[j]}</span>`);
  i.innerHTML = `<div class="isb"><div class="ist"><span class="isi">${tb?.querySelector('.nvi')?.innerHTML || ''}</span><span><small></small><h2></h2></span></div><div class="ism"><span class="ring"><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="25"/><circle class="rp" cx="30" cy="30" r="25" pathLength="100" stroke-dasharray="${pc} 100"/></svg><b>0%</b></span><span><strong>${day.xp} din ${day.goal}</strong> puncte azi<br><strong>${hud[0]}</strong> zile la rând</span></div><div class="isw" aria-label="Ultimele 7 zile">${wk.join('')}</div><div class="isa"><button data-g="go">Continuă sesiunea</button><button data-g="find">Caută</button></div><span class="isg"></span></div>`;
  $('small', i).textContent = tb && !$('#back').hidden ? 'În ' + NM[tb.dataset.tab] : 'Ești în';
  $('h2', i).textContent = t.textContent;
  document.body.append(i);
  isle = i;
  const from = pillBox(),
    w = Math.min(innerWidth - 16, 440),
    top = Math.max(8, parseFloat(from.top) - 4);
  i.style.cssText = `top:${top}px;left:${(innerWidth - w) / 2}px;width:${w}px`;
  $('.isb', i).style.width = w + 'px';
  const h = i.offsetHeight;
  i.style.height = h + 'px';
  t.style.opacity = 0;
  const num = $('.ring b', i);
  if (still.matches) {
    num.textContent = pc + '%';
    return;
  }
  i.animate([from, { top: top + 'px', left: (innerWidth - w) / 2 + 'px', width: w + 'px', height: h + 'px', borderRadius: '34px' }], {
    duration: 720,
    easing: SPR[0],
  });
  s.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
  // titlul din bară zboară la locul lui din card, restul apare pe rând
  const h2 = $('h2', i),
    b = t.getBoundingClientRect(),
    k = 17 / 22;
  h2.animate([{ transform: `translate(${b.left + 12 - (innerWidth - w) / 2 - 22 - 54}px, ${-22}px) scale(${k})` }, { transform: 'none' }], {
    duration: 560,
    easing: SPR[1],
  });
  [$('.isi', i), $('small', i), ...[...$('.isb', i).children].slice(1)].forEach((x, j) =>
    x.animate(
      [
        { opacity: 0, transform: 'translateY(-14px) scale(.94)', filter: 'blur(8px)' },
        { opacity: 1, transform: 'none', filter: 'blur(0)' },
      ],
      { duration: 420, delay: 90 + j * 48, easing: SPR[1], fill: 'backwards' },
    ),
  );
  $('.rp', i).animate([{ strokeDasharray: '0 100' }, { strokeDasharray: pc + ' 100' }], {
    duration: 900,
    delay: 220,
    easing: 'cubic-bezier(.2,.8,.2,1)',
    fill: 'backwards',
  });
  const t0 = performance.now() + 220;
  (function cnt(n) {
    if (!i.isConnected) return;
    const q = Math.max(0, Math.min(1, (n - t0) / 900));
    num.textContent = Math.round(pc * (1 - (1 - q) ** 3)) + '%';
    if (q < 1) requestAnimationFrame(cnt);
  })(performance.now());
  i.querySelectorAll('.isw i').forEach((x, j) =>
    x.animate([{ transform: 'scale(0)' }, { transform: 'none' }], { duration: 480, delay: 330 + j * 38, easing: SPR[0], fill: 'backwards' }),
  );
}
{
  const t = $('#title');
  t.tabIndex = 0;
  t.setAttribute('role', 'button');
  t.addEventListener('click', () => openIsle());
  t.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openIsle();
    }
  });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeIsle();
  });
}
// trasă în sus se strânge după deget și se închide; în jos se întinde ca un elastic
let id = null;
addEventListener(
  'pointerdown',
  (e) => {
    if (!isle) return;
    if (!e.target.closest('#isle')) {
      if (!e.target.closest('#title')) {
        closeIsle();
        swallow = true;
        addEventListener(
          'pointerup',
          () =>
            setTimeout(() => {
              swallow = false;
            }, 30),
          { once: true },
        );
      }
      return;
    }
    id = { y: e.clientY, d: 0 };
  },
  true,
);
addEventListener('pointermove', (e) => {
  if (!id || !isle) return;
  id.d = e.clientY - id.y;
  const d = id.d;
  isle.style.transformOrigin = '50% 0';
  isle.style.transform =
    d < 0
      ? `translateY(${d * 0.25}px) scale(${Math.max(0.8, 1 + d / 900)}, ${Math.max(0.6, 1 + d / 420)})`
      : `scale(${1 - Math.min(0.03, d / 4000)}, ${1 + 0.09 * (1 - Math.exp(-d / 130))})`;
});
const endId = () => {
  const q = id;
  id = null;
  if (!q || !isle) return;
  if (q.d < -44) {
    swallow = true;
    setTimeout(() => {
      swallow = false;
    }, 30);
    return closeIsle();
  }
  const f = isle.style.transform;
  isle.style.transform = '';
  if (f) isle.animate([{ transform: f }, { transform: 'none' }], { duration: 560, easing: SPR[0] });
};
addEventListener('pointerup', endId);
addEventListener('pointercancel', endId);
document.addEventListener('click', (e) => {
  const g = e.target.closest('#isle [data-g]')?.dataset.g;
  if (!g) return;
  closeIsle();
  if (g === 'find') $('#srch').click();
  else {
    $('#nav [data-tab=home]').click();
    setTimeout(() => $('.hero .primary')?.click(), 60);
  }
});
document.addEventListener(
  'click',
  (e) => {
    if (swallow && e.isTrusted) {
      e.stopPropagation();
      e.preventDefault();
    }
  },
  true,
);
// ---------- răspuns corect: stele care zboară spre contor
function stars(fb) {
  const a = fb.getBoundingClientRect(),
    b = $('#hud').getBoundingClientRect();
  for (let i = 0; i < 6; i++) {
    const s = document.createElement('i');
    s.className = 'fly';
    s.innerHTML =
      '<svg viewBox="0 0 24 24"><path fill="#ffc21a" d="M12 2l3 6.500 7 .8-5.200 4.800 1.400 7L12 17.600 5.800 21.100l1.400-7L2 9.300l7-.8z"/></svg>';
    document.body.append(s);
    const x = a.left + 30 + i * 22,
      y = a.top + 14,
      X = b.left + b.width * 0.6,
      Y = b.top + 6;
    s.animate(
      [
        { transform: `translate(${x}px,${y}px) scale(.2)`, opacity: 0 },
        { transform: `translate(${x + (i - 3) * 16}px,${y - 46 - (i % 2) * 18}px) scale(1.15) rotate(60deg)`, opacity: 1, offset: 0.35 },
        { transform: `translate(${X}px,${Y}px) scale(.4) rotate(300deg)`, opacity: 0.9 },
      ],
      { duration: 820, delay: i * 55, easing: 'cubic-bezier(.5,0,.4,1)', fill: 'both' },
    ).onfinish = () => {
      s.remove();
      if (i === 5) $('#hud').animate([{ scale: 1 }, { scale: 1.08 }, { scale: 1 }], { duration: 280 });
    };
  }
}
// ---------- când alegi cât de bine știi un cuvânt: sticla de sus prinde slab culoarea butonului
let tk = 0;
const RATE = '.rate button, .big-btn, .ab-r, #known, #sure, #kn';
function glow(b) {
  const c = getComputedStyle(b),
    m = c.backgroundColor.match(/[\d.]+/g) || [],
    solid = m.length === 3 || +m[3] > 0.9;
  R.style.setProperty('--tc', solid ? c.backgroundColor : 'var(--ok)');
  R.dataset.tint = 1;
  clearTimeout(tk);
  tk = setTimeout(() => {
    delete R.dataset.tint;
  }, 650);
  if (still.matches) return;
  let g = $('#tint');
  if (!g) {
    g = document.createElement('i');
    g.id = 'tint';
    document.body.append(g);
  }
  g.getAnimations().forEach((a) => a.cancel());
  g.animate([{ opacity: 0, transform: 'translateY(-45%)' }, { opacity: 1, transform: 'none', offset: 0.3 }, { opacity: 1, offset: 0.5 }, { opacity: 0 }], {
    duration: 1250,
    easing: 'ease-out',
  });
}
document.addEventListener(
  'click',
  (e) => {
    const b = e.target.closest(RATE);
    if (b && !b.disabled) glow(b);
  },
  true,
);
// ---------- cardul „Aspect” din Setări (doar ce a cerut Victor să fie acolo)
const OPT = {
  bg: [
    ['static', 'Static'],
    ['live', 'Animat'],
  ],
  town: [
    [1, 'Arată'],
    [0, 'Ascunde'],
  ],
  nav: [
    ['island', 'Insulă'],
    ['full', 'Pe toată lățimea'],
  ],
  scene: [
    ['ilustratie', 'Ilustrație'],
    ['3d', 'Machetă 3D'],
    ['hartie', 'Hârtie'],
    ['neon', 'Neon'],
  ],
  city: [
    ['auto', 'Zilnic altul'],
    ['berlin', 'Berlin'],
    ['hamburg', 'Hamburg'],
    ['koln', 'Köln'],
    ['munchen', 'München'],
    ['alpi', 'Castelul Neuschwanstein'],
    ['wien', 'Viena'],
  ],
  weather: [
    ['auto', 'După sezon'],
    ['senin', 'Senin'],
    ['ploua', 'Ploaie'],
    ['ninge', 'Ninsoare'],
    ['craciun', 'Crăciun'],
  ],
  time: [
    ['auto', 'Ora de acum'],
    ['dimineata', 'Dimineață'],
    ['zi', 'Zi'],
    ['seara', 'Seară'],
    ['noapte', 'Noapte'],
  ],
  icons: [
    ['glass', 'Sticlă, un ton'],
    ['grad', 'Gradient'],
    ['solar', 'Solar'],
    ['flat', 'Microsoft plat'],
  ],
  nanim: [
    ['ios', 'Picătură de sticlă'],
    ['jelly', 'Jeleu'],
    ['bounce', 'Bulă care sare'],
    ['glow', 'Reflector'],
    ['label', 'Pastilă cu nume'],
  ],
};
const seg = (k) =>
  `<div class="seg">${OPT[k].map(([v, t]) => `<button data-k="${k}" data-v="${v}" class="${L[k] === v ? 'on' : ''}" aria-pressed="${L[k] === v}">${t}</button>`).join('')}</div>`;
const sel = (k, t) =>
  `<label>${t} <select data-k="${k}">${OPT[k].map(([v, n]) => `<option value="${v}" ${L[k] === v ? 'selected' : ''}>${n}</option>`).join('')}</select></label>`;
let samples = null;
export function lookCard(box) {
  const sw = PAL.map(
    (p) =>
      `<button data-k="color" data-v="${p.id}" class="${L.color === p.id ? 'on' : ''}" aria-pressed="${L.color === p.id}" aria-label="${p.name}" title="${p.name}" style="background:linear-gradient(135deg,${p.blobs[0]},${p.base} 50%,${p.blobs[1]})"></button>`,
  ).join('');
  box.className = 'card form lkset';
  box.innerHTML = `<h3>Aspect</h3>
    <b class="small">Fundal</b>${seg('bg')}
    <b class="small">Culoarea fundalului</b><div class="sw">${sw}<input type="color" id="lkc" class="${L.color === 'custom' ? 'on' : ''}" aria-label="Culoarea ta" title="Culoarea ta" value="${L.custom}"></div>
    <b class="small">Orașul de pe Azi</b>${seg('town')}
    ${L.town ? `<div class="lkprev"></div>${sel('scene', 'Stilul orașului')}${sel('city', 'Locul')}${sel('weather', 'Vremea')}${sel('time', 'Ora')}` : ''}
    <b class="small">Pictograme</b><div class="lkico">${OPT.icons.map(([v, t]) => `<button data-k="icons" data-v="${v}" class="${L.icons === v ? 'on' : ''}" aria-pressed="${L.icons === v}"><span data-s="${v}"></span>${t}</button>`).join('')}</div>
    <b class="small">Bara de jos</b>${seg('nav')}${sel('nanim', 'Animația barei de jos')}`;
  const save = (p) => {
    Object.assign(S(), p);
    if ('city' in p) peek = '';
    St.save();
    apply().then(() => {
      if (box.isConnected) lookCard(box);
    });
  };
  box.querySelectorAll('button[data-k]').forEach((b) => {
    b.onclick = () => save({ [b.dataset.k]: b.dataset.k === 'town' ? +b.dataset.v : b.dataset.v });
  });
  box.querySelectorAll('select[data-k]').forEach((b) => {
    b.onchange = () => save({ [b.dataset.k]: b.value });
  });
  $('#lkc', box).onchange = (e) => save({ color: 'custom', custom: e.target.value });
  (samples || (samples = fetch('img/sets/mostre.json').then((r) => r.json()))).then(
    (d) =>
      box.querySelectorAll('[data-s]').forEach((s) => {
        const n = s.dataset.s;
        s.innerHTML = d[n][P.light ? 'l' : 'd'].map((x) => `<img alt="" src="data:image/svg+xml,${encodeURIComponent(n === 'glass' ? tint(x) : x)}">`).join('');
      }),
    () => {},
  );
}
// ---------- aplicare
const mo = new MutationObserver((ms) => refresh(ms));
const watch = () => mo.observe(document.body, { childList: true, subtree: true, characterData: true });
// la fiecare schimbare de ecran se uită doar la ce e nou, nu la toată pagina
function refresh(ms) {
  mo.disconnect();
  const t = $('#title').textContent;
  if (isle && isle.dataset.t !== t) closeIsle();
  const fb = $('.fb.ok');
  if (fb && !fb.dataset.s && !still.matches) {
    fb.dataset.s = 1;
    stars(fb);
  }
  addScene();
  if (!ms) icons(document.body);
  else {
    const el = new Set();
    for (const m of ms) {
      if (m.type === 'characterData') {
        if (m.target.parentElement) el.add(m.target.parentElement);
      } else
        for (const x of m.addedNodes) {
          const e = x.nodeType === 1 ? x : x.nodeType === 3 ? x.parentElement : null;
          if (e) el.add(e);
        }
    }
    for (const e of el) if (e.isConnected && !e.closest('svg, #isle, .scene')) icons(e);
  }
  watch();
}
let n = 0;
async function apply() {
  const my = ++n;
  L = { ...S(), ...FIXED };
  if (!OPT.icons.some(([v]) => v === L.icons)) L.icons = 'glass';
  const D = R.dataset;
  P = palette(L.color, L.custom);
  Object.assign(D, { look: 'on', tone: P.light ? 'light' : 'dark', btn: L.btn, nav: L.nav, nanim: L.nanim, isle: L.isle });
  delete D.mini;
  if (L.nanim === 'ios') lensMap();
  for (const k of ['base', 'btn', 'link', 'deep']) R.style.setProperty('--' + k, P[k]);
  $('meta[name=theme-color]').content = P.base;
  if (Capacitor.isNativePlatform()) SystemBars.setStyle({ style: P.light ? 'LIGHT' : 'DARK' }).catch(() => {});
  bg();
  const s = await load(L.icons).catch(() => null);
  if (my !== n) return;
  mo.disconnect();
  unicons();
  set = s;
  D.icons = L.icons;
  refresh();
  requestAnimationFrame(() => {
    lens(1);
    refr();
  });
}
// Pictogramele se așteaptă puțin, ca primul ecran să nu clipească; dacă întârzie, aplicația pornește oricum.
export function initLook() {
  document.body.prepend(cv);
  return Promise.race([
    Promise.all([apply(), navReady]).catch((e) => console.error('look', e)),
    new Promise((r) => {
      setTimeout(r, 1200);
    }),
  ]);
}
