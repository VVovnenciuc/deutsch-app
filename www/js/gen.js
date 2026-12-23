// Generator de exerciții suplimentare (offline), pe baza cuvintelor învățate.
import { WORDS, VERBS, pluralOf, pluralOnly } from './data.js';
import { S, isMissed } from './store.js';
import { GENDER_HINTS } from '../data/article_rules.js';

export const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);

export function learnedWords() {
  const cards = S().cards;
  return WORDS.filter((w) => cards[w.id] && (cards[w.id].reps > 0 || cards[w.id].known));
}

// ---------------------------------------------------------------- variante: același lucru exersat altfel
const plain = (h) => String(h || '').replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
export const itemKey = (it) => it.key || it.id || `${it.rule || ''}|${it.wid || ''}|${plain(it.q)}`;

// Alege aleatoriu un exercițiu nefolosit în sesiune și negreșit data trecută;
// dacă `strict` e fals, acceptă și unul greșit mai demult. null = nu există altul.
export function pickVariant(cands, used, strict = false) {
  const free = cands.filter((c) => c && !used.has(itemKey(c)));
  const good = free.filter((c) => !isMissed(itemKey(c)));
  const pool = good.length || strict ? good : free;
  return pool.length ? pool[Math.floor(Math.random() * pool.length)] : null;
}
// n exerciții la întâmplare: întâi cele nefăcute, la urmă cele greșite exact data trecută
export function pickFresh(exs, n, { ordered = false } = {}) {
  const cards = S().cards;
  const score = (e) => (isMissed(itemKey(e)) ? 2 : cards[e.id]?.reps ? 1 : 0);
  const out = shuffle(exs).sort((a, b) => score(a) - score(b)).slice(0, n);
  return ordered ? out.sort((a, b) => exs.indexOf(a) - exs.indexOf(b)) : out;
}

// Indiciu de gen după terminație
export function articleHint(w) {
  const n = (w.noun || '').split(' ').pop().toLowerCase();
  const compound = '💡 La cuvintele compuse, articolul e dat de ULTIMUL cuvânt (das Haus + die Tür → die Haustür).';
  if (pluralOnly(w)) return '💡 Se folosește la plural, iar la plural articolul e mereu die.';
  for (const [re, g, txt] of GENDER_HINTS) if (re.test(n)) return g === w.gender ? `💡 ${txt}.` : `⚠️ Aici e o excepție. Regula: ${txt}.`;
  return n.length >= 9 ? compound : '';
}

export const ART_FORMS = {
  art: { opts: ['der', 'die', 'das'], q: (n) => `___ ${n}`, ask: 'Ce articol are?' },
  dem: { opts: ['dieser', 'diese', 'dieses'], q: (n) => `___ ${n}`, ask: 'acest / această: alege forma potrivită' },
  pron: { opts: ['er', 'sie', 'es'], q: (n) => `${n} → ___`, ask: 'Cu ce pronume îl înlocuiești?' },
};
const GI = { m: 0, f: 1, n: 2 };
export function articleForms(w) {
  return Object.entries(ART_FORMS).map(([k, f]) => ({
    t: 'mc', rule: 'gen-art', nid: w.id, key: `gen-art|${w.id}|${k}`,
    q: `${f.ask}<br><span class="big">${f.q(w.noun)}</span> <span class="muted">(${w.ro})</span>`,
    opts: f.opts, a: [f.opts[GI[w.gender]]], fixedOrder: true, say: w.de,
    ex: `${w.de}. ${articleHint(w) || 'Învață substantivul mereu împreună cu articolul.'}`,
  }));
}
const one = (a) => a[Math.floor(Math.random() * a.length)];
export function articleItems(n = 8) {
  const nouns = learnedWords().filter((w) => w.noun && !pluralOnly(w));
  return pick(nouns, n).map((w) => one(articleForms(w)));
}

