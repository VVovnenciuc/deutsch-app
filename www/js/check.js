// Verificarea răspunsurilor tastate

export function norm(s) {
  return String(s || '')
    .normalize('NFC')
    .replace(/[éèê]/g, 'e').replace(/[ÉÈÊ]/g, 'E') // Café = Cafe
    .replace(/[„“”"«»‚‘’]/g, '')
    .replace(/[.,!?;:]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
function deUml(s) {
  return s.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue')
    .replace(/Ä/g, 'Ae').replace(/Ö/g, 'Oe').replace(/Ü/g, 'Ue').replace(/ß/g, 'ss');
}
export function lev(a, b) {
  if (a === b) return 0;
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1,
        prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}

const ARTS = ['der', 'die', 'das'];

function typo(i, a) {
  if (a.length < 5 || i.length !== a.length) return false;
  let pos = -1;
  for (let k = 0; k < a.length; k++) if (i[k] !== a[k]) { if (pos >= 0) return false; pos = k; }
  if (pos < 0) return false;
  // poziția relativă la sfârșitul cuvântului în care apare
  const end = a.indexOf(' ', pos); const wEnd = end < 0 ? a.length : end;
  return wEnd - pos > 2;
}

// Returnează {res: 'ok'|'almost'|'wrong', why, expected}
export function check(input, answers) {
  const list = (Array.isArray(answers) ? answers : [answers]).filter(Boolean);
  const i = norm(input);
  const expected = list[0] || '';
  if (!i) return { res: 'wrong', why: 'Niciun răspuns.', expected };
  let best = { res: 'wrong', why: '', expected };
  for (const ans of list) {
    const a = norm(ans);
    if (i === a) return { res: 'ok', expected: ans };
    // articol greșit / lipsă la substantive
    const aw = a.split(' '), iw = i.split(' ');
    if (ARTS.includes(aw[0].toLowerCase()) && aw.length === 2) {
      if (iw.length === 1 && iw[0].toLowerCase() === aw[1].toLowerCase()) {
        best = { res: 'wrong', why: 'Lipsește articolul! Învață substantivul mereu cu articolul.', expected: ans };
        continue;
      }
      if (iw.length === 2 && ARTS.includes(iw[0].toLowerCase()) &&
          iw[0].toLowerCase() !== aw[0].toLowerCase() &&
          iw[1].toLowerCase() === aw[1].toLowerCase()) {
        best = { res: 'wrong', why: `Articol greșit: corect este „${aw[0]}”.`, expected: ans };
        continue;
      }
    }
    if (i.toLowerCase() === a.toLowerCase()) {
      return { res: 'almost', why: 'Atenție la literele mari/mici (substantivele se scriu cu majusculă).', expected: ans };
    }
    if (deUml(i).toLowerCase() === deUml(a).toLowerCase()) {
      return { res: 'almost', why: 'Atenție la ä / ö / ü / ß.', expected: ans };
    }
    // o singură literă greșită în interiorul cuvântului (nu în terminație — acolo e gramatică)
    if (best.res === 'wrong' && !best.why && typo(i.toLowerCase(), a.toLowerCase())) {
      best = { res: 'almost', why: 'Aproape — o literă greșită.', expected: ans };
    }
  }
  return best;
}

export function grade(res) { return res === 'ok' ? 3 : res === 'almost' ? 2 : 1; }

// Dictare: compară propoziția cuvânt cu cuvânt (aliniere tip Levenshtein pe cuvinte).
// Greșelile doar de literă mare/mică sau umlaut (ae/oe/ue) contează „mici”.
export function dictCheck(input, expected) {
  const A = norm(input).split(' ').filter(Boolean), B = norm(expected).split(' ').filter(Boolean);
  const flat = (x) => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const soft = (a, b) => a.toLowerCase() === b.toLowerCase() || deUml(a).toLowerCase() === deUml(b).toLowerCase() || flat(deUml(a)) === flat(deUml(b)) || flat(a) === flat(b);
  const m = A.length, n = B.length;
  const D = Array.from({ length: m + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
    const c = A[i - 1] === B[j - 1] ? 0 : soft(A[i - 1], B[j - 1]) ? 0.5 : 1;
    D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + c);
  }
  const errs = []; let minor = 0, major = 0;
  for (let i = m, j = n; i > 0 || j > 0;) {
    if (i > 0 && j > 0) {
      const c = A[i - 1] === B[j - 1] ? 0 : soft(A[i - 1], B[j - 1]) ? 0.5 : 1;
      if (D[i][j] === D[i - 1][j - 1] + c) {
        if (c) { errs.unshift(`„${A[i - 1]}” → „${B[j - 1]}”`); c < 1 ? minor++ : major++; }
        i--; j--; continue;
      }
    }
    if (j > 0 && (i === 0 || D[i][j] === D[i][j - 1] + 1)) { errs.unshift(`lipsește „${B[j - 1]}”`); major++; j--; }
    else { errs.unshift(`în plus „${A[i - 1]}”`); major++; i--; }
  }
  const res = !errs.length ? 'ok' : major === 0 || (major === 1 && n >= 6) ? 'almost' : 'wrong';
  return { res, expected, why: errs.length ? `Greșeli (${errs.length}): ${errs.slice(0, 6).join(', ')}${errs.length > 6 ? '…' : ''}` : '' };
}
