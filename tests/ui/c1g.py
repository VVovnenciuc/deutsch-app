import asyncio, subprocess, time
from playwright.async_api import async_playwright
async def main():
    srv = subprocess.Popen(['python3','-m','http.server','8100','--directory',''+__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','..','www')+''],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
    errs=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':390,'height':800},device_scale_factor=2)
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('http://localhost:8100/index.html'); await pg.wait_for_timeout(400)
        await pg.click('#nav [data-tab=cards]'); await pg.click('#allgram'); await pg.click('[data-lv=C1]'); await pg.wait_for_timeout(100)
        print('C1 lessons', await pg.locator('[data-les]').count())
        await pg.screenshot(path='c1g_list.png', full_page=True)
        await pg.click('[data-les="c1-06"]'); await pg.wait_for_timeout(150); await pg.screenshot(path='c1g_lesson.png', full_page=True)
        await pg.click('#start'); await pg.wait_for_timeout(100)
        ans = await pg.evaluate("""async()=>{const D=await import('./js/data.js');return D.LESSON['c1-06'].exercises.map(e=>[e.t,e.a[0]])}""")
        n=0
        while n<30 and not await pg.locator('#fin').count():
            if await pg.locator('.opt:not([disabled])').count():
                q = await pg.locator('.opt').all_inner_texts()
                hit=[i for i,t in enumerate(q) if any(t==a for _,a in ans)]
                await pg.click(f'.opt >> nth={hit[0] if hit else 0}'); await pg.click('#cont')
            elif await pg.locator('#inp:not([disabled])').count(): await pg.fill('#inp','x'); await pg.click('#chk'); await pg.click('#cont')
            elif await pg.locator('#built').count():
                await pg.screenshot(path='c1g_order.png'); break
            await pg.wait_for_timeout(50); n+=1
        await pg.click('#nav [data-tab=lessons]'); await pg.click('[data-lv=C1]'); await pg.click('.chap[data-id="k-c1-6"]'); await pg.wait_for_timeout(150)
        await pg.screenshot(path='c1g_chap.png', full_page=True)
        await b.close()
    srv.terminate(); print('errors:', errs or 'none')
asyncio.run(main())
