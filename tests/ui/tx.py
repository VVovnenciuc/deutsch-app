import asyncio, subprocess, time
from playwright.async_api import async_playwright
async def answer_all(pg, typed=None):
    n=0
    while n<60 and not await pg.locator('#fin').count():
        if await pg.locator('#go').count(): break
        if await pg.locator('.opt:not([disabled])').count():
            await pg.click('.opt >> nth=0'); await pg.click('#cont')
        elif await pg.locator('#inp:not([disabled])').count():
            await pg.fill('#inp', typed() if typed else 'x'); await pg.click('#chk'); await pg.click('#cont')
        await pg.wait_for_timeout(50); n+=1
    return n
async def main():
    srv = subprocess.Popen(['python3','-m','http.server','8096','--directory',''+__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','..','www')+''],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
    errs=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':390,'height':800},device_scale_factor=2)
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('http://localhost:8096/index.html'); await pg.wait_for_timeout(400)
        await pg.screenshot(path='t0_home.png', full_page=True)
        await pg.click('#nav [data-tab=cards]'); await pg.click('#alltx'); await pg.wait_for_timeout(150); await pg.screenshot(path='t1_list.png')
        await pg.click('[data-tx="t-a1-4"]'); await pg.wait_for_timeout(150); await pg.screenshot(path='t2_view.png')
        await pg.click('#m-read'); await pg.wait_for_timeout(150)
        if 'Cuvinte de știut' in await pg.locator('#view').inner_text(): await pg.click('#go')  # ecranul cu cuvinte grele
        await pg.wait_for_timeout(150); await pg.click('#tr'); await pg.screenshot(path='t3_read.png', full_page=True)
        await pg.click('#go'); await pg.wait_for_timeout(100); await pg.click('.ctx summary'); await pg.screenshot(path='t4_q.png', full_page=True)
        print('read steps', await answer_all(pg)); await pg.screenshot(path='t5_end.png'); await pg.click('#fin'); await pg.wait_for_timeout(100)
        await pg.click('#m-listen'); await pg.wait_for_timeout(150); await pg.screenshot(path='t6_listen.png', full_page=True)
        await pg.click('#go'); await answer_all(pg); await pg.wait_for_timeout(100); await pg.screenshot(path='t7_transcript.png')
        await pg.click('#go'); await pg.wait_for_timeout(100); await pg.click('#fin'); await pg.wait_for_timeout(100)
        await pg.click('#m-dict'); await pg.wait_for_timeout(150)
        await pg.fill('#inp','Ich mochte ein Kilo tomaten bitte'); await pg.click('#chk'); await pg.wait_for_timeout(100); await pg.screenshot(path='t8_dict.png')
        await pg.click('#cont'); await answer_all(pg); await pg.screenshot(path='t9_dictend.png'); await pg.click('#fin'); await pg.wait_for_timeout(100)
        await pg.screenshot(path='t10_view.png')
        await pg.click('#nav [data-tab=lessons]'); await pg.click('.chap >> nth=0'); await pg.wait_for_timeout(150); await pg.screenshot(path='t11_chap.png', full_page=True)
        await pg.click('[data-tx]'); await pg.wait_for_timeout(100)
        await pg.click('#nav [data-tab=home]'); await pg.wait_for_timeout(100); await pg.screenshot(path='t12_home.png', full_page=True)
        st = await pg.evaluate("JSON.parse(localStorage.getItem('deutsch_state_v1')).texts")
        print('state', st)
        await b.close()
    srv.terminate(); print('errors:', errs or 'none')
asyncio.run(main())
