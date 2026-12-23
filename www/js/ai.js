// Profesorul AI — Claude (Anthropic) sau Gemini (Google), cu cheia utilizatorului.
import { settings } from './store.js';

export const DEFAULT_MODELS = { claude: 'claude-haiku-5-5', gemini: 'gemini-3.6-flash' };

export function configured() { return !!settings().aiKey; }

export async function ask(system, messages, { json = false, maxTokens = 2500 } = {}) {
  const st = settings();
  const provider = st.aiProvider || 'claude';
  const model = st.aiModel || DEFAULT_MODELS[provider];
  if (!st.aiKey) throw new Error('Nu ai setat cheia API (Setări → Profesor AI).');

  if (provider === 'claude') {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': st.aiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify({ model, max_tokens: maxTokens, system, messages }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(`Eroare Claude (${res.status}): ${data?.error?.message || 'necunoscută'}`);
    return (data.content || []).filter((b) => b.type === 'text').map((b) => b.text).join('\n');
  }

  // Gemini
  const body = {
    systemInstruction: { parts: [{ text: system }] },
    contents: messages.map((m) => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] })),
    generationConfig: { maxOutputTokens: maxTokens, ...(json ? { responseMimeType: 'application/json' } : {}) },
  };
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-goog-api-key': st.aiKey },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`Eroare Gemini (${res.status}): ${data?.error?.message || 'necunoscută'}`);
  return (data.candidates?.[0]?.content?.parts || []).map((p) => p.text || '').join('');
}

export function parseJSON(txt) {
  const s = txt.indexOf('{'), e = txt.lastIndexOf('}');
  if (s < 0 || e < s) throw new Error('Răspunsul AI nu conține JSON.');
  return JSON.parse(txt.slice(s, e + 1));
}

export function teacherSystem(ctx) {
  return `Ești profesorul de limba germană al utilizatorului acestei aplicații. Utilizatorul vorbește română și învață germana pentru viața de zi cu zi${ctx.domains ? ` și pentru domeniile: ${ctx.domains}. Când alegi exemple, folosește și situații din aceste domenii` : ''}.
Rolul tău: profesor răbdător, dar exigent. Explici în ROMÂNĂ, exemplele le dai în GERMANĂ (cu traducere). Folosești doar gramatica și vocabularul potrivite nivelului (nivel curent: ${ctx.level}).
Reguli:
- Corectezi FIECARE greșeală din ce scrie utilizatorul: arăți forma corectă și regula pe scurt.
- Când explici o regulă, dai 2–3 exemple scurte și un mic tabel dacă ajută.
- Nu inventa reguli. Dacă ceva are excepții, spune-le. Dacă nu ești sigur, spune asta.
- Fii concis: răspunsuri scurte, bine structurate (Markdown simplu: **bold**, liste).
- Încurajează repetarea și scrierea, nu doar recunoașterea.
Context despre progresul utilizatorului (din aplicație):
${ctx.summary}`;
}
