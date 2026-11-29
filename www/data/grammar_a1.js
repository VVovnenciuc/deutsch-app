// Lecții de gramatică A1 (partea 1)
const T = (q, a, ex = '', hint = '') => ({ t: 'type', q, a: [].concat(a), ex, hint });
const M = (q, opts, a, ex = '') => ({ t: 'mc', q, opts, a: [a], ex });
const O = (q, a, ex = '') => ({ t: 'order', q, a: [].concat(a), ex });

export default [
{
  id: 'a1-01', level: 'A1', title: 'Pronunția și alfabetul', sub: 'ä ö ü ß, ei/ie, ch, sch, z, w, v',
  sections: [
    { h: 'Cum citim în germană', html: `<p>Germana se citește aproape cum se scrie, dar câteva grupuri de litere diferă de română. Atinge exemplele ca să le auzi.</p>
<table><tr><th>Scris</th><th>Se citește</th><th>Exemplu</th></tr>
<tr><td>ei</td><td>ai</td><td>mein, drei, Bein</td></tr>
<tr><td>ie</td><td>i lung</td><td>Liebe, vier, Bier</td></tr>
<tr><td>eu / äu</td><td>oi</td><td>neu, heute, Häuser</td></tr>
<tr><td>sch</td><td>ș</td><td>Schule, schön</td></tr>
<tr><td>sp / st (la început)</td><td>șp / șt</td><td>sprechen, Straße</td></tr>
<tr><td>ch</td><td>h moale (după e, i) / h aspru (după a, o, u)</td><td>ich, Milch / Buch, acht</td></tr>
<tr><td>z</td><td>ț</td><td>Zeit, zehn</td></tr>
<tr><td>w</td><td>v</td><td>Wasser, wie</td></tr>
<tr><td>v</td><td>f (de obicei)</td><td>Vater, viel</td></tr>
<tr><td>j</td><td>i</td><td>ja, Jahr</td></tr>
<tr><td>h după vocală</td><td>nu se citește, lungește vocala</td><td>gehen, Uhr</td></tr>
<tr><td>s înainte de vocală</td><td>z</td><td>Sonne, sieben</td></tr>
<tr><td>ß</td><td>s (dublu)</td><td>Straße, heißen</td></tr>
</table>` },
    { h: 'Umlaut: ä, ö, ü', html: `<ul>
<li><b>ä</b> ≈ e deschis: <i>Käse, Mädchen</i></li>
<li><b>ö</b> ≈ e cu buzele rotunjite (ca „eu” francez): <i>schön, hören</i></li>
<li><b>ü</b> ≈ i cu buzele rotunjite (ca „u” francez): <i>Tür, müde</i></li></ul>
<div class="tip">Pe tastatură, dacă nu ai umlaut, poți scrie ae / oe / ue / ss — aplicația îți arată butoane cu ä ö ü ß sub fiecare câmp.</div>
<ul class="ex"><li>Guten Morgen! — Bună dimineața!</li><li>Ich heiße Victor. — Mă numesc Victor.</li><li>Schön, dich zu sehen. — Mă bucur să te văd.</li><li>Die Straße ist lang. — Strada e lungă.</li></ul>` },
    { h: 'Litere mari', html: `<p><b>Toate substantivele se scriu cu literă mare</b>, nu doar numele proprii: <i>der Tisch, die Datenbank, das Wasser</i>. Și pronumele de politețe <b>Sie</b> (dumneavoastră) se scrie mereu cu S mare.</p>` },
  ],
  exercises: [
    M('Cum se citește „ei” în <b>mein</b>?', ['ai', 'ei', 'i'], 'ai', '„ei” se citește mereu „ai”: mein, drei, Zeit.'),
    M('Cum se citește „ie” în <b>vier</b>?', ['i lung', 'ie', 'ai'], 'i lung', '„ie” = i lung: vier, Liebe, sie.'),
    M('Cum se citește „sch” în <b>Schule</b>?', ['ș', 'sc', 'sh'], 'ș', 'sch = ș.'),
    M('Cum se citește „z” în <b>Zeit</b>?', ['ț', 'z', 's'], 'ț', 'z = ț: zehn, Zeit, Zug.'),
    M('Cum se citește „w” în <b>Wasser</b>?', ['v', 'u', 'w'], 'v', 'w = v.'),
    M('Cum se citește „eu” în <b>heute</b>?', ['oi', 'eu', 'e-u'], 'oi', 'eu / äu = oi.'),
    M('Cum se citește „st” în <b>Straße</b>?', ['șt', 'st', 'ț'], 'șt', 'sp/st la începutul cuvântului = șp/șt.'),
    M('Care cuvânt se scrie corect?', ['der Tisch', 'der tisch', 'Der tisch'], 'der Tisch', 'Substantivele se scriu cu majusculă; articolul nu (în mijlocul propoziției).'),
    T('Scrie cu ß: Str___e (stradă)', 'Straße', 'După vocală lungă sau diftong se scrie ß: Straße, heißen, groß.'),
    T('Scrie cu umlaut: sch_n (frumos)', 'schön', 'ö = o cu două puncte.'),
    T('Scrie cu umlaut: T_r (ușă)', 'Tür', 'ü: Tür, müde, für.'),
    M('În <b>gehen</b>, litera h…', ['nu se citește, lungește vocala', 'se citește ca h', 'se citește ca ș'], 'nu se citește, lungește vocala'),
  ],
},
{
  id: 'a1-02', level: 'A1', title: 'Prezentarea: pronume și „sein”', sub: 'ich, du, er… · ich bin, du bist',
  sections: [
    { h: 'Pronumele personale', html: `<table><tr><th>germană</th><th>română</th></tr>
<tr><td>ich</td><td>eu</td></tr><tr><td>du</td><td>tu (informal)</td></tr>
<tr><td>er / sie / es</td><td>el / ea / el, ea (neutru)</td></tr>
<tr><td>wir</td><td>noi</td></tr><tr><td>ihr</td><td>voi</td></tr>
<tr><td>sie</td><td>ei / ele</td></tr><tr><td><b>Sie</b></td><td>dumneavoastră (politețe, sg. și pl.)</td></tr></table>
<div class="note"><b>du</b> = cu prieteni, familie, colegi (în IT se folosește des). <b>Sie</b> = cu necunoscuți, la oficii, la interviu. <b>Sie</b> se conjugă ca „sie” (ei).</div>` },
    { h: 'Verbul sein (a fi)', html: `<table><tr><td>ich <b>bin</b></td><td>wir <b>sind</b></td></tr>
<tr><td>du <b>bist</b></td><td>ihr <b>seid</b></td></tr>
<tr><td>er/sie/es <b>ist</b></td><td>sie/Sie <b>sind</b></td></tr></table>
<ul class="ex"><li>Ich bin Victor. — Eu sunt Victor.</li><li>Ich bin Datenbankadministrator. — Sunt administrator de baze de date.</li><li>Bist du müde? — Ești obosit?</li><li>Wir sind aus Moldau. — Suntem din Moldova.</li><li>Sind Sie Herr Müller? — Sunteți domnul Müller?</li></ul>
<div class="tip">La profesii nu se pune articol: <i>Ich bin Ingenieur.</i> (Sunt inginer.)</div>` },
    { h: 'Fraze de prezentare', html: `<ul class="ex"><li>Wie heißt du? — Cum te numești?</li><li>Wie heißen Sie? — Cum vă numiți?</li><li>Ich heiße Victor. — Mă numesc Victor.</li><li>Woher kommst du? — De unde ești?</li><li>Ich komme aus Moldau. — Sunt din Moldova.</li><li>Wo wohnst du? — Unde locuiești?</li><li>Ich wohne in Iași. — Locuiesc în Iași.</li><li>Wie geht es Ihnen? — Ce mai faceți?</li><li>Danke, gut. Und Ihnen? — Mulțumesc, bine. Și dumneavoastră?</li></ul>` },
  ],
  exercises: [
    T('Ich ___ Victor.', 'bin', 'ich bin'),
    T('Du ___ sehr nett.', 'bist', 'du bist'),
    T('Er ___ Ingenieur.', 'ist', 'er/sie/es ist'),
    T('Wir ___ aus Rumänien.', 'sind', 'wir sind'),
    T('Ihr ___ heute müde.', 'seid', 'ihr seid (nu „seit”!)'),
    T('___ Sie Frau Schmidt?', 'Sind', 'Sie (politețe) → sind. Verbul e primul în întrebările Da/Nu.'),
    M('Vorbești cu un necunoscut la bancă. Folosești:', ['du', 'Sie', 'ihr'], 'Sie'),
    M('„ea” în germană:', ['er', 'sie', 'es'], 'sie'),
    M('„voi” în germană:', ['wir', 'ihr', 'Sie'], 'ihr'),
    T('Tradu: Sunt din Moldova.', ['Ich komme aus Moldau', 'Ich bin aus Moldau', 'Ich komme aus Moldawien', 'Ich bin aus Moldawien'], 'kommen aus / sein aus + țara.'),
    T('Tradu: Mă numesc Victor.', ['Ich heiße Victor', 'Mein Name ist Victor'], 'heißen = a se numi.'),
    O('Unde locuiești?', 'Wo wohnst du?', 'Întrebare cu cuvânt interogativ: W-cuvânt + verb + subiect.'),
    O('Sunt administrator de baze de date.', 'Ich bin Datenbankadministrator.', 'Fără articol la profesii.'),
  ],
},
{
  id: 'a1-03', level: 'A1', title: 'Verbele la prezent', sub: 'terminațiile -e, -st, -t, -en, -t, -en',
  sections: [
    { h: 'Terminațiile', html: `<p>Infinitivul se termină în <b>-en</b> (wohnen, lernen) sau <b>-n</b> (sammeln). Rădăcina = infinitiv fără -en: <i>wohn-</i>. La rădăcină adaugi:</p>
<table><tr><th></th><th>terminație</th><th>wohnen</th><th>lernen</th></tr>
<tr><td>ich</td><td>-e</td><td>wohne</td><td>lerne</td></tr>
<tr><td>du</td><td>-st</td><td>wohnst</td><td>lernst</td></tr>
<tr><td>er/sie/es</td><td>-t</td><td>wohnt</td><td>lernt</td></tr>
<tr><td>wir</td><td>-en</td><td>wohnen</td><td>lernen</td></tr>
<tr><td>ihr</td><td>-t</td><td>wohnt</td><td>lernt</td></tr>
<tr><td>sie/Sie</td><td>-en</td><td>wohnen</td><td>lernen</td></tr></table>
<div class="tip">Truc: forma pentru <b>wir</b> și <b>sie/Sie</b> e mereu identică cu infinitivul (excepție: sein → sind).</div>` },
    { h: 'Cazuri speciale', html: `<p><b>Rădăcina în -t, -d, -n după consoană</b> → se adaugă un <b>-e-</b>: du arbeit<b>e</b>st, er arbeit<b>e</b>t, er find<b>e</b>t, er öffn<b>e</b>t.</p>
<p><b>Rădăcina în -s, -ß, -z</b> → la du doar <b>-t</b>: du heißt, du tanzt, du reist.</p>
<ul class="ex"><li>Ich arbeite in der IT. — Lucrez în IT.</li><li>Arbeitest du heute? — Lucrezi azi?</li><li>Sie lernt Deutsch. — Ea învață germana.</li><li>Wir kommen aus Bălți. — Venim din Bălți.</li><li>Wie heißt du? — Cum te numești?</li></ul>` },
    { h: 'Prezentul = și viitor', html: `<p>Prezentul german se folosește și pentru viitorul apropiat: <i>Morgen arbeite ich.</i> = Mâine lucrez. Nu există forme continue: <i>ich lerne</i> = învăț / învăț acum.</p>` },
  ],
  exercises: [
    T('Ich ___ in Iași. (wohnen)', 'wohne'),
    T('Du ___ Deutsch. (lernen)', 'lernst'),
    T('Er ___ aus Moldau. (kommen)', 'kommt'),
    T('Wir ___ Fußball. (spielen)', 'spielen'),
    T('Ihr ___ viel. (fragen)', 'fragt'),
    T('Sie ___ Kaffee. (trinken) — ei', 'trinken'),
    T('Du ___ heute? (arbeiten)', 'arbeitest', 'Rădăcina în -t → du arbeitest.'),
    T('Er ___ am Wochenende. (arbeiten)', 'arbeitet', 'er arbeitet.'),
    T('Wie ___ du? (heißen)', 'heißt', 'Rădăcina în -ß → du heißt.'),
    T('Sie ___ den Fehler. (finden) — ea', 'findet', 'Rădăcina în -d → er/sie findet.'),
    T('Ich ___ Musik. (hören)', 'höre'),
    M('Alege forma corectă: „Ihr ___ in Berlin.”', ['wohnen', 'wohnt', 'wohnst'], 'wohnt', 'ihr → -t.'),
    T('Tradu: Lucrez ca DBA.', ['Ich arbeite als DBA'], 'arbeiten als = a lucra ca.'),
    O('Învățăm germana.', 'Wir lernen Deutsch.'),
  ],
},
{
  id: 'a1-04', level: 'A1', title: '„haben” și numerele', sub: 'ich habe · 0–1000',
  sections: [
    { h: 'Verbul haben (a avea)', html: `<table><tr><td>ich <b>habe</b></td><td>wir <b>haben</b></td></tr>
<tr><td>du <b>hast</b></td><td>ihr <b>habt</b></td></tr>
<tr><td>er/sie/es <b>hat</b></td><td>sie/Sie <b>haben</b></td></tr></table>
<ul class="ex"><li>Ich habe Zeit. — Am timp.</li><li>Hast du Hunger? — Ți-e foame?</li><li>Er hat ein Auto. — El are o mașină.</li><li>Wir haben ein Problem. — Avem o problemă.</li></ul>
<div class="tip">„Mi-e foame / sete” = <i>Ich habe Hunger / Durst.</i> „Am 30 de ani” = <i>Ich <b>bin</b> 30 (Jahre alt).</i></div>` },
    { h: 'Numerele 0–20', html: `<p>0 null · 1 eins · 2 zwei · 3 drei · 4 vier · 5 fünf · 6 sechs · 7 sieben · 8 acht · 9 neun · 10 zehn · 11 elf · 12 zwölf · 13 dreizehn · 14 vierzehn · 15 fünfzehn · 16 sechzehn · 17 siebzehn · 18 achtzehn · 19 neunzehn · 20 zwanzig</p>` },
    { h: 'Zecile și numerele mari', html: `<p>30 dreißig · 40 vierzig · 50 fünfzig · 60 sechzig · 70 siebzig · 80 achtzig · 90 neunzig · 100 (ein)hundert · 1000 (ein)tausend</p>
<div class="note"><b>Atenție:</b> unitățile vin înaintea zecilor, legate cu <b>und</b>: 21 = <b>einundzwanzig</b> (unu-și-douăzeci), 47 = siebenundvierzig, 99 = neunundneunzig.<br>Numerele se scriu într-un singur cuvânt: 345 = dreihundertfünfundvierzig.</div>
<ul class="ex"><li>Wie alt bist du? — Câți ani ai?</li><li>Ich bin vierzig Jahre alt. — Am patruzeci de ani.</li><li>Das kostet zweiunddreißig Euro. — Costă treizeci și doi de euro.</li><li>Meine Telefonnummer ist null sieben eins … — Numărul meu de telefon este…</li></ul>` },
  ],
  exercises: [
    T('Ich ___ keine Zeit.', 'habe'),
    T('___ du Hunger?', 'Hast'),
    T('Sie ___ zwei Kinder. — ea', 'hat'),
    T('Wir ___ ein Meeting.', 'haben'),
    T('Ihr ___ ein Problem.', 'habt'),
    M('„Am 35 de ani.”', ['Ich habe 35 Jahre.', 'Ich bin 35 Jahre alt.', 'Ich bin 35 alt Jahre.'], 'Ich bin 35 Jahre alt.', 'Vârsta se exprimă cu sein.'),
    T('Scrie în litere: 12', 'zwölf'),
    T('Scrie în litere: 17', 'siebzehn', 'sieben → siebzehn (fără -en).'),
    T('Scrie în litere: 21', 'einundzwanzig', 'Unitatea + und + zecile.'),
    T('Scrie în litere: 30', 'dreißig', 'dreißig se scrie cu ß (nu „dreizig”).'),
    T('Scrie în litere: 48', 'achtundvierzig'),
    T('Scrie în litere: 66', 'sechsundsechzig', 'sechs → sechzig (fără -s).'),
    M('Ce număr este „neunundneunzig”?', ['19', '99', '90'], '99'),
    O('Câți ani ai?', 'Wie alt bist du?'),
  ],
},
{
  id: 'a1-05', level: 'A1', title: 'Genul și articolul', sub: 'der · die · das · ein · eine',
  sections: [
    { h: 'Trei genuri', html: `<p>Fiecare substantiv are un gen: <b class="g-m">masculin (der)</b>, <b class="g-f">feminin (die)</b> sau <b class="g-n">neutru (das)</b>. Genul NU coincide mereu cu româna: <i>das Mädchen</i> (fata) e neutru, <i>der Tisch</i> (masa) e masculin.</p>
<div class="note">De aceea învață <b>mereu substantivul cu articolul</b>: nu „Tisch”, ci „<b class="g-m">der</b> Tisch”. În aplicație culorile te ajută: albastru = der, roșu = die, verde = das.</div>` },
    { h: 'Articolul hotărât și nehotărât', html: `<table><tr><th></th><th>hotărât</th><th>nehotărât</th><th>exemplu</th></tr>
<tr><td class="g-m">masculin</td><td>der</td><td>ein</td><td>der / ein Computer</td></tr>
<tr><td class="g-f">feminin</td><td>die</td><td>eine</td><td>die / eine Datenbank</td></tr>
<tr><td class="g-n">neutru</td><td>das</td><td>ein</td><td>das / ein Programm</td></tr>
<tr><td>plural</td><td>die</td><td>— (nimic)</td><td>die / — Computer</td></tr></table>
<ul class="ex"><li>Das ist ein Server. — Acesta e un server.</li><li>Der Server ist neu. — Serverul e nou.</li><li>Das ist eine Tabelle. — Acesta e un tabel.</li><li>Die Tabelle ist groß. — Tabelul e mare.</li></ul>` },
    { h: 'Reguli care ajută', html: `<ul>
<li><b class="g-f">die</b>: terminațiile <b>-ung, -heit, -keit, -schaft, -ion, -tät, -ik, -ei</b> → die Sicherung, die Freiheit, die Version, die Universität, die Informatik. Majoritatea în <b>-e</b>: die Lampe, die Tasse.</li>
<li><b class="g-m">der</b>: zilele, lunile, anotimpurile (der Montag, der Mai), terminațiile <b>-er</b> pentru persoane (der Lehrer), <b>-ismus, -ling</b>.</li>
<li><b class="g-n">das</b>: diminutivele <b>-chen, -lein</b> (das Mädchen), verbele substantivate (das Essen), <b>-um, -ment</b> (das Zentrum, das Dokument).</li>
<li>Cuvintele compuse iau genul <b>ultimului</b> cuvânt: das Daten + <b class="g-f">die</b> Bank → <b class="g-f">die</b> Datenbank.</li></ul>` },
  ],
  exercises: [
    M('___ Datenbank', ['der', 'die', 'das'], 'die', 'Compus: genul ultimului cuvânt (die Bank).'),
    M('___ Sicherung (backup)', ['der', 'die', 'das'], 'die', '-ung → mereu die.'),
    M('___ Mädchen', ['der', 'die', 'das'], 'das', '-chen → mereu das.'),
    M('___ Montag', ['der', 'die', 'das'], 'der', 'Zilele săptămânii sunt masculine.'),
    M('___ Information', ['der', 'die', 'das'], 'die', '-ion → die.'),
    M('___ Dokument', ['der', 'die', 'das'], 'das', '-ment → de obicei das.'),
    M('___ Lehrer', ['der', 'die', 'das'], 'der', '-er pentru persoane → der.'),
    T('Das ist ___ Computer. (un)', 'ein', 'masculin → ein.'),
    T('Das ist ___ Lampe. (o)', 'eine', 'feminin → eine.'),
    T('Das ist ___ Programm. (un)', 'ein', 'neutru → ein.'),
    T('Das ist ein Server. ___ Server ist schnell.', 'Der', 'Prima dată „ein” (nou, necunoscut), apoi „der” (cunoscut).'),
    M('___ Universität', ['der', 'die', 'das'], 'die', '-tät → die.'),
    M('___ Passwort', ['der', 'die', 'das'], 'das', 'das Wort → das Passwort.'),
    T('Tradu: Aceasta e o tabelă.', ['Das ist eine Tabelle'], 'die Tabelle → eine.'),
  ],
},
{
  id: 'a1-06', level: 'A1', title: 'Pluralul substantivelor', sub: '-e, -er, -(e)n, -s, fără terminație',
  sections: [
    { h: 'Articolul la plural', html: `<p>La plural articolul hotărât este <b>mereu die</b>, indiferent de gen: der Tisch → <b>die</b> Tische, das Kind → <b>die</b> Kinder.</p>` },
    { h: 'Tipuri de plural', html: `<table><tr><th>terminație</th><th>cine</th><th>exemple</th></tr>
<tr><td>-(e)n</td><td>aproape toate femininele</td><td>die Lampe → Lampen, die Tabelle → Tabellen, die Frau → Frauen, die Sicherung → Sicherungen</td></tr>
<tr><td>-e (uneori + umlaut)</td><td>multe masculine</td><td>der Tisch → Tische, der Tag → Tage, der Stuhl → Stühle</td></tr>
<tr><td>-er (+ umlaut dacă se poate)</td><td>multe neutre scurte</td><td>das Kind → Kinder, das Buch → Bücher, das Haus → Häuser</td></tr>
<tr><td>— (+ uneori umlaut)</td><td>în -er, -el, -en, -chen</td><td>der Computer → Computer, der Lehrer → Lehrer, das Mädchen → Mädchen, der Vater → Väter</td></tr>
<tr><td>-s</td><td>cuvinte străine, terminate în vocală</td><td>das Auto → Autos, das Handy → Handys, der Chef → Chefs</td></tr></table>
<div class="note">Nu există o regulă 100% sigură: învață pluralul împreună cu cuvântul. Pe cartonașe îl vezi mereu sub cuvânt.</div>
<ul class="ex"><li>Wir haben drei Server. — Avem trei servere.</li><li>Die Tabellen sind groß. — Tabelele sunt mari.</li><li>Ich habe zwei Kinder. — Am doi copii.</li></ul>` },
  ],
  exercises: [
    T('die Lampe → die ___', 'Lampen', 'Femininele în -e → -n.'),
    T('die Frau → die ___', 'Frauen', 'Feminine → -en.'),
    T('der Tisch → die ___', 'Tische', 'Masculine → adesea -e.'),
    T('das Kind → die ___', 'Kinder', 'Neutre scurte → -er.'),
    T('das Buch → die ___', 'Bücher', '-er + umlaut: u → ü.'),
    T('das Auto → die ___', 'Autos', 'Cuvinte străine / terminate în vocală → -s.'),
    T('der Computer → die ___', 'Computer', 'În -er → fără terminație.'),
    T('die Datenbank → die ___', 'Datenbanken', 'die Bank (instituție) → Banken.'),
    T('der Stuhl → die ___', 'Stühle', '-e + umlaut.'),
    T('das Haus → die ___', 'Häuser', 'au → äu + -er.'),
    M('Articolul la plural este mereu:', ['der', 'die', 'das'], 'die'),
    M('Pluralul de la „die Sicherung”:', ['die Sicherungs', 'die Sicherungen', 'die Sicherunge'], 'die Sicherungen', '-ung → -ungen.'),
    O('Tabelele sunt mari.', 'Die Tabellen sind groß.'),
  ],
},
{
  id: 'a1-07', level: 'A1', title: 'Întrebări și ordinea cuvintelor', sub: 'verbul pe locul 2 · W-Fragen',
  sections: [
    { h: 'Regula de aur: verbul pe locul 2', html: `<p>În propoziția enunțiativă, <b>verbul conjugat stă pe poziția 2</b>. Pe poziția 1 poate sta subiectul SAU altceva (timp, loc) — atunci subiectul trece după verb.</p>
<table><tr><th>1</th><th>2 (verb)</th><th>rest</th></tr>
<tr><td>Ich</td><td><b>arbeite</b></td><td>heute im Büro.</td></tr>
<tr><td>Heute</td><td><b>arbeite</b></td><td>ich im Büro.</td></tr>
<tr><td>Im Büro</td><td><b>arbeite</b></td><td>ich heute.</td></tr></table>
<div class="note">Greșeală tipică din română: <s>Heute ich arbeite</s> → corect <b>Heute arbeite ich</b>.</div>` },
    { h: 'Întrebări cu cuvânt interogativ (W-Fragen)', html: `<p>W-cuvânt (poz. 1) + verb (poz. 2) + subiect:</p>
<table><tr><td>Wer?</td><td>cine?</td></tr><tr><td>Was?</td><td>ce?</td></tr><tr><td>Wo?</td><td>unde?</td></tr><tr><td>Woher?</td><td>de unde?</td></tr><tr><td>Wohin?</td><td>încotro?</td></tr><tr><td>Wann?</td><td>când?</td></tr><tr><td>Wie?</td><td>cum?</td></tr><tr><td>Warum?</td><td>de ce?</td></tr><tr><td>Wie viel?</td><td>cât?</td></tr><tr><td>Welcher/Welche/Welches?</td><td>care?</td></tr></table>
<ul class="ex"><li>Wo arbeitest du? — Unde lucrezi?</li><li>Was machst du heute? — Ce faci azi?</li><li>Wann beginnt das Meeting? — Când începe ședința?</li><li>Wie viel kostet das? — Cât costă asta?</li></ul>` },
    { h: 'Întrebări Da/Nu', html: `<p><b>Verbul pe locul 1</b>: <i>Arbeitest du heute?</i> — Lucrezi azi? → <i>Ja. / Nein.</i></p>
<p>La o întrebare negativă, „ba da” = <b>doch</b>: <i>Hast du keine Zeit? — Doch!</i></p>` },
  ],
  exercises: [
    O('Azi lucrez acasă.', 'Heute arbeite ich zu Hause.', 'Timpul pe poz. 1 → verbul pe 2 → subiectul după.'),
    O('Unde lucrezi?', 'Wo arbeitest du?'),
    O('Lucrezi azi?', 'Arbeitest du heute?', 'Întrebare Da/Nu: verbul primul.'),
    O('Mâine învăț germana.', 'Morgen lerne ich Deutsch.'),
    O('Când începe ședința?', 'Wann beginnt das Meeting?'),
    M('Care propoziție e corectă?', ['Heute ich habe Zeit.', 'Heute habe ich Zeit.', 'Heute habe Zeit ich.'], 'Heute habe ich Zeit.', 'Verbul pe poziția 2.'),
    T('___ kommst du? — Aus Moldau.', 'Woher', 'Woher = de unde.'),
    T('___ heißt du? — Victor.', 'Wie'),
    T('___ ist das? — Das ist mein Chef.', 'Wer', 'Wer = cine (persoane).'),
    T('___ machst du? — Ich lerne.', 'Was'),
    T('___ wohnst du? — In Iași.', 'Wo'),
    T('___ kostet das? — Zehn Euro.', ['Wie viel', 'Was'], 'Wie viel kostet das? / Was kostet das?'),
    M('Hast du keine Zeit? — „Ba da, am!”', ['Ja!', 'Doch!', 'Nein!'], 'Doch!', 'doch = răspuns pozitiv la o întrebare negativă.'),
    T('Tradu: Ce faci azi?', ['Was machst du heute'], ''),
  ],
},
{
  id: 'a1-08', level: 'A1', title: 'Negația: nicht și kein', sub: 'kein Problem · nicht heute',
  sections: [
    { h: 'kein = „niciun / nu un”', html: `<p><b>kein</b> neagă un substantiv cu articol nehotărât (ein) sau fără articol. Se declină ca <i>ein</i>:</p>
<table><tr><th></th><th>m</th><th>f</th><th>n</th><th>pl</th></tr>
<tr><td>Nominativ</td><td>kein</td><td>keine</td><td>kein</td><td>keine</td></tr>
<tr><td>Acuzativ</td><td>keinen</td><td>keine</td><td>kein</td><td>keine</td></tr></table>
<ul class="ex"><li>Das ist kein Problem. — Nu e nicio problemă.</li><li>Ich habe keine Zeit. — Nu am timp.</li><li>Wir haben keinen Server. — Nu avem server.</li><li>Er hat keine Kinder. — El nu are copii.</li></ul>` },
    { h: 'nicht = „nu”', html: `<p><b>nicht</b> neagă verbul, adjectivul, adverbul sau un substantiv cu articol hotărât / nume propriu.</p>
<ul><li>la final, după verb și obiect: <i>Ich arbeite <b>nicht</b>. Ich verstehe das <b>nicht</b>.</i></li>
<li>înaintea adjectivului / adverbului / locului: <i>Das ist <b>nicht</b> gut. Ich wohne <b>nicht</b> in Berlin.</i></li></ul>
<ul class="ex"><li>Der Server funktioniert nicht. — Serverul nu funcționează.</li><li>Das ist nicht mein Laptop. — Nu e laptopul meu.</li><li>Ich komme heute nicht. — Azi nu vin.</li></ul>
<div class="tip">Întrebare de control: în afirmație e „ein” sau nimic înaintea substantivului? → <b>kein</b>. Altfel → <b>nicht</b>.</div>` },
  ],
  exercises: [
    M('Ich habe ___ Zeit.', ['nicht', 'kein', 'keine'], 'keine', 'die Zeit, fără articol → keine.'),
    M('Das ist ___ Problem.', ['nicht', 'kein', 'keine'], 'kein', 'das Problem (neutru) → kein.'),
    M('Ich verstehe das ___.', ['nicht', 'kein', 'keine'], 'nicht', 'Negăm verbul → nicht la final.'),
    M('Der Server funktioniert ___.', ['nicht', 'kein', 'keinen'], 'nicht'),
    M('Wir haben ___ Drucker. (der Drucker, Acuzativ)', ['kein', 'keinen', 'nicht'], 'keinen', 'Masculin la acuzativ → keinen.'),
    M('Das ist ___ gut.', ['nicht', 'kein', 'keine'], 'nicht', 'Negăm un adjectiv → nicht.'),
    T('Er hat ___ Kinder. (niciun)', 'keine', 'Plural → keine.'),
    T('Ich trinke ___ Kaffee. (der Kaffee)', 'keinen', 'Acuzativ masculin.'),
    T('Ich komme heute ___.', 'nicht'),
    T('Das ist ___ Datenbank, das ist eine Tabelle.', 'keine', 'die Datenbank → keine.'),
    O('Nu am timp azi.', 'Ich habe heute keine Zeit.'),
    O('Nu locuiesc în Berlin.', 'Ich wohne nicht in Berlin.'),
    T('Tradu: Nu e nicio problemă.', ['Das ist kein Problem', 'Kein Problem'], ''),
  ],
},
{
  id: 'a1-09', level: 'A1', title: 'Acuzativul', sub: 'den · einen · keinen',
  sections: [
    { h: 'Ce e acuzativul', html: `<p>Acuzativul este cazul <b>complementului direct</b> — răspunde la întrebarea <b>pe cine? / ce?</b> după verbe ca <i>haben, brauchen, kaufen, sehen, suchen, möchten, trinken, essen</i>.</p>
<p><b>Doar masculinul se schimbă!</b> Femininul, neutrul și pluralul rămân ca la nominativ.</p>
<table><tr><th></th><th>m</th><th>f</th><th>n</th><th>pl</th></tr>
<tr><td>Nominativ</td><td>der / ein</td><td>die / eine</td><td>das / ein</td><td>die / —</td></tr>
<tr><td><b>Acuzativ</b></td><td><b>den / einen</b></td><td>die / eine</td><td>das / ein</td><td>die / —</td></tr></table>` },
    { h: 'Exemple', html: `<ul class="ex"><li>Der Laptop ist neu. — Laptopul e nou. (nominativ)</li><li>Ich brauche einen Laptop. — Am nevoie de un laptop. (acuzativ)</li><li>Ich suche den Fehler. — Caut eroarea.</li><li>Wir kaufen eine Lampe. — Cumpărăm o lampă.</li><li>Ich möchte ein Wasser. — Aș vrea o apă.</li><li>Hast du einen Kuli? — Ai un pix?</li></ul>
<div class="tip">„Es gibt” (există) cere acuzativul: <i>Es gibt einen Fehler.</i> — Există o eroare.</div>` },
  ],
  exercises: [
    T('Ich brauche ___ Computer. (un, der Computer)', 'einen'),
    T('Ich suche ___ Fehler. (der Fehler)', 'den'),
    T('Wir kaufen ___ Tisch. (un)', 'einen'),
    T('Ich möchte ___ Kaffee. (un)', 'einen', 'der Kaffee → einen Kaffee.'),
    T('Er hat ___ Schwester. (o, die Schwester)', 'eine', 'Femininul nu se schimbă.'),
    T('Siehst du ___ Auto? (das Auto)', 'das', 'Neutrul nu se schimbă.'),
    T('Es gibt ___ Problem. (un, das Problem)', 'ein'),
    T('Es gibt ___ Fehler im Code. (o eroare, der Fehler)', 'einen', 'es gibt + acuzativ.'),
    M('Ich habe ___ Bruder.', ['ein', 'einen', 'eine'], 'einen', 'der Bruder → einen.'),
    M('___ Chef ist nett. (subiect)', ['Der', 'Den', 'Einen'], 'Der', 'Subiect → nominativ.'),
    M('Ich frage ___ Chef.', ['der', 'den', 'dem'], 'den', 'fragen + acuzativ.'),
    O('Am nevoie de un laptop nou.', 'Ich brauche einen neuen Laptop.', 'Adjectivul după „einen” primește -en (vei învăța la A2).'),
    T('Tradu: Caut serverul.', ['Ich suche den Server'], 'der Server → den Server.'),
  ],
},
{
  id: 'a1-10', level: 'A1', title: 'Verbe cu schimbare de vocală', sub: 'fahren → du fährst · sprechen → du sprichst',
  sections: [
    { h: 'Regula', html: `<p>Unele verbe tari își schimbă vocala <b>doar la du și er/sie/es</b>. Restul formelor sunt normale.</p>
<table><tr><th></th><th>a → ä</th><th>e → i</th><th>e → ie</th></tr>
<tr><td>ich</td><td>fahre</td><td>spreche</td><td>lese</td></tr>
<tr><td>du</td><td><b>fährst</b></td><td><b>sprichst</b></td><td><b>liest</b></td></tr>
<tr><td>er/sie/es</td><td><b>fährt</b></td><td><b>spricht</b></td><td><b>liest</b></td></tr>
<tr><td>wir</td><td>fahren</td><td>sprechen</td><td>lesen</td></tr>
<tr><td>ihr</td><td>fahrt</td><td>sprecht</td><td>lest</td></tr>
<tr><td>sie/Sie</td><td>fahren</td><td>sprechen</td><td>lesen</td></tr></table>
<p><b>a → ä</b>: fahren, schlafen, tragen, waschen, laufen (au→äu), anfangen<br>
<b>e → i</b>: sprechen, essen (du isst), helfen, geben, nehmen (du nimmst), treffen, vergessen<br>
<b>e → ie</b>: lesen, sehen, empfehlen</p>
<p>Și <b>wissen</b> (a ști): ich weiß, du weißt, er weiß, wir wissen.</p>` },
    { h: 'Exemple', html: `<ul class="ex"><li>Fährst du mit dem Bus? — Mergi cu autobuzul?</li><li>Er spricht gut Deutsch. — El vorbește bine germana.</li><li>Sie liest ein Buch. — Ea citește o carte.</li><li>Was isst du gern? — Ce-ți place să mănânci?</li><li>Er nimmt den Zug. — El ia trenul.</li><li>Ich weiß es nicht. — Nu știu.</li></ul>` },
  ],
  exercises: [
    T('Du ___ nach Berlin. (fahren)', 'fährst'),
    T('Er ___ lange. (schlafen)', 'schläft'),
    T('Sprichst du Deutsch? — Ja, ich ___ ein bisschen Deutsch.', 'spreche', 'ich fără schimbare.'),
    T('Sie ___ Englisch und Deutsch. (sprechen) — ea', 'spricht'),
    T('Was ___ du gern? (essen)', 'isst'),
    T('Er ___ mir. (helfen)', 'hilft'),
    T('Du ___ den Bus. (nehmen)', 'nimmst', 'nehmen → du nimmst (+ mm).'),
    T('Sie ___ eine E-Mail. (lesen) — ea', 'liest'),
    T('___ du das Problem? (sehen)', 'Siehst'),
    T('Ich ___ es nicht. (wissen)', 'weiß'),
    T('Wir ___ nach Iași. (fahren)', 'fahren', 'wir → fără schimbare.'),
    T('Ihr ___ zu viel. (essen)', 'esst'),
    M('„El îmi dă cheia.”', ['Er gebt mir den Schlüssel.', 'Er gibt mir den Schlüssel.', 'Er gibst mir den Schlüssel.'], 'Er gibt mir den Schlüssel.'),
    O('Vorbești germana?', 'Sprichst du Deutsch?'),
  ],
},
];
