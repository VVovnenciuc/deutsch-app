# Backup prin fișier: salvare și restaurare în Android (pluginul BackupFile simulat) și în browser, text vechi, erori, rezultat primit după repornire.
import asyncio, functools, http.server, json, os, threading
from playwright.async_api import async_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); WWW = os.path.join(HERE, '..', '..', 'www')
SHOTS = os.environ.get('SHOTS', '/tmp/uishots'); os.makedirs(SHOTS, exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=WWW))
threading.Thread(target=srv.serve_forever, daemon=True).start()
U = f'http://127.0.0.1:{srv.server_port}/index.html'
NATIVE = """
window.CapacitorCustomPlatform = { name: 'android' }; window.bf = { calls: [], open: {}, listeners: [] };
const P = (name, ...ms) => ({ name, methods: ms.map((m) => ({ name: m, rtype: m === 'addListener' ? 'callback' : 'promise' })) });
window.Capacitor = {
  PluginHeaders: [P('TextToSpeech', 'speak', 'stop', 'getSupportedVoices'), P('App', 'addListener', 'exitApp'), P('BackupFile', 'createFile', 'write', 'openFile')],
  nativeCallback: (pl, m, o, cb) => { if (o.eventName === 'appRestoredResult') bf.listeners.push(cb); return 'cb'; },
  nativePromise: async (pl, m, o) => {
    if (pl !== 'BackupFile') return {};
    bf.calls.push([m, o]);
    if (m === 'createFile') return bf.cancel ? {} : { uri: 'content://x' };
    if (m === 'write' && bf.writeErr) throw new Error(bf.writeErr);
    if (m === 'openFile') { if (bf.openErr) throw new Error(bf.openErr); return bf.open; }
    return {};
  } };
"""
STATE = {'v': 1, 'cards': {f'x:{i}': {'reps': 2} for i in range(25)}, 'game': {'xp': 777, 'init': 1, 'celInit': 1}, 'settings': {'aiKey': 'cheie-secreta', 'newPerDay': 33}}
SEED = "if (!localStorage.getItem('deutsch_state_v1')) localStorage.setItem('deutsch_state_v1', %s);" % json.dumps(json.dumps(STATE))
async def main():
    async with async_playwright() as p:
        exe = os.environ.get('CHROME'); b = await p.chromium.launch(**({'executable_path': exe} if exe else {})); errs = []
        async def page(*init):
            cx = await b.new_context(viewport={'width': 390, 'height': 800}); pg = await cx.new_page(); pg.set_default_timeout(6000)
            pg.on('pageerror', lambda e: errs.append(str(e)))
            for s in init: await pg.add_init_script(s)
            await pg.goto(U); await pg.wait_for_selector('#nav'); await pg.wait_for_timeout(400); return pg
        # emoji-urile din text sunt imagini cu alt; se citesc la un loc cu textul
        res = lambda pg: pg.evaluate("() => { const c = document.querySelector('#bkres').cloneNode(true); c.querySelectorAll('img').forEach((i) => i.replaceWith(i.alt)); return c.textContent; }")
        async def says(pg, t):
            for _ in range(40):
                if t in await res(pg): return
                await pg.wait_for_timeout(50)
            raise AssertionError(f'lipsește „{t}”: {await res(pg)}')
        st = lambda pg: pg.evaluate("JSON.parse(localStorage.getItem('deutsch_state_v1'))")
        # Android: salvare
        pg = await page(NATIVE, SEED); await pg.click('#gear'); await pg.click('#exp'); await says(pg, '✅ Backup salvat: VV-Deutsch-backup-')
        calls = await pg.evaluate('bf.calls'); assert [c[0] for c in calls] == ['createFile', 'write'] and 'data' not in calls[0][1]
        file = calls[1][1]['data']; assert 'cheie-secreta' not in file and json.loads(file)['app'] == 'md.victor.deutsch'
        await pg.evaluate('bf.cancel = true'); await pg.click('#exp'); await says(pg, 'nu a fost salvat')
        await pg.evaluate("bf.cancel = false; bf.writeErr = 'Fișierul nu a putut fi scris.'"); await pg.click('#exp'); await says(pg, '❌ Fișierul nu a putut fi scris.')
        # Android: fiecare eroare are mesajul ei
        pg = await page(NATIVE); await pg.click('#gear')
        for t, m in [('', 'fișier gol'), (file[:-9], 'incomplet'), ('%PDF', 'alt tip de fișier'), ('{"app":"com.vvlearn.english","state":{"cards":{}}}', 'altă aplicație')]:
            await pg.evaluate('(t) => { bf.open = { text: t }; }', t); await pg.click('#imp'); await says(pg, m)
        await pg.evaluate('bf.open = {}'); await pg.click('#imp'); await says(pg, 'Nu ai ales')
        await pg.evaluate("bf.openErr = 'Fișierul nu a putut fi citit (IOException).'"); await pg.click('#imp'); await says(pg, 'IOException')
        # Android: renunțare, apoi restaurare
        await pg.evaluate("bf.openErr = null"); await pg.evaluate('(t) => { bf.open = { text: t }; }', file)
        await pg.click('#imp'); await says(pg, '25 de cuvinte, 777 de puncte'); await pg.screenshot(path=f'{SHOTS}/backup_confirmare.png')
        await pg.click('#bkno'); assert not (await st(pg) or {}).get('cards') if await pg.evaluate("localStorage.getItem('deutsch_state_v1')") else True
        await pg.click('#imp'); await pg.click('#bkyes'); await pg.wait_for_selector('#toast.show'); assert '777' in await pg.inner_text('#toast')
        s = await st(pg); assert len(s['cards']) == 25 and s['settings']['newPerDay'] == 33
        # text vechi (starea direct)
        pg = await page(NATIVE); await pg.click('#gear'); await pg.click('details summary'); await pg.fill('#bk', json.dumps(STATE)); await pg.click('#impt'); await pg.click('#bkyes')
        await pg.wait_for_selector('#toast.show'); assert (await st(pg))['game']['xp'] == 777
        # rezultat primit după ce Android a repornit aplicația
        pg = await page(NATIVE); assert await pg.evaluate('bf.listeners.length') == 1
        await pg.evaluate("(t) => bf.listeners[0]({ pluginId: 'BackupFile', methodName: 'openFile', success: true, data: { text: t } })", file); await says(pg, '777 de puncte')
        await pg.evaluate("bf.listeners[0]({ pluginId: 'BackupFile', methodName: 'createFile', success: true, data: { uri: 'content://y' } })"); await pg.wait_for_selector('#toast.show')
        assert 'Backup salvat' in await pg.inner_text('#toast') and (await pg.evaluate('bf.calls'))[-1][1]['uri'] == 'content://y'
        # browser: descărcare, apoi alegerea fișierului
        pg = await page(SEED); await pg.click('#gear')
        async with pg.expect_download() as d: await pg.click('#exp')
        path = await (await d.value).path(); pg = await page(); await pg.click('#gear')
        async with pg.expect_file_chooser() as fc: await pg.click('#imp')
        await (await fc.value).set_files(path); await pg.click('#bkyes'); await pg.wait_for_selector('#toast.show'); assert (await st(pg))['game']['xp'] == 777
        await b.close(); assert not errs, errs; print('backup: ok')
asyncio.run(main())
