import json,subprocess,time,urllib.request,websocket
def sh(c): return subprocess.run(c,shell=True,capture_output=True,text=True).stdout
for _ in range(30):
    s=[l.split('@')[-1] for l in sh('adb shell cat /proc/net/unix').split('\n') if 'webview_devtools_remote' in l]
    if s: break
    time.sleep(2)
sh('adb forward tcp:9333 localabstract:'+s[0].strip()); time.sleep(3)
t=json.load(urllib.request.urlopen('http://localhost:9333/json'))
w=websocket.create_connection(t[0]['webSocketDebuggerUrl'],suppress_origin=True)
def ev(e):
    w.send(json.dumps({'id':1,'method':'Runtime.evaluate','params':{'expression':e,'awaitPromise':True,'returnByValue':True}}))
    while True:
        m=json.loads(w.recv())
        if m.get('id')==1: return m['result']
print('APP', ev("""(async()=>{const n=await import('./js/native.js');const S=Capacitor.Plugins.SpeakLang||Capacitor.registerPlugin('SpeakLang');const o=[];const T=async(k,f)=>{const t=Date.now();const r=await Promise.race([f(),new Promise(r=>setTimeout(()=>r('TIMEOUT'),20000))]);o.push([k,r,Date.now()-t])};
await T('ro',()=>S.speak({text:'Mă duc la piață să cumpăr mere.',lang:'ro-RO',rate:1}));
await T('ro2',()=>S.speak({text:'Bună ziua.',lang:'ro-RO',rate:1}));
await T('lipsa',()=>S.speak({text:'Test',lang:'xx-XX',rate:1}));
await T('seq',()=>n.speakSeq([{text:'casa',lang:'ro-RO',rate:1},{text:'das Haus'},{text:'mașina',lang:'ro-RO',rate:1},{text:'das Auto'}]));
await T('stop',()=>{const p=n.speakSeq([{text:'O propoziție foarte lungă care trebuie oprită înainte de final, ca să vedem.',lang:'ro-RO',rate:1}]);setTimeout(()=>n.stopSpeech(),700);return p});
await T('de',()=>n.speak('Guten Tag'));return JSON.stringify(o)})()"""))