function wrongPlurals(w) {
  const n = w.noun; const i = Math.max(n.lastIndexOf('a'), n.lastIndexOf('o'), n.lastIndexOf('u'));
  const j = i > 0 && n.slice(i - 1, i + 1) === 'au' ? i - 1 : i;
  const um = j > 0 ? n.slice(0, j) + { a: 'ä', o: 'ö', u: 'ü' }[n[j]] + n.slice(j + 1) : null;
  const ends = /e$/.test(n) ? ['n', 's', ''] : ['e', 'en', 'er', 's', ''];
  const all = [...ends.map((e) => n + e), ...(um ? [um, um + (/e$/.test(n) ? 'n' : 'e'), um + (/e$/.test(n) ? '' : 'er')] : [])];
  return shuffle([...new Set(all)].filter((x) => x !== w.info)).slice(0, 3);
}
const hasPlural = (w) => w.noun && w.info && w.info !== '—' && w.info !== '-' && !pluralOnly(w);
export function pluralForms(w) {
  const ex = `${w.de} → ${pluralOf(w)}. La plural articolul este mereu „die”. Terminații frecvente: -e, -er (+umlaut), -n/-en (feminine), -s (cuvinte străine).`;
  const base = { rule: 'gen-pl', nid: w.id, ex };
  return [
    { ...base, t: 'type', q: `Scrie pluralul: <b>${w.de}</b> → die _____ <span class="muted">(${w.ro})</span>`, a: [w.info, 'die ' + w.info], say: pluralOf(w) },
    { ...base, t: 'mc', q: `Care e pluralul corect? <b>${w.de}</b> <span class="muted">(${w.ro})</span>`, opts: [w.info, ...wrongPlurals(w)].map((x) => 'die ' + x), a: ['die ' + w.info], say: pluralOf(w) },
    { ...base, t: 'type', q: `Scrie singularul, cu articol: <b>${pluralOf(w)}</b> <span class="muted">(${w.ro})</span>`, a: [w.de], say: w.de },
  ];
}
export function pluralItems(n = 6) {
  return pick(learnedWords().filter(hasPlural), n).map((w) => one(pluralForms(w)));
}

const PRON = ['ich', 'du', 'er/sie/es', 'wir', 'ihr', 'sie/Sie'];
function conjItem(v, k) {
  const p = PRON[k] === 'er/sie/es' ? one(['er', 'sie', 'es'])
    : PRON[k] === 'sie/Sie' ? one(['sie (ei)', 'Sie (dvs.)']) : PRON[k];
  return {
    t: 'type', rule: 'gen-conj', vinf: v.inf, key: `gen-conj|${v.inf}|${k}`,
    q: `Conjugă <b>${v.inf}</b> <span class="muted">(${v.ro})</span>:<br><span class="big">${p} _____</span>`,
    a: [v.f[k]], say: `${p.split(' ')[0]} ${v.f[k]}`,
    ex: `${v.inf}: ich ${v.f[0]}, du ${v.f[1]}, er ${v.f[2]}, wir ${v.f[3]}, ihr ${v.f[4]}, sie/Sie ${v.f[5]}${v.note ? ' — ' + v.note : ''}`,
  };
}
export function conjForms(inf) {
  const v = VERBS.find((x) => x.inf === inf);
  return v ? PRON.map((_, k) => conjItem(v, k)) : [];
}
export function conjItems(n = 8, levels = ['A1']) {
  return pick(VERBS.filter((v) => levels.includes(v.level)), n).map((v) => conjItem(v, Math.floor(Math.random() * 6)));
}

export function vocabTypingItem(w) {
  return {
    t: 'type', rule: 'vocab', wid: w.id,
    q: `Scrie în germană${w.noun ? ' (cu articol)' : ''}:<br><span class="big">${w.ro}</span>`,
    a: [w.de], say: w.de, hint: hintOf(w.de),
    ex: w.ex ? `${w.ex} — ${w.exRo}` : '',
  };
}

export function hintOf(s) {
  return s.split(' ').map((p) => p[0] + p.slice(1).replace(/[^\s]/g, '·')).join(' ');
}
