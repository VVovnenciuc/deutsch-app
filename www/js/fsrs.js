// FSRS-5 (Free Spaced Repetition Scheduler) — implementare compactă.
// Parametrii impliciți din open-spaced-repetition (FSRS-5).
const W = [0.40255, 1.18385, 3.173, 15.69105, 7.1949, 0.5345, 1.4604, 0.0046,
  1.54575, 0.1192, 1.01925, 1.9395, 0.11, 0.29605, 2.2698, 0.2315, 2.9898,
  0.51655, 0.6621];
const DECAY = -0.5;
const FACTOR = 19 / 81;
export const DAY = 86400000;
export const RETENTION = 0.9;

const clampD = (d) => Math.min(10, Math.max(1, d));

export function retrievability(elapsedDays, s) {
  return Math.pow(1 + FACTOR * elapsedDays / s, DECAY);
}
function initD(g) { return clampD(W[4] - Math.exp(W[5] * (g - 1)) + 1); }
function initS(g) { return Math.max(0.1, W[g - 1]); }
function nextD(d, g) {
  const delta = -W[6] * (g - 3);
  const d2 = d + delta * (10 - d) / 9;
  return clampD(W[7] * initD(4) + (1 - W[7]) * d2);
}
function recallS(d, s, r, g) {
  const hard = g === 2 ? W[15] : 1;
  const easy = g === 4 ? W[16] : 1;
  return s * (1 + Math.exp(W[8]) * (11 - d) * Math.pow(s, -W[9]) *
    (Math.exp(W[10] * (1 - r)) - 1) * hard * easy);
}
function forgetS(d, s, r) {
  return Math.min(s, W[11] * Math.pow(d, -W[12]) * (Math.pow(s + 1, W[13]) - 1) *
    Math.exp(W[14] * (1 - r)));
}
function shortS(s, g) { return s * Math.exp(W[17] * (g - 3 + W[18])); }

export function intervalDays(s, ret = RETENTION) {
  return s / FACTOR * (Math.pow(ret, 1 / DECAY) - 1);
}

export function startOfDay(t) {
  const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime();
}

// Calculează noua stare a cardului. g: 1=Nu știu, 2=Greu, 3=Știu, 4=Ușor
export function schedule(card, g, now = Date.now(), maxIvl = 3650) {
  const c = { ...(card || {}) };
  if (!c.reps) {
    c.d = initD(g); c.s = initS(g);
  } else {
    const elapsed = Math.max(0, (now - (c.last || now)) / DAY);
    if (elapsed < 0.5) {
      c.s = Math.max(0.1, shortS(c.s, g));
    } else {
      const r = retrievability(elapsed, c.s);
      c.s = g === 1 ? forgetS(c.d, c.s, r) : recallS(c.d, c.s, r, g);
    }
    c.d = nextD(c.d, g);
    if (g === 1) c.lapses = (c.lapses || 0) + 1;
  }
  c.reps = (c.reps || 0) + 1;
  c.last = now;
  if (g === 1) {
    c.ivl = 0;
    c.due = now + 10 * 60 * 1000; // revine în aceeași zi
  } else {
    let ivl = Math.round(intervalDays(c.s));
    if (ivl > 3) ivl = Math.round(ivl * (0.95 + Math.random() * 0.1)); // mică variație
    ivl = Math.min(maxIvl, Math.max(1, ivl));
    c.ivl = ivl;
    c.due = startOfDay(now) + ivl * DAY;
  }
  return c;
}

// Previzualizare interval (zile) pentru fiecare buton
export function preview(card, now = Date.now()) {
  const out = {};
  for (const g of [1, 2, 3, 4]) {
    const c = schedule(card, g, now);
    out[g] = g === 1 ? '10 min' : fmtIvl(c.ivl);
  }
  return out;
}
export function fmtIvl(d) {
  if (d < 31) return d + ' z';
  if (d < 365) return Math.round(d / 30) + ' l';
  return (d / 365).toFixed(1) + ' a';
}
