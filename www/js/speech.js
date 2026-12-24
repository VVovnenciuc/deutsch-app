// Logica vorbirii, fără browser (testată în tests/run.mjs): dialoguri și compararea celor auzite cu modelul.

const NAME = /^([\p{Lu}][\p{L}.\- ]{1,30}): (.+)$/u;
// „Nume: replică” pe fiecare rând, cu 2–3 vorbitori care revin → [{who, text, n}] ; altfel null
export function dialogLines(text) {
  const rows = String(text || '').split('\n').map((l) => l.trim()).filter(Boolean).map((l) => l.match(NAME));
  if (rows.length < 3 || rows.some((m) => !m)) return null;
  const who = [...new Set(rows.map((m) => m[1]))];
  if (who.length < 2 || who.length > 3 || rows.length <= who.length) return null;
  return rows.map((m) => ({ who: m[1], n: who.indexOf(m[1]), text: m[2] }));
}
// textul fără numele vorbitorilor, rând cu rând
export const plainLines = (text) => (dialogLines(text) || String(text || '').split('\n').map((x) => ({ text: x }))).map((x) => x.text);

const UNIT = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
const TENS = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
// 0–9999 în cuvinte; anii 1100–1999 ca „neunzehnhundert…”
export function numWord(n) {
  const one = (k) => (k === 1 ? 'ein' : UNIT[k]);
  if (n < 20) return UNIT[n];
  if (n < 100) return (n % 10 ? one(n % 10) + 'und' : '') + TENS[Math.floor(n / 10)];
  if (n < 1000 || (n >= 1100 && n < 2000)) return one(Math.floor(n / 100)) + 'hundert' + (n % 100 ? numWord(n % 100) : '');
  if (n < 10000) return one(Math.floor(n / 1000)) + 'tausend' + (n % 1000 ? numWord(n % 1000) : '');
  return String(n);
}
const ORD = { 1: 'erst', 3: 'dritt', 7: 'siebt', 8: 'acht' };
const ordStem = (n) => ORD[n] || numWord(n) + (n < 20 ? 't' : 'st');
const split = (s) => String(s || '').toLowerCase().replace(/ß/g, 'ss').replace(/(\d)\.(\d{3})(?!\d)/g, '$1$2').replace(/(\d)[.:](\d)/g, '$1 $2')
  .replace(/€/g, ' euro ').replace(/%/g, ' prozent ').replace(/[^\p{L}\d\s]/gu, ' ').split(/\s+/).filter(Boolean);
const spell = (w) => (/^\d{1,4}$/.test(w) ? numWord(+w).replace(/ß/g, 'ss') : w);
export const normWords = (s) => split(s).map(spell);
function dist(a, b) {
  let p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const c = [i];
    for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    p = c;
  }
  return p[b.length];
}
// cum sună, nu cum se scrie: seid = seit, das = dass, Meyer = Maier, viel = fiel, mehr = Meer
const sound = (w) => w.replace(/ph/g, 'f').replace(/th/g, 't').replace(/dt/g, 'tt').replace(/ai|ay|ey/g, 'ei').replace(/ss$/, 's').replace(/^v/, 'f')
  .replace(/([aeouäöü])h(?![aeiouäöü])/g, '$1').replace(/ee/g, 'e').replace(/aa/g, 'a').replace(/d$/, 't').replace(/b$/, 'p').replace(/g$/, 'k');
const numLike = (d, w) => (/^\d{1,2}$/.test(d) ? (+d === 1 && /^ein(e[nmrs]?)?$/.test(w)) || (new RegExp(`^${ordStem(+d).replace(/ß/g, 'ss')}e[nmrs]?$`)).test(w) : false);
// Terminațiile contează (ein/einen, lange/langen). La cuvinte lungi trece o literă diferită doar în interiorul cuvântului.
function same(a, b) {
  if (a === b || numLike(a, b) || numLike(b, a)) return true;
  const x = spell(a), y = spell(b);
  if (x === y || sound(x) === sound(y)) return true;
  return x.length >= 8 && y.length >= 7 && x.slice(-3) === y.slice(-3) && x[0] === y[0] && dist(x, y) <= 1;
}
// două cuvinte scrise împreună: „zu Hause” = „zuhause”, „geht es” = „geht's”
const joins = (a, b, one) => { const x = spell(a) + spell(b), y = spell(one); return x === y || sound(x) === sound(y); };
const isEs = (a, b, c, d) => a === c && ((b === 'es' && d === 's') || (b === 's' && d === 'es'));

