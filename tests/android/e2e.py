import subprocess, time, json, re, sys, urllib.request, xml.etree.ElementTree as ET
from websocket import create_connection
PKG = 'md.victor.deutsch'
def sh(c, chk=False): return subprocess.run(['adb', 'shell', c], capture_output=True, text=True, check=chk).stdout
class Dev:
    def connect(self):
        for _ in range(60):
            pid = sh(f'pidof {PKG}').strip()
            if pid and f'webview_devtools_remote_{pid}' in sh('cat /proc/net/unix'):
                subprocess.run(['adb', 'forward', 'tcp:9222', f'localabstract:webview_devtools_remote_{pid}'], check=True, capture_output=True)
                try:
                    t = json.load(urllib.request.urlopen('http://localhost:9222/json', timeout=5))
                    self.ws = create_connection(t[0]['webSocketDebuggerUrl'], timeout=30, suppress_origin=True); self.n = 0
                    if self.ev("!!document.querySelector('#gear') && document.readyState === 'complete'"): time.sleep(2); return pid
                except Exception as e: print('retry', e)
            time.sleep(2)
        raise SystemExit('fără WebView')
    def ev(self, js):
        self.n += 1; self.ws.send(json.dumps({'id': self.n, 'method': 'Runtime.evaluate', 'params': {'expression': js, 'awaitPromise': True, 'returnByValue': True}}))
        while True:
            m = json.loads(self.ws.recv())
            if m.get('id') == self.n:
                if 'exceptionDetails' in m['result']: raise Exception(m['result']['exceptionDetails'])
                return m['result']['result'].get('value')
D = Dev()
def launch(): sh(f'monkey -p {PKG} -c android.intent.category.LAUNCHER 1'); return D.connect()
def nodes():
    for _ in range(5):
        sh('uiautomator dump /sdcard/u.xml'); x = sh('cat /sdcard/u.xml')
        try: return [n.attrib for n in ET.fromstring(x).iter('node')]
        except ET.ParseError: time.sleep(1)
    return []
def find(pat): return next((n for n in nodes() if re.search(pat, n.get('text') or '') or re.search(pat, n.get('content-desc') or '')), None)
def tap(pat, tries=15):
    for _ in range(tries):
        n = find(pat)
        if n:
            a = list(map(int, re.findall(r'\d+', n['bounds']))); sh(f'input tap {(a[0]+a[2])//2} {(a[1]+a[3])//2}'); return
        time.sleep(1)
    subprocess.run('adb exec-out screencap -p > fail.png', shell=True); raise SystemExit(f'nu găsesc {pat}: ' + str([n.get('text') for n in nodes() if n.get('text')]))
def pick(name):
    time.sleep(3)
    if not find(name): tap('Show roots'); time.sleep(1); tap('^Downloads$'); time.sleep(2)
    tap(name)
def res(pat):
    for _ in range(30):
        t = D.ev("document.querySelector('#bkres')?.innerText || ''")
        if re.search(pat, t): print('OK  ', pat, '→', t.replace('\n', ' | ')); return
        time.sleep(1)
    raise SystemExit(f'așteptam {pat}, am primit: {t}')
click = lambda s: D.ev(f"document.querySelector('{s}').click()")
launch()
# stare mare (~1 MB), cu diacritice și cheie AI
D.ev("""(async () => { const St = await import('./js/store.js'); const s = St.S();
 for (let i = 0; i < 6000; i++) s.cards['x:' + i] = { s: 1.234567, d: 5.4321, due: 1760000000000 + i, last: 1750000000000, reps: 3, lapses: 1, ivl: 9 };
 for (let i = 0; i < 300; i++) s.days[St.dayKey(Date.now() - i * 864e5)] = { time: 600, rev: 5, newc: 2, ok: 20, bad: 3, steps: {}, xp: 40 };
 s.mistakes = [{ t: 1, q: 'șțăîâ ß „Größe” 🇩🇪', given: 'a', exp: 'b' }]; s.game.xp = 4321; s.game.init = 1; s.settings.aiKey = 'cheie-secreta-123'; s.settings.newPerDay = 33; St.save(true); })()""")
print('stare:', D.ev("localStorage.getItem('deutsch_state_v1').length"), 'caractere')
click('#gear'); click('#exp'); tap('(?i)^save$'); res('Backup salvat')
f = sh('ls /sdcard/Download/').split(); print(f); f = next(x for x in f if x.startswith('DeutschLernen-backup'))
subprocess.run(['adb', 'pull', f'/sdcard/Download/{f}', 'b.json'], check=True, capture_output=True)
raw = open('b.json', encoding='utf-8').read(); j = json.loads(raw)
assert 'cheie-secreta' not in raw and len(j['state']['cards']) == 6000 and j['app'] == PKG and 'Größe' in raw; print('OK   fișier complet, fără cheie,', len(raw))
# renunțare la salvare
click('#exp'); time.sleep(3); sh('input keyevent BACK'); time.sleep(1)
if find('(?i)^save$'): sh('input keyevent BACK')
res('nu a fost salvat')
# aplicație goală (ca pe un telefon nou)
sh(f'pm clear {PKG}'); launch(); assert not D.ev("Object.keys(JSON.parse(localStorage.getItem('deutsch_state_v1') || '{\"cards\":{}}').cards).length")
open('trunchiat.json', 'w', encoding='utf-8').write(raw[:5000]); open('gol.json', 'w').close(); open('altceva.txt', 'w').write('salut')
for x in ('trunchiat.json', 'gol.json', 'altceva.txt'): subprocess.run(['adb', 'push', x, '/sdcard/Download/'], check=True, capture_output=True); sh(f'am broadcast -a android.intent.action.MEDIA_SCANNER_SCAN_FILE -d file:///sdcard/Download/{x}')
click('#gear')
for x, m in (('trunchiat', 'incomplet'), ('gol', 'fișier gol'), ('altceva', 'alt tip de fișier')): click('#imp'); pick('^' + x); res(m)
click('#imp'); time.sleep(3); sh('input keyevent BACK'); res('Nu ai ales')
def check():
    time.sleep(4); D.connect(); s = D.ev("JSON.parse(localStorage.getItem('deutsch_state_v1'))")
    norm = lambda st: json.dumps({k: st[k] for k in ('cards', 'mistakes', 'lessons', 'rules')}, sort_keys=True)
    assert norm(s) == norm(j['state']) and s['settings']['newPerDay'] == 33 and s['game']['xp'] == 4321; print('OK   progres identic după restaurare; în antet:', D.ev("document.querySelector('#hud').innerText").replace('\n', ' '))
click('#imp'); pick('^DeutschLernen-backup'); res('6.?000'); click('#bkyes'); check()
# Android închide aplicația cât timp e deschis selectorul
sh(f'pm clear {PKG}'); launch(); click('#gear'); click('#imp'); time.sleep(4); p0 = sh(f'pidof {PKG}').strip(); sh(f'am kill {PKG}'); time.sleep(2); p1 = sh(f'pidof {PKG}').strip()
print('proces', p0, '→', p1 or 'închis'); pick('^DeutschLernen-backup'); time.sleep(3); D.connect()
if p1: print('AVERTISMENT: procesul nu a fost închis')
res('6.?000'); click('#bkyes'); check()
print('TOTUL OK')
