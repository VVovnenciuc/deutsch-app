# Vorbire și ecranele noi din v2.0.4: înregistrare cu verificare, dialog cu rol, pe drum, cuvinte înainte de text,
# recapitulare, examen complet (setul 2), plasare, role-play cu voce. Pluginurile native și AI-ul sunt simulate.
import asyncio, os, http.server, threading, functools, json
from playwright.async_api import async_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); WWW = os.path.join(HERE, '..', '..', 'www')
OUT = os.environ.get('SHOTS', '/tmp/uishots/'); os.makedirs(OUT, exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=WWW))
threading.Thread(target=srv.serve_forever, daemon=True).start()
INIT = """
window.heardNext = null; window.spoken = []; window.voice = { heard: null, old: false, engines: [] };
window.CapacitorCustomPlatform = { name: 'android' };
const H = (name, ...ms) => ({ name, methods: ms.map((m) => ({ name: m, rtype: m === 'addListener' ? 'callback' : 'promise' })) });
window.Capacitor = {
  PluginHeaders: [H('TextToSpeech', 'speak', 'stop', 'getSupportedVoices'), H('App', 'addListener', 'exitApp'),
    H('LocalNotifications', 'checkPermissions', 'requestPermissions', 'cancel', 'schedule'),
    H('VoiceCheck', 'start', 'stop', 'recognize'),
    H('SpeechRecognition', 'available', 'start', 'stop', 'checkPermissions', 'requestPermissions', 'addListener')],
  nativeCallback: async () => 'cb',
  nativePromise: async (plugin, m, o) => {
    if (plugin === 'TextToSpeech' && m === 'speak') { spoken.push(o); await new Promise((r) => setTimeout(r, 20)); return {}; }
    if (plugin === 'TextToSpeech' && m === 'getSupportedVoices') return { voices: [{ lang: 'de-DE', name: 'de-a', voiceURI: 'de-a' }, { lang: 'de-DE', name: 'de-b', voiceURI: 'de-b' }] };
    if (plugin === 'SpeechRecognition') { if (m === 'available') return { available: true }; if (m === 'start') { await new Promise((r) => setTimeout(r, 60)); if (heardNext === null) throw new Error('No match'); return { matches: [heardNext] }; } return { speechRecognition: 'granted' }; }
    if (plugin === 'VoiceCheck') {
      if (m === 'stop') return { audio: 'UklGRiQAAABXQVZFZm10IBAAAAABAAEAgD4AAAB9AAACABAAZGF0YQAAAAA=' };
      if (m === 'recognize') { await new Promise((r) => setTimeout(r, 60)); if (voice.old) return { unsupported: true }; voice.engines.push(o.engine); return { matches: voice.heard[o.engine], error: 0, next: o.engine + 1 < voice.heard.length ? o.engine + 1 : -1 }; }
      return {};
    }
    return { display: 'denied' };
  } };
"""
async def answer(pg, stop):
    for _ in range(900):
        if await pg.locator(stop).count(): return
        if await pg.locator('.opt:not([disabled])').count(): await pg.click('.opt:not([disabled]) >> nth=0')
        elif await pg.locator('#inp:not([disabled])').count(): await pg.fill('#inp', 'x'); await pg.click('#chk')
        elif await pg.locator('#chips .chip:visible').count() and await pg.locator('#chk:not([disabled])').count(): await pg.locator('#chips .chip:visible').first.click(); await pg.click('#chk')
        else:
            for s in ['#cont', '#go']:
                if await pg.locator(s).count(): await pg.click(s); break
        await pg.wait_for_timeout(20)
    raise SystemExit('blocat la ' + stop + ': ' + (await pg.locator('#view').inner_text())[:300])
