import asyncio, sys, subprocess, time
from playwright.async_api import async_playwright
import os; OUT=os.environ.get('SHOTS','/tmp/uishots/'); os.makedirs(OUT, exist_ok=True)
async def drive(pg, pre, limit=200):
    n=0; shots=set()
    while n<limit:
        await pg.wait_for_timeout(60)
        if await pg.locator('#fin').count(): break
        if await pg.locator('#next').count(): await pg.click('#next'); n+=1; continue
        if await pg.locator('#show').count():
            await pg.click('#show'); await pg.click('.rate button[data-g="3"]'); n+=1; continue
        kind=None
        if await pg.locator('.opt:not([disabled])').count():
            kind='mc'; await pg.click('.opt >> nth=%d' % (n%2))
        elif await pg.locator('#inp:not([disabled])').count():
            kind='type'
            ans = await pg.evaluate("() => document.querySelector('.q').innerText")
            await pg.fill('#inp','der Test' if n%3 else 'xx'); await pg.click('#chk')
        elif await pg.locator('#chips .chip').count():
            kind='order'
            for c in await pg.locator('#chips .chip').all(): await c.click()
            await pg.click('#chk')
        elif await pg.locator('#go').count(): await pg.click('#go'); continue
        elif await pg.locator('.mode').count(): await pg.click('.mode[data-m="mix"]'); continue
        else:
            break
        if kind and kind not in shots:
            shots.add(kind); await pg.screenshot(path=OUT+f'{pre}_{kind}.png')
        await pg.click('#cont'); n+=1
    return n

async def main():
    srv = subprocess.Popen(['python3','-m','http.server','8099','--directory',''+__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','..','www')+''],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    time.sleep(1)
    errors=[]
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width':390,'height':800}, device_scale_factor=2)
        pg.on('pageerror', lambda e: errors.append('PAGEERROR '+str(e)))
        pg.on('console', lambda m: errors.append('CONSOLE '+m.text) if m.type=='error' else None)
        await pg.goto('http://localhost:8099/index.html'); await pg.wait_for_timeout(800)
        await pg.screenshot(path=OUT+'01_home.png')
        # cuvinte noi
        await pg.click('#nav [data-tab=cards]'); await pg.click('#new'); await pg.wait_for_timeout(300)
        await pg.screenshot(path=OUT+'02_learn.png')
        n = await drive(pg, 'nw')
        print('typing items', n)
        await pg.screenshot(path=OUT+'05_after.png')
        # lecție
        await pg.click('#nav [data-tab=lessons]'); await pg.wait_for_timeout(200)
        await pg.screenshot(path=OUT+'06_lessons.png')
        await pg.click('#nav [data-tab=cards]'); await pg.click('#allgram'); await pg.click('[data-lv=A1]'); await pg.wait_for_timeout(150); await pg.click('[data-les="a1-05"]'); await pg.wait_for_timeout(200)
        await pg.screenshot(path=OUT+'07_lesson.png', full_page=False)
        await pg.click('#start'); await pg.wait_for_timeout(200)
        steps=0
        steps = await drive(pg, 'les')
        print('lesson steps', steps)
        await pg.screenshot(path=OUT+'09_end.png')
        await pg.click('#fin'); await pg.wait_for_timeout(200)
        # cartonașe, listă, generate
        await pg.click('#nav [data-tab=cards]'); await pg.wait_for_timeout(200)
        await pg.screenshot(path=OUT+'10_cards.png')
        await pg.click('#list'); await pg.wait_for_timeout(300); await pg.screenshot(path=OUT+'11_list.png')
        await pg.click('.wrow >> nth=2'); await pg.wait_for_timeout(200); await pg.screenshot(path=OUT+'12_sheet.png')
        await pg.click('#cl'); await pg.click('#back'); await pg.wait_for_timeout(200)
        await pg.click('#gen'); await pg.wait_for_timeout(200); await pg.screenshot(path=OUT+'13_gen.png'); print('gen', await drive(pg,'gen')); await pg.click('#fin')
        # repetare: forțăm scadența
        await pg.goto('http://localhost:8099/nothing.html'); await pg.wait_for_timeout(200)
        await pg.evaluate("""() => { const s=JSON.parse(localStorage.getItem('deutsch_state_v1')); for (const k in s.cards) s.cards[k].due=0; localStorage.setItem('deutsch_state_v1', JSON.stringify(s)); }""")
        await pg.goto('http://localhost:8099/index.html'); await pg.wait_for_timeout(500)
        await pg.screenshot(path=OUT+'14_home2.png')
        await pg.click('#nav [data-tab=cards]'); await pg.click('#rev'); await pg.wait_for_timeout(300)
        for k in range(10):
            if await pg.locator('#show').count():
                await pg.click('#show'); await pg.wait_for_timeout(100); await pg.screenshot(path=OUT+'15_flash.png'); await pg.click('.rate button[data-g="1"]'); break
            if await pg.locator('#inp').count():
                await pg.fill('#inp','x'); await pg.click('#chk'); await pg.click('#cont')
            await pg.wait_for_timeout(150)
        else:
            await pg.screenshot(path=OUT+'DEBUG.png'); print('DEBUG no flash')
        print('review steps', await drive(pg,'rev'))
        await pg.screenshot(path=OUT+'15b_revend.png')
        await pg.click('#nav [data-tab=home]'); await pg.wait_for_timeout(200)
        await pg.click('#nav [data-tab=cards]'); await pg.click('#grev'); await pg.wait_for_timeout(200); await pg.screenshot(path=OUT+'16_gram.png'); print('gram', await drive(pg,'gram'))
        await pg.click('#nav [data-tab=home]'); await pg.click('#nav [data-tab=cards]'); await pg.click('#tgt'); await pg.wait_for_timeout(200); await pg.screenshot(path=OUT+'17_target.png'); print('tgt', await drive(pg,'tgt')); await pg.screenshot(path=OUT+'17b_tgtend.png')
        await pg.click('#nav [data-tab=stats]'); await pg.wait_for_timeout(200); await pg.screenshot(path=OUT+'18_stats.png', full_page=True)
        await pg.click('#nav [data-tab=ai]'); await pg.wait_for_timeout(200); await pg.screenshot(path=OUT+'19_ai.png')
        await pg.click('#gear'); await pg.wait_for_timeout(200); await pg.screenshot(path=OUT+'20_settings.png')
        await pg.fill('#key','test-key'); await pg.dispatch_event('#key','change')
        await pg.click('#nav [data-tab=ai]'); await pg.wait_for_timeout(200); await pg.screenshot(path=OUT+'21_ai2.png')
        await pg.click('#exp') if False else None
        await b.close()
    srv.terminate()
    print('\n'.join(errors) or 'NO JS ERRORS')
asyncio.run(main())