const tokens = (s) => {
  const words = String(s || '').split(/\s+/).filter((w) => /[\p{L}\d€%]/u.test(w));
  return { words, tok: words.flatMap((w, i) => split(w).map((x) => ({ x, i }))) };
};
// Telefonul scrie orele cu cifre, oricum le-ai spune: „halb neun” → „8:30 Uhr”. Întoarce și variantele rostite.
function clockForms(heard) {
  const m = /(\d{1,2})[:.](\d{2})(?!\d)( Uhr)?/i.exec(heard); if (!m || +m[1] > 24 || +m[2] > 59) return [heard];
  const h = +m[1], min = +m[2], h12 = (x) => numWord(((x + 11) % 12) + 1), n = h12(h), nx = h12(h + 1); const M = (x) => (x === 1 ? 'eine Minute' : numWord(x));
  const forms = [m[0], `${h} Uhr${min ? ' ' + min : ''}`, ...(min === 0 ? [n] : min < 30 ? [`${M(min)} nach ${n}`] : min > 30 ? [`${M(60 - min)} vor ${nx}`] : [`halb ${nx}`]),
    ...({ 15: [`Viertel nach ${n}`, `viertel ${nx}`], 45: [`Viertel vor ${nx}`, `drei viertel ${nx}`], 25: [`fünf vor halb ${nx}`], 35: [`fünf nach halb ${nx}`] }[min] || [])];
  return forms.map((f) => heard.replace(m[0], f));
}
// Compară propoziția-model cu variantele auzite de telefon și o alege pe cea mai apropiată:
// words = modelul (ok = s-a înțeles), said = ce s-a auzit (ok = corect), score = 1 doar fără nicio greșeală.
export function compareSpeech(model, heardList) {
  const { words, tok: A } = tokens(model);
  let best = null;
  for (const heard of [].concat(heardList || []).flatMap(clockForms)) {
    const { words: hw, tok: B } = tokens(heard);
    const n = A.length, m = B.length;
    // cost minim de aliniere; mișcare = [i consumate, j consumate, corect]
    const C = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(null)); C[n][m] = { c: 0 };
    for (let i = n; i >= 0; i--) for (let j = m; j >= 0; j--) {
      if (i === n && j === m) continue;
      let b = null; const go = (di, dj, ok, cost) => { const c = cost + C[i + di][j + dj].c; if (!b || c < b.c) b = { c, di, dj, ok }; };
      const a = A[i]?.x, h = B[j]?.x, a2 = A[i + 1]?.x, h2 = B[j + 1]?.x;
      if (a && h && same(a, h)) go(1, 1, true, 0);
      if (a2 && h && joins(a, a2, h)) go(2, 1, true, 0);
      if (a && h2 && joins(h, h2, a)) go(1, 2, true, 0);
      if (a2 && h2 && isEs(a, a2, h, h2)) go(2, 2, true, 0);
      if (a && h) go(1, 1, false, 1);
      if (a) go(1, 0, false, 1);
      if (h) go(0, 1, false, 1);
      C[i][j] = b;
    }
    const badA = new Set(), badB = new Set(); let errors = 0;
    for (let i = 0, j = 0; i < n || j < m;) {
      const { di, dj, ok } = C[i][j];
      if (!ok) { errors++; if (di) badA.add(A[i].i); if (dj) badB.add(B[j].i); }
      i += di; j += dj;
    }
    const score = n && m ? Math.max(0, 1 - errors / Math.max(n, m)) : 0;
    if (!best || score > best.score) best = { score, heard, words: words.map((w, i) => ({ w, ok: !badA.has(i) })), said: hw.map((w, i) => ({ w, ok: !badB.has(i) })) };
  }
  return best || { score: 0, heard: '', words: words.map((w) => ({ w, ok: false })), said: [] };
}
