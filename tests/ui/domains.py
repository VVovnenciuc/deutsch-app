# Domenii la alegere: instalare nouă, bifare, ordinea cuvintelor noi, ecranul „Domeniile mele”, setări, progres vechi.
import asyncio, os, subprocess, time
from playwright.async_api import async_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'www')
SHOTS = os.environ.get('SHOTS', '/tmp/uishots'); os.makedirs(SHOTS, exist_ok=True)
CHROME = os.environ.get('CHROME')
async def main():
    srv = subprocess.Popen(['python3', '-m', 'http.server', '8123', '--directory', ROOT], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
    errs = []; U = 'http://localhost:8123/index.html'
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch(**({'executable_path': CHROME} if CHROME else {}))
            pg = await b.new_page(viewport={'width': 390, 'height': 800}, device_scale_factor=2)
            pg.on('pageerror', lambda e: errs.append(str(e)))
            z = lambda ms=250: pg.wait_for_timeout(ms)
            await pg.goto(U); await z(500)
            # instalare nouă: nimic bifat, invitație pe Azi
            assert await pg.locator('#dompick').count() == 1
            await pg.screenshot(path=f'{SHOTS}/dom_azi.png', full_page=True)
            await pg.click('#dompick'); await z()
            assert await pg.locator('[data-dom]:checked').count() == 0
            await pg.screenshot(path=f'{SHOTS}/dom_gol.png', full_page=True)
            await pg.check('[data-dom=med]'); await z(); await pg.check('[data-dom=bau]'); await z()
            assert await pg.locator('[data-d]').count() == 2
            await pg.screenshot(path=f'{SHOTS}/dom_alese.png', full_page=True)
            # lista și cartonașele domeniului
            await pg.click('[data-d=med] [data-k=list]'); await z()
            assert await pg.input_value('#pk') == 'med'
            await pg.select_option('#lv', 'B1'); await z()
            assert 'der Puls' in await pg.inner_text('#wl')
            await pg.screenshot(path=f'{SHOTS}/dom_lista.png')
            await pg.click('#nav [data-tab=cards]'); await z()
            row = await pg.inner_text('#doms'); assert 'Medicină' in row and 'Construcții' in row, row
            await pg.screenshot(path=f'{SHOTS}/dom_antrenament.png', full_page=True)
            await pg.click('#doms'); await z(); await pg.click('[data-d=bau] [data-k=new]'); await z(400)
            v = await pg.inner_text('#view'); assert 'cuvânt nou · a1 · construcții' in v.lower(), v  # întâi cuvintele proprii domeniului
            await pg.screenshot(path=f'{SHOTS}/dom_cuvant.png')
            # ce primește la „Cuvinte noi” + setările
            await pg.click('#nav [data-tab=cards]'); await z(); await pg.click('#new'); await z(400)
            await pg.evaluate("async()=>{const St=await import('./js/store.js');St.save(true)}")
            await pg.goto(U); await z(500)
            assert await pg.locator('#dompick').count() == 0
            await pg.click('#gear'); await z()
            assert await pg.is_checked('[data-dom=med]') and not await pg.is_checked('[data-dom=it]')
            await pg.screenshot(path=f'{SHOTS}/dom_setari.png', full_page=True)
            # capitol fără vocabular propriu
            await pg.click('#nav [data-tab=lessons]'); await z(); await pg.click('[data-lv=C1]'); await z(); await pg.click('[data-id=k-c1-9]'); await z()
            assert await pg.locator('#cnew').count() == 0 and await pg.locator('#ctest').count() == 1
            await pg.click('#ctest'); await z(); assert ' 0 vocabular' not in await pg.inner_text('#view')
            # progres vechi: IT rămâne bifat
            cx = await b.new_context(viewport={'width': 390, 'height': 800}); pg2 = await cx.new_page(); pg2.on('pageerror', lambda e: errs.append(str(e)))
            await pg2.add_init_script("""if(!localStorage.getItem('deutsch_state_v1'))localStorage.setItem('deutsch_state_v1', JSON.stringify({v:1,cards:{'it:der Server':{s:3,d:5,due:1,last:1,reps:2}},settings:{packs:{daily:true,it:true},itShare:25}}))""")
            await pg2.goto(U); await pg2.wait_for_timeout(500)
            assert await pg2.locator('#dompick').count() == 0
            await pg2.click('#gear'); await pg2.wait_for_timeout(250)
            assert await pg2.is_checked('[data-dom=it]') and await pg2.locator('[data-dom]:checked').count() == 1
            await pg2.click('#nav [data-tab=cards]'); await pg2.wait_for_timeout(250)
            assert (await pg2.inner_text('#rev .tn')).strip() == '1', 'cuvântul IT vechi nu mai e la repetare'
            await b.close()
            assert not errs, errs
            print('domains OK')
    finally: srv.kill()
asyncio.run(main())
