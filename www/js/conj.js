// Motor de conjugare pentru timpurile verbale + verbele neregulate.
import RAW, { GROUPS } from '../data/irregular.js';

export { GROUPS };
export const PERS = ['ich', 'du', 'er/sie/es', 'wir', 'ihr', 'sie/Sie'];
const LV = ['A1', 'A2', 'B1', 'B2', 'C1'];

export const VERBS = RAW.split('\n').map((l) => l.trim()).filter(Boolean).map((l, i) => {
  const [raw, ro, er, prt, perf, level, group, k2 = ''] = l.split('|');
  const [pre, base] = raw.includes('·') ? raw.split('·') : ['', raw];
  const [aux, ...p] = perf.split(' ');
  return { id: raw, raw, inf: pre + base, pre, base, ro, er, prt, perf, aux: aux === 'ist' ? 'sein' : 'haben', part: p.join(' '), level, group, k2, i };
});
export const VERB = Object.fromEntries(VERBS.map((v) => [v.id, v]));
export const IRREG = VERBS.filter((v) => v.group !== 'R');
export const MODALS = ['können', 'müssen', 'dürfen', 'sollen', 'wollen', 'mögen'];
const IMPERS = ['gelingen', 'geschehen', 'passieren', 'statt·finden', 'vor·kommen', 'entstehen'];
export const lvOK = (v, maxLevel) => LV.indexOf(v.level) <= LV.indexOf(maxLevel || 'C1');

const arr = (x) => [].concat(x);
const sep = (v, forms) => forms.map((f) => arr(f).map((x) => (v.pre ? `${x} ${v.pre}` : x)));
const stemOf = (v) => v.base.replace(/e?n$/, '');
const needE = (s) => /[td]$/.test(s) || /[^aeiouäöülrhmn][mn]$/.test(s);
const first = (s) => s.split(' ')[0];

const TABLE = {
  sein: 'bin,bist,ist,sind,seid,sind', haben: 'habe,hast,hat,haben,habt,haben',
  werden: 'werde,wirst,wird,werden,werdet,werden', tun: 'tue,tust,tut,tun,tut,tun',
};
export function praesens(v) {
  if (TABLE[v.base] && !v.pre) return TABLE[v.base].split(',').map((x) => [x]);
  const s = stemOf(v); const E = first(v.er);
  if (MODALS.includes(v.base) || v.base === 'wissen') {
    return sep(v, [E, E + (/[sß]$/.test(E) ? 't' : 'st'), E, v.base, s + 't', v.base]);
  }
  const ne = needE(s); const sib = /[sßzx]$/.test(s);
  const reg = s + (ne ? 'et' : 't');
  let du;
  if (E === reg) du = s + (ne ? 'est' : sib ? 't' : 'st');
  else if (/t$/.test(s)) du = E + 'st';
  else { const m = E.replace(/t$/, ''); du = /[sßzx]$/.test(m) ? E : m + 'st'; }
  return sep(v, [s + 'e', du, E, v.base, s + (ne ? 'et' : 't'), v.base]);
}
export function praeteritum(v) {
  const P = first(v.prt);
  if (/e$/.test(P)) return sep(v, [P, P + 'st', P, P + 'n', P + 't', P + 'n']);
  const td = /[td]$/.test(P); const sib = /[sßzx]$/.test(P);
  return sep(v, [P, td ? P + 'est' : sib ? [P + 'est', P + 't'] : P + 'st', P, P + (/ie$/.test(P) ? 'n' : 'en'), td ? P + 'et' : P + 't', P + (/ie$/.test(P) ? 'n' : 'en')]);
}
const AUXP = { haben: TABLE.haben.split(','), sein: TABLE.sein.split(','), werden: TABLE.werden.split(',') };
const AUXT = { haben: 'hatte,hattest,hatte,hatten,hattet,hatten'.split(','), sein: 'war,warst,war,waren,wart,waren'.split(',') };
const AUXK = { haben: 'hätte,hättest,hätte,hätten,hättet,hätten'.split(','), sein: 'wäre,wär(e)st,wäre,wären,wär(e)t,wären'.split(',') };
const WUERDE = 'würde,würdest,würde,würden,würdet,würden'.split(',');
const alt = (x) => (x.includes('(e)') ? [x.replace('(e)', 'e'), x.replace('(e)', '')] : [x]);

