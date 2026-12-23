# Trezirea ieșirii audio înainte de pronunție (native.js), cu TTS nativ simulat.
import asyncio, os, http.server, threading, functools
from playwright.async_api import async_playwright
WWW = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'www')
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=WWW))
threading.Thread(target=srv.serve_forever, daemon=True).start()
INIT = """
window.log = [];
window.CapacitorCustomPlatform = { name: 'android' };
const H = (name, ...ms) => ({ name, methods: ms.map((m) => ({ name: m, rtype: m === 'addListener' ? 'callback' : 'promise' })) });
window.Capacitor = {
  PluginHeaders: [H('TextToSpeech', 'speak', 'stop'), H('App', 'addListener', 'exitApp'), H('LocalNotifications', 'checkPermissions', 'requestPermissions', 'cancel', 'schedule')],
  nativeCallback: async () => 'cb',
  nativePromise: async (plugin, m, o) => {
    if (plugin === 'TextToSpeech' && m === 'speak') log.push([o.text, performance.now(), ctx && ctx.state]);
    return { display: 'denied' };
  } };
window.ctx = null; const AC = window.AudioContext;
window.AudioContext = class extends AC { constructor(o) { super(o); window.ctx = this; } };
"""
async def main():
    async with async_playwright() as p:
        exe = os.environ.get('CHROME')
        b = await p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'], **({'executable_path': exe} if exe else {}))
        pg = await b.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.add_init_script(INIT)
        await pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html'); await pg.wait_for_timeout(500)
        r = await pg.evaluate("""async () => {
          const N = await import('./js/native.js'); const z = (ms) => new Promise((r) => setTimeout(r, ms));
          const t0 = performance.now(); await N.speak('eins'); const cold = log.at(-1)[1] - t0, state = log.at(-1)[2];
          const t1 = performance.now(); await N.speak('zwei'); const warm = log.at(-1)[1] - t1;
          Object.defineProperty(document, 'hidden', { value: true, configurable: true });
          document.dispatchEvent(new Event('visibilitychange')); await z(100); const hid = ctx.state;
          document.dispatchEvent(new Event('pointerdown')); await z(500);
          const t2 = performance.now(); await N.speak('drei'); const tapped = log.at(-1)[1] - t2;
          document.dispatchEvent(new Event('visibilitychange'));
          N.speak('alt'); await N.speak('neu'); await z(500);
          document.dispatchEvent(new Event('visibilitychange'));
          N.speak('oprit'); N.stopSpeech(); await z(500);
          return { cold, state, warm, hid, tapped, words: log.map((x) => x[0]) };
        }""")
        print(r, errs)
        assert not errs
        assert r['cold'] >= 340 and r['state'] == 'running'
        assert r['warm'] < 100 and r['tapped'] < 100 and r['hid'] == 'suspended'
        assert r['words'] == ['eins', 'zwei', 'drei', 'neu']
        await b.close()
asyncio.run(main()); print('OK warm')
