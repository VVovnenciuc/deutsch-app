# Susținere: „Despre”, felicitări (7 zile fără cerere, 30 cu cerere), limita de 30 de zile, cod, insignă, flacără aurie; fără Ko-fi nu se cere nimic.
import asyncio, hashlib, os, re, subprocess, time
from playwright.async_api import async_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'www')
SHOTS = os.environ.get('SHOTS', '/tmp/uishots'); os.makedirs(SHOTS, exist_ok=True)
CHROME = os.environ.get('CHROME')
SRC = open(os.path.join(ROOT, 'data', 'support.js'), encoding='utf-8').read()
TEST = re.sub(r"KOFI = '[^']*'", "KOFI = 'https://ko-fi.com/test'", SRC)
hs = re.findall(r"hash: '(\w+)'", TEST); TEST = TEST.replace(hs[1], hashlib.sha256(b'KAFFEETEST').hexdigest())
NONE = re.sub(r"KOFI = '[^']*'", "KOFI = ''", SRC)
def state(n, sup='{}'):  # n zile la rând, inclusiv azi
    return """if(!localStorage.getItem('deutsch_state_v1')){const days={};for(let i=0;i<%d;i++){const d=new Date();d.setDate(d.getDate()-i);
      days[`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`]={time:1700,rev:5,newc:12,ok:26,bad:4,steps:{},xp:40}}
      localStorage.setItem('deutsch_state_v1',JSON.stringify({v:1,cards:{},days,game:{xp:900,init:1,celInit:1,cel:{},support:%s}}))}""" % (n, sup)
