// Dicționar pentru lectură: formă din text → cuvinte din vocabular (fără AI).
import { WORDS } from './data.js';
import * as C from './conj.js';

let IDX = null;
const FW = [
  ['der die das den dem des', 'articolul hotărât (-ul, -a): der (m.), die (f./pl.), das (n.); den/dem/des după caz'],
  ['ein eine einen einem einer eines', 'articolul nehotărât: un / o'],
  ['kein keine keinen keinem keiner keines', 'niciun / nicio (negația substantivului)'],
  ['ich mich mir', 'eu / pe mine / mie'], ['du dich dir', 'tu / pe tine / ție'], ['er ihn ihm', 'el / pe el / lui'],
  ['sie', 'ea / ei, ele / pe ea'], ['es', 'el, ea (neutru) / „se” impersonal'], ['wir uns', 'noi / pe noi, nouă'],
  ['ihr euch', 'voi / pe voi, vouă · ihr = și „ei, al ei”'], ['ihnen Ihnen', 'lor / dumneavoastră (dativ)'], ['sich', 'se, sine (reflexiv)'],
  ['mein meine meinen meinem meiner meines', 'meu / mea'], ['dein deine deinen deinem deiner deines', 'tău / ta'],
  ['sein seine seinen seinem seiner seines', 'său / sa (al lui)'], ['ihre ihren ihrem ihrer ihres', 'ei / lor / dumneavoastră (posesiv)'],
  ['unser unsere unseren unserem unserer', 'nostru / noastră'], ['euer eure euren eurem eurer', 'vostru / voastră'],
  ['nicht', 'nu'], ['auch', 'și, de asemenea'], ['aber', 'dar'], ['oder', 'sau'], ['denn', 'căci / oare (particulă)'],
  ['dass', 'că (conjuncție)'], ['ob', 'dacă (în întrebări indirecte)'], ['wenn', 'dacă / când (repetat)'], ['als', 'când (o dată în trecut) / decât / ca'],
  ['weil', 'pentru că'], ['zu', 'la / prea / să (cu infinitiv)'], ['zum', 'zu + dem'], ['zur', 'zu + der'], ['im', 'in + dem: în'], ['ins', 'in + das: în (direcție)'],
  ['am', 'an + dem: la, pe'], ['ans', 'an + das'], ['vom', 'von + dem: de la'], ['beim', 'bei + dem: la'],
  ['in', 'în'], ['an', 'la, pe (vertical)'], ['auf', 'pe'], ['mit', 'cu'], ['von', 'de la, al'], ['bei', 'la, lângă'], ['nach', 'după / spre (orașe, țări)'],
  ['aus', 'din'], ['für', 'pentru'], ['über', 'peste, despre'], ['unter', 'sub, printre'], ['vor', 'în fața / înainte de / acum (+ timp)'], ['durch', 'prin'],
  ['gegen', 'împotriva / spre (oră)'], ['ohne', 'fără'], ['um', 'la (oră) / în jurul'], ['bis', 'până'], ['seit', 'de (de când)'], ['zwischen', 'între'],
  ['so', 'așa'], ['sehr', 'foarte'], ['schon', 'deja'], ['noch', 'încă'], ['nur', 'doar'], ['doch', 'totuși / ba da'], ['ja', 'da / doar (particulă)'], ['nein', 'nu'],
  ['man', 'se / cineva (impersonal)'], ['was', 'ce'], ['wer', 'cine'], ['wie', 'cum / ca'], ['wo', 'unde'], ['wann', 'când (întrebare)'], ['warum', 'de ce'],
  ['dieser diese dieses diesen diesem', 'acest / această'], ['jeder jede jedes jeden jedem', 'fiecare'], ['alle allen aller', 'toți / toate'],
  ['hier', 'aici'], ['dort', 'acolo'], ['jetzt', 'acum'], ['dann', 'apoi / atunci'], ['heute', 'azi'], ['mehr', 'mai mult'], ['viel viele vielen', 'mult / mulți'],
];
const low = (s) => s.toLocaleLowerCase('de');
function add(form, entry) {
  if (!form || /\s/.test(form)) return;
  const k = low(form); const a = IDX.get(k) || [];
  if (!a.includes(entry)) a.push(entry);
  IDX.set(k, a);
}
const ADJ_END = ['e', 'en', 'er', 'es', 'em'];
function build() {
  IDX = new Map();
  const byInf = new Map();
  for (const w of WORDS) {
    const head = w.noun || w.de;
    if (w.type === 'n') {
      add(head, w); add(head + 's', w); add(head + 'es', w); add(head + 'n', w); add(head + 'en', w);
      if (w.info && w.info !== '—' && w.info !== '-' && !/\s/.test(w.info)) { add(w.info, w); if (!/[ns]$/.test(w.info)) add(w.info + 'n', w); }
    } else if (w.type === 'v') {
      if (/\s/.test(w.de) && !/^sich \S+$/.test(w.de)) continue; // expresii cu mai multe cuvinte
      byInf.set(w.de.replace(/^sich /, ''), w); add(w.de.replace(/^sich /, ''), w);
      const m = w.info.match(/^(?:er|es) (\S+)(?: (\S+))?.*?·\s*(?:hat|ist) (.+)$/);
      if (m) { if (!m[2]) add(m[1], w); add(m[3].split(' ').pop(), w); }
      const st = w.de.replace(/e?n$/, '');
      for (const e of ['e', 'st', 't', 'et', 'est', 'te', 'test', 'ten', 'tet', 'end']) add(st + e, w);
    } else {
      add(head, w);
      if (/^[a-zäöüß]+$/.test(head)) for (const e of [...ADJ_END, 'er', 'ere', 'eren', 'erer', 'eres', 'erem', 'sten', 'ste', 'ster', 'stes', 'stem']) add(head + e, w);
    }
  }
  // cuvinte gramaticale frecvente
  for (const [forms, ro] of FW) { const e = { de: forms.split(' ')[0], ro, fw: true, forms }; for (const f of forms.split(' ')) add(f, e); }
  // formele verbelor din motorul de conjugare (neregulate + regulate)
  for (const v of C.VERBS) {
    const w = byInf.get(v.inf) || { de: v.inf, ro: v.ro, level: v.level, type: 'v', verb: v };
    const forms = v.pre ? [] : [...C.praesens(v), ...C.praeteritum(v), ...C.konj2(v), ...C.konj1(v)].flat().map((x) => x.split(' ')[0]);
    forms.push(v.part.split(' ').pop(), v.inf);
    for (const f of forms) add(f, w);
  }
}
// tokenizare: cuvinte (cu litere germane și cratimă) și restul
export function tokens(text) { return text.match(/[A-Za-zÄÖÜäöüß]+(?:-[A-Za-zÄÖÜäöüß]+)*|[^A-Za-zÄÖÜäöüß]+/g) || []; }
export const isWord = (t) => /^[A-Za-zÄÖÜäöüß]/.test(t);
export function lookup(token) {
  if (!IDX) build();
  const k = low(token);
  if (IDX.has(k)) return IDX.get(k).slice().sort((a, b) => /\s/.test(a.de) - /\s/.test(b.de));
  // rezervă: îndepărtăm terminații frecvente
  for (const e of ['ern', 'en', 'er', 'es', 'em', 'e', 'n', 's', 't', 'st']) {
    if (k.length > e.length + 2 && k.endsWith(e) && IDX.has(k.slice(0, -e.length))) return IDX.get(k.slice(0, -e.length));
  }
  return [];
}
