// În ce limbă e scris un text (română sau germană), ca vocea să-l citească cu pronunția potrivită.
// Fără browser, testat în tests/run.mjs. Cuvintele cunoscute vin din vocabularul aplicației.
import { WORDS } from './data.js';

let DE = null, RO = null;
const toks = (s) => String(s || '').toLowerCase().match(/\p{L}+/gu) || [];
function build() {
  DE = new Set(); RO = new Set('nu da și sau cu la de pe din în pentru care este sunt ai a au un o mai doar că să ca el ea ei'.split(' '));
  for (const w of WORDS) {
    for (const x of [w.de, w.ex, w.ex2, w.info]) for (const t of toks(x)) DE.add(t);
    for (const x of [w.ro, w.exRo, w.ex2Ro]) for (const t of toks(x)) RO.add(t);
  }
}
// > 0 = română, < 0 = germană, 0 = nu se poate spune
function score(text) {
  if (!DE) build();
  let n = 0;
  for (const t of toks(text)) {
    if (/[ăâîșțşţ]/.test(t)) n += 2;
    else if (/[äöüß]/.test(t)) n -= 2;
    else { const d = DE.has(t), r = RO.has(t); if (r && !d) n++; else if (d && !r) n--; }
  }
  return n;
}
// near = texte din același loc (ex. celelalte variante de răspuns), folosite doar dacă textul singur nu ajunge
export function langOf(text, near = []) {
  const n = score(text) || score([].concat(near).join(' '));
  return n > 0 ? 'ro' : 'de';
}
// Textul românesc, pregătit pentru rostit: fără paranteze și semne care s-ar citi pe litere
export const roSpoken = (s) => String(s || '').replace(/<[^>]+>/g, ' ').replace(/\([^)]*\)/g, ' ').replace(/[„”"↗↘…]/g, '').replace(/\s*[/·;=]\s*/g, ', ').replace(/\s+([,.!?])/g, '$1').replace(/\s+/g, ' ').trim();
