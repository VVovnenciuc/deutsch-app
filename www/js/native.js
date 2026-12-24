// Integrare nativă (Android): voce germană (TTS) și butonul Înapoi.
import { Capacitor, registerPlugin } from './vendor/capacitor-core.js';

export const isNative = Capacitor.isNativePlatform();
const TTS = isNative ? registerPlugin('TextToSpeech') : null;
// alt motor pentru română: cel german poate rămâne pe vocea germană dacă româna lipsește
const SL = isNative ? registerPlugin('SpeakLang') : null;
let onNoVoice = () => {};
export const whenNoVoice = (f) => { onNoVoice = f; };
const App = isNative ? registerPlugin('App') : null;

// ---- ieșirea audio „trează”
// După câteva secunde de liniște telefonul (sau casca Bluetooth) oprește ieșirea audio, iar repornirea
// înghite începutul primului cuvânt. Cât timp utilizatorul lucrează, redăm un zgomot de fond inaudibil,
// iar dacă ieșirea abia a pornit, așteptăm puțin înainte de a vorbi.
const WARM_MS = 350;       // cât durează trezirea ieșirii audio
const KEEP_MS = 20000;     // cât o ținem trează după ultima atingere
const NOISE = 0.0001;      // aprox. -80 dB; nu zero, fiindcă liniștea digitală poate fi tratată ca pauză
let actx = null, warmAt = 0, coolTimer = 0, seq = 0;

