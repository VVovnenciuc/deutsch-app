// Verificarea răspunsurilor tastate

export function norm(s) {
  return String(s || '')
    .normalize('NFC')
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
