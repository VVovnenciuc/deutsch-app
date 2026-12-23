// Lecții de gramatică B1 (partea 1)
const T = (q, a, ex = '', hint = '') => ({ t: 'type', q, a: [].concat(a), ex, hint });
const M = (q, opts, a, ex = '') => ({ t: 'mc', q, opts, a: [a], ex });
const O = (q, a, ex = '') => ({ t: 'order', q, a: [].concat(a), ex });

export default [
{
  id: 'b1-01', level: 'B1', title: 'Präteritum — povestirea', sub: 'arbeitete, ging, kam, dachte',
  sections: [
    { h: 'Când se folosește', html: `<p>În <b>scris</b> (rapoarte, e-mailuri formale, articole, povestiri) trecutul se exprimă de obicei la <b>Präteritum</b>. În vorbire se folosește Perfekt, cu excepția lui sein, haben, a verbelor modale și a câtorva verbe frecvente (es gab, ich wusste, ich fand).</p>` },
    { h: 'Forme', html: `<table><tr><th></th><th>slab: arbeiten</th><th>tare: gehen</th><th>mixt: denken</th></tr>
<tr><td>ich</td><td>arbeitete</td><td>ging</td><td>dachte</td></tr>
<tr><td>du</td><td>arbeitetest</td><td>gingst</td><td>dachtest</td></tr>
<tr><td>er/sie/es</td><td>arbeitete</td><td>ging</td><td>dachte</td></tr>
<tr><td>wir</td><td>arbeiteten</td><td>gingen</td><td>dachten</td></tr>
<tr><td>ihr</td><td>arbeitetet</td><td>gingt</td><td>dachtet</td></tr>
<tr><td>sie/Sie</td><td>arbeiteten</td><td>gingen</td><td>dachten</td></tr></table>
<p><b>Verbe tari frecvente:</b> bleiben → blieb · finden → fand · geben → gab · halten → hielt · helfen → half · kommen → kam · laufen → lief · lesen → las · liegen → lag · nehmen → nahm · rufen → rief · schreiben → schrieb · sehen → sah · sitzen → saß · sprechen → sprach · stehen → stand · tragen → trug · treffen → traf · trinken → trank · tun → tat · vergessen → vergaß · werden → wurde<br>
<b>Mixte:</b> bringen → brachte · kennen → kannte · wissen → wusste · denken → dachte</p>
<ul class="ex"><li>Gestern Nacht fiel der Strom aus. — Azi-noapte s-a întrerupt curentul.</li><li>Wir fanden den Fehler erst um drei Uhr. — Am găsit eroarea abia la ora trei.</li><li>Es gab keine Verletzten. — N-au existat răniți.</li><li>Der Kollege wusste nicht, was passiert war. — Colegul nu știa ce se întâmplase.</li></ul>` },
  ],
  exercises: [
    T('Der Strom ___ um 2 Uhr aus. (fallen)', 'fiel'),
    T('Wir ___ den Fehler schnell. (finden)', 'fanden'),
    T('Es ___ keinen Datenverlust. (geben)', 'gab'),
    T('Ich ___ das nicht. (wissen)', 'wusste'),
    T('Er ___ sofort den Support an. (rufen)', 'rief'),
    T('Sie ___ lange im Büro. (bleiben)', 'blieb'),
    T('Wir ___ mit dem Chef. (sprechen)', 'sprachen'),
    T('Der Kollege ___ mir. (helfen)', 'half'),
    T('Ich ___ an den Urlaub. (denken)', 'dachte'),
    T('Sie ___ bis Mitternacht. (arbeiten) — ei', 'arbeiteten'),
    M('Infinitivul lui „nahm”:', ['nennen', 'nehmen', 'nähen'], 'nehmen'),
    M('Infinitivul lui „traf”:', ['tragen', 'treffen', 'trinken'], 'treffen'),
    O('Azi-noapte s-a întrerupt curentul.', 'Gestern Nacht fiel der Strom aus.'),
  ],
},
{
  id: 'b1-02', level: 'B1', title: 'Plusquamperfekt', sub: 'hatte gemacht · war gegangen',
  sections: [
    { h: 'Mai-mult-ca-perfectul', html: `<p>Exprimă o acțiune <b>încheiată înaintea altei acțiuni din trecut</b>: <b>hatte / war</b> (Präteritum) + participiu II.</p>
<ul class="ex"><li>Als ich ankam, war der Zug schon abgefahren. — Când am ajuns, trenul plecase deja.</li><li>Ich hatte die Adresse notiert, deshalb war ich ruhig. — Îmi notasem adresa, de aceea eram liniștit.</li><li>Nachdem wir gegessen hatten, gingen wir spazieren. — După ce mâncaserăm, am mers la plimbare.</li></ul>
<div class="note">Cu <b>nachdem</b>: dacă propoziția principală e la Präteritum/Perfekt, subordonata e la <b>Plusquamperfekt</b>.</div>` },
  ],
  exercises: [
    T('Als ich ankam, ___ der Zug schon abgefahren. (sein)', 'war'),
    T('Ich ___ die Adresse vorher notiert. (haben)', 'hatte'),
    T('Nachdem wir gegessen ___, gingen wir spazieren.', 'hatten'),
    T('Er war müde, weil er schlecht geschlafen ___.', 'hatte'),
    T('Sie ___ schon nach Hause gegangen. (sein, trecut)', 'war'),
    T('Wir hatten den Fehler schon ___. (finden)', 'gefunden'),
    M('„Plecase deja.”', ['Er ist schon gegangen.', 'Er war schon gegangen.', 'Er hatte schon gegangen.'], 'Er war schon gegangen.'),
    M('Nachdem er die E-Mail ___, rief er an.', ['geschrieben hat', 'geschrieben hatte', 'schreibt'], 'geschrieben hatte'),
    O('După ce mâncaserăm, am mers la plimbare.', 'Nachdem wir gegessen hatten, gingen wir spazieren.'),
    O('Când am ajuns, trenul plecase deja.', 'Als ich ankam, war der Zug schon abgefahren.'),
  ],
},
{
  id: 'b1-03', level: 'B1', title: 'Pasivul la prezent', sub: 'Das Auto wird repariert.',
  sections: [
    { h: 'Formare', html: `<p><b>werden</b> (conjugat) + <b>participiu II</b> (la final). Accentul cade pe acțiune, nu pe cine o face.</p>
<table><tr><th>activ</th><th>pasiv</th></tr>
<tr><td>Der Koch bereitet die Suppe zu.</td><td>Die Suppe <b>wird</b> (vom Koch) <b>zubereitet</b>.</td></tr>
<tr><td>Man repariert den Aufzug.</td><td>Der Aufzug <b>wird repariert</b>.</td></tr>
<tr><td>Wir liefern die Möbel.</td><td>Die Möbel <b>werden geliefert</b>.</td></tr></table>
<p>Agentul (cine face) se introduce cu <b>von + dativ</b> (persoane) sau <b>durch + acuzativ</b> (mijloc, cauză). Adesea lipsește.</p>
<ul class="ex"><li>Die Brötchen werden jeden Morgen gebacken. — Chiflele sunt coapte în fiecare dimineață.</li><li>Hier wird Deutsch gesprochen. — Aici se vorbește germana.</li><li>Das Problem wird gerade analysiert. — Problema e analizată acum.</li><li>Die Daten werden verschlüsselt übertragen. — Datele sunt transmise criptat.</li></ul>
<div class="tip">„Se” impersonal din română se traduce des cu pasivul sau cu <b>man</b>: <i>Aici se lucrează mult = Hier wird viel gearbeitet = Hier arbeitet man viel.</i></div>` },
  ],
  exercises: [
    T('Die Halle ___ jede Nacht geputzt.', 'wird'),
    T('Die Möbel ___ am Wochenende geliefert.', 'werden'),
    T('Der Aufzug wird morgen ___. (reparieren)', 'repariert'),
    T('Hier ___ Deutsch gesprochen.', 'wird'),
    T('Die Daten werden ___. (verschlüsseln)', 'verschlüsselt'),
    T('Das Problem wird ___ dem Team gelöst. (de către)', 'von'),
    M('Pasivul de la „Man öffnet die Tür.”:', ['Die Tür öffnet.', 'Die Tür wird geöffnet.', 'Die Tür ist öffnen.'], 'Die Tür wird geöffnet.'),
    M('„Rapoartele sunt trimise lunar.”', ['Die Berichte werden monatlich geschickt.', 'Die Berichte wird monatlich geschickt.', 'Die Berichte sind monatlich schicken.'], 'Die Berichte werden monatlich geschickt.'),
    O('Chiflele sunt coapte în fiecare dimineață.', 'Die Brötchen werden jeden Morgen gebacken.'),
    O('Problema e analizată acum.', 'Das Problem wird gerade analysiert.'),
    T('Tradu: Mașina e reparată.', ['Das Auto wird repariert'], ''),
  ],
},
{
  id: 'b1-04', level: 'B1', title: 'Pasivul la trecut și cu modale', sub: 'wurde gemacht · ist gemacht worden · muss gemacht werden',
  sections: [
    { h: 'Trecut', html: `<ul><li><b>Präteritum:</b> wurde + participiu: <i>Der Fehler <b>wurde</b> gestern <b>behoben</b>.</i></li>
<li><b>Perfekt:</b> sein + participiu + <b>worden</b> (nu „geworden”!): <i>Der Fehler <b>ist</b> gestern <b>behoben worden</b>.</i></li></ul>` },
    { h: 'Cu verbe modale', html: `<p>Modal (conjugat) + participiu + <b>werden</b> (la final):</p>
<ul class="ex"><li>Das Passwort muss geändert werden. — Parola trebuie schimbată.</li><li>Der Termin kann nicht verschoben werden. — Programarea nu poate fi amânată.</li><li>Der Bericht soll bis Freitag geschickt werden. — Raportul trebuie trimis până vineri.</li><li>Die Schule wurde 2015 gebaut. — Școala a fost construită în 2015.</li></ul>` },
    { h: 'Pasivul de stare (sein)', html: `<p><b>sein + participiu</b> descrie rezultatul: <i>Die Tür <b>ist geöffnet</b>.</i> (e deschisă — stare) vs. <i>Die Tür <b>wird geöffnet</b>.</i> (e deschisă acum de cineva — proces).</p>` },
  ],
  exercises: [
    T('Der Fehler ___ gestern behoben. (Präteritum pasiv)', 'wurde'),
    T('Die Fenster ___ letzte Woche geputzt. (Präteritum, plural)', 'wurden'),
    T('Der Fehler ist gestern behoben ___.', 'worden'),
    T('Das Passwort muss geändert ___.', 'werden'),
    T('Der Termin kann nicht verschoben ___.', 'werden'),
    T('Die Schule ___ 2015 gebaut. (Präteritum)', 'wurde'),
    M('Perfekt pasiv corect:', ['Das Problem ist gelöst geworden.', 'Das Problem ist gelöst worden.', 'Das Problem hat gelöst worden.'], 'Das Problem ist gelöst worden.'),
    M('„Ușa e închisă” (stare):', ['Die Tür wird geschlossen.', 'Die Tür ist geschlossen.'], 'Die Tür ist geschlossen.'),
    O('Parola trebuie schimbată.', 'Das Passwort muss geändert werden.'),
    O('Raportul trebuie trimis până vineri.', 'Der Bericht soll bis Freitag geschickt werden.'),
    T('Tradu: Eroarea a fost găsită. (Präteritum)', ['Der Fehler wurde gefunden'], ''),
  ],
},
{
  id: 'b1-05', level: 'B1', title: 'Propoziții relative', sub: 'der Mann, der … · den … · dem …',
  sections: [
    { h: 'Pronumele relativ', html: `<p>Pronumele relativ are <b>genul și numărul</b> substantivului la care se referă, dar <b>cazul</b> din propoziția relativă. Verbul merge la <b>final</b>.</p>
<table><tr><th></th><th>m</th><th>f</th><th>n</th><th>pl</th></tr>
<tr><td>Nom</td><td>der</td><td>die</td><td>das</td><td>die</td></tr>
<tr><td>Akk</td><td>den</td><td>die</td><td>das</td><td>die</td></tr>
<tr><td>Dat</td><td>dem</td><td>der</td><td>dem</td><td><b>denen</b></td></tr>
<tr><td>Gen</td><td>dessen</td><td>deren</td><td>dessen</td><td>deren</td></tr></table>
<ul class="ex"><li>Das ist der Zug, der oft ausfällt. — Acesta e trenul care se anulează des. (Nom)</li><li>Das ist der Schrank, den wir gestern gekauft haben. — …pe care l-am cumpărat ieri. (Akk)</li><li>Das ist der Kollege, dem ich geholfen habe. — …căruia l-am ajutat. (Dat)</li><li>Die Kollegen, mit denen ich arbeite, sind nett. — Colegii cu care lucrez sunt de treabă.</li><li>Der Kunde, dessen Daten fehlen, ruft an. — Clientul ale cărui date lipsesc sună.</li></ul>` },
  ],
  exercises: [
    T('Das ist der Zug, ___ oft ausfällt.', 'der'),
    T('Das ist der Schrank, ___ wir gestern gekauft haben.', 'den'),
    T('Das ist die Kollegin, ___ mir hilft.', 'die'),
    T('Das ist der Kollege, ___ ich geholfen habe.', 'dem', 'helfen + dativ.'),
    T('Das ist das Projekt, ___ ich leite.', 'das'),
    T('Die Kollegen, mit ___ ich arbeite, sind nett.', 'denen'),
    T('Die Frau, mit ___ ich spreche, ist meine Chefin.', 'der'),
    T('Der Kunde, ___ Daten fehlen, ruft an.', 'dessen'),
    M('Das ist die Wohnung, ___ wir mieten.', ['der', 'die', 'den'], 'die'),
    M('Die Stühle, ___ im Keller stehen, sind alt.', ['der', 'die', 'denen'], 'die'),
    O('Acesta e trenul care se anulează des.', 'Das ist der Zug, der oft ausfällt.'),
    O('Colegii cu care lucrez sunt de treabă.', 'Die Kollegen, mit denen ich arbeite, sind nett.'),
  ],
},
{
  id: 'b1-06', level: 'B1', title: 'Relative cu prepoziție, wo și was', sub: 'mit dem · in der · alles, was … · wo …',
  sections: [
    { h: 'Prepoziție + pronume relativ', html: `<p>Prepoziția stă <b>înaintea</b> pronumelui relativ și decide cazul:</p>
<ul class="ex"><li>Das ist das Messer, mit dem wir das Brot schneiden. — E cuțitul cu care tăiem pâinea.</li><li>Die Firma, bei der ich arbeite, ist groß. — Firma la care lucrez e mare.</li><li>Das Problem, über das wir gesprochen haben, ist gelöst. — Problema despre care am vorbit e rezolvată.</li></ul>` },
    { h: 'was și wo', html: `<ul><li><b>was</b> după <i>alles, etwas, nichts, vieles, das</i> și după superlativ neutru: <i>Alles, <b>was</b> du brauchst, ist hier.</i> <i>Das ist das Beste, <b>was</b> ich gelesen habe.</i></li>
<li><b>wo</b> pentru locuri: <i>Die Stadt, <b>wo</b> ich wohne, … = in der ich wohne</i></li>
<li><b>wo(r)+prep.</b> după o propoziție întreagă / was: <i>Er hat angerufen, <b>worüber</b> ich mich gefreut habe.</i></li></ul>` },
  ],
  exercises: [
    T('Das ist das Tool, mit ___ wir überwachen. (das Tool)', 'dem'),
    T('Die Firma, bei ___ ich arbeite, ist groß.', 'der'),
    T('Das Problem, über ___ wir gesprochen haben, ist gelöst.', 'das'),
    T('Der Kollege, auf ___ ich warte, kommt nicht. (der Kollege)', 'den'),
    T('Alles, ___ du brauchst, ist hier.', 'was'),
    T('Ich habe nichts, ___ ich sagen kann.', 'was'),
    T('Die Stadt, ___ ich wohne, ist schön.', 'wo'),
    M('Das ist das Beste, ___ ich je gegessen habe.', ['das', 'was', 'dem'], 'was'),
    M('Der Stuhl, auf ___ du sitzt, ist kaputt.', ['den', 'dem', 'der'], 'dem', 'auf + Wo? → dativ.'),
    O('Firma la care lucrez e mare.', 'Die Firma, bei der ich arbeite, ist groß.'),
    O('Tot ce ai nevoie e aici.', 'Alles, was du brauchst, ist hier.'),
  ],
},
{
  id: 'b1-07', level: 'B1', title: 'Konjunktiv II la trecut', sub: 'Wenn ich das gewusst hätte, …',
  sections: [
    { h: 'Ireal în trecut', html: `<p><b>hätte / wäre</b> + participiu II. Exprimă ce s-ar fi întâmplat (dar nu s-a întâmplat), regrete și reproșuri.</p>
<ul class="ex"><li>Wenn ich das gewusst hätte, wäre ich früher gekommen. — Dacă aș fi știut, aș fi venit mai devreme.</li><li>Wir hätten eine Pause machen sollen. — Ar fi trebuit să facem o pauză.</li><li>Ohne deine Hilfe hätte ich das nicht geschafft. — Fără ajutorul tău n-aș fi reușit.</li><li>Fast wäre das Glas heruntergefallen. — Era să cadă paharul.</li></ul>
<div class="note">Cu modal: <b>hätte</b> + infinitiv + infinitiv modal: <i>Du hättest anrufen <b>können</b>.</i> (Ai fi putut suna.)</div>
<p>Și <b>als ob</b> (de parcă): <i>Er tut so, als ob er nichts wüsste.</i></p>` },
  ],
  exercises: [
    T('Wenn ich das gewusst ___, wäre ich gekommen.', 'hätte'),
    T('Wenn du angerufen hättest, ___ ich gekommen.', 'wäre'),
    T('Wir hätten eine Pause machen ___. (sollen)', 'sollen'),
    T('Ohne dich ___ ich das nicht geschafft.', 'hätte'),
    T('Fast ___ das Glas heruntergefallen.', 'wäre'),
    T('Du hättest mich anrufen ___. (können)', 'können'),
    M('„Dacă aș fi avut timp, aș fi venit.”', ['Wenn ich Zeit hatte, kam ich.', 'Wenn ich Zeit gehabt hätte, wäre ich gekommen.', 'Wenn ich Zeit hätte, komme ich.'], 'Wenn ich Zeit gehabt hätte, wäre ich gekommen.'),
    O('Ar fi trebuit să facem o pauză.', 'Wir hätten eine Pause machen sollen.'),
    O('Dacă aș fi știut, aș fi venit mai devreme.', 'Wenn ich das gewusst hätte, wäre ich früher gekommen.'),
    T('Tradu: Ai fi putut să mă suni.', ['Du hättest mich anrufen können'], ''),
  ],
},
{
  id: 'b1-08', level: 'B1', title: 'Conjuncții de timp și concesive', sub: 'obwohl, während, bevor, nachdem, seitdem, bis, sobald',
  sections: [
    { h: 'Subordonatoare (verbul la final)', html: `<table><tr><th>conj.</th><th>sens</th><th>exemplu</th></tr>
<tr><td>obwohl</td><td>deși</td><td>Obwohl er krank ist, arbeitet er.</td></tr>
<tr><td>während</td><td>în timp ce</td><td>Während das Essen kocht, trinke ich Kaffee.</td></tr>
<tr><td>bevor</td><td>înainte să</td><td>Bevor du das Haus verlässt, mach das Licht aus.</td></tr>
<tr><td>nachdem</td><td>după ce</td><td>Nachdem der Regen aufgehört hatte, gingen wir los.</td></tr>
<tr><td>seit(dem)</td><td>de când</td><td>Seitdem wir Patroni haben, gibt es keine Ausfälle.</td></tr>
<tr><td>bis</td><td>până când</td><td>Warte, bis das Essen fertig ist.</td></tr>
<tr><td>sobald</td><td>imediat ce</td><td>Ich rufe dich an, sobald ich fertig bin.</td></tr>
<tr><td>solange</td><td>atâta timp cât</td><td>Solange es regnet, bleiben wir zu Hause.</td></tr></table>
<div class="note"><b>obwohl</b> (conjuncție, verb final) = <b>trotzdem</b> (adverb, verb pe poz. 2): <i>Obwohl es regnet, gehe ich. = Es regnet, trotzdem gehe ich.</i><br><b>während</b> e și prepoziție cu genitiv: <i>während des Meetings</i>.</div>` },
  ],
  exercises: [
    M('___ er krank ist, arbeitet er.', ['Obwohl', 'Trotzdem', 'Weil'], 'Obwohl'),
    M('___ das Essen kocht, trinke ich Kaffee.', ['Während', 'Bevor', 'Bis'], 'Während'),
    M('___ du das Haus verlässt, mach das Licht aus.', ['Nachdem', 'Bevor', 'Seitdem'], 'Bevor'),
    M('Warte, ___ das Essen fertig ist.', ['bis', 'bevor', 'seit'], 'bis'),
    M('Ich rufe dich an, ___ ich fertig bin.', ['sobald', 'obwohl', 'während'], 'sobald'),
    M('___ wir Patroni haben, gibt es keine Ausfälle.', ['Seitdem', 'Nachdem', 'Solange'], 'Seitdem'),
    T('Es regnet, ___ gehe ich spazieren. (totuși)', 'trotzdem'),
    T('___ es regnet, gehe ich spazieren. (deși)', 'Obwohl'),
    O('Deși e bolnav, lucrează.', 'Obwohl er krank ist, arbeitet er.'),
    O('Te sun imediat ce sunt gata.', 'Ich rufe dich an, sobald ich fertig bin.'),
    O('Înainte să pleci din casă, stinge lumina.', 'Bevor du das Haus verlässt, mach das Licht aus.'),
  ],
},
{
  id: 'b1-09', level: 'B1', title: 'Scop: damit și um … zu', sub: 'ohne … zu · statt … zu',
  sections: [
    { h: 'um … zu și damit', html: `<ul><li><b>um … zu + infinitiv</b> — când subiectul e <b>același</b>: <i>Ich lerne Deutsch, <b>um</b> in Deutschland <b>zu</b> arbeiten.</i></li>
<li><b>damit</b> + verb final — când subiecții sunt <b>diferiți</b> (sau la pasiv): <i>Ich erkläre es langsam, <b>damit</b> du es verstehst.</i></li></ul>
<ul class="ex"><li>Wir fahren früh los, um Staus zu vermeiden. — Plecăm devreme ca să evităm ambuteiajele.</li><li>Ich schreibe eine Anleitung, damit die Kollegen das auch können. — Scriu un ghid, ca să poată și colegii.</li></ul>` },
    { h: 'ohne … zu, (an)statt … zu', html: `<ul class="ex"><li>Er ging, ohne ein Wort zu sagen. — A plecat fără să spună un cuvânt.</li><li>Statt zu arbeiten, spielt er am Handy. — În loc să lucreze, se joacă pe telefon.</li><li>Unterschreib nichts, ohne vorher den Vertrag zu lesen. — Nu semna nimic fără să citești înainte contractul.</li></ul>` },
  ],
  exercises: [
    M('Ich lerne Deutsch, ___ in Deutschland zu arbeiten.', ['um', 'damit', 'ohne'], 'um'),
    M('Ich erkläre es langsam, ___ du es verstehst.', ['um', 'damit', 'statt'], 'damit', 'Subiecți diferiți → damit.'),
    M('Er ging, ___ ein Wort zu sagen.', ['ohne', 'um', 'damit'], 'ohne'),
    M('___ zu arbeiten, spielt er am Handy.', ['Statt', 'Damit', 'Um'], 'Statt'),
    T('Wir fahren früh los, um Staus zu ___. (vermeiden)', 'vermeiden'),
    T('Ich spare Geld, ___ mir ein Auto zu kaufen.', 'um'),
    T('Ich schreibe eine Anleitung, ___ die Kollegen es auch können.', 'damit'),
    O('Plecăm devreme ca să evităm ambuteiajele.', 'Wir fahren früh los, um Staus zu vermeiden.'),
    O('Nu semna nimic fără să citești contractul.', 'Unterschreib nichts, ohne den Vertrag zu lesen.'),
    T('Tradu: Învăț ca să trec examenul.', ['Ich lerne, um die Prüfung zu bestehen'], ''),
  ],
},
{
  id: 'b1-10', level: 'B1', title: 'Conjuncții duble și je … desto', sub: 'entweder … oder · weder … noch · sowohl … als auch',
  sections: [
    { h: 'Perechi', html: `<table><tr><th>german</th><th>română</th><th>exemplu</th></tr>
<tr><td>entweder … oder</td><td>ori … ori</td><td>Entweder wir ziehen jetzt um, oder wir warten bis Mai.</td></tr>
<tr><td>weder … noch</td><td>nici … nici</td><td>Ich habe weder Zeit noch Lust.</td></tr>
<tr><td>sowohl … als auch</td><td>atât … cât și</td><td>Ich spreche sowohl mit Anna als auch mit Paul.</td></tr>
<tr><td>nicht nur … sondern auch</td><td>nu numai … ci și</td><td>Er spricht nicht nur Deutsch, sondern auch Englisch.</td></tr>
<tr><td>zwar … aber</td><td>ce-i drept … dar</td><td>Der Tisch ist zwar alt, aber stabil.</td></tr>
<tr><td>je … desto/umso</td><td>cu cât … cu atât</td><td>Je mehr ich übe, desto besser spreche ich.</td></tr></table>
<div class="note"><b>je</b> + comparativ … verb la final, <b>desto</b> + comparativ + verb imediat: <i>Je größer die Wohnung <b>ist</b>, desto teurer <b>ist</b> die Miete.</i></div>` },
  ],
  exercises: [
    T('Ich habe ___ Zeit noch Lust.', 'weder'),
    T('___ wir ziehen jetzt um, oder wir warten.', 'Entweder'),
    T('Ich spreche sowohl mit Anna ___ auch mit Paul.', 'als'),
    T('Er spricht nicht nur Deutsch, ___ auch Englisch.', 'sondern'),
    T('Der Tisch ist ___ alt, aber stabil.', 'zwar'),
    T('Je mehr ich übe, ___ besser spreche ich.', ['desto', 'umso']),
    M('Je größer die Wohnung ___, desto teurer ist die Miete.', ['ist', 'wird ist', 'ist sie'], 'ist'),
    O('Nu am nici timp, nici chef.', 'Ich habe weder Zeit noch Lust.'),
    O('Cu cât exersez mai mult, cu atât vorbesc mai bine.', 'Je mehr ich übe, desto besser spreche ich.'),
    T('Tradu: Atât eu cât și colegul meu lucrăm azi.', ['Sowohl ich als auch mein Kollege arbeiten heute'], ''),
  ],
},
];
