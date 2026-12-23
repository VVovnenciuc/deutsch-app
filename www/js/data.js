// Încărcarea și indexarea conținutului (vocabular, lecții, verbe).
import { VOCAB_SOURCES, LESSON_SOURCES, VERBS, LEVELS, EX2_SOURCES, CHAPTERS, TEXTS, EXAMS, WRITING, FRIENDS, TRAP_LESSONS, CULTURE, REGIONAL, PRON, EXTRA, DOMAINS } from '../data/index.js';

export { DOMAINS, EXTRA, VERBS, LEVELS, CHAPTERS, TEXTS, EXAMS, WRITING, FRIENDS, TRAP_LESSONS, CULTURE, REGIONAL, PRON };

export const WORDS = [];
export const WORD = {};
const BY_DE = {}; // forma germană (cu nota de sens) → primul cuvânt
const ARTS = { der: 'm', die: 'f', das: 'n' };

for (const src of VOCAB_SOURCES) {
  let topic = 'General';
  let order = 0;
  const isDomFile = DOMAINS.some((d) => d.id === src.pack && d.id !== 'it');
  for (const raw of src.text.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith('#')) { topic = line.slice(1).trim(); continue; }
    let [de, info = '', ro = '', ex = '', exRo = '', ex2 = '', ex2Ro = ''] = line.split('|').map((x) => x.trim());
    if (!de || !ro) continue;
    // „der Haushalt (Budget)” → cuvântul + o notă de sens (nota nu se tastează)
    const sense = de.match(/^(.*?)\s*\(([^)]+)\)$/);
    const fullDe = de;
    const pack = src.general?.includes(topic) ? 'daily' : src.pack;
    // cuvânt de domeniu care există deja: nu îl dublăm, îl legăm de domeniu (se învață mai devreme dacă domeniul e bifat)
    if (isDomFile && BY_DE[fullDe]) { const e = BY_DE[fullDe]; e.doms = { ...e.doms, [src.pack]: src.level }; continue; }
    if (sense) de = sense[1];
    const first = de.split(' ')[0];
    // idiomurile cu verb („die Daumen drücken”) nu sunt substantive
    const g = !/^(er|es) /.test(info) && /\p{Lu}/u.test(de.slice(first.length)) ? ARTS[first] : null;
    const w = {
      id: `${src.pack}:${fullDe}`,
      level: src.level, pack, topic, order: order++,
      doms: pack === 'daily' ? null : { [pack]: src.level }, // domeniu → nivelul la care se învață acolo
      de, info, ro, ex, exRo, ex2, ex2Ro,
      gender: g || null,
      noun: g ? de.slice(first.length + 1) : null,
      type: g ? 'n' : (/^(er|es) /.test(info) ? 'v' : 'x'),
    };
    if (WORD[w.id]) w.id += '#' + order;
    WORD[w.id] = w;
    WORDS.push(w); BY_DE[fullDe] ||= w;
  }
}

// Domenii la alegere: cuvintele fiecăruia, pe niveluri
export const DOMAIN = {};
DOMAINS.forEach((d) => {
  DOMAIN[d.id] = d;
  // pe fiecare nivel, întâi cuvintele proprii domeniului, apoi cele comune cu vocabularul general
  d.words = WORDS.filter((w) => w.doms?.[d.id])
    .sort((a, b) => a.doms[d.id].localeCompare(b.doms[d.id]) || (a.pack !== d.id) - (b.pack !== d.id));
});

// A doua propoziție exemplu pentru cuvintele mai vechi (fișiere separate: germană|exemplu|traducere)
for (const src of (EX2_SOURCES || [])) {
  for (const raw of src.text.split('\n')) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const [de, ex2 = '', ex2Ro = ''] = line.split('|').map((x) => x.trim());
    const w = WORD[`${src.pack}:${de}`];
    if (w && !w.ex2 && ex2) { w.ex2 = ex2; w.ex2Ro = ex2Ro; }
  }
}

// substantive folosite doar la plural — „die” e aici articol de plural, nu gen
const PLURAL_ONLY = /^(Eltern|Geschwister|Leute|Ferien|Daten|Möbel|Lebensmittel|Drittmittel|Unterlagen|Bewerbungsunterlagen|Kenntnisse|Sprachkenntnisse|Öffnungszeiten|Schmerzen|Nudeln|Nachrichten|Zinsen|Gebühren|Personalien|Spesen|Sozialversicherungsbeiträge|Schulden|Bedenken|Menschenrechte|Wartungsarbeiten|Behördengänge|Ersparnisse|Abwehrkräfte|Fake News)$|(kosten|schmerzen|bedingungen)$/i;
export const pluralOnly = (w) => PLURAL_ONLY.test(w.noun || '');

// Pluralul afișabil
export function pluralOf(w) {
  if (!w.noun || !w.info) return '';
  if (w.info === '—' || w.info === '-') return 'fără plural';
  return 'die ' + w.info;
}

export const LESSONS = [];
export const LESSON = {};
export const GITEM = {}; // id -> exercițiu de gramatică
for (const src of LESSON_SOURCES) {
  for (const l of src) {
    LESSONS.push(l); LESSON[l.id] = l;
    l.exercises.push(...(EXTRA[l.id] || []));
    l.exercises.forEach((e, i) => {
      e.id = `g:${l.id}:${i}`;
      e.rule = e.rule || l.id;
      GITEM[e.id] = e;
    });
  }
}

