// Integrare nativă (Android): voce germană (TTS) și butonul Înapoi.
import { Capacitor, registerPlugin } from './vendor/capacitor-core.js';

export const isNative = Capacitor.isNativePlatform();
const TTS = isNative ? registerPlugin('TextToSpeech') : null;
const App = isNative ? registerPlugin('App') : null;

export async function speak(text, rate = 0.9) {
  const t = String(text || '').replace(/[|_]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!t) return;
  try {
    if (TTS) {
      try { await TTS.stop(); } catch (e) { /* ignore */ }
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
