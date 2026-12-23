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

const NUM = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf'];
export const normWords = (s) => String(s || '').toLowerCase().replace(/ß/g, 'ss').replace(/(\d)[.:](\d)/g, '$1 $2')
  .replace(/[^\p{L}\d\s]/gu, ' ').split(/\s+/).filter(Boolean).map((w) => (/^\d+$/.test(w) && NUM[+w] ? NUM[+w] : w));
function dist(a, b) {
  let p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const c = [i];
    for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    p = c;
  }
  return p[b.length];
}
// ein/einen contează; la cuvinte lungi acceptăm o literă diferită (recunoașterea mai scrie altfel terminațiile)
const same = (a, b) => a === b || (a.length >= 7 && b.length >= 6 && dist(a, b) <= 1);

// Compară propoziția-model cu variantele auzite de telefon: ce cuvinte s-au înțeles, în ordine.
export function compareSpeech(model, heardList) {
  const words = String(model || '').split(/\s+/).filter((w) => /[\p{L}\d]/u.test(w));
  const exp = words.flatMap((w, i) => normWords(w).map((x) => ({ x, i })));
  let best = null;
  for (const heard of [].concat(heardList || [])) {
    const h = normWords(heard);
    const n = exp.length, m = h.length;
    const L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = same(exp[i].x, h[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const hit = new Set();
    for (let i = 0, j = 0; i < n && j < m;) {
      if (same(exp[i].x, h[j])) { hit.add(i); i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++;
    }
    const score = n ? hit.size / n : 0;
    if (!best || score > best.score) best = { score, heard, words: words.map((w, i) => ({ w, ok: exp.every((e, k) => e.i !== i || hit.has(k)) })) };
  }
  return best || { score: 0, heard: '', words: words.map((w) => ({ w, ok: false })) };
}
