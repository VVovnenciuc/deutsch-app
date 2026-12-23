// Regulile susținerii, fără interfață: când se poate cere, codurile, Laboratorul.
import { TIERS, KOFI, CHANNEL, LABS } from '../data/support.js';
const DAY = 864e5;
export const ASK_EVERY = 30 * DAY, QUIET_AFTER = 182 * DAY;

export const available = () => CHANNEL === 'github' && !!KOFI;
export const tierOf = (sup) => TIERS.find((t) => t.id === sup?.tier) || null;
// Cererea: cel mult o dată la 30 de zile și deloc 6 luni după o susținere.
export function canAsk(sup, now = Date.now()) {
  if (sup?.at && now - sup.at < QUIET_AFTER) return false;
  return !sup?.asked || now - sup.asked >= ASK_EVERY;
}
export const normCode = (s) => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
export async function tierByCode(code) {
  const c = normCode(code); if (!c) return null;
  const h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(c)))].map((b) => b.toString(16).padStart(2, '0')).join('');
  return TIERS.find((t) => t.hash === h) || null;
}
// Un cod mai mic introdus după unul mai mare nu scade nivelul.
export function applyTier(sup, tier, now = Date.now()) {
  const i = (id) => TIERS.findIndex((t) => t.id === id);
  if (i(tier.id) > i(sup.tier)) sup.tier = tier.id;
  sup.at = now;
}
export function labOn(id, sup, now = Date.now()) {
  const l = LABS.find((x) => x.id === id);
  return !l || now >= new Date(l.from + 'T00:00:00').getTime() || ['kaffee', 'schnitzel'].includes(sup?.tier);
}
// Praguri: `ask` = se poate cere susținerea. La 7 zile doar felicităm.
export const STREAKS = [[365, true], [100, true], [30, true], [7, false]];
export function milestones({ streak, levels, examPassed, chapters = [] }) {
  const out = [];
  for (const lv of levels) out.push({ id: 'lv' + lv, kind: 'level', lv, ask: true });
  if (examPassed) out.push({ id: 'exam', kind: 'exam', ask: true });
  for (const [n, ask] of STREAKS) if (streak >= n) out.push({ id: 's' + n, kind: 'streak', n, ask });
  for (const ch of chapters) out.push({ id: 'ch:' + ch, kind: 'chapter', ch, ask: false }); // scurt, fără cerere
  return out;
}

// linkul butoanelor de feedback: email cu subiectul, versiunea și nivelul completate
export const feedbackLink = (email, kind, info) => `mailto:${email}?subject=${encodeURIComponent(`VV Deutsch – ${kind}`)}&body=${encodeURIComponent(`\n\n\n—\n${info}`)}`;
