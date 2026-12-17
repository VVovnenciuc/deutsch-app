// Lecții de gramatică C1 (partea 1)
const T = (q, a, ex = '', hint = '') => ({ t: 'type', q, a: [].concat(a), ex, hint });
const M = (q, opts, a, ex = '') => ({ t: 'mc', q, opts, a: [a], ex });
const O = (q, a, ex = '') => ({ t: 'order', q, a: [].concat(a), ex });

export default [
{
  id: 'c1-01', level: 'C1', title: 'Stilul nominal în textele profesionale', sub: 'weil → wegen · wenn → bei · obwohl → trotz · indem → durch',
  sections: [
    { h: 'De ce stil nominal?', html: `<p>În rapoarte, e-mailuri oficiale, texte juridice și științifice, germana preferă <b>substantivele</b> în locul propozițiilor subordonate. Textul devine mai scurt și mai „oficial”. În vorbire, stilul verbal rămâne mai natural.</p>
<table><tr><th>stil verbal</th><th>stil nominal</th></tr>
<tr><td><b>weil</b> die Kosten steigen</td><td><b>wegen</b> der steigenden Kosten / <b>aufgrund</b> der …</td></tr>
<tr><td><b>wenn</b> das System ausfällt</td><td><b>bei</b> einem Ausfall des Systems</td></tr>
<tr><td><b>obwohl</b> es Kritik gab</td><td><b>trotz</b> der Kritik</td></tr>
<tr><td><b>nachdem</b> das Projekt abgeschlossen war</td><td><b>nach</b> Abschluss des Projekts</td></tr>
<tr><td><b>bevor</b> der Vertrag unterzeichnet wird</td><td><b>vor</b> der Unterzeichnung des Vertrags</td></tr>
<tr><td><b>während</b> die Daten migriert werden</td><td><b>während</b> der Migration der Daten</td></tr>
<tr><td><b>damit / um … zu</b> Kosten zu senken</td><td><b>zur</b> Senkung der Kosten</td></tr>
<tr><td><b>indem</b> man Prozesse automatisiert</td><td><b>durch</b> die Automatisierung von Prozessen</td></tr>
<tr><td><b>sobald</b> die Genehmigung vorliegt</td><td><b>nach</b> Vorliegen der Genehmigung</td></tr></table>` },
    { h: 'Cum transformi', html: `<ol><li>Verbul devine substantiv: <i>ausfallen → der Ausfall, prüfen → die Prüfung, abschließen → der Abschluss</i>.</li>
<li>Subiectul devine <b>genitiv</b> sau <b>durch</b> + acuzativ: <i>der Kunde beschwert sich → die Beschwerde <b>des Kunden</b></i>.</li>
<li>Complementul direct devine genitiv sau <b>von</b>: <i>Daten sichern → die Sicherung <b>der Daten</b></i>.</li>
<li>Adverbul devine adjectiv: <i>schnell reagieren → eine <b>schnelle</b> Reaktion</i>.</li></ol>
<div class="tip">Nu exagera: trei-patru substantive în genitiv la rând („die Prüfung der Einhaltung der Vorschriften der …”) fac textul greu de citit.</div>
<ul class="ex"><li>Bei Rückfragen stehe ich Ihnen gern zur Verfügung. — Pentru întrebări suplimentare vă stau la dispoziție.</li><li>Nach Rücksprache mit dem Team wurde die Migration verschoben. — După consultarea echipei, migrarea a fost amânată.</li><li>Zur Vermeidung von Datenverlust werden täglich Sicherungen erstellt. — Pentru evitarea pierderii de date se fac zilnic copii de siguranță.</li></ul>` },
  ],
  exercises: [
    M('Varianta nominală pentru „weil die Preise gestiegen sind”:', ['wegen der gestiegenen Preise', 'trotz der gestiegenen Preise', 'bei den gestiegenen Preisen'], 'wegen der gestiegenen Preise'),
    M('Varianta nominală pentru „wenn das System ausfällt”:', ['bei einem Ausfall des Systems', 'nach einem Ausfall des Systems', 'zum Ausfall des Systems'], 'bei einem Ausfall des Systems'),
    M('Varianta nominală pentru „obwohl die Kritik groß war”:', ['trotz der großen Kritik', 'wegen der großen Kritik', 'durch die große Kritik'], 'trotz der großen Kritik'),
    T('___ Abschluss des Projekts gab es ein Fest. (nachdem …)', 'Nach'),
    T('___ Senkung der Kosten werden Prozesse automatisiert. (um … zu)', 'Zur'),
    T('___ die Automatisierung sparen wir Zeit. (indem …)', 'Durch'),
    T('Vor der ___ des Vertrags prüft die Juristin alles. (unterzeichnen)', 'Unterzeichnung'),
    T('Die Beschwerde ___ Kunden wurde bearbeitet. (der Kunde, genitiv)', 'des'),
    M('Care e varianta verbală pentru „bei schlechtem Wetter”?', ['wenn das Wetter schlecht ist', 'weil das Wetter schlecht war', 'obwohl das Wetter schlecht ist'], 'wenn das Wetter schlecht ist'),
    O('Pentru întrebări suplimentare vă stau la dispoziție.', 'Bei Rückfragen stehe ich Ihnen gern zur Verfügung.'),
    O('După consultarea echipei, migrarea a fost amânată.', 'Nach Rücksprache mit dem Team wurde die Migration verschoben.'),
  ],
},
{
  id: 'c1-02', level: 'C1', title: 'Pasivul în textele științifice', sub: 'es wird angenommen · lassen sich · sein zu · -bar · gehören',
  sections: [
    { h: 'Pasivul impersonal și formulele științifice', html: `<p>Textele științifice evită „eu” și „noi”. Se folosește pasivul, adesea <b>fără subiect</b> sau cu <b>es</b> pe primul loc:</p>
<ul><li><i><b>Es wird angenommen</b>, dass …</i> — Se presupune că …</li>
<li><i><b>Es wurde festgestellt</b>, dass …</i> — S-a constatat că …</li>
<li><i>In der Studie <b>wurde untersucht</b>, ob …</i> — (fără es, când altceva e pe primul loc)</li>
<li><i><b>Es ist zu beachten</b>, dass …</i> — Trebuie avut în vedere că …</li></ul>
<div class="tip"><b>es</b> ocupă doar primul loc. Dacă altceva vine în față, <b>es</b> dispare: <i>Es wird hier gearbeitet → Hier wird gearbeitet.</i></div>` },
    { h: 'Alternative la pasiv (Passiversatz)', html: `<table><tr><th>formă</th><th>sens</th><th>exemplu</th></tr>
<tr><td><b>sich lassen</b> + inf.</td><td>se poate</td><td>Das Ergebnis <b>lässt sich</b> nicht <b>reproduzieren</b>.</td></tr>
<tr><td><b>sein + zu</b> + inf.</td><td>poate / trebuie</td><td>Die Daten <b>sind</b> sorgfältig <b>zu prüfen</b>.</td></tr>
<tr><td>adjectiv în <b>-bar / -lich</b></td><td>se poate</td><td>Der Effekt ist <b>messbar</b>. Das ist <b>verständlich</b>.</td></tr>
<tr><td><b>bleiben + zu</b></td><td>rămâne de</td><td>Es <b>bleibt abzuwarten</b>, ob …</td></tr>
<tr><td><b>gehören</b> + participiu</td><td>trebuie (colocvial)</td><td>Das <b>gehört verboten</b>.</td></tr>
<tr><td><b>man</b></td><td>activ neutru</td><td><b>Man</b> geht davon aus, dass …</td></tr></table>
<ul class="ex"><li>Es bleibt abzuwarten, ob sich die Ergebnisse bestätigen. — Rămâne de văzut dacă rezultatele se confirmă.</li><li>Die Hypothese lässt sich nicht widerlegen. — Ipoteza nu poate fi infirmată.</li></ul>` },
  ],
  exercises: [
    M('„S-a constatat că …”', ['Es wurde festgestellt, dass …', 'Es hat festgestellt, dass …', 'Man wurde festgestellt, dass …'], 'Es wurde festgestellt, dass …'),
    T('In der Studie ___ untersucht, ob Schlaf das Gedächtnis beeinflusst. (pasiv, Präteritum)', 'wurde'),
    T('Das Ergebnis lässt ___ nicht reproduzieren.', 'sich'),
    T('Die Daten sind sorgfältig ___ prüfen.', 'zu'),
    T('Es bleibt ___, ob die Methode funktioniert. (abwarten)', 'abzuwarten'),
    M('„Der Effekt kann gemessen werden.” = Der Effekt ist …', ['messbar', 'gemessen', 'zu messend'], 'messbar'),
    M('Care propoziție e corectă?', ['Hier wird intensiv geforscht.', 'Hier es wird intensiv geforscht.', 'Es hier wird intensiv geforscht.'], 'Hier wird intensiv geforscht.', 'es dispare când altceva ocupă primul loc.'),
    M('„Die Regeln müssen beachtet werden.” — alternativa:', ['Die Regeln sind zu beachten.', 'Die Regeln lassen zu beachten.', 'Die Regeln bleiben beachtet.'], 'Die Regeln sind zu beachten.'),
    T('___ geht davon aus, dass die Zahl weiter steigt. (activ neutru)', 'Man'),
    O('Ipoteza nu poate fi infirmată.', 'Die Hypothese lässt sich nicht widerlegen.'),
    O('Rămâne de văzut dacă rezultatele se confirmă.', 'Es bleibt abzuwarten, ob sich die Ergebnisse bestätigen.'),
  ],
},
{
  id: 'c1-03', level: 'C1', title: 'Conectori de contrast și restricție', sub: 'wohingegen · insofern (als) · je nachdem · zumal · es sei denn',
  sections: [
    { h: 'Conectori subordonatori (verbul la final)', html: `<table><tr><th>conector</th><th>sens</th><th>exemplu</th></tr>
<tr><td><b>wohingegen / während</b></td><td>pe când (contrast)</td><td>Die Städte wachsen, <b>wohingegen</b> die Dörfer schrumpfen.</td></tr>
<tr><td><b>insofern (als)</b></td><td>în măsura în care</td><td>Die Reform ist sinnvoll, <b>insofern als</b> sie Bürokratie abbaut.</td></tr>
<tr><td><b>je nachdem, ob/wie</b></td><td>în funcție de</td><td><b>Je nachdem, wie</b> das Wetter ist, fahren wir mit dem Rad.</td></tr>
<tr><td><b>zumal</b></td><td>mai ales că</td><td>Ich bleibe zu Hause, <b>zumal</b> ich erkältet bin.</td></tr>
<tr><td><b>sofern / soweit</b></td><td>cu condiția să / în măsura în care</td><td><b>Sofern</b> nichts dazwischenkommt, ziehen wir im Mai um.</td></tr>
<tr><td><b>ohne dass</b></td><td>fără ca</td><td>Er ging, <b>ohne dass</b> es jemand bemerkte.</td></tr>
<tr><td><b>anstatt dass</b></td><td>în loc ca</td><td><b>Anstatt dass</b> die Stadt investiert, wird gespart.</td></tr></table>` },
    { h: 'Conectori adverbiali (verbul pe locul 2) și „es sei denn”', html: `<ul><li><b>hingegen / dagegen</b>: <i>Anna liebt Berge, ihr Bruder <b>hingegen</b> mag das Meer.</i></li>
<li><b>allerdings</b> (restricție): <i>Das Hotel ist schön, <b>allerdings</b> etwas teuer.</i></li>
<li><b>immerhin</b> (măcar): <i>Wir haben verloren, aber <b>immerhin</b> ein Tor geschossen.</i></li>
<li><b>es sei denn</b> = decât dacă (urmat de propoziție principală!): <i>Wir fahren morgen, <b>es sei denn</b>, es regnet.</i></li></ul>
<div class="tip"><b>während</b> are două sensuri: temporal (în timp ce) și adversativ (pe când). Contextul decide.</div>` },
  ],
  exercises: [
    M('„Orașele cresc, pe când satele se micșorează.”', ['Die Städte wachsen, wohingegen die Dörfer schrumpfen.', 'Die Städte wachsen, zumal die Dörfer schrumpfen.', 'Die Städte wachsen, sofern die Dörfer schrumpfen.'], 'Die Städte wachsen, wohingegen die Dörfer schrumpfen.'),
    T('Ich bleibe zu Hause, ___ ich erkältet bin. (mai ales că)', 'zumal'),
    T('___ nichts dazwischenkommt, ziehen wir im Mai um. (cu condiția să)', 'Sofern'),
    T('Wir fahren morgen, es sei ___, es regnet.', 'denn'),
    M('După „es sei denn,” urmează …', ['o propoziție cu verbul pe locul 2', 'o propoziție cu verbul la final', 'un infinitiv cu zu'], 'o propoziție cu verbul pe locul 2'),
    T('Er ging, ohne ___ es jemand bemerkte.', 'dass'),
    T('Je ___, wie das Wetter ist, fahren wir mit dem Rad.', 'nachdem'),
    M('„Hotelul e frumos, ce-i drept puțin scump.”', ['Das Hotel ist schön, allerdings etwas teuer.', 'Das Hotel ist schön, zumal etwas teuer.', 'Das Hotel ist schön, insofern etwas teuer.'], 'Das Hotel ist schön, allerdings etwas teuer.'),
    T('Anna liebt Berge, ihr Bruder ___ mag das Meer. (în schimb, adverb)', ['hingegen', 'dagegen']),
    O('Reforma e utilă în măsura în care reduce birocrația.', 'Die Reform ist sinnvoll, insofern als sie Bürokratie abbaut.'),
    O('Am pierdut, dar măcar am dat un gol.', 'Wir haben verloren, aber immerhin ein Tor geschossen.'),
  ],
},
{
  id: 'c1-04', level: 'C1', title: 'Atributul participial extins (avansat)', sub: 'die zu lösenden Probleme · der von allen geschätzte Kollege',
  sections: [
    { h: 'Cum citești un atribut extins', html: `<p>În textele C1, între articol și substantiv pot sta multe cuvinte. Truc de citire: <b>găsește articolul, sari la substantiv, apoi citește ce e între ele de la dreapta spre stânga</b>.</p>
<p><i><b>die</b> seit Jahren kontinuierlich steigenden <b>Mieten</b></i> → die Mieten, <b>die</b> seit Jahren kontinuierlich <b>steigen</b></p>
<p><i><b>der</b> von allen Mitarbeitenden geschätzte <b>Chef</b></i> → der Chef, <b>der</b> von allen Mitarbeitenden <b>geschätzt wird</b></p>
<table><tr><th>formă</th><th>sens</th><th>echivalent</th></tr>
<tr><td>Partizip I (-end)</td><td>activ, simultan</td><td>die <b>wachsende</b> Nachfrage = die Nachfrage, die wächst</td></tr>
<tr><td>Partizip II</td><td>pasiv / încheiat</td><td>das <b>reparierte</b> Gerät = das Gerät, das repariert wurde</td></tr>
<tr><td><b>zu + Partizip I</b></td><td>trebuie / poate fi</td><td>die <b>zu lösenden</b> Probleme = die Probleme, die gelöst werden müssen</td></tr></table>` },
    { h: 'Exemple din presă și economie', html: `<ul class="ex"><li>Die bis Ende des Jahres umzusetzenden Maßnahmen sind ehrgeizig. — Măsurile care trebuie implementate până la sfârșitul anului sunt ambițioase.</li>
<li>Der im letzten Quartal deutlich gesunkene Umsatz beunruhigt die Aktionäre. — Cifra de afaceri, scăzută clar în ultimul trimestru, îi neliniștește pe acționari.</li>
<li>Die immer stärker werdende Konkurrenz aus Asien setzt die Branche unter Druck. — Concurența tot mai puternică din Asia pune presiune pe ramură.</li></ul>
<div class="tip">Terminația adjectivului se aplică participiului: <i>ein<b> wachsender</b> Markt, mit <b>steigenden</b> Kosten</i>.</div>` },
  ],
  exercises: [
    M('„die zu lösenden Probleme” înseamnă:', ['problemele care trebuie rezolvate', 'problemele rezolvate', 'problemele care se rezolvă singure'], 'problemele care trebuie rezolvate'),
    M('„der von allen geschätzte Kollege” =', ['der Kollege, der von allen geschätzt wird', 'der Kollege, der alle schätzt', 'der Kollege, der geschätzt hat'], 'der Kollege, der von allen geschätzt wird'),
    T('die Nachfrage, die wächst = die ___ Nachfrage', 'wachsende'),
    T('das Gerät, das repariert wurde = das ___ Gerät', 'reparierte'),
    T('die Maßnahmen, die umgesetzt werden müssen = die ___ Maßnahmen', 'umzusetzenden'),
    T('ein Markt, der wächst = ein ___ Markt', 'wachsender'),
    M('Care e substantivul principal în „die seit Jahren kontinuierlich steigenden Mieten”?', ['Mieten', 'Jahren', 'steigenden'], 'Mieten'),
    T('mit Kosten, die steigen = mit ___ Kosten', 'steigenden'),
    M('„der im letzten Quartal gesunkene Umsatz” =', ['der Umsatz, der im letzten Quartal gesunken ist', 'der Umsatz, der im letzten Quartal sinken wird', 'der Umsatz, der sinken muss'], 'der Umsatz, der im letzten Quartal gesunken ist'),
    O('Concurența tot mai puternică pune presiune pe ramură.', 'Die immer stärker werdende Konkurrenz setzt die Branche unter Druck.'),
  ],
},
{
  id: 'c1-05', level: 'C1', title: 'Konjunktiv I în presă', sub: 'Er erklärte, man habe … · verbe introductive · trecerea la Konjunktiv II',
  sections: [
    { h: 'De ce Konjunktiv I', html: `<p>Jurnaliștii redau ce au spus alții fără să-și asume adevărul afirmației. <b>Konjunktiv I</b> semnalează: „așa a spus el/ea”.</p>
<table><tr><th>timp</th><th>formă</th><th>exemplu</th></tr>
<tr><td>prezent</td><td>rădăcină + -e</td><td>Sie sagt, sie <b>habe</b> keine Zeit. Er sagt, er <b>sei</b> krank.</td></tr>
<tr><td>trecut</td><td>habe/sei + participiu</td><td>Er erklärte, er <b>habe</b> nichts davon <b>gewusst</b>.</td></tr>
<tr><td>viitor</td><td>werde + infinitiv</td><td>Die Ministerin kündigte an, sie <b>werde</b> zurück<b>treten</b>.</td></tr>
<tr><td>imperativ</td><td>solle / möge</td><td>Er forderte, man <b>solle</b> sofort handeln.</td></tr></table>
<div class="tip">Dacă Konjunktiv I e identic cu indicativul (mai ales la plural: <i>sie haben</i>), treci la <b>Konjunktiv II</b>: <i>Die Forscher sagen, sie <b>hätten</b> neue Daten.</i></div>` },
    { h: 'Verbe introductive (Redeeinleitung)', html: `<p>Alegerea verbului arată atitudinea: <b>behaupten</b> (a pretinde – distanță), <b>betonen</b> (a sublinia), <b>einräumen</b> (a admite), <b>bestreiten</b> (a contesta), <b>versichern</b> (a asigura), <b>warnen</b> (a avertiza), <b>ankündigen</b> (a anunța), <b>zurückweisen</b> (a respinge).</p>
<p>Alte forme: <i><b>Laut</b> Polizei / Der Polizei <b>zufolge</b> / <b>Nach Angaben</b> der Polizei <b>sollen</b> drei Personen verletzt worden sein.</i></p>
<ul class="ex"><li>Der Sprecher bestritt, dass es Probleme gegeben habe. — Purtătorul de cuvânt a contestat că ar fi existat probleme.</li><li>Die Firma räumte ein, Fehler gemacht zu haben. — Firma a admis că a făcut greșeli.</li></ul>` },
  ],
  exercises: [
    T('Er sagt, er ___ krank. (sein, Konj. I)', 'sei'),
    T('Sie sagt, sie ___ keine Zeit. (haben, Konj. I)', 'habe'),
    T('Er erklärte, er habe nichts davon ___. (wissen)', 'gewusst'),
    T('Die Ministerin kündigte an, sie ___ zurücktreten. (viitor, Konj. I)', 'werde'),
    T('Die Forscher sagen, sie ___ neue Daten. (haben – Konj. I = indicativ!)', 'hätten'),
    T('Er forderte, man ___ sofort handeln. (imperativ indirect)', 'solle'),
    M('Ce verb exprimă distanța jurnalistului față de afirmație?', ['behaupten', 'betonen', 'erklären'], 'behaupten'),
    M('„a admite (o greșeală)” =', ['einräumen', 'bestreiten', 'zurückweisen'], 'einräumen'),
    M('„Nach Angaben der Polizei ___ drei Personen verletzt worden sein.”', ['sollen', 'wollen', 'müssen'], 'sollen'),
    T('Der Sprecher bestritt, dass es Probleme gegeben ___.', 'habe'),
    O('Firma a admis că a făcut greșeli.', 'Die Firma räumte ein, Fehler gemacht zu haben.'),
  ],
},
{
  id: 'c1-06', level: 'C1', title: 'Infinitivul dublu', sub: 'hat kommen müssen · hätte anrufen sollen · dass er hat warten müssen',
  sections: [
    { h: 'Perfectul modalelor cu alt verb', html: `<p>Când un modal (sau <b>lassen, sehen, hören, helfen</b>) are un alt verb, la Perfekt <b>nu</b> se folosește <i>gekonnt/gemusst</i>, ci <b>infinitivul</b> modalului:</p>
<ul><li>Ich habe arbeiten <b>müssen</b>. (nu: <s>gemusst</s>)</li>
<li>Sie hat nicht kommen <b>können</b>.</li>
<li>Wir haben das Auto reparieren <b>lassen</b>.</li></ul>
<p>Fără alt verb, participiul e normal: <i>Ich habe das nicht <b>gewollt</b>.</i></p>
<p>Extrem de frecvent la <b>Konjunktiv II trecut</b> (reproșuri, regrete):</p>
<ul class="ex"><li>Du hättest früher anrufen sollen. — Ar fi trebuit să suni mai devreme.</li><li>Das hätte nicht passieren dürfen. — Asta n-ar fi trebuit să se întâmple.</li><li>Wir hätten das Problem vermeiden können. — Am fi putut evita problema.</li></ul>` },
    { h: 'Ordinea în subordonată', html: `<p>În subordonată, auxiliarul <b>haben / werden</b> NU merge la final, ci <b>înaintea celor două infinitive</b>:</p>
<p><i>Ich weiß, dass er lange <b>hat</b> warten müssen.</i><br><i>Es ist schade, dass wir nicht <b>haben</b> kommen können.</i><br><i>Ich glaube, dass sie das <b>hätte</b> wissen müssen.</i><br><i>…, weil er morgen <b>wird</b> arbeiten müssen.</i></p>
<div class="tip">În vorbirea de zi cu zi mulți evită construcția și folosesc Präteritum: <i>…, dass er lange warten <b>musste</b>.</i> E perfect corect.</div>` },
  ],
  exercises: [
    M('„Am fost nevoit să lucrez.” (Perfekt)', ['Ich habe arbeiten müssen.', 'Ich habe arbeiten gemusst.', 'Ich habe gemusst arbeiten.'], 'Ich habe arbeiten müssen.'),
    T('Sie hat nicht kommen ___. (können)', 'können'),
    T('Wir haben das Auto reparieren ___. (lassen)', 'lassen'),
    T('Ich habe das nicht ___. (wollen, fără alt verb)', 'gewollt'),
    T('Du ___ früher anrufen sollen. (reproș, Konj. II)', 'hättest'),
    T('Das hätte nicht passieren ___. (dürfen)', 'dürfen'),
    M('Ordinea corectă în subordonată:', ['…, dass er lange hat warten müssen.', '…, dass er lange warten müssen hat.', '…, dass er hat lange warten müssen.'], '…, dass er lange hat warten müssen.'),
    M('Alternativa simplă pentru „…, dass er lange hat warten müssen”:', ['…, dass er lange warten musste.', '…, dass er lange warten müsste.', '…, dass er lange gewartet musste.'], '…, dass er lange warten musste.'),
    O('Am fi putut evita problema.', 'Wir hätten das Problem vermeiden können.'),
    O('Păcat că n-am putut veni.', 'Es ist schade, dass wir nicht haben kommen können.'),
  ],
},
{
  id: 'c1-07', level: 'C1', title: 'Condiții fără „wenn”', sub: 'Sollte es regnen, … · Fällt der Strom aus, … · vorausgesetzt · im Falle',
  sections: [
    { h: 'Inversiunea: verbul pe primul loc', html: `<p>În scris și în stil elegant, <b>wenn</b> poate lipsi: verbul conjugat trece pe <b>primul loc</b>, iar propoziția principală începe adesea cu <b>so</b> sau <b>dann</b>:</p>
<ul><li><i><b>Fällt</b> der Strom aus, (so) springt das Notstromaggregat an.</i> = Wenn der Strom ausfällt, …</li>
<li><i><b>Sollte</b> es morgen regnen, verschieben wir das Fest.</i> — Dacă cumva plouă mâine…</li>
<li><i><b>Hätte</b> ich das gewusst, wäre ich gekommen.</i> = Wenn ich das gewusst hätte, …</li>
<li><i><b>Sollten</b> Sie Fragen haben, wenden Sie sich bitte an uns.</i> — formula clasică din e-mailuri.</li></ul>` },
    { h: 'Alte forme de condiție', html: `<table><tr><th>formă</th><th>exemplu</th></tr>
<tr><td><b>falls</b></td><td><b>Falls</b> du Hilfe brauchst, ruf mich an.</td></tr>
<tr><td><b>vorausgesetzt (, dass)</b></td><td>Wir schaffen das, <b>vorausgesetzt</b>, alle machen mit.</td></tr>
<tr><td><b>angenommen (, dass)</b></td><td><b>Angenommen</b>, du gewinnst im Lotto – was machst du?</td></tr>
<tr><td><b>im Falle</b> + genitiv / <b>bei</b></td><td><b>Im Falle</b> eines Brandes den Aufzug nicht benutzen.</td></tr>
<tr><td><b>unter der Bedingung, dass</b></td><td>Sie stimmt zu, <b>unter der Bedingung, dass</b> sie mitentscheiden darf.</td></tr>
<tr><td><b>ohne</b> + acuzativ</td><td><b>Ohne</b> deine Hilfe hätte ich es nicht geschafft.</td></tr></table>` },
  ],
  exercises: [
    M('Varianta fără wenn pentru „Wenn der Strom ausfällt, …”:', ['Fällt der Strom aus, …', 'Der Strom fällt aus, …', 'Ausfällt der Strom, …'], 'Fällt der Strom aus, …'),
    T('___ Sie Fragen haben, wenden Sie sich bitte an uns. (formula din e-mail)', 'Sollten'),
    T('___ ich das gewusst, wäre ich gekommen.', 'Hätte'),
    T('___ es morgen regnen, verschieben wir das Fest.', 'Sollte'),
    T('Wir schaffen das, ___, alle machen mit. (cu condiția)', 'vorausgesetzt'),
    T('___, du gewinnst im Lotto – was machst du? (să presupunem)', 'Angenommen'),
    M('„În caz de incendiu …”', ['Im Falle eines Brandes …', 'Im Falle einem Brand …', 'Falls eines Brandes …'], 'Im Falle eines Brandes …'),
    T('___ deine Hilfe hätte ich es nicht geschafft.', 'Ohne'),
    M('Ce cuvânt începe adesea principala după o condiție inversată?', ['so', 'dass', 'ob'], 'so'),
    O('Dacă cumva plouă mâine, amânăm sărbătoarea.', 'Sollte es morgen regnen, verschieben wir das Fest.'),
  ],
},
{
  id: 'c1-08', level: 'C1', title: 'Prepoziții formale (registru juridic și administrativ)', sub: 'zufolge · gemäß · entgegen · mangels · zwecks · seitens · infolge',
  sections: [
    { h: 'Prepoziții cu genitiv', html: `<table><tr><th>prepoziție</th><th>sens</th><th>exemplu</th></tr>
<tr><td><b>infolge</b></td><td>în urma</td><td><b>Infolge</b> des Unwetters fiel der Strom aus.</td></tr>
<tr><td><b>mangels</b></td><td>din lipsă de</td><td>Das Verfahren wurde <b>mangels</b> Beweisen eingestellt.</td></tr>
<tr><td><b>zwecks</b></td><td>în scopul</td><td><b>zwecks</b> Überprüfung Ihrer Angaben</td></tr>
<tr><td><b>seitens</b></td><td>din partea</td><td><b>Seitens</b> der Verwaltung gab es keine Einwände.</td></tr>
<tr><td><b>hinsichtlich / bezüglich</b></td><td>referitor la</td><td><b>Hinsichtlich</b> Ihrer Anfrage teilen wir mit, …</td></tr>
<tr><td><b>ungeachtet</b></td><td>în ciuda</td><td><b>Ungeachtet</b> der Proteste wurde gebaut.</td></tr>
<tr><td><b>anlässlich</b></td><td>cu ocazia</td><td><b>anlässlich</b> des 50. Jubiläums</td></tr>
<tr><td><b>kraft</b></td><td>în virtutea</td><td><b>kraft</b> seines Amtes</td></tr></table>
<div class="tip">La substantive fără articol la plural, genitivul nu se vede → se folosește dativul: <i>mangels Beweis<b>en</b></i>.</div>` },
    { h: 'Prepoziții cu dativ', html: `<ul><li><b>gemäß</b> (conform): <i><b>Gemäß</b> § 5 der Hausordnung …</i> / <i>den Vorschriften <b>gemäß</b></i></li>
<li><b>zufolge</b> (potrivit) — <b>după</b> substantiv: <i>Dem Bericht <b>zufolge</b> …</i></li>
<li><b>entgegen</b> (contrar): <i><b>Entgegen</b> allen Erwartungen …</i></li>
<li><b>entsprechend</b> (corespunzător): <i>Ihrem Wunsch <b>entsprechend</b> …</i></li>
<li><b>samt</b> (cu tot cu): <i>das Haus <b>samt</b> Garten</i></li></ul>
<ul class="ex"><li>Dem Bericht zufolge ist die Arbeitslosigkeit gesunken. — Potrivit raportului, șomajul a scăzut.</li><li>Infolge des Unwetters fiel der Strom aus. — În urma furtunii s-a întrerupt curentul.</li></ul>` },
  ],
  exercises: [
    T('___ des Unwetters fiel der Strom aus. (în urma)', 'Infolge'),
    T('Das Verfahren wurde ___ Beweisen eingestellt. (din lipsă de)', 'mangels'),
    T('Dem Bericht ___ ist die Arbeitslosigkeit gesunken. (potrivit)', 'zufolge'),
    T('___ allen Erwartungen gewann die Mannschaft. (contrar)', 'Entgegen'),
    T('___ der Verwaltung gab es keine Einwände. (din partea)', 'Seitens'),
    M('„cu ocazia aniversării de 50 de ani”', ['anlässlich des 50. Jubiläums', 'anlässlich dem 50. Jubiläum', 'zwecks des 50. Jubiläums'], 'anlässlich des 50. Jubiläums'),
    M('Unde stă „zufolge”?', ['după substantiv', 'înainte de substantiv', 'la finalul propoziției'], 'după substantiv'),
    M('„Gemäß” cere cazul …', ['dativ', 'genitiv', 'acuzativ'], 'dativ'),
    T('___ der Proteste wurde gebaut. (în ciuda, formal)', 'Ungeachtet'),
    T('Wir verkaufen das Haus ___ Garten. (cu tot cu)', 'samt'),
    O('Potrivit raportului, șomajul a scăzut.', 'Dem Bericht zufolge ist die Arbeitslosigkeit gesunken.'),
  ],
},
];
