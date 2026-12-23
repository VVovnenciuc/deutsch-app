import asyncio, subprocess, time
from playwright.async_api import async_playwright
SWIPE = """(dir)=>{const v=document.querySelector('#view');const x0=200,x1=dir==='next'?60:340;
const mk=(type,x)=>{const t=new Touch({identifier:1,target:v.querySelector('.flash')||v,clientX:x,clientY:300});return new TouchEvent(type,{touches:type==='touchend'?[]:[t],changedTouches:[t],bubbles:true});};
(v.querySelector('.flash')||v).dispatchEvent(mk('touchstart',x0));(v.querySelector('.flash')||v).dispatchEvent(mk('touchend',x1));}"""
async def word(pg):
    return (await pg.locator('.flash .word').first.inner_text()).strip() if await pg.locator('.flash .word').count() else (await pg.locator('.flash .ro').first.inner_text()).strip()
async def main():
    srv = subprocess.Popen(['python3','-m','http.server','8100','--directory',''+__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','..','www')+''],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
    errs=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(); ctx=await b.new_context(viewport={'width':390,'height':800},device_scale_factor=2,has_touch=True); pg=await ctx.new_page()
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('http://localhost:8100/index.html'); await pg.wait_for_timeout(300)
        await pg.click('#nav [data-tab=cards]'); await pg.click('#new'); await pg.wait_for_timeout(200)
        w1=await word(pg); await pg.screenshot(path='s1_learn.png')
        await pg.evaluate(SWIPE,'next'); await pg.wait_for_timeout(350); w2=await word(pg)
        await pg.click('#known'); await pg.wait_for_timeout(200); w3=await word(pg)
        await pg.evaluate(SWIPE,'prev'); await pg.wait_for_timeout(350); back1=await word(pg)
        await pg.evaluate(SWIPE,'prev'); await pg.wait_for_timeout(350); back2=await word(pg)
        await pg.screenshot(path='s2_learnback.png')
        print('learn', w1, '|', w2, '|', w3, '| back:', back1, back2, back1==w2, back2==w1)
        # repetare: fac 6 cuvinte scadente
        await pg.evaluate("""async()=>{const St=await import('./js/store.js');const D=await import('./js/data.js');const W=D.WORDS.filter(w=>w.level==='A1').slice(40,46);
          for(const w of W){St.setCard(w.id,{s:2,d:5,reps:3,lapses:0,due:Date.now()-1000,last:Date.now()-86400000*3,state:2});} St.settings().typingInReview=0; St.save();}""")
        await pg.click('#nav [data-tab=home]'); await pg.click('#nav [data-tab=cards]'); await pg.click('#rev'); await pg.wait_for_timeout(200)
        r1=await word(pg); await pg.evaluate(SWIPE,'next'); await pg.wait_for_timeout(300)
        print('revealed:', not await pg.locator('#backside').get_attribute('hidden'))
        await pg.click('.rate button[data-g="3"]'); await pg.wait_for_timeout(200)
        await pg.click('#show'); await pg.click('.rate button[data-g="1"]'); await pg.wait_for_timeout(200)
        await pg.evaluate(SWIPE,'prev'); await pg.wait_for_timeout(350); await pg.screenshot(path='s3_hist.png', full_page=True)
        h=await word(pg); print('hist shows', h)
        await pg.click('.hist-rate button[data-v="3"]'); await pg.wait_for_timeout(200)
        await pg.click('#nprev'); await pg.wait_for_timeout(300); print('hist2', await word(pg), '==', r1)
        await pg.evaluate(SWIPE,'next'); await pg.wait_for_timeout(300); await pg.evaluate(SWIPE,'next'); await pg.wait_for_timeout(300)
        print('back to current, has #show:', await pg.locator('#show').count())
        n=0
        while await pg.locator('#show').count() and n<20:
            await pg.click('#show'); await pg.click('.rate button[data-g="3"]'); await pg.wait_for_timeout(120); n+=1
        await pg.screenshot(path='s4_revend.png'); print('review cards left after', n)
        if await pg.locator('#fin').count(): await pg.click('#fin')
        # cartonașe libere
        await pg.click('#nav [data-tab=cards]'); await pg.click('#deck'); await pg.wait_for_timeout(150); await pg.click('#go'); await pg.wait_for_timeout(200)
        d1=await word(pg); await pg.click('#show'); await pg.click('#yes'); await pg.wait_for_timeout(200)
        await pg.evaluate(SWIPE,'prev'); await pg.wait_for_timeout(350); await pg.screenshot(path='s5_deckhist.png')
        print('deck hist', await word(pg), '| first was', d1)
        await pg.click('.hist-rate button[data-v="no"]'); await pg.wait_for_timeout(150); await pg.click('#nnext'); await pg.wait_for_timeout(250)
        print('deck current shows #show:', await pg.locator('#show').count())
        # é la tastare
        await pg.click('#nav [data-tab=cards]'); await pg.click('#typ'); await pg.wait_for_timeout(200)
        print('é button:', await pg.locator('.uml button[data-c="é"]').count())
        await b.close()
    srv.terminate(); print('errors:', errs or 'none')
asyncio.run(main())
