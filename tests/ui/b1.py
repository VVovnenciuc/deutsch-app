import asyncio, subprocess, time
from playwright.async_api import async_playwright
async def main():
    srv = subprocess.Popen(['python3','-m','http.server','8096','--directory',''+__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','..','www')+''],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
    errs=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':390,'height':800},device_scale_factor=2)
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('http://localhost:8096/index.html'); await pg.wait_for_timeout(400)
        await pg.click('#nav [data-tab=lessons]'); await pg.wait_for_timeout(200)
        await pg.click('#nav [data-tab=cards]'); await pg.click('#allgram'); await pg.click('[data-lv=B1]'); await pg.click('[data-les="b1-05"]'); await pg.wait_for_timeout(200); await pg.screenshot(path='b1_lesson.png')
        await pg.click('#nav [data-tab=cards]'); await pg.click('#deck'); await pg.wait_for_timeout(200)
        await pg.select_option('#lv','B1'); await pg.wait_for_timeout(100)
        await pg.click('#go'); await pg.click('#fc'); await pg.wait_for_timeout(200); await pg.screenshot(path='b1_deck.png')
        await b.close()
    srv.terminate(); print('errors:', errs or 'none')
asyncio.run(main())