function coolAudio() {
  clearTimeout(coolTimer); warmAt = 0;
  if (actx) actx.suspend().catch(() => {});
}
function warmAudio() {
  if (!isNative) return;
  try {
    if (!actx) {
      actx = new AudioContext({ latencyHint: 'playback' });
      const buf = actx.createBuffer(1, actx.sampleRate, actx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * NOISE;
      const src = actx.createBufferSource();
      src.buffer = buf; src.loop = true; src.connect(actx.destination); src.start();
    }
    if (!warmAt) { warmAt = Date.now(); actx.resume().catch(() => {}); }
    clearTimeout(coolTimer); coolTimer = setTimeout(coolAudio, KEEP_MS);
  } catch (e) { console.warn('audio', e); }
}
if (isNative) {
  for (const ev of ['pointerdown', 'keydown', 'input']) document.addEventListener(ev, warmAudio, { capture: true, passive: true });
  document.addEventListener('visibilitychange', () => { if (document.hidden) coolAudio(); });
}

// ---- vocea
// `stop()` din pluginul TTS lasă promisiunea lui `speak` neîncheiată, de aceea fiecare rostire se întrece cu un semnal de oprire.
let cancelCurrent = null;
function newTurn() { seq++; const f = cancelCurrent; cancelCurrent = null; if (f) f(); return seq; }
const clean = (text) => String(text || '').replace(/[|_]/g, ' ').replace(/\s+/g, ' ').trim();

// Rostește un text; true = s-a terminat, false = a fost oprit între timp.
async function utter(my, text, { rate = 0.9, lang = 'de-DE', pitch = 1, voice = null } = {}) {
  const t = clean(text); if (!t) return my === seq;
  const cancelled = new Promise((r) => { cancelCurrent = () => r(false); });
  warmAudio();
  const wait = warmAt ? warmAt + WARM_MS - Date.now() : 0;
  if (wait > 0) await new Promise((r) => setTimeout(r, wait));
  if (my !== seq) return false;
  let run;
  const foreign = !/^de/i.test(lang);
  if (SL && foreign) {
    run = SL.speak({ text: t, lang, rate }).then((r) => { if (r?.missing) onNoVoice(lang); return true; }, (e) => { console.warn('SpeakLang', e); return true; });
  } else if (TTS) {
    const o = { text: t, lang, rate, pitch, volume: 1.0, category: 'playback' };
    if (voice && Number.isInteger(voice.i)) o.voice = voice.i;
    run = TTS.speak(o).then(() => true, (e) => { console.warn('TTS', e); return true; });
  } else if ('speechSynthesis' in window) {
    run = new Promise((r) => {
      const u = new SpeechSynthesisUtterance(t);
      u.lang = lang; u.rate = rate; u.pitch = pitch;
      const vs = speechSynthesis.getVoices(); const v = (voice && vs[voice.i]) || vs.find((x) => x.lang && x.lang.startsWith(lang.slice(0, 2)));
      if (v) u.voice = v; else if (foreign && vs.length) { onNoVoice(lang); r(true); return; } // mai bine nimic decât cu accent german
      u.onend = () => r(true); u.onerror = () => r(true);
      speechSynthesis.speak(u);
      if (!vs.length) setTimeout(() => r(true), 300 + t.length * 20); // browser fără voci: nu rămânem blocați
    });
  } else return true;
  return (await Promise.race([run, cancelled])) && my === seq;
}
async function hush() {
  try { if (TTS) await Promise.all([TTS.stop(), SL.stop()].map((p) => p.catch(() => {}))); else if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) { /* ignore */ }
}

export async function speak(text, rate = 0.9) {
  if (!clean(text)) return false;
  const my = newTurn();
  await hush();
  return my === seq ? utter(my, text, { rate }) : false;
}
// Rostește mai multe replici la rând: [{text, rate, lang, pitch, voice, pause}] ; onItem(i) înainte de fiecare.
export async function speakSeq(items, onItem) {
  const my = newTurn();
  await hush();
  for (let i = 0; i < items.length; i++) {
    if (my !== seq) return false;
    if (onItem) onItem(i);
    if (items[i].text && !(await utter(my, items[i].text, items[i]))) return false;
    const p = items[i].pause ?? 250;
    if (p) await new Promise((r) => { const t = setTimeout(r, p); cancelCurrent = () => { clearTimeout(t); r(); }; });
  }
  return my === seq;
}
export async function stopSpeech() { newTurn(); await hush(); }

// Vocile germane instalate: [{i, name, lang, local}] (i = poziția cerută de plugin)
let voiceCache = null;
export async function germanVoices() {
  if (voiceCache?.length) return voiceCache;
  let list = [];
  try {
    if (TTS) list = (await TTS.getSupportedVoices()).voices || [];
    else if ('speechSynthesis' in window) list = speechSynthesis.getVoices();
  } catch (e) { console.warn('voices', e); }
  voiceCache = list.map((v, i) => ({ i, name: v.name || v.voiceURI || '', lang: v.lang || '', local: v.localService !== false }))
    .filter((v) => /^de/i.test(v.lang));
  return voiceCache;
}

// ---- microfonul: înregistrare (rămâne doar în memoria telefonului) și recunoașterea vorbirii
let rec = null;
export const canRecord = () => !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
const VC = isNative ? registerPlugin('VoiceCheck') : null;
// check = înregistrarea va fi și verificată (checkRecording): pe Android merge prin pluginul local, care păstrează sunetul brut
export async function startRecording({ check = false } = {}) {
  await stopSpeech(); stopPlayback();
  if (rec) await stopRecording();
  if (VC && check) { await VC.start(); rec = { vc: true }; return; }
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const mr = new MediaRecorder(stream); const chunks = [];
  mr.ondataavailable = (e) => { if (e.data?.size) chunks.push(e.data); };
  rec = { mr, stream, chunks }; mr.start();
  webHeard = check && WebSR ? webListen() : null;
}
export function stopRecording() {
  const r = rec; rec = null;
  if (!r) return Promise.resolve(null);
  if (r.vc) {
    return VC.stop().then(({ audio }) => (audio ? URL.createObjectURL(new Blob([Uint8Array.from(atob(audio), (c) => c.charCodeAt(0))], { type: 'audio/wav' })) : null)).catch(() => null);
  }
  webHeard?.stop();
  return new Promise((res) => {
    r.mr.onstop = () => { r.stream.getTracks().forEach((t) => t.stop()); res(r.chunks.length ? URL.createObjectURL(new Blob(r.chunks, { type: r.mr.mimeType || 'audio/webm' })) : null); };
    try { r.mr.stop(); } catch (e) { r.stream.getTracks().forEach((t) => t.stop()); res(null); }
  });
}
// în browser: recunoașterea merge în paralel cu înregistrarea
let webHeard = null;
function webListen(lang = 'de-DE') {
  const r = new WebSR(); r.lang = lang; r.maxAlternatives = 5; r.continuous = true;
  let out = [], bad = false;
  r.onresult = (e) => { out = [[...e.results].map((x) => x[0].transcript.trim()).join(' ')]; };
  r.onerror = (e) => { if (e.error !== 'no-speech') bad = true; };
  const done = new Promise((res) => { r.onend = () => res(bad && !out.length ? null : out); });
  try { r.start(); } catch (e) { return null; }
  return { done, stop: () => { try { r.stop(); } catch (e) { /* oprit deja */ } } };
}
// Ce s-a recunoscut în ultima înregistrare: lista de variante, [] dacă nu s-a auzit nimic,
// null dacă telefonul nu poate recunoaște dintr-o înregistrare (Android sub 13). enough(variante) = nu mai întreba alt motor.
export async function checkRecording(enough = () => true) {
  if (!VC) return webHeard ? webHeard.done : null;
  let all = [], error = 0, worked = false;
  for (let engine = 0, tries = 0; engine >= 0 && tries < 3; tries++) {
    const r = await VC.recognize({ engine, language: 'de-DE' });
    if (r.unsupported) break;
    if (r.error) error = r.error; else worked = true;
    all = all.concat(r.matches || []);
    if (all.length && enough(all)) break;
    engine = r.next;
  }
  if (!worked && !all.length && (error === 1 || error === 2)) throw new Error('Verificarea are nevoie de internet sau de limba germană descărcată pe telefon. Înregistrarea o poți asculta.');
  return worked || all.length ? all : null;
}
let player = null;
export function stopPlayback() { if (player) { player.pause(); const f = player._end; player = null; if (f) f(); } }
export function playRecording(url) {
  stopPlayback();
  const a = new Audio(url); player = a;
  return new Promise((res) => { a._end = res; a.onended = res; a.onerror = res; a.play().catch(res); });
}

const SR = isNative ? registerPlugin('SpeechRecognition') : null;
const WebSR = !isNative && (window.SpeechRecognition || window.webkitSpeechRecognition);
export const canListen = () => !!(SR || WebSR);
let listening = 0;
// Ascultă o dată și întoarce variantele auzite. Aruncă Error cu mesaj pentru utilizator.
export async function listen(lang = 'de-DE') {
  await stopSpeech(); stopPlayback(); if (rec) await stopRecording();
  if (SR) {
    if (!(await SR.available()).available) throw new Error('Telefonul nu are recunoaștere vocală. Instalează aplicația „Google” sau „Speech Services”.');
    let p = await SR.checkPermissions();
    if (p.speechRecognition !== 'granted') p = await SR.requestPermissions();
    if (p.speechRecognition !== 'granted') throw new Error('Permite accesul la microfon în setările telefonului.');
    listening++;
    try { const r = await SR.start({ language: lang, maxResults: 5, partialResults: false, popup: false }); return r.matches || []; }
    catch (e) {
      const m = String(e?.message || e);
      if (/no match|no speech|understand/i.test(m)) return [];
      if (/network|server/i.test(m)) throw new Error('Recunoașterea vocală are nevoie de internet sau de limba germană descărcată pe telefon.');
      if (/busy|client/i.test(m)) throw new Error('Microfonul e ocupat. Încearcă din nou.');
      throw new Error('Recunoașterea vocală nu a mers: ' + m);
    } finally { listening--; }
  }
  if (WebSR) {
    return new Promise((res, rej) => {
      const r = new WebSR(); r.lang = lang; r.maxAlternatives = 5; let out = [];
      r.onresult = (e) => { out = [...e.results[0]].map((x) => x.transcript); };
      r.onerror = (e) => (e.error === 'no-speech' ? res([]) : rej(new Error('Recunoașterea vocală nu e disponibilă aici.')));
      r.onend = () => res(out); r.start();
    });
  }
  throw new Error('Recunoașterea vocală merge doar în aplicația Android.');
}
export async function stopListening() { if (SR && listening) { try { await SR.stop(); } catch (e) { /* ignore */ } } }

// ține ecranul aprins (ascultare pe drum); întoarce funcția care îl eliberează
export async function keepAwake() {
  let lock = null, on = true;
  const ask = async () => { try { lock = await navigator.wakeLock?.request('screen'); } catch (e) { /* nu e disponibil */ } };
  const again = () => { if (on && !document.hidden) ask(); };
  document.addEventListener('visibilitychange', again); await ask();
  return () => { on = false; document.removeEventListener('visibilitychange', again); lock?.release().catch(() => {}); };
}

export async function openVoiceInstall() {
  if (TTS) { try { await TTS.openInstall(); } catch (e) { console.warn(e); } }
}

export function onBackButton(handler) {
  if (!App) return;
  App.addListener('backButton', () => {
    if (!handler()) App.exitApp();
  });
}

// ---- reamintiri zilnice: notificări locale (doar în aplicația Android)
const LN = isNative ? registerPlugin('LocalNotifications') : null;
export async function reminderPermission() {
  if (!LN) return false;
  try {
    let p = await LN.checkPermissions();
    if (p.display !== 'granted') p = await LN.requestPermissions();
    return p.display === 'granted';
  } catch (e) { console.error('notif', e); return false; }
}
export async function scheduleReminders({ hour = 19, streak = 0, doneToday = false, off = false } = {}) {
  if (!LN) return;
  try {
    const ids = [1, 2, 3, 4, 5, 6, 7].map((id) => ({ id }));
    await LN.cancel({ notifications: ids });
    if (off) return;
    const now = new Date(); const list = [];
    for (let i = 0; i < 7; i++) {
      const at = new Date(now); at.setDate(now.getDate() + i); at.setHours(hour, 0, 0, 0);
      if (at <= now || (i === 0 && doneToday)) continue;
      const s = i === 0 ? streak : 0;
      list.push({ id: i + 1, title: s ? `🔥 Seria ta de ${s} ${s === 1 ? 'zi' : 'zile'} te așteaptă` : '🇩🇪 E timpul pentru germană',
        body: s ? 'Câteva minute azi și seria continuă. Hai!' : 'O sesiune scurtă azi — 10 minute ajung ca să nu pierzi ritmul.',
        schedule: { at, allowWhileIdle: true } });
    }
    if (list.length) await LN.schedule({ notifications: list });
  } catch (e) { console.error('notif', e); }
}

// ---- backup: salvează textul într-un fișier. Android: fereastra „Salvează ca” (Descărcări, Drive…); browser: descărcare.
// Întoarce false dacă utilizatorul a renunțat.
const BF = isNative ? registerPlugin('BackupFile') : null;
export async function saveFile(name, data) {
  if (BF) {
    const { uri } = await BF.createFile({ name });
    if (!uri) return false;
    await BF.write({ uri, data });
    return true;
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' })); a.download = name;
  a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  return true;
}

// Alege un fișier și întoarce textul lui; null = utilizatorul a renunțat. Android: selectorul de documente (nu cel al WebView-ului).
export async function openFile() {
  if (BF) {
    try { const r = await BF.openFile(); return typeof r.text === 'string' ? r.text : null; }
    catch (e) { if (e.code !== 'NO_PICKER') throw e; }
  }
  return new Promise((resolve, reject) => {
    const i = document.createElement('input'); i.type = 'file'; i.hidden = true; document.body.appendChild(i);
    const end = (fn, v) => { i.remove(); fn(v); };
    i.oncancel = () => end(resolve, null);
    i.onchange = () => { const f = i.files[0]; if (!f) end(resolve, null); else f.text().then((t) => end(resolve, t), () => end(reject, new Error('Fișierul nu a putut fi citit.'))); };
    i.click();
  });
}
// Android poate închide aplicația cât timp alegi fișierul; rezultatul vine atunci la repornire.
export function onRestoredFile({ opened, failed, content, saved }) {
  if (!App || !BF) return;
  App.addListener('appRestoredResult', async (r) => {
    if (r.pluginId !== 'BackupFile') return;
    if (r.success === false) { failed((r.error && r.error.message) || 'Fișierul nu a putut fi folosit.'); return; }
    if (r.methodName === 'openFile' && r.data && typeof r.data.text === 'string') opened(r.data.text);
    if (r.methodName === 'createFile' && r.data && r.data.uri) {
      try { await BF.write({ uri: r.data.uri, data: content() }); saved(); } catch (e) { failed(e.message); }
    }
  });
}
