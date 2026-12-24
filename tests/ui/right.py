"""„Răspunsul meu era tot corect”: prima atingere cere confirmare și expiră după 4 s, a doua acceptă răspunsul și trece mai departe.
CHROME=/cale/chrome pentru alt Chromium; capturi în $SHOTS (implicit /tmp/uishots)."""
import asyncio, functools, http.server, os, pathlib, threading
from playwright.async_api import async_playwright

WWW = pathlib.Path(__file__).resolve().parents[2] / 'www'
SHOTS = pathlib.Path(os.environ.get('SHOTS', '/tmp/uishots')); SHOTS.mkdir(parents=True, exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=str(WWW)))
threading.Thread(target=srv.serve_forever, daemon=True).start()
CHROME = os.environ.get('CHROME')

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(**({'executable_path': CHROME} if CHROME else {}))
        pg = await b.new_page(viewport={'width': 390, 'height': 800}); pg.set_default_timeout(5000); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html'); await pg.wait_for_selector('.hero')
        await pg.click('#nav [data-tab=cards]'); await pg.click('#new')
        for _ in range(5): await pg.click('#next'); await pg.wait_for_timeout(80)
        while await pg.locator('.opt').count():
            await pg.click('.opt >> nth=0'); await pg.click('#cont'); await pg.wait_for_timeout(80)
        await pg.click('.mode[data-m="type"]'); await pg.wait_for_selector('#inp')
        q1 = await pg.inner_text('.q'); label = lambda: pg.inner_text('#right')
        await pg.fill('#inp', 'gresit'); await pg.click('#chk'); first = await label()
        await pg.click('#right'); await pg.wait_for_timeout(100); armed = await label()
        await pg.screenshot(path=SHOTS / 'right_armed.png')
        assert armed != first and await pg.inner_text('.q') == q1, (first, armed)
        await pg.wait_for_timeout(4300); assert await label() == first, await label()
        await pg.click('#right'); await pg.click('#right'); await pg.wait_for_timeout(150)
        assert await pg.inner_text('.q') != q1
        assert not errs, errs; await b.close(); print('right OK')
asyncio.run(main())
