// Generator de exerciții suplimentare (offline), pe baza cuvintelor învățate.
import { WORDS, VERBS, pluralOf } from './data.js';
import { S } from './store.js';

export const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);

export function learnedWords() {
  const cards = S().cards;
  return WORDS.filter((w) => cards[w.id] && (cards[w.id].reps > 0 || cards[w.id].known));
}

export function articleItems(n = 8) {
  const nouns = learnedWords().filter((w) => w.noun);
  return pick(nouns, n).map((w) => ({
    t: 'mc', rule: 'gen-art', q: `Ce articol are: <b>${w.noun}</b> <span class="muted">(${w.ro})</span>?`,
    opts: ['der', 'die', 'das'], a: [w.de.split(' ')[0]], fixedOrder: true, say: w.de,
    ex: 'Învață substantivul mereu împreună cu articolul. Culorile ajută: der = albastru, die = roșu, das = verde.',
  }));
}

export function pluralItems(n = 6) {
  const nouns = learnedWords().filter((w) => w.noun && w.info && w.info !== '—');
  return pick(nouns, n).map((w) => ({
    t: 'type', rule: 'gen-pl', q: `Scrie pluralul: <b>${w.de}</b> → die _____ <span class="muted">(${w.ro})</span>`,
    a: [w.info, 'die ' + w.info], say: pluralOf(w),
    ex: 'La plural articolul este mereu „die”. Terminații frecvente: -e, -er (+umlaut), -n/-en (feminine), -s (cuvinte străine).',
  }));
}

const PRON = ['ich', 'du', 'er/sie/es', 'wir', 'ihr', 'sie/Sie'];
export function conjItems(n = 8, levels = ['A1']) {
  const verbs = VERBS.filter((v) => levels.includes(v.level));
  const out = [];
  for (const v of pick(verbs, n)) {
    const k = Math.floor(Math.random() * 6);
    const p = PRON[k] === 'er/sie/es' ? ['er', 'sie', 'es'][Math.floor(Math.random() * 3)]
      : PRON[k] === 'sie/Sie' ? (Math.random() < 0.5 ? 'sie (ei)' : 'Sie (dvs.)') : PRON[k];
    out.push({
      t: 'type', rule: 'gen-conj',
      q: `Conjugă <b>${v.inf}</b> <span class="muted">(${v.ro})</span>:<br><span class="big">${p} _____</span>`,
      a: [v.f[k]], say: `${p.split(' ')[0]} ${v.f[k]}`,
      ex: `${v.inf}: ich ${v.f[0]}, du ${v.f[1]}, er ${v.f[2]}, wir ${v.f[3]}, ihr ${v.f[4]}, sie/Sie ${v.f[5]}${v.note ? ' — ' + v.note : ''}`,
    });
  }
  return out;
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
