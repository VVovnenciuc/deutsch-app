# „Despre aplicație” (poveste, 3 butoane de email, ghid) și mesajele de la finalul lecției, testului de capitol și examenului.
# Exercițiile sunt simulate (runSession întoarce scorul din window.__s), ca să se verifice doar ecranele de final.
import asyncio, os, re, subprocess, time
from urllib.parse import unquote
from playwright.async_api import async_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'www')
SHOTS = os.environ.get('SHOTS', '/tmp/uishots'); os.makedirs(SHOTS, exist_ok=True)
CHROME = os.environ.get('CHROME')
APP = open(os.path.join(ROOT, 'js', 'app.js'), encoding='utf-8').read()
def stub(src, name, body):
    assert src.count(f'function {name}(') == 1, name
    return src.replace(f'async function {name}(', f'function {name}(').replace(f'function {name}(', f'async function {name}(...a) {{ {body} }}\nasync function {name}_(')
APP = stub(APP, 'runSession', "const items = a[1]; const n = items.length; const bad = Math.round(n * (1 - window.__s)); return { ...emptySum(), ok: n - bad, wrong: bad, total: n, mist: items.slice(0, bad).map((it) => ({ it, given: 'x' })) };")
APP = stub(APP, 'listenOnce', ''); APP = stub(APP, 'examWriting', 'return window.__w;'); APP = stub(APP, 'examSpeaking', 'return 90;')
APP += '\nwindow.__t = { go, root, Home, Lesson, Chapter, ChapterTest, LessonEx, ExamRun, St, CHAPTERS, LESSON };\n'
async def main():
    srv = subprocess.Popen(['python3', '-m', 'http.server', '8126', '--directory', ROOT], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
    errs = []
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch(**({'executable_path': CHROME} if CHROME else {}))
            cx = await b.new_context(viewport={'width': 390, 'height': 800}); pg = await cx.new_page()
            pg.on('pageerror', lambda e: errs.append(str(e)))
            async def h(r): await r.fulfill(body=APP, content_type='text/javascript; charset=utf-8')
            await pg.route('**/js/app.js', h)
            await pg.goto('http://localhost:8126/index.html'); await pg.wait_for_timeout(700)
            txt = lambda: pg.inner_text('#view'); title = lambda: pg.inner_text('#title')
            shot = lambda n: pg.screenshot(path=f'{SHOTS}/{n}.png', full_page=True)
            wait = lambda: pg.wait_for_timeout(250)
            assert await title() == 'VV Deutsch' and await pg.title() == 'VV Deutsch'
            # pagina
            await pg.click('#gear'); await wait(); await pg.click('#about'); await wait(); v = await txt()
            assert 'Sunt Victor' in v and 'în timpul liber' in v and 'fără abonament' in v and '7. ' in v, v
            assert v.index('Sunt Victor') < v.index('Scrie-mi') < v.index('Începe cu „Azi”')
            hr = [unquote(await a.get_attribute('href')) for a in await pg.locator('a.mode').all()]
            assert len(hr) == 3 and all(x.startswith('mailto:vv.apps.2027@gmail.com?subject=VV Deutsch – ') and 'nivelul A1' in x for x in hr), hr
            await shot('despre')
            # lecție: sub 70% → teoria; apoi comparația și lecția următoare
            async def run(s, js, w=80):
                await pg.evaluate(f"()=>{{window.__s={s};window.__w={w};const t=window.__t;const c=t.CHAPTERS[0];{js}}}"); await wait()
                if await pg.locator('#go').count() and not await pg.locator('#fin').count(): await pg.click('#go'); await wait()
            les = "t.root(t.Home);t.go(t.Chapter,c.id);t.go(t.Lesson,c.lessons[0]);t.go(t.LessonEx,c.lessons[0])"
            await run(0.5, les); assert 'Recitește teoria' in await txt() and await pg.locator('.cmp').count() == 0
            await pg.click('#nextgo'); await wait(); assert 'Exerciții' in await pg.inner_text('#start')
            await run(1, les); assert 'De la 50% data trecută la 100%' in await pg.inner_text('.cmp'); await shot('lectie_final')
            await pg.click('#nextgo'); await wait(); l2 = await pg.evaluate('()=>{const t=window.__t;return t.LESSON[t.CHAPTERS[0].lessons[1]].title}'); assert l2 in await title(), await title()
            await pg.click('#back'); await wait(); assert 'În acest capitol înveți' in await txt()
            # capitol: picat → de repetat; prima trecere → felicitarea cu „Acum poți”; a doua → capitolul următor
            ch = "t.root(t.Home);t.go(t.Chapter,c.id);t.go(t.ChapterTest,c.id)"
            await run(0.3, ch); v = await txt(); assert 'De repetat' in v and 'Repetă lecția' in v, v; await shot('capitol_picat')
            await run(1, ch); v = await txt(); assert 'Capitol trecut!' in v and await pg.locator('#nextgo').count() == 0, v
            await pg.click('#fin'); await pg.wait_for_timeout(400); v = await txt(); assert 'Capitol terminat' in v and 'Acum poți:' in v, v
            await pg.wait_for_timeout(4700); await shot('capitol_felicitare')
            await run(1, ch); assert 'Același scor' in await pg.inner_text('.cmp'); await pg.click('#nextgo'); await wait()
            t2 = await pg.evaluate('()=>window.__t.CHAPTERS[1].title'); assert t2 in await title() and 'În acest capitol înveți' in await txt()
            # examen: picat la scris, apoi promovat
            async def exam(w):
                await run(1, "t.root(t.Home);t.go(t.ExamRun,'A1')", w)
                for _ in range(30):
                    if await pg.locator('#fix').count(): break
                    await pg.click('#go'); await wait()
                return await txt()
            v = await exam(40); assert 'Încă nu' in v and 'De lucrat: ✍️ Schreiben (40%)' in v and await pg.locator('.cmp').count() == 0, v
            v = await exam(80); assert 'Promovat!' in v and '📈' in v and await pg.locator('.confetti').count() == 1, v
            await pg.wait_for_timeout(4700); await shot('examen_final'); await pg.click('#fix'); await wait(); assert 'Promovat' not in await txt() and errs == [], errs
            # după o pauză de 3 zile
            await pg.evaluate("()=>{const t=window.__t;const s=t.St.S();s.days={[t.St.dayKey(Date.now()-4*864e5)]:{time:900,xp:40,ok:20,bad:2,steps:{}}};s.game.freezes=0;s.cards['x']=undefined;delete s.cards['x'];t.CHAPTERS[0].words.slice(0,5).forEach(w=>s.cards[w.id]={reps:3,s:20,due:Date.now()+9e8,last:Date.now()-4e8,ivl:9});t.root(t.Home)}"); await wait()
            if await pg.locator('#no').count(): await pg.click('#no'); await wait()  # felicitarea pentru examen
            v = await txt(); assert 'Bine ai revenit' in v, v[:500]
            await b.close(); assert not errs, errs
            print('about OK')
    finally: srv.kill()
asyncio.run(main())