async def main():
    srv = subprocess.Popen(['python3', '-m', 'http.server', '8124', '--directory', ROOT], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
    errs = []; U = 'http://localhost:8124/index.html'
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch(**({'executable_path': CHROME} if CHROME else {}))
            async def page(st, data=TEST):
                cx = await b.new_context(viewport={'width': 390, 'height': 800}, device_scale_factor=2); pg = await cx.new_page()
                pg.on('pageerror', lambda e: errs.append(str(e)))
                async def h(r): await r.fulfill(body=data, content_type='text/javascript; charset=utf-8')
                await pg.route('**/data/support.js', h)
                if st: await pg.add_init_script(st)
                await pg.goto(U); await pg.wait_for_timeout(600); return pg
            txt = lambda pg: pg.inner_text('#view')
            # instalare nouă: nicio felicitare
            pg = await page(None); assert 'Sesiunea de azi' in await txt(pg)
            # 7 zile: felicitare fără cerere
            pg = await page(state(7)); v = await txt(pg); assert '7 zile la rând' in v and 'cafea' not in v, v
            await pg.click('#no'); await pg.wait_for_timeout(200); assert 'Sesiunea de azi' in await txt(pg)
            # 30 de zile: cerere, două butoane egale
            pg = await page(state(31)); v = await txt(pg); assert '30 de zile la rând' in v and 'Am meritat o cafea' in v, v
            w = [(await pg.locator(s).bounding_box())['width'] for s in ('#yes', '#no')]; assert 'Performanța ta' in v and 'răspunsuri corecte' in v, v; assert abs(w[0] - w[1]) < 4, w
            await pg.wait_for_timeout(700); await pg.screenshot(path=f'{SHOTS}/sup_felicitare.png', full_page=True)
            await pg.click('#yes'); await pg.wait_for_timeout(200)
            assert await pg.locator('a.tier').count() == 3 and (await pg.locator('a.tier').first.get_attribute('href')).startswith('https://ko-fi.com/test')
            await pg.screenshot(path=f'{SHOTS}/sup_niveluri.png', full_page=True)
            await pg.fill('#code', 'greșit'); await pg.click('#codeok'); await pg.wait_for_timeout(200); assert await pg.locator('#coderes img[alt="❌"]').count() == 1
            await pg.fill('#code', 'kaffee test'); await pg.click('#codeok'); await pg.wait_for_timeout(600)
            assert 'Vielen herzlichen Dank' in await txt(pg); await pg.screenshot(path=f'{SHOTS}/sup_danke.png', full_page=True)
            await pg.click('#fin'); await pg.wait_for_timeout(200); assert 'Sesiunea de azi' in await txt(pg)
            assert await pg.locator('#hud .gold').count() == 1; await pg.screenshot(path=f'{SHOTS}/sup_azi.png')
            await pg.click('#hud'); await pg.wait_for_timeout(200); assert 'Mecena' in await txt(pg)
            await pg.click('#gear'); await pg.wait_for_timeout(200); await pg.click('#about'); await pg.wait_for_timeout(200)
            assert 'Sunt Victor' in await txt(pg); await pg.screenshot(path=f'{SHOTS}/sup_despre.png', full_page=True)
            # cerut acum 10 zile: felicitare fără cerere
            pg = await page(state(31, sup='{asked:Date.now()-864e6}')); v = await txt(pg); assert '30 de zile' in v and 'cafea' not in v
            # fără link Ko-fi: felicitare, dar nicio cerere și niciun nivel
            pg = await page(state(31), NONE); v = await txt(pg); assert '30 de zile' in v and 'cafea' not in v
            await pg.click('#no'); await pg.click('#gear'); await pg.click('#about'); await pg.wait_for_timeout(200)
            assert await pg.locator('#sup').count() == 0 and 'cafea' not in await txt(pg)
            # evenimente cu progres real: capitol, nivel, examen; statistica și pasul următor
            pg = await page(state(40), NONE); await pg.click('#no')
            async def event(js, shot):
                await pg.evaluate("async()=>{const St=await import('./js/store.js');const {CHAPTERS,WORDS,LESSONS}=await import('./js/data.js');const s=St.S();const add=(f)=>WORDS.filter(f).forEach(w=>{s.cards[w.id]={reps:3,s:20,due:Date.now()+9e8,last:Date.now(),ivl:9}});%s;St.save(true)}" % js)
                await pg.click('#nav [data-tab=home]'); await pg.wait_for_timeout(1200); v = await txt(pg)
                await pg.wait_for_timeout(3600); await pg.screenshot(path=f'{SHOTS}/{shot}.png', full_page=True); return v
            c1, c2 = await pg.evaluate("async()=>{const {CHAPTERS}=await import('./js/data.js');return [CHAPTERS[0].title,CHAPTERS[1].title]}")
            v = await event("const c=CHAPTERS[0];const S0=new Set(c.words.slice(0,30));add(w=>S0.has(w));s.chapters[c.id]={best:.9,last:.9}", 'cel_capitol')
            assert f'Capitol terminat: {c1}' in v and '90%' in v and c2 in v and 'cafea' not in v, v
            await pg.click('#no'); await pg.wait_for_timeout(200); assert 'Performanța ta' not in await txt(pg)
            v = await event("add(w=>w.level==='A1');LESSONS.filter(l=>l.level==='A1').forEach(l=>s.lessons[l.id]={done:1,best:.9});CHAPTERS.filter(c=>c.level==='A1').forEach(c=>s.chapters[c.id]={best:.85});s.rules['gen-art']={n:9,err:5,hist:[1,0,0,1,0]}", 'cel_nivel')
            assert 'Ai terminat nivelul A1' in v and 'A2 · capitolul 1' in v and 'de întărit' in v and 'Acum o lună' in v, v
            await pg.click('#nxt'); await pg.wait_for_timeout(300); assert 'În acest capitol înveți' in await txt(pg)
            v = await event("s.exams=[{level:'A1',date:Date.now(),sec:{lesen:80,hoeren:70,schreiben:65,sprechen:75},total:73,pass:true,mins:60}]", 'cel_examen')
            assert 'Primul examen promovat' in v and 'Examen A1: 73%' in v, v
            await pg.click('#weak'); await pg.wait_for_timeout(300); assert 'Performanța ta' not in await txt(pg)
            await b.close(); assert not errs, errs
            print('support OK')
    finally: srv.kill()
asyncio.run(main())
