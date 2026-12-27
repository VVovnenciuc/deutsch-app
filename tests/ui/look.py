"""Aspectul: bara de jos trasă cu degetul, insula din titlu, culoarea la notare, cardul „Aspect” din Setări.
CHROME=/cale/chrome pentru alt Chromium; capturi în $SHOTS (implicit /tmp/uishots)."""
import asyncio, functools, http.server, json, os, pathlib, threading
from playwright.async_api import async_playwright

WWW = pathlib.Path(__file__).resolve().parents[2] / 'www'
SHOTS = pathlib.Path(os.environ.get('SHOTS', '/tmp/uishots')); SHOTS.mkdir(parents=True, exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=str(WWW)))
threading.Thread(target=srv.serve_forever, daemon=True).start()
CHROME = os.environ.get('CHROME')
# trei cuvinte de repetat, doar cartonașe
SEED = """if (!localStorage.deutsch_state_v1) { const cards = {}; for (const w of WORDS_IDS) cards[w] = { s: 3, d: 5, due: Date.now() - 864e5, last: Date.now() - 4 * 864e5, reps: 1, lapses: 0, ivl: 3 };
localStorage.deutsch_state_v1 = JSON.stringify({ v: 1, cards, settings: { typingInReview: 0, autoAudio: false, domSeen: true } }); }"""

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(**({'executable_path': CHROME} if CHROME else {}))
        url = f'http://127.0.0.1:{srv.server_port}/index.html'; p0 = await b.new_page(); await p0.goto(url)
        ids = await p0.evaluate("async () => (await import('./js/data.js')).WORDS.slice(0, 3).map((w) => w.id)"); await p0.close()
        cx = await b.new_context(viewport={'width': 400, 'height': 860}, has_touch=True, is_mobile=True)
        await cx.add_init_script(SEED.replace('WORDS_IDS', json.dumps(ids))); pg = await cx.new_page(); pg.set_default_timeout(5000); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(url); await pg.wait_for_timeout(700)
        look = lambda: pg.evaluate("async () => (await import('./js/store.js')).settings().look")
        root = lambda k: pg.evaluate("(k) => document.documentElement.dataset[k]", k)
        # valorile de pornire alese de Victor
        l = await look(); assert (l['color'], l['bg'], l['town'], l['scene'], l['city'], l['weather'], l['time'], l['icons'], l['nav'], l['nanim'], l['glass']) == ('negru', 'live', 1, 'ilustratie', 'auto', 'auto', 'auto', 'glass', 'island', 'ios', 1), l
        assert await pg.locator('.hero .scene svg').count() == 1 and await pg.evaluate("getComputedStyle(document.documentElement).scrollbarWidth") == 'none'
        # degetul tras pe bară: se deschide meniul deasupra căruia e lăsat
        cdp = await cx.new_cdp_session(pg); touch = lambda t, pts: cdp.send('Input.dispatchTouchEvent', {'type': t, 'touchPoints': [{'x': x, 'y': y} for x, y in pts]})
        for a, z in (('home', 'cards'), ('cards', 'stats'), ('stats', 'lessons'), ('lessons', 'home')):
            s, e = [await pg.locator(f'#nav [data-tab={t}]').bounding_box() for t in (a, z)]; y = s['y'] + 20; x0, x1 = s['x'] + s['width'] / 2, e['x'] + e['width'] / 2
            await touch('touchStart', [(x0, y)])
            for i in range(1, 6): await touch('touchMove', [(x0 + (x1 - x0) * i / 5, y)])
            await touch('touchEnd', []); await pg.wait_for_timeout(350)
            assert await pg.get_attribute('#nav .on', 'data-tab') == z, (a, z)
        # insula: se deschide din titlu, se închide trasă în sus
        await pg.click('#title'); await pg.wait_for_timeout(900); r = await pg.locator('#isle').bounding_box(); assert r['width'] > 350; await pg.screenshot(path=SHOTS / 'insula.png')
        x, y = r['x'] + 200, r['y'] + r['height'] - 10; await touch('touchStart', [(x, y)]); await touch('touchMove', [(x, y - 40)]); await touch('touchMove', [(x, y - 80)]); await touch('touchEnd', []); await pg.wait_for_timeout(600)
        assert await pg.locator('#isle, #iscr').count() == 0
        # cartonaș: sticla de sus ia culoarea butonului, apoi revine
        await pg.click('.hero .primary'); await pg.click('#show'); await pg.click('.rate .r3'); await pg.wait_for_timeout(200)
        assert await root('tint') == '1' and await pg.evaluate("document.documentElement.style.getPropertyValue('--tc')") == '#58bf87'; await pg.screenshot(path=SHOTS / 'notare.png')
        await pg.wait_for_timeout(900); assert await root('tint') is None
        assert await pg.locator('#hud img.emo').count() == 2, 'toate emoji-urile din contor devin pictograme'
        # Setări: cardul e ultimul, alegerile se aplică și rămân după repornire
        await pg.click('#gear'); await pg.wait_for_timeout(300); assert (await pg.locator('#view h3').all_inner_texts())[-1] == 'Aspect'
        # fără imaginea orașului în Setări; sticla se alege la sfârșitul cardului, sub animația barei
        assert await pg.locator('.lkset .scene, .lkset .lkprev').count() == 0
        assert await pg.evaluate("[...document.querySelectorAll('.lkset [data-k]')].slice(-3).map((x) => x.dataset.k).join()") == 'nanim,glass,glass'
        blur = lambda: pg.evaluate("getComputedStyle(document.querySelector('#nav'), '::before').backdropFilter")
        assert await root('glass') == '1' and 'blur' in await blur()
        await pg.evaluate("scrollTo(0, 0)"); await pg.wait_for_timeout(200); await pg.evaluate("scrollTo(0, 1e6)"); await pg.wait_for_timeout(700); assert await root('mini') == '1'
        await pg.evaluate("document.querySelector('.lkset [data-k=glass][data-v=\\'0\\']').click()"); await pg.wait_for_timeout(700); assert await root('glass') == '0' and await blur() == 'none'
        a, z = [await pg.locator(q).bounding_box() for q in ('#lens', '#nav .on')]; assert abs(a['x'] - z['x']) < 3, 'lentila stă pe meniul ales'
        await pg.evaluate("document.querySelector('#nav [data-tab=home]').click()"); await pg.wait_for_timeout(300)
        # stațiile: pașii zilei pe aceeași linie, accentul e galben cu text închis
        assert await pg.locator('.path > .step[data-b]').count() >= 3 and await pg.evaluate("getComputedStyle(document.querySelector('#go')).backgroundColor") == 'rgb(240, 185, 58)'
        await pg.click('#gear'); await pg.wait_for_timeout(200)
        for k, v in (('scene', 'neon'), ('city', 'koln'), ('weather', 'ploua'), ('time', 'noapte'), ('nanim', 'label')): await pg.select_option(f'.lkset [data-k={k}]', v); await pg.wait_for_timeout(150)
        assert [await b2.get_attribute('data-v') for b2 in await pg.locator('.lkico button').all()] == ['glass', 'grad', 'solar', 'flat']
        for k, v in (('icons', 'grad'), ('color', 'cer'), ('nav', 'full')): await pg.click(f'.lkset [data-k={k}][data-v={v}]'); await pg.wait_for_timeout(250)
        await pg.screenshot(path=SHOTS / 'aspect.png'); await pg.wait_for_timeout(500); await pg.reload(); await pg.wait_for_timeout(700)
        l = await look(); assert (l['scene'], l['city'], l['weather'], l['time'], l['nanim'], l['icons'], l['color'], l['nav'], l['glass']) == ('neon', 'koln', 'ploua', 'noapte', 'label', 'grad', 'cer', 'full', 0), l
        assert await root('tone') == 'light' and 'Köln' in await pg.inner_text('.scene')
        await pg.click('.scene'); await pg.wait_for_timeout(300); assert 'Köln' not in await pg.inner_text('.scene') and (await look())['city'] == 'koln', 'atingerea nu schimbă alegerea'
        await pg.click('#gear'); await pg.wait_for_timeout(200); await pg.click('.lkset [data-k=town][data-v="0"]'); await pg.wait_for_timeout(200); await pg.click('#nav [data-tab=home]'); await pg.wait_for_timeout(300)
        assert await pg.locator('.scene').count() == 0
        assert not errs, errs; await b.close(); print('look OK')
asyncio.run(main())
