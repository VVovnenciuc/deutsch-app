import asyncio, subprocess, time
from playwright.async_api import async_playwright
async def main():
    srv = subprocess.Popen(['python3','-m','http.server','8099','--directory',''+__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','..','www')+''],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
    errs=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':390,'height':800})
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('http://localhost:8099/index.html'); await pg.wait_for_timeout(400)
        await pg.click('#nav [data-tab=cards]'); await pg.click('#alltx'); await pg.click('[data-lv=C1]'); await pg.wait_for_timeout(100)
        print('C1 texts', await pg.locator('[data-tx]').count())
        await pg.click('[data-tx="t-c1-9"]'); await pg.click('#m-read'); await pg.wait_for_timeout(100); await pg.screenshot(path='c1_read.png')
        await pg.click('#nav [data-tab=cards]'); await pg.click('#exams'); await pg.wait_for_timeout(100)
        await pg.click('[data-ex=C1]'); await pg.wait_for_timeout(100); await pg.screenshot(path='c1_exam.png')
        await pg.click('#go'); await pg.wait_for_timeout(200)
        n=0
        while n<80:
            if await pg.locator('#wr').count(): break
            if await pg.locator('#go').count(): await pg.click('#go')
            elif await pg.locator('.opt:not([disabled])').count(): await pg.click('.opt >> nth=0'); 
            elif await pg.locator('#inp:not([disabled])').count(): await pg.fill('#inp','x'); await pg.click('#chk')
            if await pg.locator('#cont').count(): await pg.click('#cont')
            await pg.wait_for_timeout(60); n+=1
        print('reached writing', await pg.locator('#wr').count(), n)
        await pg.screenshot(path='c1_wr.png')
        await b.close()
    srv.terminate(); print('errors:', errs or 'none')
asyncio.run(main())
