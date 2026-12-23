// Integrare nativă (Android): voce germană (TTS) și butonul Înapoi.
import { Capacitor, registerPlugin } from './vendor/capacitor-core.js';

export const isNative = Capacitor.isNativePlatform();
const TTS = isNative ? registerPlugin('TextToSpeech') : null;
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

export async function speak(text, rate = 0.9) {
  const t = String(text || '').replace(/[|_]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!t) return;
  try {
    if (TTS) {
      const my = ++seq;
      warmAudio();
      const wait = warmAt ? warmAt + WARM_MS - Date.now() : 0;
      try { await TTS.stop(); } catch (e) { /* ignore */ }
      if (wait > 0) await new Promise((r) => setTimeout(r, wait));
      if (my !== seq) return; // între timp s-a cerut alt cuvânt sau oprirea
      await TTS.speak({ text: t, lang: 'de-DE', rate, pitch: 1.0, volume: 1.0, category: 'playback' });
      return;
    }
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(t);
      u.lang = 'de-DE'; u.rate = rate;
      const v = speechSynthesis.getVoices().find((x) => x.lang && x.lang.startsWith('de'));
      if (v) u.voice = v;
      speechSynthesis.speak(u);
    }
  } catch (e) { console.warn('TTS', e); }
}

export async function stopSpeech() {
  seq++;
  try { if (TTS) await TTS.stop(); else if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) { /* ignore */ }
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