export function ruleTitle(rule) {
  if (LESSON[rule]) return `${LESSON[rule].level} · ${LESSON[rule].title}`;
  return ({
    'gen-art': 'Articolul substantivelor (der/die/das)',
    'gen-pl': 'Pluralul substantivelor',
    'gen-conj': 'Conjugarea verbelor la prezent',
    'vocab': 'Vocabular (tastare)',
    'ai': 'Exerciții de la profesorul AI',
  })[rule] || (rule.startsWith('ph:') && CHAPTER[rule.slice(3)] ? `Fraze utile · ${CHAPTER[rule.slice(3)].title}`
    : rule.startsWith('tx:') && TEXT[rule.slice(3)] ? `Text · ${TEXT[rule.slice(3)].title}`
    : rule.startsWith('ex:') ? `Examen · ${rule.slice(3)}`
    : rule.startsWith('dc:') && TEXT[rule.slice(3)] ? `Dictare · ${TEXT[rule.slice(3)].title}`
    : rule.startsWith('wr:') ? `Scriere · ${rule.slice(3)}`
    : rule === 'iv' ? 'Verbe neregulate'
    : rule === 'sp:rp' ? 'Vorbire · role-play'
    : rule === 'sp:oral' ? 'Vorbire · examen oral'
    : rule.startsWith('tp:') ? `Timpuri · ${({ praesens: 'Präsens', perfekt: 'Perfekt', praeteritum: 'Präteritum', plusquam: 'Plusquamperfekt', futur1: 'Futur I', futur2: 'Futur II', konj2: 'Konjunktiv II', konj2past: 'Konjunktiv II trecut', konj1: 'Konjunktiv I', imperativ: 'Imperativ', passiv: 'Pasiv' })[rule.slice(3)] || rule.slice(3)}`
    : rule === 'ff' ? 'Falși prieteni'
    : rule === 'rg' ? 'Cuvinte DE · AT · CH'
    : rule === 'mp' ? 'Perechi minimale (auz)'
    : rule.startsWith('pr:') && PRONL[rule.slice(3)] ? `Pronunție · ${PRONL[rule.slice(3)].title}`
    : rule.startsWith('cu:') && CULT[rule.slice(3)] ? `Cultură · ${CULT[rule.slice(3)].title}`
    : rule.startsWith('tr:') && TRAP[rule.slice(3)] ? `Capcană · ${TRAP[rule.slice(3)].title}` : rule);
}

// Găsește forma cuvântului în propoziția exemplu (pentru exerciții cu spațiu liber)
export function clozeOf(w, ex = w.ex) {
  if (!ex) return null;
  const base = (w.noun || w.de).replace(/^sich /, '');
  if (base.includes(' ')) return null;
  const tokens = ex.split(/(\s+|[.,!?;:„“"()])/);
  const lw = base.toLowerCase();
  const stem = w.type === 'v' ? lw.replace(/(en|n)$/, '') : lw;
  if (stem.length < 3) {
    const idx = tokens.findIndex((t) => t.toLowerCase() === lw);
    if (idx < 0) return null;
    return mk(tokens, idx);
  }
  let idx = tokens.findIndex((t) => t.toLowerCase() === lw);
  if (idx < 0) idx = tokens.findIndex((t) => t.length >= stem.length && t.toLowerCase().startsWith(stem));
  if (idx < 0) return null;
  return mk(tokens, idx);
}
function mk(tokens, idx) {
  const answer = tokens[idx];
  const q = tokens.map((t, i) => (i === idx ? '_____' : t)).join('');
  return { q, answer };
}

// Capitole: cuvintele fiecărui capitol + indexul capitolului pentru fiecare cuvânt
export const CHAPTER = {};
export const WORD_CH = {};
CHAPTERS.forEach((ch, i) => {
  ch.idx = i;
  CHAPTER[ch.id] = ch;
  ch.words = WORDS.filter((w) => w.level === ch.level && w.pack === 'daily' && ch.topics.includes(w.topic));
  ch.words.forEach((w) => { if (WORD_CH[w.id] === undefined) WORD_CH[w.id] = i; });
});
export const LESSON_CH = {};
CHAPTERS.forEach((ch) => ch.lessons.forEach((id) => { LESSON_CH[id] = ch.id; }));

// Texte de citit / ascultat: index + textele fiecărui capitol
export const TEXT = {};
TEXTS.forEach((t) => { TEXT[t.id] = t; const ch = CHAPTER[t.ch]; if (ch) (ch.texts || (ch.texts = [])).push(t); });
CHAPTERS.forEach((ch) => { ch.texts = ch.texts || []; });

// Sarcini de scriere: index + sarcina fiecărui capitol
export const WRITE = {};
WRITING.forEach((w) => { WRITE[w.id] = w; const ch = CHAPTER[w.ch]; if (ch) (ch.writing || (ch.writing = [])).push(w); });
CHAPTERS.forEach((ch) => { ch.writing = ch.writing || []; });

// Capcane RO→DE
export const TRAP = {};
TRAP_LESSONS.forEach((l) => { TRAP[l.id] = l; l.exercises.push(...(EXTRA[l.id] || [])); l.exercises.forEach((e, i) => { e.id = `${l.id}:${i}`; e.rule = 'tr:' + l.id; }); });

// Cultură DE/AT/CH
export const CULT = {};
CULTURE.forEach((c) => { CULT[c.id] = c; c.quiz.push(...(EXTRA[c.id] || [])); c.quiz.forEach((e, i) => { e.id = `${c.id}:${i}`; e.rule = 'cu:' + c.id; }); });

// Pronunție
export const PRONL = {};
PRON.forEach((l) => { PRONL[l.id] = l; l.exercises.forEach((e, i) => { e.id = `${l.id}:${i}`; e.rule = 'pr:' + l.id; }); });
