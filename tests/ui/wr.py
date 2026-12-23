import asyncio, subprocess, time, json
from playwright.async_api import async_playwright
AI = {"task":20,"coherence":18,"vocab":17,"grammar":12,"feedback":"Textul e clar și răspunde la sarcină. Atenție la ordinea cuvintelor după „weil”.",
 "errors":[{"wrong":"weil ich muss arbeiten","right":"weil ich arbeiten muss","rule":"După „weil” verbul conjugat merge la final.","cat":"ordinea cuvintelor"},
           {"wrong":"mit der Bus","right":"mit dem Bus","rule":"„mit” cere dativul; der Bus → dem Bus.","cat":"caz (Akk/Dat/Gen)"}],
 "better":[{"from":"Ich habe Zeit am Montag.","to":"Am Montag hätte ich Zeit."}],
 "corrected":"Sehr geehrte Damen und Herren,\nich kann am Freitag nicht kommen, weil ich arbeiten muss. Ich fahre mit dem Bus."}
async def main():
    srv = subprocess.Popen(['python3','-m','http.server','8098','--directory',''+__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','..','www')+''],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
    errs=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':390,'height':800},device_scale_factor=2)
        pg.on('pageerror', lambda e: errs.append(str(e)))
        async def handle(route):
            await route.fulfill(status=200, content_type='application/json', body=json.dumps({"content":[{"type":"text","text":json.dumps(AI)}]}))
        await pg.route('https://api.anthropic.com/**', handle)
        await pg.goto('http://localhost:8098/index.html'); await pg.wait_for_timeout(300)
        # fără cheie: autoevaluare
        await pg.click('#nav [data-tab=cards]'); await pg.click('#allwr'); await pg.wait_for_timeout(150); await pg.screenshot(path='w1_list.png')
        await pg.click('[data-wr="w-a1-8"]'); await pg.wait_for_timeout(150)
        await pg.fill('#wr','Ich bin krank. Ich habe Fieber. Ich bleibe zu Hause bis Mittwoch.'); await pg.dispatch_event('#wr','input')
        await pg.screenshot(path='w2_task.png', full_page=True)
        await pg.click('#go'); await pg.wait_for_timeout(150); await pg.screenshot(path='w2b_self.png', full_page=True); await pg.click('.pt >> nth=0'); await pg.click('#go'); await pg.wait_for_timeout(200)
        await pg.screenshot(path='w3_after_self.png')
        await pg.wait_for_timeout(1500)
        # cu cheie
        await pg.click('#gear'); await pg.wait_for_timeout(150); await pg.fill('#key','test'); await pg.dispatch_event('#key','change'); await pg.wait_for_timeout(100)
        await pg.click('#nav [data-tab=cards]'); await pg.click('#allwr'); await pg.wait_for_timeout(100); await pg.click('[data-wr="w-a1-8"]'); await pg.wait_for_timeout(150)
        print('draft kept:', await pg.input_value('#wr'))
        await pg.click('#go'); await pg.wait_for_timeout(400); await pg.screenshot(path='w4_ai.png', full_page=True)
        await pg.click('#again'); await pg.wait_for_timeout(150); await pg.click('#model'); await pg.wait_for_timeout(100); await pg.click('#go'); await pg.wait_for_timeout(100)
        await pg.click('#go'); await pg.wait_for_timeout(300); await pg.click('#fin'); await pg.wait_for_timeout(150)
        await pg.screenshot(path='w5_list2.png')
        await pg.click('#free'); await pg.wait_for_timeout(150); await pg.click('#idea'); await pg.fill('#wr','Heute war ich im Büro. Ich habe mit der Bus gefahren und viel gearbeitet.')
        await pg.dispatch_event('#wr','input'); await pg.click('#go'); await pg.wait_for_timeout(400); await pg.screenshot(path='w6_free.png')
        await pg.click('#fin'); await pg.wait_for_timeout(100)
        st = await pg.evaluate("(()=>{const s=JSON.parse(localStorage.getItem('deutsch_state_v1'));return [s.writing, Object.keys(s.rules).filter(k=>k.startsWith('wr:')), s.mistakes.filter(m=>m.rule.startsWith('wr:')).length]})()")
        print(st)
        # targeted for wr rule
        await pg.click('#nav [data-tab=lessons]'); await pg.click('.chap >> nth=0'); await pg.wait_for_timeout(150); await pg.screenshot(path='w7_chap.png', full_page=True)
        await b.close()
    srv.terminate(); print('errors:', errs or 'none')
asyncio.run(main())
