# Modul de repetare ales în Setări + „Nu știu” la testul de plasare.
import asyncio, os, http.server, threading, functools
from playwright.async_api import async_playwright
WWW = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'www')
OUT = os.environ.get('SHOTS', '/tmp/uishots'); os.makedirs(OUT, exist_ok=True)
CHROME = os.environ.get('CHROME')
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=WWW))
threading.Thread(target=srv.serve_forever, daemon=True).start()
SEED = """async()=>{const St=await import('./js/store.js');const D=await import('./js/data.js');St.S().cards={};St.S().miss={};St.settings().autoAudio=false;
  for(const w of D.WORDS.filter(w=>w.level==='A1'&&w.noun).slice(20,26)) St.setCard(w.id,{s:2,d:5,reps:3,lapses:0,due:Date.now()-1000,last:Date.now()-86400000*3}); St.save(true);}"""
async def main():
    errs = []
    async with async_playwright() as p:
        b = await p.chromium.launch(**({'executable_path': CHROME} if CHROME else {})); pg = await b.new_page(viewport={'width': 390, 'height': 800})
        pg.on('pageerror', lambda e: errs.append(str(e)))
        U = f'http://127.0.0.1:{srv.server_port}/index.html'
        shot = lambda n: pg.screenshot(path=f'{OUT}/rm_{n}.png')
        await pg.goto(U); await pg.wait_for_timeout(400)
        kinds = {'type': {'type'}, 'mc': {'mc'}, 'sentence': {'order'}, 'mix': {'type', 'mc', 'order'}}
        for mode, allowed in kinds.items():
            await pg.evaluate(SEED); await pg.goto(U); await pg.wait_for_timeout(300)
            await pg.click('#gear'); await pg.select_option('#rmode', mode)
            assert not await pg.locator('#tir').is_visible() and not await pg.locator('#rdir').is_visible()
            if mode == 'mc': await shot('setari')
            await pg.wait_for_timeout(500); await pg.goto(U); await pg.wait_for_timeout(300)  # alegerea se păstrează
            await pg.click('#nav [data-tab=cards]'); await pg.click('#rev'); await pg.wait_for_timeout(100)
            seen = []; got = set()
            while await pg.locator('.ex').count() and len(seen) < 40:
                k = 'type' if await pg.locator('#inp').count() else 'order' if await pg.locator('#chips').count() else 'mc'
                got.add(k); assert k in allowed, (mode, k)
                # la „Ascultă…” întrebarea nu conține cuvântul: îl luăm din butonul de redare
                seen.append(await pg.locator('.ex').evaluate("e=>e.querySelector('.q').textContent+(e.querySelector('.q [data-say]')?.dataset.say||'')"))
                if len(seen) == 1: await shot(mode)
                await pg.click('#skip' if k == 'type' else '#dk'); await pg.wait_for_timeout(30)
                assert await pg.locator('.fb.wrong').count()
                if len(seen) == 1: await shot(mode + '_nustiu')
                await pg.click('#cont'); await pg.wait_for_timeout(40)
            assert await pg.locator('#fin').count() and len(seen) == 18, (mode, len(seen))  # 6 cuvinte, fiecare revine de cel mult 2 ori
            assert len(set(seen)) == (12 if mode == 'sentence' else 18) or mode == 'mix', (mode, 'întrebare identică după greșeală', len(set(seen)))
            print(mode, 'tipuri', sorted(got), 'pași', len(seen))
        # la modul implicit rămân cartonașele
        await pg.evaluate(SEED); await pg.evaluate("async()=>{const St=await import('./js/store.js');St.settings().reviewMode='cards';St.settings().typingInReview=0;St.save(true)}")
        await pg.goto(U); await pg.wait_for_timeout(300); await pg.click('#nav [data-tab=cards]'); await pg.click('#rev'); await pg.wait_for_timeout(100)
        assert await pg.locator('.ro-front').count()
        # plasare: „Nu știu” peste tot → 0% la A1, testul se oprește
        await pg.goto(U); await pg.wait_for_timeout(300); await pg.click('#nav [data-tab=cards]'); await pg.click('#exams'); await pg.click('#plc'); await pg.click('#go')
        mc = 0
        for _ in range(60):
            if await pg.locator('#fin').count(): break
            if await pg.locator('.ex').count():
                if await pg.locator('.opt').count():
                    if not mc: await shot('plasare')
                    mc += 1; await pg.click('#dk')
                elif await pg.locator('#dk').count(): await pg.click('#dk')
                else: await pg.click('#skip')
            else: await pg.click('#go')
            await pg.wait_for_timeout(60)
        res = await pg.evaluate("async()=>(await import('./js/store.js')).S().placement")
        print('plasare: întrebări cu variante', mc, res['res'], res['start']); assert mc and res['res'] == {'A1': 0} and res['start'] == 'A1'
        await b.close()
    print('errors:', errs or 'none'); assert not errs
asyncio.run(main())
