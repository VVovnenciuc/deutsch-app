// Format scurt pentru exerciții de gramatică (ex3_*.js). @lecție, apoi câte o linie:
// T întrebare|răspuns // altă variantă|explicație   (de tastat)
// M întrebare|corect|greșit|greșit|explicație       (alegere multiplă)
// O traducere RO|propoziția DE // altă ordine|explicație (ordonează cuvintele)
export function parseEx(text) {
  const out = {}; let cur = null;
  for (const raw of text.split('\n')) {
    const l = raw.trim(); if (!l) continue;
    if (l[0] === '@') { cur = out[l.slice(1)] = []; continue; }
    const f = l.slice(2).split('|').map((x) => x.trim());
    const alts = (s) => s.split(' // ').map((x) => x.trim());
    if (l[0] === 'T') cur.push({ t: 'type', q: f[0], a: alts(f[1]), ex: f[2] || '', hint: '' });
    else if (l[0] === 'M') cur.push({ t: 'mc', q: f[0], opts: f.slice(1, 4), a: [f[1]], ex: f[4] || '' });
    else if (l[0] === 'O') cur.push({ t: 'order', q: f[0], a: alts(f[1]), ex: f[2] || '' });
  }
  return out;
}
