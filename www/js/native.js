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
