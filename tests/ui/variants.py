# Variante la repetare + regulile der/die/das.
import asyncio, subprocess, time, os
from playwright.async_api import async_playwright
WWW = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'www')
SHOTS = os.environ.get('SHOTS', '/tmp/uishots'); os.makedirs(SHOTS, exist_ok=True)
CHROME = os.environ.get('CHROME')
SEED = """async()=>{const St=await import('./js/store.js');const D=await import('./js/data.js');const W=D.WORDS.filter(w=>w.level==='A1'&&w.noun).slice(20,28);
  for(const w of W) St.setCard(w.id,{s:2,d:5,reps:3,lapses:0,due:Date.now()-1000,last:Date.now()-86400000*3}); St.settings().typingInReview=%d; St.save(true);}"""
async def answer_wrong(pg):
    """Răspunde greșit la exercițiul curent; întoarce textul întrebării."""
    q = ' '.join((await pg.locator('.ex .q').inner_text()).split())
    if await pg.locator('#inp').count(): await pg.click('#skip')
    elif await pg.locator('#chips').count(): await pg.click('#chips .chip >> nth=0'); await pg.click('#chk')
    else:
        q += ' | ' + str(sorted(await pg.locator('.opt').all_inner_texts()))
        good = await pg.evaluate("""async()=>{const D=await import('./js/data.js');const s=(h)=>h.replace(/<br>/g,' ').replace(/<[^>]+>/g,'').replace(/\\s+/g,'');const q=document.querySelector('.ex .q').textContent.replace(/\\s+/g,'');
          const e=Object.values(D.GITEM).find(x=>s(x.q)===q&&x.t==='mc');return e?e.a[0]:null;}""")
        for b in await pg.locator('.opt').all():
            if await b.get_attribute('data-o') != good: await b.click(); break
    await pg.wait_for_timeout(30)
    res = 'wrong' if await pg.locator('.fb.wrong').count() else 'ok'
    await pg.click('#cont'); await pg.wait_for_timeout(30)
    return q, res
async def main():
    srv = subprocess.Popen(['python3','-m','http.server','8111','--directory',WWW],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
    errs=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(**({'executable_path':CHROME} if CHROME else {})); pg=await b.new_page(viewport={'width':390,'height':800})
        pg.on('pageerror', lambda e: errs.append(str(e)))
        U='http://localhost:8111/index.html'
        await pg.goto(U); await pg.wait_for_timeout(400)
        # 1) lecție cu totul greșit: în sesiune nicio întrebare identică
        await pg.evaluate("async()=>{(await import('./js/store.js')).settings().autoAudio=false}")
        await pg.click('#nav [data-tab=cards]'); await pg.click('#allgram'); await pg.click('[data-lv=B2]'); await pg.click('[data-les="b2-14"]')
        print('buton:', await pg.locator('#start').inner_text()); await pg.click('#start'); await pg.wait_for_timeout(100)
        seen=[]
        while await pg.locator('.ex').count() and len(seen)<60: seen.append(await answer_wrong(pg))
        first=[q for q,_ in seen]; rep=len(first)-len(set(first))
        total=await pg.evaluate("async()=>(await import('./js/data.js')).LESSON['b2-14'].exercises.length")
        assert len(set(first))==total, ('nu s-au folosit toate exercițiile', len(set(first)), total)
        assert len(set(first[:7]))==7, 'repetare identică înainte de epuizarea celor 4 exerciții de rezervă'
        print('lecție: pași', len(first), 'distincte', len(set(first)), 'repetate după epuizare', rep)
        # 2) cartonaș „Nu știu” → revine ca exercițiu, nu identic
        await pg.evaluate(SEED % 0); await pg.goto(U); await pg.wait_for_timeout(300)
        await pg.click('#nav [data-tab=cards]'); await pg.click('#rev'); await pg.wait_for_timeout(100)
        ro=await pg.locator('.ro-front').inner_text(); await pg.click('#show'); await pg.click('.rate [data-g="1"]'); await pg.wait_for_timeout(100)
        got=None
        for _ in range(12):
            if await pg.locator('.ex').count(): got=await pg.locator('.ex .q').inner_text(); break
            r2=await pg.locator('.ro-front').inner_text(); assert r2!=ro, 'cartonaș identic după Nu știu'
            await pg.click('#show'); await pg.click('.rate [data-g="3"]'); await pg.wait_for_timeout(80)
        assert got, 'cuvântul greșit nu a revenit'; print('după „Nu știu”:', ro, '→', got.replace('\n',' '))
        await pg.screenshot(path=f'{SHOTS}/v1_review.png')
        # 3) articole: greșit → altă formă; fereastra cu reguli
        await pg.goto(U); await pg.wait_for_timeout(300); await pg.click('#nav [data-tab=cards]'); await pg.click('#art'); await pg.wait_for_timeout(100)
        await pg.screenshot(path=f'{SHOTS}/v2_art.png')
        await pg.click('#arules'); await pg.wait_for_timeout(100); await pg.screenshot(path=f'{SHOTS}/v3_rules.png')
        assert await pg.locator('.rules-ov .arule').count()==5; await pg.locator('.rules-ov .sheet').evaluate('e=>e.scrollTo(0,1e5)'); await pg.wait_for_timeout(80); await pg.screenshot(path=f'{SHOTS}/v4_rules_end.png')
        await pg.click('#arcl'); assert not await pg.locator('.rules-ov').count()
        forms={}; shot=0
        for i in range(24):
            if not await pg.locator('.ab').count(): break
            t=(await pg.locator('#aw').inner_text()); lab=await pg.locator('.ab-m').inner_text()
            noun=t.replace('___','').replace('→','').strip(); k=(noun,lab); assert k not in forms, ('formă identică', k); forms[k]=1
            if lab!='der' and shot==0: shot=1; await pg.screenshot(path=f'{SHOTS}/v5_form.png')
            await pg.click('.ab >> nth=0'); await pg.wait_for_timeout(40)
            if i==0: await pg.screenshot(path=f'{SHOTS}/v6_after.png')
            await pg.click('.ab-r >> nth=-1'); await pg.wait_for_timeout(40)
        print('articole: pași', len(forms), 'forme alternative', sum(1 for _,l in forms if l!='der'))
        await b.close()
    srv.terminate(); print('errors:', errs or 'none'); assert not errs
asyncio.run(main())
