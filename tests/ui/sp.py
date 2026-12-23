import asyncio, subprocess, time, json
from playwright.async_api import async_playwright
EVAL = {"score":72,"goals":[{"goal":"Comanzi","done":True,"comment":"ok"},{"goal":"Întrebi prețul","done":False,"comment":"lipsește"}],"corrections":[{"wrong":"Ich will Kaffee","right":"Ich hätte gern einen Kaffee","why":"mai politicos + acuzativ"}],"better":["Ich hätte gern einen Cappuccino."],"summary":"Bine, dar nepoliticos."}
SPR = {"score":65,"criteria":{"Aufgabenerfüllung":70,"Kohärenz":60,"Wortschatz":65,"Strukturen":55},"missing":["Hobby"],"corrections":[{"wrong":"Ich bin 32 Jahre","right":"Ich bin 32 Jahre alt","why":"lipsește alt"}],"improved":"Ich heiße Ana und bin 32 Jahre alt.","comment":"Ok."}
GL = {"summary":"Guvernul a adoptat reguli noi.","glossary":[{"de":"die Regierung","ro":"guvernul","note":""},{"de":"beschließen","ro":"a hotărî","note":"tare"}],"q":[["mc","Was hat die Regierung beschlossen?","Ce a hotărât guvernul?",["neue Regeln","neue Steuern","nichts"]],["tf","Die Kinder arbeiten.","Copiii lucrează.",False]]}
async def main():
    srv = subprocess.Popen(['python3','-m','http.server','8106','--directory',''+__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','..','www')+''],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
    errs=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':390,'height':800},device_scale_factor=2)
        pg.on('pageerror', lambda e: errs.append(str(e)))
        async def handle(route):
            body = route.request.post_data or ''
            if 'Rollenspiel' in body and 'JSON-Format' not in body: txt = 'Gern! Möchten Sie auch etwas essen?'
            elif 'JSON-Format' in body: txt = json.dumps(EVAL)
            elif 'mündliche' in body: txt = json.dumps(SPR)
            elif 'glosar' in body: txt = json.dumps(GL)
            else: txt = 'Aici trebuie **acuzativ**: *den* Tisch, pentru că verbul cere mișcare.'
            await route.fulfill(status=200, content_type='application/json', body=json.dumps({"content":[{"type":"text","text":txt}]}))
        await pg.route('https://api.anthropic.com/**', handle)
        await pg.goto('http://localhost:8106/index.html'); await pg.wait_for_timeout(300)
        await pg.click('#gear'); await pg.fill('#key','test'); await pg.dispatch_event('#key','change'); await pg.wait_for_timeout(100)
        await pg.click('#nav [data-tab=cards]'); await pg.click('#speak'); await pg.wait_for_timeout(200); await pg.screenshot(path='p1_hub.png', full_page=True)
        # shadowing
        await pg.click('[data-sh=A1]'); await pg.wait_for_timeout(200); await pg.click('#show'); await pg.screenshot(path='p2_shadow.png')
        for i in range(10): await pg.click('[data-r="2"]'); await pg.wait_for_timeout(80)
        await pg.click('#fin'); await pg.wait_for_timeout(200)
        # roleplay
        await pg.click('[data-rp="rp-a1-1"]'); await pg.wait_for_timeout(150); await pg.screenshot(path='p3_rp.png', full_page=True)
        await pg.click('#go'); await pg.wait_for_timeout(200)
        for m in ['Ich will Kaffee.', 'Nein danke. Die Rechnung bitte.']:
            await pg.fill('#rin', m); await pg.click('#snd'); await pg.wait_for_timeout(400)
        await pg.screenshot(path='p4_chat.png', full_page=True)
        await pg.click('#end'); await pg.wait_for_timeout(600); await pg.screenshot(path='p5_eval.png', full_page=True)
        print('rp score', await pg.locator('.score').inner_text())
        await pg.click('#fin'); await pg.wait_for_timeout(150)
        # sprechen
        await pg.click('[data-sp="sp-a1-1"]'); await pg.wait_for_timeout(150)
        await pg.fill('#wr', 'Ich heiße Ana. Ich bin 32 Jahre. Ich komme aus Portugal und wohne jetzt in Graz. Ich spreche Portugiesisch und Englisch.')
        await pg.click('#model'); await pg.click('#eval'); await pg.wait_for_timeout(600); await pg.screenshot(path='p6_spr.png', full_page=True)
        print('spr', await pg.locator('#res .score').inner_text())
        # explain mistake in targeted (has sp mistakes)
        await pg.click('#nav [data-tab=cards]'); await pg.click('#tgt'); await pg.wait_for_timeout(200)
        print('tgt intro', (await pg.locator('#view').inner_text())[:200].replace('\n',' '))
        await pg.click('#go'); await pg.wait_for_timeout(200)
        if await pg.locator('#inp').count(): await pg.fill('#inp','xx'); await pg.click('#chk')
        else: await pg.click('.opt >> nth=0')
        await pg.wait_for_timeout(150)
        if await pg.locator('#xpl').count():
            await pg.click('#xpl'); await pg.wait_for_timeout(400); print('xpl', await pg.locator('#xplres').inner_text())
        await pg.screenshot(path='p7_xpl.png')
        # my text glossary
        await pg.click('#nav [data-tab=cards]'); await pg.click('#alltx'); await pg.click('#addmy'); await pg.fill('#mtx','Die Regierung hat gestern neue Regeln beschlossen. Viele Kinder spielen im Park.'); await pg.click('#save'); await pg.wait_for_timeout(200)
        await pg.click('#mkgl'); await pg.wait_for_timeout(600); await pg.screenshot(path='p8_gloss.png', full_page=True)
        await pg.click('#myq'); await pg.wait_for_timeout(200); await pg.click('.opt >> nth=0'); await pg.wait_for_timeout(100)
        print('myq ok', await pg.locator('.fb').count())
        await b.close()
    srv.terminate(); print('errors:', errs or 'none')
asyncio.run(main())
