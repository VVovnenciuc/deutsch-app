// Teste de integritate: conținut, FSRS, verificarea răspunsurilor, generatoare.
globalThis.localStorage = { _s: {}, getItem(k) { return this._s[k] ?? null; }, setItem(k, v) { this._s[k] = String(v); } };
globalThis.structuredClone ??= (x) => JSON.parse(JSON.stringify(x));
const { WORDS, LESSONS, GITEM, VERBS, clozeOf, CHAPTERS, LESSON_CH, WORD_CH, TEXTS, CHAPTER, EXAMS, LESSON, WRITING, FRIENDS, TRAP_LESSONS, CULTURE, REGIONAL, PRON, EXTRA, pluralOnly, DOMAINS } = await import('../www/js/data.js');
const { schedule, retrievability } = await import('../www/js/fsrs.js');
const { check, dictCheck, norm } = await import('../www/js/check.js');
const Gen = await import('../www/js/gen.js');
const St = await import('../www/js/store.js');
const { SPRECHEN } = await import('../www/data/speaking.js');

let fail = 0, warn = 0;
const err = (m) => { fail++; console.log('❌', m); };
const wrn = (m) => { warn++; if (process.env.V) console.log('⚠️', m); };

// vocabular
const ids = new Set();
for (const w of WORDS) {
  if (ids.has(w.id)) err('id duplicat ' + w.id); ids.add(w.id);
  if (/\uFFFD/.test(Object.values(w).join())) err('caractere stricate: ' + w.id);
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
// variante: destule exerciții pe lecție, fără dubluri, fără opțiuni repetate
const pools = [...LESSONS.map((l) => [l.id, l.exercises, 14]), ...TRAP_LESSONS.map((l) => [l.id, l.exercises, 11]), ...CULTURE.map((c) => [c.id, c.quiz, 8])];
for (const id of Object.keys(EXTRA)) if (!pools.some((p) => p[0] === id)) err('exerciții suplimentare fără lecție: ' + id);
const bag = (s) => norm(s).toLowerCase().split(' ').sort().join(' ');
for (const [id, exs, min] of pools) {
  if (exs.length < min) err(`prea puține exerciții ${id}: ${exs.length}`);
  const seen = new Set();
  for (const e of exs) {
    const k = e.q + '|' + e.a[0]; if (seen.has(k)) err(`exercițiu dublat ${id}: ${e.q}`); seen.add(k);
    if (e.t === 'mc' && new Set(e.opts).size !== e.opts.length) err(`opțiuni duplicate ${id}: ${e.q}`);
    if (e.t === 'order' && e.a.some((a) => bag(a) !== bag(e.a[0]))) wrn(`ordine alternativă cu alte cuvinte ${id}: ${e.a}`);
  }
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
const orphan = WORDS.filter((w) => w.pack === 'daily' && WORD_CH[w.id] === undefined);
if (orphan.length) err(`${orphan.length} cuvinte în niciun capitol, ex: ` + [...new Set(orphan.map((w) => w.level + ':' + w.topic))].slice(0, 10).join(', '));
console.log(`Capitole: ${CHAPTERS.length}`);

// texte de citit / ascultat
const txIds = new Set();
for (const t of TEXTS) {
  if (txIds.has(t.id)) err('text duplicat ' + t.id); txIds.add(t.id);
  if (!CHAPTER[t.ch]) err('text cu capitol inexistent ' + t.id);
  else if (CHAPTER[t.ch].level !== t.level) err('text cu nivel diferit de capitol ' + t.id);
  if (!t.de || !t.ro || !t.title || !t.kind) err('text incomplet ' + t.id);
  if (t.de.split('\n').length !== t.ro.split('\n').length) wrn('paragrafe DE/RO diferite ' + t.id);
  if (t.de.length > 3900) err('text prea lung pentru TTS ' + t.id);
  if (t.q.length < 4) err('prea puține întrebări ' + t.id);
  for (const q of t.q) {
    if (q[0] === 'tf' && typeof q[3] !== 'boolean') err('tf fără boolean ' + t.id + ': ' + q[1]);
    if (q[0] === 'mc' && (!Array.isArray(q[3]) || q[3].length < 3 || new Set(q[3]).size !== q[3].length)) err('mc greșit ' + t.id + ': ' + q[1]);
    if (!q[2]) err('întrebare fără traducere ' + t.id);
  }
  const body = ' ' + norm(t.de) + ' ';
  for (const d of t.dict) {
    if (!body.includes(' ' + norm(d) + ' ')) err(`dictare care nu apare în text ${t.id}: ${d}`);
    if (dictCheck(d, d).res !== 'ok') err('dictCheck identic ≠ ok ' + d);
  }
  const tfs = t.q.filter((q) => q[0] === 'tf'); if (tfs.length && tfs.every((q) => q[3]) ) wrn('toate R/F sunt „richtig” ' + t.id);
}
const chNoText = CHAPTERS.filter((c) => !TEXTS.some((t) => t.ch === c.id));
if (chNoText.length) wrn('capitole fără text: ' + chNoText.map((c) => c.id).join(', '));
const dc = [['Ich wohne in Iasi', 'Ich wohne in Iași.', 'almost'], ['ich heiße victor', 'Ich heiße Victor.', 'almost'], ['Ich heiße', 'Ich heiße Victor.', 'wrong'], ['Ich heisse Victor!', 'Ich heiße Victor.', 'almost'], ['Das Konto kostet fünf Euro im Monat', 'Das Konto kostet fünf Euro im Monat.', 'ok']];
for (const [i, a, exp] of dc) { const r = dictCheck(i, a).res; if (r !== exp) err(`dictCheck("${i}") = ${r}, așteptat ${exp}`); }
// examene
for (const [lv, E] of Object.entries(EXAMS)) for (const X of E.sets) {
  if (!E.mins || E.sets.length < 2 || X.sprechen?.length !== 2 || X.hoeren?.some((t) => !t.plays) || !X.lesen?.length || !X.hoeren?.length || !X.schreiben?.model) err('examen incomplet ' + lv);
  for (const t of [...X.lesen, ...X.hoeren]) {
    if (TEXTS.some((x) => x.id === t.id)) err('id examen duplicat cu text ' + t.id);
    if (!t.de || !t.ro || t.q.length < 3) err('text examen incomplet ' + t.id);
    for (const q of t.q) if ((q[0] === 'tf' && typeof q[3] !== 'boolean') || (q[0] === 'mc' && (q[3].length < 3 || new Set(q[3]).size !== q[3].length)) || !q[2]) err('întrebare examen greșită ' + t.id + ': ' + q[1]);
  }
  const gp = Object.values(GITEM).filter((e) => LESSON[e.id.split(':')[1]]?.level === lv && (e.t === 'mc' || e.t === 'type'));
  if (gp.length < 20) err(`prea puține exerciții de gramatică pentru examen ${lv}: ${gp.length}`);
  const W = X.schreiben; const mw = W.model.split(/\s+/).length;
  if (mw < W.words[0] * 0.8 || mw > W.words[1] * 1.3) wrn(`text model ${lv}: ${mw} cuvinte (cerut ${W.words})`);
}
// sarcini de scriere
const wIds = new Set();
for (const w of WRITING) {
  if (wIds.has(w.id)) err('sarcină duplicat ' + w.id); wIds.add(w.id);
  if (!CHAPTER[w.ch] || CHAPTER[w.ch].level !== w.level) err('sarcină cu capitol/nivel greșit ' + w.id);
  if (!w.de || !w.ro || !w.title || !w.points?.length || !w.model || w.words?.length !== 2) err('sarcină incompletă ' + w.id);
  const mw = w.model.split(/\s+/).length;
  if (mw < w.words[0] * 0.8 || mw > w.words[1] * 1.35) wrn(`text model ${w.id}: ${mw} cuvinte (cerut ${w.words})`);
}
const chNoW = CHAPTERS.filter((c) => !WRITING.some((w) => w.ch === c.id));
if (chNoW.length) err('capitole fără sarcină de scriere: ' + chNoW.map((c) => c.id).join(', '));
console.log(`Sarcini de scriere: ${WRITING.length}`);
// capcane
const ffSeen = new Set();
for (const f of FRIENDS) {
  if (ffSeen.has(f.de)) err('fals prieten duplicat ' + f.de); ffSeen.add(f.de);
  if (!f.right || !f.wrong || !f.instead?.length || !f.ex || !f.exRo || !['RO', 'EN'].includes(f.src)) err('fals prieten incomplet ' + f.de);
  if (f.instead.includes(f.de)) err('instead = de ' + f.de);
}
for (const l of TRAP_LESSONS) {
  if (!l.sections?.length || l.exercises.length < 6) err('capcană incompletă ' + l.id);
  for (const e of l.exercises) {
    if (e.t === 'mc' && !e.opts.includes(e.a[0])) err(`capcană ${l.id}: răspuns lipsă din opțiuni: ${e.q}`);
    if (e.t === 'mc' && new Set(e.opts).size !== e.opts.length) err(`capcană ${l.id}: opțiuni duplicate: ${e.q}`);
    if (e.t === 'type' && check(e.a[0], e.a).res !== 'ok') err(`capcană ${l.id}: răspuns care nu trece check: ${e.q}`);
  }
}
for (const c of CULTURE) {
  if (!c.sections?.length || c.quiz.length < 4 || !c.flag) err('cultură incompletă ' + c.id);
  for (const e of c.quiz) {
    if (e.t === 'mc' && (!e.opts.includes(e.a[0]) || new Set(e.opts).size !== e.opts.length)) err(`cultură ${c.id}: opțiuni greșite: ${e.q}`);
    if (e.t === 'type' && check(e.a[0], e.a).res !== 'ok') err(`cultură ${c.id}: răspuns invalid: ${e.q}`);
  }
}
for (const r of REGIONAL) if (!r.ro || !r.de || !r.at || !r.ch) err('regional incomplet ' + r.ro);
if (REGIONAL.filter((r) => r.at !== r.de || r.ch !== r.de).length < 15) err('prea puține cuvinte regionale diferite');
console.log(`Cultură: ${CULTURE.length} teme, ${CULTURE.reduce((n, c) => n + c.quiz.length, 0)} întrebări, ${REGIONAL.length} cuvinte regionale`);
for (const l of PRON) {
  if (!l.sections?.length || l.exercises.length + l.pairs.length < 4) err('pronunție incompletă ' + l.id);
  for (const p of l.pairs) if (p.length !== 4 || p[0] === p[1]) err('pereche greșită ' + l.id + ' ' + p);
  for (const e of l.exercises) if (!e.opts.includes(e.a[0]) || new Set(e.opts).size !== e.opts.length) err(`pronunție ${l.id}: opțiuni greșite: ${e.q}`);
}
console.log(`Pronunție: ${PRON.length} lecții, ${PRON.reduce((n, l) => n + l.pairs.length, 0)} perechi minimale, ${PRON.reduce((n, l) => n + l.exercises.length, 0)} exerciții`);
console.log(`Capcane: ${FRIENDS.length} falși prieteni, ${TRAP_LESSONS.length} lecții, ${TRAP_LESSONS.reduce((n, l) => n + l.exercises.length, 0)} exerciții`);
console.log(`Texte: ${TEXTS.length}, întrebări: ${TEXTS.reduce((n, t) => n + t.q.length, 0)}, dictări: ${TEXTS.reduce((n, t) => n + t.dict.length, 0)}`);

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

// variante la repetare: niciodată exercițiul greșit, cât timp există altul
{
  const { articleForms, pluralForms, conjForms, pickVariant, pickFresh, itemKey } = Gen;
  for (const w of WORDS.filter((x) => x.noun && !pluralOnly(x))) {
    const f = articleForms(w);
    if (f.length !== 3 || f.some((x) => !x.opts.includes(x.a[0])) || new Set(f.map(itemKey)).size !== 3) err('forme de articol greșite ' + w.de);
    if (w.info && w.info !== '—' && w.info !== '-') for (const p of pluralForms(w)) if (p.t === 'mc' && (p.opts.length < 3 || !p.opts.includes(p.a[0]) || new Set(p.opts).size !== p.opts.length)) err('plural mc greșit ' + w.de + ' ' + p.opts);
  }
  if (new Set(conjForms(VERBS[0].inf).map(itemKey)).size !== 6) err('conjForms: 6 persoane distincte');
  const exs = LESSON['b1-01'].exercises; const bad = exs[0];
  St.noteMiss(itemKey(bad), true);
  for (let k = 0; k < 200; k++) {
    if (pickFresh(exs, 12).includes(bad)) err('pickFresh a ales exercițiul greșit data trecută');
    if (pickVariant(exs, new Set(), true) === bad) err('pickVariant a ales exercițiul greșit');
  }
  if (pickVariant([bad], new Set()) !== bad) err('fără alternative, exercițiul greșit trebuie să poată reveni');
  if (pickVariant([bad], new Set([itemKey(bad)])) !== null) err('exercițiu deja folosit ales din nou');
  St.noteMiss(itemKey(bad), false);
  if (St.isMissed(itemKey(bad))) err('răspunsul corect nu șterge greșeala');
}

// limba în care se citește un text: tot ce e german rămâne german, traducerile se citesc în română
{
  const { langOf, roSpoken } = await import('../www/js/lang.js');
  const P = CHAPTERS.flatMap((c) => c.phrases);
  const de = [...WORDS.flatMap((w) => [w.de, w.ex, w.ex2]), ...TEXTS.flatMap((t) => t.de.split('\n')), ...P.map((p) => p.de), ...CHAPTERS.flatMap((c) => c.oral).flatMap((q) => [q.de, q.model])].filter(Boolean);
  const ro = [...WORDS.flatMap((w) => [w.exRo, w.ex2Ro]), ...P.map((p) => p.ro)].filter(Boolean);
  const a = de.filter((x) => langOf(x) !== 'de'), b = ro.filter((x) => langOf(x) !== 'ro');
  if (a.length) err(`text german citit în română: ${a.slice(0, 5).join(' | ')}`);
  if (b.length) err(`text românesc citit în germană: ${b.slice(0, 5).join(' | ')}`);
  if (roSpoken('a merge / a se duce (pe jos)') !== 'a merge, a se duce') err('roSpoken: ' + roSpoken('a merge / a se duce (pe jos)'));
}

// vorbire: dialoguri cu personaje, compararea a ceea ce s-a auzit, întrebări orale
{
  const { dialogLines, compareSpeech } = await import('../www/js/speech.js');
  const d = dialogLines('Anna: Hallo!\nBen: Guten Tag! Wie geht es dir?\nAnna: Gut, danke.');
  if (!d || d.length !== 3 || d[0].n !== d[2].n || d[0].n === d[1].n || /Anna|Ben/.test(d.map((x) => x.text).join())) err('dialogLines: personaje greșite');
  if (dialogLines('Heute ist Montag. Ich gehe zur Arbeit.')) err('dialogLines: textul simplu nu e dialog');
  if (compareSpeech('Ich möchte einen Kaffee, bitte.', ['ich möchte einen kaffee bitte']).score !== 1) err('compareSpeech: punctuația nu trebuie să conteze');
  const c = compareSpeech('Ich möchte einen Kaffee.', ['ich möchte einen tee']);
  if (c.score >= 1 || c.words.filter((w) => !w.ok).map((w) => w.w.replace(/\W/g, '')).join() !== 'Kaffee') err('compareSpeech: cuvântul greșit nu e marcat');
  const same = [['Ich bin zu Hause.', 'ich bin zuhause'], ['Der Zug fährt um 8:30 Uhr.', 'der Zug fährt um 8.30 Uhr'], ['Ich bin fünfunddreißig Jahre alt.', 'ich bin 35 Jahre alt'],
    ['Das kostet 15 Euro.', 'das kostet fünfzehn €'], ['Seit wann seid ihr hier?', 'seid wann seit ihr hier'], ['Wie geht es dir?', "wie geht's dir"], ['Ich habe einen Bruder.', 'ich habe 1 Bruder'],
    ['Heute ist der dritte Mai.', 'heute ist der 3. Mai'], ['Herr Meyer wohnt hier.', 'Herr Maier wohnt hier'], ['Ich muss um halb neun in Hamburg sein.', 'ich muss um 8:30 Uhr in Hamburg sein'], ['Es ist Viertel vor acht.', 'es ist 19:45 Uhr'], ['Der Zug kommt um zehn nach drei.', 'der Zug kommt um 3:10 Uhr'], ['Der Film beginnt um zwanzig Uhr.', 'der Film beginnt um 20:00 Uhr'],
    ['Er ist 1990 geboren.', 'er ist neunzehnhundertneunzig geboren']];
  for (const [a, b] of same) if (compareSpeech(a, [b]).score !== 1) err(`compareSpeech: „${b}” trebuia acceptat pentru „${a}”`);
  const bad = (x) => x.filter((w) => !w.ok).map((w) => w.w.replace(/[^\p{L}]/gu, '')).join();
  for (const [a, b, ma, mb] of [['Ich mache einen langen Spaziergang.', 'ich mache eine lange Spaziergang', 'einen,langen', 'eine,lange'], ['Es ist schön.', 'es ist schon', 'schön', 'schon'],
    ['Ich gehe nach Hause.', 'ich gehe jetzt nach Hause', '', 'jetzt'], ['Ich gehe heute ins Kino.', 'ich gehe ins Kino', 'heute', ''], ['Ich komme um halb neun.', 'ich komme um 9:30 Uhr', 'neun', 'zehn'], ['Ich arbeite hier.', 'ich arbeiten hier', 'arbeite', 'arbeiten']]) {
    const r = compareSpeech(a, [b]); if (r.score >= 1 || bad(r.words) !== ma || bad(r.said) !== mb) err(`compareSpeech: greșeli marcate greșit la „${b}”: ${bad(r.words)} / ${bad(r.said)}`);
  }
  if (compareSpeech('Guten Tag!', ['guten Tag', 'guter Tag']).score !== 1 || compareSpeech('Guten Tag!', ['guter Tag', 'guten Tag']).score !== 1) err('compareSpeech: nu alege cea mai bună variantă');
  let n = 0;
  for (const ch of CHAPTERS) { if ((ch.oral || []).length < 2) err(`capitol fără întrebări orale: ${ch.id}`); for (const q of ch.oral || []) { n++; if (!q.de || !q.ro || !q.model) err(`întrebare orală incompletă: ${ch.id}`); } }
  for (const [lv, E] of Object.entries(EXAMS)) for (const id of E.sets.flatMap((x) => x.sprechen)) if (!SPRECHEN.some((x) => x.id === id && x.level === lv && x.model)) err(`Sprechen lipsă: ${id}`);
  for (const l of Object.values(LESSON)) if (l.exercises.length < 20) err(`sub 20 de exerciții: ${l.id}`);
  console.log(`Vorbire: ${n} întrebări orale, ${TEXTS.filter((t) => dialogLines(t.de)).length} dialoguri cu personaje`);
}

// domenii la alegere: fiecare are cuvinte pe niveluri, fără dubluri cu vocabularul general; implicit niciunul nu e bifat
{
  const D = new Set(DOMAINS.map((d) => d.id));
  for (const w of WORDS) if (w.pack !== 'daily' && !D.has(w.pack)) err(`domeniu necunoscut: ${w.id}`);
  for (const d of DOMAINS) {
    if (d.words.length < 100) err(`prea puține cuvinte în domeniul ${d.id}: ${d.words.length}`);
    for (const lv of ['A1', 'A2', 'B1', 'B2', 'C1']) if (!d.words.some((w) => w.doms[d.id] === lv)) err(`domeniul ${d.id} nu are cuvinte de ${lv}`);
    if (d.words[0].pack !== d.id) err(`domeniul ${d.id} nu începe cu un cuvânt propriu: ${d.words[0].id}`);
    if (new Set(d.words.map((w) => w.id)).size !== d.words.length) err(`cuvânt dublat în domeniul ${d.id}`);
  }
  if (Object.keys(St.settings().packs).length) err('la instalare nouă nu trebuie să fie bifat niciun domeniu');
  for (const ch of CHAPTERS) if (ch.words.some((w) => w.pack !== 'daily')) err(`capitolul ${ch.id} conține cuvinte de domeniu`);
  console.log(`Domenii: ${DOMAINS.map((d) => `${d.short} ${d.words.length}`).join(' · ')}`);
}

// pictograme: fiecare emoji are fișierul lui
{
  const fs = await import('node:fs'); const { ICONS } = await import('../www/js/icons.js');
  for (const [e, n] of Object.entries(ICONS)) if (!fs.existsSync(new URL(`../www/img/icons/${n}.svg`, import.meta.url))) err(`pictogramă lipsă: ${e} ${n}.svg`);
  for (const ch of CHAPTERS) if (ch.icon && !ICONS[ch.icon]) wrn(`capitol fără pictogramă: ${ch.id} ${ch.icon}`);
}

// susținerea aplicației: când se poate cere, coduri, praguri
{
  const Sup = await import('../www/js/support.js'); const D = await import('../www/data/support.js');
  const T = 1.8e12, day = 864e5;
  if (!Sup.canAsk({}, T)) err('cererea: prima dată trebuie permisă');
  if (Sup.canAsk({ asked: T - 29 * day }, T) || !Sup.canAsk({ asked: T - 30 * day }, T)) err('cererea: o dată la 30 de zile');
  if (Sup.canAsk({ at: T - 180 * day, asked: T - 180 * day }, T) || !Sup.canAsk({ at: T - 183 * day, asked: T - 183 * day }, T)) err('cererea: liniște 6 luni după susținere');
  if (await Sup.tierByCode('KAFFEE-AAAAA-AAAAA') || await Sup.tierByCode('')) err('cod greșit acceptat');
  if (new Set(D.TIERS.map((t) => t.hash)).size !== 3 || D.TIERS.some((t) => !/^[0-9a-f]{64}$/.test(t.hash))) err('hash de cod lipsă sau dublat');
  if (D.KOFI && !/^https:\/\/ko-fi\.com\/\w+$/.test(D.KOFI)) err('link Ko-fi greșit');
  const s = {}; Sup.applyTier(s, D.TIERS[2], T); Sup.applyTier(s, D.TIERS[0], T); if (s.tier !== D.TIERS[2].id) err('un cod mai mic a scăzut nivelul');
  const m = Sup.milestones({ streak: 30, levels: ['A1'], examPassed: true });
  if (m.map((x) => x.id).join() !== 'lvA1,exam,s30,s7' || m.find((x) => x.id === 's7').ask) err('praguri greșite');
}

// felicitări: texte pentru fiecare eveniment, statistica
{
  const { TITLES, CHEERS } = await import('../www/data/cheers.js'); const Pr = await import('../www/js/progress.js');
  const Sup = await import('../www/js/support.js'); const { dayKey } = await import('../www/js/store.js');
  for (const k of [...Sup.STREAKS.map(([n]) => 's' + n), 'level', 'exam', 'chapter', 'chapterPass', 'chapterFail', 'examPass', 'examFail']) if ((!TITLES[k] && !/Pass|Fail/.test(k)) || !CHEERS[k]?.length) err(`felicitare fără text: ${k}`);
  const m = Sup.milestones({ streak: 0, levels: [], chapters: ['x'] })[0]; if (m.id !== 'ch:x' || m.ask) err('capitol: felicitare fără cerere');
  const now = new Date(2026, 5, 20, 12).getTime(); const D = {};
  for (let i = 0; i < 60; i++) { const d = new Date(now); d.setDate(d.getDate() - i); D[dayKey(d.getTime())] = { time: 600, ok: i < 30 ? 9 : 7, bad: i < 30 ? 1 : 3, newc: 2 }; }
  const p = Pr.period(D, 7, 0, now); if (p.sec !== 4200 || p.active !== 7 || Pr.accOf(p) !== 90) err('statistica pe perioadă');
  if (Pr.compareScore(0.8) !== '' || !/De la 60% .* 80% .*Cel mai bun/.test(Pr.compareScore(0.8, 0.6, 0.7)) || /Cel mai bun/.test(Pr.compareScore(0.8, 0.6, 0.9)) || !/rămâne 90%/.test(Pr.compareScore(0.5, 0.6, 0.9))) err('comparația cu data trecută');
  { const bw = Pr.bestAndWorst({ lesen: 70, hoeren: 50, schreiben: 90 }); if (bw.best !== 'schreiben' || bw.worst !== 'hoeren') err('partea cea mai bună / slabă'); }
  if (Pr.daysAway({ [dayKey(now - 4 * 864e5)]: 1 }, Boolean, dayKey, now) !== 3 || Pr.daysAway({}, Boolean, dayKey, now) !== 0) err('zile de pauză');
  { const { CONTACT } = await import('../www/data/about.js'); const u = new URL(Sup.feedbackLink(CONTACT, 'greșeală', 'Versiunea 1 · A1')); if (u.protocol !== 'mailto:' || u.pathname !== CONTACT || u.searchParams.get('subject') !== 'VV Deutsch – greșeală' || !u.searchParams.get('body').includes('A1')) err('linkul de feedback'); }
  if (Pr.accGain(D, 30, now) !== 20) err('creșterea preciziei');
  if (Pr.wordsMonthAgo(D, 100, now) !== 40 || Pr.wordsMonthAgo({}, 100, now) !== null) err('cuvinte acum o lună');
  if ([1, 5, 20, 101, 120].map((n) => Pr.nr(n, 'cuvânt', 'cuvinte')).join() !== '1 cuvânt,5 cuvinte,20 de cuvinte,101 cuvinte,120 de cuvinte') err('numeral');
}

// verbe neregulate + timpuri
{
  const C = await import('../www/js/conj.js');
  const gids = new Set(C.GROUPS.map((g) => g.id)); const seen = new Set();
  for (const v of C.VERBS) {
    if (seen.has(v.id)) err(`verb dublat: ${v.id}`); seen.add(v.id);
    if (!/^(hat|ist) \S/.test(v.perf)) err(`Perfekt fără hat/ist: ${v.id}`);
    if (v.group !== 'R' && !gids.has(v.group)) err(`grup necunoscut: ${v.id} ${v.group}`);
    if (!['A1', 'A2', 'B1', 'B2'].includes(v.level)) err(`nivel greșit: ${v.id}`);
    if (v.pre && (!v.er.endsWith(' ' + v.pre) || !v.prt.endsWith(' ' + v.pre))) err(`separabil fără prefix la final: ${v.id}`);
    for (const t of C.TENSES) {
      if (t.passive) continue;
      const f = t.fn(v);
      if (!f || f.some((x) => !x || !x.length || x.some((y) => !y || /undefined/.test(y)))) err(`formă lipsă: ${v.id} ${t.id}`);
    }
    if (C.praesens(v)[2][0] !== v.er && !['sein', 'haben', 'werden', 'tun'].includes(v.base)) err(`prezent er nepotrivit: ${v.id}`);
  }
  console.log(`Verbe: ${C.IRREG.length} neregulate + ${C.VERBS.length - C.IRREG.length} regulate · ${C.TENSES.length} timpuri`);
}
// backup: fișier nou, text vechi, fișiere greșite
{
  const throws2 = (f) => { try { f(); return false; } catch (e) { return true; } };
  const throws = (t) => { try { St.readBackup(t); return false; } catch (e) { return true; } };
  St.resetAll(); St.setCard('x:1', { reps: 3 }); St.S().game.xp = 77; St.settings().aiKey = 'cheie-secreta'; St.settings().newPerDay = 33;
  const legacy = JSON.stringify(St.S()); const file = St.exportData('2.0.8');
  if (file.includes('cheie-secreta')) err('backup: cheia AI a ajuns în fișier');
  if (St.settings().aiKey !== 'cheie-secreta') err('backup: exportul a șters cheia din aplicație');
  const info = St.readBackup('\uFEFF' + file); if (info.words !== 1 || info.xp !== 77 || !info.savedAt) err('backup: rezumat greșit');
  St.importData(file); if (St.settings().aiKey !== 'cheie-secreta') err('backup: restaurarea a șters cheia din aplicație');
  for (const [n, t] of [['fișier', file], ['text vechi', legacy]]) {
    St.resetAll(); St.importData(t);
    if (St.S().cards['x:1']?.reps !== 3 || St.S().game.xp !== 77 || St.settings().newPerDay !== 33 || St.S().app || St.S().state) err(`backup: restaurare din ${n}`);
  }
  // tot istoricul învățării trece prin fișier: orice secțiune a stării, neschimbată
  {
    St.resetAll(); const s = St.S();
    for (let i = 0; i < 400; i++) s.days[St.dayKey(Date.now() - i * 864e5)] = { time: 600, rev: i, newc: 1, ok: 2, bad: 1, steps: {}, xp: 20 };
    Object.assign(s, { exams: [{ level: 'A2', total: 80 }], placement: { level: 'B1' }, texts: { a: 1 }, writing: { w: 'text' }, vcheck: { x: { r: 'ok' } }, irv: { go: 1 } });
    s.cards['x:1'] = { reps: 5, lapses: 1, due: 1, last: 2 }; St.recordAttempt('r1', false, { q: 'q', given: 'a', exp: 'b' });
    const full = JSON.stringify(s); const f = St.exportData(); St.resetAll(); St.importData(f);
    const sorted = (x) => JSON.stringify(x, (k, v) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort()) : v));
    if (sorted(St.S()) !== sorted(JSON.parse(full))) err('backup: istoricul învățării nu se restaurează complet');
    if (St.readBackup(f).days !== 400) err('backup: numărul de zile');
  }
  const before = JSON.stringify(St.S());
  for (const t of ['', 'abc', 'null', '[]', '{}', '{"cards":[]}', '{"cards":{},"days":5}', file.slice(0, -20), JSON.stringify({ app: 'com.vvlearn.english', state: { cards: {} } })]) {
    if (!throws(t)) err(`backup: acceptat greșit: ${t.slice(0, 30)}`);
    try { St.importData(t); } catch (e) { /* așteptat */ }
  }
  if (JSON.stringify(St.S()) !== before) err('backup: un fișier greșit a schimbat progresul');
  if (St.backupName(new Date(2026, 0, 5).getTime()) !== 'VV-Deutsch-backup-2026-01-05.json') err('backup: numele fișierului');
  const msg = (x) => { try { St.readBackup(x); return ''; } catch (e) { return e.message; } };
  for (const [x, re] of [['', /gol/], [file.slice(0, -20), /incomplet/], ['%PDF-1.7', /alt tip/], ['{"app":"com.vvlearn.english","state":{"cards":{}}}', /altă aplicație/], ['{}', /nu e un backup/]]) if (!re.test(msg(x))) err(`backup: mesaj nepotrivit: ${msg(x)}`);
  // memoria plină: eroare vizibilă, progresul rămâne
  { const set = localStorage.setItem; localStorage.setItem = () => { throw new Error('QuotaExceededError'); }; if (!throws2(() => St.importData(file)) || JSON.stringify(St.S()) !== before) err('backup: memoria plină'); localStorage.setItem = set; }
  St.resetAll();
}
console.log(fail ? `\n${fail} ERORI` : '\n✅ Toate testele au trecut', warn ? `(${warn} avertismente, V=1 pentru detalii)` : '');
process.exit(fail ? 1 : 0);
