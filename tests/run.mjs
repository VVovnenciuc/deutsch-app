// Teste de integritate: conținut, FSRS, verificarea răspunsurilor, generatoare.
globalThis.localStorage = { _s: {}, getItem(k) { return this._s[k] ?? null; }, setItem(k, v) { this._s[k] = String(v); } };
globalThis.structuredClone ??= (x) => JSON.parse(JSON.stringify(x));
const { WORDS, LESSONS, GITEM, VERBS, clozeOf, CHAPTERS, LESSON_CH, WORD_CH } = await import('../www/js/data.js');
const { schedule, retrievability } = await import('../www/js/fsrs.js');
const { check } = await import('../www/js/check.js');
const Gen = await import('../www/js/gen.js');
const St = await import('../www/js/store.js');

let fail = 0, warn = 0;
const err = (m) => { fail++; console.log('❌', m); };
const wrn = (m) => { warn++; if (process.env.V) console.log('⚠️', m); };

// vocabular
const ids = new Set();
for (const w of WORDS) {
  if (ids.has(w.id)) err('id duplicat ' + w.id); ids.add(w.id);
  if (!w.ex || !w.exRo) err('fără exemplu: ' + w.de);
  if (w.noun && w.noun[0] !== w.noun[0].toUpperCase()) err('substantiv fără majusculă: ' + w.de);
  if (w.type === 'v' && !/ · |^er möchte$/.test(w.info)) err('verb fără forme: ' + w.de);
}
const dupDe = {}; WORDS.forEach((w) => { const k = w.de.toLowerCase(); (dupDe[k] ||= []).push(w.pack); });
Object.entries(dupDe).filter(([, v]) => v.length > 1).forEach(([k, v]) => wrn(`cuvânt repetat: ${k} (${v})`));
const cz = WORDS.filter((w) => clozeOf(w)).length;
const noEx2 = WORDS.filter((w) => !w.ex2);
if (noEx2.length) err(`${noEx2.length} cuvinte fără a doua propoziție: ` + noEx2.slice(0, 15).map((w) => w.id).join(', '));
console.log(`Cuvinte: ${WORDS.length} (IT: ${WORDS.filter((w) => w.pack === 'it').length}), cu exercițiu în context: ${cz}`);

// lecții
for (const l of LESSONS) {
  if (!l.exercises.length) err('lecție fără exerciții ' + l.id);
  l.exercises.forEach((e, i) => {
    const tag = `${l.id}#${i}`;
    if (!e.a || !e.a.length || !e.a[0]) err('fără răspuns ' + tag);
    if (e.t === 'mc' && !e.opts.includes(e.a[0])) err('răspuns MC lipsă din opțiuni ' + tag);
    if (e.t === 'order' && e.a[0].split(' ').length < 2) err('order prea scurt ' + tag);
    if (e.t === 'type') for (const a of e.a) if (check(a, e.a).res !== 'ok') err('răspunsul propriu nu trece verificarea ' + tag);
  });
}
console.log(`Lecții: ${LESSONS.length}, exerciții gramatică: ${Object.keys(GITEM).length}`);

// capitole
const lessonUse = {};
for (const ch of CHAPTERS) {
  for (const id of ch.lessons) { if (!LESSONS.find((l) => l.id === id)) err(`capitol ${ch.id}: lecție inexistentă ${id}`); lessonUse[id] = (lessonUse[id] || 0) + 1; }
  const topicsHere = new Set(WORDS.filter((w) => w.level === ch.level).map((w) => w.topic));
  for (const tp of ch.topics) if (!topicsHere.has(tp)) wrn(`capitol ${ch.id}: temă fără cuvinte „${tp}”`);
  if (!ch.phrases.length) err('capitol fără fraze ' + ch.id);
  for (const p of ch.phrases) if (!p.ro) err('frază fără traducere ' + p.de);
}
for (const l of LESSONS) if (!lessonUse[l.id]) err('lecție în niciun capitol: ' + l.id); else if (lessonUse[l.id] > 1) err('lecție în mai multe capitole: ' + l.id);
const orphan = WORDS.filter((w) => WORD_CH[w.id] === undefined);
if (orphan.length) err(`${orphan.length} cuvinte în niciun capitol, ex: ` + [...new Set(orphan.map((w) => w.level + ':' + w.topic))].slice(0, 10).join(', '));
console.log(`Capitole: ${CHAPTERS.length}`);

// verbe
for (const v of VERBS) if (v.f.length !== 6) err('verb cu forme greșite ' + v.inf);

// verificare răspunsuri
const cases = [
  ['der Tisch', 'der Tisch', 'ok'], ['Der Tisch.', 'der Tisch', 'almost'], ['Tisch', 'der Tisch', 'wrong'],
  ['die Tisch', 'der Tisch', 'wrong'], ['schoen', 'schön', 'almost'], ['Strasse', 'Straße', 'almost'],
  ['der tisch', 'der Tisch', 'almost'], ['wohnen', 'wohne', 'wrong'], ['arbeitst', 'arbeitest', 'wrong'], ['Datenbenk', 'Datenbank', 'almost'], ['wohnt', 'wohne', 'wrong'],
  ['Ich komme aus Moldau', 'Ich komme aus Moldau', 'ok'], ['  bin ', 'bin', 'ok'], ['', 'bin', 'wrong'],
  ['Heute arbeite ich, zu Hause!', 'Heute arbeite ich zu Hause.', 'ok'],
];
for (const [i, a, exp] of cases) { const r = check(i, [a]).res; if (r !== exp) err(`check("${i}","${a}") = ${r}, așteptat ${exp}`); }

// FSRS
let c = schedule(null, 3); if (c.ivl < 1 || c.ivl > 5) err('FSRS interval inițial ciudat ' + c.ivl);
let t = Date.now(), ivls = [];
for (let k = 0; k < 6; k++) { t += c.ivl * 86400000; c = schedule(c, 3, t); ivls.push(c.ivl); }
for (let k = 1; k < ivls.length; k++) if (ivls[k] < ivls[k - 1]) err('FSRS intervale descrescătoare ' + ivls);
const lapse = schedule(c, 1, t + c.ivl * 86400000);
if (lapse.s >= c.s || lapse.lapses !== 1) err('FSRS lapse greșit');
if (Math.abs(retrievability(10, 10) - 0.9) > 0.001) err('R(S,S) != 0.9');
console.log('FSRS intervale „Știu” succesive:', [schedule(null, 3).ivl, ...ivls].join(' → '), 'zile');

// generatoare (cu toate cuvintele învățate)
WORDS.forEach((w) => St.S().cards[w.id] = schedule(null, 3));
const gens = [...Gen.articleItems(50), ...Gen.pluralItems(50), ...Gen.conjItems(50)];
for (const g of gens) { if (!g.a[0]) err('generator fără răspuns'); if (g.t === 'mc' && !g.opts.includes(g.a[0])) err('art greșit ' + g.q); }
for (const w of WORDS) { const it = Gen.vocabTypingItem(w); if (check(w.de, it.a).res !== 'ok') err('tastare imposibilă ' + w.de); }
console.log(`Generate OK: ${gens.length}`);

console.log(fail ? `\n${fail} ERORI` : '\n✅ Toate testele au trecut', warn ? `(${warn} avertismente, V=1 pentru detalii)` : '');
process.exit(fail ? 1 : 0);
