// Starea aplicației: progres, setări, statistici. Persistă în localStorage.
const KEY = 'deutsch_state_v1';

const DEFAULTS = {
  v: 1,
  cards: {},        // id -> {s,d,due,last,reps,lapses,ivl,known}
  rules: {},        // ruleId -> {n, err, hist:[1/0...]}
  lessons: {},      // lessonId -> {best, last, done}
  chapters: {},     // chapterId -> {best, last} (test de capitol)
  days: {},         // 'YYYY-MM-DD' -> {time, rev, newc, ok, bad, steps:{}}
  mistakes: [],     // ultimele greșeli {t, q, given, exp, rule}
  miss: {},         // cheia exercițiului greșit ultima dată -> momentul (la repetare se dă altă variantă)
  ai: { chat: [] },
  game: { xp: 0, freezes: 0, freezeMark: '', badges: {}, perfect: 0, init: 0, cel: {}, celInit: 0, support: {} }, // puncte, protecții de serie, insigne
  settings: {
    newPerDay: 20,
    itShare: 25,        // % din cuvintele noi care vin din domeniile bifate (numele e vechi, păstrat pentru progresul salvat)
    packs: {},          // domeniile bifate: { med: true, it: true … }; vocabularul general e mereu activ
    reviewMode: 'cards', // repetarea cuvintelor: cards | type | mc | sentence | mix
    reviewDir: 'rode',
    artPerDay: 20,      // substantive noi pe zi la antrenamentul de articole  // repetare: RO→DE (implicit) sau DE→RO
    typingInReview: 35, // % din repetări puse ca tastare RO→DE
    autoAudio: true,
    ttsRate: 0.9,
    look: { bg: 'live', color: 'negru', custom: '#7aa7e8', town: 1, scene: 'ilustratie', city: 'auto', weather: 'auto', time: 'auto', icons: 'glass', nav: 'island', nanim: 'ios', glass: 1 }, // aspectul (js/look.js)
    aiProvider: 'claude',
    aiKey: '',
    aiModel: '',
  },
};

let state = load();
let saveTimer = null;

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return structuredClone(DEFAULTS);
    return merge(structuredClone(DEFAULTS), JSON.parse(raw));
  } catch (e) {
    console.error('load', e);
    return structuredClone(DEFAULTS);
  }
}
function merge(base, data) {
  for (const k of Object.keys(data)) {
    if (data[k] && typeof data[k] === 'object' && !Array.isArray(data[k]) &&
        base[k] && typeof base[k] === 'object' && !Array.isArray(base[k])) {
      base[k] = merge(base[k], data[k]);
    } else base[k] = data[k];
  }
  return base;
}
export function save(now = false) {
  clearTimeout(saveTimer);
  const doSave = () => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { console.error('save', e); }
  };
  if (now) doSave(); else saveTimer = setTimeout(doSave, 400);
}
export const S = () => state;
export const settings = () => state.settings;

