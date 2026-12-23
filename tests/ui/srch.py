import asyncio, subprocess, time
from playwright.async_api import async_playwright
async def main():
    srv = subprocess.Popen(['python3','-m','http.server','8105','--directory',''+__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','..','www')+''],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
    errs=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':390,'height':800},device_scale_factor=2)
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('http://localhost:8105/index.html'); await pg.wait_for_timeout(400)
        await pg.screenshot(path='s0_header.png')
        await pg.click('#srch'); 
        for q in ['fuhr','casă','Häuser','dativ','Zug','warten']:
            await pg.fill('#sq', q); await pg.wait_for_timeout(500)
            print(q, '→', [t.split('\n')[0] for t in (await pg.locator('#sres h3').all_inner_texts())], (await pg.locator('#sres .step b, #sres .vline b').all_inner_texts())[:4])
        await pg.fill('#sq','fuhr'); await pg.wait_for_timeout(500); await pg.screenshot(path='s1_search.png', full_page=True)
        await pg.fill('#sq','dativ'); await pg.wait_for_timeout(500)
        await pg.click('[data-st]'); await pg.wait_for_timeout(300); await pg.screenshot(path='s2_tables.png', full_page=True)
        await pg.click('#nav [data-tab=cards]'); await pg.click('#gtab'); await pg.click('#t-adj-mixed summary'); await pg.wait_for_timeout(150)
        await pg.locator('#t-adj-mixed').screenshot(path='s3_adj.png')
        await b.close()
    srv.terminate(); print('errors:', errs or 'none')
asyncio.run(main())
