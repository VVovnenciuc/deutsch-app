import asyncio, subprocess, time
from playwright.async_api import async_playwright
async def main():
    srv = subprocess.Popen(['python3','-m','http.server','8101','--directory',''+__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','..','www')+''],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
    errs=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':390,'height':800},device_scale_factor=2)
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('http://localhost:8101/index.html'); await pg.wait_for_timeout(400)
        await pg.click('#nav [data-tab=stats]'); await pg.wait_for_timeout(200); await pg.screenshot(path='s0_empty.png', full_page=True)
        await pg.evaluate("""async()=>{const St=await import('./js/store.js');const D=await import('./js/data.js');const S=St.S();
          const now=Date.now();
          for(let i=0;i<30;i++){ if(i%4==3) continue; const k=St.dayKey(now-i*864e5); S.days[k]={time:(i*7%70+5)*60,rev:10,newc:15,ok:30+i,bad:8,steps:{}};}
          D.WORDS.filter(w=>w.level==='A1').slice(0,300).forEach((w,i)=>{S.cards[w.id]={s:i%40,d:5,due:now+(i%9)*864e5,last:now,reps:4,lapses:i%5==0?1:0,ivl:3,known:i%10==0};});
          D.LESSONS.filter(l=>l.level==='A1').slice(0,12).forEach(l=>{S.lessons[l.id]={best:0.85,last:0.8,done:true}; S.rules[l.id]={n:10,err:2,hist:[1,1,0,1,1,1,0,1,1,1]};});
          S.rules['gen-art']={n:20,err:5,hist:[1,0,1,1,0,1,1,1,0,1]}; S.rules['iv']={n:20,err:5,hist:[1,1,1,0,1,1]}; S.rules['mp']={n:10,err:5,hist:[1,0,0,1,0,1]};
          S.texts={'t-a1-1':{read:0.8,listen:0.6,dict:0.5,t:now},'t-a1-2':{read:1,t:now}}; S.writing={'w-a1-1':{last:72,best:72}};
          S.exams=[{level:'A1',date:now,sec:{lesen:80,hoeren:70,sprache:75,schreiben:65},total:73,pass:true,mins:40}];
          St.save(true);}""")
        await pg.reload(); await pg.wait_for_timeout(400)
        await pg.click('#nav [data-tab=stats]'); await pg.wait_for_timeout(300); await pg.screenshot(path='s1_full.png', full_page=True)
        await pg.click('.skill[data-sk=verbs]'); await pg.wait_for_timeout(200); print('title', await pg.locator('#title').inner_text())
        await b.close()
    srv.terminate(); print('errors:', errs or 'none')
asyncio.run(main())
