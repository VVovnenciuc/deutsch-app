// Format scurt pentru texte: parse(text, { level, id }) → obiecte ca în texts_*.js
// @capitol|fel|titlu   apoi textul DE, „=”, traducerea RO, apoi întrebările:
// +DE|RO (richtig)  -DE|RO (falsch)  ?DE|RO|corect|greșit|greșit   *propoziție de dictare
// La dialoguri fiecare rând e „Nume: replică”. id: capitol k-a1-1 → t-a1-1-2, t-a1-1-3 …
export function parse(text, level, { prefix = 't-' } = {}) {
  const out = []; const nth = {};
  for (const block of text.split(/^@/m).slice(1)) {
    const lines = block.trim().split('\n'); const [ch, kind, title] = lines.shift().split('|').map((x) => x.trim());
    nth[ch] = (nth[ch] || 1) + 1;
    const t = { id: `${prefix}${ch.replace(/^k-/, '')}-${nth[ch]}`, ch, level, kind, title, de: '', ro: '', q: [], dict: [] };
    let part = 'de'; const body = { de: [], ro: [] };
    for (const l of lines.map((x) => x.trim()).filter(Boolean)) {
      if (l === '=') { part = 'ro'; continue; }
      const m = part !== 'de' && l.match(/^([+\-?*])(.*)$/);
      if (!m) { body[part].push(l); continue; }
      const f = m[2].split('|').map((x) => x.trim());
      if (m[1] === '*') t.dict.push(f[0]);
      else if (m[1] === '?') t.q.push(['mc', f[0], f[1], f.slice(2)]);
      else t.q.push(['tf', f[0], f[1], m[1] === '+']);
    }
    t.de = body.de.join('\n'); t.ro = body.ro.join('\n');
    out.push(t);
  }
  return out;
}