export function dayKey(t = Date.now()) {
  const d = new Date(t);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
export function today() {
  const k = dayKey();
  if (!state.days[k]) state.days[k] = { time: 0, rev: 0, newc: 0, ok: 0, bad: 0, steps: {} };
  return state.days[k];
}

export function card(id) { return state.cards[id]; }
export function setCard(id, c) { state.cards[id] = c; save(); }

export function markKnown(id, known = true) {
  const c = state.cards[id] || {};
  if (known) c.known = true; else delete c.known;
  state.cards[id] = c; save();
}

// Statistici pe reguli (gramatică / exerciții generate)
export function recordAttempt(rule, ok, info) {
  if (!rule) return;
  const r = state.rules[rule] || (state.rules[rule] = { n: 0, err: 0, hist: [] });
  r.n++; if (!ok) r.err++;
  r.hist.push(ok ? 1 : 0); if (r.hist.length > 20) r.hist.shift();
  r.lastT = Date.now();
  const t = today(); if (ok) t.ok++; else t.bad++;
  if (!ok && info) {
    state.mistakes.unshift({ t: Date.now(), rule, ...info });
    if (state.mistakes.length > 80) state.mistakes.length = 80;
  }
  save();
}
// Ține minte exact ce exercițiu a fost greșit; un răspuns corect îl scoate din listă.
export function noteMiss(key, wrong) {
  if (!key) return;
  const m = state.miss;
  if (!wrong) { if (m[key]) { delete m[key]; save(); } return; }
  m[key] = Date.now();
  const ks = Object.keys(m);
  if (ks.length > 600) ks.sort((a, b) => m[a] - m[b]).slice(0, ks.length - 500).forEach((k) => delete m[k]);
  save();
}
export const isMissed = (key) => !!state.miss[key];
export function ruleAcc(rule) {
  const r = state.rules[rule];
  if (!r || !r.hist.length) return null;
  return r.hist.reduce((a, b) => a + b, 0) / r.hist.length;
}

export function addTime(sec) { today().time += sec; save(); }

export const isActive = (x) => !!x && ((x.xp || 0) >= 10 || x.time >= 60 || x.rev > 0 || x.frozen);
export function streak() {
  const active = (k) => isActive(state.days[k]);
  let n = 0; const d = new Date();
  if (!active(dayKey(d.getTime()))) d.setDate(d.getDate() - 1);
  while (active(dayKey(d.getTime()))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

// ---------------------------------------------------------------- puncte (XP), serie, protecții
let xpListener = null;
export function onXP(fn) { xpListener = fn; }
export function addXP(n, why = '') {
  n = Math.round(n); if (!n) return;
  const t = today(); const was = isActive(t);
  t.xp = (t.xp || 0) + n; state.game.xp += n;
  let froze = false;
  if (!was && isActive(t)) { // ziua a devenit activă → poate câștigi o protecție
    const s = streak();
    if (s > 0 && s % 7 === 0 && state.game.freezeMark !== dayKey() && state.game.freezes < 2) { state.game.freezes++; state.game.freezeMark = dayKey(); froze = true; }
  }
  save();
  if (xpListener) xpListener(n, why, froze);
}
// bonus o singură dată pe zi pentru aceeași activitate (anti-„farmare”)
export function bonusOnce(key, n, why) {
  const t = today(); t.bonus = t.bonus || {};
  if (t.bonus[key]) return 0;
  t.bonus[key] = 1; addXP(n, why); return n;
}
// la pornire: zilele ratate (max. 2) sunt acoperite de protecții, dacă ai destule
export function applyFreezes() {
  const d = new Date(); d.setDate(d.getDate() - 1);
  const missed = [];
  while (!isActive(state.days[dayKey(d.getTime())]) && missed.length <= 2) { missed.push(dayKey(d.getTime())); d.setDate(d.getDate() - 1); }
  if (!missed.length || missed.length > state.game.freezes || !isActive(state.days[dayKey(d.getTime())])) return 0;
  for (const k of missed) state.days[k] = { ...(state.days[k] || { time: 0, rev: 0, newc: 0, ok: 0, bad: 0, steps: {} }), frozen: 1 };
  state.game.freezes -= missed.length; save(true);
  return missed.length;
}
export function levelOf(xp) {
  let n = 1; while (xp >= 50 * n * (n + 1)) n++;
  const base = 50 * (n - 1) * n;
  return { n, cur: xp - base, need: 100 * n };
}

// ---------------------------------------------------------------- backup
const APP_ID = 'md.victor.deutsch';
const isObj = (x) => !!x && typeof x === 'object' && !Array.isArray(x);
export const backupName = (t = Date.now()) => `VV-Deutsch-backup-${dayKey(t)}.json`;
// conținutul fișierului de backup; cheia AI nu se scrie în fișier (poate ajunge pe Drive, e-mail…)
export function exportData(version = '') {
  const { aiKey, ...rest } = state.settings;
  return JSON.stringify({ app: APP_ID, version, savedAt: Date.now(), state: { ...state, settings: rest } });
}
// citește un backup fără să schimbe nimic: fișierul nou ({app, savedAt, state}) sau textul vechi (starea direct)
export function readBackup(txt) {
  let data; const t = String(txt).replace(/^\uFEFF/, '').trim();
  if (!t) throw new Error('Telefonul a dat aplicației un fișier gol. Dacă e în Drive, descarcă-l întâi pe telefon.');
  try { data = JSON.parse(t); } catch (e) {
    throw new Error(t[0] === '{' ? `Backupul e incomplet: se oprește după ${t.length} de caractere. Salvează-l sau copiază-l din nou.`
      : 'Acesta nu e un backup VV Deutsch, ci alt tip de fișier.');
  }
  if (isObj(data) && data.app && data.app !== APP_ID) throw new Error('Backupul e din altă aplicație, nu din VV Deutsch.');
  const st = isObj(data) && data.app ? data.state : data;
  const ok = isObj(st) && isObj(st.cards) && ['rules', 'lessons', 'chapters', 'days', 'miss', 'ai', 'game', 'settings'].every((k) => st[k] === undefined || isObj(st[k])) && (st.mistakes === undefined || Array.isArray(st.mistakes));
  if (!ok) throw new Error('Acesta nu e un backup VV Deutsch.');
  return { state: st, savedAt: (data.app && +data.savedAt) || 0, words: Object.keys(st.cards).length, xp: +st.game?.xp || 0, days: Object.values(st.days || {}).filter(isActive).length };
}
export function importData(txt) {
  const { state: data } = readBackup(txt);
  const next = merge(structuredClone(DEFAULTS), data);
  if (!next.settings.aiKey) next.settings.aiKey = state.settings.aiKey;
  // scrie întâi pe telefon: dacă nu încape, progresul de acum rămâne neatins
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch (e) { throw new Error('Backupul nu a putut fi scris pe telefon (nu mai e loc). Progresul de acum a rămas neschimbat.'); }
  clearTimeout(saveTimer); state = next;
}
export function resetAll() { state = structuredClone(DEFAULTS); save(true); }