export const perfekt = (v) => AUXP[v.aux].map((a) => [`${a} ${v.part}`]);
export const plusquam = (v) => AUXT[v.aux].map((a) => [`${a} ${v.part}`]);
export const futur1 = (v) => AUXP.werden.map((a) => [`${a} ${v.inf}`]);
export const futur2 = (v) => AUXP.werden.map((a) => [`${a} ${v.part} ${v.aux}`]);
export const konj2past = (v) => AUXK[v.aux].map((a) => alt(a).map((x) => `${x} ${v.part}`));
export function konj2(v) {
  const wd = WUERDE.map((w) => `${w} ${v.inf}`);
  if (!v.k2) return wd.map((x) => [x]);
  const K = v.k2;
  const own = /te$|de$/.test(K) ? [K, K + 'st', K, K + 'n', K + 't', K + 'n'].map((x) => [x])
    : [[K], [K + 'st', K.slice(0, -1) + 'st'], [K], [K + 'n'], [K + 't', K.slice(0, -1) + 't'], [K + 'n']];
  const ownSep = sep(v, own);
  const only = ['sein', 'haben', 'werden', 'wissen'].includes(v.base) || MODALS.includes(v.base);
  return ownSep.map((o, i) => (only ? o : [...o, wd[i]]));
}
export function konj1(v) {
  if (v.base === 'sein') return 'sei,sei(e)st,sei,seien,seiet,seien'.split(',').map(alt);
  const s = stemOf(v);
  return sep(v, [s + 'e', s + 'est', s + 'e', v.base, s + 'et', v.base]);
}
export function imperativ(v) {
  // [du, ihr, Sie]
  if (v.base === 'sein') return [['sei'], ['seid'], ['seien Sie']];
  if (v.base === 'haben') return [['hab', 'habe'], ['habt'], ['haben Sie']];
  if (v.base === 'werden') return [['werde'], ['werdet'], ['werden Sie']];
  const s = stemOf(v); const E = first(v.er);
  let du;
  if (['e-a-o', 'e-a-e'].includes(v.group) && /i/.test(E) && !/i/.test(s)) du = /t$/.test(s) ? E : E.replace(/t$/, '');
  else du = s + (needE(s) ? 'e' : '');
  const p = praesens(v)[4];
  const sieF = v.pre ? `${v.base} Sie ${v.pre}` : `${v.base} Sie`;
  return [[v.pre ? `${du} ${v.pre}` : du], p, [sieF]];
}
const PASS = ['machen', 'bauen', 'reparieren', 'öffnen', 'verkaufen', 'kaufen', 'zeigen', 'erklären', 'bezahlen', 'benutzen', 'schreiben', 'lesen', 'finden', 'sehen', 'trinken', 'essen', 'waschen', 'tragen', 'bringen', 'senden', 'geben', 'nehmen', 'vergessen', 'ein·laden', 'schließen', 'verlieren', 'beschreiben', 'unterschreiben', 'besprechen', 'empfehlen', 'backen', 'an·bieten', 'verbieten', 'stehlen', 'ab·schließen', 'gewinnen', 'besuchen', 'erzählen', 'vor·schlagen'];
export const PASSIVE = [
  ['Präsens', (v) => `wird ${v.part}`], ['Präteritum', (v) => `wurde ${v.part}`], ['Perfekt', (v) => `ist ${v.part} worden`],
  ['Plusquamperfekt', (v) => `war ${v.part} worden`], ['Futur I', (v) => `wird ${v.part} werden`], ['cu modal (muss)', (v) => `muss ${v.part} werden`],
];

