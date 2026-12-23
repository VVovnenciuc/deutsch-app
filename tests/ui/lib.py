import asyncio, subprocess, time
from playwright.async_api import async_playwright
async def main():
    srv = subprocess.Popen(['python3','-m','http.server','8104','--directory',''+__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','..','www')+''],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
    errs=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':390,'height':800},device_scale_factor=2)
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('dialog', lambda d: asyncio.ensure_future(d.accept()))
        await pg.goto('http://localhost:8104/index.html'); await pg.wait_for_timeout(400)
        await pg.click('#nav [data-tab=cards]'); await pg.click('#alltx'); await pg.wait_for_timeout(300)
        await pg.screenshot(path='l1_lib.png', full_page=True)
        await pg.click('[data-lv=B1]'); await pg.click('[data-tx] >> nth=0'); await pg.click('#m-read'); await pg.wait_for_timeout(150)
        if 'Cuvinte de știut' in await pg.locator('#view').inner_text(): await pg.click('#go')  # ecranul cu cuvinte grele
        await pg.wait_for_timeout(300)
        await pg.screenshot(path='l2_read.png', full_page=True)
        await pg.locator('.w.n').nth(3).click(); await pg.wait_for_timeout(200); await pg.screenshot(path='l3_sheet.png')
        w = await pg.locator('.lk .big').first.inner_text()
        await pg.click('[data-add="0"]'); await pg.wait_for_timeout(300)
        print('added', w, await pg.evaluate("Object.keys(JSON.parse(localStorage.getItem('deutsch_state_v1')).cards).length"), 'hud', await pg.locator('#hud').inner_text())
        await pg.click('#back'); await pg.click('#back'); await pg.wait_for_timeout(200)
        await pg.click('#addmy'); await pg.fill('#mtt','Test'); await pg.fill('#mtx','Die Regierung hat gestern neue Regeln für Elektroautos beschlossen. Viele Kinder spielen im Park, während ihre Eltern arbeiten.'); await pg.click('#save'); await pg.wait_for_timeout(300)
        await pg.screenshot(path='l4_mine.png', full_page=True)
        await pg.locator('.w', has_text='beschlossen').click(); await pg.wait_for_timeout(200); await pg.screenshot(path='l5_sheet2.png')
        print('sheet', (await pg.locator('.sheet').inner_text())[:120].replace('\n',' | '))
        await pg.click('#lkclose'); await pg.click('#back'); await pg.wait_for_timeout(200)
        print('my count', await pg.locator('[data-my]').count())
        await b.close()
    srv.terminate(); print('errors:', errs or 'none')
asyncio.run(main())
