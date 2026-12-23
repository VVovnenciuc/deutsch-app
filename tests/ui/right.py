import asyncio, subprocess, time
from playwright.async_api import async_playwright
async def main():
    srv = subprocess.Popen(['python3','-m','http.server','8098','--directory',''+__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','..','www')+''],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
    errs=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':390,'height':800},device_scale_factor=2)
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('http://localhost:8098/index.html'); await pg.wait_for_timeout(500)
        await pg.click('.step[data-i="1"]')
        for k in range(5): await pg.click('#next'); await pg.wait_for_timeout(80)
        while await pg.locator('.opt').count():
            await pg.click('.opt >> nth=0'); await pg.click('#cont'); await pg.wait_for_timeout(80)
        await pg.click('.mode[data-m="type"]'); await pg.wait_for_timeout(100)
        q1 = await pg.inner_text('.q')
        await pg.fill('#inp','gresit'); await pg.click('#chk')
        await pg.click('#right'); await pg.wait_for_timeout(100)
        await pg.screenshot(path='right_armed.png')
        print('armed text:', await pg.inner_text('#right'), '| same item:', await pg.inner_text('.q')==q1)
        await pg.wait_for_timeout(4300)
        print('after 4s:', await pg.inner_text('#right'))
        await pg.click('#right'); await pg.click('#right'); await pg.wait_for_timeout(150)
        print('advanced:', await pg.inner_text('.q')!=q1)
        st = await pg.evaluate("() => JSON.parse(localStorage.getItem('deutsch_state_v1')||'{}')")
        await b.close()
    srv.terminate(); print('errors:', errs or 'none')
asyncio.run(main())
