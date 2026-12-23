import asyncio, subprocess, time
from playwright.async_api import async_playwright
async def answer_until(pg, stop_sel, shots=None):
    n=0
    while n<120:
        if await pg.locator(stop_sel).count(): break
        if await pg.locator('.opt:not([disabled])').count():
            await pg.click('.opt >> nth=0')
        elif await pg.locator('#inp:not([disabled])').count():
            await pg.fill('#inp','x'); await pg.click('#chk')
        elif await pg.locator('#go').count(): break
        await pg.wait_for_timeout(40); n+=1
        if shots and n in shots: await pg.screenshot(path=shots[n])
    return n
async def main():
    srv = subprocess.Popen(['python3','-m','http.server','8097','--directory',''+__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','..','www')+''],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
    errs=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':390,'height':800},device_scale_factor=2)
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('http://localhost:8097/index.html'); await pg.wait_for_timeout(400)
        await pg.click('#nav [data-tab=cards]'); await pg.click('#exams'); await pg.wait_for_timeout(150); await pg.screenshot(path='e1_hub.png')
        await pg.click('[data-ex="B1"]'); await pg.wait_for_timeout(150); await pg.screenshot(path='e2_intro.png')
        await pg.click('#go'); await pg.wait_for_timeout(150); await pg.screenshot(path='e3_lesen.png')
        steps=0
        while steps<40:
            steps+=1
            if await pg.locator('#wr').count(): break
            if await pg.locator('#play').count():
                await pg.click('#play'); await pg.wait_for_timeout(50)
                if steps<12: await pg.screenshot(path='e5_hoeren.png')
                await pg.click('#go')
            elif await pg.locator('#go').count(): await pg.click('#go')
            await pg.wait_for_timeout(80)
            await answer_until(pg, '#wr, #go, #play', {2:'e4_q.png'} if steps==1 else None)
        await pg.fill('#wr', 'Ich finde, dass Kinder kein Smartphone brauchen. Sie sollen lieber draußen spielen. Smartphones sind teuer und gefährlich. Meiner Meinung nach ist zwölf ein gutes Alter.')
        await pg.screenshot(path='e6_write.png'); await pg.click('#go'); await pg.wait_for_timeout(150)
        await pg.screenshot(path='e7_self.png', full_page=True)
        await pg.click('.pt >> nth=0'); await pg.click('.pt >> nth=1'); await pg.click('#go'); await pg.wait_for_timeout(200)
        await pg.screenshot(path='e8_result.png', full_page=True)
        await pg.click('#fin'); await pg.wait_for_timeout(150); await pg.screenshot(path='e9_hub2.png')
        print('clock left:', await pg.locator('#examclock').count())
        await pg.click('#plc'); await pg.click('#go'); await pg.wait_for_timeout(100)
        n=await answer_until(pg, '#fin')
        await pg.screenshot(path='e10_place.png', full_page=True); print('placement steps', n)
        if await pg.locator('#set').count(): await pg.click('#set')
        else: await pg.click('#fin')
        st = await pg.evaluate("(()=>{const s=JSON.parse(localStorage.getItem('deutsch_state_v1'));return [s.exams, s.placement, s.settings && s.settings.startLevel]})()")
        print(st)
        await b.close()
    srv.terminate(); print('errors:', errs or 'none')
asyncio.run(main())
