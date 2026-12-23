import asyncio, subprocess, time
from playwright.async_api import async_playwright
async def main():
    srv = subprocess.Popen(['python3','-m','http.server','8097','--directory',''+__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','..','www')+''],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
    errs=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':390,'height':800},device_scale_factor=2)
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('http://localhost:8097/index.html'); await pg.wait_for_timeout(400)
        await pg.click('#nav [data-tab=cards]'); await pg.wait_for_timeout(200); await pg.screenshot(path='f1_hub.png')
        await pg.click('#art'); await pg.wait_for_timeout(200); await pg.screenshot(path='f2_art.png')
        n=0
        while n<200 and await pg.locator('.ab, .ab-r').count():
            if await pg.locator('.ab').count():
                await pg.click('.ab >> nth=%d'%(n%3)); await pg.wait_for_timeout(60)
                if n<2: await pg.screenshot(path=f'f3_art_after{n}.png')
            if await pg.locator('.ab-r').count():
                k = await pg.locator('.ab-r').count()
                await pg.click('.ab-r >> nth=%d' % (0 if n%2 else k-1)); await pg.wait_for_timeout(60)
            n+=1
        print('article steps', n, 'fin?', await pg.locator('#fin').count())
        await pg.screenshot(path='f4_art_end.png')
        await pg.click('#fin'); await pg.wait_for_timeout(200)
        await pg.click('#deck'); await pg.wait_for_timeout(200); await pg.screenshot(path='f5_deck_setup.png')
        await pg.click('#go'); await pg.wait_for_timeout(200); await pg.screenshot(path='f6_deck_front.png')
        await pg.click('#fc'); await pg.wait_for_timeout(150); await pg.screenshot(path='f7_deck_back.png')
        await pg.click('#no'); await pg.wait_for_timeout(100)
        await pg.click('#flipdir'); await pg.wait_for_timeout(150); await pg.screenshot(path='f8_deck_rode.png')
        m=0
        while m<60 and not await pg.locator('#fin').count():
            if await pg.locator('#show').count(): await pg.click('#show')
            await pg.click('#yes'); await pg.wait_for_timeout(50); m+=1
        print('deck steps', m); await pg.screenshot(path='f9_deck_end.png')
        await b.close()
    srv.terminate(); print('errors:', errs or 'none')
asyncio.run(main())