// ---------------------------------------------------------------- timpurile
export const TENSES = [
  { id: 'praesens', name: 'Präsens', ro: 'prezentul', level: 'A1', group: 'Indicativ', fn: praesens, lessons: ['a1-03', 'a1-10', 'a1-11', 'a1-12'],
    use: 'Acțiuni prezente, obiceiuri, adevăruri generale — și <b>viitorul apropiat</b> cu un cuvânt de timp: <i>Morgen fahre ich nach Wien.</i>',
    form: 'rădăcina + <b>-e, -st, -t, -en, -t, -en</b>',
    notes: ['Rădăcină în -t/-d (arbeiten, finden) → <i>du arbeit<b>e</b>st, er arbeit<b>e</b>t</i>.', 'Rădăcină în -s/-ß/-z → du primește doar -t: <i>du heißt, du sitzt</i>.', 'Verbele tari schimbă vocala doar la <b>du</b> și <b>er</b>: a→ä (fahren → fährt), e→i (sprechen → spricht), e→ie (lesen → liest).', 'Verbele separabile: prefixul merge la final: <i>Ich stehe um 7 Uhr auf.</i>', 'Modalele: ich = er, fără terminație: <i>ich kann, er kann</i>.'],
    signal: 'jetzt, heute, immer, oft, jeden Tag, morgen (pentru viitor)' },
  { id: 'perfekt', name: 'Perfekt', ro: 'perfectul compus', level: 'A1', group: 'Indicativ', fn: perfekt, lessons: ['a1-19', 'a2-01'],
    use: 'Trecutul <b>în vorbire</b> și în mesaje informale. Cel mai folosit timp trecut în germana vorbită (mai ales în sud, Austria, Elveția).',
    form: '<b>haben / sein</b> (la prezent) + <b>Partizip II</b> la finalul propoziției',
    notes: ['Partizip II regulat: <b>ge- + rădăcină + -t</b> (gemacht, gearbeitet). Tare: <b>ge- + … + -en</b>, adesea cu altă vocală (geschrieben, getrunken).', 'Fără <b>ge-</b>: verbele în -ieren (studiert) și cele cu prefix neseparabil be-, ver-, er-, ent-, emp-, ge-, zer-, miss- (verstanden, bekommen).', 'Separabile: ge- între prefix și verb: auf<b>ge</b>standen, ein<b>ge</b>kauft.', '<b>sein</b> pentru: mișcare dintr-un loc în altul (fahren, gehen, fliegen), schimbare de stare (aufstehen, einschlafen, sterben, werden) + sein, bleiben, passieren. Restul cu <b>haben</b>.', 'În Elveția și sudul Germaniei/Austria: <i>ich bin gestanden, ich bin gesessen</i> (în nord: habe gestanden).'],
    signal: 'gestern, letzte Woche, schon, noch nie, vor zwei Jahren' },
  { id: 'praeteritum', name: 'Präteritum', ro: 'imperfectul / perfectul simplu', level: 'A2', group: 'Indicativ', fn: praeteritum, lessons: ['a1-20', 'a2-02', 'a2-21', 'b1-01'],
    use: 'Trecutul <b>în scris</b>: povestiri, știri, rapoarte, romane. În vorbire doar la <b>sein, haben, modale</b> (war, hatte, konnte) și câteva verbe frecvente (es gab, ich dachte, ich wusste).',
    form: 'regulate: rădăcina + <b>-te</b> + terminații (machte, machtest…) · tari: <b>rădăcină nouă</b> + terminații (fuhr, fuhrst…)',
    notes: ['La <b>ich</b> și <b>er</b> forma e identică și <b>fără terminație</b>: ich fuhr, er fuhr; ich machte, er machte.', 'Rădăcină în -t/-d: <i>arbeit<b>e</b>te, öffn<b>e</b>te</i>.', 'Verbele tari: vocala se învață cu verbul (vezi „Verbe neregulate”): kam, ging, stand, fand, schrieb.', 'Mixte: vocală schimbată + -te: dachte, brachte, kannte, wusste.'],
    signal: 'damals, früher, als ich Kind war, im Jahr 1990, plötzlich' },
  { id: 'plusquam', name: 'Plusquamperfekt', ro: 'mai mult ca perfectul', level: 'B1', group: 'Indicativ', fn: plusquam, lessons: ['b1-02'],
    use: 'O acțiune trecută <b>înaintea altei acțiuni trecute</b>: <i>Als ich ankam, war der Zug schon abgefahren.</i>',
    form: '<b>hatte / war</b> (Präteritum) + <b>Partizip II</b>',
    notes: ['Aceeași alegere haben/sein ca la Perfekt.', 'Apare des după <b>nachdem</b>: <i>Nachdem sie gegessen hatte, ging sie spazieren.</i>'],
    signal: 'nachdem, bevor, schon, vorher, bereits' },
  { id: 'futur1', name: 'Futur I', ro: 'viitorul', level: 'A2', group: 'Indicativ', fn: futur1, lessons: ['a2-20', 'b2-11'],
    use: 'Planuri, promisiuni, prognoze și <b>presupuneri despre prezent</b> (cu wohl): <i>Er wird wohl krank sein.</i> Pentru planuri clare se folosește adesea prezentul: <i>Morgen fliege ich nach Rom.</i>',
    form: '<b>werden</b> (la prezent) + <b>infinitiv</b> la final',
    notes: ['Nu confunda cu pasivul: <i>wird reparieren</i> (va repara) ≠ <i>wird repariert</i> (este reparat).', 'Cu modal: <i>Ich werde kommen müssen.</i>'],
    signal: 'morgen, bald, nächstes Jahr, in Zukunft, wohl' },
  { id: 'futur2', name: 'Futur II', ro: 'viitorul anterior', level: 'B2', group: 'Indicativ', fn: futur2, lessons: ['b2-11'],
    use: 'O acțiune <b>încheiată până la un moment viitor</b>: <i>Bis Freitag werde ich den Bericht geschrieben haben.</i> Și presupuneri despre trecut: <i>Er wird den Zug verpasst haben.</i>',
    form: '<b>werden</b> + <b>Partizip II</b> + <b>haben / sein</b>',
    notes: ['Rar în vorbire — de obicei se spune cu Perfekt: <i>Bis Freitag habe ich den Bericht geschrieben.</i>'],
    signal: 'bis morgen, bis dahin, wohl, sicher' },
  { id: 'konj2', name: 'Konjunktiv II', ro: 'condiționalul prezent', level: 'A2', group: 'Conjunctiv și imperativ', fn: konj2, lessons: ['a2-12', 'b2-01'],
    use: 'Dorințe, politețe, situații ireale, sfaturi: <i>Ich hätte gern einen Kaffee. Wenn ich Zeit hätte, würde ich mitkommen. An deiner Stelle würde ich …</i>',
    form: '<b>würde + infinitiv</b> (majoritatea verbelor) · forme proprii: <b>wäre, hätte, könnte, müsste, dürfte, sollte, wollte, möchte, wüsste</b>',
    notes: ['Formele proprii vin din Präteritum + Umlaut: war → wäre, hatte → hätte, konnte → könnte, kam → käme, ging → ginge, gab → gäbe.', 'La sein, haben și modale se folosește <b>doar</b> forma proprie (nu „würde sein”).', 'La celelalte verbe, <b>würde + infinitiv</b> e mereu corect; formele ca käme, ginge, gäbe sunt mai elegante, mai ales în scris.'],
    signal: 'wenn, falls, gern, lieber, an deiner Stelle, als ob' },
  { id: 'konj2past', name: 'Konjunktiv II trecut', ro: 'condiționalul trecut', level: 'B1', group: 'Conjunctiv și imperativ', fn: konj2past, lessons: ['b1-07'],
    use: 'Situații ireale în trecut, regrete: <i>Wenn ich das gewusst hätte, wäre ich früher gekommen.</i>',
    form: '<b>hätte / wäre</b> + <b>Partizip II</b>',
    notes: ['Aceeași alegere haben/sein ca la Perfekt.', 'Cu modal: <b>hätte + infinitiv + modal</b>: <i>Du hättest anrufen sollen.</i>'],
    signal: 'wenn …, hätte …; fast; beinahe' },
  { id: 'konj1', name: 'Konjunktiv I', ro: 'vorbirea indirectă', level: 'B1', group: 'Conjunctiv și imperativ', fn: konj1, erOnly: true, lessons: ['b1-16', 'b2-02'],
    use: 'Vorbirea indirectă în <b>știri și texte formale</b>: <i>Der Minister sagte, er sei zufrieden. Die Firma teilte mit, das Problem habe keine Folgen.</i>',
    form: 'rădăcina infinitivului + <b>-e</b> (er komme, er habe, er könne) · <b>sein → er sei</b>',
    notes: ['Practic se folosește aproape doar la persoana a 3-a singular (er/sie/es) și la sein.', 'Când forma e identică cu indicativul (sie haben), se trece la Konjunktiv II: <i>Sie sagten, sie hätten keine Zeit.</i>', 'Trecut: <b>habe/sei + Partizip II</b> (er habe gesagt, er sei gekommen). Viitor: <b>werde + infinitiv</b>.'],
    signal: 'er sagt, …; laut; berichtete, dass' },
  { id: 'imperativ', name: 'Imperativ', ro: 'imperativul', level: 'A1', group: 'Conjunctiv și imperativ', fn: imperativ, imp: true, lessons: ['a1-17'],
    use: 'Rugăminți, instrucțiuni, sfaturi: <i>Komm her! Macht bitte das Fenster zu! Nehmen Sie Platz!</i>',
    form: '<b>du</b>: rădăcina (komm!) · <b>ihr</b>: ca la prezent (kommt!) · <b>Sie</b>: infinitiv + Sie (kommen Sie!)',
    notes: ['La <b>du</b>, schimbarea e → i/ie se păstrează: <i>nimm! gib! lies! hilf! sprich!</i> — dar a → ä nu: <i>fahr! schlaf!</i>', 'Rădăcină în -t/-d: <i>arbeite! warte! finde!</i>', 'sein: <i>sei! seid! seien Sie!</i>', 'Cu <b>bitte</b> și <b>mal</b> sună mai politicos: <i>Komm bitte mal her.</i>'],
    signal: 'bitte, mal, doch' },
  { id: 'passiv', name: 'Pasivul', ro: 'diateza pasivă', level: 'B1', group: 'Pasiv', passive: true, lessons: ['b1-03', 'b1-04', 'b2-03'],
    use: 'Când contează <b>acțiunea</b>, nu cine o face: <i>Die Datenbank wird jede Nacht gesichert.</i> Foarte frecvent în texte tehnice, știri, instrucțiuni.',
    form: '<b>werden</b> (în timpul dorit) + <b>Partizip II</b>',
    notes: ['Präsens: wird gebaut · Präteritum: wurde gebaut · Perfekt: <b>ist</b> gebaut <b>worden</b> (nu „geworden”!) · Plusquamperfekt: war gebaut worden · Futur: wird gebaut werden · cu modal: muss gebaut werden.', 'Cine face acțiunea: <b>von</b> + dativ (persoane), <b>durch</b> + acuzativ (mijloace).', 'Pasivul de stare (Zustandspassiv): <b>sein + Partizip II</b> = rezultatul: <i>Die Tür ist geschlossen.</i>'],
    signal: 'von, durch, man (alternativa activă)' },
];
export const TENSE = Object.fromEntries(TENSES.map((t) => [t.id, t]));

// verbele potrivite pentru un timp (exersare)
export function poolFor(t, maxLevel) {
  let vs = VERBS.filter((v) => lvOK(v, maxLevel));
  if (t.passive) return vs.filter((v) => PASS.includes(v.id));
  if (t.imp) vs = vs.filter((v) => !MODALS.includes(v.base) && v.base !== 'wissen' && !IMPERS.includes(v.id));
  if (['futur2', 'konj2past', 'plusquam'].includes(t.id)) vs = vs.filter((v) => !MODALS.includes(v.base));
  if (t.id === 'konj1') vs = vs.filter((v) => !v.pre || true);
  return vs;
}
export const isImpers = (v) => IMPERS.includes(v.id);
