import asyncio, subprocess, time
from playwright.async_api import async_playwright
async def main():
    srv = subprocess.Popen(['python3','-m','http.server','8097','--directory',''+__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','..','www')+''],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
    errs=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':390,'height':800},device_scale_factor=2)
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('http://localhost:8097/index.html'); await pg.wait_for_timeout(400)
        await pg.click('#nav [data-tab=cards]'); await pg.click('#alltx'); await pg.wait_for_timeout(200)
        await pg.screenshot(path='x1_txlist.png', full_page=True)
        print('sections', await pg.locator('h3.sec').all_inner_texts())
        await pg.click('[data-lv=B1]'); await pg.wait_for_timeout(100)
        print('after B1', await pg.locator('h3.sec').all_inner_texts(), await pg.locator('[data-tx]').count())
        await pg.screenshot(path='x2_b1.png', full_page=True)
        await pg.click('[data-tx] >> nth=0'); await pg.click('#m-dict'); await pg.wait_for_timeout(150)
        for i in range(3):
            await pg.fill('#inp','falsch falsch'); await pg.click('#chk'); await pg.wait_for_timeout(60); await pg.click('#cont'); await pg.wait_for_timeout(60)
        await pg.click('#nav [data-tab=home]'); await pg.wait_for_timeout(200)
        await pg.evaluate("""async()=>{const St=await import('./js/store.js');St.recordAttempt('wr:caz (Akk/Dat/Gen)',false,{q:'Corectează: mit den Freund',given:'mit den Freund',exp:'mit dem Freund',why:'mit + Dativ'});St.save();}""")
        await pg.click('#nav [data-tab=lessons]'); await pg.wait_for_timeout(100)
        await pg.click('#nav [data-tab=home]'); await pg.wait_for_timeout(200)
        print('home tgt:', await pg.locator('text=Antrenament țintit').first.locator('..').inner_text())
        await pg.click('text=Antrenament țintit'); await pg.wait_for_timeout(200)
        print(await pg.locator('.card').first.inner_text())
        await pg.screenshot(path='x3_tgt.png')
        await pg.click('#go'); n=0
        while n<40 and not await pg.locator('#fin').count():
            if await pg.locator('.opt:not([disabled])').count(): await pg.click('.opt >> nth=0'); await pg.click('#cont')
            elif await pg.locator('#inp:not([disabled])').count():
                q=await pg.locator('.q, .card').first.inner_text()
                if 'textul tău' in q: await pg.screenshot(path='x4_wrq.png')
                await pg.fill('#inp','mit dem Freund' if 'mit den Freund' in q else 'x'); await pg.click('#chk'); await pg.click('#cont')
            await pg.wait_for_timeout(50); n+=1
        print('tgt steps', n)
        print('fixed', await pg.evaluate("JSON.parse(localStorage.getItem('deutsch_state_v1')).mistakes.filter(m=>m.rule.startsWith('wr:')).map(m=>m.fixed)"))
        await pg.click('#fin'); await pg.wait_for_timeout(100)
        # back to list: remembered level B1
        await pg.click('#nav [data-tab=home]'); await pg.wait_for_timeout(100)
        await pg.click('#nav [data-tab=cards]'); await pg.click('#alltx'); await pg.wait_for_timeout(100)
        print('remembered', await pg.locator('h3.sec').all_inner_texts())
        await b.close()
    srv.terminate(); print('errors:', errs or 'none')
asyncio.run(main())
