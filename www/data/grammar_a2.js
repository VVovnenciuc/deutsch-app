// Lecții de gramatică A2 (partea 1)
const T = (q, a, ex = '', hint = '') => ({ t: 'type', q, a: [].concat(a), ex, hint });
const M = (q, opts, a, ex = '') => ({ t: 'mc', q, opts, a: [a], ex });
const O = (q, a, ex = '') => ({ t: 'order', q, a: [].concat(a), ex });

export default [
{
  id: 'a2-01', level: 'A2', title: 'Perfectul — verbe tari frecvente', sub: 'geschrieben, gefunden, geblieben…',
  sections: [
    { h: 'Recapitulare', html: `<p><b>haben/sein</b> (poz. 2) + <b>participiu II</b> (final). Verbele slabe: ge-…-t (gemacht). Verbele tari: ge-…-en, adesea cu altă vocală. Participiile tari trebuie <b>memorate</b>.</p>` },
    { h: 'Grupuri de vocale (ajută la memorare)', html: `<table><tr><th>schimbare</th><th>infinitiv → participiu</th></tr>
<tr><td>ei → ie</td><td>schreiben → geschrieben, bleiben → ist geblieben, steigen → ist gestiegen</td></tr>
<tr><td>ei → i</td><td>schneiden → geschnitten, streiten → gestritten</td></tr>
<tr><td>i → u</td><td>finden → gefunden, trinken → getrunken, singen → gesungen</td></tr>
<tr><td>i → o</td><td>beginnen → begonnen, schwimmen → ist geschwommen</td></tr>
<tr><td>e → o</td><td>sprechen → gesprochen, helfen → geholfen, nehmen → genommen, treffen → getroffen</td></tr>
<tr><td>vocală la fel</td><td>fahren → gefahren, lesen → gelesen, sehen → gesehen, geben → gegeben, schlafen → geschlafen</td></tr>
<tr><td>neregulate</td><td>gehen → gegangen, stehen → gestanden, sitzen → gesessen, liegen → gelegen, essen → gegessen, tun → getan, sein → gewesen, werden → geworden</td></tr>
<tr><td>mixte (-t, dar altă vocală)</td><td>bringen → gebracht, denken → gedacht, kennen → gekannt, wissen → gewusst, nennen → genannt</td></tr></table>
<ul class="ex"><li>Ich habe die Dokumentation gelesen. — Am citit documentația.</li><li>Wir haben den Fehler gefunden. — Am găsit eroarea.</li><li>Der Server ist die ganze Nacht gelaufen. — Serverul a rulat toată noaptea.</li><li>Ich habe nicht daran gedacht. — Nu m-am gândit la asta.</li></ul>` },
  ],
  exercises: [
    T('Ich habe eine E-Mail ___. (schreiben)', 'geschrieben'),
    T('Wir haben den Fehler ___. (finden)', 'gefunden'),
    T('Er ist zu Hause ___. (bleiben)', 'geblieben'),
    T('Das Meeting hat um neun ___. (beginnen)', 'begonnen'),
    T('Hast du mit dem Chef ___? (sprechen)', 'gesprochen'),
    T('Sie hat mir ___. (helfen)', 'geholfen'),
    T('Ich habe den Bus ___. (nehmen)', 'genommen'),
    T('Ich habe das nicht ___. (wissen)', 'gewusst', 'Verb mixt: wissen → gewusst.'),
    T('Hast du an das Backup ___? (denken)', 'gedacht'),
    T('Er hat mir Kaffee ___. (bringen)', 'gebracht'),
    T('Wir sind lange im Park ___. (sitzen) — sud: sein', 'gesessen'),
    T('Ich bin noch nie in Berlin ___. (sein)', 'gewesen'),
    M('Participiul lui „stehen”:', ['gestehen', 'gestanden', 'gestunden'], 'gestanden'),
    O('Am citit documentația.', 'Ich habe die Dokumentation gelesen.'),
  ],
},
{
  id: 'a2-02', level: 'A2', title: 'Präteritum: verbele modale', sub: 'konnte, musste, wollte, durfte, sollte',
  sections: [
    { h: 'Forme', html: `<p>La verbele modale, trecutul se spune de obicei la <b>Präteritum</b> (nu Perfekt). Fără umlaut + <b>-te</b>:</p>
<table><tr><th></th><th>können</th><th>müssen</th><th>wollen</th><th>dürfen</th><th>sollen</th></tr>
<tr><td>ich</td><td>konnte</td><td>musste</td><td>wollte</td><td>durfte</td><td>sollte</td></tr>
<tr><td>du</td><td>konntest</td><td>musstest</td><td>wolltest</td><td>durftest</td><td>solltest</td></tr>
<tr><td>er/sie/es</td><td>konnte</td><td>musste</td><td>wollte</td><td>durfte</td><td>sollte</td></tr>
<tr><td>wir</td><td>konnten</td><td>mussten</td><td>wollten</td><td>durften</td><td>sollten</td></tr>
<tr><td>ihr</td><td>konntet</td><td>musstet</td><td>wolltet</td><td>durftet</td><td>solltet</td></tr>
<tr><td>sie/Sie</td><td>konnten</td><td>mussten</td><td>wollten</td><td>durften</td><td>sollten</td></tr></table>
<p><b>möchten</b> nu are trecut propriu → se folosește <b>wollte</b>.</p>
<ul class="ex"><li>Gestern konnte ich nicht kommen. — Ieri n-am putut veni.</li><li>Ich musste den Server neu starten. — A trebuit să repornesc serverul.</li><li>Wir wollten ins Kino gehen. — Voiam să mergem la cinema.</li><li>Als Kind durfte ich nicht lange fernsehen. — Copil fiind, n-aveam voie să mă uit mult la TV.</li></ul>` },
  ],
  exercises: [
    T('Gestern ___ ich nicht kommen. (können)', 'konnte'),
    T('Ich ___ lange arbeiten. (müssen)', 'musste'),
    T('Wir ___ nach Wien fahren. (wollen)', 'wollten'),
    T('___ du als Kind allein spielen? (dürfen)', 'Durftest'),
    T('Er ___ den Bericht schreiben. (sollen)', 'sollte'),
    T('Ihr ___ nicht schlafen. (können)', 'konntet'),
    T('Sie ___ den Bus nehmen. (müssen) — ei', 'mussten'),
    M('Trecutul de la „möchten”:', ['möchtete', 'wollte', 'mochte'], 'wollte'),
    O('A trebuit să repornesc serverul.', 'Ich musste den Server neu starten.'),
    O('Ieri n-am putut veni.', 'Gestern konnte ich nicht kommen.'),
    T('Tradu: Voiam să te sun. (anrufen)', ['Ich wollte dich anrufen'], ''),
  ],
},
{
  id: 'a2-03', level: 'A2', title: 'Prepoziții cu două cazuri', sub: 'Wo? + dativ · Wohin? + acuzativ',
  sections: [
    { h: 'Cele 9 prepoziții', html: `<p><b>in, an, auf, über, unter, vor, hinter, neben, zwischen</b></p>
<ul><li><b>Wo?</b> (unde — loc, stare) → <b>dativ</b>: <i>Der Laptop liegt <b>auf dem</b> Tisch.</i></li>
<li><b>Wohin?</b> (încotro — direcție, mișcare spre) → <b>acuzativ</b>: <i>Ich lege den Laptop <b>auf den</b> Tisch.</i></li></ul>
<table><tr><th>prep.</th><th>sens</th><th>Wo? (Dat)</th><th>Wohin? (Akk)</th></tr>
<tr><td>in</td><td>în</td><td>im Büro</td><td>ins Büro</td></tr>
<tr><td>an</td><td>la, pe (vertical / margine)</td><td>an der Wand, am Fenster</td><td>an die Wand, ans Fenster</td></tr>
<tr><td>auf</td><td>pe (orizontal)</td><td>auf dem Tisch</td><td>auf den Tisch</td></tr>
<tr><td>über</td><td>deasupra</td><td>über dem Sofa</td><td>über das Sofa</td></tr>
<tr><td>unter</td><td>sub</td><td>unter dem Bett</td><td>unter das Bett</td></tr>
<tr><td>vor</td><td>în fața</td><td>vor dem Haus</td><td>vor das Haus</td></tr>
<tr><td>hinter</td><td>în spatele</td><td>hinter der Tür</td><td>hinter die Tür</td></tr>
<tr><td>neben</td><td>lângă</td><td>neben dem Server</td><td>neben den Server</td></tr>
<tr><td>zwischen</td><td>între</td><td>zwischen den Häusern</td><td>zwischen die Häuser</td></tr></table>
<div class="note">Contrageri: in dem → <b>im</b>, in das → <b>ins</b>, an dem → <b>am</b>, an das → <b>ans</b>.</div>
<ul class="ex"><li>Ich arbeite im Rechenzentrum. — Lucrez în centrul de date.</li><li>Ich gehe ins Rechenzentrum. — Merg în centrul de date.</li><li>Das Bild hängt an der Wand. — Tabloul e agățat pe perete.</li><li>Stell den Drucker neben den Computer. — Pune imprimanta lângă calculator.</li></ul>` },
  ],
  exercises: [
    M('Der Laptop liegt auf ___ Tisch.', ['den', 'dem', 'der'], 'dem', 'Wo? → dativ.'),
    M('Ich lege den Laptop auf ___ Tisch.', ['den', 'dem', 'der'], 'den', 'Wohin? → acuzativ.'),
    M('Ich bin ___ Büro.', ['im', 'ins', 'in die'], 'im'),
    M('Ich gehe ___ Büro.', ['im', 'ins', 'in dem'], 'ins'),
    T('Das Bild hängt an ___ Wand. (die Wand, Wo?)', 'der'),
    T('Ich hänge das Bild an ___ Wand. (Wohin?)', 'die'),
    T('Die Katze schläft unter ___ Bett. (das Bett, Wo?)', 'dem'),
    T('Der Drucker steht neben ___ Computer. (der Computer, Wo?)', 'dem'),
    T('Stell den Stuhl neben ___ Tisch. (der Tisch, Wohin?)', 'den'),
    T('Wir treffen uns vor ___ Kino. (das Kino)', 'dem'),
    T('Ich sitze ___ Fenster. (an + dem)', 'am'),
    T('Wir fahren ___ Stadt. (in + die)', 'in die'),
    O('Merg în centrul de date.', 'Ich gehe ins Rechenzentrum.'),
    T('Tradu: Cheia e pe masă.', ['Der Schlüssel ist auf dem Tisch', 'Der Schlüssel liegt auf dem Tisch'], ''),
  ],
},
{
  id: 'a2-04', level: 'A2', title: 'liegen/legen, stehen/stellen…', sub: 'verbe de poziție și de așezare',
  sections: [
    { h: 'Perechi: stare ↔ acțiune', html: `<table><tr><th>Wo? (stare, + dativ, verb tare)</th><th>Wohin? (acțiune, + acuzativ, verb slab)</th></tr>
<tr><td><b>liegen</b> — a sta culcat / întins<br>hat gelegen</td><td><b>legen</b> — a pune culcat<br>hat gelegt</td></tr>
<tr><td><b>stehen</b> — a sta în picioare / vertical<br>hat gestanden</td><td><b>stellen</b> — a pune vertical<br>hat gestellt</td></tr>
<tr><td><b>sitzen</b> — a sta așezat<br>hat gesessen</td><td><b>(sich) setzen</b> — a (se) așeza<br>hat gesetzt</td></tr>
<tr><td><b>hängen</b> — a fi agățat<br>hat gehangen</td><td><b>hängen</b> — a agăța<br>hat gehängt</td></tr></table>
<ul class="ex"><li>Das Handy liegt auf dem Tisch. — Telefonul e pe masă.</li><li>Ich lege das Handy auf den Tisch. — Pun telefonul pe masă.</li><li>Die Flasche steht im Kühlschrank. — Sticla e în frigider.</li><li>Ich stelle die Flasche in den Kühlschrank. — Pun sticla în frigider.</li><li>Ich setze mich auf das Sofa. — Mă așez pe canapea.</li><li>Ich sitze auf dem Sofa. — Stau pe canapea.</li></ul>
<div class="tip">Obiectele plate (cărți, telefoane, chei) → liegen/legen. Obiectele în picioare (sticle, monitoare, scaune) → stehen/stellen.</div>` },
  ],
  exercises: [
    M('Das Buch ___ auf dem Tisch.', ['liegt', 'legt', 'stellt'], 'liegt'),
    M('Ich ___ das Buch auf den Tisch.', ['liege', 'lege', 'stehe'], 'lege'),
    M('Die Flasche ___ im Kühlschrank.', ['steht', 'stellt', 'legt'], 'steht'),
    M('Ich ___ die Flasche in den Kühlschrank.', ['stehe', 'stelle', 'liege'], 'stelle'),
    M('Er ___ auf dem Stuhl.', ['sitzt', 'setzt', 'stellt'], 'sitzt'),
    M('Er ___ sich auf den Stuhl.', ['sitzt', 'setzt', 'liegt'], 'setzt'),
    T('Der Monitor ___ auf dem Schreibtisch. (stehen)', 'steht'),
    T('Wohin hast du den Schlüssel ___? (legen)', 'gelegt'),
    T('Das Bild hat an der Wand ___. (hängen — stare)', 'gehangen'),
    T('Ich habe das Bild an die Wand ___. (hängen — acțiune)', 'gehängt'),
    O('Pun telefonul pe masă.', 'Ich lege das Handy auf den Tisch.'),
    O('Mă așez pe canapea.', 'Ich setze mich auf das Sofa.'),
  ],
},
{
  id: 'a2-05', level: 'A2', title: 'Verbele reflexive', sub: 'sich freuen, sich waschen, sich interessieren für',
  sections: [
    { h: 'Pronumele reflexiv', html: `<table><tr><th></th><th>acuzativ</th><th>dativ</th></tr>
<tr><td>ich</td><td>mich</td><td>mir</td></tr><tr><td>du</td><td>dich</td><td>dir</td></tr>
<tr><td>er/sie/es</td><td>sich</td><td>sich</td></tr><tr><td>wir</td><td>uns</td><td>uns</td></tr>
<tr><td>ihr</td><td>euch</td><td>euch</td></tr><tr><td>sie/Sie</td><td>sich</td><td>sich</td></tr></table>
<ul class="ex"><li>Ich freue mich. — Mă bucur.</li><li>Er wäscht sich. — Se spală.</li><li>Wir treffen uns um acht. — Ne întâlnim la opt.</li><li>Interessierst du dich für Fußball? — Te interesează fotbalul?</li><li>Ich muss mich beeilen. — Trebuie să mă grăbesc.</li></ul>` },
    { h: 'Acuzativ sau dativ?', html: `<p>Dacă în propoziție există deja un <b>alt complement direct</b>, reflexivul trece la <b>dativ</b>:</p>
<ul class="ex"><li>Ich wasche mich. — Mă spăl.</li><li>Ich wasche mir die Hände. — Mă spăl pe mâini.</li><li>Ich putze mir die Zähne. — Mă spăl pe dinți.</li><li>Kannst du dir das vorstellen? — Îți poți imagina asta?</li></ul>
<div class="note">Verbe reflexive frecvente: sich freuen (auf/über), sich interessieren (für), sich ärgern (über), sich beeilen, sich ausruhen, sich erholen, sich anmelden, sich entscheiden, sich erinnern (an), sich fühlen, sich treffen, sich setzen, sich bewerben (um), sich vorstellen.</div>` },
  ],
  exercises: [
    T('Ich freue ___ auf das Wochenende.', 'mich'),
    T('Freust du ___?', 'dich'),
    T('Er interessiert ___ für Datenbanken.', 'sich'),
    T('Wir treffen ___ vor dem Büro.', 'uns'),
    T('Habt ihr ___ schon angemeldet?', 'euch'),
    T('Ich wasche ___ die Hände. (dativ)', 'mir', 'Există complement direct (die Hände) → dativ.'),
    T('Putzt du ___ die Zähne? (dativ)', 'dir'),
    T('Sie müssen ___ beeilen. — ei', 'sich'),
    M('„Mă simt bine.”', ['Ich fühle gut.', 'Ich fühle mich gut.', 'Ich fühle mir gut.'], 'Ich fühle mich gut.'),
    M('„Îmi amintesc.”', ['Ich erinnere mich.', 'Ich erinnere mir.', 'Ich erinnere.'], 'Ich erinnere mich.'),
    O('Mă bucur de weekend.', 'Ich freue mich auf das Wochenende.'),
    O('Trebuie să mă grăbesc.', 'Ich muss mich beeilen.'),
    T('Tradu: Mă interesez de IT.', ['Ich interessiere mich für IT'], 'sich interessieren für + acuzativ.'),
  ],
},
{
  id: 'a2-06', level: 'A2', title: 'Adjectivul după der/die/das', sub: 'der neue Server · den neuen Server',
  sections: [
    { h: 'Adjectivul înaintea substantivului se declină', html: `<p>Adjectivul predicativ (după „sein”) <b>nu</b> se schimbă: <i>Der Server ist neu.</i> Dar înaintea substantivului primește terminație: <i>der <b>neue</b> Server</i>.</p>
<p>După articolul hotărât (der, die, das, dieser, jeder, welcher) există doar două terminații: <b>-e</b> și <b>-en</b>.</p>
<table><tr><th></th><th>m</th><th>f</th><th>n</th><th>pl</th></tr>
<tr><td>Nom</td><td>der neu<b>e</b></td><td>die neu<b>e</b></td><td>das neu<b>e</b></td><td>die neu<b>en</b></td></tr>
<tr><td>Akk</td><td>den neu<b>en</b></td><td>die neu<b>e</b></td><td>das neu<b>e</b></td><td>die neu<b>en</b></td></tr>
<tr><td>Dat</td><td>dem neu<b>en</b></td><td>der neu<b>en</b></td><td>dem neu<b>en</b></td><td>den neu<b>en</b></td></tr></table>
<div class="tip">Truc: <b>-e</b> doar în cele 5 căsuțe „ușoare” (Nom m/f/n + Akk f/n). <b>Peste tot în rest: -en.</b></div>
<ul class="ex"><li>Der neue Kollege ist nett. — Noul coleg e de treabă.</li><li>Ich kenne den neuen Kollegen. — Îl cunosc pe noul coleg.</li><li>Die alte Datenbank ist langsam. — Baza de date veche e lentă.</li><li>Wir arbeiten mit dem neuen Server. — Lucrăm cu serverul nou.</li><li>Die großen Tabellen brauchen einen Index. — Tabelele mari au nevoie de un index.</li></ul>` },
  ],
  exercises: [
    T('Der neu___ Server ist schnell.', 'e', 'Nom masculin după der → -e.'),
    T('Ich brauche den neu___ Server.', 'en', 'Akk masculin → -en.'),
    T('Die alt___ Datenbank ist langsam.', 'e'),
    T('Das groß___ Projekt beginnt im Mai.', 'e'),
    T('Wir arbeiten mit dem neu___ Kollegen.', 'en', 'Dativ → mereu -en.'),
    T('Die neu___ Kollegen sind nett. (plural)', 'en', 'Plural → -en.'),
    T('Ich kaufe die rot___ Jacke.', 'e', 'Akk feminin → -e.'),
    T('Siehst du das klein___ Haus?', 'e'),
    T('Er wohnt in der groß___ Stadt.', 'en', 'Dativ feminin → -en.'),
    M('Corect:', ['Der Server ist neue.', 'Der Server ist neu.', 'Der Server ist neuen.'], 'Der Server ist neu.', 'După sein adjectivul nu se declină.'),
    T('Scrie complet: (der, schnell, Computer) — Akk: Ich kaufe ___', ['den schnellen Computer'], ''),
    O('Îl cunosc pe noul coleg.', 'Ich kenne den neuen Kollegen.'),
  ],
},
{
  id: 'a2-07', level: 'A2', title: 'Adjectivul după ein/kein/mein', sub: 'ein neuer Server · eine gute Idee · ein neues Projekt',
  sections: [
    { h: 'Terminațiile', html: `<p>După <b>ein, kein, mein, dein…</b> adjectivul „arată” genul acolo unde articolul nu-l arată (Nom m, Nom/Akk n):</p>
<table><tr><th></th><th>m</th><th>f</th><th>n</th><th>pl (keine/meine)</th></tr>
<tr><td>Nom</td><td>ein neu<b>er</b></td><td>eine neu<b>e</b></td><td>ein neu<b>es</b></td><td>meine neu<b>en</b></td></tr>
<tr><td>Akk</td><td>einen neu<b>en</b></td><td>eine neu<b>e</b></td><td>ein neu<b>es</b></td><td>meine neu<b>en</b></td></tr>
<tr><td>Dat</td><td>einem neu<b>en</b></td><td>einer neu<b>en</b></td><td>einem neu<b>en</b></td><td>meinen neu<b>en</b></td></tr></table>
<div class="tip">-er (der), -e (die), -es (das) apar exact unde „ein” nu are terminație. Dativul și pluralul → -en.</div>
<ul class="ex"><li>Das ist ein neuer Server. — Acesta e un server nou.</li><li>Wir brauchen einen neuen Server. — Avem nevoie de un server nou.</li><li>Das ist eine gute Idee. — E o idee bună.</li><li>Ich habe ein neues Handy. — Am un telefon nou.</li><li>Er arbeitet bei einer großen Firma. — Lucrează la o firmă mare.</li><li>Das ist kein gutes Passwort. — Nu e o parolă bună.</li></ul>` },
    { h: 'Fără articol', html: `<p>Fără niciun articol, adjectivul ia terminația articolului hotărât: <i>heiß<b>er</b> Kaffee (der), frisch<b>e</b> Milch (die), kalt<b>es</b> Wasser (das), neu<b>e</b> Server (pl)</i>. La dativ: <i>mit frisch<b>em</b> Brot</i>.</p>` },
  ],
  exercises: [
    T('Das ist ein neu___ Server. (der)', 'er'),
    T('Das ist eine gut___ Idee.', 'e'),
    T('Ich habe ein neu___ Handy.', 'es'),
    T('Wir brauchen einen schnell___ Computer.', 'en'),
    T('Er arbeitet bei einer groß___ Firma.', 'en', 'Dativ → -en.'),
    T('Das ist kein gut___ Passwort.', 'es'),
    T('Mein alt___ Laptop ist kaputt. (der)', 'er'),
    T('Ich trinke heiß___ Kaffee. (fără articol, der)', 'en', 'Akk masculin fără articol → -en (heißen Kaffee).'),
    T('Ich mag kalt___ Wasser. (fără articol, das)', 'es'),
    M('„Am un coleg nou.”', ['Ich habe einen neue Kollegen.', 'Ich habe einen neuen Kollegen.', 'Ich habe ein neuer Kollege.'], 'Ich habe einen neuen Kollegen.'),
    O('E o idee bună.', 'Das ist eine gute Idee.'),
    T('Tradu: Am nevoie de un laptop nou.', ['Ich brauche einen neuen Laptop'], ''),
  ],
},
{
  id: 'a2-08', level: 'A2', title: 'Comparativ și superlativ', sub: 'schneller als · am schnellsten',
  sections: [
    { h: 'Formare', html: `<table><tr><th>pozitiv</th><th>comparativ (+er)</th><th>superlativ (am …sten)</th></tr>
<tr><td>schnell</td><td>schneller</td><td>am schnellsten</td></tr>
<tr><td>klein</td><td>kleiner</td><td>am kleinsten</td></tr>
<tr><td>alt</td><td>älter</td><td>am ältesten</td></tr>
<tr><td>groß</td><td>größer</td><td>am größten</td></tr>
<tr><td>jung</td><td>jünger</td><td>am jüngsten</td></tr>
<tr><td>teuer</td><td>teurer</td><td>am teuersten</td></tr></table>
<p>Monosilabice cu a, o, u primesc adesea umlaut (alt → älter, kurz → kürzer, warm → wärmer). După -d, -t, -s, -ß, -z: <b>-esten</b> (am ältesten, am heißesten).</p>
<p><b>Neregulate:</b> gut → besser → am besten · viel → mehr → am meisten · gern → lieber → am liebsten · hoch → höher → am höchsten · nah → näher → am nächsten</p>` },
    { h: 'als și wie', html: `<ul><li>diferență: comparativ + <b>als</b>: <i>PostgreSQL ist schneller <b>als</b> MySQL.</i></li><li>egalitate: <b>so … wie</b>: <i>Der neue Server ist <b>so</b> schnell <b>wie</b> der alte.</i></li></ul>
<ul class="ex"><li>Mein Bruder ist älter als ich. — Fratele meu e mai mare decât mine.</li><li>Berlin ist größer als Bonn. — Berlinul e mai mare decât Bonnul.</li><li>Ich trinke lieber Tee als Kaffee. — Prefer ceaiul cafelei.</li><li>Diese Abfrage ist am schnellsten. — Interogarea asta e cea mai rapidă.</li><li>Deutsch ist nicht so schwer wie Chinesisch. — Germana nu e atât de grea ca chineza.</li></ul>` },
  ],
  exercises: [
    T('schnell → ___ (comparativ)', 'schneller'),
    T('alt → ___', 'älter'),
    T('groß → ___', 'größer'),
    T('gut → ___', 'besser'),
    T('viel → ___', 'mehr'),
    T('gern → ___', 'lieber'),
    T('gut → am ___ (superlativ)', 'besten'),
    T('Der neue Server ist schneller ___ der alte.', 'als'),
    T('Er ist so alt ___ ich.', 'wie'),
    T('Im Sommer ist es am ___. (warm)', 'wärmsten'),
    M('„Prefer ceaiul.”', ['Ich trinke besser Tee.', 'Ich trinke lieber Tee.', 'Ich trinke mehr gern Tee.'], 'Ich trinke lieber Tee.'),
    O('Berlinul e mai mare decât Bonnul.', 'Berlin ist größer als Bonn.'),
    T('Tradu: Interogarea asta e mai rapidă.', ['Diese Abfrage ist schneller', 'Die Abfrage ist schneller'], ''),
  ],
},
{
  id: 'a2-09', level: 'A2', title: 'Subordonate cu weil și dass', sub: 'verbul la FINAL',
  sections: [
    { h: 'Regula', html: `<p>În propozițiile subordonate (după <b>weil, dass, wenn, ob, als</b>…), <b>verbul conjugat merge la sfârșit</b>. Înaintea conjuncției se pune <b>virgulă</b>.</p>
<table><tr><th>principală</th><th>conj.</th><th>subordonată … verb</th></tr>
<tr><td>Ich lerne Deutsch,</td><td>weil</td><td>ich in Deutschland arbeiten <b>will</b>.</td></tr>
<tr><td>Ich glaube,</td><td>dass</td><td>der Server kaputt <b>ist</b>.</td></tr>
<tr><td>Er sagt,</td><td>dass</td><td>er heute später <b>kommt</b>.</td></tr></table>
<ul><li>Cu modal: verbul modal ultimul: <i>…, weil ich arbeiten <b>muss</b>.</i></li><li>Cu Perfekt: auxiliarul ultimul: <i>…, weil ich lange gearbeitet <b>habe</b>.</i></li><li>Separabil: lipit: <i>…, weil ich früh <b>aufstehe</b>.</i></li></ul>
<div class="note"><b>weil</b> (verb la final) = <b>denn</b> (ordine normală): <i>…, weil ich müde bin</i> = <i>…, denn ich bin müde</i>.</div>` },
    { h: 'Exemple', html: `<ul class="ex"><li>Ich komme nicht, weil ich krank bin. — Nu vin pentru că sunt bolnav.</li><li>Ich denke, dass das eine gute Idee ist. — Cred că e o idee bună.</li><li>Ich weiß, dass du viel zu tun hast. — Știu că ai mult de lucru.</li><li>Die Abfrage ist langsam, weil der Index fehlt. — Interogarea e lentă pentru că lipsește indexul.</li></ul>` },
  ],
  exercises: [
    O('Nu vin pentru că sunt bolnav.', 'Ich komme nicht, weil ich krank bin.'),
    O('Cred că serverul e stricat.', 'Ich glaube, dass der Server kaputt ist.'),
    O('Învăț germana pentru că vreau să lucrez în Germania.', 'Ich lerne Deutsch, weil ich in Deutschland arbeiten will.'),
    O('Sunt obosit pentru că am lucrat mult.', 'Ich bin müde, weil ich viel gearbeitet habe.'),
    O('Știu că ai mult de lucru.', 'Ich weiß, dass du viel zu tun hast.'),
    M('Ich bleibe zu Hause, weil ich ___.', ['bin krank', 'krank bin', 'krank ist'], 'krank bin'),
    M('Er sagt, dass er morgen ___.', ['kommt', 'kommen', 'kommt er'], 'kommt'),
    M('Ich bin müde, ___ ich habe schlecht geschlafen.', ['weil', 'denn', 'dass'], 'denn', 'Ordinea normală după denn.'),
    M('Ich bin müde, ___ ich schlecht geschlafen habe.', ['weil', 'denn', 'aber'], 'weil'),
    T('Die Abfrage ist langsam, weil der Index ___. (fehlen)', 'fehlt'),
    T('Ich hoffe, ___ du bald kommst.', 'dass'),
    T('Tradu: Cred că e corect.', ['Ich glaube, dass das richtig ist', 'Ich denke, dass das richtig ist', 'Ich glaube, dass es richtig ist'], ''),
  ],
},
{
  id: 'a2-10', level: 'A2', title: 'wenn, ob și întrebări indirecte', sub: 'wenn = dacă/când · ob = dacă (întrebare)',
  sections: [
    { h: 'wenn', html: `<p><b>wenn</b> = dacă (condiție) / când (repetat, prezent-viitor). Verbul la final.</p>
<ul class="ex"><li>Wenn ich Zeit habe, lerne ich Deutsch. — Când am timp, învăț germana.</li><li>Ruf mich an, wenn du Fragen hast. — Sună-mă dacă ai întrebări.</li></ul>
<div class="note">Dacă subordonata stă <b>prima</b>, ea ocupă poziția 1 → în principală urmează direct <b>verbul</b>: <i>Wenn ich Zeit habe, <b>lerne</b> ich.</i> (verb, verb în mijloc)</div>` },
    { h: 'ob și W-cuvinte (întrebări indirecte)', html: `<p><b>ob</b> = „dacă” în sensul de întrebare da/nu: <i>Ich weiß nicht, <b>ob</b> er kommt.</i> — Nu știu dacă vine.</p>
<p>Cu W-cuvinte: <i>Weißt du, <b>wann</b> das Meeting beginnt?</i> — Știi când începe ședința? <i>Können Sie mir sagen, <b>wo</b> der Bahnhof ist?</i></p>
<div class="tip">Întrebarea indirectă e mai politicoasă: <i>Können Sie mir sagen, wie spät es ist?</i></div>
<ul class="ex"><li>Ich weiß nicht, ob das Backup funktioniert hat. — Nu știu dacă backup-ul a funcționat.</li><li>Kannst du prüfen, ob der Dienst läuft? — Poți verifica dacă serviciul rulează?</li><li>Ich frage mich, warum die Abfrage so langsam ist. — Mă întreb de ce interogarea e atât de lentă.</li></ul>` },
  ],
  exercises: [
    M('Ich weiß nicht, ___ er heute kommt.', ['wenn', 'ob', 'dass'], 'ob', 'Întrebare da/nu indirectă → ob.'),
    M('___ ich Zeit habe, gehe ich ins Kino.', ['Wenn', 'Ob', 'Dass'], 'Wenn'),
    M('Wenn ich Zeit habe, ___.', ['ich lerne Deutsch', 'lerne ich Deutsch', 'Deutsch ich lerne'], 'lerne ich Deutsch', 'După subordonată vine verbul principalei.'),
    O('Sună-mă dacă ai întrebări.', 'Ruf mich an, wenn du Fragen hast.'),
    O('Nu știu dacă vine.', 'Ich weiß nicht, ob er kommt.'),
    O('Știi când începe ședința?', 'Weißt du, wann das Meeting beginnt?'),
    O('Poți verifica dacă serviciul rulează?', 'Kannst du prüfen, ob der Dienst läuft?'),
    T('Können Sie mir sagen, wo der Bahnhof ___?', 'ist'),
    T('Ich frage mich, ___ er so spät kommt. (de ce)', 'warum'),
    T('Ich weiß nicht, ___ das funktioniert. (dacă)', 'ob'),
    T('Tradu: Când plouă, rămân acasă.', ['Wenn es regnet, bleibe ich zu Hause'], ''),
  ],
},
{
  id: 'a2-11', level: 'A2', title: 'deshalb, trotzdem, dann', sub: 'adverbe de legătură + inversiune',
  sections: [
    { h: 'Adverbe pe poziția 1', html: `<p><b>deshalb / deswegen / darum</b> (de aceea), <b>trotzdem</b> (totuși), <b>dann / danach</b> (apoi), <b>sonst</b> (altfel), <b>außerdem</b> (în plus) sunt adverbe: stau pe <b>poziția 1</b>, deci verbul urmează imediat, apoi subiectul.</p>
<ul class="ex"><li>Ich bin krank, deshalb bleibe ich zu Hause. — Sunt bolnav, de aceea rămân acasă.</li><li>Der Server ist alt, trotzdem läuft er stabil. — Serverul e vechi, totuși merge stabil.</li><li>Zuerst mache ich ein Backup, dann installiere ich das Update. — Mai întâi fac un backup, apoi instalez actualizarea.</li><li>Beeil dich, sonst verpasst du den Bus! — Grăbește-te, altfel pierzi autobuzul!</li></ul>
<table><tr><th>tip</th><th>exemple</th><th>ordinea</th></tr>
<tr><td>conjuncții poz. 0</td><td>und, aber, oder, denn, sondern</td><td>…, aber ich <b>bin</b> müde</td></tr>
<tr><td>adverbe poz. 1</td><td>deshalb, trotzdem, dann, sonst</td><td>…, deshalb <b>bin</b> ich müde</td></tr>
<tr><td>subordonatoare</td><td>weil, dass, wenn, ob, obwohl</td><td>…, weil ich müde <b>bin</b></td></tr></table>` },
  ],
  exercises: [
    O('Sunt bolnav, de aceea rămân acasă.', 'Ich bin krank, deshalb bleibe ich zu Hause.'),
    O('Serverul e vechi, totuși merge stabil.', 'Der Server ist alt, trotzdem läuft er stabil.'),
    O('Întâi fac un backup, apoi instalez actualizarea.', 'Zuerst mache ich ein Backup, dann installiere ich das Update.'),
    M('Es regnet, deshalb ___.', ['ich bleibe zu Hause', 'bleibe ich zu Hause', 'ich zu Hause bleibe'], 'bleibe ich zu Hause'),
    M('Es regnet, aber ___.', ['ich gehe spazieren', 'gehe ich spazieren', 'ich spazieren gehe'], 'ich gehe spazieren'),
    M('Es regnet, weil ___.', ['das Wetter ist schlecht', 'ist das Wetter schlecht', 'das Wetter schlecht ist'], 'das Wetter schlecht ist'),
    M('Ich bin müde, ___ arbeite ich weiter.', ['trotzdem', 'aber', 'weil'], 'trotzdem'),
    T('Beeil dich, ___ verpasst du den Zug! (altfel)', 'sonst'),
    T('Ich habe keine Zeit, ___ komme ich nicht. (de aceea)', ['deshalb', 'deswegen', 'darum']),
    T('Tradu: Sunt obosit, totuși lucrez.', ['Ich bin müde, trotzdem arbeite ich'], ''),
  ],
},
];
