import * as St from './store.js';
import { schedule, preview } from './fsrs.js';
import { check, grade, dictCheck } from './check.js';
import { WORDS, WORD, DOMAINS, DOMAIN, LESSONS, LESSON, GITEM, LEVELS, pluralOf, pluralOnly, ruleTitle, clozeOf, CHAPTERS, CHAPTER, WORD_CH, LESSON_CH, TEXTS, TEXT, EXAMS, WRITING, WRITE, FRIENDS, TRAP_LESSONS, TRAP, CULTURE, REGIONAL, CULT, PRON, PRONL } from './data.js';
import { speak, speakSeq, stopSpeech, germanVoices, canRecord, startRecording, stopRecording, playRecording, stopPlayback, canListen, checkRecording, listen, stopListening, keepAwake, onBackButton, openVoiceInstall, isNative, scheduleReminders, reminderPermission, saveFile, openFile, onRestoredFile, whenNoVoice } from './native.js';
import { dialogLines, plainLines, compareSpeech } from './speech.js';
import { langOf, roSpoken } from './lang.js';
import { watchIcons } from './icons.js';
import { initLook, lookCard } from './look.js';
import * as AI from './ai.js';
import * as Gen from './gen.js';
import * as C from './conj.js';
import * as Lex from './lexicon.js';
import TABLES from '../data/tables.js';
import { ARTICLE_RULES, ARTICLE_USE } from '../data/article_rules.js';
import APP_VERSION from './version.js';
import { ROLEPLAYS, SPRECHEN } from '../data/speaking.js';
import * as Sup from './support.js';
import * as Pr from './progress.js';
import { TITLES, CHEERS } from '../data/cheers.js';
import { CONTACT, FEEDBACK, HOWTO, PRIVACY, CREDITS } from '../data/about.js';
import { STORY, STORY_ASK, STORY_SHORT, TIERS, KOFI, NEXT_FEATURE, THANKS, LABS } from '../data/support.js';
const { IRREG } = C;

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
function toast(msg) {
  let el = document.getElementById('toast'); if (!el) { el = document.createElement('div'); el.id = 'toast'; document.body.appendChild(el); }
  el.textContent = msg; el.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 3500);
}
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const strip = (h) => String(h || '').replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const view = $('#view');
const say = (t, lang) => sayAt(t, St.settings().ttsRate || 0.9, lang);
// Dialogurile („Nume: replică”) se aud cu voci diferite, fără numele vorbitorilor; restul, cu vocea obișnuită.
// Textul românesc se citește cu voce românească; lang lipsă = se deduce din text.
async function sayAt(t, rate, lang = langOf(t)) {
  if (lang === 'ro') return speakSeq([{ text: roSpoken(t), lang: 'ro-RO', rate: 1, pause: 0 }]);
  const d = dialogLines(t);
  if (!d) return speak(t, rate);
  const v = await dialogVoices();
  const ps = $$('.tx p'); const mark = ps.length === d.length;
  const ok = await speakSeq(d.map((l) => ({ text: l.text, rate, ...v[l.n] })), (i) => { if (mark) ps.forEach((x, k) => x.classList.toggle('now', k === i)); });
  if (mark && ok) ps.forEach((x) => x.classList.remove('now'));
  return ok;
}
// Vocile pentru vorbitorul 1, 2, 3: cele alese în Setări, altfel două voci germane diferite; dacă telefonul are una singură, schimbăm înălțimea.
async function dialogVoices() {
  const st = St.settings(); const all = await germanVoices();
  const loc = all.filter((v) => v.local && !/language$/i.test(v.name)); const pool = loc.length > 1 ? loc : all;
  const byName = (n) => all.find((v) => v.name === n);
  const a = byName(st.voiceA) || pool.find((v) => /nfh|dea/i.test(v.name)) || pool[0] || null;
  const b = byName(st.voiceB) || pool.find((v) => v !== a && /deb|deg/i.test(v.name)) || pool.find((v) => v !== a) || null;
  if (!a || !b || a === b) return [{ pitch: 1.12 }, { pitch: 0.82 }, { pitch: 1.3 }];
  return [{ voice: a }, { voice: b }, { voice: a, pitch: 0.8 }];
}
let toldNoVoice = false;
whenNoVoice(() => { if (!toldNoVoice) { toldNoVoice = true; toast('Telefonul nu are voce românească. O poți instala din Setări → Voce.'); } });
const sayAuto = (t, lang) => { if (St.settings().autoAudio !== false) say(t, lang); };
// Ce se aude la un exercițiu și în ce limbă: la „Ce înseamnă?” răspunsul corect e în română.
const answerLang = (item) => (item.say || item.t !== 'mc' ? 'de' : item.aLang || langOf(item.a[0], item.opts));
const { shuffle } = Gen;
const LEVEL_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1'];

// ---------------------------------------------------------------- navigare
let stack = [];
let navToken = 0;
function go(fn, ...args) { stack.push({ fn, args }); draw(); }
function root(fn, ...args) { stack = [{ fn, args }]; draw(); }
function draw() {
  navToken++; hushAll();
  const top = stack[stack.length - 1];
  $('#back').hidden = stack.length < 2;
  view.innerHTML = '';
  window.scrollTo(0, 0);
  $$('#nav button').forEach((b) => b.classList.toggle('on', b.dataset.tab === (top.fn.tab || stack[0].fn.tab)));
  top.fn(...top.args);
  if ([Home, Cards, Lessons, Stats, Chapter].includes(top.fn)) celebrate(); // doar între activități, niciodată în lecție
}
// la părăsirea ecranului: oprește vocea, înregistrarea și ascultarea
function micOff() { stopRecording(); stopPlayback(); stopListening(); }
function hushAll() { stopSpeech(); micOff(); }
function back() { const ov = $('.rules-ov'); if (ov) { ov.remove(); return true; } stopSpeech(); if (stack.length > 1) { stack.pop(); draw(); return true; } return false; }
function setTitle(t) { $('#title').textContent = t; }
// Glisare stânga/dreapta: ecranul curent setează view._swipe = (dir) => …  ('prev' = glisare spre dreapta, 'next' = spre stânga)
(() => {
  let sx = 0, sy = 0, st = 0, skip = false;
  view.addEventListener('touchstart', (e) => { const t = e.touches[0]; sx = t.clientX; sy = t.clientY; st = Date.now(); skip = !!e.target.closest('input, textarea, select, .chips, .order'); }, { passive: true });
  view.addEventListener('touchend', (e) => {
    if (!view._swipe || skip) return;
    const t = e.changedTouches[0]; const dx = t.clientX - sx, dy = t.clientY - sy;
    if (Math.abs(dx) > 60 && Math.abs(dx) > 1.6 * Math.abs(dy) && Date.now() - st < 900) {
      const dir = dx < 0 ? 'next' : 'prev';
      const card = $('.flash', view); if (card) card.classList.add(dir === 'next' ? 'out-l' : 'out-r');
      setTimeout(() => view._swipe && view._swipe(dir), card ? 120 : 0);
    }
  }, { passive: true });
})();
let slideIn = '';
function navHTML(canPrev, canNext, nextLabel = 'Următor') {
  return `<div class="navrow"><button id="nprev" class="ghost small" ${canPrev ? '' : 'disabled'}>‹ Anterior</button>
    <span class="muted small">glisează ← →</span><button id="nnext" class="ghost small" ${canNext ? '' : 'disabled'}>${nextLabel} ›</button></div>`;
}
function bindNav(onPrev, onNext) {
  const p = $('#nprev'), n = $('#nnext');
  if (p) p.onclick = () => { if (onPrev) { slideIn = 'in-r'; onPrev(); } };
  if (n) n.onclick = () => { if (onNext) { slideIn = 'in-l'; onNext(); } };
  view._swipe = (dir) => {
    if (dir === 'prev' && onPrev) { slideIn = 'in-r'; onPrev(); } else if (dir === 'next' && onNext) { slideIn = 'in-l'; onNext(); }
    else { const c = $('.flash', view); if (c) c.classList.remove('out-l', 'out-r'); }
  };
}
function screen(tok, html, setup) {
  if (tok !== navToken) return new Promise(() => {}); // ecran părăsit
  view._swipe = null; micOff();
  view.innerHTML = html;
  if (slideIn) { const c = $('.flash', view); if (c) c.classList.add(slideIn); slideIn = ''; }
  window.scrollTo(0, 0);
  return new Promise((res) => setup(res));
}

// ---------------------------------------------------------------- utilitare cuvinte
function wordHTML(w, big = true, colored = true) {
  const cls = big ? 'word' : 'w-sm';
  if (w.noun) {
    const art = w.de.split(' ')[0];
    if (!colored) return `<span class="${cls}">${art} ${esc(w.noun)}</span>`;
    return `<span class="${cls}"><span class="art g-${w.gender}">${art}</span> <span class="g-${w.gender}-t">${esc(w.noun)}</span></span>`;
  }
  return `<span class="${cls}">${esc(w.de)}</span>`;
}
function infoHTML(w) {
  if (w.noun) return w.info ? `<div class="info">Plural: <b>${esc(pluralOf(w))}</b></div>` : '';
  return w.info ? `<div class="info">${esc(w.info)}</div>` : '';
}
function exampleHTML(w) {
  const one = (de, ro) => `<div class="example say" data-say="${esc(de)}">🔊 ${esc(de)}<div class="muted">${esc(ro)}</div></div>`;
  return (w.ex ? one(w.ex, w.exRo) : '') + (w.ex2 ? one(w.ex2, w.ex2Ro) : '');
}
const articleHint = Gen.articleHint;
// Vocabularul general e mereu activ; domeniile doar dacă sunt bifate
const domOn = (id) => St.settings().packs[id] === true;
const myDomains = () => DOMAINS.filter((d) => domOn(d.id));
const packOn = (w) => w.pack === 'daily' || Object.keys(w.doms).some(domOn);
const inPack = (w, p) => (p === 'all' ? packOn(w) : p === 'daily' ? w.pack === 'daily' : !!w.doms?.[p]);
const packLevel = (w, p) => w.doms?.[p] || w.level;
const packOpts = (sel) => `<option value="all">Vocabularul meu</option><option value="daily" ${sel === 'daily' ? 'selected' : ''}>General</option>${[...DOMAINS].sort((a, b) => domOn(b.id) - domOn(a.id)).map((d) => `<option value="${d.id}" ${sel === d.id ? 'selected' : ''}>${esc(d.name)}</option>`).join('')}`;
const tagOf = (w) => (w.pack === 'daily' ? w.topic : DOMAIN[w.pack].short);
const topicOf = (w) => (w.pack === 'daily' ? w.topic : `${DOMAIN[w.pack].short} · ${w.topic}`);
const now = () => Date.now();

function dueWords() {
  const c = St.S().cards; const t = now();
  return WORDS.filter((w) => packOn(w) && c[w.id] && c[w.id].reps && !c[w.id].known && c[w.id].due <= t)
    .sort((a, b) => c[a.id].due - c[b.id].due);
}
function dueGrammar() {
  const c = St.S().cards; const t = now();
  return Object.keys(GITEM).filter((id) => c[id] && c[id].reps && c[id].due <= t);
}
// scope: nimic = vocabularul meu (general + domeniile bifate), id de capitol sau „dom:med”
function unseenWords(scope) {
  const c = St.S().cards; const si = startIdx(); const li = (l) => LEVEL_ORDER.indexOf(l);
  const unseen = (w) => !(c[w.id] && (c[w.id].reps || c[w.id].known));
  if (scope?.startsWith('dom:')) return DOMAIN[scope.slice(4)].words.filter(unseen);
  // ordinea: nivel → capitol (ca în manual) → ordinea din listă
  const chi = (w) => (WORD_CH[w.id] ?? 999);
  const byLevel = (a, b) => li(a.level) - li(b.level) || chi(a) - chi(b) || a.order - b.order;
  if (scope) return CHAPTER[scope].words.filter(unseen).sort(byLevel);
  const used = new Set();
  const queues = myDomains().map((d) => d.words
    .filter((w) => unseen(w) && Math.max(li(w.level), li(w.doms[d.id])) >= si && !used.has(w.id) && used.add(w.id))
    .map((w) => ({ w, lv: li(w.doms[d.id]) })));
  const general = WORDS.filter((w) => w.pack === 'daily' && unseen(w) && li(w.level) >= si && !used.has(w.id)).sort(byLevel);
  const share = Math.max(0, Math.min(100, St.settings().itShare ?? 25));
  // domeniile se amestecă pe rând, dar nu trec înaintea nivelului la care a ajuns vocabularul general
  const out = []; let acc = 0; let turn = 0; let gi = 0;
  const nextDom = () => {
    const max = gi < general.length ? Math.max(li(general[gi].level), si) : 99;
    for (let k = 0; k < queues.length; k++) {
      const q = queues[(turn + k) % queues.length];
      if (q.length && q[0].lv <= max) { turn = (turn + k + 1) % queues.length; return q.shift().w; }
    }
    return null;
  };
  for (;;) {
    acc = Math.min(100, acc + share);
    const d = acc >= 100 || gi >= general.length ? nextDom() : null;
    if (d) { out.push(d); acc = 0; } else if (gi < general.length) out.push(general[gi++]); else break;
  }
  return out;
}
// lecțiile în ordinea capitolelor
function orderedLessons() {
  const seen = new Set(); const out = [];
  for (const ch of CHAPTERS) for (const id of ch.lessons) if (LESSON[id] && !seen.has(id)) { seen.add(id); out.push(LESSON[id]); }
  for (const l of LESSONS) if (!seen.has(l.id)) out.push(l);
  return out.sort((a, b) => LEVEL_ORDER.indexOf(a.level) - LEVEL_ORDER.indexOf(b.level));
}
function startIdx() { return Math.max(0, LEVEL_ORDER.indexOf(St.settings().startLevel || 'A1')); }
function nextLesson() {
  const ls = St.S().lessons; const si = startIdx();
  return orderedLessons().find((l) => LEVEL_ORDER.indexOf(l.level) >= si && !(ls[l.id] && ls[l.id].done))
    || orderedLessons().find((l) => !(ls[l.id] && ls[l.id].done)) || null;
}
function currentLevel() {
  const nl = nextLesson();
  return nl ? nl.level : 'C1';
}

// ---------------------------------------------------------------- componente exerciții
function progressHTML(p) {
  if (!p) return '';
  const pct = Math.round(100 * p.i / Math.max(1, p.n));
  return `<div class="prog"><div class="prog-label">${esc(p.label || '')}<span>${p.i}/${p.n}</span></div><div class="bar"><div style="width:${pct}%"></div></div></div>`;
}

async function explainMistake(item, given, expected, btn) {
  btn.disabled = true; btn.textContent = 'Profesorul se gândește…';
  try {
    const txt = await AI.ask('Ești profesor de germană pentru vorbitori de română. Explică pe scurt (3–6 propoziții, în română) de ce răspunsul elevului e greșit și care e regula, cu un exemplu nou. Fără introduceri, fără laude. Poți folosi **bold**.',
      [{ role: 'user', content: `Exercițiu: ${strip(item.q)}${item.ro ? `\nTraducere: ${item.ro}` : ''}${item.rule ? `\nTemă: ${ruleTitle(item.rule)}` : ''}\nRăspunsul elevului: ${given || '(gol)'}\nRăspunsul corect: ${expected}${item.ex ? `\nExplicație existentă: ${strip(item.ex)}` : ''}` }], { maxTokens: 500 });
    const box = $('#xplres'); if (box) box.innerHTML = `<div class="expl ai">${md(txt)}</div>`;
    btn.remove();
  } catch (e) { btn.disabled = false; btn.textContent = '🧑‍🏫 Explică-mi greșeala'; toast('⚠️ ' + e.message); }
}
function askItem(tok, item, prog) {
  return screen(tok, `
    ${progressHTML(prog)}
    ${item.canPrev ? navHTML(true, false) : ''}
    <div class="card ex">
      ${item.tag ? `<div class="tag">${esc(item.tag)}</div>` : ''}
      <div class="q">${item.q}</div>
      ${item.ro ? `<div class="muted q-ro">${esc(item.ro)}</div>` : ''}
      ${item.ctx ? `<details class="ctx" ${item.ctxOpen ? 'open' : ''}><summary>📄 Vezi textul</summary>${item.ctx}</details>` : ''}
      <div id="ans"></div>
      <div id="fb"></div>
    </div>`, (done) => {
    const ans = $('#ans'); const fb = $('#fb');
    let finished = false;
    item._hinted = false;
    if (item.sayFirst) (item.forceSay ? say : sayAuto)(item.sayFirst);

    if (item.canPrev) bindNav(() => { if (!finished) { finished = true; done({ prev: true }); } }, null);
    const finish = (given, r) => {
      if (finished) return; finished = true;
      view._swipe = null;
      if (item.exam) { done({ res: r.res, given }); return; }
      const label = r.res === 'ok' ? '✅ Corect!' : r.res === 'almost' ? '🟡 Aproape corect' : '❌ Greșit';
      fb.innerHTML = `
        <div class="fb ${r.res}">
          <div class="fb-h">${label}</div>
          ${r.res !== 'ok' || item.t !== 'mc' ? `<div>Corect: <b class="say" data-say="${esc(item.say || r.expected)}" data-lang="${answerLang(item)}">${esc(r.expected)}</b> 🔊</div>` : ''}
          ${r.why ? `<div class="why">${esc(r.why)}</div>` : ''}
          ${item.ex ? `<div class="expl">${esc(item.ex)}</div>` : ''}
        </div>
        ${r.res !== 'ok' && AI.configured() ? '<button id="xpl" class="ghost wide">🧑‍🏫 Explică-mi greșeala</button><div id="xplres"></div>' : ''}
        <div class="row">
          <button id="cont" class="primary">Continuă →</button>
        </div>
        ${r.res !== 'ok' && item.t !== 'mc' ? '<button id="right" class="linkbtn">Răspunsul meu era tot corect (ex. sinonim)…</button>' : ''}`;
      if (item.say || r.res !== 'ok') sayAuto(item.say || r.expected, answerLang(item));
      $('#cont').onclick = () => done({ res: r.res, given });
      const xpl = $('#xpl');
      if (xpl) xpl.onclick = () => explainMistake(item, given, r.expected, xpl);
      const right = $('#right');
      // „Am avut dreptate” cere confirmare (2 atingeri), ca să nu fie apăsat din greșeală.
      // Nu modifică niciodată cuvântul / răspunsul corect — doar nota acestui răspuns,
      // și cu prudență: se notează „Greu”, deci cuvântul revine mai curând.
      if (right) {
        let armed = false, tm = null;
        right.onclick = () => {
          if (!armed) {
            armed = true;
            right.classList.add('armed');
            right.textContent = 'Sigur? Atinge din nou pentru a confirma';
            tm = setTimeout(() => { armed = false; right.classList.remove('armed'); right.textContent = 'Răspunsul meu era tot corect (ex. sinonim)…'; }, 4000);
            return;
          }
          clearTimeout(tm);
          done({ res: 'almost', given, override: true });
        };
      }
      $('#cont').focus();
      fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };

    // „Nu știu” la alegere și ordonare (item.dunno): se notează ca greșit, fără să fie nevoie să ghicești
    const dkBtn = item.dunno ? '<button id="dk" class="ghost wide">🤷 Nu știu</button>' : '';
    const bindDk = (lock) => {
      const b = $('#dk'); if (!b) return;
      b.onclick = () => { if (finished) return; b.disabled = true; if (!item.exam) lock(); finish('', { res: 'wrong', expected: item.a[0] }); };
    };
    if (item.t === 'mc') {
      const opts = item.fixedOrder ? item.opts : shuffle(item.opts);
      ans.innerHTML = `<div class="opts">${opts.map((o) => `<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>${dkBtn}`;
      $$('.opt', ans).forEach((b) => b.onclick = () => {
        if (finished) return;
        const o = b.dataset.o; const ok = o === item.a[0];
        if (!item.exam) {
          if ($('#dk')) $('#dk').disabled = true;
          $$('.opt', ans).forEach((x) => { x.disabled = true; if (x.dataset.o === item.a[0]) x.classList.add('good'); });
          if (!ok) b.classList.add('bad');
        }
        finish(o, { res: ok ? 'ok' : 'wrong', expected: item.a[0] });
      });
      bindDk(() => $$('.opt', ans).forEach((x) => { x.disabled = true; if (x.dataset.o === item.a[0]) x.classList.add('good'); }));
    } else if (item.t === 'order') {
      const words = shuffle(item.a[0].replace(/[.!?]$/, '').split(' '));
      const chosen = [];
      ans.innerHTML = `<div class="built" id="built"><span class="muted">Atinge cuvintele în ordinea corectă</span></div>
        <div class="chips" id="chips">${words.map((w, i) => `<button class="chip" data-i="${i}">${esc(w)}</button>`).join('')}</div>
        <div class="row"><button id="clr" class="ghost">Șterge</button><button id="chk" class="primary">Verifică</button></div>${dkBtn}`;
      bindDk(() => { $('#chk').disabled = true; $('#clr').disabled = true; });
      const renderBuilt = () => {
        $('#built').innerHTML = chosen.length ? chosen.map((i, k) => `<button class="chip in" data-k="${k}">${esc(words[i])}</button>`).join('') : '<span class="muted">Atinge cuvintele în ordinea corectă</span>';
        $$('#chips .chip').forEach((b) => b.hidden = chosen.includes(+b.dataset.i));
        $$('#built .chip').forEach((b) => b.onclick = () => { if (finished) return; chosen.splice(+b.dataset.k, 1); renderBuilt(); });
      };
      $$('#chips .chip').forEach((b) => b.onclick = () => { if (finished) return; chosen.push(+b.dataset.i); renderBuilt(); });
      $('#clr').onclick = () => { if (finished) return; chosen.length = 0; renderBuilt(); };
      $('#chk').onclick = () => {
        if (finished || !chosen.length) return;
        const given = chosen.map((i) => words[i]).join(' ');
        const r = check(given, item.a);
        if (r.res === 'almost' && !/mari\/mici/.test(r.why || '')) r.res = 'wrong';
        $('#chk').disabled = true; $('#clr').disabled = true; if ($('#dk')) $('#dk').disabled = true;
        finish(given, r);
      };
    } else { // type
      ans.innerHTML = `
        <input id="inp" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="Scrie răspunsul…">
        <div class="uml">${['ä', 'ö', 'ü', 'ß', 'é', 'Ä', 'Ö', 'Ü'].map((c) => `<button data-c="${c}">${c}</button>`).join('')}</div>
        ${item.hint ? `<div id="hintbox" class="hint" hidden>${esc(item.hint)}</div>` : ''}
        <div class="row">
          ${item.hint ? '<button id="hint" class="ghost">💡 Indiciu</button>' : ''}
          <button id="skip" class="ghost">Nu știu</button>
          <button id="chk" class="primary">Verifică</button>
        </div>`;
      const inp = $('#inp');
      setTimeout(() => inp.focus(), 50);
      $$('.uml button', ans).forEach((b) => {
        b.onmousedown = (e) => e.preventDefault();
        b.onclick = () => {
          const s = inp.selectionStart ?? inp.value.length, e = inp.selectionEnd ?? s;
          inp.value = inp.value.slice(0, s) + b.dataset.c + inp.value.slice(e);
          inp.focus(); inp.setSelectionRange(s + 1, s + 1);
        };
      });
      if (item.hint) $('#hint').onclick = () => { $('#hintbox').hidden = false; item._hinted = true; };
      const doCheck = (skip) => {
        if (finished) return;
        const given = skip ? '' : inp.value;
        if (!skip && !given.trim()) { inp.focus(); return; }
        const r = skip ? { res: 'wrong', expected: item.a[0] } : item.checker ? item.checker(given) : check(given, item.a);
        if (item._hinted && r.res === 'ok') r.res = 'almost', r.why = 'Corect, cu indiciu.';
        inp.disabled = true; $('#chk').disabled = true; $('#skip').disabled = true;
        inp.blur();
        finish(given, r);
      };
      $('#chk').onclick = () => doCheck(false);
      $('#skip').onclick = () => doCheck(true);
      inp.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); doCheck(false); } };
    }
  });
}

// Alte exerciții pentru același lucru (același cuvânt, aceeași regulă, același text).
function siblings(it) {
  if (it.mk || it.exam) return [];
  const tag = (e) => ({ ...e, tag: it.tag });
  const others = (list) => list.filter((e) => e.id !== it.id).map(tag);
  if (it.wid && WORD[it.wid]) return it.rule === 'vocab' ? roDeForms(WORD[it.wid]) : meaningForms(WORD[it.wid]);
  if (it.nid && WORD[it.nid]) return it.rule === 'gen-pl' ? Gen.pluralForms(WORD[it.nid]) : Gen.articleForms(WORD[it.nid]);
  if (it.vinf) return Gen.conjForms(it.vinf);
  if (it.vid && C.VERB[it.vid]) return irvForms(C.VERB[it.vid]);
  if (it.ph) return phraseForms(CHAPTER[it.ph[0]], CHAPTER[it.ph[0]].phrases[it.ph[1]]);
  if (it.id && GITEM[it.id]) return others(LESSON[GITEM[it.id].rule]?.exercises || LESSON[it.id.split(':')[1]].exercises);
  const [k, id] = String(it.rule || '').split(/:(.*)/);
  if (k === 'ff') return FRIENDS.filter((f) => f.de === it.fid).flatMap(friendForms);
  if (k === 'rg') return REGIONAL.filter((r) => r.ro === it.rid).flatMap(regionalForms);
  if (k === 'mp') return allPairs().map(({ p }) => pairItem(p, 'mp'));
  if (k === 'pr' && PRONL[id]) return it.id ? others(PRONL[id].exercises) : PRONL[id].pairs.map((p) => pairItem(p, it.rule));
  if (k === 'tr' && TRAP[id]) return others(TRAP[id].exercises);
  if (k === 'cu' && CULT[id]) return others(CULT[id].quiz);
  if (k === 'tp') return tenseItems(id === 'passiv' ? 'passiv' : id, 6);
  if (k === 'tx' && TEXT[id]) return textQuestions(TEXT[id], !!it.ctx);
  if (k === 'dc' && TEXT[id]) return TEXT[id].dict.map((x) => dictItem(TEXT[id], x, it.tag));
  return [];
}

// Rulează o serie de exerciții. Ce ai greșit revine peste câteva întrebări (până la 2 reîncercări),
// dar în altă variantă; exercițiul identic se repetă doar când nu există altul.
// La fel între sesiuni: un exercițiu greșit data trecută e înlocuit cu altul pe aceeași temă.
async function runSession(tok, items, { label = '', onFirst, exam = false } = {}) {
  const used = new Set(items.map(Gen.itemKey));
  const variant = (it, strict) => {
    const v = Gen.pickVariant(siblings(it), used, strict);
    if (v) used.add(Gen.itemKey(v));
    return v;
  };
  const queue = items.map((it) => {
    const v = !exam && St.isMissed(Gen.itemKey(it)) ? variant(it, true) : null;
    return { it: v ? { ...v, orig: it } : it, tries: 0 };
  });
  const sum = { total: items.length, ok: 0, almost: 0, wrong: 0, mist: [] };
  let done = 0;
  while (queue.length) {
    const q = queue.shift();
    const r = await askItem(tok, q.it, { i: done, n: done + queue.length + 1, label: label + (q.tries ? (q.alt ? ' · altă variantă' : ' · din nou') : '') });
    done++;
    const bad = r.res === 'wrong';
    if (!exam && (bad || q.tries === 0)) St.noteMiss(Gen.itemKey(q.it), bad);
    if (q.tries === 0) {
      sum[r.res]++;
      if (!bad) { sum.xp = (sum.xp || 0) + 1; St.addXP(1); }
      if (bad) sum.mist.push({ it: q.it, given: r.given });
      St.recordAttempt(q.it.rule, !bad, bad ? { q: strip(q.it.q), given: r.given || '(gol)', exp: q.it.a[0] } : null);
      if (onFirst) onFirst(q.it, r.res);
      const o = q.it.orig;
      if (o) { // varianta ține locul exercițiului programat: îi mută și lui scadența
        if (!bad) St.noteMiss(Gen.itemKey(o), false);
        const oc = o.id && GITEM[o.id] && St.card(o.id);
        if (oc && oc.due <= now()) St.setCard(o.id, schedule(oc, grade(r.res)));
      }
    }
    if (!exam && bad && q.tries < 2) {
      const v = variant(q.it, false);
      queue.splice(Math.min(queue.length, 3), 0, { it: v || q.it, tries: q.tries + 1, alt: !!v });
    }
  }
  St.save();
  return sum;
}

function endScreen(tok, sum, { title = 'Gata!', note = '', againItems = true, cmp = '', extra = '', next = null } = {}) {
  const pct = sum.total ? Math.round(100 * (sum.ok + sum.almost * 0.5) / sum.total) : 100;
  return screen(tok, `
    <div class="card center">
      <div class="big-emoji">${pct >= 85 ? '🏆' : pct >= 60 ? '👍' : '💪'}</div>
      <h2>${esc(title)}</h2>
      <div class="score">${pct}%</div>
      <div class="muted">✅ ${sum.ok} · 🟡 ${sum.almost} · ❌ ${sum.wrong} din ${sum.total}</div>
      ${cmp ? `<p class="cmp">${esc(cmp)}</p>` : ''}
      ${sum.xp ? `<div class="xpwin">⭐ +${sum.xp} puncte</div>` : ''}
      ${note ? `<p>${note}</p>` : ''}
    </div>
    ${extra}
    ${sum.mist.length ? `<div class="card"><h3>De reținut</h3>${sum.mist.map((m) => `
      <div class="mist"><div class="muted">${esc(strip(m.it.q))}</div>
      <div><s>${esc(m.given || '—')}</s> → <b class="say" data-say="${esc(m.it.say || m.it.a[0])}" data-lang="${answerLang(m.it)}">${esc(m.it.a[0])}</b></div></div>`).join('')}</div>` : ''}
    <div class="row">
      ${sum.mist.length && againItems ? '<button id="again" class="ghost">Repetă greșelile</button>' : ''}
      <button id="fin" class="${next ? 'ghost' : 'primary'}">Gata</button>
    </div>
    ${next ? `<button id="nextgo" class="primary wide">${esc(next.label)}</button>` : ''}`, (done) => {
    $('#fin').onclick = () => done('fin');
    const a = $('#again'); if (a) a.onclick = () => done('again');
    const nx = $('#nextgo'); if (nx) nx.onclick = () => done('next');
  });
}

// opts.next = { label, fn, args, from }: pasul următor; `from` = ecranul părinte care se închide și el (fără fn = înapoi la părinte)
async function finishWithEnd(tok, sum, opts) {
  let s = sum;
  if (sum.total >= 5) {
    const pct = (sum.ok + sum.almost * 0.5) / sum.total;
    let b = 5; if (pct >= 1) { b += 5; St.S().game.perfect++; }
    St.addXP(b, pct >= 1 ? 'sesiune perfectă' : ''); sum.xp = (sum.xp || 0) + b;
  }
  for (;;) {
    const r = await endScreen(tok, s, opts);
    if (r === 'again') { s = await runSession(tok, s.mist.map((m) => m.it), { label: 'Greșeli' }); opts = { title: 'Greșeli repetate', next: opts?.next }; continue; }
    const nx = r === 'next' && opts.next; if (!nx?.fn) { back(); return; }
    stack.pop(); if (nx.from && stack[stack.length - 1]?.fn === nx.from) stack.pop();
    go(nx.fn, ...nx.args); return;
  }
}

// ---------------------------------------------------------------- AZI
const GOALS = [15, 30, 60, 90];
function sessionBlocks() {
  const st = St.settings(); const t = St.today();
  const goal = st.dailyGoal || 60;
  const dueV = dueWords().length, dueG = dueGrammar().length;
  const newLeft = Math.max(0, st.newPerDay - t.newc); const unseen = unseenWords().length;
  const nl = nextLesson(); const nt = nextText();
  const mist = openMistakes((r) => /^(wr|dc|sp):/.test(r)).length; const weak = weakRules();
  const wNext = WRITING.find((w) => w.level === currentLevel() && wrStat(w.id).best === undefined) || WRITING.find((w) => wrStat(w.id).best === undefined);
  const lesToday = !!t.steps.lesson || !nl;
  const blocks = [
    { k: 'rev', ic: '🔁', t: 'Repetă', s: dueV || dueG ? [dueV ? `${dueV} cuvinte` : '', dueG ? `${dueG} exerciții de gramatică` : ''].filter(Boolean).join(' + ') : 'nimic de repetat acum',
      done: !dueV && !dueG, run: () => go(dueV ? VocabReview : GrammarReview) },
    { k: 'new', ic: '✨', t: 'Învață ceva nou', s: [newLeft && unseen ? `${newLeft} cuvinte noi` : '', goal >= 30 && !lesToday ? `lecția „${nl.title}”` : ''].filter(Boolean).join(' + ') || 'gata pentru azi',
      done: !(newLeft && unseen) && (goal < 30 || lesToday), run: () => (newLeft && unseen ? go(NewWords, 0) : go(Lesson, nl.id)) },
    { k: 'say', ic: '🗣️', t: 'Vorbește', s: `4 propoziții + o întrebare din „${curChapter().title}” · 3–5 min`, min: 30,
      done: !!t.steps.speak, run: () => go(DailySpeak) },
    { k: 'in', ic: '📰', t: 'Înțelege', s: nt ? `${nt.level} · ${nt.title} — citește sau ascultă` : 'alege un text', min: 60,
      done: !!t.steps.text, run: () => (nt ? go(TextView, nt.id) : go(TextList)) },
    { k: 'out', ic: '✍️', t: 'Exprimă-te', s: weak.length || mist ? `antrenament țintit${mist ? ` · ${mist} greșeli de recuperat` : ''}` : wNext ? `scriere: ${wNext.title}` : 'antrenament țintit', min: 30,
      done: !!t.steps.targeted || !!t.steps.write, run: () => (weak.length || mist || !wNext ? go(Targeted, null) : go(WritingTask, wNext.id)) },
  ];
  return blocks.filter((b) => !b.min || goal >= b.min);
}
function Home() {
  setTitle('VV Deutsch');
  const st = St.settings(); const t = St.today();
  const goal = st.dailyGoal || 60;
  const mins = Math.round(t.time / 60);
  const blocks = sessionBlocks();
  const doneN = blocks.filter((b) => b.done).length;
  const next = blocks.find((b) => !b.done);
  const started = mins > 2;
  if (!next && started) St.bonusOnce('session', 25, 'sesiunea zilei terminată 🎉');
  const sk = skillProfile().filter((x) => x.v !== null).sort((a, b) => a.v - b.v)[0];
  const nWords = Gen.learnedWords().length; const lost = !St.streak() && !St.isActive(t) && nWords && Pr.daysAway(St.S().days, St.isActive, St.dayKey) >= 1; // după o pauză: ce a rămas, nu seria pierdută
  view.innerHTML = `
    <div class="card hero">
      <div class="hero-row">
        <div><div class="muted">Serie${St.S().game.freezes ? ` · 🧊${St.S().game.freezes}` : ''}</div><div class="hero-n">${flame()} ${St.streak()} ${St.streak() === 1 ? 'zi' : 'zile'}</div></div>
        <div class="right"><div class="muted">Azi · ⏱ ${mins} min</div><div class="hero-n">⭐ ${t.xp || 0} / ${xpGoal()}</div></div>
      </div>
      <div class="bar"><div style="width:${Math.min(100, Math.round((t.xp || 0) / xpGoal() * 100))}%"></div></div>
      ${lost ? `<p class="small center streakwarn">👋 Bine ai revenit! ${nWords === 1 ? 'Cuvântul învățat a rămas' : `Cele ${Pr.nr(nWords, 'cuvânt', 'cuvinte')} învățate au rămas`}.${dueWords().length ? ' Începe cu o repetare scurtă.' : ' Continuă de unde ai rămas.'}</p>` : !St.isActive(t) ? `<p class="small center streakwarn">${St.streak() ? `🔥 Adună 10 puncte azi ca să-ți păstrezi seria de ${St.streak()} zile.` : '🔥 Adună 10 puncte azi și începi o serie nouă.'}</p>` : ''}
      ${next ? `<button id="go" class="primary wide big">▶ ${started ? 'Continuă' : 'Începe'} sesiunea<span class="sub">pasul ${blocks.indexOf(next) + 1}/${blocks.length} · ${esc(next.t)}</span></button>`
    : `<div class="center"><p>🎉 Sesiunea de azi e gata!</p><button id="more" class="primary wide">+ Încă puțin: următoarea lecție</button></div>`}
      <div class="chips goal">${GOALS.map((g) => `<button class="chip ${g === goal ? 'on' : ''}" data-g="${g}">${g} min</button>`).join('')}</div>
    </div>
    <h3 class="sec">Sesiunea de azi <span class="muted small">${doneN}/${blocks.length}</span></h3>
    ${blocks.map((b, i) => `<button class="step ${b.done ? 'done' : ''} ${b === next ? 'next' : ''}" data-b="${i}"><span class="ic">${b.done ? '✅' : b.ic}</span>
      <span class="st"><b>${i + 1}. ${esc(b.t)}</b><span class="muted">${esc(b.s)}</span></span><span class="chev">›</span></button>`).join('')}
    ${sk && sk.v < 0.8 ? `<button class="step" id="weak"><span class="ic">🎯</span><span class="st"><b>Punctul tău slab: ${esc(sk.name)}</b><span class="muted">${Math.round(sk.v * 100)}% — atinge ca să exersezi</span></span><span class="chev">›</span></button>` : ''}
    ${!myDomains().length && !st.domSeen ? `<button class="step" id="dompick"><span class="ic">🧰</span><span class="st"><b>Înveți germana pentru muncă?</b><span class="muted">alege vocabular pe domenii: medicină, construcții, IT …</span></span><span class="chev">›</span></button>` : ''}
    <p class="muted small center">Restul exercițiilor: Curs (capitolele) · Antrenament (pe abilități)</p>`;
  $$('[data-b]').forEach((el) => el.onclick = () => blocks[+el.dataset.b].run());
  if (next) $('#go').onclick = () => next.run();
  else $('#more').onclick = () => { const l = nextLesson(); if (l) go(Lesson, l.id); else go(NewWords, 10); };
  $$('[data-g]').forEach((b) => b.onclick = () => { st.dailyGoal = +b.dataset.g; St.save(); Home(); });
  const w = $('#weak'); if (w) w.onclick = () => sk.go();
  const dp = $('#dompick'); if (dp) dp.onclick = () => { st.domSeen = true; St.save(); go(Domains); };
}
Home.tab = 'home';

// ---------------------------------------------------------------- ANTRENAMENT
function practiceRow(id, ic, t, s) { return `<button class="step" id="${id}"><span class="ic">${ic}</span><span class="st"><b>${t}</b><span class="muted">${s}</span></span><span class="chev">›</span></button>`; }
function Cards() {
  setTitle('Antrenament');
  const c = St.S().cards;
  const dueV = dueWords().length, dueG = dueGrammar().length;
  const t = St.today(); const st = St.settings();
  const lv = LEVELS.filter((l) => l.vocab).map((l) => {
    const ws = WORDS.filter((w) => w.level === l.id && packOn(w));
    const known = ws.filter((w) => c[w.id]?.known).length;
    const learning = ws.filter((w) => c[w.id]?.reps && !c[w.id]?.known).length;
    return { id: l.id, total: ws.length, known, learning };
  });
  const iv = irvStats(); const lastExam = (St.S().exams || []).slice(-1)[0];
  const weak = weakRules(); const mist = openMistakes((r) => /^(wr|dc|sp):/.test(r)).length;
  view.innerHTML = `
    <h3 class="sec">📚 Vocabular</h3>
    <div class="tiles">
      <button class="tile" id="rev"><span class="tn">${dueV}</span>🔁 Repetare</button>
      <button class="tile" id="new"><span class="tn">${Math.max(0, st.newPerDay - t.newc)}</span>✨ Cuvinte noi</button>
      <button class="tile" id="typ"><span class="tn">⌨️</span>Tastare liberă</button>
      <button class="tile" id="art"><span class="tn">${articleTodo()}</span>🎨 der · die · das</button>
      <button class="tile" id="deck"><span class="tn">🃏</span>Cartonașe libere</button>
      <button class="tile" id="gen"><span class="tn">🧩</span>Plural · conjugare</button>
    </div>
    ${practiceRow('list', '📋', 'Lista cuvintelor', 'caută, ascultă, marchează „Știu sigur”')}
    ${practiceRow('doms', '🧰', 'Domeniile mele', myDomains().map((d) => d.short).join(' · ') || 'alege vocabular pentru munca ta')}
    <details class="card"><summary><b>Progres vocabular pe niveluri</b></summary>
    ${lv.map((l) => `<div class="lvp"><div class="row-sb"><b>${l.id}</b><span class="muted">${l.known + l.learning}/${l.total}</span></div>
        <div class="bar2"><div class="b-known" style="width:${100 * l.known / Math.max(1, l.total)}%"></div><div class="b-learn" style="width:${100 * l.learning / Math.max(1, l.total)}%"></div></div>
        <div class="muted small">✓ știute sigur: ${l.known} · în învățare: ${l.learning}</div></div>`).join('')}</details>
    <h3 class="sec">🧩 Gramatică</h3>
    ${practiceRow('allgram', '📘', 'Lecții de gramatică', `${LESSONS.filter((l) => St.S().lessons[l.id]?.done).length}/${LESSONS.length} făcute · alege orice lecție`)}
    ${practiceRow('grev', '🔁', 'Repetă gramatica', dueG ? `${dueG} exerciții de repetat` : 'nimic de repetat acum')}
    ${practiceRow('gtab', '📋', 'Tabele de gramatică', 'cazuri, articole, adjective, pronume, prepoziții, verbe cu prepoziție')}
    ${practiceRow('tenses', '⏱️', 'Timpurile verbale', 'reguli de formare · tabele · exerciții')}
    ${practiceRow('irv', '🔤', 'Verbe neregulate', `${iv.mastered}/${IRREG.length} stăpânite${iv.due ? ` · ${iv.due} de repetat` : ''}`)}
    <h3 class="sec">👂 Înțelegere</h3>
    ${practiceRow('alltx', '📚', 'Biblioteca: citire și ascultare', `${TEXTS.length} texte + textele tale · atingi un cuvânt → traducere`)}
    ${practiceRow('drive', '🚗', 'Ascultare pe drum', 'fără mâini: română → pauză → germană')}
    ${practiceRow('pron', '👂', 'Pronunție și auz', `${PRON.length} lecții · ${allPairs().length} perechi minimale · te înregistrezi`)}
    <h3 class="sec">✍️ Exprimare</h3>
    ${practiceRow('allwr', '📝', 'Scriere', `${WRITING.length} sarcini + scriere liberă${AI.configured() ? ' · corectare AI' : ''}`)}
    ${practiceRow('speak', '🗣️', 'Vorbire', 'zilnic, dialoguri cu roluri, întrebări orale, examen oral')}
    ${practiceRow('tchr', '🧑‍🏫', 'Conversație cu Profesorul AI', AI.configured() ? 'viața de zi cu zi sau domeniul tău, cu corectură' : 'necesită cheie API (Setări)')}
    <h3 class="sec">🎯 Puncte slabe</h3>
    ${practiceRow('tgt', '🎯', 'Antrenament țintit', weak.length ? `${esc(ruleTitle(weak[0].rule))}${mist ? ` · ${mist} greșeli din scriere/dictare` : ''}` : 'exerciții alese după greșelile tale')}
    ${practiceRow('traps', '🪤', 'Capcane RO→DE', `falși prieteni + ${TRAP_LESSONS.length} greșeli tipice ale românilor`)}
    <h3 class="sec">🎓 Examen și cultură</h3>
    ${practiceRow('exams', '🎓', 'Examen și test de plasare', lastExam ? `ultima simulare: ${lastExam.level} · ${lastExam.total}% ${lastExam.pass ? '✅' : '❌'}` : 'simulare Goethe A1–C1 · află-ți nivelul')}
    ${practiceRow('cult', '🇩🇪', 'Cultură DE · AT · CH', `${CULTURE.length} teme practice + cuvinte regionale`)}`;
  const on = { rev: () => go(VocabReview), new: () => go(NewWords, 0), typ: () => go(TypingPractice), art: () => go(ArticleTrainer), deck: () => go(DeckSetup), gen: () => go(GenPractice), list: () => go(WordList), doms: () => go(Domains),
    allgram: () => go(GrammarList), gtab: () => go(GrammarTables), grev: () => go(GrammarReview), tenses: () => go(TenseHub), irv: () => go(IrregHub), alltx: () => go(TextList), drive: () => go(DriveHub), pron: () => go(PronHub),
    allwr: () => go(WritingList), speak: () => go(SpeakHub), tchr: () => root(Teacher), tgt: () => go(Targeted, null), traps: () => go(TrapHub), exams: () => go(ExamHub), cult: () => go(CultureHub) };
  for (const [id, fn] of Object.entries(on)) $('#' + id).onclick = fn;
}
Cards.tab = 'cards';

function flashcard(tok, w, c, prog, canPrev) {
  const pv = preview(c);
  const roDe = (St.settings().reviewDir || 'rode') === 'rode';
  const front = roDe
    ? `<div class="ro ro-front">${esc(w.ro)}</div><div class="muted small">${w.noun ? 'substantiv — spune-l cu articol' : w.type === 'v' ? 'verb' : ''}</div>`
    : wordHTML(w, true, false);
  const back = roDe
    ? `${wordHTML(w)}${infoHTML(w)}${exampleHTML(w)}`
    : `${wordHTML(w)}<div class="ro">${esc(w.ro)}</div>${infoHTML(w)}${exampleHTML(w)}`;
  return screen(tok, `
    ${progressHTML(prog)}
    <div class="card flash" id="fc">
      <button class="spk say" data-say="${esc(w.de)}" ${roDe ? 'hidden' : ''}>🔊</button>
      <div class="lvl muted">${w.level} · ${esc(tagOf(w))} · ${roDe ? 'RO → DE' : 'DE → RO'}</div>
      ${front}
      <div id="backside" hidden>
        <hr>
        ${back}
      </div>
    </div>
    <div id="act"><button id="show" class="primary wide">Arată răspunsul</button></div>
    ${navHTML(canPrev, false)}`, (done) => {
    if (!roDe) sayAuto(w.de);
    const reveal = () => {
      if (!$('#backside').hidden) return;
      $('#backside').hidden = false;
      const spk = $('.spk'); if (spk) spk.hidden = false;
      if (roDe) sayAuto(w.de);
      $('#act').innerHTML = `
        <div class="rate">
          <button data-g="1" class="r1">Nu știu<small>${pv[1]}</small></button>
          <button data-g="2" class="r2">Greu<small>${pv[2]}</small></button>
          <button data-g="3" class="r3">Știu<small>${pv[3]}</small></button>
          <button data-g="4" class="r4">Ușor<small>${pv[4]}</small></button>
        </div>
        <button id="known" class="ghost wide">✓ Știu sigur — nu mai arăta</button>`;
      $$('.rate button').forEach((b) => b.onclick = () => done(+b.dataset.g));
      $('#known').onclick = () => done('known');
    };
    $('#show').onclick = reveal;
    bindNav(canPrev ? () => done('prev') : null, () => { reveal(); const c = $('.flash'); if (c) c.classList.remove('out-l'); });
  });
}

// Cartonaș deja parcurs (din istoric): răspunsul e vizibil și poate fi schimbat
const GRADE_LABEL = { 1: 'Nu știu', 2: 'Greu', 3: 'Știu', 4: 'Ușor', known: 'Știu sigur', no: 'Nu știu', yes: 'Știu', sure: 'Știu sigur' };
function historyCard(tok, w, cur, choices, prog, canPrev) {
  return screen(tok, `
    ${progressHTML(prog)}
    <div class="card flash hist">
      <button class="spk say" data-say="${esc(w.de)}">🔊</button>
      <div class="lvl muted">↩ Cuvânt anterior · ${w.level} · ${esc(tagOf(w))}</div>
      ${wordHTML(w)}<div class="ro">${esc(w.ro)}</div>${infoHTML(w)}${exampleHTML(w)}
    </div>
    <div class="card"><div class="muted small">Răspunsul tău: <b>${esc(GRADE_LABEL[cur] || '—')}</b> · îl poți schimba:</div>
      <div class="rate hist-rate">${choices.map(([v, l, cls]) => `<button data-v="${v}" class="${cls} ${String(v) === String(cur) ? 'cur' : ''}">${l}</button>`).join('')}</div></div>
    ${navHTML(canPrev, true, 'Înainte')}`, (done) => {
    $$('.hist-rate button').forEach((b) => b.onclick = () => { const v = b.dataset.v; done({ change: /^\d$/.test(v) ? +v : v }); });
    bindNav(canPrev ? () => done({ nav: 'prev' }) : null, () => done({ nav: 'next' }));
  });
}

function learnScreen(tok, w, prog, canPrev) {
  return screen(tok, `
    ${progressHTML(prog)}
    <div class="card flash">
      <button class="spk say" data-say="${esc(w.de)}">🔊</button>
      <div class="lvl muted">Cuvânt nou · ${w.level} · ${esc(tagOf(w))}</div>
      ${wordHTML(w)}
      <hr>
      <div class="ro">${esc(w.ro)}</div>
      ${infoHTML(w)}
      ${exampleHTML(w)}
    </div>
    <div class="row">
      <button id="known" class="ghost">✓ Știu deja</button>
      <button id="next" class="primary">Am reținut →</button>
    </div>
    ${navHTML(canPrev, true)}`, (done) => {
    sayAuto(w.de);
    $('#next').onclick = () => done('next');
    $('#known').onclick = () => done('known');
    bindNav(canPrev ? () => done('prev') : null, () => done('next'));
  });
}

function meaningItem(w) {
  const pool = WORDS.filter((x) => x.level === w.level && x.ro !== w.ro && x.id !== w.id);
  const same = pool.filter((x) => x.topic === w.topic);
  const distract = shuffle(same.length >= 3 ? same : pool).slice(0, 3).map((x) => x.ro);
  return { t: 'mc', rule: null, wid: w.id, q: `Ce înseamnă?<br>${wordHTML(w)}`, opts: [w.ro, ...distract], a: [w.ro], aLang: 'ro', sayFirst: w.de };
}
// Același cuvânt, întrebat altfel (DE → RO)
function meaningForms(w) {
  const m = meaningItem(w);
  const ctx = (ex, ro) => ex && { ...m, sayFirst: ex, q: `Ce înseamnă <b>${esc(w.de)}</b> aici?<br><span class="big">${esc(ex)}</span>`, ex: `${ex} — ${ro}` };
  return [m, ctx(w.ex, w.exRo), ctx(w.ex2, w.ex2Ro),
    { ...m, forceSay: true, key: `aud|${w.id}`, ex: w.de, q: `Ascultă. Ce înseamnă?<div class="row playbar"><button class="primary say" data-say="${esc(w.de)}">▶ Din nou</button></div>` }].filter(Boolean);
}
// Același cuvânt, întrebat altfel (RO → DE): tastare, două propoziții cu spațiu liber, ascultare, alegere, ordonare
function typedForms(w) {
  return [Gen.vocabTypingItem(w), clozeItem(w), clozeItem(w, true),
    { t: 'type', rule: 'vocab', wid: w.id, key: `lis|${w.id}`, sayFirst: w.de, forceSay: true, a: [w.de], say: w.de, ex: `${w.de} = ${w.ro}`,
      q: `Ascultă și scrie${w.noun ? ' (cu articol)' : ''}:<div class="row playbar"><button class="primary say" data-say="${esc(w.de)}">▶ Redă</button><button class="ghost say" data-say="${esc(w.de)}" data-rate="0.6">🐢 Încet</button></div>` }].filter(Boolean);
}
function roDeForms(w) {
  const short = (ex) => ex && ex.split(' ').length <= 9;
  return [...typedForms(w), mcDeItem(w), short(w.ex) && orderItem(w), short(w.ex2) && orderItem(w, true)].filter(Boolean);
}
const oneOf = (a) => a[Math.floor(Math.random() * a.length)];
function clozeItem(w, second) {
  const ex = second ? w.ex2 : w.ex; const exRo = second ? w.ex2Ro : w.exRo;
  const cz = clozeOf(w, ex || '');
  if (!cz) return null;
  return {
    t: 'type', rule: 'vocab', wid: w.id,
    q: `Completează propoziția <span class="muted">(${esc(w.ro)})</span>:<br><span class="big">${esc(cz.q)}</span>`,
    ro: exRo, a: [cz.answer], hint: w.de, say: ex, ex: `${ex} — ${exRo}`,
  };
}

// Alegerea exercițiului RO → DE după cartonașele noi
const MODE_LABEL = { type: 'Scrie în germană', mc: 'Alege traducerea', sentence: 'Tradu propoziția', mix: 'RO → DE (mix)' };
function chooseMode(tok) {
  const st = St.settings();
  if (st.newModeRemember && st.newMode) return Promise.resolve(st.newMode);
  return screen(tok, `
    <div class="card"><h2>Exersează acum RO → DE</h2>
      <p class="muted">Cum vrei să exersezi cuvintele pe care tocmai le-ai văzut?</p>
      <div class="modes">
        <button class="mode" data-m="type"><b>⌨️ Tastare</b><span>Scrii cuvântul german (cu articol)</span></button>
        <button class="mode" data-m="mc"><b>☑️ Alegere multiplă</b><span>Alegi varianta germană corectă</span></button>
        <button class="mode" data-m="sentence"><b>🔤 Traducere propoziție</b><span>Construiești propoziția germană din cuvinte</span></button>
        <button class="mode" data-m="mix"><b>🔀 Mix</b><span>Câte puțin din toate</span></button>
      </div>
      <label class="chk rem"><input id="rem" type="checkbox"> Ține minte alegerea (se schimbă din Setări)</label>
    </div>`, (done) => {
    $$('.mode').forEach((b) => { if (b.dataset.m === st.newMode) b.classList.add('on'); b.onclick = () => {
      st.newMode = b.dataset.m; st.newModeRemember = $('#rem').checked; St.save(); done(b.dataset.m);
    }; });
  });
}
function mcDeItem(w) {
  const pool = WORDS.filter((x) => x.id !== w.id && x.level === w.level && x.de !== w.de && x.type === w.type);
  const same = pool.filter((x) => x.topic === w.topic);
  const opts = new Set([w.de]);
  if (w.noun) { const other = ['der', 'die', 'das'].filter((a) => a !== w.de.split(' ')[0]); opts.add(other[Math.floor(Math.random() * 2)] + ' ' + w.noun); }
  for (const x of shuffle(same.length >= 3 ? same : pool)) { if (opts.size >= 4) break; opts.add(x.de); }
  return { t: 'mc', rule: 'vocab', wid: w.id, q: `Cum se spune în germană?<br><span class="big">${esc(w.ro)}</span>`, opts: [...opts], a: [w.de], say: w.de,
    ex: w.ex ? `${w.ex} — ${w.exRo}` : '' };
}
function orderItem(w, second) {
  const de = second && w.ex2 ? w.ex2 : w.ex; const ro = second && w.ex2 ? w.ex2Ro : w.exRo;
  if (!de || de.split(' ').length < 2) return Gen.vocabTypingItem(w);
  return { t: 'order', rule: 'vocab', wid: w.id, q: `Tradu în germană <span class="muted">(${esc(w.de)} = ${esc(w.ro)})</span>:<br><span class="big">${esc(ro)}</span>`, a: [de], say: de };
}
function roDeItem(w, mode, final) {
  const m = mode === 'mix' ? ['type', 'mc', 'sentence'][Math.floor(Math.random() * 3)] : mode;
  if (m === 'mc') return mcDeItem(w);
  if (m === 'sentence') return orderItem(w, final);
  return final ? (clozeItem(w, Math.random() < 0.5) || clozeItem(w) || Gen.vocabTypingItem(w)) : Gen.vocabTypingItem(w);
}

// Repetarea cuvintelor în modul ales în Setări (settings.reviewMode); „cards” = cartonașe + o parte tastate.
const REVIEW_MODES = [['cards', 'Cartonașe + tastare'], ['type', 'Tastare'], ['mc', 'Alegere multiplă'], ['sentence', 'Traducere propoziție'], ['mix', 'Mix']];
const REVIEW_LABEL = { type: 'tastare', mc: 'alegere multiplă', order: 'propoziție' };
// Ce ai greșit revine în același mod, dar altfel întrebat; la alegere multiplă varianta de rezervă e DE → RO.
function reviewItem(w, mode, used) {
  const m = mode === 'mix' ? oneOf(['type', 'mc', 'sentence']) : mode;
  const main = m === 'mc' ? [mcDeItem(w)] : m === 'sentence' ? [orderItem(w), orderItem(w, true)] : typedForms(w);
  const spare = m === 'mc' ? meaningForms(w) : [];
  const it = Gen.pickVariant(main, used, true) || Gen.pickVariant(spare, used, true) || Gen.pickVariant([...main, ...spare], used) || oneOf(main);
  return { ...it, dunno: true, mainKey: m === 'mc' ? Gen.itemKey(main[0]) : null };
}

async function NewWords(extra, chapterId) {
  setTitle('Cuvinte noi');
  const tok = navToken; const st = St.settings(); const t = St.today();
  const target = extra || Math.max(0, st.newPerDay - t.newc);
  const cands = unseenWords(chapterId);
  if (!target || !cands.length) {
    view.innerHTML = `<div class="card center"><div class="big-emoji">🎉</div>
      <p>${cands.length ? `Ai învățat azi ${t.newc} cuvinte noi — ținta zilei e atinsă.` : 'Ai parcurs tot vocabularul disponibil. Repetă ce ai învățat!'}</p>
      ${cands.length ? '<button id="more" class="primary wide">+ Încă 10 cuvinte</button>' : ''}</div>`;
    const m = $('#more'); if (m) m.onclick = () => { stack.pop(); go(NewWords, 10, chapterId); };
    return;
  }
  const learned = []; let ci = 0;
  while (learned.length < target && ci < cands.length) {
    const batch = []; const hist = [];
    while (batch.length < 5 && learned.length + batch.length < target && ci < cands.length) {
      const w = cands[ci];
      const r = await learnScreen(tok, w, { i: learned.length + batch.length, n: target, label: 'Cuvinte noi' }, hist.length > 0);
      if (r === 'prev') { // înapoi la cartonașul anterior din grupul curent
        const h = hist.pop(); ci = h.ci;
        if (h.r === 'known') St.markKnown(h.w.id, false); else batch.pop();
        continue;
      }
      hist.push({ w, r, ci }); ci++;
      if (r === 'known') { St.markKnown(w.id); continue; }
      batch.push(w);
    }
    if (!batch.length) break;
    await runSession(tok, shuffle(batch.map(meaningItem)), { label: 'Ce înseamnă?' });
    const mode = await chooseMode(tok);
    const grades = {};
    await runSession(tok, shuffle(batch.map((w) => roDeItem(w, mode, false))), {
      label: MODE_LABEL[mode] || 'RO → DE',
      onFirst: (it, res) => { grades[it.wid] = grade(res); },
    });
    for (const w of batch) { St.setCard(w.id, schedule(null, grades[w.id] || 1)); t.newc++; }
    St.addXP(2 * batch.length, 'cuvinte noi');
    learned.push(...batch);
    St.save();
  }
  let sum = { total: 0, ok: 0, almost: 0, wrong: 0, mist: [] };
  if (learned.length >= 2) {
    const mode = St.settings().newMode || 'type';
    const final = shuffle(learned.map((w) => roDeItem(w, mode, true)));
    sum = await runSession(tok, final, {
      label: 'Recapitulare în context',
      onFirst: (it, res) => { const c = St.card(it.wid); if (c) St.setCard(it.wid, schedule(c, grade(res))); },
    });
  }
  await finishWithEnd(tok, sum, { title: `${learned.length} cuvinte noi învățate`, note: 'Cuvintele greșite revin la repetare mai devreme.' });
}

async function VocabReview() {
  setTitle('Repetare');
  const tok = navToken; const st = St.settings(); const t = St.today();
  const queue = shuffle(dueWords());
  if (!queue.length) {
    const c = St.S().cards;
    const nextDue = WORDS.map((w) => c[w.id]).filter((x) => x && x.reps && !x.known).map((x) => x.due).sort((a, b) => a - b)[0];
    view.innerHTML = `<div class="card center"><div class="big-emoji">🎉</div><p>Nimic de repetat acum.</p>
      ${nextDue ? `<p class="muted">Următoarea repetare: ${new Date(nextDue).toLocaleString('ro-RO', { weekday: 'long', hour: '2-digit', minute: '2-digit' })}</p>` : ''}
      <button id="typ" class="primary wide">⌨️ Exersează tastarea</button></div>`;
    $('#typ').onclick = () => { stack.pop(); go(TypingPractice); };
    return;
  }
  const total = queue.length; const hist = [];
  const REV_CH = [[1, 'Nu știu', 'r1'], [2, 'Greu', 'r2'], [3, 'Știu', 'r3'], [4, 'Ușor', 'r4'], ['known', '✓ Sigur', 'r5']];
  const applyGrade = (h, g) => {
    if (g === 'known') { St.setCard(h.w.id, { ...h.before }); St.markKnown(h.w.id); } else St.setCard(h.w.id, schedule(h.before, g));
    const inQ = queue.indexOf(h.w);
    if (h.g === 1 && g !== 1 && inQ >= 0) queue.splice(inQ, 1);
    if (h.g !== 1 && g === 1 && inQ < 0 && hist.filter((x) => x.w === h.w && x.g === 1).length < 2) queue.splice(Math.min(queue.length, 4), 0, h.w);
    if (h.key) St.noteMiss(h.key, g === 1);
    h.g = g;
  };
  const used = new Set();
  const browse = async () => { // istoric: glisare spre dreapta
    let hi = hist.length - 1;
    while (hi >= 0 && hi < hist.length) {
      const h = hist[hi];
      const r = await historyCard(tok, h.w, h.g, REV_CH, { i: hi, n: total, label: 'Repetare · istoric' }, hi > 0);
      if (r.change !== undefined) { applyGrade(h, r.change); St.save(); continue; }
      hi += r.nav === 'prev' ? -1 : 1;
    }
  };
  while (queue.length) {
    const w = queue[0]; const c = St.card(w.id);
    // cartonașul la care ai apăsat „Nu știu” nu revine identic: data viitoare cuvântul vine ca exercițiu
    const failed = St.isMissed('fc|' + w.id);
    const mode = REVIEW_MODES.some(([v]) => v === st.reviewMode) ? st.reviewMode : 'cards';
    const picked = mode !== 'cards' ? reviewItem(w, mode, used) : null;
    const typing = !!picked || failed || (c.reps >= 2 && Math.random() * 100 < (st.typingInReview ?? 35));
    let g; let key;
    const prog = { i: Math.min(hist.length, total), n: total, label: picked ? `Repetare · ${REVIEW_LABEL[picked.t]}` : failed ? 'Repetare · altă variantă' : typing ? 'Repetare · tastare' : 'Repetare' };
    if (typing) {
      const it = { ...(picked || Gen.pickVariant(failed ? roDeForms(w) : typedForms(w), used) || Gen.vocabTypingItem(w)), canPrev: hist.length > 0 };
      const r = await askItem(tok, it, prog);
      if (r.prev) { await browse(); continue; }
      key = Gen.itemKey(it); used.add(key);
      g = grade(r.res);
      if (failed && g !== 1) St.noteMiss('fc|' + w.id, false);
      if (it.mainKey && g !== 1) St.noteMiss(it.mainKey, false);
      St.recordAttempt('vocab', r.res !== 'wrong', r.res === 'wrong' ? { q: w.ro, given: r.given || '(gol)', exp: w.de } : null);
    } else {
      g = await flashcard(tok, w, c, prog, hist.length > 0);
      if (g === 'prev') { await browse(); continue; }
      key = 'fc|' + w.id;
    }
    queue.shift();
    const h = { w, before: { ...c }, g: null, key };
    hist.push(h); t.rev++;
    applyGrade(h, g); if (g !== 1) St.addXP(1);
  }
  St.save();
  const sum = { total: 0, ok: 0, almost: 0, wrong: 0, mist: [] }; const seenMist = new Set();
  for (const h of hist) {
    if (h.g === 'known') continue;
    sum.total++; sum[h.g === 1 ? 'wrong' : h.g === 2 ? 'almost' : 'ok']++;
    if (h.g === 1 && !seenMist.has(h.w.id)) { seenMist.add(h.w.id); sum.mist.push({ it: { q: h.w.ro, a: [h.w.de], say: h.w.de }, given: '' }); }
  }
  await finishWithEnd(tok, sum, { title: 'Repetare terminată', againItems: false });
}

async function TypingPractice() {
  setTitle('Tastare liberă');
  const tok = navToken; const c = St.S().cards;
  const learned = Gen.learnedWords().filter((w) => !c[w.id]?.known && packOn(w));
  if (!learned.length) { view.innerHTML = '<div class="card center"><p>Învață întâi câteva cuvinte noi.</p></div>'; return; }
  // cuvintele mai slabe au prioritate
  const weighted = learned.map((w) => ({ w, k: (c[w.id].lapses || 0) * 3 + 10 / Math.max(0.5, c[w.id].s || 1) + Math.random() * 2 }))
    .sort((a, b) => b.k - a.k).slice(0, 20).map((x) => x.w);
  const items = shuffle(weighted.map((w) => Gen.pickVariant(typedForms(w), new Set()) || Gen.vocabTypingItem(w)));
  const sum = await runSession(tok, items, {
    label: 'Tastare',
    onFirst: (it, res) => { if (res === 'wrong') { const cc = St.card(it.wid); if (cc) St.setCard(it.wid, schedule(cc, 1)); } },
  });
  await finishWithEnd(tok, sum, { title: 'Tastare terminată', note: 'Cuvintele greșite au fost puse înapoi la repetare.' });
}

async function GenPractice() {
  setTitle('Articole · plural · verbe');
  const tok = navToken;
  const items = shuffle([...Gen.articleItems(8), ...Gen.pluralItems(5), ...Gen.conjItems(8, unlockedLevels())]);
  if (!items.length) { view.innerHTML = '<div class="card center"><p>Învață întâi câteva cuvinte noi.</p></div>'; return; }
  const sum = await runSession(tok, items, { label: 'Exerciții generate' });
  await finishWithEnd(tok, sum, { title: 'Exerciții terminate' });
}
function unlockedLevels() { return LEVELS.filter((l) => l.lessons).map((l) => l.id); }

function WordList(level = 'A1', pack = 'all', q = '') {
  setTitle('Lista cuvintelor');
  const c = St.S().cards;
  const levels = [...new Set(WORDS.map((w) => w.level))];
  const draw = () => {
    const ql = q.trim().toLowerCase();
    const ws = WORDS.filter((w) => packLevel(w, pack) === level && inPack(w, pack) &&
      (!ql || w.de.toLowerCase().includes(ql) || w.ro.toLowerCase().includes(ql)));
    const topics = [...new Set(ws.map((w) => topicOf(w)))];
    $('#wl').innerHTML = topics.map((tp) => {
      const tw = ws.filter((w) => (topicOf(w)) === tp);
      return `<div class="topic"><div class="row-sb"><h3>${esc(tp)} <span class="muted small">(${tw.length})</span></h3>
        <button class="ghost small" data-all="${esc(tp)}">✓ toate știute</button></div>
        ${tw.map((w) => {
          const cc = c[w.id];
          const stt = cc?.known ? '<span class="badge known">știut</span>' : cc?.reps ? '<span class="badge learn">învăț</span>' : '';
          return `<div class="wrow" data-id="${esc(w.id)}">${wordHTML(w, false)}<span class="wro">${esc(w.ro)}</span>${stt}</div>`;
        }).join('')}</div>`;
    }).join('') || '<p class="muted center">Nimic găsit.</p>';
    $$('.wrow').forEach((r) => r.onclick = () => wordSheet(WORD[r.dataset.id], draw));
    $$('[data-all]').forEach((b) => b.onclick = (e) => {
      e.stopPropagation();
      if (!confirm('Marchezi toate cuvintele din această temă ca „știute sigur”? Nu vor mai apărea la repetare.')) return;
      ws.filter((w) => (topicOf(w)) === b.dataset.all).forEach((w) => St.markKnown(w.id));
      draw();
    });
  };
  view.innerHTML = `
    <div class="filters">
      <select id="lv">${levels.map((l) => `<option ${l === level ? 'selected' : ''}>${l}</option>`).join('')}</select>
      <select id="pk">${packOpts(pack)}</select>
      <input id="q" placeholder="Caută…" value="${esc(q)}" autocomplete="off">
    </div>
    <div id="wl"></div>`;
  $('#lv').onchange = (e) => { level = e.target.value; draw(); };
  $('#pk').onchange = (e) => { pack = e.target.value; draw(); };
  $('#q').oninput = (e) => { q = e.target.value; draw(); };
  draw();
}

function wordSheet(w, onChange) {
  const c = St.card(w.id);
  const ov = document.createElement('div');
  ov.className = 'overlay';
  ov.innerHTML = `<div class="sheet card flash">
    <button class="spk say" data-say="${esc(w.de)}">🔊</button>
    <div class="lvl muted">${w.level} · ${esc(tagOf(w))}</div>
    ${wordHTML(w)}<hr><div class="ro">${esc(w.ro)}</div>${infoHTML(w)}${exampleHTML(w)}
    ${c?.reps ? `<div class="muted small">Repetat de ${c.reps} ori · greșeli: ${c.lapses || 0} · următoarea: ${new Date(c.due).toLocaleDateString('ro-RO')}</div>` : ''}
    <div class="row">
      ${c?.known ? '<button id="unk" class="ghost">↺ Pune înapoi la învățat</button>' : '<button id="kn" class="ghost">✓ Știu sigur</button>'}
      <button id="cl" class="primary">Închide</button>
    </div></div>`;
  document.body.appendChild(ov);
  say(w.de);
  const close = () => { ov.remove(); onChange && onChange(); };
  ov.onclick = (e) => { if (e.target === ov) close(); };
  $('#cl', ov).onclick = close;
  const kn = $('#kn', ov); if (kn) kn.onclick = () => { St.markKnown(w.id); close(); };
  const un = $('#unk', ov); if (un) un.onclick = () => { St.markKnown(w.id, false); close(); };
}


// ---------------------------------------------------------------- ANTRENAMENT ARTICOLE (der/die/das)
const artId = (w) => 'art:' + w.id;
function articleNouns() {
  const avail = LEVELS.filter((l) => l.vocab).map((l) => l.id);
  return WORDS.filter((w) => w.noun && packOn(w) && avail.includes(w.level) && !pluralOnly(w));
}
function articleTodo() {
  const c = St.S().cards; const t = St.today();
  const fresh = articleNouns().filter((w) => !c[artId(w)]).length;
  return dueArticles().length + Math.min(fresh, Math.max(0, (St.settings().artPerDay ?? 20) - (t.artNew || 0)));
}
function dueArticles() {
  const c = St.S().cards; const t = now();
  return articleNouns().filter((w) => { const x = c[artId(w)]; return x && x.reps && !x.known && x.due <= t; });
}
async function ArticleTrainer() {
  setTitle('der · die · das');
  const tok = navToken; const st = St.settings(); const t = St.today();
  const c = St.S().cards;
  const due = shuffle(dueArticles()).slice(0, 60);
  const fresh = articleNouns().filter((w) => !c[artId(w)])
    .sort((a, b) => (c[b.id]?.reps ? 1 : 0) - (c[a.id]?.reps ? 1 : 0) || LEVEL_ORDER.indexOf(a.level) - LEVEL_ORDER.indexOf(b.level) || a.order - b.order);
  const newCount = Math.max(0, (st.artPerDay ?? 20) - (t.artNew || 0));
  let queue = shuffle([...due, ...fresh.slice(0, newCount)]);
  if (!queue.length) {
    view.innerHTML = `<div class="card center"><div class="big-emoji">🎉</div><p>Nimic de repetat la articole acum.</p>
      ${fresh.length ? '<button id="more" class="primary wide">+ Încă 20 de substantive</button>' : ''}</div>${RULES_BTN}`;
    bindRules();
    const m = $('#more'); if (m) m.onclick = () => { t.artNew = (t.artNew || 0) - 20; St.save(); stack.pop(); go(ArticleTrainer); };
    return;
  }
  // prima întâlnire: der/die/das; apoi aleatoriu der/dieser/er, dar nu forma greșită ultima dată
  const used = new Set();
  const modeOf = (w, cc) => {
    const keys = Object.keys(Gen.ART_FORMS).map((k) => ({ k, key: `art|${w.id}|${k}` }));
    const m = !cc && !used.has(keys[0].key) ? keys[0] : Gen.pickVariant(keys, used) || oneOf(keys);
    used.add(m.key); return m;
  };
  const sum = { total: 0, ok: 0, almost: 0, wrong: 0, mist: [] };
  const seenFirst = new Set(); const reps = new Map();
  let i = 0; const total = queue.length;
  while (queue.length) {
    const w = queue.shift();
    const first = !seenFirst.has(w.id); seenFirst.add(w.id);
    const cc = St.card(artId(w)); const m = modeOf(w, cc);
    const r = await articleCard(tok, w, { i: i++, n: total, label: first ? 'Articole' : 'Articole · altă variantă' }, m.k);
    if (!r.correct || first) St.noteMiss(m.key, !r.correct);
    if (first) {
      if (!cc) t.artNew = (t.artNew || 0) + 1;
      sum.total++; sum[r.correct ? (r.g >= 3 ? 'ok' : 'almost') : 'wrong']++;
      if (!r.correct) sum.mist.push({ it: { q: `${w.noun} (${w.ro})`, a: [w.de], say: w.de }, given: r.chosen + ' ' + w.noun });
      St.recordAttempt('gen-art', r.correct, r.correct ? null : { q: `${w.noun} (${w.ro})`, given: r.chosen, exp: w.de.split(' ')[0] });
    }
    St.setCard(artId(w), schedule(cc, r.g));
    const rep = (reps.get(w.id) || 0);
    if (r.g === 1 && rep < 2) { reps.set(w.id, rep + 1); queue.splice(Math.min(queue.length, r.guessed ? 6 : 3), 0, w); }
  }
  St.save();
  await finishWithEnd(tok, sum, { title: 'Articole exersate', againItems: false, note: 'Cuvintele marcate „Am ghicit” sau „Nu cunosc” revin curând.' });
}
const RULES_BTN = '<button id="arules" class="ghost wide">📏 Regulile der / die / das</button>';
function bindRules() { const b = $('#arules'); if (b) b.onclick = articleRulesSheet; }
function articleRulesSheet() {
  const ov = document.createElement('div');
  ov.className = 'overlay rules-ov';
  const sayable = (list) => list.split(', ').map((x) => `<span class="say tap" data-say="${esc(x.replace(/ \(.*\)$/, ''))}">${esc(x)}</span>`).join(', ');
  ov.innerHTML = `<div class="sheet card"><h2>📏 der, die sau das?</h2>
    <p class="muted small">Învață fiecare substantiv cu articolul lui. Regulile de mai jos te ajută la cele noi. Atinge un exemplu ca să-l auzi.</p>
    ${ARTICLE_RULES.map((s) => `<section class="arule ar-${s.g}"><h3 class="g-${s.g}-t">${s.title}</h3>${s.rows.map(([r, ex, exc]) => `<div class="arow"><b>${r}</b><div>${sayable(ex)}</div>${exc ? `<div class="muted small">⚠️ dar: ${sayable(exc)}</div>` : ''}</div>`).join('')}</section>`).join('')}
    <section class="arule"><h3>Cum le folosești</h3>${ARTICLE_USE.map(([t, x]) => `<div class="arow"><b>${t}</b><div>${x}</div></div>`).join('')}</section>
    <section class="arule"><h3>Articolul se schimbă după caz</h3>${tableHTML(TABLES.find((t) => t.id === 'art-def'))}</section>
    <button id="arcl" class="primary wide">Închide</button></div>`;
  document.body.appendChild(ov);
  ov.onclick = (e) => { if (e.target === ov) ov.remove(); };
  $('#arcl', ov).onclick = () => ov.remove();
}
function articleCard(tok, w, prog, mode = 'art') {
  const f = Gen.ART_FORMS[mode];
  return screen(tok, `
    ${progressHTML(prog)}
    <div class="card flash art-card">
      <div class="lvl muted">${w.level} · ${esc(tagOf(w))}</div>
      <div class="word" id="aw">${esc(f.q(w.noun))}</div>
      <div class="muted">${esc(w.ro)}</div>
      ${mode === 'art' ? '' : `<div class="muted small">${f.ask}</div>`}
      <div id="afb"></div>
    </div>
    <div id="aact" class="art-btns">
      <button class="ab ab-m" data-a="der">${f.opts[0]}</button>
      <button class="ab ab-f" data-a="die">${f.opts[1]}</button>
      <button class="ab ab-n" data-a="das">${f.opts[2]}</button>
    </div>${RULES_BTN}`, (done) => {
    bindRules();
    const right = w.de.split(' ')[0];
    $$('.ab').forEach((b) => b.onclick = () => {
      const chosen = b.dataset.a; const correct = chosen === right;
      $('#aw').outerHTML = wordHTML(w);
      say(w.de);
      $('#afb').innerHTML = `<div class="fb ${correct ? 'ok' : 'wrong'}"><div class="fb-h">${correct ? '✅ Corect!' : `❌ Greșit — ai ales „${b.textContent}”`}</div>
        ${articleHint(w) ? `<div class="expl">${articleHint(w)}</div>` : ''}</div>${infoHTML(w)}${exampleHTML(w)}`;
      if (correct) {
        $('#aact').innerHTML = `
          <button class="ab-r r3" data-g="4">✓ Știu<small>nu repeta curând</small></button>
          <button class="ab-r r2" data-g="1" data-guess="1">🎲 Am ghicit<small>repetă</small></button>
          <button class="ab-r r1" data-g="1">✗ Nu cunosc<small>repetă</small></button>`;
      } else {
        $('#aact').innerHTML = `<button class="ab-r primary wide-btn" data-g="1">Continuă → (revine curând)</button>`;
      }
      $$('.ab-r').forEach((x) => x.onclick = () => done({ correct, chosen, g: +x.dataset.g, guessed: !!x.dataset.guess }));
    });
  });
}
ArticleTrainer.tab = 'cards';

// ---------------------------------------------------------------- CARTONAȘE LIBERE (deck)
function ensureDeck() {
  const st = St.settings();
  return st.deck || (st.deck = { level: 'A1', pack: 'all', topic: 'all', set: 'all', dir: 'dero', count: 20, shuffle: true });
}
function DeckSetup() {
  setTitle('Cartonașe libere');
  const st = St.settings(); const c = St.S().cards;
  const d = st.deck || (st.deck = { level: 'A1', pack: 'all', topic: 'all', set: 'all', dir: 'dero', count: 20, shuffle: true });
  const levels = [...new Set(WORDS.map((w) => w.level))];
  const pool = () => WORDS.filter((w) => (d.level === 'all' || packLevel(w, d.pack) === d.level) && inPack(w, d.pack));
  const topics = () => [...new Set(pool().map((w) => w.topic))];
  const filtered = () => pool().filter((w) => (d.topic === 'all' || w.topic === d.topic) && (
    d.set === 'all' ? !c[w.id]?.known :
    d.set === 'new' ? !(c[w.id]?.reps || c[w.id]?.known) :
    d.set === 'learning' ? (c[w.id]?.reps && !c[w.id]?.known) :
    d.set === 'hard' ? ((c[w.id]?.lapses || 0) >= 1 && !c[w.id]?.known) :
    d.set === 'known' ? c[w.id]?.known : true));
  const render = () => {
    if (d.topic !== 'all' && !topics().includes(d.topic)) d.topic = 'all';
    view.innerHTML = `
      <div class="card form">
        <div class="seg" id="dir">
          <button data-v="dero" class="${d.dir === 'dero' ? 'on' : ''}">DE → RO</button>
          <button data-v="rode" class="${d.dir === 'rode' ? 'on' : ''}">RO → DE</button>
        </div>
        <label>Nivel <select id="lv"><option value="all">Toate</option>${levels.map((l) => `<option ${l === d.level ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
        <label>Vocabular <select id="pk">${packOpts(d.pack)}</select></label>
        <label>Temă <select id="tp"><option value="all">Toate temele</option>${topics().map((t) => `<option ${t === d.topic ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>
        <label>Ce cuvinte <select id="set">
          <option value="all" ${d.set === 'all' ? 'selected' : ''}>Toate (fără cele „știute sigur”)</option>
          <option value="new" ${d.set === 'new' ? 'selected' : ''}>Doar cele încă neînvățate</option>
          <option value="learning" ${d.set === 'learning' ? 'selected' : ''}>Doar cele în învățare</option>
          <option value="hard" ${d.set === 'hard' ? 'selected' : ''}>Cele pe care le-am greșit</option>
          <option value="known" ${d.set === 'known' ? 'selected' : ''}>Cele „știute sigur”</option></select></label>
        <label>Câte <select id="cnt">${[10, 20, 50, 100, 0].map((n) => `<option value="${n}" ${n === d.count ? 'selected' : ''}>${n || 'Toate'}</option>`).join('')}</select></label>
        <label class="chk"><input id="shf" type="checkbox" ${d.shuffle ? 'checked' : ''}> Ordine aleatorie</label>
        <div class="muted small">${filtered().length} cuvinte disponibile</div>
        <button id="go" class="primary wide">▶ Începe</button>
      </div>
      <p class="muted small">Aici exersezi liber, fără să schimbi programul de repetare. „✓ Știu sigur” scoate totuși cuvântul din repetări.</p>`;
    $$('#dir button').forEach((b) => b.onclick = () => { d.dir = b.dataset.v; St.save(); render(); });
    $('#lv').onchange = (e) => { d.level = e.target.value; St.save(); render(); };
    $('#pk').onchange = (e) => { d.pack = e.target.value; St.save(); render(); };
    $('#tp').onchange = (e) => { d.topic = e.target.value; St.save(); render(); };
    $('#set').onchange = (e) => { d.set = e.target.value; St.save(); render(); };
    $('#cnt').onchange = (e) => { d.count = +e.target.value; St.save(); };
    $('#shf').onchange = (e) => { d.shuffle = e.target.checked; St.save(); };
    $('#go').onclick = () => {
      let list = filtered();
      if (!list.length) return;
      if (d.shuffle) list = shuffle(list);
      if (d.count) list = list.slice(0, d.count);
      go(DeckRun, list.map((w) => w.id));
    };
  };
  render();
}
DeckSetup.tab = 'cards';

async function DeckRun(ids) {
  setTitle('Cartonașe libere');
  const tok = navToken; const d = ensureDeck();
  const queue = ids.map((id) => WORD[id]).filter(Boolean);
  const total = queue.length; const hist = [];
  const DECK_CH = [['no', '✗ Nu știu', 'r1'], ['yes', '✓ Știu', 'r3'], ['sure', '✓✓ Sigur', 'r5']];
  const apply = (h, r) => {
    if (h.r === 'sure' && r !== 'sure') St.markKnown(h.w.id, false);
    if (r === 'sure') St.markKnown(h.w.id);
    const inQ = queue.indexOf(h.w);
    if (h.r === 'no' && r !== 'no' && inQ >= 0) queue.splice(inQ, 1);
    if (h.r !== 'no' && r === 'no' && inQ < 0 && hist.filter((x) => x.w === h.w && x.r === 'no').length < 3) queue.splice(Math.min(queue.length, 4), 0, h.w);
    h.r = r;
  };
  while (queue.length) {
    const w = queue[0];
    const r = await deckCard(tok, w, { i: Math.min(hist.length, total), n: total, label: `Cartonașe · ${d.dir === 'dero' ? 'DE → RO' : 'RO → DE'}` }, hist.length > 0);
    if (r === 'flip') { d.dir = d.dir === 'dero' ? 'rode' : 'dero'; St.save(); continue; }
    if (r === 'prev') {
      let hi = hist.length - 1;
      while (hi >= 0 && hi < hist.length) {
        const h = hist[hi];
        const x = await historyCard(tok, h.w, h.r, DECK_CH, { i: hi, n: total, label: 'Cartonașe · istoric' }, hi > 0);
        if (x.change !== undefined) { apply(h, x.change); St.save(); continue; }
        hi += x.nav === 'prev' ? -1 : 1;
      }
      continue;
    }
    queue.shift();
    const h = { w, r: null }; hist.push(h); apply(h, r);
  }
  const missed = new Set(hist.filter((h) => h.r === 'no').map((h) => h.w.id));
  const again = hist.filter((h) => h.r === 'no').length;
  const sum = { total, ok: total - missed.size, almost: 0, wrong: missed.size, mist: [...missed].map((id) => ({ it: { q: WORD[id].ro, a: [WORD[id].de], say: WORD[id].de }, given: '' })) };
  await finishWithEnd(tok, sum, { title: 'Cartonașe terminate', againItems: false, note: again ? `Ai întors de ${again} ori „Nu știu”. Cuvintele de mai jos merită repetate.` : 'Le-ai știut pe toate!' });
}
function deckCard(tok, w, prog, canPrev) {
  const roDe = ensureDeck().dir === 'rode';
  const front = roDe
    ? `<div class="ro ro-front">${esc(w.ro)}</div><div class="muted small">${w.noun ? 'substantiv — cu articol' : w.type === 'v' ? 'verb' : ''}</div>`
    : `${wordHTML(w, true, false)}`;
  return screen(tok, `
    ${progressHTML(prog)}
    <div class="row-sb"><span></span><button id="flipdir" class="ghost small">⇄ ${roDe ? 'RO → DE' : 'DE → RO'}</button></div>
    <div class="card flash deck" id="fc">
      <button class="spk say" data-say="${esc(w.de)}" ${roDe ? 'hidden' : ''}>🔊</button>
      <div class="lvl muted">${w.level} · ${esc(tagOf(w))}</div>
      ${front}
      <div id="backside" hidden><hr>
        ${roDe ? wordHTML(w) : wordHTML(w) + `<div class="ro">${esc(w.ro)}</div>`}
        ${infoHTML(w)}${exampleHTML(w)}
      </div>
      <div id="tapflip" class="muted small tapflip">atinge cartonașul ca să-l întorci</div>
    </div>
    <div id="act"><button id="show" class="primary wide">Întoarce</button></div>
    ${navHTML(canPrev, false)}`, (done) => {
    if (!roDe) sayAuto(w.de);
    const reveal = () => {
      if (!$('#backside').hidden) return;
      $('#backside').hidden = false; $('#tapflip').remove();
      const front = $('#fc > .word'); if (front) front.remove();
      const spk = $('.spk'); if (spk) spk.hidden = false;
      if (roDe) sayAuto(w.de);
      $('#act').innerHTML = `<div class="row">
          <button id="no" class="r1 big-btn">✗ Nu știu</button>
          <button id="yes" class="r3 big-btn">✓ Știu</button></div>
        <button id="sure" class="ghost wide">✓✓ Știu sigur — scoate din repetări</button>`;
      $('#no').onclick = () => done('no'); $('#yes').onclick = () => done('yes'); $('#sure').onclick = () => done('sure');
    };
    $('#show').onclick = reveal;
    $('#fc').onclick = (e) => { if (!e.target.closest('.say')) reveal(); };
    $('#flipdir').onclick = () => done('flip');
    bindNav(canPrev ? () => done('prev') : null, () => { reveal(); const c = $('.flash'); if (c) c.classList.remove('out-l'); });
  });
}
DeckRun.tab = 'cards';

// ---------------------------------------------------------------- LECȚII

// ---------------------------------------------------------------- CAPITOLE TEMATICE
function chStats(ch) {
  const c = St.S().cards; const ls = St.S().lessons;
  const words = ch.words.filter(packOn);
  const learned = words.filter((w) => c[w.id]?.reps || c[w.id]?.known).length;
  const les = ch.lessons.filter((id) => LESSON[id]);
  const lesDone = les.filter((id) => ls[id]?.done).length;
  const test = St.S().chapters?.[ch.id];
  return { words: words.length, learned, les: les.length, lesDone, test };
}
function chPct(ch) { const s = chStats(ch); return (s.words ? s.learned / s.words : 1) * 0.5 + (s.les ? s.lesDone / s.les : 1) * 0.3 + (s.test ? s.test.best : 0) * 0.2; }
// Recapitulare după fiecare 3 capitole (ultimul grup poate avea 4): cheia = ultimul capitol din grup
function recapGroup(lastId) {
  const last = CHAPTER[lastId]; const chs = CHAPTERS.filter((c) => c.level === last.level); const i = chs.indexOf(last);
  const n = Math.floor(chs.length / 3); const g = Math.min(n - 1, Math.floor(i / 3));
  const grp = chs.slice(g * 3, g === n - 1 ? chs.length : g * 3 + 3);
  return grp[grp.length - 1] === last ? grp : null;
}
function recapHTML(ch) {
  const g = recapGroup(ch.id); if (!g) return '';
  const r = St.S().recap?.[ch.id]; const chs = CHAPTERS.filter((c) => c.level === ch.level);
  return `<button class="step recap ${r?.best >= 0.8 ? 'done' : ''}" data-rc="${ch.id}"><span class="ic">${r?.best >= 0.8 ? '✅' : '🔄'}</span><span class="st"><b>Recapitulare · capitolele ${chs.indexOf(g[0]) + 1}–${chs.indexOf(ch) + 1}</b><span class="muted">24 de întrebări amestecate${r ? ` · cel mai bun ${Math.round(r.best * 100)}%` : ''}</span></span><span class="chev">›</span></button>`;
}
async function RecapTest(lastId) {
  const g = recapGroup(lastId); setTitle('🔄 Recapitulare'); const tok = navToken; const c = St.S().cards;
  const words = g.flatMap((ch) => ch.words).filter(packOn);
  const seen = shuffle(words.filter((w) => c[w.id]?.reps || c[w.id]?.known)); const rest = shuffle(words.filter((w) => !seen.includes(w)));
  const vocab = [...seen.slice(0, 10).map((w) => roDeItem(w, 'mix', true)), ...rest.map(meaningItem)].slice(0, 10);
  const gram = g.flatMap((ch) => shuffle(ch.lessons.filter((x) => LESSON[x]).flatMap((x) => LESSON[x].exercises)).slice(0, 4)).map((e) => ({ ...e, tag: ruleTitle(e.rule) }));
  const phr = shuffle(g.flatMap((ch) => phraseItems(ch, 4)));
  const base = [...vocab, ...shuffle(gram).slice(0, 9)]; const items = shuffle([...base, ...phr.slice(0, 24 - base.length)]);
  const sum = await runSession(tok, items, { label: 'Recapitulare', onFirst: (it, res) => { if (it.id && GITEM[it.id]) St.setCard(it.id, schedule(St.card(it.id), grade(res))); } });
  const score = (sum.ok + sum.almost * 0.5) / Math.max(1, sum.total);
  const all = St.S().recap || (St.S().recap = {}); const prev = all[lastId] || {}; all[lastId] = { best: Math.max(all[lastId]?.best || 0, score), last: score, t: Date.now() };
  if (score >= 0.8) St.bonusOnce('rc:' + lastId, 30, 'recapitulare trecută'); St.save();
  await finishWithEnd(tok, sum, { title: 'Recapitulare', cmp: Pr.compareScore(score, prev.last, prev.best), note: score >= 0.8 ? 'Capitolele vechi sunt încă proaspete.' : 'Ce ai greșit a intrat la repetare. Mai încearcă peste câteva zile.' });
}
RecapTest.tab = 'lessons';
function Lessons(lvArg) {
  setTitle('Curs');
  const st = St.settings();
  const levels = LEVELS.filter((l) => CHAPTERS.some((c) => c.level === l.id));
  const nextCh = CHAPTERS.find((c) => LEVEL_ORDER.indexOf(c.level) >= startIdx() && chPct(c) < 0.8) || CHAPTERS.find((c) => chPct(c) < 0.8);
  let lv = lvArg || st.courseLevel || nextCh?.level || levels[0].id;
  const L = levels.find((l) => l.id === lv) || levels[0];
  const chs = CHAPTERS.filter((c) => c.level === L.id);
  const lvPct = chs.reduce((a, c) => a + chPct(c), 0) / Math.max(1, chs.length);
  view.innerHTML = `
    ${nextCh ? `<button class="step next" id="cont"><span class="ic">▶</span><span class="st"><b>Continuă cursul</b><span class="muted">${nextCh.level} · ${esc(nextCh.title)}</span></span><span class="chev">›</span></button>` : ''}
    <div class="chips lvchips">${levels.map((l) => `<button class="chip ${l.id === L.id ? 'on' : ''}" data-lv="${l.id}">${l.id}</button>`).join('')}</div>
    <div class="card"><div class="row-sb"><b>${L.id} — ${esc(L.name)}</b><span>${Math.round(lvPct * 100)}%</span></div><div class="bar"><div style="width:${Math.round(lvPct * 100)}%"></div></div>
      <p class="muted small">Ca în manuale: fiecare capitol are vocabularul temei, gramatica, fraze utile, trei texte, vorbire, scriere și un test. După câteva capitole urmează o recapitulare amestecată.</p></div>
    <div class="path">${chs.map((ch, i) => {
      const s = chStats(ch); const pct = chPct(ch); const done = pct >= 0.8;
      return `<button class="step chap ${done ? 'done' : ''} ${ch === nextCh ? 'next' : ''}" data-id="${ch.id}">
          <span class="ic">${done ? '✅' : ch.icon || i + 1}</span>
          <span class="st"><b>${i + 1}. ${esc(ch.title)}</b>
            <span class="muted">${s.words ? `📚 ${s.learned}/${s.words}` : ''}${s.les ? `${s.words ? ' · ' : ''}📘 ${s.lesDone}/${s.les}` : ''}${s.test ? ` · 🏁 ${Math.round(s.test.best * 100)}%` : ''}</span>
            <span class="bar thin"><span style="width:${Math.round(pct * 100)}%"></span></span></span>
          <span class="chev">›</span></button>${recapHTML(ch)}`;
    }).join('')}
    ${EXAMS[L.id] ? `<button class="step" id="lvexam"><span class="ic">🎓</span><span class="st"><b>Examenul de nivel ${L.id}</b><span class="muted">simulare Goethe-Zertifikat ${L.id}</span></span><span class="chev">›</span></button>` : ''}</div>
    <p class="muted small center">Exersarea pe abilități (gramatică, verbe, texte, scriere, examen) e în Antrenament.</p>`;
  if (nextCh) $('#cont').onclick = () => go(Chapter, nextCh.id);
  $$('.chap').forEach((b) => b.onclick = () => go(Chapter, b.dataset.id));
  $$('[data-lv]').forEach((b) => b.onclick = () => { st.courseLevel = b.dataset.lv; St.save(); Lessons(b.dataset.lv); });
  $$('[data-rc]').forEach((b) => b.onclick = () => go(RecapTest, b.dataset.rc));
  const ex = $('#lvexam'); if (ex) ex.onclick = () => go(ExamHub, L.id);
}
Lessons.tab = 'lessons';

function Chapter(id) {
  const ch = CHAPTER[id]; const s = chStats(ch); const ls = St.S().lessons;
  setTitle(`${ch.level} · ${ch.title}`);
  const newLeft = Math.max(0, St.settings().newPerDay - St.today().newc);
  let secN = 0; const N = () => ++secN;
  view.innerHTML = `
    <div class="card"><h2>${ch.icon || ''} ${esc(ch.title)}</h2>
      <div class="muted small">În acest capitol înveți:</div>
      <ul class="goals">${ch.goals.map((g) => `<li>${esc(g)}</li>`).join('')}</ul></div>
    ${s.words ? `<h3 class="sec">${N()} · Vocabular <span class="muted small">${s.learned}/${s.words}</span></h3>
    <div class="card"><div class="bar"><div style="width:${s.words ? Math.round(100 * s.learned / s.words) : 0}%"></div></div>
      <div class="muted small">Teme: ${ch.topics.map(esc).join(' · ')}</div>
      <div class="row"><button id="cnew" class="primary">✨ Cuvinte noi</button><button id="cdeck" class="ghost">🃏 Cartonașe</button><button id="clist" class="ghost">📚 Listă</button></div></div>` : ''}
    ${s.les ? `<h3 class="sec">${N()} · Gramatică <span class="muted small">${s.lesDone}/${s.les}</span></h3>` : ''}
    ${ch.lessons.filter((x) => LESSON[x]).map((lid) => { const l = LESSON[lid]; const r = ls[lid];
      return `<button class="step ${r?.done ? 'done' : ''}" data-l="${lid}"><span class="ic">${r?.done ? '✅' : '📘'}</span>
        <span class="st"><b>${esc(l.title)}</b><span class="muted">${r ? `cel mai bun: ${Math.round(r.best * 100)}%` : esc(l.sub || '')}</span></span><span class="chev">›</span></button>`; }).join('')}
    <h3 class="sec">${N()} · Fraze utile <span class="muted small">${ch.phrases.length}</span></h3>
    <div class="card">${ch.phrases.map((p) => `<div class="phrase say" data-say="${esc(p.de)}">🔊 <b>${esc(p.de)}</b><div class="muted">${esc(p.ro)}</div></div>`).join('')}
      <button id="cph" class="primary wide">💬 Exersează frazele</button></div>
    ${ch.texts.length ? `<h3 class="sec">${N()} · Citire și ascultare</h3>${ch.texts.map(textStepHTML).join('')}` : ''}
    ${ch.oral.length ? `<h3 class="sec">${N()} · Vorbire</h3><button class="step ${oralItems(ch).every((q) => oralStat()[q.key]) ? 'done' : ''}" id="coral"><span class="ic">🎤</span><span class="st"><b>${ch.oral.length} întrebări orale</b><span class="muted">${esc(ch.oral[0].de)}</span></span><span class="chev">›</span></button>` : ''}
    ${ch.writing.length ? `<h3 class="sec">${N()} · Scriere</h3>${ch.writing.map(writeStepHTML).join('')}` : ''}
    <h3 class="sec">${N()} · Test de capitol</h3>
    <div class="card"><p class="muted small">Vocabular + gramatică + fraze din acest capitol.${s.test ? ` Cel mai bun rezultat: <b>${Math.round(s.test.best * 100)}%</b>.` : ''}</p>
      <button id="ctest" class="primary wide">🏁 Începe testul</button></div>
    <h3 class="sec">✔ Pot deja…</h3>
    <div class="card form"><p class="muted small">Bifează sincer ce poți face fără ajutor. Ce rămâne nebifat merită repetat.</p>
      ${ch.goals.map((g, i) => `<label class="chk"><input type="checkbox" data-can="${i}" ${St.S().cando?.[id]?.[i] ? 'checked' : ''}> ${esc(g)}</label>`).join('')}</div>`;
  $$('[data-can]').forEach((b) => b.onchange = () => { const all = St.S().cando || (St.S().cando = {}); (all[id] || (all[id] = {}))[b.dataset.can] = b.checked; St.save(); });
  const co = $('#coral'); if (co) co.onclick = () => go(OralRun, id);
  if (s.words) $('#cnew').onclick = () => go(NewWords, newLeft ? 0 : 10, id);
  if (s.words) $('#cdeck').onclick = () => { const ids = shuffle(ch.words.filter(packOn)).slice(0, 30).map((w) => w.id); if (ids.length) go(DeckRun, ids); };
  if (s.words) $('#clist').onclick = () => go(ChapterWords, id);
  $$('[data-l]').forEach((b) => b.onclick = () => go(Lesson, b.dataset.l));
  $('#cph').onclick = () => go(PhrasePractice, id);
  $('#ctest').onclick = () => go(ChapterTest, id);
  $$('[data-tx]').forEach((b) => b.onclick = () => go(TextView, b.dataset.tx));
  $$('[data-wr]').forEach((b) => b.onclick = () => go(WritingTask, b.dataset.wr));
}
Chapter.tab = 'lessons';

function ChapterWords(id) {
  const ch = CHAPTER[id]; const c = St.S().cards;
  setTitle(`Cuvinte · ${ch.title}`);
  const draw = () => {
    view.innerHTML = ch.topics.map((tp) => {
      const tw = ch.words.filter((w) => w.topic === tp && packOn(w));
      if (!tw.length) return '';
      return `<div class="topic"><h3>${esc(tp)} <span class="muted small">(${tw.length})</span></h3>${tw.map((w) => {
        const cc = c[w.id];
        const stt = cc?.known ? '<span class="badge known">știut</span>' : cc?.reps ? '<span class="badge learn">învăț</span>' : '';
        return `<div class="wrow" data-id="${esc(w.id)}">${wordHTML(w, false)}<span class="wro">${esc(w.ro)}</span>${stt}</div>`; }).join('')}</div>`;
    }).join('');
    $$('.wrow').forEach((r) => r.onclick = () => wordSheet(WORD[r.dataset.id], draw));
  };
  draw();
}
ChapterWords.tab = 'lessons';

function phraseForms(ch, p) {
  const ph = [ch.id, ch.phrases.indexOf(p)]; const rule = 'ph:' + ch.id;
  const others = shuffle(CHAPTERS.filter((x) => x.level === ch.level).flatMap((x) => x.phrases).filter((x) => x.de !== p.de && x.ro !== p.ro)).slice(0, 3);
  const out = [
    { t: 'mc', rule, ph, q: `Care e fraza potrivită?<br><span class="big">${esc(p.ro)}</span>`, opts: [p.de, ...others.map((x) => x.de)], a: [p.de], say: p.de },
    { t: 'mc', rule, ph, q: `Ce înseamnă?<br><span class="big">${esc(p.de)}</span>`, opts: [p.ro, ...others.map((x) => x.ro)], a: [p.ro], say: p.de },
  ];
  if (p.de.split(' ').length >= 3) out.unshift({ t: 'order', rule, ph, q: `Spune în germană:<br><span class="big">${esc(p.ro)}</span>`, a: [p.de.replace(/…/g, '').trim()], say: p.de });
  return out;
}
function phraseItems(ch, n) {
  return shuffle(ch.phrases).slice(0, n).map((p) => oneOf(phraseForms(ch, p)));
}
async function PhrasePractice(id) {
  const ch = CHAPTER[id]; setTitle(`Fraze · ${ch.title}`);
  const tok = navToken;
  const sum = await runSession(tok, phraseItems(ch, ch.phrases.length), { label: 'Fraze utile' });
  await finishWithEnd(tok, sum, { title: 'Fraze exersate' });
}
PhrasePractice.tab = 'lessons';

async function ChapterTest(id) {
  const ch = CHAPTER[id]; setTitle(`Test · ${ch.title}`);
  const tok = navToken; const c = St.S().cards;
  const words = ch.words.filter(packOn);
  const learned = shuffle(words.filter((w) => c[w.id]?.reps || c[w.id]?.known));
  const hasGram = ch.lessons.some((x) => LESSON[x]); const nv = hasGram ? 6 : 12;
  const vocab = learned.slice(0, hasGram ? 10 : 14).map((w) => roDeItem(w, 'mix', true));
  if (vocab.length < nv) vocab.push(...shuffle(words.filter((w) => !learned.includes(w))).slice(0, nv - vocab.length).map(meaningItem));
  const gram = shuffle(ch.lessons.filter((x) => LESSON[x]).flatMap((x) => LESSON[x].exercises)).slice(0, 8).map((e) => ({ ...e, tag: ruleTitle(e.rule) }));
  const items = shuffle([...vocab, ...gram, ...phraseItems(ch, 4)]);
  await screen(tok, `<div class="card"><h2>🏁 Test: ${esc(ch.title)}</h2><p>${items.length} întrebări: ${[vocab.length && `${vocab.length} vocabular`, gram.length && `${gram.length} gramatică`, '4 fraze'].filter(Boolean).join(', ')}.</p>
    <p class="muted small">Greșelile revin la „Antrenament țintit”.</p></div><button id="go" class="primary wide">Începe</button>`, (d) => { $('#go').onclick = d; });
  const sum = await runSession(tok, items, {
    label: 'Test de capitol',
    onFirst: (it, res) => { if (it.id && GITEM[it.id]) St.setCard(it.id, schedule(St.card(it.id), grade(res))); if (it.wid && res === 'wrong') { const cc = St.card(it.wid); if (cc) St.setCard(it.wid, schedule(cc, 1)); } },
  });
  const score = (sum.ok + sum.almost * 0.5) / Math.max(1, sum.total);
  const all = St.S().chapters || (St.S().chapters = {});
  const prev = all[id] || {};
  all[id] = { best: Math.max(prev.best || 0, score), last: score, t: Date.now() };
  if (score >= 0.8) St.bonusOnce('ch:' + id, 30, 'test de capitol trecut');
  St.save();
  const passed = score >= 0.8; const first = passed && (prev.best || 0) < 0.8; // prima trecere are ecranul ei de felicitare (Celebrate), cu pasul următor
  const nx = CHAPTERS[CHAPTERS.indexOf(ch) + 1];
  const weak = [...new Set(sum.mist.map((m) => m.it.rule).filter((x) => LESSON[x]))].slice(0, 3);
  await finishWithEnd(tok, sum, { title: passed ? 'Capitol trecut!' : `Test: ${ch.title}`, cmp: Pr.compareScore(score, prev.last, prev.best),
    note: esc(cheerOf(passed ? 'chapterPass' : 'chapterFail')),
    extra: weak.length && !passed ? `<div class="card"><h3>De repetat</h3><ul class="goals">${weak.map((x) => `<li>${esc(ruleTitle(x))}</li>`).join('')}</ul></div>` : '',
    next: first ? null : passed ? (nx ? { label: `Capitolul următor: ${nx.title} ›`, fn: Chapter, args: [nx.id], from: Chapter } : null)
      : weak.length ? { label: `📘 Repetă lecția: ${ruleTitle(weak[0])}`, fn: Lesson, args: [weak[0]] }
        : words.length ? { label: '🃏 Repetă cuvintele capitolului', fn: DeckRun, args: [shuffle(words).slice(0, 30).map((w) => w.id)] } : null });
}
ChapterTest.tab = 'lessons';

// ---- lectură cu dicționar: atingi un cuvânt → traducere, adaugi în cartonașe
function wStatus(token) {
  const ms = Lex.lookup(token).filter((w) => w.id);
  if (!ms.length) return Lex.lookup(token).length ? 'k' : '';
  const c = St.S().cards;
  if (ms.some((w) => c[w.id]?.known || (c[w.id]?.reps && (c[w.id].s || 0) >= 7))) return 'k';
  if (ms.some((w) => c[w.id])) return 'l';
  return 'n';
}
function knownPct(text) {
  let n = 0, k = 0;
  for (const tk of Lex.tokens(text)) { if (!Lex.isWord(tk)) continue; const s = wStatus(tk); if (!s) continue; n++; if (s !== 'n') k++; }
  return n ? k / n : null;
}
function richSentence(x) {
  return Lex.tokens(x).map((tk) => (Lex.isWord(tk) ? `<span class="w ${wStatus(tk)}" data-w="${esc(tk)}">${esc(tk)}</span>` : esc(tk))).join('');
}
function bindWords(root = view) {
  $$('.w', root).forEach((el) => el.onclick = (e) => { e.stopPropagation(); lookupSheet(el.dataset.w, el.closest('.sent')?.dataset.s || ''); });
  const hl = $('#hl'); if (hl) hl.onclick = () => { const st = St.settings(); st.hlNew = st.hlNew === false; St.save(); $$('.tx').forEach((t) => t.classList.toggle('hl', st.hlNew !== false)); hl.textContent = st.hlNew !== false ? '🖍 Evidențiere: pornită' : '🖍 Evidențiere: oprită'; };
}
const hlBtn = () => `<button id="hl" class="linkbtn">${St.settings().hlNew !== false ? '🖍 Evidențiere: pornită' : '🖍 Evidențiere: oprită'}</button>`;
function lookupSheet(token, sentence) {
  const ms = Lex.lookup(token).slice(0, 3);
  const c = St.S().cards;
  const ov = document.createElement('div'); ov.className = 'overlay';
  const entry = (w, i) => {
    if (w.fw) return `<div class="lk"><div class="row-sb"><b class="big">${esc(token)}</b><button class="ghost small say" data-say="${esc(token)}">🔊</button></div><div class="ro">${esc(w.ro)}</div><div class="muted small">cuvânt gramatical · forme: ${esc(w.forms)}</div></div>`;
    if (w.verb) { const v = w.verb; return `<div class="lk"><div class="row-sb"><b class="big">${esc(v.inf)}</b><button class="ghost small say" data-say="${esc(v.inf)}">🔊</button></div>
      <div class="ro">${esc(v.ro)}</div><div class="muted small">${esc(v.inf)} – ${esc(v.er)} – ${esc(v.prt)} – ${esc(v.perf)} · ${v.level}</div></div>`; }
    const cd = c[w.id]; const stt = cd?.known ? '✓ știut sigur' : cd?.reps ? '📗 în învățare' : cd ? '🆕 adăugat, de învățat' : '';
    return `<div class="lk"><div class="row-sb"><b class="big">${esc(w.de)}</b><button class="ghost small say" data-say="${esc(w.de)}">🔊</button></div>
      <div class="ro">${esc(w.ro)}</div>
      <div class="muted small">${[w.noun ? pluralOf(w) : '', w.type === 'v' ? w.info : '', w.level, tagOf(w)].filter(Boolean).map(esc).join(' · ')}</div>
      ${w.ex ? `<div class="small ex1"><i>${esc(w.ex)}</i></div>` : ''}
      <div class="row lkb">${stt ? `<span class="muted small">${stt}</span>` : `<button class="primary" data-add="${i}">➕ Învață-l</button>`}${!cd?.known ? `<button class="ghost" data-known="${i}">✓ Îl știu</button>` : ''}</div></div>`;
  };
  ov.innerHTML = `<div class="sheet card">
    <div class="muted small">în text: <b>${esc(token)}</b></div>
    ${ms.length ? ms.map(entry).join('<hr>') : `<p>Nu e în dicționarul aplicației.</p><button class="ghost say" data-say="${esc(token)}">🔊 Ascultă cuvântul</button>`}
    ${sentence ? `<hr><button class="ghost wide say" data-say="${esc(sentence)}">🔊 Ascultă propoziția</button>` : ''}
    <button class="primary wide" id="lkclose">Închide</button></div>`;
  document.body.appendChild(ov);
  const close = () => { ov.remove(); refreshWords(); };
  ov.onclick = (e) => { if (e.target === ov) close(); };
  $('#lkclose', ov).onclick = close;
  $$('[data-add]', ov).forEach((b) => b.onclick = () => {
    const w = ms[+b.dataset.add]; St.setCard(w.id, schedule(null, 1));
    St.S().readAdded = (St.S().readAdded || 0) + 1; St.addXP(2, ''); toast(`➕ „${w.de}” intră în repetarea ta`); close();
  });
  $$('[data-known]', ov).forEach((b) => b.onclick = () => { const w = ms[+b.dataset.known]; St.markKnown(w.id); toast(`✓ „${w.de}” marcat ca știut`); close(); });
}
function refreshWords() { $$('.w').forEach((el) => { el.className = 'w ' + wStatus(el.dataset.w); }); }

// ---- textele proprii (lipite de utilizator)
const myTexts = () => St.S().mytexts || (St.S().mytexts = []);
function MyTextNew() {
  setTitle('Adaugă un text');
  view.innerHTML = `<div class="card form"><p class="small">Lipește orice text în germană — un articol, o știre, un e-mail, versurile unui cântec pe care le ai. În el poți atinge orice cuvânt pentru traducere și poți asculta textul.</p>
      <label>Titlu <input id="mtt" placeholder="ex.: Articol din Spiegel"></label>
      <label>Textul (germană) <textarea id="mtx" rows="12" placeholder="Lipește aici textul…"></textarea></label>
      <button id="save" class="primary wide">Salvează și citește</button><p class="muted small" id="mres"></p></div>`;
  $('#save').onclick = () => {
    const de = $('#mtx').value.replace(/\r/g, '').replace(/\n{2,}/g, '\n').trim();
    if (de.length < 20) { $('#mres').textContent = 'Textul e prea scurt.'; return; }
    const id = 'my-' + Date.now();
    myTexts().unshift({ id, title: $('#mtt').value.trim() || de.slice(0, 40) + '…', de, t: Date.now() }); St.save(true);
    back(); go(MyTextRead, id);
  };
}
MyTextNew.tab = 'cards';
function readerHTML(t) {
  return `${playBarHTML(t)}<p class="muted small">Atinge un cuvânt pentru traducere. <span class="hlk n">galben</span> = nou pentru tine · <span class="hlk l">subliniat</span> = în învățare. ${hlBtn()}</p>${textBodyHTML(t, false, true)}`;
}
function MyTextRead(id) {
  const t = myTexts().find((x) => x.id === id); if (!t) { back(); return; }
  const tok = navToken;
  setTitle('📋 ' + t.title);
  const kp = knownPct(t.de);
  view.innerHTML = `<div class="card"><h2>${esc(t.title)}</h2>${kp !== null ? `<p class="muted small">📗 ${Math.round(kp * 100)}% din cuvintele din dicționar le știi deja</p>` : ''}${readerHTML(t)}</div>
    <div id="gl">${myGlossHTML(t)}</div>
    ${AI.configured() ? `<button id="mkgl" class="primary wide">🧑‍🏫 ${t.gloss ? 'Refă' : 'Fă'} glosarul și întrebările (AI)</button>` : '<p class="muted small center">Cu cheia API, Profesorul AI îți poate face glosar, rezumat și întrebări pentru acest text.</p>'}
    ${t.q?.length ? '<button id="myq" class="primary wide">❓ Răspunde la întrebări</button>' : ''}
    <button id="del" class="ghost wide">🗑 Șterge textul</button>`;
  bindReader(); bindGloss(t);
  const mk = $('#mkgl');
  if (mk) mk.onclick = async () => {
    mk.disabled = true; mk.textContent = 'Se pregătește…';
    try {
      const raw = await AI.ask('Ești profesor de germană pentru vorbitori de română. Răspunde doar cu JSON valid.', [{ role: 'user', content: `Text:\n${t.de.slice(0, 6000)}\n\nFă: 1) un rezumat în română (2–3 propoziții); 2) glosar cu 10–20 de cuvinte/expresii importante sau dificile din text (forma de dicționar, cu articol la substantive; traducerea în română; o notă scurtă dacă e utilă); 3) 5 întrebări de înțelegere în germană, cu traducere în română: tipul „mc” cu 3 variante (prima e cea corectă) sau „tf” (richtig/falsch). JSON: {"summary":"…","glossary":[{"de":"…","ro":"…","note":"…"}],"q":[["mc","întrebare de","traducere ro",["corect","greșit","greșit"]],["tf","afirmație de","traducere ro",true]]}` }], { json: true, maxTokens: 3000 });
      const j = AI.parseJSON(raw);
      t.gloss = { summary: j.summary || '', items: (j.glossary || []).slice(0, 25) };
      t.q = (j.q || []).filter((x) => Array.isArray(x) && (x[0] === 'tf' || (x[0] === 'mc' && Array.isArray(x[3]) && x[3].length >= 2))).slice(0, 8);
      St.save(true); if (tok !== navToken) return; MyTextRead(id);
    } catch (e) { mk.disabled = false; mk.textContent = '🧑‍🏫 Fă glosarul și întrebările (AI)'; toast('⚠️ ' + e.message); }
  };
  const myq = $('#myq'); if (myq) myq.onclick = () => go(MyTextQuiz, id);
  $('#del').onclick = () => { if (!confirm('Ștergi acest text?')) return; St.S().mytexts = myTexts().filter((x) => x.id !== id); St.save(true); back(); };
}
MyTextRead.tab = 'cards';
function myGlossHTML(t) {
  if (!t.gloss) return '';
  return `<div class="card">${t.gloss.summary ? `<h3>Rezumat</h3><p>${esc(t.gloss.summary)}</p>` : ''}<h3>Glosar</h3>
    ${t.gloss.items.map((g, i) => { const w = Lex.lookup(String(g.de).replace(/^(der|die|das|sich) /, '').split(' ')[0]).find((x) => x.id && fold(x.de) === fold(g.de)); const cd = w && St.S().cards[w.id];
      return `<div class="gl row-sb"><span><b class="say" data-say="${esc(g.de)}">${esc(g.de)}</b> — ${esc(g.ro)}${g.note ? `<br><span class="muted small">${esc(g.note)}</span>` : ''}</span>${w ? (cd ? '<span class="muted small">în cartonașe</span>' : `<button class="ghost small" data-gw="${esc(w.id)}">➕</button>`) : ''}</div>`; }).join('')}
    <p class="muted small">➕ apare la cuvintele care există în vocabularul aplicației.</p></div>`;
}
function bindGloss() {
  $$('[data-gw]').forEach((b) => b.onclick = () => { const w = WORD[b.dataset.gw]; St.setCard(w.id, schedule(null, 1)); St.S().readAdded = (St.S().readAdded || 0) + 1; St.addXP(2); toast(`➕ „${w.de}” intră în repetarea ta`); b.replaceWith(Object.assign(document.createElement('span'), { className: 'muted small', textContent: 'adăugat' })); });
}
async function MyTextQuiz(id) {
  const t = myTexts().find((x) => x.id === id); setTitle('❓ ' + t.title); const tok = navToken;
  const items = textQuestions({ ...t, id: 'my' }, true).map((it) => ({ ...it, rule: '' }));
  const sum = await runSession(tok, items, { label: 'Textul tău' });
  await finishWithEnd(tok, sum, { title: t.title });
}
MyTextQuiz.tab = 'cards';
function bindReader() { const st = $('#stop'); if (st) st.onclick = () => stopSpeech(); bindWords(); }

// ---------------------------------------------------------------- CITIRE ȘI ASCULTARE
function txStat(id) { return (St.S().texts || {})[id] || {}; }
function txSave(id, mode, score) {
  const all = St.S().texts || (St.S().texts = {});
  const r = all[id] || (all[id] = {});
  r[mode] = Math.max(r[mode] || 0, score); r.t = Date.now();
  St.bonusOnce('tx:' + id + mode, 10, 'text terminat');
  St.today().steps.text = 1; St.save();
}
function nextText() {
  const lv = currentLevel(); const max = LEVEL_ORDER.indexOf(lv);
  return TEXTS.find((t) => LEVEL_ORDER.indexOf(t.level) <= max && !Object.keys(txStat(t.id)).some((k) => k !== 't'))
    || null;
}
const pctTag = (v, ic) => (v === undefined ? '' : `${ic} ${Math.round(v * 100)}%`);
function textStepHTML(t) {
  const s = txStat(t.id); const any = s.read !== undefined || s.listen !== undefined || s.dict !== undefined;
  return `<button class="step ${any ? 'done' : ''}" data-tx="${t.id}"><span class="ic">${any ? '✅' : '📰'}</span>
    <span class="st"><b>${esc(t.title)}</b><span class="muted">${esc(t.kind)} · 📗 ${Math.round((knownPct(t.de) || 0) * 100)}%${any ? ' · ' + [pctTag(s.read, '📖'), pctTag(s.listen, '🎧'), pctTag(s.dict, '✍️')].filter(Boolean).join(' ') : ''}</span></span><span class="chev">›</span></button>`;
}
function TextList(lvArg) {
  setTitle('Biblioteca');
  const levels = LEVEL_ORDER.filter((l) => TEXTS.some((t) => t.level === l));
  const nt = nextText();
  const st = St.S().settings;
  let lv = lvArg || st.txLevel || nt?.level || levels[0];
  if (lv !== 'all' && !levels.includes(lv)) lv = levels[0];
  const list = lv === 'all' ? levels : [lv];
  const mine = myTexts();
  view.innerHTML = `<p class="muted small">Texte ca la examenele Goethe / telc. Fiecare se poate <b>citi</b> (atingi orice cuvânt pentru traducere), <b>asculta</b> sau folosi pentru <b>dictare</b>. 📗 = cât din vocabularul textului știi deja.</p>
    <h3 class="sec">📋 Textele tale</h3>
    ${mine.map((t) => `<button class="step" data-my="${t.id}"><span class="ic">📋</span><span class="st"><b>${esc(t.title)}</b><span class="muted">${new Date(t.t).toLocaleDateString('ro-RO')} · 📗 ${Math.round((knownPct(t.de) || 0) * 100)}%</span></span><span class="chev">›</span></button>`).join('')}
    <button class="step" id="addmy"><span class="ic">➕</span><span class="st"><b>Adaugă textul tău</b><span class="muted">lipește un articol sau o știre și citește-l cu dicționarul${St.S().readAdded ? ` · ${St.S().readAdded} cuvinte adăugate din lectură` : ''}</span></span><span class="chev">›</span></button>
    <h3 class="sec">📚 Textele aplicației</h3>
    ${nt ? `<button class="step" id="cont"><span class="ic">▶</span><span class="st"><b>Continuă de unde ai rămas</b><span class="muted">${nt.level} · ${esc(nt.title)}</span></span><span class="chev">›</span></button>` : ''}
    <div class="chips lvchips">${[...levels, 'all'].map((l) => `<button class="chip ${l === lv ? 'on' : ''}" data-lv="${l}">${l === 'all' ? 'Toate' : l}</button>`).join('')}</div>
    ${list.map((l) => `<h3 class="sec">${l}</h3>${TEXTS.filter((t) => t.level === l).map(textStepHTML).join('')}`).join('')}`;
  if (nt) $('#cont').onclick = () => go(TextView, nt.id);
  $$('[data-lv]').forEach((b) => b.onclick = () => { st.txLevel = b.dataset.lv; St.save(); TextList(b.dataset.lv); });
  $$('[data-tx]').forEach((b) => b.onclick = () => go(TextView, b.dataset.tx));
  $$('[data-my]').forEach((b) => b.onclick = () => go(MyTextRead, b.dataset.my));
  $('#addmy').onclick = () => go(MyTextNew);
}
TextList.tab = 'lessons';

function sentences(p) { return p.match(/[^.!?]+[.!?]+["“”»]*\s*|[^.!?]+$/g) || [p]; }
function textBodyHTML(t, withRo, lookup = false) {
  const dlg = dialogLines(t.de); const paras = plainLines(t.de);
  return `<div class="tx ${lookup ? 'rich' : ''} ${lookup && St.settings().hlNew !== false ? 'hl' : ''}">${paras.map((p, i) => `<p>${dlg ? `<b class="who w${dlg[i].n}">${esc(dlg[i].who)}</b> ` : ''}${sentences(p).map((x) => (lookup
    ? `<span class="sent" data-s="${esc(x.trim())}">${richSentence(x)}</span>`
    : `<span class="sent say" data-say="${esc(x.trim())}">${esc(x)}</span>`)).join('')}</p>`).join('')}</div>
    ${withRo ? `<div class="tx-ro" hidden>${t.ro.split('\n').map((p) => `<p>${esc(p)}</p>`).join('')}</div>` : ''}`;
}
function playBarHTML(t) {
  return `<div class="row playbar"><button class="primary say" data-say="${esc(t.de)}">▶ Ascultă</button>
    <button class="ghost say" data-say="${esc(t.de)}" data-rate="0.65" title="încet">🐢</button><button class="ghost say" data-say="${esc(t.de)}" data-rate="1.15" title="viteză normală">⚡ Normal</button><button class="ghost" id="stop">⏹</button></div>${dialogLines(t.de) ? '<p class="muted small center">Dialogul se aude cu voci diferite.</p>' : ''}`;
}
function TextView(id) {
  const t = TEXT[id]; const s = txStat(id);
  setTitle(`${t.level} · ${t.kind}`);
  view.innerHTML = `<div class="card"><div class="tag">${esc(t.kind)} · ${t.level}${CHAPTER[t.ch] ? ' · ' + esc(CHAPTER[t.ch].title) : ''}</div>
      <h2>${esc(t.title)}</h2>
      <p class="muted small">${t.q.length} întrebări · ${t.dict.length} propoziții de dictare${(() => { const k = knownPct(t.de); return k === null ? '' : ` · 📗 știi ${Math.round(k * 100)}% din cuvinte`; })()}</p></div>
    <button class="step" id="m-read"><span class="ic">📖</span><span class="st"><b>Citește</b><span class="muted">textul + traducere la cerere, apoi întrebări${s.read !== undefined ? ` · cel mai bun ${Math.round(s.read * 100)}%` : ''}</span></span><span class="chev">›</span></button>
    <button class="step" id="m-listen"><span class="ic">🎧</span><span class="st"><b>Ascultă</b><span class="muted">fără text, ca la examen; textul apare la final${s.listen !== undefined ? ` · cel mai bun ${Math.round(s.listen * 100)}%` : ''}</span></span><span class="chev">›</span></button>
    <button class="step" id="m-dict"><span class="ic">✍️</span><span class="st"><b>Dictare</b><span class="muted">asculți propoziția și o scrii${s.dict !== undefined ? ` · cel mai bun ${Math.round(s.dict * 100)}%` : ''}</span></span><span class="chev">›</span></button>
    ${dialogLines(t.de) ? `<button class="step" id="m-role"><span class="ic">🎭</span><span class="st"><b>Joacă un rol</b><span class="muted">telefonul spune celelalte replici, tu le spui pe ale tale${s.role ? ' · ✓ jucat' : ''}</span></span><span class="chev">›</span></button>` : ''}
    <p class="muted small">Sfat: întâi 🎧 Ascultă (înțelegere globală), apoi 📖 Citește (detalii și cuvinte noi), la final ✍️ Dictare.</p>`;
  const mr = $('#m-role'); if (mr) mr.onclick = () => go(DialogRole, id);
  $('#m-read').onclick = () => go(TextRead, id);
  $('#m-listen').onclick = () => go(TextListen, id);
  $('#m-dict').onclick = () => go(TextDictation, id);
}
TextView.tab = 'lessons';

function textQuestions(t, withCtx) {
  const ctx = withCtx ? textBodyHTML(t, false) : '';
  return t.q.map(([type, de, ro, x]) => type === 'tf'
    ? { t: 'mc', rule: 'tx:' + t.id, fixedOrder: true, tag: t.title, q: `<span class="muted small">Richtig oder falsch?</span><br>${esc(de)}`, ro, opts: ['richtig', 'falsch'], a: [x ? 'richtig' : 'falsch'], ctx }
    : { t: 'mc', rule: 'tx:' + t.id, tag: t.title, q: esc(de), ro, opts: x, a: [x[0]], ctx });
}
function bindTextScreen(done) {
  bindWords();
  const st = $('#stop'); if (st) st.onclick = () => stopSpeech();
  const tr = $('#tr'); if (tr) tr.onclick = () => { const r = $('.tx-ro'); r.hidden = !r.hidden; tr.textContent = r.hidden ? '🇷🇴 Arată traducerea' : '🇷🇴 Ascunde traducerea'; };
  $('#go').onclick = () => { stopSpeech(); done(); };
}
async function textQuiz(tok, t, mode, withCtx) {
  const sum = await runSession(tok, textQuestions(t, withCtx), { label: mode === 'read' ? '📖 Citire' : '🎧 Ascultare' });
  const score = (sum.ok + sum.almost * 0.5) / Math.max(1, sum.total);
  txSave(t.id, mode, score);
  return { sum, score };
}
// Înainte de citit: cuvintele din text pe care nu le știi încă (cel mult 8, întâi cele de nivelul textului)
function newWordsOf(t) {
  const c = St.S().cards; const seen = new Set(); const out = [];
  const lvl = LEVEL_ORDER.indexOf(t.level);
  for (const tk of plainLines(t.de).flatMap((p) => Lex.tokens(p))) {
    if (!Lex.isWord(tk)) continue;
    const w = Lex.lookup(tk).find((x) => x.id); if (!w || seen.has(w.id)) continue;
    seen.add(w.id); if (!c[w.id]) out.push(w);
  }
  return out.sort((a, b) => Math.abs(LEVEL_ORDER.indexOf(a.level) - lvl) - Math.abs(LEVEL_ORDER.indexOf(b.level) - lvl)).slice(0, 8);
}
async function preTeach(tok, t) {
  const ws = newWordsOf(t); if (ws.length < 3) return;
  const r = await screen(tok, `<div class="card"><h2>Cuvinte de știut înainte</h2><p class="muted small">Apar în text și nu le-ai învățat încă. Ascultă-le o dată, spune-le cu voce tare.</p>
      ${ws.map((w) => `<div class="wrow say" data-say="${esc(w.de)}">${wordHTML(w, false)}<span class="wro">${esc(w.ro)}</span><span class="muted">🔊</span></div>`).join('')}</div>
    <button id="fix" class="primary wide">🎯 Fixează-le rapid (${ws.length})</button>
    <div class="row"><button id="addall" class="ghost">➕ La repetare</button><button id="go" class="ghost">Direct la text →</button></div>`, (done) => {
    $('#fix').onclick = () => done('fix'); $('#go').onclick = () => done('go');
    $('#addall').onclick = (e) => { ws.forEach((w) => St.setCard(w.id, schedule(null, 1))); St.save(); toast(`➕ ${ws.length} cuvinte intră în repetarea ta`); e.target.disabled = true; };
  });
  if (r === 'fix') await runSession(tok, ws.map(meaningItem), { label: 'Cuvintele textului' });
}
async function TextRead(id) {
  const t = TEXT[id]; setTitle(`📖 ${t.title}`); const tok = navToken;
  await preTeach(tok, t);
  await screen(tok, `<div class="card"><div class="tag">${esc(t.kind)}</div><h2>${esc(t.title)}</h2>
      <p class="muted small">Atinge un cuvânt pentru traducere. <span class="hlk n">galben</span> = nou pentru tine · <span class="hlk l">subliniat</span> = în învățare. ${hlBtn()}</p>${playBarHTML(t)}${textBodyHTML(t, true, true)}
      <button id="tr" class="linkbtn">🇷🇴 Arată traducerea</button></div>
    <button id="go" class="primary wide">Răspunde la întrebări →</button>`, bindTextScreen);
  const { sum } = await textQuiz(tok, t, 'read', true);
  await finishWithEnd(tok, sum, { title: `📖 ${t.title}` });
}
TextRead.tab = 'lessons';
async function TextListen(id) {
  const t = TEXT[id]; setTitle(`🎧 ${t.title}`); const tok = navToken;
  await screen(tok, `<div class="card center"><div class="big-emoji">🎧</div><h2>${esc(t.kind)}</h2>
      <p>Ascultă textul de 1–2 ori, fără să-l citești. Citește întâi întrebările — așa se face și la examen.</p>${playBarHTML(t)}</div>
    <div class="card"><h3>Întrebările</h3><ol class="qlist">${t.q.map(([type, de]) => `<li>${type === 'tf' ? '<span class="muted small">R/F:</span> ' : ''}${esc(de)}</li>`).join('')}</ol></div>
    <button id="go" class="primary wide">Am ascultat → răspund</button>`, bindTextScreen);
  const { sum } = await textQuiz(tok, t, 'listen', false);
  await screen(tok, `<div class="card"><h3>Textul ascultat</h3><p class="muted small">Atinge un cuvânt pentru traducere.</p>${playBarHTML(t)}${textBodyHTML(t, true, true)}<button id="tr" class="linkbtn">🇷🇴 Arată traducerea</button></div>
    <button id="go" class="primary wide">Vezi rezultatul →</button>`, bindTextScreen);
  await finishWithEnd(tok, sum, { title: `🎧 ${t.title}` });
}
TextListen.tab = 'lessons';
function dictItem(t, x, tag = 'Dictare') {
  return {
    t: 'type', rule: 'dc:' + t.id, key: `dc:${t.id}|${x}`, tag, a: [x], say: x, sayFirst: x, forceSay: true,
    q: `Ascultă și scrie propoziția:<div class="row playbar"><button class="primary say" data-say="${esc(x)}">▶ Redă</button><button class="ghost say" data-say="${esc(x)}" data-rate="0.6">🐢 Încet</button></div>`,
    hint: x.split(' ').map((w, i) => (i === 0 ? w : w[0] + '…')).join(' '),
    checker: (g) => dictCheck(g, x),
  };
}
async function TextDictation(id) {
  const t = TEXT[id]; setTitle(`✍️ ${t.title}`); const tok = navToken;
  const items = t.dict.map((x) => dictItem(t, x));
  const sum = await runSession(tok, items, { label: '✍️ Dictare' });
  txSave(id, 'dict', (sum.ok + sum.almost * 0.5) / Math.max(1, sum.total));
  await finishWithEnd(tok, sum, { title: `✍️ Dictare: ${t.title}`, note: 'Majusculele contează în germană: toate substantivele se scriu cu literă mare.' });
}
TextDictation.tab = 'lessons';

// ---------------------------------------------------------------- EXAMEN ȘI TEST DE PLASARE
const EX_SECT = { lesen: '📖 Lesen', hoeren: '🎧 Hören', sprache: '🧩 Sprachbausteine', schreiben: '✍️ Schreiben', sprechen: '🗣️ Sprechen' };
function ExamHub(focus) {
  setTitle('Examen și test de plasare');
  const hist = (St.S().exams || []).slice().reverse();
  const pl = St.S().placement;
  view.innerHTML = `
    <button class="step" id="plc"><span class="ic">🧭</span><span class="st"><b>Test de plasare</b><span class="muted">~15 min · gramatică, vocabular, citit, ascultat · A1→C1${pl ? ` · ultimul rezultat: <b>${pl.level}</b>` : ''}</span></span><span class="chev">›</span></button>
    <h3 class="sec">Simulare examen (model Goethe-Zertifikat)</h3>
    <p class="muted small">4 module ca la examen: Lesen, Hören, Schreiben, Sprechen. Fără feedback pe parcurs, cu cronometru; textele se aud de câte ori se aud și la Goethe. Promovat: ≥ 60% la fiecare modul. Textele sunt originale, mai scurte decât la examenul real.</p>
    ${Object.keys(EXAMS).map((l) => `<div class="exlv ${l === focus ? 'on' : ''}"><b>${l}</b><div class="exsets">${EXAMS[l].sets.map((_, i) => { const last = hist.find((h) => h.level === l && (h.set || 0) === i); return `<button class="step" data-ex="${l}" data-set="${i}"><span class="ic">🎓</span><span class="st"><b>Setul ${i + 1}</b><span class="muted">${last ? `${last.total}% ${last.pass ? '✅' : '❌'}` : `${EXAMS[l].mins} min`}</span></span></button>`; }).join('')}</div></div>`).join('')}
    <h3 class="sec">Exercițiu separat (telc)</h3>
    <p class="muted small">„Sprachbausteine” (gramatică + vocabular) e o parte din examenele telc B1–C1, nu din Goethe.</p>
    <div class="chips">${Object.keys(EXAMS).map((l) => `<button class="chip" data-sb="${l}">🧩 ${l}</button>`).join('')}</div>
    ${hist.length ? `<h3 class="sec">Istoric</h3><div class="card">${hist.slice(0, 10).map((h) => `<div class="row-line"><b>${h.level}</b> · ${new Date(h.date).toLocaleDateString('ro-RO')} · ${h.total}% ${h.pass ? '✅' : '❌'} <span class="muted small">(${Object.entries(h.sec).map(([k, v]) => `${EX_SECT[k].split(' ')[0]} ${v}%`).join(' · ')})</span>${h.set ? ' <span class="muted small">setul 2</span>' : ''}</div>`).join('')}</div>` : ''}`;
  $('#plc').onclick = () => go(Placement);
  $$('[data-ex]').forEach((b) => b.onclick = () => go(ExamRun, b.dataset.ex, +b.dataset.set));
  $$('[data-sb]').forEach((b) => b.onclick = () => go(BausteineRun, b.dataset.sb));
}
ExamHub.tab = 'lessons';
async function BausteineRun(level) {
  setTitle(`🧩 Sprachbausteine ${level}`); const tok = navToken;
  const sum = await runSession(tok, shuffle([...examGrammarItems(level, 12), ...examVocabItems(level, 8)]).map((x) => ({ ...x, exam: false })), { label: '🧩 Sprachbausteine' });
  await finishWithEnd(tok, sum, { title: `Sprachbausteine ${level}` });
}
BausteineRun.tab = 'cards';

let examTimer = null;
function examClock(deadline, tok) {
  clearInterval(examTimer);
  let el = $('#examclock'); if (!el) { el = document.createElement('div'); el.id = 'examclock'; document.body.appendChild(el); }
  const tick = () => {
    if (tok !== navToken) { stopExamClock(); return; }
    const left = Math.round((deadline - Date.now()) / 1000); const a = Math.abs(left);
    el.textContent = `⏱ ${left < 0 ? '-' : ''}${Math.floor(a / 60)}:${String(a % 60).padStart(2, '0')}`;
    el.classList.toggle('late', left < 300);
  };
  tick(); examTimer = setInterval(tick, 1000);
}
function stopExamClock() { clearInterval(examTimer); examTimer = null; const el = $('#examclock'); if (el) el.remove(); }

function grammarPool(level) {
  return Object.values(GITEM).filter((e) => LESSON[e.id.split(':')[1]] && LESSON[e.id.split(':')[1]].level === level && (e.t === 'mc' || e.t === 'type'));
}
function examGrammarItems(level, n) {
  return shuffle(grammarPool(grammarPool(level).length >= n ? level : 'B2')).slice(0, n).map((e) => ({ ...e, exam: true, tag: 'Sprachbausteine' }));
}
function examVocabItems(level, n) {
  return shuffle(WORDS.filter((w) => w.level === level && w.pack === 'daily')).slice(0, n).map((w) => ({ ...mcDeItem(w), exam: true, tag: 'Wortschatz', rule: 'ex:' + level }));
}
function examTextItems(t, level, withCtx) {
  return textQuestions(t, withCtx).map((it) => ({ ...it, rule: 'ex:' + level, exam: true, tag: t.kind }));
}
const pctOf = (sum) => (sum.total ? Math.round(100 * (sum.ok + sum.almost * 0.5) / sum.total) : 0);
function addSum(a, b) { return { total: a.total + b.total, ok: a.ok + b.ok, almost: a.almost + b.almost, wrong: a.wrong + b.wrong, mist: a.mist.concat(b.mist) }; }
const emptySum = () => ({ total: 0, ok: 0, almost: 0, wrong: 0, mist: [] });

function listenOnce(tok, t, plays, idx, total) {
  let used = 0;
  return screen(tok, `<div class="card center"><div class="tag">Hören · Teil ${idx}/${total}</div><div class="big-emoji">🎧</div><h2>${esc(t.kind)}</h2>
      <p>Citește întâi întrebările. Poți asculta textul de <b>${plays === 1 ? 'o singură dată' : plays + ' ori'}</b>.</p>
      <button id="play" class="primary">▶ Ascultă (<span id="left">${plays}</span>)</button></div>
    <div class="card"><h3>Întrebările</h3><ol class="qlist">${t.q.map(([type, de]) => `<li>${type === 'tf' ? '<span class="muted small">R/F:</span> ' : ''}${esc(de)}</li>`).join('')}</ol></div>
    <button id="go" class="primary wide">Răspund →</button>`, (done) => {
    $('#play').onclick = () => {
      if (used >= plays) return; used++; $('#left').textContent = plays - used;
      if (used >= plays) $('#play').disabled = true;
      sayAt(t.de, Math.min(0.95, St.settings().ttsRate || 0.9));
    };
    $('#go').onclick = () => { stopSpeech(); done(); };
  });
}

async function ExamRun(level, set = 0) {
  const X = { mins: EXAMS[level].mins, ...EXAMS[level].sets[set] }; setTitle(`🎓 Examen ${level} · setul ${set + 1}`); const tok = navToken;
  await screen(tok, `<div class="card"><h2>Goethe-Zertifikat ${level} — simulare</h2>
      <ol class="qlist">
        <li><b>Lesen</b>: ${X.lesen.length} texte, ${X.lesen.reduce((n, t) => n + t.q.length, 0)} întrebări</li>
        <li><b>Hören</b>: ${X.hoeren.length} texte, ascultare ${X.hoeren.map((t) => (t.plays === 1 ? 'o dată' : 'de 2 ori')).join(' / ')}</li>
        <li><b>Schreiben</b>: ${X.schreiben.words[0]}–${X.schreiben.words[1]} cuvinte${AI.configured() ? ', corectat de AI' : ', autoevaluare cu text model'}</li>
        <li><b>Sprechen</b>: 2 sarcini cu voce tare, autoevaluare cu răspuns-model</li>
      </ol>
      <p class="muted small">Timp recomandat: ${X.mins} min. Nu primești feedback pe parcurs. Nu ieși din aplicație în timpul ascultării.</p></div>
    <button id="go" class="primary wide">Încep examenul</button>`, (done) => { $('#go').onclick = () => done(); });
  const t0 = Date.now(); examClock(t0 + X.mins * 60000, tok);
  const sec = {}; let all = emptySum();
  // Lesen
  let s = emptySum();
  for (const [i, t] of X.lesen.entries()) {
    await screen(tok, `<div class="card"><div class="tag">Lesen · Teil ${i + 1}/${X.lesen.length} · ${esc(t.kind)}</div><h2>${esc(t.title)}</h2>${textBodyHTML(t, false)}</div>
      <button id="go" class="primary wide">Întrebări →</button>`, (done) => { $('#go').onclick = () => done(); });
    s = addSum(s, await runSession(tok, examTextItems(t, level, true), { label: '📖 Lesen', exam: true }));
  }
  sec.lesen = pctOf(s); all = addSum(all, s);
  // Hören
  s = emptySum();
  for (const [i, t] of X.hoeren.entries()) {
    await listenOnce(tok, t, t.plays, i + 1, X.hoeren.length);
    s = addSum(s, await runSession(tok, examTextItems(t, level, false), { label: '🎧 Hören', exam: true }));
  }
  sec.hoeren = pctOf(s); all = addSum(all, s);
  // Schreiben
  sec.schreiben = await examWriting(tok, level, X.schreiben);
  // Sprechen
  sec.sprechen = await examSpeaking(tok, X.sprechen);
  const mins = Math.round((Date.now() - t0) / 60000);
  stopExamClock();
  const vals = Object.values(sec); const total = Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
  const pass = vals.every((v) => v >= 60);
  const before = (St.S().exams || []).filter((e) => e.level === level); const last = before[before.length - 1];
  const bw = Pr.bestAndWorst(sec);
  const fix = { lesen: [TextList, level], hoeren: [TextList, level], schreiben: [WritingList], sprechen: [SpeakHub] }[bw.worst];
  (St.S().exams || (St.S().exams = [])).push({ level, set, date: Date.now(), sec, total, pass, mins });
  St.bonusOnce('exam:' + level + (set || ''), pass ? 70 : 40, pass ? 'examen promovat' : 'examen terminat');
  St.today().steps.text = 1; St.save();
  if (pass && !before.some((e) => e.pass)) confetti();
  const ans = await screen(tok, `<div class="card center"><div class="big-emoji">${pass ? '🏆' : '💪'}</div>
      <h2>${pass ? 'Promovat!' : 'Încă nu — dar ești pe drum'}</h2><div class="score">${total}%</div>
      <div class="muted">${mins} min (recomandat ${X.mins})</div>
      ${last ? `<p class="cmp">${esc(Pr.compareScore(total / 100, last.total / 100, Math.max(...before.map((e) => e.total)) / 100))}</p>` : ''}
      <p>${esc(cheerOf(pass ? 'examPass' : 'examFail'))}</p>
      <p>Cel mai bine: <b>${EX_SECT[bw.best]}</b> (${sec[bw.best]}%).${sec[bw.worst] < sec[bw.best] ? ` De lucrat: <b>${EX_SECT[bw.worst]}</b> (${sec[bw.worst]}%).` : ''}</p></div>
    <div class="card">${Object.entries(sec).map(([k, v]) => `<div class="row-line"><span>${EX_SECT[k]}</span><b class="${v >= 60 ? 'okc' : 'badc'}">${v}% ${v >= 60 ? '✅' : '❌'}</b></div><div class="bar thin"><i style="width:${v}%"></i></div>`).join('')}
      <p class="muted small">La Goethe se promovează cu minimum 60% pe fiecare modul.</p></div>
    ${all.mist.length ? `<div class="card"><h3>Greșeli (${all.mist.length})</h3>${all.mist.slice(0, 25).map((m) => `<div class="mist"><div class="muted">${esc(strip(m.it.q))}</div><div><s>${esc(m.given || '—')}</s> → <b>${esc(m.it.a[0])}</b></div></div>`).join('')}</div>` : ''}
    <button id="fix" class="primary wide">Exersează: ${EX_SECT[bw.worst]}</button>
    <button id="fin" class="ghost wide">Gata</button>`, (done) => { $('#fin').onclick = () => done(); $('#fix').onclick = () => done('fix'); });
  if (ans !== 'fix') { back(); return; }
  stack.pop(); go(...fix);
}
ExamRun.tab = 'lessons';

// Sprechen: vorbești, te asculți, apoi te notezi după punctele sarcinii (fără AI)
async function examSpeaking(tok, ids) {
  const scores = [];
  for (const [i, t] of ids.map((id) => SPRECHEN.find((x) => x.id === id)).entries()) {
    const url = await screen(tok, `<div class="card"><div class="tag">Sprechen · ${i + 1}/${ids.length} · ${esc(t.teil)}</div><p><b>${esc(t.de)}</b></p><p class="muted small">${esc(t.ro)}</p>
        <ul>${t.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
        <p class="muted small">Pregătește-te 1–2 minute, apoi vorbește liber. La sarcinile cu partener spune ambele roluri.</p><div id="vb"></div></div>
      <button id="go" class="primary wide">Am terminat de vorbit</button>`, (done) => { const vb = voiceBox($('#vb')); $('#go').onclick = async () => { const last = await stopRecording(); done(last || vb.url()); }; });
    const sc = await screen(tok, `<div class="card"><h2>Cum a fost?</h2>${url ? '<button id="me" class="ghost wide">▶ Ascultă-te</button>' : ''}
        <h4>Ce ai atins?</h4><div class="form">${t.points.map((p, k) => `<label class="chk"><input type="checkbox" data-p="${k}"> ${esc(p)}</label>`).join('')}</div>
        ${[['flu', 'Ai vorbit fără pauze lungi?'], ['cor', 'A fost corect (verb, cazuri, ordine)?']].map(([k, q]) => `<h4>${q}</h4><div class="seg s3" data-k="${k}"><button data-v="30">puțin</button><button data-v="65">destul</button><button data-v="100">da</button></div>`).join('')}</div>
      <details class="card"><summary><b>Răspuns-model</b></summary>${t.model.split('\n').map((p) => `<p class="say" data-say="${esc(p)}">${esc(p)}</p>`).join('')}</details>
      <button id="go" class="primary wide">Mai departe →</button>`, (done) => {
      const v = {};
      const me = $('#me'); if (me) me.onclick = () => { stopSpeech(); playRecording(url); };
      $$('.s3 button').forEach((b) => b.onclick = () => { v[b.parentNode.dataset.k] = +b.dataset.v; $$('button', b.parentNode).forEach((x) => x.classList.toggle('on', x === b)); });
      $('#go').onclick = () => { if (!v.flu || !v.cor) { toast('Răspunde la cele două întrebări.'); return; } const hit = $$('[data-p]').filter((x) => x.checked).length; done(hit ? Math.round(50 * hit / t.points.length + 0.25 * v.flu + 0.25 * v.cor) : 0); };
    });
    scores.push(sc); spStat()[t.id] = { ...(spStat()[t.id] || {}), done: 1, t: Date.now() };
  }
  St.today().steps.speak = 1;
  return Math.round(scores.reduce((a, b) => a + b, 0) / Math.max(1, scores.length));
}

async function examWriting(tok, level, W) {
  const text = await screen(tok, `<div class="card"><div class="tag">Schreiben</div>
      <p><b>${esc(W.de)}</b></p><p class="muted small">${esc(W.ro)}</p>
      <ul>${W.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
      <p class="muted small">${W.words[0]}–${W.words[1]} cuvinte.</p>
      <textarea id="wr" rows="10" placeholder="Scrie aici…" spellcheck="false" autocapitalize="sentences"></textarea>
      <div class="uml">${['ä', 'ö', 'ü', 'ß', 'é', 'Ä', 'Ö', 'Ü'].map((c) => `<button data-c="${c}">${c}</button>`).join('')}</div>
      <div class="muted small" id="wc">0 cuvinte</div></div>
    <button id="go" class="primary wide">Predau textul</button>`, (done) => {
    const ta = $('#wr');
    const upd = () => { $('#wc').textContent = `${ta.value.trim().split(/\s+/).filter(Boolean).length} cuvinte`; };
    ta.oninput = upd;
    $$('.uml button').forEach((b) => b.onclick = () => { const p = ta.selectionStart; ta.value = ta.value.slice(0, p) + b.dataset.c + ta.value.slice(ta.selectionEnd); ta.focus(); ta.selectionStart = ta.selectionEnd = p + 1; upd(); });
    $('#go').onclick = () => done(ta.value.trim());
  });
  const nWords = text.split(/\s+/).filter(Boolean).length;
  if (nWords < 5) return 0;
  if (AI.configured()) {
    try {
      const r = await aiGradeWriting(tok, level, W, text);
      if (r) return r;
    } catch (e) { /* trece la autoevaluare */ }
  }
  return selfGradeWriting(tok, W, text, nWords);
}
const WR_CATS = ['articol/gen', 'caz (Akk/Dat/Gen)', 'ordinea cuvintelor', 'conjugare/verb', 'timp verbal', 'prepoziție', 'ortografie/majuscule', 'vocabular/expresie', 'altele'];
async function aiCorrect(level, W, text) {
  const sys = `Ești examinator Goethe-Zertifikat ${level} și profesor de germană pentru un vorbitor de română. Corectezi exigent, dar corect: nu marchezi ca greșeală variante corecte. Răspunzi DOAR cu JSON valid.`;
  const prompt = `Sarcina: ${W.de}\n${W.points?.length ? `Puncte de atins: ${W.points.join(' | ')}\n` : ''}Lungime cerută: ${W.words[0]}-${W.words[1]} cuvinte.\n\nTextul candidatului:\n"""${text}"""\n\nEvaluează după criteriile Goethe ${level}: îndeplinirea sarcinii, coerență, vocabular, gramatică (fiecare 0–25). Returnează JSON: {"task":0-25,"coherence":0-25,"vocab":0-25,"grammar":0-25,"feedback":"2-4 propoziții în română: ce e bine și ce trebuie îmbunătățit","errors":[{"wrong":"fragmentul greșit exact din text (2-6 cuvinte)","right":"același fragment corectat","rule":"explicație scurtă în română","cat":"una din: ${WR_CATS.join(' | ')}"}],"better":[{"from":"formulare corectă dar simplă din text","to":"formulare mai bună pentru nivelul ${level}"}],"corrected":"textul corectat integral în germană"}. Maxim 10 erori (cele mai importante) și maxim 3 sugestii "better".`;
  const r = AI.parseJSON(await AI.ask(sys, [{ role: 'user', content: prompt }], { json: true, maxTokens: 3000 }));
  const crit = ['task', 'coherence', 'vocab', 'grammar'];
  r.score = Math.max(0, Math.min(100, crit.reduce((n, k) => n + (+r[k] || 0), 0)));
  r.errors = (r.errors || []).filter((e) => e && e.wrong && e.right && e.wrong !== e.right);
  r.better = (r.better || []).filter((b) => b && b.from && b.to);
  // statistici pe categorii de greșeli → „Antrenament țintit”
  for (const cat of WR_CATS.slice(0, -1)) {
    const errs = r.errors.filter((e) => (WR_CATS.includes(e.cat) ? e.cat : 'altele') === cat);
    if (!errs.length) St.recordAttempt('wr:' + cat, true);
    for (const e of errs) St.recordAttempt('wr:' + cat, false, { q: `Corectează: ${e.wrong}`, given: e.wrong, exp: e.right, why: e.rule || '' });
  }
  return r;
}
function correctionHTML(W, r, text) {
  const crit = [['task', 'Sarcina îndeplinită'], ['coherence', 'Coerență'], ['vocab', 'Vocabular'], ['grammar', 'Gramatică']];
  return `<div class="card"><h3>✍️ Rezultat — ${r.score}%</h3>
      ${crit.map(([k, l]) => `<div class="row-line"><span>${l}</span><b>${+r[k] || 0}/25</b></div><div class="bar thin"><i style="width:${4 * (+r[k] || 0)}%"></i></div>`).join('')}
      <p>${esc(r.feedback || '')}</p></div>
    ${r.errors.length ? `<div class="card"><h3>Greșeli (${r.errors.length})</h3>${r.errors.map((e) => `<div class="mist"><div><s>${esc(e.wrong)}</s> → <b class="say" data-say="${esc(e.right)}">${esc(e.right)}</b></div><div class="muted small">${e.cat ? `<span class="tag">${esc(e.cat)}</span> ` : ''}${esc(e.rule || '')}</div></div>`).join('')}
      <p class="muted small">Greșelile intră în „Antrenament țintit”, ca să le exersezi.</p></div>` : '<div class="card"><p>🎉 Nicio greșeală găsită!</p></div>'}
    ${r.better.length ? `<div class="card"><h3>Mai elegant</h3>${r.better.map((b) => `<div class="mist"><div class="muted">${esc(b.from)}</div><div>→ <b>${esc(b.to)}</b></div></div>`).join('')}</div>` : ''}
    ${r.corrected ? `<div class="card"><h3>Textul corectat</h3><p class="pre say" data-say="${esc(r.corrected)}">${esc(r.corrected)}</p><p class="muted small">Atinge textul ca să-l asculți.</p></div>` : ''}
    ${text ? `<details class="card"><summary>Textul tău</summary><p class="pre">${esc(text)}</p></details>` : ''}
    ${W.model ? `<details class="card"><summary>Text model</summary><p class="pre">${esc(W.model)}</p></details>` : ''}`;
}
async function aiGradeWriting(tok, level, W, text) {
  view.innerHTML = '<div class="card center"><div class="big-emoji">⏳</div><p>Profesorul AI corectează textul…</p></div>';
  const r = await aiCorrect(level, W, text);
  await screen(tok, `${correctionHTML(W, r, text)}<button id="go" class="primary wide">Continuă →</button>`, (done) => { $('#go').onclick = () => done(); });
  return r.score;
}

// ---------------------------------------------------------------- SCRIERE
function wrStat(id) { return (St.S().writing || {})[id] || {}; }
function wrSave(id, patch) { if (patch.last !== undefined) St.bonusOnce('wr:' + id, 20, 'text scris'); const all = St.S().writing || (St.S().writing = {}); all[id] = { ...(all[id] || {}), ...patch }; St.save(); }
function writeStepHTML(w) {
  const s = wrStat(w.id);
  return `<button class="step ${s.best !== undefined ? 'done' : ''}" data-wr="${w.id}"><span class="ic">${s.best !== undefined ? '✅' : '✍️'}</span>
    <span class="st"><b>${esc(w.title)}</b><span class="muted">${w.words[0]}–${w.words[1]} cuvinte${s.best !== undefined ? ` · cel mai bun ${s.best}%` : s.draft ? ' · ciornă salvată' : ''}</span></span><span class="chev">›</span></button>`;
}
function WritingList() {
  setTitle('Scriere');
  const nk = !AI.configured();
  view.innerHTML = `${nk ? '<div class="card"><p class="small">ℹ️ Corectarea automată folosește Profesorul AI. Fără cheie API (Setări → Profesor AI) poți scrie și te poți autoevalua cu textul model.</p></div>' : ''}
    <button class="step" id="free"><span class="ic">📝</span><span class="st"><b>Scriere liberă</b><span class="muted">orice text: e-mail real, jurnal, mesaj — corectat de AI</span></span><span class="chev">›</span></button>
    ${LEVEL_ORDER.filter((l) => WRITING.some((w) => w.level === l)).map((l) => `<h3 class="sec">${l}</h3>${WRITING.filter((w) => w.level === l).map(writeStepHTML).join('')}`).join('')}`;
  $('#free').onclick = () => go(FreeWriting);
  $$('[data-wr]').forEach((b) => b.onclick = () => go(WritingTask, b.dataset.wr));
}
WritingList.tab = 'lessons';

function editorHTML(draft) {
  return `<textarea id="wr" rows="10" placeholder="Scrie aici…" spellcheck="false" autocapitalize="sentences">${esc(draft || '')}</textarea>
    <div class="uml">${['ä', 'ö', 'ü', 'ß', 'é', 'Ä', 'Ö', 'Ü', '„', '“'].map((c) => `<button data-c="${c}">${c}</button>`).join('')}</div>
    <div class="muted small" id="wc"></div>`;
}
function bindEditor(words, onDraft) {
  const ta = $('#wr');
  const upd = () => {
    const n = ta.value.trim().split(/\s+/).filter(Boolean).length;
    $('#wc').textContent = `${n} cuvinte${words ? ` (cerut ${words[0]}–${words[1]})` : ''}`;
    $('#wc').className = 'small ' + (words && n >= words[0] && n <= words[1] * 1.2 ? 'okc' : 'muted');
    if (onDraft) onDraft(ta.value);
  };
  ta.oninput = upd; upd();
  $$('.uml button').forEach((b) => b.onclick = () => { const p = ta.selectionStart; ta.value = ta.value.slice(0, p) + b.dataset.c + ta.value.slice(ta.selectionEnd); ta.focus(); ta.selectionStart = ta.selectionEnd = p + 1; upd(); });
  return ta;
}
const nWordsOf = (t) => t.trim().split(/\s+/).filter(Boolean).length;
async function WritingTask(id) {
  const W = WRITE[id]; setTitle(`✍️ ${W.title}`); const tok = navToken;
  for (;;) {
    const st = wrStat(id);
    const act = await screen(tok, `<div class="card"><div class="tag">${W.level} · ${esc(CHAPTER[W.ch]?.title || '')}</div>
        <p><b>${esc(W.de)}</b></p><p class="muted small">${esc(W.ro)}</p>
        <ul>${W.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
        ${editorHTML(st.draft)}</div>
      ${st.last !== undefined ? `<p class="muted small">Ultima evaluare: ${st.last}% · cel mai bun: ${st.best}%</p>` : ''}
      <div class="row"><button id="model" class="ghost">Text model</button><button id="go" class="primary">${AI.configured() ? 'Corectează cu AI' : 'Predau (autoevaluare)'}</button></div>`, (done) => {
      const ta = bindEditor(W.words, (v) => wrSave(id, { draft: v }));
      $('#model').onclick = () => done({ a: 'model' });
      $('#go').onclick = () => { if (nWordsOf(ta.value) < 5) { toast('Scrie măcar câteva propoziții.'); return; } done({ a: 'send', text: ta.value.trim() }); };
    });
    if (act.a === 'model') {
      await screen(tok, `<div class="card"><h3>Text model</h3><p class="pre say" data-say="${esc(W.model)}">${esc(W.model)}</p>
        <p class="muted small">Atinge textul ca să-l asculți. Apoi încearcă să scrii propriul text fără să te uiți.</p></div>
        <button id="go" class="primary wide">Înapoi la text</button>`, (done) => { $('#go').onclick = () => done(); });
      continue;
    }
    if (AI.configured()) {
      try {
        view.innerHTML = '<div class="card center"><div class="big-emoji">⏳</div><p>Profesorul AI corectează textul…</p></div>';
        const r = await aiCorrect(W.level, W, act.text);
        if (tok !== navToken) return;
        wrSave(id, { last: r.score, best: Math.max(r.score, st.best || 0), t: Date.now() });
        St.today().steps.write = 1; St.save();
        const next = await screen(tok, `${correctionHTML(W, r, act.text)}
          <div class="row"><button id="again" class="ghost">Rescriu textul</button><button id="fin" class="primary">Gata</button></div>`, (done) => {
          $('#again').onclick = () => done('again'); $('#fin').onclick = () => done('fin');
        });
        if (next === 'again') continue;
        back(); return;
      } catch (e) {
        if (tok !== navToken) return;
        toast('AI indisponibil: ' + e.message + ' — trec la autoevaluare.');
      }
    }
    const score = await selfGradeWriting(tok, W, act.text, nWordsOf(act.text));
    wrSave(id, { last: score, best: Math.max(score, st.best || 0), t: Date.now() });
    St.today().steps.write = 1; St.save();
    toast(`Autoevaluare: ${score}%`);
    back(); return;
  }
}
WritingTask.tab = 'lessons';

async function FreeWriting() {
  setTitle('📝 Scriere liberă'); const tok = navToken;
  if (!AI.configured()) {
    view.innerHTML = `<div class="card"><p>Scrierea liberă are nevoie de Profesorul AI pentru corectare (nu există text model).</p>
      <p class="muted small">Setări → Profesor AI → cheie API (Claude sau Gemini).</p></div><button id="set" class="primary wide">Deschide Setările</button>`;
    $('#set').onclick = () => go(Settings); return;
  }
  const lv = currentLevel();
  for (;;) {
    const st = St.S().freeDraft || {};
    const act = await screen(tok, `<div class="card"><p class="small">Scrie orice: un e-mail pe care chiar trebuie să-l trimiți, un jurnal al zilei, un mesaj. Profesorul îl corectează pentru nivelul <b>${lv}</b>.</p>
        <label>Tema / scopul (opțional) <input id="topic" type="text" value="${esc(st.topic || '')}" placeholder="ex.: e-mail către proprietar despre încălzire"></label>
        ${editorHTML(st.text)}</div>
      <div class="row"><button id="idea" class="ghost">💡 Dă-mi o temă</button><button id="go" class="primary">Corectează cu AI</button></div>`, (done) => {
      const save = () => { St.S().freeDraft = { topic: $('#topic').value, text: $('#wr').value }; St.save(); };
      const ta = bindEditor(null, save); $('#topic').oninput = save;
      $('#idea').onclick = () => {
        const pool = WRITING.filter((w) => w.level === lv); const w = pool[Math.floor(Math.random() * pool.length)];
        $('#topic').value = w.de; save();
      };
      $('#go').onclick = () => { if (nWordsOf(ta.value) < 5) { toast('Scrie măcar câteva propoziții.'); return; } done({ text: ta.value.trim(), topic: $('#topic').value.trim() }); };
    });
    try {
      view.innerHTML = '<div class="card center"><div class="big-emoji">⏳</div><p>Profesorul AI corectează textul…</p></div>';
      const W = { de: act.topic || 'Freies Schreiben (Thema nach Wahl). Bewerte vor allem Grammatik, Wortschatz und Verständlichkeit.', points: [], words: [20, 400] };
      const r = await aiCorrect(lv, W, act.text);
      if (tok !== navToken) return;
      St.today().steps.write = 1; St.save();
      const next = await screen(tok, `${correctionHTML(W, r, act.text)}
        <div class="row"><button id="again" class="ghost">Scriu din nou</button><button id="fin" class="primary">Gata</button></div>`, (done) => {
        $('#again').onclick = () => done('again'); $('#fin').onclick = () => done('fin');
      });
      if (next === 'again') continue;
      back(); return;
    } catch (e) {
      if (tok !== navToken) return;
      toast('Eroare AI: ' + e.message);
    }
  }
}
FreeWriting.tab = 'lessons';

async function selfGradeWriting(tok, W, text, nWords) {
  const okLen = nWords >= W.words[0] * 0.8;
  return screen(tok, `<div class="card"><h3>✍️ Autoevaluare</h3>
      <p class="muted small">Fără cheie AI nu pot corecta automat. Compară cu textul model și bifează cinstit.</p>
      <h4>Textul tău (${nWords} cuvinte${okLen ? '' : ' — prea scurt'})</h4><p class="pre">${esc(text)}</p>
      <h4>Text model</h4><p class="pre">${esc(W.model)}</p></div>
    <div class="card"><h3>Am atins punctele:</h3>
      ${W.points.map((p, i) => `<label class="chk"><input type="checkbox" class="pt" data-i="${i}"> ${esc(p)}</label>`).join('')}
      <label>Greșeli de gramatică / ortografie <select id="lang"><option value="25">aproape deloc</option><option value="15" selected>câteva</option><option value="5">multe</option></select></label></div>
    <button id="go" class="primary wide">Calculează →</button>`, (done) => {
    $('#go').onclick = () => {
      const pts = $$('.pt').filter((c) => c.checked).length / W.points.length;
      const score = Math.round(pts * 50 + (+$('#lang').value) + (okLen ? 25 : 10));
      done(Math.min(100, score));
    };
  });
}

async function Placement() {
  setTitle('🧭 Test de plasare'); const tok = navToken;
  await screen(tok, `<div class="card"><h2>Test de plasare</h2>
      <p>La fiecare nivel: gramatică, vocabular, un text de citit și unul de ascultat, de la A1 până la C1. Testul se oprește singur când devine prea greu. Fără feedback pe parcurs.</p>
      <p class="muted small">Răspunde sincer — dacă nu știi, apasă „Nu știu”. Nu ghici la întâmplare.</p></div>
    <button id="go" class="primary wide">Încep</button>`, (done) => { $('#go').onclick = () => done(); });
  const res = {};
  for (const lv of LEVEL_ORDER) {
    const mark = (it) => ({ ...it, tag: `Test de plasare · ${lv}`, rule: 'ex:plasare', dunno: true });
    const items = shuffle([...examGrammarItems(lv, 5), ...examVocabItems(lv, 3)]).map(mark);
    let sum = await runSession(tok, items, { label: `🧭 ${lv}`, exam: true });
    // două texte scurte pe care nu le-ai făcut încă: unul de citit, unul de ascultat
    const pool = TEXTS.filter((t) => t.level === lv); const free = pool.filter((t) => !Object.keys(txStat(t.id)).length);
    const [rd, hr] = shuffle(free.length > 1 ? free : pool).slice(0, 2); const qs = (t, ctx) => shuffle(textQuestions(t, ctx)).slice(0, 3).map((it) => mark({ ...it, exam: true, ctxOpen: true }));
    sum = addSum(sum, await runSession(tok, qs(rd, true), { label: `📖 ${lv}`, exam: true }));
    await listenOnce(tok, hr, LEVEL_ORDER.indexOf(lv) < 3 ? 2 : 1, 1, 1);
    sum = addSum(sum, await runSession(tok, qs(hr, false), { label: `🎧 ${lv}`, exam: true }));
    res[lv] = pctOf(sum);
    if (res[lv] < 50) break;
  }
  let reached = null;
  for (const lv of LEVEL_ORDER) { if ((res[lv] ?? 0) >= 60) reached = lv; else break; }
  const order = LEVEL_ORDER;
  const start = !reached ? 'A1' : order[order.indexOf(reached) + 1] || 'C1';
  St.S().placement = { date: Date.now(), res, level: reached || '< A1', start }; St.save();
  await screen(tok, `<div class="card center"><div class="big-emoji">🧭</div>
      <h2>Nivelul tău: ${reached ? reached + ' (stăpânit)' : 'începător'}</h2>
      <p>Îți recomand să lucrezi de la <b>${start}</b>.</p></div>
    <div class="card">${order.filter((l) => res[l] !== undefined).map((l) => `<div class="row-line"><span>${l}</span><b class="${res[l] >= 60 ? 'okc' : 'badc'}">${res[l]}%</b></div><div class="bar thin"><i style="width:${res[l]}%"></i></div>`).join('')}
      <p class="muted small">Un nivel e „stăpânit” de la 60%. Materialele de la nivelurile anterioare rămân accesibile oricând din Capitole.</p></div>
    ${start !== (St.settings().startLevel || 'A1') ? `<button id="set" class="primary wide">Lecțiile și cuvintele noi să înceapă de la ${start}</button>` : ''}
    <button id="fin" class="ghost wide">Gata</button>`, (done) => {
    const b = $('#set'); if (b) b.onclick = () => { St.settings().startLevel = start; St.save(); done(); };
    $('#fin').onclick = () => done();
  });
  back();
}
Placement.tab = 'lessons';

// ---------------------------------------------------------------- CAPCANE RO→DE
function trStat(id) { return (St.S().traps || {})[id] || {}; }
function TrapHub() {
  setTitle('🪤 Capcane RO→DE');
  const ff = trStat('ff');
  view.innerHTML = `<p class="muted small">Greșelile pe care le fac aproape toți vorbitorii de română (și de engleză) când învață germana. Scurt, la obiect, cu exerciții.</p>
    <h3 class="sec">Falși prieteni</h3>
    <button class="step" id="fflist"><span class="ic">🎭</span><span class="st"><b>${FRIENDS.length} falși prieteni</b><span class="muted">Magazin ≠ magazin, Gift ≠ cadou, also ≠ also…</span></span><span class="chev">›</span></button>
    <button class="step ${ff.best !== undefined ? 'done' : ''}" id="ffgo"><span class="ic">${ff.best !== undefined ? '✅' : '🎯'}</span><span class="st"><b>Exersează falșii prieteni</b><span class="muted">12 întrebări aleatorii${ff.best !== undefined ? ` · cel mai bun ${Math.round(ff.best * 100)}%` : ''}</span></span><span class="chev">›</span></button>
    <h3 class="sec">Greșeli tipice</h3>
    ${TRAP_LESSONS.map((l) => { const s = trStat(l.id); return `<button class="step ${s.best !== undefined ? 'done' : ''}" data-tr="${l.id}"><span class="ic">${s.best !== undefined ? '✅' : '🪤'}</span><span class="st"><b>${esc(l.title)}</b><span class="muted">${esc(l.sub)}${s.best !== undefined ? ` · ${Math.round(s.best * 100)}%` : ''}</span></span><span class="chev">›</span></button>`; }).join('')}`;
  $('#fflist').onclick = () => go(FriendsList);
  $('#ffgo').onclick = () => go(FriendsPractice);
  $$('[data-tr]').forEach((b) => b.onclick = () => go(TrapLesson, b.dataset.tr));
}
TrapHub.tab = 'lessons';

function FriendsList() {
  setTitle('🎭 Falși prieteni');
  const card = (f) => `<div class="card ff"><div class="row-line"><b class="say big" data-say="${esc(f.de)}">${esc(f.de)}</b><span class="tag">seamănă cu ${f.src === 'EN' ? 'engleza' : 'româna'}</span></div>
      <div>✅ <b>${esc(f.right)}</b></div>
      <div class="muted">❌ nu „${esc(f.wrong)}” → pentru asta: <b>${esc(f.instead.join(' / '))}</b></div>
      <div class="ex-line say" data-say="${esc(f.ex)}">${esc(f.ex)} <span class="muted">— ${esc(f.exRo)}</span></div></div>`;
  view.innerHTML = `<div class="seg" id="src"><button data-s="all" class="on">Toți</button><button data-s="RO">Ca în română</button><button data-s="EN">Ca în engleză</button></div><div id="fl"></div>
    <button id="go" class="primary wide">🎯 Exersează</button>`;
  const draw = (s) => { $('#fl').innerHTML = FRIENDS.filter((f) => s === 'all' || f.src === s).map(card).join(''); };
  $$('#src button').forEach((b) => b.onclick = () => { $$('#src button').forEach((x) => x.classList.toggle('on', x === b)); draw(b.dataset.s); });
  draw('all');
  $('#go').onclick = () => go(FriendsPractice);
}
FriendsList.tab = 'lessons';

function friendForms(f) {
  const others = shuffle(FRIENDS.filter((x) => x !== f)).slice(0, 2);
  const base = { rule: 'ff', tag: 'Fals prieten', fid: f.de };
  const wrongRo = esc(f.wrong.replace(/ \(.*\)$/, ''));
  return [
    { ...base, t: 'mc', q: `Ce înseamnă <span class="big">${esc(f.de)}</span>?`, opts: [...new Set([f.right, f.wrong, ...others.map((x) => x.right)])], a: [f.right], say: f.de,
      ex: `${f.ex} — ${f.exRo}. „${f.wrong}” = ${f.instead.join(' / ')}.` },
    { ...base, t: 'type', q: `Cum spui în germană <span class="big">„${wrongRo}”</span>?<br><span class="muted small">Atenție: nu „${esc(f.de)}” (= ${esc(f.right)})</span>`,
      a: f.instead, say: f.instead[0], hint: f.instead[0].split(' ').map((w, k) => (k === 0 && /^(der|die|das)$/.test(w) ? w : w[0] + '…')).join(' ') },
    { ...base, t: 'mc', q: `Alege varianta germană pentru <span class="big">„${wrongRo}”</span>`, opts: [...new Set([f.instead[0], f.de, ...others.map((x) => x.instead[0])])], a: [f.instead[0]], say: f.instead[0],
      ex: `„${f.de}” = ${f.right}. ${f.ex} — ${f.exRo}` },
  ];
}
function friendItems(n) {
  return shuffle(FRIENDS).slice(0, n).map((f) => oneOf(friendForms(f)));
}
async function FriendsPractice() {
  setTitle('🎯 Falși prieteni'); const tok = navToken;
  const sum = await runSession(tok, friendItems(12), { label: '🎭 Falși prieteni' });
  const all = St.S().traps || (St.S().traps = {}); const sc = (sum.ok + sum.almost * 0.5) / Math.max(1, sum.total);
  all.ff = { best: Math.max(all.ff?.best || 0, sc), last: sc, t: Date.now() }; St.save();
  await finishWithEnd(tok, sum, { title: 'Falși prieteni' });
}
FriendsPractice.tab = 'lessons';

function TrapLesson(id) {
  const l = TRAP[id];
  setTitle(`🪤 ${l.title}`);
  view.innerHTML = `<div class="lesson">${l.sections.map((s) => `<section class="card"><h2>${s.h}</h2>${s.html}</section>`).join('')}</div>
    <div class="sticky"><button id="start" class="primary wide">✍️ Exerciții (${nOf(l.exercises.length, TRAP_N)})</button></div>`;
  $$('.lesson ul.ex li, .lesson .say').forEach((li) => { li.classList.add('tap'); li.onclick = () => say(li.dataset.say || li.textContent.split(' — ')[0]); });
  $('#start').onclick = () => go(TrapEx, id);
}
TrapLesson.tab = 'lessons';
async function TrapEx(id) {
  const l = TRAP[id]; setTitle(`Exerciții · ${l.title}`); const tok = navToken;
  const sum = await runSession(tok, Gen.pickFresh(l.exercises, TRAP_N, { ordered: true }).map((e) => ({ ...e, tag: l.title })), { label: '🪤 ' + l.title });
  const all = St.S().traps || (St.S().traps = {}); const sc = (sum.ok + sum.almost * 0.5) / Math.max(1, sum.total);
  all[id] = { best: Math.max(all[id]?.best || 0, sc), last: sc, t: Date.now() }; St.save();
  await finishWithEnd(tok, sum, { title: l.title });
}
TrapEx.tab = 'lessons';


// ---------------------------------------------------------------- CULTURĂ DE / AT / CH
function cuStat(id) { return (St.S().culture || {})[id] || {}; }
function cuSave(id, sc) { const all = St.S().culture || (St.S().culture = {}); all[id] = { best: Math.max(all[id]?.best || 0, sc), last: sc, t: Date.now() }; St.save(); }
function CultureHub() {
  setTitle('🇩🇪🇦🇹🇨🇭 Cultură');
  const rg = cuStat('rg');
  view.innerHTML = `<p class="muted small">Ce trebuie să știi ca să trăiești și să lucrezi în Germania, Austria sau Elveția — plus diferențele de vocabular între cele trei țări.</p>
    <h3 class="sec">Germană, austriacă, elvețiană</h3>
    <button class="step" id="rglist"><span class="ic">🗺️</span><span class="st"><b>${REGIONAL.length} cuvinte regionale</b><span class="muted">Tomate · Paradeiser · Tomate, Fahrrad · Velo…</span></span><span class="chev">›</span></button>
    <button class="step ${rg.best !== undefined ? 'done' : ''}" id="rggo"><span class="ic">${rg.best !== undefined ? '✅' : '🎯'}</span><span class="st"><b>Quiz: unde se spune așa?</b><span class="muted">10 întrebări${rg.best !== undefined ? ` · cel mai bun ${Math.round(rg.best * 100)}%` : ''}</span></span><span class="chev">›</span></button>
    <h3 class="sec">Teme</h3>
    ${CULTURE.map((c) => { const s = cuStat(c.id); return `<button class="step ${s.best !== undefined ? 'done' : ''}" data-cu="${c.id}"><span class="ic">${s.best !== undefined ? '✅' : c.flag}</span><span class="st"><b>${esc(c.title)}</b><span class="muted">${esc(c.sub)}${s.best !== undefined ? ` · ${Math.round(s.best * 100)}%` : ''}</span></span><span class="chev">›</span></button>`; }).join('')}`;
  $('#rglist').onclick = () => go(RegionalList);
  $('#rggo').onclick = () => go(RegionalQuiz);
  $$('[data-cu]').forEach((b) => b.onclick = () => go(CultureTopic, b.dataset.cu));
}
CultureHub.tab = 'lessons';

function RegionalList() {
  setTitle('🗺️ DE · AT · CH');
  const cell = (flag, w, diff) => `<div class="rgc say ${diff ? 'diff' : ''}" data-say="${esc(w)}"><span>${flag}</span> ${esc(w)}</div>`;
  view.innerHTML = `<div class="card">${REGIONAL.map((r) => `<div class="rgrow"><div class="muted small">${esc(r.ro)}</div>
      <div class="rgcells">${cell('🇩🇪', r.de, false)}${cell('🇦🇹', r.at, r.at !== r.de)}${cell('🇨🇭', r.ch, r.ch !== r.de)}</div></div>`).join('')}
    <p class="muted small">Cu albastru: diferit de germana din Germania. Atinge un cuvânt ca să-l auzi. Pentru examene (Goethe, telc) toate variantele standard sunt corecte.</p></div>
    <button id="go" class="primary wide">🎯 Quiz</button>`;
  $('#go').onclick = () => go(RegionalQuiz);
}
RegionalList.tab = 'lessons';

const COUNTRY = { de: 'Germania', at: 'Austria', ch: 'Elveția' };
function regionalForms(r) {
  return ['at', 'ch'].filter((k) => r[k] !== r.de).flatMap((k) => {
    const oth = shuffle(REGIONAL.filter((x) => x !== r)).slice(0, 2);
    const base = { t: 'mc', rule: 'rg', tag: 'DE · AT · CH', rid: r.ro, say: r[k] };
    return [
      { ...base, q: `Cum se spune <b>${esc(r.ro)}</b> în <b>${COUNTRY[k]}</b>?`, opts: [...new Set([r[k], r.de, ...oth.map((x) => (x[k] !== x.de ? x[k] : x.at))])], a: [r[k]],
        ex: `🇩🇪 ${r.de} · 🇦🇹 ${r.at} · 🇨🇭 ${r.ch}` },
      { ...base, q: `<span class="big">${esc(r[k])}</span><br>Ce înseamnă în germana din Germania?`, opts: [...new Set([r.de, ...oth.map((x) => x.de)])], a: [r.de],
        ex: `${r[k]} (${COUNTRY[k]}) = ${r.de} = ${r.ro}` },
    ];
  });
}
function regionalItems(n) {
  return shuffle(REGIONAL).map(regionalForms).filter((x) => x.length).slice(0, n).map(oneOf);
}
async function RegionalQuiz() {
  setTitle('🎯 DE · AT · CH'); const tok = navToken;
  const sum = await runSession(tok, regionalItems(10), { label: '🗺️ Cuvinte regionale' });
  cuSave('rg', (sum.ok + sum.almost * 0.5) / Math.max(1, sum.total));
  await finishWithEnd(tok, sum, { title: 'Cuvinte regionale' });
}
RegionalQuiz.tab = 'lessons';

function CultureTopic(id) {
  const c = CULT[id];
  setTitle(`${c.flag} ${c.title}`);
  view.innerHTML = `<div class="lesson">${c.sections.map((s) => `<section class="card"><h2>${s.h}</h2>${s.html}</section>`).join('')}</div>
    <div class="sticky"><button id="start" class="primary wide">🎯 Quiz (${nOf(c.quiz.length, QUIZ_N)})</button></div>`;
  $$('.lesson ul.ex li, .lesson .say').forEach((li) => { li.classList.add('tap'); li.onclick = () => say(li.dataset.say || li.textContent.split(' — ')[0]); });
  $('#start').onclick = () => go(CultureQuiz, id);
}
CultureTopic.tab = 'lessons';
async function CultureQuiz(id) {
  const c = CULT[id]; setTitle(`Quiz · ${c.title}`); const tok = navToken;
  const sum = await runSession(tok, Gen.pickFresh(c.quiz, QUIZ_N).map((e) => ({ ...e, tag: c.title })), { label: `${c.flag} ${c.title}` });
  cuSave(id, (sum.ok + sum.almost * 0.5) / Math.max(1, sum.total));
  await finishWithEnd(tok, sum, { title: c.title });
}
CultureQuiz.tab = 'lessons';


// ---------------------------------------------------------------- PRONUNȚIE
function prStat(id) { return (St.S().pron || {})[id] || {}; }
function prSave(id, sc) { const all = St.S().pron || (St.S().pron = {}); all[id] = { best: Math.max(all[id]?.best || 0, sc), last: sc, t: Date.now() }; St.save(); }
function pairItem(p, rule) {
  const k = Math.random() < 0.5 ? 0 : 1; const w = p[k];
  const opts = [`${p[0]} (${p[2]})`, `${p[1]} (${p[3]})`];
  return { t: 'mc', rule, key: `mp|${p[0]}|${p[1]}`, tag: '🎧 Pereche minimală', fixedOrder: true, sayFirst: w, forceSay: true,
    q: `Ce cuvânt auzi?<div class="row playbar"><button class="primary say" data-say="${esc(w)}">▶ Din nou</button><button class="ghost say" data-say="${esc(w)}" data-rate="0.6">🐢 Încet</button></div>`,
    opts, a: [opts[k]], ex: `${p[0]} = ${p[2]} · ${p[1]} = ${p[3]}` };
}
function allPairs() { return PRON.flatMap((l) => l.pairs.map((p) => ({ p, id: l.id }))); }
function pronItems(l) { return [...l.pairs.map((p) => pairItem(p, 'pr:' + l.id)), ...l.exercises.map((e) => ({ ...e, tag: l.title }))]; }
function PronHub() {
  setTitle('🗣️ Pronunție');
  const mp = prStat('mp');
  view.innerHTML = `<p class="muted small">Sunetele grele pentru vorbitorii de română. Atinge orice cuvânt subliniat ca să-l auzi, repetă cu voce tare, apoi testează-ți urechea pe perechi minimale (cuvinte care diferă printr-un singur sunet).</p>
    <button class="step ${mp.best !== undefined ? 'done' : ''}" id="mp"><span class="ic">${mp.best !== undefined ? '✅' : '🎧'}</span><span class="st"><b>Test de auz: ${allPairs().length} perechi minimale</b><span class="muted">15 aleatorii · schon/schön, Staat/Stadt, Haus/aus…${mp.best !== undefined ? ` · cel mai bun ${Math.round(mp.best * 100)}%` : ''}</span></span><span class="chev">›</span></button>
    <h3 class="sec">Lecții</h3>
    ${PRON.map((l) => { const s = prStat(l.id); return `<button class="step ${s.best !== undefined ? 'done' : ''}" data-pr="${l.id}"><span class="ic">${s.best !== undefined ? '✅' : '🗣️'}</span><span class="st"><b>${esc(l.title)}</b><span class="muted">${esc(l.sub)}${s.best !== undefined ? ` · ${Math.round(s.best * 100)}%` : ''}</span></span><span class="chev">›</span></button>`; }).join('')}
    <p class="muted small">Sfat: dacă vocea sună robotic, instalează vocea germană de calitate înaltă din Setări → Voce.</p>`;
  $('#mp').onclick = () => go(PairsPractice);
  $$('[data-pr]').forEach((b) => b.onclick = () => go(PronLesson, b.dataset.pr));
}
PronHub.tab = 'lessons';
function PronLesson(id) {
  const l = PRONL[id];
  setTitle(`🗣️ ${l.title}`);
  view.innerHTML = `<div class="lesson">${l.sections.map((s) => `<section class="card"><h2>${s.h}</h2>${s.html}</section>`).join('')}
      ${l.pairs.length ? `<section class="card"><h2>Acum spune tu</h2><p class="muted small">Alege un cuvânt, ascultă-l, înregistrează-te și vezi dacă telefonul aude cuvântul corect, nu perechea lui.</p>
        <div class="chips" id="prw">${shuffle(l.pairs).slice(0, 4).flat().filter((_, i) => i % 4 < 2).map((w, i) => `<button class="chip ${i ? '' : 'on'}" data-w="${esc(w)}">${esc(w)}</button>`).join('')}</div><div id="vb"></div></section>` : ''}
      ${l.pairs.length ? `<section class="card"><h2>Perechi minimale</h2><div class="pairs">${l.pairs.map((p) => `<div class="pair"><span class="say" data-say="${esc(p[0])}">🔊 ${esc(p[0])}</span><span class="muted small">${esc(p[2])}</span><span class="say" data-say="${esc(p[1])}">🔊 ${esc(p[1])}</span><span class="muted small">${esc(p[3])}</span></div>`).join('')}</div></section>` : ''}</div>
    <div class="sticky"><button id="start" class="primary wide">🎧 Exerciții (${l.pairs.length + l.exercises.length})</button></div>`;
  $$('.lesson ul.ex li, .lesson .say').forEach((li) => { li.classList.add('tap'); li.onclick = () => say(li.dataset.say || li.textContent.split(' — ')[0].replace(/^🔊 /, '')); });
  const chips = $$('#prw .chip');
  chips.forEach((b) => b.onclick = () => { chips.forEach((x) => x.classList.toggle('on', x === b)); micOff(); say(b.dataset.w); voiceBox($('#vb'), { text: b.dataset.w }); });
  if (chips.length) voiceBox($('#vb'), { text: chips[0].dataset.w });
  $('#start').onclick = () => go(PronEx, id);
}
PronLesson.tab = 'lessons';
async function PronEx(id) {
  const l = PRONL[id]; setTitle(`Exerciții · ${l.title}`); const tok = navToken;
  const sum = await runSession(tok, pronItems(l), { label: '🗣️ ' + l.title });
  prSave(id, (sum.ok + sum.almost * 0.5) / Math.max(1, sum.total));
  await finishWithEnd(tok, sum, { title: l.title });
}
PronEx.tab = 'lessons';
async function PairsPractice() {
  setTitle('🎧 Test de auz'); const tok = navToken;
  const sum = await runSession(tok, shuffle(allPairs()).slice(0, 15).map(({ p }) => pairItem(p, 'mp')), { label: '🎧 Perechi minimale' });
  prSave('mp', (sum.ok + sum.almost * 0.5) / Math.max(1, sum.total));
  await finishWithEnd(tok, sum, { title: 'Test de auz' });
}
PairsPractice.tab = 'lessons';


// ---------------------------------------------------------------- GRAMATICĂ: hub, timpuri, verbe neregulate
function lessonStepHTML(l, i) {
  const r = St.S().lessons[l.id]; const acc = St.ruleAcc(l.id);
  return `<button class="step ${r?.done ? 'done' : ''}" data-les="${l.id}">
    <span class="ic">${r?.done ? '✅' : i + 1}</span>
    <span class="st"><b>${esc(l.title)}</b><span class="muted">${r ? `cel mai bun: ${Math.round(r.best * 100)}%` : esc(l.sub || '')}${acc !== null ? ` · stăpânire: ${Math.round(acc * 100)}%` : ''}</span></span>
    <span class="chev">›</span></button>`;
}
function GrammarList(lvArg) {
  setTitle('Gramatică');
  const st = St.settings(); const ls = St.S().lessons;
  const levels = LEVEL_ORDER.filter((l) => LESSONS.some((x) => x.level === l));
  const nl = nextLesson();
  let lv = lvArg || st.gramLevel || nl?.level || levels[0];
  if (lv !== 'all' && !levels.includes(lv)) lv = levels[0];
  const dueG = dueGrammar().length; const ivs = irvStats();
  const ord = orderedLessons();
  view.innerHTML = `
    ${nl ? `<button class="step" id="cont"><span class="ic">▶</span><span class="st"><b>Continuă de unde ai rămas</b><span class="muted">${nl.level} · ${esc(nl.title)}</span></span><span class="chev">›</span></button>` : ''}
    <div class="gtiles">
      <button class="gtile" id="tenses"><span class="big-emoji">⏱️</span><b>Timpurile verbale</b><span class="muted small">reguli de formare · tabele · exerciții</span></button>
      <button class="gtile" id="irv"><span class="big-emoji">🔤</span><b>Verbe neregulate</b><span class="muted small">${ivs.mastered}/${IRREG.length} stăpânite${ivs.due ? ` · ${ivs.due} de repetat` : ''}</span></button>
    </div>
    <button class="step" id="gtabs"><span class="ic">📋</span><span class="st"><b>Tabele de gramatică</b><span class="muted">consultare rapidă: cazuri, adjective, pronume, prepoziții</span></span><span class="chev">›</span></button>
    <button class="step" id="grev"><span class="ic">🧩</span><span class="st"><b>Repetă gramatica</b><span class="muted">${dueG ? `${dueG} exerciții de repetat` : 'nimic de repetat acum'}</span></span><span class="chev">›</span></button>
    <h3 class="sec">Lecții</h3>
    <div class="chips lvchips">${[...levels, 'all'].map((l) => `<button class="chip ${l === lv ? 'on' : ''}" data-lv="${l}">${l === 'all' ? 'Toate' : l}</button>`).join('')}</div>
    ${(lv === 'all' ? levels : [lv]).map((l) => {
      const list = ord.filter((x) => x.level === l);
      const doneN = list.filter((x) => ls[x.id]?.done).length;
      return `<h3 class="sec">${l} — ${esc(LEVELS.find((x) => x.id === l)?.name || '')} <span class="muted small">${doneN}/${list.length}</span></h3>${list.map(lessonStepHTML).join('')}`;
    }).join('')}`;
  if (nl) $('#cont').onclick = () => go(Lesson, nl.id);
  $('#tenses').onclick = () => go(TenseHub);
  $('#irv').onclick = () => go(IrregHub);
  $('#grev').onclick = () => go(GrammarReview);
  $('#gtabs').onclick = () => go(GrammarTables);
  $$('[data-lv]').forEach((b) => b.onclick = () => { st.gramLevel = b.dataset.lv; St.save(); GrammarList(b.dataset.lv); });
  $$('[data-les]').forEach((b) => b.onclick = () => go(Lesson, b.dataset.les));
}
GrammarList.tab = 'lessons';

// ---- timpurile verbale
const PRON_SAY = ['ich', 'du', 'er', 'wir', 'ihr', 'sie'];
const SAMPLE = {
  praesens: ['machen', 'fahren', 'an·fangen'], perfekt: ['machen', 'fahren', 'an·fangen'], praeteritum: ['machen', 'fahren', 'sein'],
  plusquam: ['machen', 'gehen'], futur1: ['machen', 'an·fangen', 'sein'], futur2: ['machen', 'fahren'], konj2: ['sein', 'können', 'kommen'],
  konj2past: ['machen', 'gehen'], konj1: ['sein', 'haben', 'können'], imperativ: ['kommen', 'nehmen', 'an·fangen', 'sein'], passiv: ['bauen', 'schreiben'],
};
const cellJoin = (a) => a.map(esc).join(' / ');
function tenseTableHTML(t) {
  const vs = SAMPLE[t.id].map((id) => C.VERB[id]);
  const head = `<tr><th></th>${vs.map((v) => `<th>${esc(v.inf)}</th>`).join('')}</tr>`;
  if (t.passive) {
    return `<table class="ctab">${head.replace('<th></th>', '<th>es …</th>')}${C.PASSIVE.map(([n, f]) => `<tr><td class="muted">${n}</td>${vs.map((v) => `<td class="say" data-say="es ${esc(f(v))}">${esc(f(v))}</td>`).join('')}</tr>`).join('')}</table>`;
  }
  if (t.imp) {
    return `<table class="ctab">${head}${['du', 'ihr', 'Sie'].map((p, k) => `<tr><td class="muted">${p}</td>${vs.map((v) => { const f = t.fn(v)[k]; return `<td class="say" data-say="${esc(f[0])}!">${cellJoin(f)}!</td>`; }).join('')}</tr>`).join('')}</table>`;
  }
  return `<table class="ctab">${head}${C.PERS.map((p, k) => `<tr><td class="muted">${p}</td>${vs.map((v) => {
    if (t.erOnly && k !== 2 && v.base !== 'sein') return '<td class="muted">—</td>';
    const f = t.fn(v)[k]; return `<td class="say" data-say="${PRON_SAY[k]} ${esc(f[0])}">${cellJoin(f)}</td>`;
  }).join('')}</tr>`).join('')}</table>`;
}
const TROW = [['praesens', 'macht', 'fährt'], ['perfekt'], ['praeteritum'], ['plusquam'], ['futur1'], ['futur2'], ['konj2'], ['konj2past'], ['konj1']];
function TenseHub() {
  setTitle('Timpurile verbale');
  const m = C.VERB.machen, f = C.VERB.fahren;
  const groups = [...new Set(C.TENSES.map((t) => t.group))];
  view.innerHTML = `<div class="card"><h3>Imaginea de ansamblu</h3>
      <p class="muted small">Același verb (er/sie/es) în toate timpurile. Atinge o formă ca s-o auzi.</p>
      <table class="ctab"><tr><th>Timp</th><th>machen</th><th>fahren</th></tr>
      ${TROW.map(([id]) => { const t = C.TENSE[id]; return `<tr data-t="${id}" class="trow"><td><b>${t.name}</b><br><span class="muted small">${t.ro}</span></td>${[m, f].map((v) => `<td class="say" data-say="er ${esc(t.fn(v)[2][0])}">${esc(t.fn(v)[2][0])}</td>`).join('')}</tr>`; }).join('')}
      </table>
      <div class="tip"><b>Ce folosești de fapt:</b> în vorbire — <b>Präsens</b>, <b>Perfekt</b> (trecut) și <b>würde/hätte/wäre</b>; în scris se adaugă <b>Präteritum</b>, <b>pasivul</b> și <b>Konjunktiv I</b> (știri). Futur II și Plusquamperfekt sunt rare.</div>
    </div>
    <button class="primary wide" id="mix">🎯 Exersează toate timpurile (amestec)</button>
    ${groups.map((g) => `<h3 class="sec">${g}</h3>${C.TENSES.filter((t) => t.group === g).map((t) => {
      const acc = St.ruleAcc('tp:' + t.id);
      return `<button class="step" data-tense="${t.id}"><span class="ic">${t.level}</span><span class="st"><b>${t.name} <span class="muted">· ${t.ro}</span></b><span class="muted">${t.form.replace(/<[^>]+>/g, '')}${acc !== null ? ` · stăpânire ${Math.round(acc * 100)}%` : ''}</span></span><span class="chev">›</span></button>`;
    }).join('')}`).join('')}`;
  $$('[data-tense]').forEach((b) => b.onclick = () => go(TenseView, b.dataset.tense));
  $$('.trow td:first-child').forEach((td) => td.onclick = () => go(TenseView, td.parentElement.dataset.t));
  bindSay();
  $('#mix').onclick = () => go(TensePractice, 'mix');
}
TenseHub.tab = 'lessons';
function bindSay() { $$('.say').forEach((el) => { el.classList.add('tap'); el.onclick = (e) => { e.stopPropagation(); say(el.dataset.say || el.textContent); }; }); }
function TenseView(id) {
  const t = C.TENSE[id]; setTitle(`${t.name} · ${t.ro}`);
  const les = t.lessons.filter((l) => LESSON[l]);
  view.innerHTML = `<div class="lesson">
      <section class="card"><div class="tag">${t.level} · ${esc(t.group)}</div><h2>${t.name}</h2><h4>Când îl folosești</h4><p>${t.use}</p>
        <h4>Cum se formează</h4><div class="formula">${t.form}</div></section>
      <section class="card"><h2>Tabel</h2>${tenseTableHTML(t)}<p class="muted small">Atinge o formă ca s-o auzi.</p></section>
      <section class="card"><h2>Atenție</h2><ul>${t.notes.map((n) => `<li>${n}</li>`).join('')}</ul>
        <p><b>Cuvinte-semnal:</b> <i>${esc(t.signal)}</i></p></section>
      ${les.length ? `<section class="card"><h2>Lecții legate</h2>${les.map((l) => `<button class="step" data-les="${l}"><span class="ic">📘</span><span class="st"><b>${esc(LESSON[l].title)}</b><span class="muted">${LESSON[l].level} · ${esc(LESSON[l].sub || '')}</span></span><span class="chev">›</span></button>`).join('')}</section>` : ''}
    </div>
    <div class="sticky"><button id="start" class="primary wide">✍️ Exersează ${t.name}</button></div>`;
  bindSay();
  $$('[data-les]').forEach((b) => b.onclick = () => go(Lesson, b.dataset.les));
  $('#start').onclick = () => go(TensePractice, id);
}
TenseView.tab = 'lessons';

function tenseItem(t, v, k) {
  const tag = `${t.name}`;
  if (t.passive) {
    const [n, f] = C.PASSIVE[Math.floor(Math.random() * C.PASSIVE.length)];
    const a = f(v);
    return { t: 'type', rule: 'tp:passiv', tag, q: `Pasiv · <b>${n}</b> · <b>${esc(v.inf)}</b> <span class="muted">(${esc(v.ro)})</span><br><span class="big">es _____</span>`, a: [a], say: `es ${a}`,
      ex: C.PASSIVE.map(([nn, ff]) => `${nn}: ${ff(v)}`).join(' · ') };
  }
  const forms = t.fn(v);
  if (t.imp) {
    k = k % 3; const p = ['du', 'ihr', 'Sie'][k];
    return { t: 'type', rule: 'tp:' + t.id, tag, q: `Imperativ · <b>${esc(v.inf)}</b> <span class="muted">(${esc(v.ro)})</span><br><span class="big">(${p}) _____ !</span>`, a: forms[k], say: forms[k][0] + '!',
      ex: `du: ${forms[0][0]}! · ihr: ${forms[1][0]}! · Sie: ${forms[2][0]}!` };
  }
  if (t.erOnly || C.isImpers(v)) k = 2;
  const pl = k === 2 ? ['er', 'sie', 'es'][Math.floor(Math.random() * 3)] : k === 5 ? (Math.random() < 0.5 ? 'sie (ei)' : 'Sie (dvs.)') : C.PERS[k];
  return {
    t: 'type', rule: 'tp:' + t.id, tag,
    q: `${t.name} · <b>${esc(v.inf)}</b> <span class="muted">(${esc(v.ro)})</span><br><span class="big">${pl} _____</span>`,
    a: forms[k], say: `${pl.split(' ')[0]} ${forms[k][0]}`,
    ex: `${t.name} = ${t.form.replace(/<[^>]+>/g, '')} — ${C.PERS.map((p, i) => ((t.erOnly && i !== 2) ? '' : `${p} ${forms[i][0]}`)).filter(Boolean).join(', ')}`,
  };
}
function tenseItems(id, n) {
  const maxL = LEVEL_ORDER[Math.max(LEVEL_ORDER.indexOf(currentLevel()), 1)];
  const ts = id === 'mix' ? C.TENSES.filter((t) => LEVEL_ORDER.indexOf(t.level) <= LEVEL_ORDER.indexOf(maxL) || t.level === 'B1') : [C.TENSE[id]];
  const out = [];
  for (let i = 0; i < n; i++) {
    const t = ts[i % ts.length];
    const pool = C.poolFor(t, LEVEL_ORDER[Math.max(LEVEL_ORDER.indexOf(maxL), LEVEL_ORDER.indexOf(t.level))]);
    out.push(tenseItem(t, pool[Math.floor(Math.random() * pool.length)], Math.floor(Math.random() * 6)));
  }
  return shuffle(out);
}
async function TensePractice(id) {
  const t = C.TENSE[id]; setTitle(t ? `✍️ ${t.name}` : '✍️ Toate timpurile');
  const tok = navToken;
  const sum = await runSession(tok, tenseItems(id, id === 'mix' ? 18 : 14), { label: t ? t.name : 'Timpuri' });
  await finishWithEnd(tok, sum, { title: t ? `${t.name} exersat` : 'Timpuri exersate', note: 'Greșelile revin la „Antrenament țintit”.' });
}
TensePractice.tab = 'lessons';

// ---- verbe neregulate
const IRV_DAYS = [0, 1, 3, 7, 16, 35];
function irv() { return St.S().irv || (St.S().irv = {}); }
function irvStats() {
  const s = irv(); const now = Date.now();
  return { mastered: C.IRREG.filter((v) => (s[v.id]?.b || 0) >= 3).length, due: C.IRREG.filter((v) => s[v.id] && s[v.id].due <= now).length,
    seen: C.IRREG.filter((v) => s[v.id]).length };
}
function irvDot(v) {
  const r = irv()[v.id];
  return !r ? '<span class="dot d0" title="nou"></span>' : r.b >= 3 ? '<span class="dot d3" title="stăpânit"></span>' : r.b >= 1 ? '<span class="dot d2"></span>' : '<span class="dot d1"></span>';
}
const irvLine = (v) => `${v.inf} – ${v.er} – ${v.prt} – ${v.perf}`;
function regEr(v) { const s = v.base.replace(/e?n$/, ''); return s + (/[td]$/.test(s) ? 'et' : 't'); }
function irvRowHTML(v) {
  return `<div class="vrow say" data-say="${esc(irvLine(v))}">
    <div class="vinf"><b>${irvDot(v)}${esc(v.inf)}</b><span class="muted small">${esc(v.ro)}</span></div>
    <div>${esc(v.er)}</div><div><b>${esc(v.prt)}</b></div><div><b>${esc(v.perf)}</b></div></div>`;
}
function IrregHub(opt = {}) {
  setTitle('Verbe neregulate');
  const st = St.settings();
  const lv = opt.lv || st.irvLevel || 'all'; const mode = opt.mode || st.irvMode || 'grp'; const qs = (opt.q || '').trim().toLowerCase();
  const pool = C.IRREG.filter((v) => (lv === 'all' || v.level === lv) && (!qs || (v.inf + ' ' + v.ro + ' ' + v.prt + ' ' + v.perf).toLowerCase().includes(qs)));
  const s = irvStats();
  const head = '<div class="vrow vhead"><div>Infinitiv</div><div>Prezent</div><div>Präteritum</div><div>Perfekt</div></div>';
  const body = mode === 'az'
    ? `<div class="vtab">${head}${pool.slice().sort((a, b) => a.inf.localeCompare(b.inf, 'de')).map(irvRowHTML).join('')}</div>`
    : C.GROUPS.map((g) => {
      const vs = pool.filter((v) => v.group === g.id); if (!vs.length) return '';
      return `<div class="card vgrp"><div class="row"><h3>${esc(g.title)}</h3><button class="ghost small" data-grp="${g.id}">Exersează</button></div>
        <p class="muted small"><b>${esc(g.pat)}</b> — ${esc(g.tip)}</p><div class="vtab">${head}${vs.map(irvRowHTML).join('')}</div></div>`;
    }).join('');
  view.innerHTML = `<div class="card"><p class="small">Pentru fiecare verb tare înveți <b>3 forme</b>: <b>Präteritum</b>, <b>Partizip II cu hat/ist</b> și — dacă se schimbă vocala — prezentul la <b>er</b>. Învățate pe <b>grupuri cu același tipar</b> (ei–ie–ie, i–a–u…) se rețin mult mai ușor.</p>
      <p class="muted small">${C.IRREG.length} verbe · <span class="dot d3"></span> ${s.mastered} stăpânite · ${s.seen - s.mastered} în lucru · ${C.IRREG.length - s.seen} noi${s.due ? ` · <b>${s.due} de repetat azi</b>` : ''}</p>
      <button class="primary wide" id="prac">▶ Exersează ${s.due ? '(repetare + verbe noi)' : '(10 verbe)'}</button></div>
    <div class="chips lvchips">${['A1', 'A2', 'B1', 'B2', 'all'].map((l) => `<button class="chip ${l === lv ? 'on' : ''}" data-lv="${l}">${l === 'all' ? 'Toate' : l}</button>`).join('')}</div>
    <div class="chips"><button class="chip ${mode === 'grp' ? 'on' : ''}" data-mode="grp">Pe grupuri</button><button class="chip ${mode === 'az' ? 'on' : ''}" data-mode="az">Alfabetic A–Z</button></div>
    <input id="vq" type="search" placeholder="Caută verb (germană sau română)…" value="${esc(opt.q || '')}" autocapitalize="off" spellcheck="false">
    ${pool.length ? body : '<div class="card muted">Niciun verb găsit.</div>'}
    <p class="muted small">Atinge un rând ca să auzi toate formele.</p>`;
  bindSay();
  $('#prac').onclick = () => go(IrregPractice, { lv });
  $$('[data-grp]').forEach((b) => b.onclick = (e) => { e.stopPropagation(); go(IrregPractice, { lv, group: b.dataset.grp }); });
  $$('[data-lv]').forEach((b) => b.onclick = () => { st.irvLevel = b.dataset.lv; St.save(); IrregHub({ ...opt, lv: b.dataset.lv }); });
  $$('[data-mode]').forEach((b) => b.onclick = () => { st.irvMode = b.dataset.mode; St.save(); IrregHub({ ...opt, mode: b.dataset.mode }); });
  const q = $('#vq'); let tm;
  q.oninput = () => { clearTimeout(tm); tm = setTimeout(() => { IrregHub({ ...opt, q: q.value }); const n = $('#vq'); n.focus(); n.selectionStart = n.selectionEnd = n.value.length; }, 250); };
}
IrregHub.tab = 'lessons';
function irvItems(v) {
  const base = { t: 'type', rule: 'iv', vid: v.id, ex: irvLine(v) };
  const it = [];
  if (v.er.split(' ')[0] !== regEr(v) && v.group !== 'mod' && !['sein', 'haben', 'werden', 'wissen'].includes(v.base)) {
    it.push({ ...base, tag: 'Prezent', q: `Prezent · <b>${esc(v.inf)}</b> <span class="muted">(${esc(v.ro)})</span><br><span class="big">er _____</span>`, a: [v.er], say: `er ${v.er}` });
  }
  it.push({ ...base, tag: 'Präteritum', q: `Präteritum · <b>${esc(v.inf)}</b> <span class="muted">(${esc(v.ro)})</span><br><span class="big">er _____</span>`, a: [v.prt], say: `er ${v.prt}` });
  it.push({ ...base, tag: 'Perfekt', q: `Perfekt · <b>${esc(v.inf)}</b> <span class="muted">(${esc(v.ro)})</span><br><span class="big">er _____</span><br><span class="muted small">cu hat sau ist</span>`, a: [v.perf], say: `er ${v.perf}` });
  return it;
}
// + invers: de la forma de trecut înapoi la infinitiv
function irvForms(v) {
  const base = { t: 'type', rule: 'iv', vid: v.id, ex: irvLine(v), tag: 'Infinitiv', a: [v.inf], say: v.inf };
  return [...irvItems(v),
    { ...base, q: `Care e infinitivul? <span class="muted">(${esc(v.ro)})</span><br><span class="big">er ${esc(v.prt)} → _____</span>` },
    { ...base, q: `Care e infinitivul? <span class="muted">(${esc(v.ro)})</span><br><span class="big">er ${esc(v.perf)} → _____</span>` }];
}
function pickIrv(f, n) {
  const s = irv(); const now = Date.now();
  const pool = C.IRREG.filter((v) => (!f.lv || f.lv === 'all' || v.level === f.lv) && (!f.group || v.group === f.group));
  const due = pool.filter((v) => s[v.id] && s[v.id].due <= now).sort((a, b) => s[a.id].b - s[b.id].b);
  const fresh = pool.filter((v) => !s[v.id]).sort((a, b) => LEVEL_ORDER.indexOf(a.level) - LEVEL_ORDER.indexOf(b.level));
  const rest = shuffle(pool.filter((v) => s[v.id] && s[v.id].due > now)).sort((a, b) => s[a.id].b - s[b.id].b);
  const out = [...due.slice(0, n)];
  for (const v of [...fresh, ...rest]) { if (out.length >= n) break; if (!out.includes(v)) out.push(v); }
  return out;
}
async function IrregPractice(f = {}) {
  setTitle(f.group ? `🔤 ${C.GROUPS.find((g) => g.id === f.group).title}` : '🔤 Verbe neregulate');
  const tok = navToken;
  const verbs = pickIrv(f, f.group ? 12 : 10);
  if (!verbs.length) { view.innerHTML = '<div class="card muted">Niciun verb pentru acest filtru.</div>'; return; }
  const res = {};
  const sum = await runSession(tok, verbs.flatMap(irvItems), {
    label: 'Verbe',
    onFirst: (it, r) => { res[it.vid] = (res[it.vid] ?? true) && r !== 'wrong'; },
  });
  const s = irv(); const now = Date.now();
  for (const v of verbs) {
    const r = s[v.id] || { b: 0 }; const ok = res[v.id] !== false;
    r.b = ok ? Math.min(IRV_DAYS.length - 1, (s[v.id] ? r.b + 1 : 2)) : 0;
    r.due = now + IRV_DAYS[r.b] * 864e5 - 36e5; r.t = now; s[v.id] = r;
  }
  St.today().steps.irv = 1; St.save();
  const bad = verbs.filter((v) => res[v.id] === false);
  await finishWithEnd(tok, sum, { title: 'Verbe neregulate', note: bad.length ? `De revăzut: ${bad.map((v) => irvLine(v)).join(' · ')}` : 'Toate verbele corecte — revin la intervale tot mai mari. 🎉' });
}
IrregPractice.tab = 'lessons';


// câte exerciții intră într-o sesiune; restul rămân pentru data viitoare și pentru variante
const LESSON_N = 12, TRAP_N = 8, QUIZ_N = 6;
const nOf = (total, n) => (total > n ? `${n} din ${total}` : total);
function Lesson(id) {
  const l = LESSON[id];
  setTitle(`${l.level} · ${l.title}`);
  view.innerHTML = `
    <div class="lesson">
      ${l.sections.map((s) => `<section class="card"><h2>${s.h}</h2>${s.html}</section>`).join('')}
    </div>
    <div class="sticky"><button id="start" class="primary wide">✍️ Exerciții (${nOf(l.exercises.length, LESSON_N)})</button></div>`;
  $$('.lesson ul.ex li, .lesson .say').forEach((li) => {
    li.classList.add('tap');
    li.onclick = () => say(li.dataset.say || li.textContent.split(' — ')[0]);
  });
  $('#start').onclick = () => go(LessonEx, id);
}

async function LessonEx(id) {
  const l = LESSON[id];
  setTitle(`Exerciții · ${l.title}`);
  const tok = navToken;
  const items = Gen.pickFresh(l.exercises, LESSON_N, { ordered: true }).map((e) => ({ ...e }));
  const sum = await runSession(tok, items, {
    label: l.title,
    onFirst: (it, res) => St.setCard(it.id, schedule(St.card(it.id), grade(res))),
  });
  const score = (sum.ok + sum.almost * 0.5) / Math.max(1, sum.total);
  const prev = St.S().lessons[id] || {};
  St.S().lessons[id] = { best: Math.max(prev.best || 0, score), last: score, done: prev.done || score >= 0.7, t: Date.now() };
  if (score >= 0.7) St.bonusOnce('les:' + id, score >= 0.9 ? 25 : 15, 'lecție terminată');
  St.today().steps.lesson = id;
  St.save();
  const ch = CHAPTERS.find((c) => c.lessons.includes(id));
  const nl = ch?.lessons.find((x) => LESSON[x] && !St.S().lessons[x]?.done);
  await finishWithEnd(tok, sum, {
    title: l.title,
    cmp: Pr.compareScore(score, prev.last, prev.best),
    next: score < 0.7 ? { label: '📘 Recitește teoria' }
      : nl ? { label: `Lecția următoare: ${LESSON[nl].title} ›`, fn: Lesson, args: [nl], from: Lesson }
        : ch && !chPassed(ch) ? { label: '🏁 Testul de capitol ›', fn: ChapterTest, args: [ch.id], from: Lesson } : null,
    note: score >= 0.7 ? 'Lecție trecută! Exercițiile vor reveni la „Repetă gramatica”, ca regula să se fixeze.' : 'Sub 70% — recitește teoria și refă exercițiile. Greșelile revin la antrenamentul țintit.',
  });
}

async function GrammarReview() {
  setTitle('Repetă gramatica');
  const tok = navToken;
  const ids = shuffle(dueGrammar()).slice(0, 40);
  if (!ids.length) {
    view.innerHTML = `<div class="card center"><div class="big-emoji">🎉</div><p>Nimic de repetat acum.</p><p class="muted">Exercițiile din lecțiile făcute revin aici, la intervale tot mai mari.</p></div>`;
    return;
  }
  const sum = await runSession(tok, ids.map((id) => ({ ...GITEM[id], tag: ruleTitle(GITEM[id].rule) })), {
    label: 'Gramatică',
    onFirst: (it, res) => St.setCard(it.id, schedule(St.card(it.id), grade(res))),
  });
  St.today().rev += sum.total;
  await finishWithEnd(tok, sum, { title: 'Gramatică repetată' });
}

// ---------------------------------------------------------------- MOTOR ADAPTIV
function weakRules() {
  return Object.entries(St.S().rules)
    .filter(([rule, r]) => r.hist.length >= 3 && rule !== 'ai')
    .map(([rule, r]) => ({ rule, acc: r.hist.reduce((a, b) => a + b, 0) / r.hist.length, n: r.n }))
    .filter((x) => x.acc < 0.85)
    .sort((a, b) => a.acc - b.acc);
}
function leechWords() {
  const c = St.S().cards;
  return Gen.learnedWords().filter((w) => c[w.id] && !c[w.id].known && ((c[w.id].lapses || 0) >= 2 || (c[w.id].reps && c[w.id].ivl === 0)));
}
function itemsForRule(rule, n) {
  if (LESSON[rule]) return Gen.pickFresh(LESSON[rule].exercises, n).map((e) => ({ ...e, tag: ruleTitle(rule) }));
  if (rule === 'gen-art') return Gen.articleItems(n);
  if (rule === 'gen-pl') return Gen.pluralItems(n);
  if (rule === 'gen-conj') return Gen.conjItems(n, unlockedLevels());
  if (rule === 'vocab') return shuffle(leechWords()).slice(0, n).map((w) => Gen.vocabTypingItem(w));
  if (rule.startsWith('tx:') && TEXT[rule.slice(3)]) return textQuestions(TEXT[rule.slice(3)], true).slice(0, n);
  if (rule === 'ff') return friendItems(n);
  if (rule === 'rg') return regionalItems(n);
  if (rule === 'mp') return shuffle(allPairs()).slice(0, n).map(({ p }) => pairItem(p, 'mp'));
  if (rule.startsWith('pr:') && PRONL[rule.slice(3)]) return shuffle(pronItems(PRONL[rule.slice(3)])).slice(0, n);
  if (rule.startsWith('cu:') && CULT[rule.slice(3)]) return Gen.pickFresh(CULT[rule.slice(3)].quiz, n).map((e) => ({ ...e, tag: ruleTitle(rule) }));
  if (rule.startsWith('tr:') && TRAP[rule.slice(3)]) return Gen.pickFresh(TRAP[rule.slice(3)].exercises, n).map((e) => ({ ...e, tag: ruleTitle(rule) }));
  if (rule.startsWith('wr:') || rule.startsWith('sp:')) return mistakeItems((r) => r === rule, n);
  if (rule === 'iv') { const s = irv(); return shuffle(C.IRREG.filter((v) => s[v.id] && s[v.id].b <= 1)).slice(0, Math.ceil(n / 2)).flatMap(irvItems).slice(0, n); }
  if (rule.startsWith('tp:') && (C.TENSE[rule.slice(3)])) return tenseItems(rule.slice(3), n);
  if (rule.startsWith('dc:') && TEXT[rule.slice(3)]) {
    const it = mistakeItems((r) => r === rule, n);
    return it.length ? it : shuffle(TEXT[rule.slice(3)].dict).slice(0, n).map((x) => dictItem(TEXT[rule.slice(3)], x, ruleTitle(rule)));
  }
  return [];
}

function markMistake(it, res) {
  for (const m of St.S().mistakes) if (m.rule === it.rule && m.exp === it.a[0]) m.fixed = res === 'wrong' ? 0 : (m.fixed || 0) + 1;
}
// greșeli concrete din scriere (corectate de AI) și din dictare, încă nereparate
function openMistakes(match) {
  const seen = new Set();
  return St.S().mistakes.filter((m) => match(m.rule) && m.exp && (m.fixed || 0) < 2 && !seen.has(m.rule + m.exp) && seen.add(m.rule + m.exp));
}
function mistakeItems(match, n) {
  return openMistakes(match).slice(0, n).map((m) => {
    if (m.rule.startsWith('dc:') && TEXT[m.rule.slice(3)]) return { ...dictItem(TEXT[m.rule.slice(3)], m.exp, ruleTitle(m.rule)), mk: m.t };
    return { t: 'type', rule: m.rule, tag: ruleTitle(m.rule), mk: m.t, q: `Corectează greșeala din textul tău:<br><span class="big">${esc(m.given)}</span>`, a: [m.exp], say: m.exp, ex: m.why || '' };
  });
}
async function Targeted(onlyRule) {
  setTitle('Antrenament țintit');
  const tok = navToken;
  let items = [];
  const weak = onlyRule ? [{ rule: onlyRule }] : weakRules().slice(0, 3);
  for (const w of weak) items.push(...itemsForRule(w.rule, onlyRule ? 12 : 6));
  const wrM = onlyRule ? [] : mistakeItems((r) => r.startsWith('wr:') || r.startsWith('sp:'), 5);
  const dcM = onlyRule ? [] : mistakeItems((r) => r.startsWith('dc:'), 4);
  items.push(...wrM, ...dcM);
  if (!onlyRule) {
    items.push(...shuffle(leechWords()).slice(0, 6).map((w) => Gen.vocabTypingItem(w)));
    const done = LESSONS.filter((l) => St.S().lessons[l.id]?.done);
    const fill = [...Gen.articleItems(4), ...Gen.conjItems(4, unlockedLevels()), ...Gen.pluralItems(3),
      ...shuffle(done.flatMap((l) => l.exercises)).slice(0, 6).map((e) => ({ ...e, tag: ruleTitle(e.rule) }))];
    items.push(...shuffle(fill).slice(0, Math.max(0, 22 - items.length)));
  }
  const seen = new Set();
  items = shuffle(items.filter((it) => { const k = it.id || it.q; if (seen.has(k)) return false; seen.add(k); return true; }));
  if (!items.length) {
    view.innerHTML = '<div class="card center"><p>Încă nu am destule date. Fă câteva lecții și cuvinte noi — apoi antrenamentul se adaptează la greșelile tale.</p></div>';
    return;
  }
  const intro = (weak.length ? `Lucrăm pe: <b>${weak.map((w) => esc(ruleTitle(w.rule))).join('</b>, <b>')}</b>` : 'Exerciții mixte din ce ai învățat.')
    + (wrM.length || dcM.length ? `<br>Plus greșelile tale: ${[wrM.length ? `✍️ ${wrM.length} din scriere` : '', dcM.length ? `🎧 ${dcM.length} din dictare` : ''].filter(Boolean).join(', ')}.` : '');
  await screen(tok, `<div class="card"><h2>🎯 Antrenament țintit</h2><p>${intro}</p><p class="muted">${items.length} exerciții, alese după greșelile tale recente.</p></div>
    <button id="go" class="primary wide">Începe</button>`, (d) => { $('#go').onclick = d; });
  const sum = await runSession(tok, items, {
    label: 'Țintit',
    onFirst: (it, res) => {
      if (it.id && GITEM[it.id]) St.setCard(it.id, schedule(St.card(it.id), grade(res)));
      if (it.wid && res === 'wrong') { const c = St.card(it.wid); if (c) St.setCard(it.wid, schedule(c, 1)); }
      if (it.mk) markMistake(it, res);
    },
  });
  St.today().steps.targeted = 1; St.save();
  await finishWithEnd(tok, sum, { title: 'Antrenament terminat' });
}

// ---------------------------------------------------------------- PROFESOR AI
function progressSummary() {
  const s = St.S(); const c = s.cards;
  const learned = Gen.learnedWords();
  const doneL = LESSONS.filter((l) => s.lessons[l.id]?.done).map((l) => `${l.level} ${l.title} (${Math.round((s.lessons[l.id].best || 0) * 100)}%)`);
  const weak = weakRules().slice(0, 6).map((w) => `${ruleTitle(w.rule)}: ${Math.round(w.acc * 100)}% corect`);
  const mist = s.mistakes.slice(0, 15).map((m) => `- [${ruleTitle(m.rule)}] „${m.q}” → a scris „${m.given}”, corect „${m.exp}”`);
  const leech = leechWords().slice(0, 12).map((w) => w.de);
  return `Nivel curent: ${currentLevel()}. Cuvinte învățate: ${learned.length} (din care ${learned.filter((w) => c[w.id]?.known).length} marcate „știu sigur”).
Lecții terminate: ${doneL.join('; ') || 'niciuna încă'}.
Puncte slabe: ${weak.join('; ') || 'nu sunt încă destule date'}.
Cuvinte care îi tot scapă: ${leech.join(', ') || '—'}.
Greșeli recente:
${mist.join('\n') || '—'}
Serie: ${St.streak()} zile; timp azi: ${Math.round(St.today().time / 60)} min.`;
}
function md(s) {
  let h = esc(s);
  h = h.replace(/^### (.*)$/gm, '<h4>$1</h4>').replace(/^## (.*)$/gm, '<h4>$1</h4>').replace(/^# (.*)$/gm, '<h4>$1</h4>');
  h = h.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[^*])\*(?!\s)(.+?)\*/g, '$1<i>$2</i>').replace(/`(.+?)`/g, '<code>$1</code>');
  h = h.replace(/^\s*[-•] (.*)$/gm, '<li>$1</li>').replace(/(<li>.*<\/li>\n?)+/g, (m) => `<ul>${m}</ul>`);
  return h.replace(/\n/g, '<br>').replace(/<\/ul><br>/g, '</ul>').replace(/<br><ul>/g, '<ul>');
}

function Teacher() {
  setTitle('Profesorul AI');
  const s = St.S();
  if (!AI.configured()) {
    view.innerHTML = `<div class="card"><h2>🧑‍🏫 Profesorul AI</h2>
      <p>Profesorul AI îți analizează progresul, îți explică greșelile în română, îți corectează textele, face conversație cu tine (viața de zi cu zi sau domeniul tău) și îți creează exerciții noi exact pe ce nu știi.</p>
      <p>Are nevoie de internet și de o cheie API proprie: <b>Claude</b> (console.anthropic.com) sau <b>Gemini</b> (aistudio.google.com). Costul e după tariful furnizorului.</p>
      <p class="muted">Fără cheie, aplicația funcționează complet: motorul adaptiv offline îți alege oricum exercițiile după greșeli („Antrenament țintit”).</p>
      <button id="set" class="primary wide">Setează cheia API</button></div>`;
    $('#set').onclick = () => go(Settings);
    return;
  }
  const chat = s.ai.chat;
  view.innerHTML = `
    <div class="quick">
      <button data-a="analyze">📊 Analizează-mi progresul</button>
      <button data-a="ex">🎯 Exerciții noi pe greșeli</button>
      ${myDomains().map((d) => `<button data-a="conv:${d.id}">💬 Conversație: ${esc(d.short)}</button>`).join('')}
      <button data-a="conv-day">☕ Conversație zi cu zi</button>
      <button data-a="fix">✍️ Corectează-mi textul</button>
      <button data-a="clear" class="ghost">🗑 Șterge discuția</button>
    </div>
    <div id="chat" class="chat">${chat.length ? chat.map(bubble).join('') : '<div class="muted center">Întreabă orice despre germană sau alege o acțiune de mai sus.</div>'}</div>
    <div class="composer">
      <div class="uml">${['ä', 'ö', 'ü', 'ß', 'é'].map((c) => `<button data-c="${c}">${c}</button>`).join('')}</div>
      <div class="row"><textarea id="msg" rows="2" placeholder="Scrie (în română sau germană)…" autocapitalize="sentences"></textarea>${canListen() ? '<button id="mic" class="ghost" aria-label="Vorbește">🎙</button>' : ''}<button id="send" class="primary">➤</button></div>
    </div>`;
  const box = $('#chat');
  box.scrollTop = box.scrollHeight;
  setTimeout(() => window.scrollTo(0, document.body.scrollHeight), 50);
  const msg = $('#msg');
  $$('.composer .uml button').forEach((b) => { b.onmousedown = (e) => e.preventDefault(); b.onclick = () => { msg.setRangeText(b.dataset.c, msg.selectionStart, msg.selectionEnd, 'end'); msg.focus(); }; });
  const mic = $('#mic'); if (mic) mic.onclick = () => dictate(mic, (x) => { msg.value = (msg.value.trim() + ' ' + x).trim(); }, { once: true });
  $('#send').onclick = () => { const t = msg.value.trim(); if (t) { msg.value = ''; send(t); } };
  $$('.quick button').forEach((b) => b.onclick = () => action(b.dataset.a));
}
Teacher.tab = 'ai';
function bubble(m) {
  return `<div class="msg ${m.role}">${m.role === 'assistant' ? md(m.content) : esc(m.content).replace(/\n/g, '<br>')}</div>`;
}
async function send(text, { hidden = false } = {}) {
  const s = St.S(); const tok = navToken;
  s.ai.chat.push({ role: 'user', content: text, hidden });
  if (s.ai.chat.length > 60) s.ai.chat.splice(0, s.ai.chat.length - 60);
  St.today().steps.ai = 1; St.save();
  const box = $('#chat');
  if (box) {
    if (!hidden) box.insertAdjacentHTML('beforeend', bubble({ role: 'user', content: text }));
    box.insertAdjacentHTML('beforeend', '<div class="msg assistant typing" id="typing">…</div>');
    window.scrollTo(0, document.body.scrollHeight);
  }
  try {
    const msgs = s.ai.chat.slice(-16).map((m) => ({ role: m.role, content: m.content }));
    while (msgs.length && msgs[0].role !== 'user') msgs.shift();
    const reply = await AI.ask(AI.teacherSystem({ level: currentLevel(), domains: myDomains().map((d) => d.name).join(', '), summary: progressSummary() }), msgs);
    s.ai.chat.push({ role: 'assistant', content: reply }); St.save();
    if (tok === navToken) { $('#typing')?.remove(); $('#chat').insertAdjacentHTML('beforeend', bubble({ role: 'assistant', content: reply })); window.scrollTo(0, document.body.scrollHeight); }
  } catch (e) {
    s.ai.chat.pop(); St.save();
    if (tok === navToken) { $('#typing')?.remove(); $('#chat').insertAdjacentHTML('beforeend', `<div class="msg err">⚠️ ${esc(e.message)}</div>`); }
  }
}
async function action(a) {
  const s = St.S();
  if (a === 'clear') { if (confirm('Ștergi discuția?')) { s.ai.chat = []; St.save(); draw(); } return; }
  if (a === 'analyze') return send('Analizează-mi progresul (vezi contextul din aplicație): ce merge bine, ce e slab și de ce, apoi dă-mi un plan concret pentru următoarele 3 zile (1,5 ore pe zi). Explică pe scurt regula la care greșesc cel mai des, cu exemple.');
  if (a.startsWith('conv:')) { const d = DOMAIN[a.slice(5)]; return send(`Hai să facem o conversație scrisă în germană despre munca în domeniul „${d.name}” (${d.work}), la nivelul meu. Tu începi cu o întrebare simplă. După fiecare răspuns al meu: 1) corectează-mi greșelile (pe scurt, în română), 2) apoi continuă conversația cu o nouă întrebare în germană.`); }
  if (a === 'conv-day') return send('Hai să facem o conversație scrisă în germană despre viața de zi cu zi (cumpărături, familie, timp liber, oraș), la nivelul meu. Tu începi cu o întrebare simplă. După fiecare răspuns al meu: 1) corectează-mi greșelile (pe scurt, în română), 2) apoi continuă conversația cu o nouă întrebare în germană.');
  if (a === 'fix') { const m = $('#msg'); m.value = 'Corectează-mi textul și explică fiecare greșeală:\n'; m.focus(); return; }
  if (a === 'ex') return aiExercises();
}
async function aiExercises() {
  const tok = navToken;
  const box = $('#chat');
  box.insertAdjacentHTML('beforeend', '<div class="msg assistant typing" id="typing">Pregătesc exerciții pe greșelile tale…</div>');
  window.scrollTo(0, document.body.scrollHeight);
  let data;
  try {
    const prompt = `Creează 10 exerciții NOI de tastat, țintite pe punctele mele slabe și pe greșelile recente din context (nivel ${currentLevel()}). Variază tipurile: completare cu forma corectă, traducere scurtă RO→DE, articol + substantiv, conjugare, ordinea cuvintelor.
Răspunde DOAR cu JSON valid, fără alt text, în formatul:
{"exercises":[{"q":"instrucțiunea în română + propoziția germană cu ___ dacă e cazul","a":["răspunsul corect exact","altă variantă acceptată"],"hint":"indiciu scurt","ex":"explicația regulii în română, 1-2 propoziții","topic":"numele regulii"}]}
Răspunsurile trebuie să fie scurte (1–6 cuvinte) și să se poată verifica exact.`;
    const txt = await AI.ask(AI.teacherSystem({ level: currentLevel(), domains: myDomains().map((d) => d.name).join(', '), summary: progressSummary() }), [{ role: 'user', content: prompt }], { json: true });
    data = AI.parseJSON(txt);
  } catch (e) {
    if (tok === navToken) { $('#typing')?.remove(); box.insertAdjacentHTML('beforeend', `<div class="msg err">⚠️ ${esc(e.message)}</div>`); }
    return;
  }
  const items = (data.exercises || []).filter((x) => x.q && x.a).map((x) => ({
    t: 'type', rule: 'ai', tag: x.topic ? `AI · ${x.topic}` : 'Profesor AI',
    q: esc(x.q).replace(/___+/g, '_____'), a: Array.isArray(x.a) ? x.a.map(String) : [String(x.a)],
    hint: x.hint || '', ex: x.ex || '',
  }));
  if (!items.length || tok !== navToken) return;
  go(AiSession, items);
}
async function AiSession(items) {
  setTitle('Exerciții de la profesor');
  const tok = navToken;
  const sum = await runSession(tok, items, { label: 'Profesor AI' });
  const r = await endScreen(tok, sum, { title: 'Exerciții AI terminate', againItems: false, note: sum.mist.length ? 'Poți cere profesorului să-ți explice greșelile.' : '' });
  stack.pop();
  if (sum.mist.length) {
    const list = sum.mist.map((m) => `- ${strip(m.it.q)} → am scris „${m.given || '(nimic)'}”, corect „${m.it.a[0]}”`).join('\n');
    root(Teacher);
    send(`Am făcut exercițiile tale: ${sum.ok + sum.almost}/${sum.total} corecte. Greșelile mele:\n${list}\nExplică-mi pe scurt fiecare greșeală și dă-mi încă 3 exemple pentru regula cea mai problematică.`);
  } else root(Teacher);
  return r;
}

// ---------------------------------------------------------------- STATISTICI
function aggAcc(match) {
  let ok = 0, n = 0;
  for (const [r, x] of Object.entries(St.S().rules)) if (match(r)) { ok += x.hist.reduce((a, b) => a + b, 0); n += x.hist.length; }
  return n ? ok / n : null;
}
const avg = (xs) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);
const pct = (x) => (x === null || x === undefined ? '—' : Math.round(x * 100) + '%');
function skillProfile() {
  const s = St.S(); const c = s.cards;
  const learned = Gen.learnedWords();
  const cs = learned.map((w) => c[w.id]).filter(Boolean);
  const reps = cs.reduce((a, x) => a + (x.reps || 0), 0), lapses = cs.reduce((a, x) => a + (x.lapses || 0), 0);
  const solid = cs.filter((x) => x.known || (x.s || 0) >= 21).length;
  const retention = reps ? Math.max(0, 1 - lapses / reps) : null;
  const vocab = learned.length ? (retention === null ? solid / learned.length : 0.6 * retention + 0.4 * (solid / learned.length)) : null;
  const tx = Object.values(s.texts || {});
  const exams = s.exams || [];
  const exSec = (k) => exams.slice(-3).map((e) => e.sec?.[k]).filter((v) => typeof v === 'number').map((v) => v / 100);
  const read = avg([...tx.map((t) => t.read).filter((v) => v !== undefined), ...exSec('lesen')]);
  const listen = avg([...tx.map((t) => t.listen).filter((v) => v !== undefined), ...exSec('hoeren')]);
  const dict = avg(tx.map((t) => t.dict).filter((v) => v !== undefined));
  const wr = Object.values(s.writing || {}).filter((w) => typeof w.last === 'number');
  const write = avg([...wr.map((w) => w.last / 100), ...exSec('schreiben')]);
  const lesDone = LESSONS.filter((l) => s.lessons[l.id]?.done).length;
  const gram = aggAcc((r) => !!LESSON[r]) ?? avg(Object.values(s.lessons).map((l) => l.best));
  const iv = irvStats();
  const verbs = aggAcc((r) => r === 'iv' || r.startsWith('tp:') || r === 'gen-conj');
  return [
    { k: 'vocab', ic: '📚', name: 'Vocabular', v: vocab, d: `${learned.length} învățate · ${solid} solide${retention !== null ? ` · rețineri ${pct(retention)}` : ''}`, go: () => go(VocabReview) },
    { k: 'gram', ic: '🧩', name: 'Gramatică', v: gram, d: `${lesDone}/${LESSONS.length} lecții`, go: () => go(GrammarList) },
    { k: 'verbs', ic: '🔤', name: 'Verbe și timpuri', v: verbs, d: `${iv.mastered}/${IRREG.length} verbe neregulate stăpânite`, go: () => go(IrregHub) },
    { k: 'art', ic: '🎨', name: 'Articole der/die/das', v: aggAcc((r) => r === 'gen-art'), d: 'acuratețe recentă', go: () => go(ArticleTrainer) },
    { k: 'read', ic: '📖', name: 'Citire', v: read, d: `${tx.filter((t) => t.read !== undefined).length} texte citite`, go: () => go(TextList) },
    { k: 'listen', ic: '🎧', name: 'Ascultare', v: listen, d: `${tx.filter((t) => t.listen !== undefined).length} texte ascultate`, go: () => go(TextList) },
    { k: 'dict', ic: '✍️', name: 'Dictare', v: dict, d: `${tx.filter((t) => t.dict !== undefined).length} dictări`, go: () => go(TextList) },
    { k: 'write', ic: '📝', name: 'Scriere', v: write, d: `${wr.length} texte evaluate`, go: () => go(WritingList) },
    { k: 'pron', ic: '🗣️', name: 'Auz și pronunție', v: aggAcc((r) => r === 'mp' || r.startsWith('pr:')), d: 'perechi minimale', go: () => go(PronHub) },
    { k: 'trap', ic: '🪤', name: 'Capcane RO→DE', v: aggAcc((r) => r === 'ff' || r.startsWith('tr:')), d: 'falși prieteni și greșeli tipice', go: () => go(TrapHub) },
  ];
}
function levelProgress() {
  const s = St.S(); const lset = new Set(Gen.learnedWords().map((w) => w.id));
  return LEVEL_ORDER.map((lv) => {
    const ws = WORDS.filter((w) => w.level === lv && packOn(w)); const ls = LESSONS.filter((l) => l.level === lv);
    const ts = TEXTS.filter((t) => t.level === lv); const chs = CHAPTERS.filter((c) => c.level === lv);
    const parts = [
      ['📚', ws.filter((w) => lset.has(w.id)).length, ws.length], ['📘', ls.filter((l) => s.lessons[l.id]?.done).length, ls.length],
      ['📰', ts.filter((t) => Object.keys(txStat(t.id)).some((k) => k !== 't')).length, ts.length], ['🏁', chs.filter((c) => (s.chapters?.[c.id]?.best || 0) >= 0.8).length, chs.length],
    ].filter((p) => p[2]);
    const w = [0.45, 0.3, 0.1, 0.15];
    const tot = parts.reduce((a, p, i) => a + w[i] * (p[1] / p[2]), 0) / parts.reduce((a, p, i) => a + w[i], 0);
    return { lv, parts, tot };
  });
}
function streakBest() {
  const ks = Object.keys(St.S().days).filter((k) => St.isActive(St.S().days[k])).sort();
  let best = 0, cur = 0, prev = null;
  for (const k of ks) { const d = new Date(k + 'T12:00:00'); cur = prev && (d - prev) / 864e5 < 1.5 ? cur + 1 : 1; best = Math.max(best, cur); prev = d; }
  return best;
}
const barCls = (v) => (v === null ? 'none' : v < 0.6 ? 'bad' : v < 0.85 ? 'mid' : '');
function Stats() {
  setTitle('Progres');
  const s = St.S(); const c = s.cards;
  const day = (i) => { const d = new Date(); d.setDate(d.getDate() - i); const k = St.dayKey(d.getTime()); return { k, d, x: s.days[k] || { time: 0, rev: 0, ok: 0, bad: 0 } }; };
  const days = []; for (let i = 6; i >= 0; i--) days.push(day(i));
  const maxT = Math.max(30, ...days.map((d) => d.x.time / 60));
  const learned = Gen.learnedWords();
  const allDays = Object.values(s.days);
  const totalMin = Math.round(allDays.reduce((a, d) => a + (d.time || 0), 0) / 60);
  const activeDays = allDays.filter((d) => d.time >= 60).length;
  const week = days.reduce((a, d) => ({ t: a.t + d.x.time, ok: a.ok + (d.x.ok || 0), bad: a.bad + (d.x.bad || 0), nw: a.nw + (d.x.newc || 0) }), { t: 0, ok: 0, bad: 0, nw: 0 });
  const acc = week.ok + week.bad ? Math.round(100 * week.ok / (week.ok + week.bad)) : null;
  // săptămâni: acuratețe
  const weeks = [3, 2, 1, 0].map((w) => { let ok = 0, bad = 0, t = 0; for (let i = 0; i < 7; i++) { const x = day(w * 7 + i).x; ok += x.ok || 0; bad += x.bad || 0; t += x.time || 0; } return { w, a: ok + bad ? ok / (ok + bad) : null, t }; });
  // calendar 5 săptămâni
  const cal = []; for (let i = 34; i >= 0; i--) cal.push(day(i));
  const heat = (m) => (m <= 0 ? 0 : m < 10 ? 1 : m < 30 ? 2 : m < 60 ? 3 : 4);
  // prognoza repetărilor
  const now = Date.now(); const fc = Array.from({ length: 7 }, () => 0);
  for (const [id, cd] of Object.entries(c)) { if (!WORD[id] || cd.known || !cd.due) continue; const i = Math.max(0, Math.floor((cd.due - now) / 864e5) + 1); if (i < 7) fc[i]++; }
  const maxF = Math.max(5, ...fc);
  const sk = skillProfile(); const withData = sk.filter((x) => x.v !== null).sort((a, b) => b.v - a.v);
  const lp = levelProgress();
  const rules = Object.entries(s.rules).filter(([r]) => r !== 'ai').map(([rule, r]) => ({ rule, acc: r.hist.reduce((a, b) => a + b, 0) / Math.max(1, r.hist.length), n: r.n })).sort((a, b) => a.acc - b.acc);
  const weak = weakRules();
  const exams = (s.exams || []).slice(-6).reverse();
  view.innerHTML = `
    <div class="tiles stiles">
      <div class="tile"><span class="tn">🔥 ${St.streak()}</span>zile la rând · record ${streakBest()}</div>
      <div class="tile"><span class="tn">${totalMin >= 120 ? Math.round(totalMin / 6) / 10 + ' h' : totalMin + ' min'}</span>timp total · ${activeDays} zile active</div>
      <div class="tile"><span class="tn">${learned.length}</span>cuvinte învățate</div>
      <div class="tile"><span class="tn">${currentLevel()}</span>nivelul la care lucrezi</div>
    </div>
    <button class="step" id="rw"><span class="ic">🏅</span><span class="st"><b>Puncte și insigne</b><span class="muted">Nivelul ${St.levelOf(s.game.xp).n} · ⭐ ${s.game.xp} · ${Object.keys(s.game.badges).length} insigne · 🧊 ${s.game.freezes}</span></span><span class="chev">›</span></button>
    <div class="card"><h3>Profilul abilităților</h3>
      ${withData.length >= 2 ? `<p class="small">💪 Cel mai bine: <b>${withData[0].name}</b> (${pct(withData[0].v)}) · 🎯 De lucrat: <b>${withData[withData.length - 1].name}</b> (${pct(withData[withData.length - 1].v)})</p>` : '<p class="muted small">Profilul se completează pe măsură ce faci exerciții, texte și scriere.</p>'}
      ${sk.map((x) => `<div class="skill" data-sk="${x.k}"><div class="row-sb"><span>${x.ic} ${x.name}</span><b>${pct(x.v)}</b></div>
        <div class="bar"><div class="${barCls(x.v)}" style="width:${x.v === null ? 0 : Math.round(x.v * 100)}%"></div></div><div class="muted small">${x.v === null ? 'încă fără date' : esc(x.d)}</div></div>`).join('')}
      <p class="muted small">Atinge o abilitate ca s-o exersezi. Procentele reflectă rezultatele recente.</p></div>
    <div class="card"><h3>Progres pe niveluri</h3>
      ${lp.map((l) => `<div class="lvp"><div class="row-sb"><b>${l.lv}</b><span>${Math.round(l.tot * 100)}%${l.tot >= 0.8 ? ' ✅' : ''}</span></div>
        <div class="bar"><div class="${l.tot >= 0.8 ? '' : 'mid'}" style="width:${Math.round(l.tot * 100)}%"></div></div>
        <div class="muted small">${l.parts.map(([ic, a, b]) => `${ic} ${a}/${b}`).join(' · ')}</div></div>`).join('')}
      <p class="muted small">📚 cuvinte · 📘 lecții · 📰 texte · 🏁 teste de capitol trecute (≥ 80%)</p></div>
    <div class="card"><h3>Ultimele 7 zile (minute)</h3>
      <div class="chart">${days.map((d) => `<div class="col"><div class="colbar" style="height:${Math.round(100 * (d.x.time / 60) / maxT)}%"><span>${Math.round(d.x.time / 60)}</span></div><div class="muted small">${d.d.toLocaleDateString('ro-RO', { weekday: 'short' })}</div></div>`).join('')}</div>
      <h4>Ultimele 5 săptămâni</h4>
      <div class="heat">${cal.map((d) => `<i class="h${heat(d.x.time / 60)}" title="${d.k}: ${Math.round(d.x.time / 60)} min"></i>`).join('')}</div>
      <div class="muted small heatleg">mai puțin <i class="h0"></i><i class="h1"></i><i class="h2"></i><i class="h3"></i><i class="h4"></i> mai mult</div></div>
    <div class="card"><h3>Acuratețea pe săptămâni</h3>
      <div class="chart small">${weeks.map((w) => `<div class="col"><div class="colbar ${barCls(w.a)}" style="height:${w.a === null ? 0 : Math.round(w.a * 100)}%"><span>${pct(w.a)}</span></div><div class="muted small">${w.w === 0 ? 'acum' : `−${w.w} săpt.`}</div></div>`).join('')}</div></div>
    <div class="card"><h3>Repetări în următoarele 7 zile</h3>
      <div class="chart small">${fc.map((n, i) => { const d = new Date(now + i * 864e5); return `<div class="col"><div class="colbar alt" style="height:${Math.round(100 * n / maxF)}%"><span>${n}</span></div><div class="muted small">${i === 0 ? 'azi' : d.toLocaleDateString('ro-RO', { weekday: 'short' })}</div></div>`; }).join('')}</div>
      <p class="muted small">Câte cuvinte îți vor cere repetare — planifică-ți timpul.</p></div>
    <div class="card"><h3>Raportul săptămânii</h3>
      <p>Timp: <b>${Math.round(week.t / 60)} min</b> · cuvinte noi: <b>${week.nw}</b> · exerciții corecte: <b>${acc !== null ? acc + '%' : '—'}</b></p>
      ${weak.length ? `<p>De lucrat: ${weak.slice(0, 3).map((w) => `<b>${esc(ruleTitle(w.rule))}</b> (${Math.round(w.acc * 100)}%)`).join(', ')}.</p>` : '<p>Nu ai puncte slabe clare — continuă așa!</p>'}
      ${leechWords().length ? `<p>Cuvinte care îți scapă: ${leechWords().slice(0, 10).map((w) => `<span class="say tapw" data-say="${esc(w.de)}">${esc(w.de)}</span>`).join(', ')}</p>` : ''}
      <div class="row"><button id="tg" class="primary">🎯 Antrenament țintit</button>${AI.configured() ? '<button id="ai" class="ghost">🧑‍🏫 Analiză AI</button>' : ''}</div>
    </div>
    ${exams.length ? `<div class="card"><h3>Simulări de examen</h3>${exams.map((e) => `<div class="row-line"><span>${e.level} · ${new Date(e.date).toLocaleDateString('ro-RO')}</span><b class="${e.pass ? 'okc' : 'badc'}">${e.total}% ${e.pass ? '✅' : '❌'}</b></div>`).join('')}</div>` : ''}
    <details class="card"><summary><b>Stăpânirea regulilor</b> <span class="muted small">(${rules.length})</span></summary>
      ${rules.length ? rules.map((r) => `<div class="rule" data-r="${esc(r.rule)}"><div class="row-sb"><span>${esc(ruleTitle(r.rule))}</span><b>${Math.round(r.acc * 100)}%</b></div>
        <div class="bar"><div class="${r.acc < 0.6 ? 'bad' : r.acc < 0.85 ? 'mid' : ''}" style="width:${Math.round(r.acc * 100)}%"></div></div></div>`).join('') + '<p class="muted small">Atinge o regulă ca să o exersezi.</p>' : '<p class="muted">Apare după primele exerciții.</p>'}
    </details>
    <details class="card"><summary><b>Greșeli recente</b></summary>
      ${s.mistakes.slice(0, 15).map((m) => `<div class="mist"><div class="muted small">${esc(ruleTitle(m.rule))}</div><div>${esc(m.q)}</div><div><s>${esc(m.given)}</s> → <b>${esc(m.exp)}</b></div></div>`).join('') || '<p class="muted">Nicio greșeală încă.</p>'}
    </details>`;
  $('#tg').onclick = () => go(Targeted, null);
  $('#rw').onclick = () => go(Rewards);
  const ai = $('#ai'); if (ai) ai.onclick = () => { root(Teacher); action('analyze'); };
  $$('.rule').forEach((r) => r.onclick = () => go(Targeted, r.dataset.r));
  $$('.skill').forEach((el) => el.onclick = () => sk.find((x) => x.k === el.dataset.sk).go());
  $$('.tapw').forEach((el) => el.onclick = () => say(el.dataset.say));
}
Stats.tab = 'stats';

// ---------------------------------------------------------------- DOMENII (vocabular la alegere)
function domainPicker() {
  const share = St.settings().itShare ?? 25;
  return `<p class="muted small">Vocabularul general e pentru toți și e mereu activ. Bifează în plus domeniile în care vrei să-ți dezvolți vocabularul.</p>
    ${DOMAINS.map((d) => `<label class="chk"><input type="checkbox" data-dom="${d.id}" ${domOn(d.id) ? 'checked' : ''}><span>${d.icon} ${esc(d.name)} <span class="muted small">· ${d.words.length} cuvinte</span></span></label>`).join('')}
    <label>Cât din cuvintele noi vin din domenii <select id="dshare">${[...new Set([15, 25, 35, 50, 75, share])].sort((a, b) => a - b).map((v) => `<option value="${v}" ${v === share ? 'selected' : ''}>${v}%</option>`).join('')}</select></label>
    <p class="muted small">Dacă debifezi un domeniu, cuvintele lui nu mai apar, dar progresul rămâne salvat.</p>`;
}
function bindDomainPicker(onChange) {
  const st = St.settings();
  $$('[data-dom]').forEach((el) => el.onchange = () => { st.packs[el.dataset.dom] = el.checked; St.save(); if (onChange) onChange(); });
  $('#dshare').onchange = (e) => { st.itShare = +e.target.value; St.save(); };
}
function Domains() {
  setTitle('Domeniile mele');
  const c = St.S().cards; const mine = myDomains();
  const seen = (w) => c[w.id]?.reps || c[w.id]?.known;
  view.innerHTML = `
    ${mine.map((d) => { const n = d.words.filter(seen).length;
      return `<div class="card" data-d="${d.id}"><div class="row-sb"><b>${d.icon} ${esc(d.name)}</b><span class="muted">${n}/${d.words.length}</span></div>
        <div class="bar"><div style="width:${Math.round(100 * n / d.words.length)}%"></div></div>
        <div class="row"><button class="primary" data-k="new">✨ Cuvinte noi</button><button class="ghost" data-k="deck">🃏 Cartonașe</button><button class="ghost" data-k="list">📚 Listă</button></div></div>`; }).join('')}
    <div class="card form"><h3>${mine.length ? 'Alege domeniile' : 'În ce domeniu vrei să înveți?'}</h3>${domainPicker()}</div>`;
  $$('[data-d]').forEach((el) => {
    const d = DOMAIN[el.dataset.d];
    const run = { new: () => go(NewWords, 10, 'dom:' + d.id), deck: () => go(DeckRun, shuffle(d.words).slice(0, 30).map((w) => w.id)), list: () => go(WordList, 'A1', d.id) };
    el.querySelectorAll('[data-k]').forEach((b) => b.onclick = run[b.dataset.k]);
  });
  bindDomainPicker(Domains);
}
Domains.tab = 'cards';

// ---------------------------------------------------------------- SETĂRI
function Settings(restoredText = null) {
  setTitle('Setări');
  const st = St.settings();
  view.innerHTML = `
    <div class="card form">
      <h3>Învățare</h3>
      <label>Cuvinte noi pe zi <input id="npd" type="number" min="5" max="80" value="${st.newPerDay}"></label>
      <label>Încep de la nivelul <select id="slev">${LEVEL_ORDER.map((l) => `<option ${(st.startLevel || 'A1') === l ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
      <label>Modul de repetare a cuvintelor <select id="rmode">${REVIEW_MODES.map(([v, t]) => `<option value="${v}" ${(st.reviewMode || 'cards') === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
      <label class="cardopt">Direcția la cartonașe <select id="rdir"><option value="rode" ${(st.reviewDir || 'rode') === 'rode' ? 'selected' : ''}>RO → DE (vezi româna, spui germana)</option><option value="dero" ${st.reviewDir === 'dero' ? 'selected' : ''}>DE → RO</option></select></label>
      <label>Exercițiul RO → DE la cuvinte noi <select id="nmode">
        <option value="ask" ${!st.newModeRemember ? 'selected' : ''}>Întreabă de fiecare dată</option>
        ${[['type', 'Tastare'], ['mc', 'Alegere multiplă'], ['sentence', 'Traducere propoziție'], ['mix', 'Mix']].map(([v, t]) => `<option value="${v}" ${st.newModeRemember && st.newMode === v ? 'selected' : ''}>${t}</option>`).join('')}
      </select></label>
      <label class="cardopt">Repetări puse ca tastare RO→DE <select id="tir">${[0, 20, 35, 50, 75].map((v) => `<option value="${v}" ${v === st.typingInReview ? 'selected' : ''}>${v}%</option>`).join('')}</select></label>
    </div>
    <div class="card form">
      <h3>Vocabular</h3>
      ${domainPicker()}
    </div>
    <div class="card form">
      <h3>Audio</h3>
      <label class="chk"><input id="aa" type="checkbox" ${st.autoAudio !== false ? 'checked' : ''}> Pronunție automată</label>
      <label>Viteză voce <select id="rate">${[0.6, 0.75, 0.9, 1.0, 1.1].map((v) => `<option value="${v}" ${v === st.ttsRate ? 'selected' : ''}>${v}×</option>`).join('')}</select></label>
      <label>Vocea 1 în dialoguri <select id="vA"><option value="">automat</option></select></label>
      <label>Vocea 2 în dialoguri <select id="vB"><option value="">automat</option></select></label>
      <div class="row"><button id="ttsd" class="ghost">🎭 Test dialog</button><button id="tts" class="ghost">🔊 Test germană</button><button id="ttsro" class="ghost">🔊 Test română</button>${isNative ? '<button id="inst" class="ghost">Instalează voci</button>' : ''}</div>
      <p class="muted small">Dacă nu se aude nimic: Setări Android → Sistem → Limbi → Ieșire text-în-vorbire → descarcă limba germană și limba română.</p>
    </div>
    <div class="card form">
      <h3>Profesor AI</h3>
      <label>Furnizor <select id="prov"><option value="claude" ${st.aiProvider === 'claude' ? 'selected' : ''}>Claude (Anthropic)</option><option value="gemini" ${st.aiProvider === 'gemini' ? 'selected' : ''}>Gemini (Google)</option></select></label>
      <label>Cheie API <input id="key" type="password" value="${esc(st.aiKey)}" placeholder="lipește cheia aici" autocomplete="off"></label>
      <label>Model (opțional) <input id="model" value="${esc(st.aiModel)}" placeholder="${AI.DEFAULT_MODELS[st.aiProvider] || ''}" autocomplete="off"></label>
      <div class="row"><button id="aitest" class="ghost">Testează conexiunea</button></div>
      <div id="aires" class="muted small"></div>
      <p class="muted small">Cheia rămâne doar pe telefon (în datele aplicației).</p>
    </div>
    <div class="card form">
      <h3>Reamintire zilnică</h3>
      ${isNative ? `<label class="chk"><input id="rem" type="checkbox" ${st.remind ? 'checked' : ''}> Trimite-mi o notificare dacă n-am învățat azi</label>
      <label>Ora <select id="remh">${[7, 8, 9, 12, 13, 17, 18, 19, 20, 21, 22].map((h) => `<option value="${h}" ${h === (st.remindHour ?? 19) ? 'selected' : ''}>${h}:00</option>`).join('')}</select></label>
      <p class="muted small" id="remres"></p>` : '<p class="muted small">Disponibil în aplicația Android.</p>'}
    </div>
    <div class="card form">
      <h3>Backup progres</h3>
      <p class="muted small">Backup-ul include tot istoricul învățării: cuvintele și repetările lor, lecțiile, testele, greșelile, statisticile pe zile, ⭐ ${St.S().game.xp} puncte, seria, protecțiile 🧊 și insignele.</p>
      <div class="row"><button id="exp" class="primary">💾 Salvează în fișier</button><button id="imp" class="ghost">📂 Restaurează din fișier</button></div>
      <div id="bkres" role="status"></div>
      <p class="muted small">Alegi unde se salvează: pe telefon sau în Google Drive. Pe un telefon nou, instalezi aplicația și alegi același fișier. Cheia Profesorului AI nu se pune în fișier.</p>
      <details><summary class="muted small">Am un backup vechi, copiat ca text</summary>
        <textarea id="bk" rows="4" placeholder="Lipește aici textul"></textarea>
        <button id="impt" class="ghost wide">Restaurează din text</button></details>
      <button id="reset" class="danger wide">Șterge tot progresul</button>
    </div>
    <div id="lookset"></div>
    <button class="step" id="about"><span class="ic">👋</span><span class="st"><b>Despre aplicație</b><span class="muted">cum o folosești · scrie-mi o sugestie${Sup.available() ? ' · ☕ susține aplicația' : ''}</span></span><span class="chev">›</span></button>
    <p class="muted small center">VV Deutsch ${APP_VERSION} · ${WORDS.length} cuvinte · ${LESSONS.length} lecții · ${Object.keys(GITEM).length} exerciții de gramatică</p>`;
  const num = (v, d) => (isNaN(+v) ? d : +v);
  $('#npd').onchange = (e) => { st.newPerDay = Math.max(5, Math.min(80, num(e.target.value, 20))); St.save(); };
  bindDomainPicker();
  lookCard($('#lookset'));
  $('#about').onclick = () => go(About);
  $('#nmode').onchange = (e) => { const v = e.target.value; if (v === 'ask') st.newModeRemember = false; else { st.newMode = v; st.newModeRemember = true; } St.save(); };
  // direcția și procentul de tastare contează doar la cartonașe
  const cardOpts = () => $$('.cardopt').forEach((el) => { el.hidden = (st.reviewMode || 'cards') !== 'cards'; });
  $('#rmode').onchange = (e) => { st.reviewMode = e.target.value; St.save(); cardOpts(); };
  cardOpts();
  $('#rdir').onchange = (e) => { st.reviewDir = e.target.value; St.save(); };
  $('#slev').onchange = (e) => { st.startLevel = e.target.value; St.save(); };
  $('#tir').onchange = (e) => { st.typingInReview = +e.target.value; St.save(); };
  $('#aa').onchange = (e) => { st.autoAudio = e.target.checked; St.save(); };
  $('#rate').onchange = (e) => { st.ttsRate = +e.target.value; St.save(); };
  $('#tts').onclick = () => say('Guten Tag! Ich lerne Deutsch.');
  germanVoices().then((vs) => { for (const [k, key] of [['vA', 'voiceA'], ['vB', 'voiceB']]) { const el = $('#' + k); if (!el) return;
    el.insertAdjacentHTML('beforeend', vs.map((v) => `<option value="${esc(v.name)}" ${st[key] === v.name ? 'selected' : ''}>${esc(v.name)}${v.local ? '' : ' (internet)'}</option>`).join(''));
    el.onchange = () => { st[key] = el.value; St.save(); const v = vs.find((x) => x.name === el.value); if (v) speakSeq([{ text: 'Guten Tag, so klinge ich.', voice: v }]); }; } });
  $('#ttsro').onclick = () => { toldNoVoice = false; say('Bună ziua! Învăț limba germană.', 'ro'); };
  $('#ttsd').onclick = () => say('Anna: Hallo, wie geht es dir?\nBen: Danke, gut. Und dir?\nAnna: Auch gut, danke!');
  const inst = $('#inst'); if (inst) inst.onclick = openVoiceInstall;
  $('#prov').onchange = (e) => { st.aiProvider = e.target.value; St.save(); $('#model').placeholder = AI.DEFAULT_MODELS[st.aiProvider]; };
  $('#key').onchange = (e) => { st.aiKey = e.target.value.trim(); St.save(); };
  $('#model').onchange = (e) => { st.aiModel = e.target.value.trim(); St.save(); };
  $('#aitest').onclick = async () => {
    st.aiKey = $('#key').value.trim(); st.aiModel = $('#model').value.trim(); St.save();
    $('#aires').textContent = 'Se testează…';
    try { const r = await AI.ask('Răspunde foarte scurt.', [{ role: 'user', content: 'Spune „Hallo!” și nimic altceva.' }], { maxTokens: 50 }); $('#aires').textContent = '✅ Funcționează: ' + r.slice(0, 80); }
    catch (e) { $('#aires').textContent = '❌ ' + e.message; }
  };
  const bkMsg = (t) => { const el = $('#bkres'); if (el) el.textContent = t; };
  $('#exp').onclick = async (e) => {
    const b = e.currentTarget; const name = St.backupName(); b.disabled = true;
    try { bkMsg(await saveFile(name, St.exportData(APP_VERSION)) ? `✅ Backup salvat: ${name}` : 'Backupul nu a fost salvat.'); }
    catch (err) { bkMsg('❌ ' + err.message); }
    b.disabled = false;
  };
  // Confirmarea apare în pagină, sub butoane: ce e în fișier, ce e acum, apoi înlocuirea.
  const restore = (txt) => {
    let b; try { b = St.readBackup(txt); } catch (err) { bkMsg('❌ ' + err.message); return; }
    if (!$('#bkres')) return;
    const cur = St.S(); const line = (w, xp, d) => `${Pr.nr(w, 'cuvânt', 'cuvinte')}, ${Pr.nr(xp, 'punct', 'puncte')}, ${Pr.nr(d, 'zi', 'zile')} de învățare`;
    $('#bkres').innerHTML = `<div class="bk-ask"><p><b>Backup${b.savedAt ? ' din ' + new Date(b.savedAt).toLocaleString('ro-RO', { dateStyle: 'long', timeStyle: 'short' }) : ''}</b><br>${line(b.words, b.xp, b.days)}</p>
      <p><b>Acum în aplicație</b><br>${line(Object.keys(cur.cards).length, cur.game.xp, Object.values(cur.days).filter(St.isActive).length)}</p>
      <p>Progresul de acum va fi înlocuit cu cel din backup.</p>
      <button id="bkyes" class="primary wide">Restaurează backupul</button><button id="bkno" class="ghost wide">Renunță</button></div>`;
    $('#bkres').scrollIntoView({ block: 'center' });
    $('#bkno').onclick = () => bkMsg('Nu s-a schimbat nimic.');
    $('#bkyes').onclick = () => {
      try { St.importData(txt); } catch (err) { bkMsg('❌ ' + err.message); return; }
      sessionStorage.setItem('restored', '1'); location.reload(); // repornire: insignele, seria și reamintirile vin din backup
    };
  };
  $('#imp').onclick = async (e) => {
    const b = e.currentTarget; b.disabled = true; bkMsg('Alege fișierul VV-Deutsch-backup-….json');
    try { const t = await openFile(); if (t === null) bkMsg('Nu ai ales niciun fișier.'); else restore(t); }
    catch (err) { bkMsg('❌ ' + err.message); }
    b.disabled = false;
  };
  $('#impt').onclick = () => { const t = $('#bk').value.trim(); if (t) restore(t); else bkMsg('Lipește întâi textul backupului.'); };
  if (restoredText) { stack[stack.length - 1].args = []; restore(restoredText); }
  const rem = $('#rem');
  if (rem) {
    rem.onchange = async () => {
      if (rem.checked && !(await reminderPermission())) { rem.checked = false; $('#remres').textContent = '❌ Permite notificările pentru aplicație în setările telefonului.'; return; }
      st.remind = rem.checked; St.save();
      if (st.remind) { rescheduleReminders(); $('#remres').textContent = `✅ Reamintire zilnică la ${st.remindHour ?? 19}:00 (doar în zilele în care n-ai învățat încă).`; }
      else { scheduleReminders({ off: true }); $('#remres').textContent = 'Reamintirile sunt oprite.'; }
    };
    $('#remh').onchange = (e) => { st.remindHour = +e.target.value; St.save(); rescheduleReminders(); };
  }
  $('#reset').onclick = () => { if (confirm('Sigur ștergi TOT progresul? Nu se poate anula.') && confirm('Ultima confirmare: ștergi tot?')) { St.resetAll(); root(Home); } };
}

// ---------------------------------------------------------------- VORBIRE
function spStat() { return St.S().speak || (St.S().speak = {}); }
function SpeakHub() {
  setTitle('Vorbire');
  const s = spStat(); const ai = AI.configured();
  const lvl = currentLevel();
  view.innerHTML = `<p class="muted small">Vorbirea se învață vorbind. Spune totul <b>cu voce tare</b>, chiar și când scrii răspunsul.</p>
    ${practiceRow('dsp', '🗣️', 'Vorbirea de azi', 'repeți 4 propoziții, te înregistrezi, răspunzi la o întrebare · 3–5 min')}
    ${practiceRow('orl', '🎤', 'Întrebări orale pe capitole', `${Object.keys(oralStat()).length}/${CHAPTERS.reduce((n, c) => n + c.oral.length, 0)} · cu răspuns-model`)}
    ${practiceRow('dlg', '🎭', 'Joacă un rol într-un dialog', `${TEXTS.filter((t) => dialogLines(t.de)).length} dialoguri · telefonul e partenerul tău`)}
    <h3 class="sec">🔁 Shadowing</h3>
    <div class="card"><p class="small">Asculți o propoziție, o repeți imediat cu voce tare, te înregistrezi și te compari cu modelul. Telefonul îți arată și ce cuvinte a înțeles.</p>
      <div class="chips lvchips">${LEVEL_ORDER.map((l) => `<button class="chip ${l === lvl ? 'on' : ''}" data-sh="${l}">${l}</button>`).join('')}</div>
      <p class="muted small">${s.shadow ? `${s.shadow} propoziții repetate până acum` : 'Alege nivelul ca să începi (10 propoziții).'}</p></div>
    <h3 class="sec">🎭 Role-play cu Profesorul AI</h3>
    ${ai ? '' : '<p class="muted small">Necesită cheia API (Setări → Profesor AI). Fără ea poți vedea situațiile și frazele utile.</p>'}
    ${ROLEPLAYS.map((r) => `<button class="step" data-rp="${r.id}"><span class="ic">${r.icon}</span><span class="st"><b>${r.level} · ${esc(r.title)}</b><span class="muted">${s[r.id] ? `cel mai bun: ${s[r.id].best}%` : esc(r.goals.length + ' obiective')}</span></span><span class="chev">›</span></button>`).join('')}
    <h3 class="sec">🎓 Examen oral (Goethe Sprechen)</h3>
    ${SPRECHEN.map((t) => `<button class="step" data-sp="${t.id}"><span class="ic">${t.level}</span><span class="st"><b>${esc(t.title)}</b><span class="muted">${esc(t.teil)}${s[t.id] ? ` · ${s[t.id].best !== undefined ? `cel mai bun: ${s[t.id].best}%` : 'exersat'}` : ''}</span></span><span class="chev">›</span></button>`).join('')}`;
  $('#dsp').onclick = () => go(DailySpeak); $('#orl').onclick = () => go(OralHub); $('#dlg').onclick = () => go(DialogHub);
  $$('[data-sh]').forEach((b) => b.onclick = () => go(ShadowRun, b.dataset.sh));
  $$('[data-rp]').forEach((b) => b.onclick = () => go(RolePlay, b.dataset.rp));
  $$('[data-sp]').forEach((b) => b.onclick = () => go(SprechenTask, b.dataset.sp));
}
SpeakHub.tab = 'cards';

function shadowPool(level, chId) {
  const out = [];
  for (const t of TEXTS.filter((x) => x.level === level && (!chId || x.ch === chId))) {
    const ro = plainLines(t.ro).flatMap(sentences);
    plainLines(t.de).flatMap(sentences).forEach((s, i) => { const x = s.trim(); const n = x.split(/\s+/).length; if (n >= 4 && n <= 16 && !/[„“"]/.test(x)) out.push({ de: x, ro: (ro[i] || '').trim() }); });
  }
  for (const ch of CHAPTERS.filter((c) => c.level === level && (!chId || c.id === chId))) for (const p of ch.phrases || []) if (!/…/.test(p.de) && p.de.split(/\s+/).length >= 3) out.push({ de: p.de, ro: p.ro });
  return out;
}
// O propoziție de repetat: ascultă → repetă → înregistrează-te → vezi greșelile. Întoarce 1–3 (greu / bine / ușor).
function shadowStep(tok, it, prog) {
  say(it.de);
  return screen(tok, `${progressHTML(prog)}
      <div class="card center"><div class="tag">Ascultă → repetă cu voce tare</div>
        <div class="row playbar"><button class="primary say" data-say="${esc(it.de)}">▶ Din nou</button><button class="ghost say" data-say="${esc(it.de)}" data-rate="0.6">🐢</button><button class="ghost say" data-say="${esc(it.de)}" data-rate="1.15">⚡</button></div>
        <p class="muted small">Ascultă fără să citești și repetă imediat, imitând melodia. Apoi înregistrează-te: te poți asculta și vezi ce s-a înțeles.</p>
        <button id="show" class="linkbtn">👁 Arată textul</button>
        <div id="txt" hidden><p class="big">${esc(it.de)}</p><p class="muted">${esc(it.ro)}</p></div>
        <div id="vb"></div></div>
      <p class="center small">Cum a mers?</p>
      <div class="rate r3c"><button class="r1" data-r="1">😕 Greu</button><button class="r3" data-r="2">🙂 Bine</button><button class="r4" data-r="3">😎 Ușor</button></div>`, (done) => {
    const reveal = () => { $('#txt').hidden = false; $('#show')?.remove(); };
    $('#show').onclick = reveal;
    voiceBox($('#vb'), { text: it.de, onHeard: reveal });
    $$('[data-r]').forEach((b) => b.onclick = () => { St.addXP(1); spStat().shadow = (spStat().shadow || 0) + 1; done(+b.dataset.r); });
  });
}
async function ShadowRun(level) {
  setTitle(`🔁 Shadowing ${level}`); const tok = navToken;
  const items = shuffle(shadowPool(level)).slice(0, 10);
  let good = 0;
  for (let i = 0; i < items.length; i++) if (await shadowStep(tok, items[i], { i, n: items.length, label: 'Shadowing' }) >= 2) good++;
  St.bonusOnce('shadow', 10, 'shadowing'); St.save();
  await screen(tok, `<div class="card center"><div class="big-emoji">🗣️</div><h2>Shadowing gata</h2><p>${good}/${items.length} propoziții ți-au ieșit bine.</p>
    <p class="muted small">Sfat: repetă aceleași propoziții și mâine — fluența vine din repetiție.</p><div class="xpwin">⭐ +${items.length + 10} puncte</div></div>
    <button id="fin" class="primary wide">Gata</button>`, (d) => { $('#fin').onclick = d; });
  back();
}
ShadowRun.tab = 'cards';

// ---- microfonul: te înregistrezi, te asculți și vezi ce a înțeles telefonul, cu greșelile marcate
const micMsg = (e) => (/denied|notallowed|permission/i.test(`${e?.name} ${e?.message}`) ? 'Permite accesul la microfon în setările telefonului.' : /notfound/i.test(String(e?.name)) ? 'Nu găsesc niciun microfon.' : e?.message || 'Microfonul nu merge.');
// ce s-a recunoscut (cuvintele greșite cu roșu) și, dacă diferă, propoziția corectă cu ce a lipsit
function heardHTML(r) {
  const pct = Math.round(r.score * 100); const perfect = r.score === 1;
  const verdict = perfect ? '🏆 Perfect' : pct >= 80 ? '✅ Aproape perfect' : pct >= 50 ? '🟡 Înțeles pe jumătate' : '❌ Greu de înțeles';
  return `<p><b class="${pct >= 80 ? 'okc' : pct >= 50 ? '' : 'badc'}">${verdict} · ${pct}%</b></p>
    <p class="muted">Ce s-a înțeles:</p><p class="heard" data-h="said">${r.said.map((w) => `<span class="${w.ok ? 'okc' : 'miss'}">${esc(w.w)}</span>`).join(' ')}</p>
    ${perfect ? '' : `<p class="muted">Corect (atinge un cuvânt subliniat ca să-l auzi):</p><p class="heard" data-h="model">${r.words.map((w) => (w.ok ? esc(w.w) : `<span class="miss say" data-say="${esc(w.w.replace(/[^\p{L}\d-]/gu, ''))}">${esc(w.w)}</span>`)).join(' ')}</p>`}`;
}
function voiceBox(el, { text = '', onHeard } = {}) {
  let url = null, on = false, turn = 0;
  const check = !!text && canListen();
  el.className = 'vbox';
  el.innerHTML = `<div class="row">${canRecord() ? '<button class="ghost" data-v="rec">🎙 Înregistrează-te</button>' : ''}<button class="ghost" data-v="me" hidden>▶ Ascultă-te</button></div><div class="vres small"></div>`;
  const b = (k) => $(`[data-v="${k}"]`, el); const res = $('.vres', el);
  const rb = b('rec');
  const show = (heard) => {
    if (!heard.length) { res.innerHTML = '<p>Nu am înțeles nimic. Vorbește mai aproape de telefon și încearcă din nou.</p>'; return; }
    const r = compareSpeech(text, heard);
    const s = spStat(); s.said = (s.said || 0) + 1; St.save();
    res.innerHTML = heardHTML(r);
    if (onHeard) onHeard(r);
  };
  // telefoane cu Android sub 13: recunoașterea cere să mai spui o dată propoziția
  const live = () => {
    res.innerHTML = '<p>Telefonul acesta nu poate verifica înregistrarea. Mai spune propoziția o dată, ca să vezi greșelile.</p><button class="ghost wide" data-v="ear">👂 Spune-o pentru verificare</button>';
    const eb = b('ear');
    eb.onclick = async () => {
      if (eb.classList.contains('recording')) { stopListening(); return; }
      const my = ++turn;
      eb.classList.add('recording'); eb.textContent = '👂 Vorbește acum…';
      try { const heard = await listen(); if (el.isConnected && my === turn) show(heard); }
      catch (e) { if (el.isConnected && my === turn) res.innerHTML = `<p>⚠️ ${esc(e.message)}</p>`; }
    };
  };
  const verify = async () => {
    const my = turn; res.innerHTML = '<p class="muted">⏳ Verific ce ai spus…</p>';
    try {
      const heard = await checkRecording((h) => compareSpeech(text, h).score === 1);
      if (!el.isConnected || my !== turn) return;
      if (heard) show(heard); else live();
    } catch (e) { if (el.isConnected && my === turn) res.innerHTML = `<p>⚠️ ${esc(e.message)}</p>`; }
  };
  if (rb) rb.onclick = async () => {
    rb.disabled = true;
    try {
      if (!on) {
        turn++; stopListening(); res.innerHTML = '';
        await startRecording({ check }); if (!el.isConnected) { stopRecording(); return; }
        on = true; b('me').hidden = true; rb.textContent = '⏹ Oprește'; rb.classList.add('recording');
      } else {
        url = await stopRecording(); on = false; rb.textContent = '🎙 Din nou'; rb.classList.remove('recording');
        if (url) { b('me').hidden = false; if (check) verify(); else playRecording(url); }
      }
    } catch (e) { on = false; rb.textContent = '🎙 Înregistrează-te'; rb.classList.remove('recording'); toast('⚠️ ' + micMsg(e)); }
    rb.disabled = false;
  };
  b('me').onclick = () => { if (url) { stopSpeech(); playRecording(url); } };
  return { url: () => url };
}
// Dictează într-un câmp de text (recunoașterea telefonului, fără AI). once = o singură replică.
async function dictate(btn, onText, { once = false } = {}) {
  if (btn._on) { btn._on = false; stopListening(); return; }
  const label = btn.textContent; btn._on = true; btn.classList.add('recording'); btn.textContent = once ? '👂 Vorbește…' : '⏹ Gata';
  let empty = 0;
  try {
    while (btn._on && btn.isConnected && empty < 2) {
      const h = await listen(); if (!btn.isConnected) break;
      if (h.length) { empty = 0; onText(h[0]); if (once) break; } else { empty++; if (once) { toast('Nu am auzit nimic. Încearcă din nou.'); break; } }
    }
  } catch (e) { toast('⚠️ ' + micMsg(e)); }
  btn._on = false; btn.classList.remove('recording'); btn.textContent = label;
}

// ---- întrebări orale pe tema capitolului
const curChapter = () => CHAPTERS.find((c) => LEVEL_ORDER.indexOf(c.level) >= startIdx() && chPct(c) < 0.8) || CHAPTERS.find((c) => chPct(c) < 0.8) || CHAPTERS[CHAPTERS.length - 1];
const oralStat = () => spStat().oral || (spStat().oral = {});
const oralItems = (ch) => ch.oral.map((q, i) => ({ ...q, key: `${ch.id}:${i}` }));
function askOral(tok, q, prog) {
  say(q.de);
  return screen(tok, `${progressHTML(prog)}
    <div class="card"><div class="tag">Întrebare orală</div><p class="big say" data-say="${esc(q.de)}">${esc(q.de)} 🔊</p>
      <details class="small"><summary>Traducere</summary><p class="muted">${esc(q.ro)}</p></details>
      <p class="muted small">Gândește-te 15–20 de secunde, apoi răspunde cu voce tare, 30–60 de secunde. Nu scrie răspunsul înainte.</p>
      <div id="vb"></div></div>
    <button id="model" class="ghost wide">👁 Arată un răspuns bun</button><div id="mres"></div>
    <p class="center small">Cum a mers?</p>
    <div class="rate r3c"><button class="r1" data-r="1">😕 Greu</button><button class="r3" data-r="2">🙂 Bine</button><button class="r4" data-r="3">😎 Ușor</button></div>`, (done) => {
    voiceBox($('#vb'));
    $('#model').onclick = () => { $('#model').remove(); $('#mres').innerHTML = `<div class="card"><h3>Un răspuns bun</h3><p class="say" data-say="${esc(q.model)}">${esc(q.model)} 🔊</p><p class="muted small">Ce ai spus altfel? Ia o propoziție care îți place și mai spune o dată răspunsul.</p></div>`; };
    $$('[data-r]').forEach((b) => b.onclick = () => { const o = oralStat(); o[q.key] = { r: +b.dataset.r, t: Date.now() }; St.addXP(3); St.save(); done(+b.dataset.r); });
  });
}
async function OralRun(chId) {
  const ch = CHAPTER[chId]; setTitle(`🎤 ${ch.title}`); const tok = navToken; const qs = oralItems(ch);
  for (let i = 0; i < qs.length; i++) await askOral(tok, qs[i], { i, n: qs.length, label: 'Vorbire' });
  St.today().steps.speak = 1; St.save(); back();
}
OralRun.tab = 'cards';
function OralHub(lvArg) {
  setTitle('🎤 Întrebări orale'); const lv = lvArg || currentLevel(); const o = oralStat();
  view.innerHTML = `<p class="muted small">Câte două întrebări pe tema fiecărui capitol. Răspunzi cu voce tare, te asculți și compari cu un răspuns bun.</p>
    <div class="chips lvchips">${LEVEL_ORDER.map((l) => `<button class="chip ${l === lv ? 'on' : ''}" data-lv="${l}">${l}</button>`).join('')}</div>
    ${CHAPTERS.filter((c) => c.level === lv).map((c) => { const n = oralItems(c).filter((q) => o[q.key]).length; return `<button class="step ${n === c.oral.length ? 'done' : ''}" data-or="${c.id}"><span class="ic">${c.icon}</span><span class="st"><b>${esc(c.title)}</b><span class="muted">${esc(c.oral[0].de)}</span></span><span class="muted small">${n}/${c.oral.length}</span></button>`; }).join('')}`;
  $$('[data-lv]').forEach((b) => b.onclick = () => OralHub(b.dataset.lv));
  $$('[data-or]').forEach((b) => b.onclick = () => go(OralRun, b.dataset.or));
}
OralHub.tab = 'cards';

// ---- vorbirea de azi: 4 propoziții repetate + o întrebare orală din capitolul curent (3–5 minute)
async function DailySpeak() {
  setTitle('🗣️ Vorbirea de azi'); const tok = navToken; const ch = curChapter();
  const own = shadowPool(ch.level, ch.id).filter((x) => x.de.split(/\s+/).length <= 12);
  const items = shuffle(own.length >= 4 ? own : shadowPool(ch.level)).slice(0, 4);
  const o = oralStat(); const age = (q) => (o[q.key] ? o[q.key].t + o[q.key].r * 864e5 * 5 : 0);
  const pool = CHAPTERS.filter((c) => c.idx <= ch.idx && c.level === ch.level).flatMap(oralItems);
  const q = oralItems(ch).find((x) => !o[x.key]) || pool.sort((a, b) => age(a) - age(b))[0];
  const n = items.length + 1;
  for (let i = 0; i < items.length; i++) await shadowStep(tok, items[i], { i, n, label: 'Repetă după model' });
  await askOral(tok, q, { i: n - 1, n, label: 'Răspunde liber' });
  St.today().steps.speak = 1; St.bonusOnce('dspeak', 10, 'vorbirea de azi'); St.save();
  await screen(tok, `<div class="card center"><div class="big-emoji">🗣️</div><h2>Ai vorbit germană azi</h2><p class="muted">Câteva minute în fiecare zi fac mai mult decât o oră pe săptămână.</p></div>
    <button id="fin" class="primary wide">Gata</button>`, (d) => { $('#fin').onclick = d; });
  back();
}
DailySpeak.tab = 'home';

// ---- joacă un rol într-un dialog
async function DialogRole(id) {
  const t = TEXT[id]; setTitle(`🎭 ${t.title}`); const tok = navToken;
  const d = dialogLines(t.de); const ro = plainLines(t.ro); const names = [...new Set(d.map((l) => l.who))];
  const pick = await screen(tok, `<div class="card"><h2>${esc(t.title)}</h2><p>Telefonul spune celelalte replici, tu le spui pe ale tale.</p>
      <h4>Cine ești?</h4><div class="seg" id="who">${names.map((n, i) => `<button data-n="${i}" class="${i ? '' : 'on'}">${esc(n)}</button>`).join('')}</div>
      <h4>Ce vezi?</h4><div class="seg" id="mode"><button data-m="de" class="on">Replica în germană</button><button data-m="ro">Doar traducerea</button></div></div>
    <button id="go" class="primary wide">▶ Începe</button>`, (done) => {
    let n = 0, m = 'de';
    $$('#who button').forEach((b) => b.onclick = () => { n = +b.dataset.n; $$('#who button').forEach((x) => x.classList.toggle('on', x === b)); });
    $$('#mode button').forEach((b) => b.onclick = () => { m = b.dataset.m; $$('#mode button').forEach((x) => x.classList.toggle('on', x === b)); });
    $('#go').onclick = () => done({ n, m });
  });
  const v = await dialogVoices(); const rate = St.settings().ttsRate || 0.9;
  const bub = (l, i) => `<div class="msg ${l.n === pick.n ? 'user' : 'assistant'}"><b class="small">${esc(l.who)}</b><br>${esc(l.text)} <span class="say" data-say="${esc(l.text)}">🔊</span><div class="small tr">${esc(ro[i] || '')}</div></div>`;
  let i = 0;
  while (i < d.length) {
    const from = i; while (i < d.length && d[i].n !== pick.n) i++;
    const heard = d.slice(from, i); const mine = d[i]; const at = i;
    await screen(tok, `${progressHTML({ i: at, n: d.length, label: 'Dialog' })}
      <div class="chat">${d.slice(Math.max(0, from - 2), from).map((l, k) => bub(l, Math.max(0, from - 2) + k)).join('')}${heard.map((l, k) => bub(l, from + k)).join('')}</div>
      ${mine ? `<div class="card"><div class="tag">Rândul tău · ${esc(mine.who)}</div>
        ${pick.m === 'de' ? `<p class="big">${esc(mine.text)}</p>` : `<p class="big">${esc(ro[at] || '')}</p><button id="show" class="linkbtn">👁 Arată în germană</button><p id="txt" class="big" hidden>${esc(mine.text)}</p>`}
        <button class="ghost say" data-say="${esc(mine.text)}">🔊 Cum sună</button><div id="vb"></div></div>` : ''}
      <button id="go" class="primary wide">${at + 1 < d.length ? 'Mai departe →' : 'Gata'}</button>`, (done) => {
      if (heard.length) speakSeq(heard.map((l) => ({ text: l.text, rate, ...v[l.n] })));
      const reveal = () => { const x = $('#txt'); if (x) x.hidden = false; $('#show')?.remove(); };
      const sh = $('#show'); if (sh) sh.onclick = reveal;
      if (mine) voiceBox($('#vb'), { text: mine.text, onHeard: reveal });
      $('#go').onclick = () => { stopSpeech(); done(); };
      window.scrollTo(0, document.body.scrollHeight);
    });
    i++;
  }
  txSave(id, 'role', 1); St.today().steps.speak = 1; St.addXP(5); St.save();
  await screen(tok, `<div class="card center"><div class="big-emoji">🎭</div><h2>Dialog jucat</h2><p class="muted">Schimbă rolul sau încearcă doar cu traducerea: așa trece din citit în vorbit.</p></div>
    <div class="row"><button id="again" class="ghost">↻ Alt rol</button><button id="fin" class="primary">Gata</button></div>`, (done) => { $('#fin').onclick = () => done(); $('#again').onclick = () => draw(); });
  back();
}
DialogRole.tab = 'cards';
function DialogHub(lvArg) {
  setTitle('🎭 Dialoguri'); const lv = lvArg || currentLevel();
  view.innerHTML = `<p class="muted small">Alegi un personaj și porți conversația cu telefonul. Fără AI, fără internet.</p>
    <div class="chips lvchips">${LEVEL_ORDER.map((l) => `<button class="chip ${l === lv ? 'on' : ''}" data-lv="${l}">${l}</button>`).join('')}</div>
    ${TEXTS.filter((t) => t.level === lv && dialogLines(t.de)).map((t) => `<button class="step ${txStat(t.id).role ? 'done' : ''}" data-dl="${t.id}"><span class="ic">${txStat(t.id).role ? '✅' : '🎭'}</span><span class="st"><b>${esc(t.title)}</b><span class="muted">${esc([...new Set(dialogLines(t.de).map((l) => l.who))].join(' · '))}</span></span><span class="chev">›</span></button>`).join('')}`;
  $$('[data-lv]').forEach((b) => b.onclick = () => DialogHub(b.dataset.lv));
  $$('[data-dl]').forEach((b) => b.onclick = () => go(DialogRole, b.dataset.dl));
}
DialogHub.tab = 'cards';

// ---- ascultare pe drum: română → pauză (spui tu) → germană de două ori → exemplu, fără să atingi telefonul
function driveItems(src) {
  const rate = St.settings().ttsRate || 0.9; const c = St.S().cards; const ch = curChapter();
  const word = (w) => ({ top: w.ro, main: w.de, sub: w.ex, seq: [{ text: roSpoken(w.ro), lang: 'ro-RO', rate: 1, pause: 2800 }, { text: w.de, rate, pause: 1200 }, { text: w.de, rate, pause: 700 }, ...(w.ex ? [{ text: w.ex, rate, pause: 1500 }] : [])] });
  const phr = (p) => ({ top: p.ro, main: p.de, sub: '', seq: [{ text: roSpoken(p.ro), lang: 'ro-RO', rate: 1, pause: 1500 + p.de.length * 60 }, { text: p.de, rate, pause: 1500 }, { text: p.de, rate, pause: 1500 }] });
  if (src === 'words') {
    const l = shuffle(WORDS.filter((w) => packOn(w) && c[w.id]?.reps && !c[w.id].known));
    return (l.length >= 10 ? l : [...l, ...shuffle(ch.words.filter((w) => packOn(w) && !l.includes(w)))]).slice(0, 40).map(word);
  }
  if (src === 'phrases') return shuffle(CHAPTERS.filter((x) => x.level === ch.level && x.idx <= ch.idx).flatMap((x) => x.phrases).filter((p) => !/…/.test(p.de))).slice(0, 40).map(phr);
  return null;
}
function DriveHub() {
  setTitle('🚗 Ascultare pe drum');
  view.innerHTML = `<div class="card"><p>Pornești și pui telefonul deoparte. Auzi în română, ai o pauză în care spui tu în germană, apoi auzi varianta corectă de două ori și un exemplu.</p>
      <p class="muted small">Ecranul trebuie să rămână aprins (aplicația îl ține aprins și îl întunecă). La volan nu atinge telefonul.</p></div>
    ${practiceRow('d-words', '📚', 'Cuvintele tale', 'cele în învățare, amestecate')}
    ${practiceRow('d-phrases', '💬', 'Fraze utile', 'din capitolele parcurse la nivelul tău')}
    ${practiceRow('d-texts', '🎧', 'Dialoguri și texte', 'unul după altul, la nivelul tău')}`;
  for (const k of ['words', 'phrases', 'texts']) $('#d-' + k).onclick = () => go(DriveRun, k);
}
DriveHub.tab = 'cards';
async function DriveRun(src) {
  setTitle('🚗 Ascultare pe drum'); const tok = navToken; const rate = St.settings().ttsRate || 0.9;
  let items = driveItems(src);
  if (!items) {
    const v = await dialogVoices(); const lv = curChapter().level;
    items = shuffle(TEXTS.filter((t) => t.level === lv)).slice(0, 12).map((t) => { const d = dialogLines(t.de);
      return { top: `${t.kind}`, main: t.title, sub: '', seq: [{ text: t.title, rate, pause: 900 }, ...(d ? d.map((l) => ({ text: l.text, rate, pause: 350, ...v[l.n] })) : t.de.split('\n').flatMap(sentences).map((x) => ({ text: x, rate, pause: 300 }))), { text: '', pause: 1800 }] }; });
  }
  if (tok !== navToken) return;
  const release = await keepAwake(); if (tok !== navToken) { release(); return; }
  let i = 0, run = 0, playing = true;
  view.innerHTML = `<div class="card drive center"><div class="muted" id="dn"></div><p id="dt" class="big"></p><p id="dm" class="word"></p><p id="ds" class="muted"></p></div>
    <div class="row drv"><button id="pv" class="ghost" aria-label="Înapoi">⏮</button><button id="pp" class="primary">⏸</button><button id="nx" class="ghost" aria-label="Înainte">⏭</button></div>`;
  document.body.classList.add('driving');
  const show = () => { const x = items[i]; $('#dn').textContent = `${i + 1} / ${items.length}`; $('#dt').textContent = x.top; $('#dm').textContent = x.main; $('#ds').textContent = x.sub || ''; };
  const quit = setInterval(() => { if (tok !== navToken) { clearInterval(quit); document.body.classList.remove('driving'); release(); } }, 300);
  const play = async () => {
    const my = ++run; playing = true; $('#pp').textContent = '⏸';
    while (my === run && tok === navToken && i < items.length) {
      show(); lastAct = Date.now();
      const ok = await speakSeq(items[i].seq);
      if (my !== run || tok !== navToken) return;
      if (!ok) { pause(); return; }
      i++; if (i === 10) St.bonusOnce('drive', 10, 'ascultare pe drum');
    }
    if (tok !== navToken) return;
    i = 0; pause(); $('#dm').textContent = 'Gata! 🎉'; $('#dt').textContent = ''; $('#ds').textContent = 'Apasă ▶ ca să reiei.';
  };
  const pause = () => { run++; playing = false; stopSpeech(); $('#pp').textContent = '▶'; };
  $('#pp').onclick = () => (playing ? pause() : play());
  $('#nx').onclick = () => { i = Math.min(items.length - 1, i + 1); play(); };
  $('#pv').onclick = () => { i = Math.max(0, i - 1); play(); };
  play();
}
DriveRun.tab = 'cards';

// ---- role-play
function RolePlay(id) {
  const r = ROLEPLAYS.find((x) => x.id === id); setTitle(`${r.icon} ${r.title}`);
  const ai = AI.configured();
  view.innerHTML = `<div class="card"><div class="tag">${r.level} · role-play</div><h2>${esc(r.title)}</h2><p>${esc(r.setting)}</p>
      <h4>Obiectivele tale</h4><ul>${r.goals.map((g) => `<li>${esc(g)}</li>`).join('')}</ul>
      <h4>Fraze utile</h4><div class="phr">${r.phrases.map((p) => `<span class="chip say" data-say="${esc(p)}">${esc(p)}</span>`).join('')}</div>
      <p class="muted small">Răspunzi vorbind (telefonul scrie ce ai spus) sau tastând. Partenerul îți răspunde cu voce. La final primești o evaluare strictă.</p></div>
    ${ai ? '<button id="go" class="primary wide">▶ Începe conversația</button>' : '<div class="card muted small">Pentru conversație ai nevoie de cheia API: Setări → Profesor AI.</div>'}`;
  if (ai) $('#go').onclick = () => { back(); go(RolePlayChat, id); };
}
RolePlay.tab = 'cards';
function rpSystem(r) {
  return `Du spielst in einem Rollenspiel für Deutschlernende die Rolle: ${r.role}. Situation (für den Lernenden, auf Rumänisch): ${r.setting}
Niveau des Lernenden: ${r.level} (GER). Sprich NUR Deutsch, passend zum Niveau ${r.level}: kurze, natürliche Sätze (1–3 Sätze pro Antwort).
Bleib immer in der Rolle. Korrigiere während des Gesprächs KEINE Fehler. Wenn der Lernende etwas Unverständliches schreibt, frag natürlich nach.
Führe das Gespräch so, dass der Lernende seine Ziele erreichen kann, aber nimm ihm die Arbeit nicht ab: ${r.goals.join('; ')}.`;
}
function RolePlayChat(id) {
  const r = ROLEPLAYS.find((x) => x.id === id); setTitle(`${r.icon} ${r.title}`);
  const tok = navToken;
  const msgs = [{ role: 'assistant', content: r.start }];
  view.innerHTML = `<div class="card small"><b>Obiective:</b> ${r.goals.map(esc).join(' · ')}</div>
    <div id="chat" class="chat"></div>
    <div class="card form"><textarea id="rin" rows="3" placeholder="Răspunde în germană…" spellcheck="false"></textarea>
      <div class="uml">${['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'].map((c) => `<button data-c="${c}">${c}</button>`).join('')}</div>
      ${canListen() ? '<button id="mic" class="ghost wide">🎙 Răspunde vorbind</button>' : ''}
      <div class="row"><button id="snd" class="primary">Trimite</button><button id="end" class="ghost">🏁 Termină și evaluează</button></div></div>`;
  const box = $('#chat');
  const show = (m) => { box.insertAdjacentHTML('beforeend', m.role === 'assistant' ? `<div class="msg assistant"><span class="say" data-say="${esc(m.content)}">🔊</span> ${esc(m.content)}</div>` : `<div class="msg user">${esc(m.content)}</div>`); };
  show(msgs[0]); say(r.start);
  const inp = $('#rin');
  $$('.uml button').forEach((b) => b.onclick = () => { inp.setRangeText(b.dataset.c, inp.selectionStart, inp.selectionEnd, 'end'); inp.focus(); });
  let busy = false;
  const mic = $('#mic'); if (mic) mic.onclick = () => dictate(mic, (x) => { inp.value = x; if (!busy) $('#snd').click(); }, { once: true });
  $('#snd').onclick = async () => {
    const text = inp.value.trim(); if (!text || busy) return;
    busy = true; inp.value = ''; msgs.push({ role: 'user', content: text }); show(msgs.at(-1));
    box.insertAdjacentHTML('beforeend', '<div class="msg assistant typing" id="typing">…</div>');
    try {
      const reply = await AI.ask(rpSystem(r), [{ role: 'user', content: '(Beginn des Rollenspiels – bitte fang an.)' }, ...msgs.slice(-24)], { maxTokens: 300 });
      if (tok !== navToken) return;
      $('#typing')?.remove(); msgs.push({ role: 'assistant', content: reply.trim() }); show(msgs.at(-1)); say(reply.trim());
    } catch (e) { $('#typing')?.remove(); box.insertAdjacentHTML('beforeend', `<div class="msg err">⚠️ ${esc(e.message)}</div>`); }
    busy = false; window.scrollTo(0, document.body.scrollHeight);
  };
  $('#end').onclick = async () => {
    if (msgs.filter((m) => m.role === 'user').length < 2) { toast('Scrie cel puțin 2 replici înainte de evaluare.'); return; }
    $('#end').disabled = true; $('#end').textContent = 'Se evaluează…';
    try {
      const transcript = msgs.map((m) => `${m.role === 'user' ? 'LERNENDER' : 'PARTNER'}: ${m.content}`).join('\n');
      const raw = await AI.ask(`Du bist ein strenger, fairer Prüfer für Deutsch als Fremdsprache (Niveau ${r.level}). Bewerte NUR die Beiträge des LERNENDEN. Antworte ausschließlich mit JSON, Erklärungen auf Rumänisch.`,
        [{ role: 'user', content: `Situation: ${r.setting}\nZiele: ${r.goals.map((g, i) => `${i + 1}. ${g}`).join(' ')}\n\nGespräch:\n${transcript}\n\nJSON-Format: {"score":0-100,"goals":[{"goal":"…","done":true/false,"comment":"…(ro)"}],"corrections":[{"wrong":"…","right":"…","why":"…(ro)"}],"better":["natürlichere Formulierung …"],"summary":"2–3 propoziții în română"}. Sei streng: Ziele nur als erreicht werten, wenn sie klar erfüllt sind; jeden Grammatik-/Wortschatzfehler aufführen (max. 8).` }], { json: true, maxTokens: 1500 });
      const ev = AI.parseJSON(raw); const sc = Math.max(0, Math.min(100, Math.round(+ev.score || 0)));
      const s = spStat(); s[id] = { best: Math.max(s[id]?.best || 0, sc), last: sc, t: Date.now() }; St.bonusOnce('rp:' + id, 20, 'role-play'); St.save();
      for (const c of ev.corrections || []) St.recordAttempt('sp:rp', false, { q: 'Role-play: ' + r.title, given: c.wrong, exp: c.right, why: c.why });
      if (tok !== navToken) return;
      view.innerHTML = `<div class="card center"><div class="big-emoji">${sc >= 80 ? '🏆' : sc >= 60 ? '👍' : '💪'}</div><h2>${esc(r.title)}</h2><div class="score">${sc}%</div><p>${esc(ev.summary || '')}</p><div class="xpwin">⭐ puncte pentru role-play</div></div>
        <div class="card"><h3>Obiective</h3>${(ev.goals || []).map((g) => `<div class="row-line"><span>${g.done ? '✅' : '❌'} ${esc(g.goal)}</span></div><div class="muted small">${esc(g.comment || '')}</div>`).join('')}</div>
        ${(ev.corrections || []).length ? `<div class="card"><h3>Corecturi</h3>${ev.corrections.map((c) => `<div class="mist"><div><s>${esc(c.wrong)}</s> → <b class="say" data-say="${esc(c.right)}">${esc(c.right)}</b></div><div class="muted small">${esc(c.why || '')}</div></div>`).join('')}</div>` : ''}
        ${(ev.better || []).length ? `<div class="card"><h3>Mai natural</h3><ul>${ev.better.map((b) => `<li class="say" data-say="${esc(b)}">${esc(b)}</li>`).join('')}</ul></div>` : ''}
        <div class="row"><button id="again" class="ghost">↻ Din nou</button><button id="fin" class="primary">Gata</button></div>`;
      $('#fin').onclick = () => back(); $('#again').onclick = () => { back(); go(RolePlayChat, id); };
    } catch (e) { $('#end').disabled = false; $('#end').textContent = '🏁 Termină și evaluează'; toast('⚠️ ' + e.message); }
  };
}
RolePlayChat.tab = 'cards';

// ---- Goethe Sprechen
function SprechenTask(id) {
  const t = SPRECHEN.find((x) => x.id === id); setTitle(`🎓 ${t.title}`);
  const tok = navToken; const s = spStat(); const ai = AI.configured();
  view.innerHTML = `<div class="card"><div class="tag">${t.level} · ${esc(t.teil)}</div><h2>${esc(t.title)}</h2>
      <p class="say" data-say="${esc(t.de)}">${esc(t.de)} 🔊</p><p class="muted small">${esc(t.ro)}</p>
      <h4>Puncte de atins</h4><div class="phr">${t.points.map((p) => `<span class="chip">${esc(p)}</span>`).join('')}</div>
      <h4>Fraze utile</h4><div class="phr">${t.phrases.map((p) => `<span class="chip say" data-say="${esc(p)}">${esc(p)}</span>`).join('')}</div></div>
    <div class="card"><h3>1. Pregătește-te (1–2 min), apoi vorbește cu voce tare</h3>
      <div class="row"><button id="tmr" class="ghost">⏱ Pornește cronometrul 2:00</button><span id="clk" class="muted"></span></div>
      <div id="vb"></div>
      <h3>2. Textul a ceea ce ai spus</h3><p class="muted small">${canListen() ? 'Dictează (telefonul scrie ce aude, fără AI) sau tastează.' : 'Scrie pe scurt ce ai spus.'}</p>
      ${canListen() ? '<button id="dic" class="ghost wide">🎙 Dictează răspunsul</button>' : ''}${editorHTML(s[id]?.draft || '')}
      <div class="row"><button id="model" class="ghost">👁 Răspunsul-model</button>${ai ? '<button id="eval" class="primary">🧑‍🏫 Evaluează (AI)</button>' : '<button id="self" class="primary">✓ Am exersat</button>'}</div></div>
    <div id="res"></div>`;
  const ta = bindEditor(null, (v) => { s[id] = { ...(s[id] || {}), draft: v }; St.save(); });
  voiceBox($('#vb')); const dic = $('#dic'); if (dic) dic.onclick = () => dictate(dic, (x) => { ta.value = (ta.value.trim() + ' ' + x).trim(); ta.oninput(); });
  let iv = null;
  $('#tmr').onclick = () => { clearInterval(iv); let left = 120; const upd = () => { $('#clk').textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`; }; upd(); iv = setInterval(() => { if (tok !== navToken) { clearInterval(iv); return; } left--; upd(); if (left <= 0) { clearInterval(iv); $('#clk').textContent = '⏰ Timpul a expirat — vorbește!'; } }, 1000); };
  $('#model').onclick = () => { $('#res').innerHTML = `<div class="card"><h3>Răspuns-model</h3>${t.model.split('\n').map((p) => `<p class="say" data-say="${esc(p)}">${esc(p)}</p>`).join('')}<p class="muted small">Atinge un paragraf ca să-l asculți, apoi repetă-l (shadowing).</p></div>`; };
  const self = $('#self'); if (self) self.onclick = () => { s[id] = { ...(s[id] || {}), done: 1, t: Date.now() }; St.bonusOnce('sp:' + id, 15, 'examen oral exersat'); St.save(); toast('✓ Notat'); };
  const ev = $('#eval');
  if (ev) ev.onclick = async () => {
    const text = $('#wr').value.trim(); if (text.split(/\s+/).length < 15) { toast('Scrie mai mult (cel puțin 15 cuvinte).'); return; }
    ev.disabled = true; ev.textContent = 'Se evaluează…';
    try {
      const raw = await AI.ask(`Du bist ein strenger Prüfer für die mündliche Goethe-Prüfung Niveau ${t.level}. Die mündliche Antwort wurde von einer Spracherkennung mitgeschrieben oder abgetippt: Zeichensetzung, Groß- und Kleinschreibung nicht bewerten. Bewerte wie im Teil „Sprechen“. Antworte nur mit JSON, Erklärungen auf Rumänisch.`,
        [{ role: 'user', content: `Aufgabe: ${t.de}\nPunkte: ${t.points.join(', ')}\n\nAntwort:\n${text}\n\nJSON: {"score":0-100,"criteria":{"Aufgabenerfüllung":0-100,"Kohärenz":0-100,"Wortschatz":0-100,"Strukturen":0-100},"missing":["nicht behandelte Punkte"],"corrections":[{"wrong":"…","right":"…","why":"…(ro)"}],"improved":"verbesserte Version auf Niveau ${t.level}","comment":"2–3 propoziții în română"}` }], { json: true, maxTokens: 2000 });
      const e = AI.parseJSON(raw); const sc = Math.max(0, Math.min(100, Math.round(+e.score || 0)));
      s[id] = { ...(s[id] || {}), best: Math.max(s[id]?.best || 0, sc), last: sc, t: Date.now() }; St.bonusOnce('sp:' + id, 20, 'examen oral evaluat'); St.save();
      for (const c of e.corrections || []) St.recordAttempt('sp:oral', false, { q: 'Sprechen: ' + t.title, given: c.wrong, exp: c.right, why: c.why });
      if (tok !== navToken) return;
      $('#res').innerHTML = `<div class="card center"><div class="score">${sc}%</div><p>${esc(e.comment || '')}</p></div>
        <div class="card">${Object.entries(e.criteria || {}).map(([k, v]) => `<div class="row-sb small"><span>${esc(k)}</span><b>${Math.round(v)}%</b></div><div class="bar"><div class="${v < 60 ? 'bad' : v < 85 ? 'mid' : ''}" style="width:${Math.round(v)}%"></div></div>`).join('')}
        ${(e.missing || []).length ? `<p class="small">Lipsește: <b>${e.missing.map(esc).join(', ')}</b></p>` : ''}</div>
        ${(e.corrections || []).length ? `<div class="card"><h3>Corecturi</h3>${e.corrections.map((c) => `<div class="mist"><div><s>${esc(c.wrong)}</s> → <b>${esc(c.right)}</b></div><div class="muted small">${esc(c.why || '')}</div></div>`).join('')}</div>` : ''}
        ${e.improved ? `<div class="card"><h3>Versiune îmbunătățită</h3><p class="say" data-say="${esc(e.improved)}">${esc(e.improved)} 🔊</p></div>` : ''}`;
    } catch (err) { toast('⚠️ ' + err.message); }
    ev.disabled = false; ev.textContent = '🧑‍🏫 Evaluează (AI)';
  };
}
SprechenTask.tab = 'cards';

// ---------------------------------------------------------------- TABELE + CĂUTARE
function cellHTML(c) {
  if (c.startsWith('!')) return `<b class="hi">${c.slice(1)}</b>`;
  return c.replace(/!(\S+)/g, '<b class="hi">$1</b>');
}
function tableHTML(t) {
  return `<table class="ctab gtab"><tr>${t.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr>
    ${t.rows.map((r) => `<tr>${r.map((c, i) => `<td class="${i ? 'say' : 'muted'}" data-say="${esc(strip(c.replace(/!/g, '')).replace(/\([^)]*\)/g, ''))}">${cellHTML(c)}</td>`).join('')}</tr>`).join('')}</table>
    ${t.note ? `<div class="tip small">${t.note}</div>` : ''}`;
}
function GrammarTables(open) {
  setTitle('Tabele de gramatică');
  view.innerHTML = `<p class="muted small">Consultare rapidă. Atinge o formă ca s-o auzi. Timpurile verbale și verbele neregulate au paginile lor.</p>
    <div class="row"><button class="ghost" id="tn">⏱️ Timpurile verbale</button><button class="ghost" id="iv">🔤 Verbe neregulate</button></div>${RULES_BTN}
    ${TABLES.map((t) => `<details class="card" id="t-${t.id}" ${open === t.id ? 'open' : ''}><summary><b>${esc(t.title)}</b></summary>${tableHTML(t)}</details>`).join('')}`;
  bindSay(); bindRules();
  $('#tn').onclick = () => go(TenseHub); $('#iv').onclick = () => go(IrregHub);
  if (open) setTimeout(() => $('#t-' + open)?.scrollIntoView({ block: 'start' }), 50);
}
GrammarTables.tab = 'cards';

const fold = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss');
function searchAll(q) {
  const f = fold(q.trim()); if (f.length < 2) return null;
  const hit = (s) => fold(s).includes(f);
  const words = new Set();
  for (const w of Lex.lookup(q.trim())) if (w.id) words.add(w);
  for (const w of WORDS) { if (words.size > 40) break; if (hit(w.de) || hit(w.ro)) words.add(w); }
  const lexSet = new Set(Lex.lookup(q.trim()));
  const score = (w) => (lexSet.has(w) || fold(w.noun || w.de) === f ? 0 : fold(w.ro).split(/[^a-z]+/).includes(f) ? 1 : fold(w.noun || w.de).startsWith(f) ? 2 : 3);
  const ws = [...words].sort((a, b) => score(a) - score(b) || LEVEL_ORDER.indexOf(a.level) - LEVEL_ORDER.indexOf(b.level)).slice(0, 30);
  const verbs = C.IRREG.filter((v) => [v.inf, v.er, v.prt, v.perf, v.ro].some(hit)).slice(0, 10);
  const lessons = LESSONS.filter((l) => hit(l.title) || hit(l.sub || '')).slice(0, 10);
  const tables = TABLES.filter((t) => hit(t.title) || hit(t.kw));
  const texts = [...TEXTS, ...myTexts().map((t) => ({ ...t, my: true }))].filter((t) => hit(t.title) || hit(t.de)).slice(0, 10).map((t) => {
    const i = fold(t.de).indexOf(f); const snip = i >= 0 ? (i > 30 ? '…' : '') + t.de.slice(Math.max(0, i - 30), i + f.length + 40).replace(/\n/g, ' ') + '…' : '';
    return { t, snip };
  });
  return { ws, verbs, lessons, tables, texts };
}
function Search(q0 = '') {
  setTitle('Caută');
  view.innerHTML = `<input id="sq" type="search" placeholder="Cuvânt în germană sau română… (ex.: fuhr, Häuser, casă)" value="${esc(q0)}" autocapitalize="off" spellcheck="false">
    <div id="sres"><p class="muted small">Caută în vocabular (și forme ca <i>fuhr, Häuser, gegessen</i>), verbe neregulate, lecții, tabele și texte.</p></div>`;
  const inp = $('#sq'); let tm;
  const run = () => {
    const r = searchAll(inp.value); const box = $('#sres');
    if (!r) { box.innerHTML = '<p class="muted small">Scrie cel puțin 2 litere.</p>'; return; }
    const n = r.ws.length + r.verbs.length + r.lessons.length + r.tables.length + r.texts.length;
    box.innerHTML = !n ? '<div class="card muted">Nimic găsit.</div>' : `
      ${r.ws.length ? `<h3 class="sec">📚 Cuvinte</h3>${r.ws.map((w, i) => `<button class="step" data-sw="${i}"><span class="ic">${w.level}</span><span class="st"><b>${esc(w.de)}</b><span class="muted">${esc(w.ro)}${w.noun && pluralOf(w) ? ' · ' + esc(pluralOf(w)) : ''}</span></span><span class="chev">›</span></button>`).join('')}` : ''}
      ${r.verbs.length ? `<h3 class="sec">🔤 Verbe neregulate</h3>${r.verbs.map((v) => `<div class="card vline say" data-say="${esc(v.inf + ', ' + v.er + ', ' + v.prt + ', ' + v.perf)}"><b>${esc(v.inf)}</b> – ${esc(v.er)} – <b>${esc(v.prt)}</b> – <b>${esc(v.perf)}</b><div class="muted small">${esc(v.ro)} · ${v.level}</div></div>`).join('')}` : ''}
      ${r.tables.length ? `<h3 class="sec">📋 Tabele</h3>${r.tables.map((t) => `<button class="step" data-st="${t.id}"><span class="ic">📋</span><span class="st"><b>${esc(t.title)}</b></span><span class="chev">›</span></button>`).join('')}` : ''}
      ${r.lessons.length ? `<h3 class="sec">📘 Lecții</h3>${r.lessons.map((l) => `<button class="step" data-sl="${l.id}"><span class="ic">${l.level}</span><span class="st"><b>${esc(l.title)}</b><span class="muted">${esc(l.sub || '')}</span></span><span class="chev">›</span></button>`).join('')}` : ''}
      ${r.texts.length ? `<h3 class="sec">📰 Texte</h3>${r.texts.map(({ t, snip }) => `<button class="step" data-sx="${t.id}" data-my="${t.my ? 1 : ''}"><span class="ic">${t.my ? '📋' : t.level}</span><span class="st"><b>${esc(t.title)}</b><span class="muted">${esc(snip)}</span></span><span class="chev">›</span></button>`).join('')}` : ''}`;
    $$('[data-sw]', box).forEach((b) => b.onclick = () => wordSheet(r.ws[+b.dataset.sw], run));
    $$('[data-st]', box).forEach((b) => b.onclick = () => go(GrammarTables, b.dataset.st));
    $$('[data-sl]', box).forEach((b) => b.onclick = () => go(Lesson, b.dataset.sl));
    $$('[data-sx]', box).forEach((b) => b.onclick = () => (b.dataset.my ? go(MyTextRead, b.dataset.sx) : go(TextView, b.dataset.sx)));
  };
  inp.oninput = () => { clearTimeout(tm); tm = setTimeout(run, 250); };
  if (q0) run(); else setTimeout(() => inp.focus(), 50);
}
Search.tab = 'cards';

// ---------------------------------------------------------------- PUNCTE, SERIE, INSIGNE
const xpGoal = () => (St.settings().dailyGoal || 60) * 2;
const LV_NAMES = { A1: '🥉', A2: '🥉', B1: '🥈', B2: '🥈', C1: '🥇' };
function badgeDefs() {
  const s = St.S(); const g = s.game;
  const words = Gen.learnedWords().length; const best = streakBest();
  const les = LESSONS.filter((l) => s.lessons[l.id]?.done).length;
  const tx = Object.keys(s.texts || {}).length; const wr = Object.values(s.writing || {}).filter((w) => w.last !== undefined).length;
  const lp = Object.fromEntries(levelProgress().map((l) => [l.lv, l.tot]));
  const L = [
    ['first', '🌱', 'Primul pas', 'Termină prima lecție', les >= 1],
    ['les10', '📘', 'Gramatician', '10 lecții terminate', les >= 10],
    ['les50', '📗', 'Gramatician avansat', '50 de lecții terminate', les >= 50],
    ['w100', '📚', '100 de cuvinte', 'Învață 100 de cuvinte', words >= 100],
    ['w500', '📚', '500 de cuvinte', 'Învață 500 de cuvinte', words >= 500],
    ['w1000', '📚', '1.000 de cuvinte', 'Învață 1.000 de cuvinte', words >= 1000],
    ['w2500', '🏛️', '2.500 de cuvinte', 'Învață 2.500 de cuvinte', words >= 2500],
    ['s3', '🔥', '3 zile la rând', 'O serie de 3 zile', best >= 3],
    ['s7', '🔥', 'O săptămână', 'O serie de 7 zile', best >= 7],
    ['s30', '🔥', 'O lună', 'O serie de 30 de zile', best >= 30],
    ['s100', '💎', '100 de zile', 'O serie de 100 de zile', best >= 100],
    ['xp1k', '⭐', '1.000 de puncte', 'Adună 1.000 de puncte', g.xp >= 1000],
    ['xp5k', '🌟', '5.000 de puncte', 'Adună 5.000 de puncte', g.xp >= 5000],
    ['xp20k', '💫', '20.000 de puncte', 'Adună 20.000 de puncte', g.xp >= 20000],
    ['perfect', '💯', 'Perfect', 'O sesiune fără nicio greșeală', g.perfect >= 1],
    ['perfect10', '💯', 'Perfecționist', '10 sesiuni perfecte', g.perfect >= 10],
    ['tx10', '📰', 'Cititor', '10 texte citite sau ascultate', tx >= 10],
    ['wr5', '📝', 'Autor', '5 texte scrise', wr >= 5],
    ['irv50', '🔤', 'Stăpânul verbelor', '50 de verbe neregulate stăpânite', irvStats().mastered >= 50],
    ['exam', '🎓', 'Examen promovat', 'Promovează o simulare de examen', (s.exams || []).some((e) => e.pass)],
    ...LEVEL_ORDER.map((lv) => ['lv' + lv, LV_NAMES[lv], `Nivelul ${lv}`, `Termină 80% din nivelul ${lv}`, (lp[lv] || 0) >= 0.8]),
  ];
  const tier = Sup.tierOf(g.support);
  if (tier) L.push(['sup', tier.icon, tier.name, 'Ai susținut aplicația. Danke!', true]);
  return L.map(([id, ic, name, how, ok]) => ({ id, ic, name, how, ok }));
}
function checkBadges(silent) {
  const g = St.S().game; const fresh = [];
  for (const b of badgeDefs()) if (b.ok && !g.badges[b.id]) { g.badges[b.id] = Date.now(); fresh.push(b); }
  if (fresh.length) { St.save(); if (!silent) setTimeout(() => toast(`🏅 Insignă nouă: ${fresh.map((b) => b.ic + ' ' + b.name).join(', ')}`), 1600); }
}
function updateHud() {
  const h = $('#hud'); if (!h) return;
  h.innerHTML = `${flame()}${St.streak()} <b>⭐${St.S().game.xp}</b>`;
}
let badgeTimer;
St.onXP((n, why, froze) => {
  updateHud();
  const h = $('#hud'); if (h) { h.classList.remove('pop'); void h.offsetWidth; h.classList.add('pop'); }
  if (n >= 5 && why) toast(`⭐ +${n} · ${why}`);
  if (froze) setTimeout(() => toast('🧊 Ai câștigat o protecție de serie!'), 1800);
  const t = St.today();
  if ((t.xp || 0) >= xpGoal() && !(t.bonus || {}).goal) setTimeout(() => St.bonusOnce('goal', 10, '🎯 obiectivul zilei atins!'), 1200);
  clearTimeout(badgeTimer); badgeTimer = setTimeout(() => checkBadges(), 2500);
  rescheduleReminders();
});
function weekXP(off) {
  let x = 0; for (let i = 0; i < 7; i++) { const d = new Date(); d.setDate(d.getDate() - off * 7 - i); x += St.S().days[St.dayKey(d.getTime())]?.xp || 0; } return x;
}
function Rewards() {
  setTitle('Puncte și insigne');
  checkBadges(true);
  const g = St.S().game; const lv = St.levelOf(g.xp); const t = St.today();
  const days = []; for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const x = St.S().days[St.dayKey(d.getTime())] || {}; days.push({ d, xp: x.xp || 0, fr: x.frozen }); }
  const maxX = Math.max(xpGoal(), ...days.map((d) => d.xp));
  const w0 = weekXP(0), w1 = weekXP(1);
  const bs = badgeDefs(); const got = bs.filter((b) => g.badges[b.id]).length;
  view.innerHTML = `
    <div class="card center"><div class="lvbadge">${lv.n}</div><h2>Nivelul ${lv.n}</h2>
      <div class="bar"><div style="width:${Math.round(100 * lv.cur / lv.need)}%"></div></div>
      <div class="muted small">${lv.cur} / ${lv.need} puncte până la nivelul ${lv.n + 1} · total ⭐ ${g.xp}</div></div>
    <div class="tiles stiles">
      <div class="tile"><span class="tn">⭐ ${t.xp || 0}</span>azi · obiectiv ${xpGoal()}</div>
      <div class="tile"><span class="tn">🔥 ${St.streak()}</span>zile la rând · record ${streakBest()}</div>
      <div class="tile"><span class="tn">🧊 ${g.freezes}/2</span>protecții de serie</div>
      <div class="tile"><span class="tn">🏅 ${got}/${bs.length}</span>insigne</div>
    </div>
    <div class="card"><h3>Ultimele 7 zile</h3>
      <div class="chart small">${days.map((d) => `<div class="col"><div class="colbar ${d.xp >= xpGoal() ? '' : 'mid'}" style="height:${Math.round(100 * d.xp / maxX)}%"><span>${d.fr ? '🧊' : d.xp}</span></div><div class="muted small">${d.d.toLocaleDateString('ro-RO', { weekday: 'short' })}</div></div>`).join('')}</div>
      <p><b>Întrecerea cu tine însuți:</b> săptămâna aceasta ⭐ ${w0} · săptămâna trecută ⭐ ${w1} ${w0 > w1 ? '— 🏆 ai depășit-o!' : w1 ? `— mai ai ${w1 - w0 + 1} ca s-o depășești` : ''}</p></div>
    <div class="card"><h3>Insigne</h3><div class="badges">${bs.map((b) => `<div class="bdg ${g.badges[b.id] ? 'on' : ''}"><span>${b.ic}</span><b>${esc(b.name)}</b><small>${esc(b.how)}</small></div>`).join('')}</div></div>
    <details class="card"><summary><b>Cum câștigi puncte</b></summary>
      <ul class="small">
        <li>⭐ +1 pentru fiecare răspuns corect și fiecare cuvânt repetat</li>
        <li>⭐ +2 pentru fiecare cuvânt nou</li>
        <li>⭐ +5 la finalul unei sesiuni (+5 dacă e perfectă)</li>
        <li>⭐ +15 pentru o lecție terminată (+25 cu peste 90%)</li>
        <li>⭐ +10 pentru un text citit, ascultat sau dictat · +20 pentru un text scris</li>
        <li>⭐ +30 pentru un test de capitol trecut · +40 pentru un examen (+70 promovat)</li>
        <li>⭐ +25 când termini sesiunea zilei · +10 când atingi obiectivul zilei</li>
      </ul>
      <p class="small muted">Bonusurile pentru aceeași lecție, același text sau același test se primesc o singură dată pe zi.</p>
      <p class="small"><b>Seria 🔥</b> crește în fiecare zi în care aduni cel puțin 10 puncte. La fiecare 7 zile de serie primești o <b>protecție 🧊</b> (maximum 2). Dacă ratezi o zi, protecția se folosește automat și seria nu se pierde.</p>
    </details>`;
}
Rewards.tab = 'stats';

// ---------------------------------------------------------------- DESPRE, SUSȚINERE, FELICITĂRI
const sup = () => St.S().game.support;
const flame = () => (Sup.tierOf(sup()) ? '<span class="gold">🔥</span>' : '🔥');
const cheerOf = (k) => CHEERS[k][Math.floor(Math.random() * CHEERS[k].length)];
function confetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = document.createElement('div'); box.className = 'confetti';
  const cs = ['#f2b705', '#d2364b', '#1f6fd1', '#1c9a52', '#8e5bd0'];
  box.innerHTML = Array.from({ length: 60 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${cs[i % cs.length]};animation-delay:${(Math.random() * 0.9).toFixed(2)}s;animation-duration:${(2 + Math.random() * 1.6).toFixed(2)}s"></i>`).join('');
  document.body.appendChild(box); setTimeout(() => box.remove(), 4600);
}
function About() {
  setTitle('Despre aplicație');
  const on = Sup.available();
  const info = `Versiunea ${APP_VERSION} · nivelul ${curChapter()?.level || 'A1'}`;
  view.innerHTML = `<div class="card">${STORY.map((p) => `<p>${esc(p)}</p>`).join('')}${on ? `<p>${esc(STORY_ASK)}</p><button id="sup" class="primary wide">☕ Susține aplicația</button>` : ''}</div>
    <h3 class="sec">Sugestii și contact</h3>
    <div class="card"><p>${esc(FEEDBACK.text)}</p>
      <div class="modes">${FEEDBACK.buttons.map(([ic, kind, t]) => `<a class="mode" href="${esc(Sup.feedbackLink(CONTACT, kind, info))}" target="_blank" rel="noopener"><b>${ic} ${esc(t)}</b></a>`).join('')}</div>
      <div class="row-sb mailrow"><b>${esc(CONTACT)}</b><button id="cpm" class="ghost small">Copiază adresa</button></div>
      <p class="muted small">Se deschide aplicația ta de email. Versiunea și nivelul sunt completate deja, ca să înțeleg mai ușor problema.</p></div>
    <h3 class="sec">Cum folosești aplicația</h3>
    ${HOWTO.map(([ic, t, x], i) => `<div class="card tip1"><h3>${i + 1}. ${ic} ${esc(t)}</h3><p>${esc(x)}</p></div>`).join('')}
    ${THANKS.length ? `<div class="card"><h3>❤️ Mulțumiri</h3><p>${THANKS.map(esc).join(' · ')}</p></div>` : ''}
    <p class="muted small center">${esc(PRIVACY)}</p>
    <p class="muted small center">${esc(CREDITS)}</p>
    <p class="muted small center">VV Deutsch ${APP_VERSION}</p>`;
  const b = $('#sup'); if (b) b.onclick = () => go(Support);
  $('#cpm').onclick = async () => { try { await navigator.clipboard.writeText(CONTACT); toast('✅ Adresa a fost copiată'); } catch (e) { toast('Ține apăsat pe adresă ca s-o copiezi'); } };
}
About.tab = 'stats';
function Support() {
  if (!Sup.available()) return About();
  setTitle('Susține aplicația');
  const mine = Sup.tierOf(sup()); const shop = KOFI.replace(/\/$/, '') + '/shop';
  view.innerHTML = `
    ${mine ? `<div class="card center"><div class="big-emoji">${mine.icon}</div><h2>Ești ${esc(mine.name)}. Danke!</h2>
      ${mine.id !== 'brezel' ? `<p class="small">🧪 Laborator: ${LABS.filter((l) => !Sup.labOn(l.id)).map((l) => esc(l.name)).join(', ') || 'acum nu e nimic în testare; funcțiile noi îți apar automat, cu 2 săptămâni înainte.'}</p>` : ''}</div>` : ''}
    <div class="card"><p>${esc(STORY_SHORT)}</p><p>Cu susținerea ta fac următoarea funcție: <b>${esc(NEXT_FEATURE)}</b>.</p>
      <p class="muted small">Plătești o singură dată, doar dacă vrei. Toate lecțiile rămân gratuite pentru toți.</p></div>
    ${TIERS.map((t) => `<a class="step tier ${t.top ? 'top' : ''}" href="${esc(t.url || shop)}" target="_blank" rel="noopener"><span class="ic">${t.icon}</span>
      <span class="st"><b>${esc(t.name)} · ${t.price}${t.top ? ' <span class="toptag">recomandat</span>' : ''}</b><span class="muted">${esc(t.gives)}</span></span><span class="chev">›</span></a>`).join('')}
    <div class="card form"><h3>Am un cod de susținător</h3>
      <p class="muted small">Îl găsești în fișierul primit de la Ko-fi după plată.</p>
      <input id="code" placeholder="ex. KAFFEE-XXXXX-XXXXX" autocomplete="off" autocapitalize="characters" spellcheck="false">
      <div class="row"><button id="codeok" class="primary">Activează</button></div><div id="coderes" class="small"></div></div>`;
  $('#codeok').onclick = async () => {
    const t = await Sup.tierByCode($('#code').value);
    if (!t) { const r = $('#coderes'); if (r) r.textContent = '❌ Codul nu e bun. Verifică-l în fișierul de la Ko-fi.'; return; }
    Sup.applyTier(sup(), t); St.save(true); updateHud(); checkBadges(true);
    stack.pop(); go(ThankYou);
  };
}
Support.tab = 'stats';
function ThankYou() {
  setTitle('Danke!');
  const t = Sup.tierOf(sup());
  view.innerHTML = `<div class="card center"><div class="big-emoji">${t.icon}</div><h2>Vielen herzlichen Dank!</h2>
      <p class="say" data-say="Du bist großartig! Mit deiner Hilfe wird die App noch besser.">Du bist großartig! Mit deiner Hilfe wird die App noch besser.</p>
      <p class="muted small">Ești grozav! Cu ajutorul tău, aplicația devine și mai bună.</p>
      <p>${t.icon} Insigna <b>„${esc(t.name)}”</b> · <span class="gold">🔥</span> flacără aurie${t.id !== 'brezel' ? ' · 🧪 Laborator' : ''}</p>
      ${t.id === 'schnitzel' ? '<p class="small">Vrei numele tău pe pagina „Mulțumiri”? Trimite-mi-l printr-un mesaj pe Ko-fi.</p>' : ''}</div>
    <button id="fin" class="primary wide">Gern geschehen!</button>`;
  $('#fin').onclick = back; confetti();
}
ThankYou.tab = 'stats';

const chPassed = (c) => (St.S().chapters?.[c.id]?.best || 0) >= 0.8;
function reached() {
  return Sup.milestones({ streak: St.streak(), levels: levelProgress().filter((l) => l.tot >= 0.8).map((l) => l.lv).reverse(),
    examPassed: (St.S().exams || []).some((e) => e.pass), chapters: CHAPTERS.filter(chPassed).map((c) => c.id) });
}
function celebrate() {
  const g = St.S().game; const seen = g.cel; const t = St.today();
  if (!g.celInit) { for (const m of reached()) seen[m.id] = 1; g.celInit = 1; St.save(); } // ce era deja atins (progres sau backup vechi) nu se mai sărbătorește
  if (t.words === undefined) { t.words = Gen.learnedWords().length; St.save(); } // pentru „acum 30 de zile”
  const all = reached(); const m = all.find((x) => !seen[x.id]); if (!m) return;
  const now = Date.now(); seen[m.id] = now;
  if (m.kind === 'streak') for (const [n] of Sup.STREAKS) if (n < m.n) seen['s' + n] = seen['s' + n] || now;
  if (m.kind === 'level') for (const x of all) if (x.kind === 'chapter') seen[x.id] = seen[x.id] || now; // nivelul acoperă și capitolul lui
  const ask = m.ask && Sup.available() && Sup.canAsk(sup());
  if (ask) sup().asked = now;
  St.save(true); go(Celebrate, m, ask);
}
// Capitolul propus după felicitare: mereu mai departe de ce tocmai a terminat.
function nextAfter(m) {
  const open = (c) => !chPassed(c) && chPct(c) < 0.8;
  if (m.kind === 'chapter') return CHAPTERS.slice(CHAPTERS.indexOf(CHAPTER[m.ch]) + 1).find(open) || curChapter();
  if (m.kind === 'level') return CHAPTERS.find((c) => LEVEL_ORDER.indexOf(c.level) > LEVEL_ORDER.indexOf(m.lv) && open(c)) || curChapter();
  return curChapter();
}
function Celebrate(m, ask) {
  setTitle('Felicitări!');
  const s = St.S(); const D = s.days; const key = m.kind === 'streak' ? m.id : m.kind;
  const total = Object.values(D).reduce((a, d) => ({ sec: a.sec + (d.time || 0), ok: a.ok + (d.ok || 0), bad: a.bad + (d.bad || 0) }), { sec: 0, ok: 0, bad: 0 });
  const n = m.id === 's7' ? 7 : 30; const last = Pr.period(D, n); const when = `în ultimele ${n === 7 ? '7 zile' : '30 de zile'}`;
  const words = Gen.learnedWords().length; const old = m.id === 's7' ? null : Pr.wordsMonthAgo(D, words);
  const cheer = CHEERS[key][Math.floor((s.game.cel[m.id] || 0) / 1000) % CHEERS[key].length];
  const tile = (top, sub) => `<div class="tile"><span class="tn">${top}</span>${sub}</div>`;
  const acc = Pr.accOf(total); const gain = Pr.accGain(D, n); const tiles = []; let extra = '', can = '';
  if (m.kind === 'chapter') {
    const ch = CHAPTER[m.ch]; const c = chStats(ch); const lv = CHAPTERS.filter((x) => x.level === ch.level); const done = lv.filter(chPassed).length;
    tiles.push(tile(`🏁 ${Math.round(s.chapters[m.ch].best * 100)}%`, 'la testul de capitol'));
    if (c.words) tiles.push(tile(`📚 ${c.learned}/${c.words}`, 'cuvinte din capitol'));
    if (c.les) tiles.push(tile(`📘 ${c.lesDone}/${c.les}`, 'lecții din capitol'));
    tiles.push(tile(`🔥 ${St.streak()}`, 'zile la rând'));
    extra = `<p class="small">Capitole terminate la ${ch.level}: <b>${done} din ${lv.length}</b></p><div class="bar"><div style="width:${Math.round(100 * done / lv.length)}%"></div></div>`;
    can = `<div class="card"><h3>Acum poți:</h3><ul class="goals">${ch.goals.map((g) => `<li>${esc(g)}</li>`).join('')}</ul></div>`;
  } else {
    const les = LESSONS.filter((l) => s.lessons[l.id]?.done).length;
    tiles.push(tile(`📚 ${words}`, `cuvinte învățate${Math.min(last.newc, words) ? `<br><b class="okc">+${Math.min(last.newc, words)}</b> ${when}` : ''}`));
    tiles.push(tile(`📘 ${les}`, `lecții terminate din ${LESSONS.length}`));
    tiles.push(tile(`⏱️ ${Pr.duration(total.sec)}`, `de studiu${last.active ? `<br>cam ${Math.round(last.sec / 60 / last.active)} min pe zi activă` : ''}`));
    if (acc !== null) tiles.push(tile(`🎯 ${acc}%`, `răspunsuri corecte${gain ? `<br><b class="okc">+${gain}</b> față de ${n === 7 ? 'săptămâna' : 'luna'} dinainte` : ''}`));
    tiles.push(tile(`🔥 ${St.streak()}`, `zile la rând · record ${streakBest()}`), tile(`⭐ ${s.game.xp}`, `puncte · nivelul ${St.levelOf(s.game.xp).n}`));
    if (m.kind === 'exam') {
      const e = s.exams.find((x) => x.pass);
      extra = `<p><b>Examen ${e.level}: ${e.total}%</b></p>${Object.entries(e.sec || {}).map(([k, v]) => `<div class="row-line"><span>${EX_SECT[k]}</span><b>${v}%</b></div>`).join('')}`;
    } else if (old !== null && old < words) extra = `<p>Acum o lună știai <b>${Pr.nr(old, 'cuvânt', 'cuvinte')}</b>, azi știi <b>${words}</b>.</p>`;
  }
  const weak = m.kind === 'chapter' ? null : weakRules()[0];
  const nx = nextAfter(m); const nxN = CHAPTERS.filter((c) => c.level === nx.level).indexOf(nx) + 1;
  const ic = m.kind === 'streak' ? flame() : { level: '🏆', exam: '🎓', chapter: '🎉' }[m.kind];
  view.innerHTML = `<div class="card center"><div class="big-emoji">${ic}</div><h2>${esc(TITLES[key].replace('{x}', m.lv || CHAPTER[m.ch]?.title || ''))}</h2>
      <p>${esc(cheer)}</p>${extra}</div>
    ${can}
    <h3 class="sec">Performanța ta</h3><div class="tiles stiles">${tiles.join('')}</div>
    <h3 class="sec">Mergi mai departe 💪</h3>
    <button class="step" id="nxt"><span class="ic">${nx.icon || '📘'}</span><span class="st"><b>${nx.level} · capitolul ${nxN}</b><span class="muted">${esc(nx.title)}</span></span><span class="chev">›</span></button>
    ${weak ? `<button class="step" id="weak"><span class="ic">🎯</span><span class="st"><b>Antrenament țintit</b><span class="muted">de întărit: ${esc(ruleTitle(weak.rule))} (${Math.round(weak.acc * 100)}%)</span></span><span class="chev">›</span></button>` : ''}
    ${ask ? `<div class="card center"><p class="muted small">${esc(STORY_SHORT)}</p><h3>Am meritat o cafea? ☕</h3><p>(Poți zice și nu, nu mă supăr 😄)</p>
      <p>Cu ea fac următoarea funcție: <b>${esc(NEXT_FEATURE)}</b>.</p>
      <div class="row eq"><button id="yes" class="primary">☕ Da, cu plăcere!</button><button id="no" class="ghost">😊 Poate altă dată</button></div></div>`
    : '<button id="no" class="primary wide">Continuă</button>'}`;
  const leave = (fn, ...a) => { stack.pop(); go(fn, ...a); };
  $('#no').onclick = back;
  $('#nxt').onclick = () => leave(Chapter, nx.id);
  const w = $('#weak'); if (w) w.onclick = () => leave(Targeted, null);
  const y = $('#yes'); if (y) y.onclick = () => leave(Support);
  if (Celebrate.done !== m) { Celebrate.done = m; confetti(); }
}
Celebrate.tab = 'home';

// ---- reamintiri zilnice (notificări locale)
function rescheduleReminders() {
  const st = St.settings(); if (!st.remind) return;
  clearTimeout(rescheduleReminders.t);
  rescheduleReminders.t = setTimeout(() => scheduleReminders({ hour: st.remindHour ?? 19, streak: St.streak(), doneToday: St.isActive(St.today()) }), 1500);
}

// ---------------------------------------------------------------- pornire
document.addEventListener('click', (e) => {
  const el = e.target.closest('.say');
  if (el && !el.closest('.lesson')) { e.stopPropagation(); const t = el.dataset.say || el.textContent; if (el.dataset.rate) sayAt(t, +el.dataset.rate); else say(t, el.dataset.lang); }
}, true);

let lastAct = Date.now();
['pointerdown', 'keydown'].forEach((ev) => document.addEventListener(ev, () => { lastAct = Date.now(); }, true));
setInterval(() => {
  if (document.visibilityState === 'visible' && Date.now() - lastAct < 120000) St.addTime(15);
}, 15000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') St.save(true); });

$('#back').onclick = back;
$('#gear').onclick = () => go(Settings);
$('#hud').onclick = () => go(Rewards);
$('#srch').onclick = () => go(Search);
if (!St.S().game.init) { // puncte inițiale din istoricul existent
  const s0 = St.S();
  s0.game.xp = Object.values(s0.days).reduce((a, d) => a + (d.ok || 0) + (d.rev || 0) + 2 * (d.newc || 0), 0)
    + 15 * Object.values(s0.lessons).filter((l) => l.done).length + 10 * Object.keys(s0.texts || {}).length + 20 * Object.keys(s0.writing || {}).length + 40 * (s0.exams || []).length;
  s0.game.init = 1; St.save(true); checkBadges(true);
}
{ const fz = St.applyFreezes(); if (fz) setTimeout(() => toast(`🧊 ${fz === 1 ? 'O protecție de serie a fost folosită' : 'Două protecții de serie au fost folosite'} — seria ta continuă!`), 800); }
updateHud(); rescheduleReminders();
setTimeout(germanVoices, 1500); // vocile se citesc din timp, ca primul dialog să pornească imediat
for (const f of [GrammarList, TenseHub, TenseView, TensePractice, IrregHub, IrregPractice, TextList, TextView, TextRead, TextListen, TextDictation, WritingList, ExamHub, TrapHub, PronHub, CultureHub, GrammarReview, Targeted]) f.tab = 'cards';
const TABS = { home: Home, cards: Cards, lessons: Lessons, ai: Teacher, stats: Stats };
$$('#nav button').forEach((b) => b.onclick = () => root(TABS[b.dataset.tab]));
onBackButton(() => {
  if ($('.overlay')) { $('.overlay').remove(); return true; }
  if (back()) return true;
  if (stack[0]?.fn !== Home) { root(Home); return true; }
  return false;
});
watchIcons(view);
await initLook();
root(Home);
if (sessionStorage.getItem('restored')) { sessionStorage.removeItem('restored'); toast(`✅ Progres restaurat: ⭐ ${St.S().game.xp} puncte, 🔥 serie ${St.streak()}`); }
onRestoredFile({ opened: (t) => go(Settings, t), failed: (m) => toast('❌ ' + m), content: () => St.exportData(APP_VERSION), saved: () => toast('✅ Backup salvat') });