async def main():
    async with async_playwright() as p:
        exe = os.environ.get('CHROME')
        b = await p.chromium.launch(args=['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required'], **({'executable_path': exe} if exe else {}))
        cx = await b.new_context(viewport={'width': 390, 'height': 800}, permissions=['microphone']); pg = await cx.new_page(); pg.set_default_timeout(6000); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('response', lambda r: r.status >= 400 and errs.append(r.url))
        async def ai(route): await route.fulfill(status=200, content_type='application/json', body=json.dumps({'content': [{'type': 'text', 'text': 'Guten Tag! Was kann ich für Sie tun?'}]}))
        await pg.route('**/api.anthropic.com/**', ai)
        await pg.add_init_script(INIT)
        await pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html'); await pg.wait_for_timeout(500)
        async def shot(k): await pg.wait_for_timeout(300); await pg.screenshot(path=f'{OUT}sp_{k}.png', full_page=True)
        T = lambda t: pg.click(f'#nav [data-tab={t}]')
        # 1. dialog: te înregistrezi, te poți asculta și vezi greșelile
        await T('cards'); await pg.click('#speak'); await pg.click('#dlg'); await pg.click('[data-dl] >> nth=0'); await pg.click('#who button >> nth=1'); await pg.click('#go'); await pg.wait_for_timeout(400)
        assert not await pg.locator('[data-v=ear], [data-v=cmp]').count(), 'butoanele vechi au rămas'
        mine = await pg.locator('.card .big').first.inner_text(); words = mine.split()
        async def record(heard, old=False):
            await pg.evaluate('([h, o]) => { voice.heard = h; voice.old = o; voice.engines = []; }', [heard, old])
            await pg.click('[data-v=rec]'); await pg.wait_for_timeout(100); assert 'Oprește' in await pg.locator('[data-v=rec]').inner_text()
            await pg.click('[data-v=rec]'); await pg.wait_for_timeout(500)
            assert await pg.locator('[data-v=me]').is_visible(), 'nu te poți asculta'
            return (await pg.locator('.vres').inner_text()).replace('\n', ' | ')
        r = await record([[' '.join(['falsch'] + words[1:])]]); print('cu greșeală:', r); await shot('heard')
        assert await pg.locator('[data-h=said] .miss').all_inner_texts() == ['falsch'] and await pg.locator('[data-h=model] .miss').all_inner_texts() == [words[0]], r
        r = await record([['falsch'], [mine]]); print('al doilea motor:', r); assert 'Perfect' in r and await pg.evaluate('voice.engines') == [0, 1], r
        r = await record([[]]); assert 'Nu am înțeles nimic' in r, r
        r = await record([], old=True); await pg.evaluate('(t) => { heardNext = t; }', mine); await pg.click('[data-v=ear]'); await pg.wait_for_timeout(300)
        assert 'Perfect' in await pg.locator('.vres').inner_text(), 'Android vechi: verificarea separată'
        await pg.evaluate('heardNext = null')
        # 2. două voci la un dialog
        await pg.evaluate('spoken.length = 0'); await T('lessons'); await pg.click('.chap >> nth=0'); 
        await pg.locator('[data-tx]', has_text='Im Deutschkurs').first.click(); await pg.click('#m-read'); await shot('preteach')
        assert 'Cuvinte de știut' in await pg.locator('#view').inner_text(), 'preTeach'
        await pg.click('#go'); await shot('text'); await pg.locator('.playbar button').first.click(); await pg.wait_for_timeout(2500)
        v = await pg.evaluate("[...new Set(spoken.map((x) => x.voice + '/' + x.pitch))]"); print('voci folosite:', v); assert len(v) == 2, 'dialogul nu are două voci'
        # 3. recapitulare
        await T('lessons'); await pg.click('[data-rc] >> nth=0'); await answer(pg, '#fin, #end, .score'); await shot('recap')
        # 4. pe drum: fundal și reluare
        await T('cards'); await pg.click('#drive'); await pg.click('#d-phrases'); await pg.wait_for_timeout(600); await shot('drive'); await pg.click('#pp'); await T('home'); await pg.wait_for_timeout(500)
        assert not await pg.evaluate("document.body.classList.contains('driving')"), 'driving a rămas'
        # 5. examen complet, setul 2
        await T('cards'); await pg.click('#exams'); await pg.click('[data-ex=A2][data-set="1"]'); await pg.click('#go')
        for _ in range(60):
            if await pg.locator('#wr').count(): break
            if await pg.locator('#play').count(): await pg.click('#play')
            if await pg.locator('#go').count(): await pg.click('#go')
            await answer(pg, '#wr, #go, #play')
        await pg.fill('#wr', 'Liebe Frau Klein, ich kann morgen leider nicht kommen. Ich bin krank und muss zum Arzt gehen. Viele Grüße'); await pg.click('#go'); await pg.wait_for_timeout(200)
        for k in await pg.locator('.pt').all(): await k.click()
        await pg.click('#go'); await pg.wait_for_timeout(200)
        for k in range(2):
            await pg.click('[data-v=rec]'); await pg.wait_for_timeout(500)
            if k == 0: await shot('sprechen')
            await pg.click('#go'); await pg.wait_for_timeout(400)
            assert await pg.locator('#me').count(), 'înregistrarea lipsește la autoevaluare'
            for c in await pg.locator('[data-p]').all(): await c.check()
            for q in ['flu', 'cor']: await pg.click(f'[data-k={q}] [data-v="100"]')
            if k == 0: await shot('sprechen2')
            await pg.click('#go'); await pg.wait_for_timeout(200)
        await shot('examen'); await pg.click('#fin'); await pg.wait_for_timeout(200)
        ex = await pg.evaluate("(async () => (await import('./js/store.js')).S().exams)()"); print('examen:', ex); assert ex[0]['set'] == 1 and ex[0]['sec']['sprechen'] == 100
        # 6. plasare
        await pg.click('#plc'); await pg.click('#go')
        for _ in range(30):
            if await pg.locator('#fin').count(): break
            if await pg.locator('#play').count(): await shot('plasare'); await pg.click('#go')
            await answer(pg, '#fin, #play')
        await shot('plasare2'); await pg.click('#fin')
        # 7. role-play cu voce
        await pg.click('#gear'); await pg.fill('#key', 'test'); await pg.dispatch_event('#key', 'change'); await T('cards'); await pg.click('#speak'); await pg.click('[data-rp] >> nth=0'); await pg.click('#go'); await pg.wait_for_timeout(200)
        await pg.evaluate("heardNext = 'Hallo, ich heiße Laura'"); await pg.click('#mic'); await pg.wait_for_timeout(700); await shot('ai')
        chat = await pg.locator('#chat').inner_text(); assert 'ich heiße Laura' in chat and 'Was kann ich' in chat, chat
        print('errors:', errs or 'none'); await b.close()
        assert not errs
asyncio.run(main())
