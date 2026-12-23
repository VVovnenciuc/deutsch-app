import asyncio, subprocess, time
from playwright.async_api import async_playwright
async def answer_all(pg):
    n=0
    while n<80 and not await pg.locator('#fin').count():
        if await pg.locator('.opt:not([disabled])').count(): await pg.click('.opt >> nth=0'); await pg.click('#cont')
        elif await pg.locator('#inp:not([disabled])').count(): await pg.fill('#inp','x'); await pg.click('#chk'); await pg.click('#cont')
        elif await pg.locator('#chips .chip:visible').count():
            await pg.click('#chips .chip:visible >> nth=0'); await pg.click('#chk'); await pg.click('#cont')
        await pg.wait_for_timeout(40); n+=1
    return n
async def main():
    srv = subprocess.Popen(['python3','-m','http.server','8099','--directory',''+__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','..','www')+''],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
    errs=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':390,'height':800},device_scale_factor=2)
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('http://localhost:8099/index.html'); await pg.wait_for_timeout(300)
        await pg.click('#nav [data-tab=cards]'); await pg.click('#traps'); await pg.wait_for_timeout(150); await pg.screenshot(path='r1_hub.png', full_page=True)
        await pg.click('#fflist'); await pg.wait_for_timeout(150); await pg.click('#src [data-s=EN]'); await pg.screenshot(path='r2_list.png')
        await pg.click('#go'); await pg.wait_for_timeout(150); await pg.screenshot(path='r3_q.png')
        print('ff', await answer_all(pg)); await pg.screenshot(path='r4_end.png'); await pg.click('#fin'); await pg.wait_for_timeout(150)
        await pg.click('#nav [data-tab=cards]'); await pg.click('#traps'); await pg.wait_for_timeout(100)
        for tid in ['tr-01','tr-03','tr-11']:
            await pg.click(f'[data-tr="{tid}"]'); await pg.wait_for_timeout(150)
            if tid=='tr-03': await pg.screenshot(path='r5_lesson.png', full_page=True)
            await pg.click('#start'); await pg.wait_for_timeout(100); print(tid, await answer_all(pg)); await pg.click('#fin'); await pg.wait_for_timeout(100)
            await pg.click('#nav [data-tab=cards]'); await pg.click('#traps'); await pg.wait_for_timeout(100)
        await pg.screenshot(path='r6_hub2.png', full_page=True)
        await b.close()
    srv.terminate(); print('errors:', errs or 'none')
asyncio.run(main())
