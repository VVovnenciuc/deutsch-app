// Calculele pentru ecranele de felicitare, fără interfață.
import { dayKey } from './store.js';

const keyAgo = (i, now) => { const d = new Date(now); d.setDate(d.getDate() - i); return dayKey(d.getTime()); };
// Suma pe zilele [from, from + n), numărate înapoi de azi (0 = azi).
export function period(days, n, from = 0, now = Date.now()) {
  const r = { sec: 0, ok: 0, bad: 0, newc: 0, active: 0 };
  for (let i = from; i < from + n; i++) {
    const d = days[keyAgo(i, now)]; if (!d) continue;
    r.sec += d.time || 0; r.ok += d.ok || 0; r.bad += d.bad || 0; r.newc += d.newc || 0;
    if (d.time >= 60) r.active++;
  }
  return r;
}
export const accOf = (p) => (p.ok + p.bad ? Math.round(100 * p.ok / (p.ok + p.bad)) : null);
// Cu cât a crescut precizia față de perioada dinainte; null dacă nu a crescut sau sunt prea puține răspunsuri.
export function accGain(days, n, now = Date.now()) {
  const a = period(days, n, 0, now), b = period(days, n, n, now);
  if (a.ok + a.bad < 30 || b.ok + b.bad < 30) return null;
  const g = accOf(a) - accOf(b); return g > 0 ? g : null;
}
// Câte cuvinte știa acum ~30 de zile: din instantaneul zilei sau, dacă lipsește, din cuvintele noi adăugate între timp.
export function wordsMonthAgo(days, wordsNow, now = Date.now()) {
  const first = keyAgo(29, now);
  if (!Object.keys(days).some((k) => k <= first)) return null;
  for (let i = 29; i <= 36; i++) { const w = days[keyAgo(i, now)]?.words; if (w !== undefined) return w; }
  return Math.max(0, wordsNow - period(days, 30, 0, now).newc);
}
// „5 cuvinte”, „20 de cuvinte”, „101 cuvinte”
export const nr = (n, one, many) => (n === 1 ? `1 ${one}` : `${n} ${n === 0 || (n % 100 >= 1 && n % 100 <= 19) ? '' : 'de '}${many}`);
export const duration = (sec) => { const m = Math.round(sec / 60); return m >= 120 ? nr(Math.round(m / 60), 'oră', 'ore') : `${m} min`; };

// scorul de acum față de data trecută (0–1); prev lipsă = prima încercare
export function compareScore(score, prev, best) {
  if (prev === undefined || prev === null) return '';
  const P = (x) => Math.round(x * 100); const a = P(prev), b = P(score);
  if (b > a) return `📈 De la ${a}% data trecută la ${b}% acum${best !== undefined && b > P(best) ? '. Cel mai bun rezultat al tău!' : '.'}`;
  if (b === a) return `Același scor ca data trecută: ${b}%.`;
  return `Data trecută ai avut ${a}%. Cel mai bun rezultat al tău rămâne ${Math.max(P(best ?? prev), b)}%.`;
}
// cea mai bună și cea mai slabă parte dintr-un examen: { lesen: 72, … }
export function bestAndWorst(sec) {
  const e = Object.entries(sec).sort((a, b) => b[1] - a[1]);
  return { best: e[0][0], worst: e[e.length - 1][0] };
}
// câte zile întregi au trecut fără învățat, de la ultima zi activă până azi
export function daysAway(days, isActive, dayKey, now = Date.now()) {
  const last = Object.keys(days).filter((k) => k < dayKey(now) && isActive(days[k])).sort().pop();
  if (!last) return 0;
  return Math.max(0, Math.round((new Date(dayKey(now) + 'T12:00:00') - new Date(last + 'T12:00:00')) / 864e5) - 1);
}
