# Limba în care se citește: româna cu voce românească (pluginul SpeakLang, simulat), germana cu voce germană.
import asyncio, os, http.server, threading, functools
from playwright.async_api import async_playwright
WWW = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'www')
CHROME = os.environ.get('CHROME')
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=WWW))
threading.Thread(target=srv.serve_forever, daemon=True).start()
INIT = """
window.de = []; window.ro = []; window.noRo = false;
window.CapacitorCustomPlatform = { name: 'android' };
const H = (name, ...ms) => ({ name, methods: ms.map((m) => ({ name: m, rtype: m === 'addListener' ? 'callback' : 'promise' })) });
window.Capacitor = { PluginHeaders: [H('TextToSpeech', 'speak', 'stop', 'getSupportedVoices'), H('SpeakLang', 'speak', 'stop'), H('App', 'addListener', 'exitApp')],
  nativeCallback: async () => 'cb',
  nativePromise: async (p, m, o) => { if (m === 'getSupportedVoices') return { voices: [] };
    if (m === 'speak') { (p === 'SpeakLang' ? ro : de).push(o.text); await new Promise((r) => setTimeout(r, 10)); return p === 'SpeakLang' && noRo ? { missing: true } : { done: true }; } return {}; } };
"""
SEED = """async()=>{const St=await import('./js/store.js');const D=await import('./js/data.js');St.settings().reviewMode='mc';
  for(const w of D.WORDS.filter(w=>w.level==='A1'&&w.noun).slice(20,24)) St.setCard(w.id,{s:2,d:5,reps:3,lapses:0,due:Date.now()-1000,last:Date.now()-86400000*3}); St.save(true);}"""
async def main():
    errs = []
    async with async_playwright() as p:
        b = await p.chromium.launch(**({'executable_path': CHROME} if CHROME else {})); pg = await b.new_page(viewport={'width': 390, 'height': 800}); pg.set_default_timeout(5000)
        pg.on('pageerror', lambda e: errs.append(str(e))); await pg.add_init_script(INIT)
        U = f'http://127.0.0.1:{srv.server_port}/index.html'
        await pg.goto(U); await pg.wait_for_timeout(300); await pg.evaluate(SEED); await pg.wait_for_timeout(400); await pg.goto(U); await pg.wait_for_timeout(300)
        # repetare: la „Ce înseamnă?” greșit, varianta corectă în română
        await pg.click('#nav [data-tab=cards]'); await pg.click('#rev'); await pg.wait_for_timeout(100); n = 0
        while await pg.locator('.ex').count():
            means = 'Ce înseamnă' in await pg.locator('.q').inner_text()
            await pg.wait_for_timeout(450); await pg.evaluate('ro.length = de.length = 0'); await pg.click('#dk'); await pg.wait_for_timeout(450)
            r, d = await pg.evaluate('[ro, de]'); assert (len(r), len(d)) == ((1, 0) if means else (0, 1)), (means, r, d)
            if means:
                n += 1; await pg.click('.fb .say'); await pg.wait_for_timeout(450); assert len(await pg.evaluate('ro')) == 2
            await pg.click('#cont'); await pg.wait_for_timeout(40)
        assert n, 'nicio întrebare „Ce înseamnă?”'; print('„Ce înseamnă?” citite în română:', n)
        await pg.evaluate('ro.length = de.length = 0'); await pg.locator('.mist .say').first.click(); await pg.wait_for_timeout(450); print('de reținut:', await pg.evaluate('[ro, de]'))
        # pe drum: întâi româna, apoi germana
        await pg.goto(U); await pg.wait_for_timeout(300); await pg.click('#nav [data-tab=cards]'); await pg.evaluate('noRo = true'); await pg.click('#drive'); await pg.click('#d-phrases'); await pg.wait_for_timeout(600)
        assert await pg.evaluate('ro.length') == 1 and await pg.evaluate('de.length') == 0
        assert 'voce românească' in await pg.locator('#toast').inner_text(); await pg.wait_for_timeout(4500)
        print('pe drum:', await pg.evaluate('[ro, de]')); assert await pg.evaluate('de.length') >= 1
        await b.close()
    print('errors:', errs or 'none'); assert not errs
asyncio.run(main())
