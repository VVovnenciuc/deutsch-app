import asyncio, subprocess, time
from playwright.async_api import async_playwright
async def main():
    srv = subprocess.Popen(['python3','-m','http.server','8095','--directory',''+__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','..','www')+''],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
    errs=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':390,'height':800},device_scale_factor=2)
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('http://localhost:8095/index.html'); await pg.wait_for_timeout(400)
        await pg.click('#nav [data-tab=lessons]'); await pg.wait_for_timeout(200); await pg.screenshot(path='c1_list.png')
        await pg.click('.chap >> nth=0'); await pg.wait_for_timeout(200); await pg.screenshot(path='c2_chapter.png', full_page=True)
        await pg.click('#cnew'); await pg.wait_for_timeout(200)
        for k in range(5): await pg.click('#next'); await pg.wait_for_timeout(60)
        while await pg.locator('.opt:not([disabled])').count():
            await pg.click('.opt >> nth=0'); await pg.click('#cont'); await pg.wait_for_timeout(60)
        await pg.screenshot(path='c3_mode.png')
        await pg.click('.mode[data-m="sentence"]'); await pg.wait_for_timeout(150); await pg.screenshot(path='c4_sentence.png')
        n=0
        while n<40 and not await pg.locator('#fin').count():
            if await pg.locator('#next').count(): await pg.click('#next')
            elif await pg.locator('.mode').count(): await pg.click('.mode[data-m="mc"]')
            elif await pg.locator('.opt:not([disabled])').count():
                await pg.click('.opt >> nth=0'); await pg.click('#cont')
                if n==20: await pg.screenshot(path='c5_mc.png')
            elif await pg.locator('#chips .chip').count():
                for c in await pg.locator('#chips .chip').all(): await c.click()
                await pg.click('#chk'); await pg.click('#cont')
            elif await pg.locator('#inp:not([disabled])').count():
                await pg.fill('#inp','x'); await pg.click('#chk'); await pg.click('#cont')
            await pg.wait_for_timeout(60); n+=1
        print('newwords steps', n)
        await pg.click('#nav [data-tab=lessons]'); await pg.click('.chap >> nth=0'); await pg.click('#cph'); await pg.wait_for_timeout(150); await pg.screenshot(path='c6_phr.png')
        await pg.click('#nav [data-tab=lessons]'); await pg.click('.chap >> nth=0'); await pg.click('#ctest'); await pg.click('#go'); await pg.wait_for_timeout(150); await pg.screenshot(path='c7_test.png')
        await pg.click('#gear'); await pg.wait_for_timeout(150)
        await b.close()
    srv.terminate(); print('errors:', errs or 'none')
asyncio.run(main())
