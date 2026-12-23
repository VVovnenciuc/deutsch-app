import asyncio, subprocess, time, json
from playwright.async_api import async_playwright
async def main():
    srv = subprocess.Popen(['python3','-m','http.server','8098','--directory',''+__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','..','www')+''],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
    errs=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':390,'height':800},device_scale_factor=2)
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('http://localhost:8098/index.html'); await pg.wait_for_timeout(400)
        await pg.screenshot(path='g0_home.png', full_page=True)
        await pg.click('#nav [data-tab=cards]'); await pg.click('#allgram'); await pg.wait_for_timeout(200)
        await pg.screenshot(path='g1_hub.png', full_page=True)
        await pg.click('[data-lv=B1]'); await pg.wait_for_timeout(100)
        print('B1 lessons', await pg.locator('[data-les]').count())
        await pg.click('#tenses'); await pg.wait_for_timeout(200); await pg.screenshot(path='g2_tenses.png', full_page=True)
        await pg.click('[data-tense=perfekt]'); await pg.wait_for_timeout(200); await pg.screenshot(path='g3_perfekt.png', full_page=True)
        await pg.click('#start'); await pg.wait_for_timeout(200); await pg.screenshot(path='g4_q.png')
        for i in range(14):
            if await pg.locator('#fin').count(): break
            await pg.fill('#inp','x'); await pg.click('#chk'); await pg.wait_for_timeout(50)
            if i==0: await pg.screenshot(path='g5_wrong.png')
            await pg.click('#cont'); await pg.wait_for_timeout(50)
        await pg.goto('http://localhost:8098/index.html'); await pg.wait_for_timeout(300)
        for tid in ['praesens','praeteritum','konj2','konj1','imperativ','passiv']:
            await pg.click('#nav [data-tab=cards]'); await pg.click('#allgram'); await pg.click('#tenses'); await pg.click(f'[data-tense={tid}]'); await pg.wait_for_timeout(100)
            await pg.screenshot(path=f'g6_{tid}.png', full_page=True)
        await pg.click('#nav [data-tab=home]'); await pg.wait_for_timeout(100)
        await pg.click('#nav [data-tab=cards]'); await pg.click('#irv'); await pg.wait_for_timeout(200); await pg.screenshot(path='g7_irv.png', full_page=False)
        await pg.click('[data-mode=az]'); await pg.wait_for_timeout(100); await pg.screenshot(path='g8_az.png')
        await pg.fill('#vq','fahr'); await pg.wait_for_timeout(500); print('search rows', await pg.locator('.vrow:not(.vhead)').count())
        await pg.fill('#vq',''); await pg.wait_for_timeout(400)
        await pg.click('[data-mode=grp]'); await pg.wait_for_timeout(100)
        await pg.click('[data-grp="ei-ie-ie"]'); await pg.wait_for_timeout(200)
        # answer correctly using data
        ans = await pg.evaluate("""async()=>{const C=await import('./js/conj.js');return Object.fromEntries(C.IRREG.map(v=>[v.inf,[v.er,v.prt,v.perf]]))}""")
        n=0
        while n<60 and not await pg.locator('#fin').count():
            q = await pg.locator('.q, .card').first.inner_text()
            inf = None
            for k in sorted(ans, key=len, reverse=True):
                if f' {k} ' in ' '+q.replace('\n',' ')+' ' or f'· {k}' in q: inf=k; break
            a = 'x'
            if inf:
                a = ans[inf][0] if q.startswith('Prezent') else ans[inf][1] if 'Präteritum' in q else ans[inf][2]
            if n==0: await pg.screenshot(path='g9_irvq.png')
            await pg.fill('#inp', a); await pg.click('#chk'); await pg.wait_for_timeout(40); await pg.click('#cont'); await pg.wait_for_timeout(40); n+=1
        await pg.screenshot(path='g10_end.png')
        await pg.wait_for_timeout(1500); print("steps", n, await pg.evaluate("JSON.stringify(JSON.parse(localStorage.getItem('deutsch_state_v1')).irv).slice(0,300)"))
        await b.close()
    srv.terminate(); print('errors:', errs or 'none')
asyncio.run(main())
