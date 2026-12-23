import asyncio, subprocess, time
from playwright.async_api import async_playwright
async def main():
    srv = subprocess.Popen(['python3','-m','http.server','8102','--directory',''+__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','..','www')+''],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
    errs=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':390,'height':800},device_scale_factor=2)
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('http://localhost:8102/index.html'); await pg.wait_for_timeout(400)
        await pg.screenshot(path='n1_home.png', full_page=True)
        await pg.click('#go'); await pg.wait_for_timeout(200); print('block1 title', await pg.locator('#title').inner_text())
        await pg.click('#back'); await pg.wait_for_timeout(150)
        await pg.click('[data-g="15"]'); await pg.wait_for_timeout(100); print('blocks@15', await pg.locator('[data-b]').count())
        await pg.click('[data-g="90"]'); await pg.wait_for_timeout(100); print('blocks@90', await pg.locator('[data-b]').count())
        await pg.click('#nav [data-tab=lessons]'); await pg.wait_for_timeout(200); await pg.screenshot(path='n2_curs.png', full_page=True)
        await pg.click('[data-lv=B1]'); await pg.wait_for_timeout(100); print('B1 chapters', await pg.locator('.chap').count())
        await pg.click('#nav [data-tab=cards]'); await pg.wait_for_timeout(200); await pg.screenshot(path='n3_prac.png', full_page=True)
        for id in ['allgram','tenses','irv','alltx','pron','allwr','tgt','traps','exams','cult','grev','list']:
            await pg.click('#nav [data-tab=cards]'); await pg.wait_for_timeout(80); await pg.click('#'+id); await pg.wait_for_timeout(120)
            on = await pg.locator('#nav button.on').get_attribute('data-tab')
            print(id, await pg.locator('#title').inner_text(), on)
        await b.close()
    srv.terminate(); print('errors:', errs or 'none')
asyncio.run(main())
