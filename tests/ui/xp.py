import asyncio, subprocess, time, json
from playwright.async_api import async_playwright
async def main():
    srv = subprocess.Popen(['python3','-m','http.server','8103','--directory',''+__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','..','www')+''],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
    errs=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(); ctx=await b.new_context(viewport={'width':390,'height':800},device_scale_factor=2); pg=await ctx.new_page()
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('http://localhost:8103/index.html'); await pg.wait_for_timeout(400)
        print('hud0', await pg.locator('#hud').inner_text())
        # new words session
        await pg.click('#go'); await pg.wait_for_timeout(200)
        n=0
        while n<120 and await pg.locator('#title').inner_text()!='Deutsch Lernen':
            for sel in ['#fin','.rate .r3','#know','#next','#cont','#go','#start']:
                if await pg.locator(sel).count() and await pg.locator(sel).first.is_visible():
                    await pg.locator(sel).first.click(); break
            else:
                if await pg.locator('#inp:not([disabled])').count(): await pg.fill('#inp','x'); await pg.click('#chk')
                elif await pg.locator('.opt:not([disabled])').count(): await pg.click('.opt >> nth=0')
            await pg.wait_for_timeout(60); n+=1
        await pg.wait_for_timeout(500)
        print('steps',n,'hud1', await pg.locator('#hud').inner_text())
        await pg.screenshot(path='x1_home.png')
        # lesson
        await pg.click('#nav [data-tab=cards]'); await pg.click('#allgram'); await pg.click('[data-lv=A1]'); await pg.click('[data-les="a1-01"]'); await pg.click('#start'); await pg.wait_for_timeout(100)
        ans = await pg.evaluate("""async()=>{const D=await import('./js/data.js');return D.LESSON['a1-01'].exercises.map(e=>e.a[0])}""")
        n=0
        while n<60 and not await pg.locator('#fin').count():
            if await pg.locator('.opt:not([disabled])').count():
                q = await pg.locator('.opt').all_inner_texts(); hit=[i for i,t in enumerate(q) if t in ans]
                await pg.click(f'.opt >> nth={hit[0] if hit else 0}'); await pg.click('#cont')
            elif await pg.locator('#inp:not([disabled])').count(): await pg.fill('#inp','x'); await pg.click('#chk'); await pg.click('#cont')
            elif await pg.locator('.chips .chip, .wbank button').count():
                await pg.click('#skip') if await pg.locator('#skip').count() else None
                break
            await pg.wait_for_timeout(40); n+=1
        await pg.screenshot(path='x2_end.png')
        if await pg.locator('#fin').count(): await pg.click('#fin')
        await pg.wait_for_timeout(300)
        print('hud2', await pg.locator('#hud').inner_text())
        await pg.click('#hud'); await pg.wait_for_timeout(200); await pg.screenshot(path='x3_rewards.png', full_page=True)
        # export / import
        data = await pg.evaluate("async()=>{const St=await import('./js/store.js');return St.exportData()}")
        assert 'aiKey' not in data; g = json.loads(data)['state']['game']; print('export game', g['xp'], list(g['badges']))
        await pg.evaluate("async()=>{const St=await import('./js/store.js');St.resetAll()}"); await pg.reload(); await pg.wait_for_timeout(300)
        print('after reset', await pg.locator('#hud').inner_text())
        await pg.click('#gear'); await pg.click('details summary'); await pg.fill('#bk', data); await pg.click('#impt'); await pg.click('#bkyes'); await pg.wait_for_timeout(600)
        print('import', await pg.locator('#toast').inner_text(), await pg.locator('#hud').inner_text())
        # freeze test: active 2 days ago, yesterday missed, 1 freeze
        await pg.evaluate("""async()=>{const St=await import('./js/store.js');const S=St.S();const now=Date.now();
           S.days={}; for(let i=2;i<6;i++){S.days[St.dayKey(now-i*864e5)]={time:600,rev:5,xp:50,ok:1,bad:0,steps:{}};} S.game.freezes=1; St.save(true);}""")
        await pg.reload(); await pg.wait_for_timeout(1200)
        print('after freeze', await pg.locator('#hud').inner_text(), await pg.evaluate("JSON.parse(localStorage.getItem('deutsch_state_v1')).game.freezes"))
        await pg.screenshot(path='x4_freeze.png')
        await b.close()
    srv.terminate(); print('errors:', errs or 'none')
asyncio.run(main())
