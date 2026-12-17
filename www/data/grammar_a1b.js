// Lecții de gramatică A1 (partea 2)
const T = (q, a, ex = '', hint = '') => ({ t: 'type', q, a: [].concat(a), ex, hint });
const M = (q, opts, a, ex = '') => ({ t: 'mc', q, opts, a: [a], ex });
const O = (q, a, ex = '') => ({ t: 'order', q, a: [].concat(a), ex });

export default [
{
  id: 'a1-11', level: 'A1', title: 'Verbele modale', sub: 'können, müssen, wollen, möchten, dürfen, sollen',
  sections: [
    { h: 'Conjugare', html: `<table><tr><th></th><th>können</th><th>müssen</th><th>wollen</th><th>dürfen</th><th>sollen</th><th>möchten</th></tr>
<tr><td>ich</td><td>kann</td><td>muss</td><td>will</td><td>darf</td><td>soll</td><td>möchte</td></tr>
<tr><td>du</td><td>kannst</td><td>musst</td><td>willst</td><td>darfst</td><td>sollst</td><td>möchtest</td></tr>
<tr><td>er/sie/es</td><td>kann</td><td>muss</td><td>will</td><td>darf</td><td>soll</td><td>möchte</td></tr>
<tr><td>wir</td><td>können</td><td>müssen</td><td>wollen</td><td>dürfen</td><td>sollen</td><td>möchten</td></tr>
<tr><td>ihr</td><td>könnt</td><td>müsst</td><td>wollt</td><td>dürft</td><td>sollt</td><td>möchtet</td></tr>
<tr><td>sie/Sie</td><td>können</td><td>müssen</td><td>wollen</td><td>dürfen</td><td>sollen</td><td>möchten</td></tr></table>
<div class="note">La <b>ich</b> și <b>er/sie/es</b> forma e identică și <b>fără terminație</b>: ich kann, er kann.</div>` },
    { h: 'Ce înseamnă', html: `<ul><li><b>können</b> — a putea, a ști să (capacitate, posibilitate)</li><li><b>müssen</b> — a trebui (necesitate)</li><li><b>wollen</b> — a vrea (intenție fermă)</li><li><b>möchten</b> — aș vrea (politicos)</li><li><b>dürfen</b> — a avea voie</li><li><b>sollen</b> — a trebui (altcineva cere / sfat)</li></ul>
<div class="note"><b>nicht müssen</b> = nu e nevoie; <b>nicht dürfen</b> = e interzis! <i>Du musst nicht kommen</i> (nu e nevoie să vii) ≠ <i>Du darfst nicht kommen</i> (n-ai voie să vii).</div>` },
    { h: 'Ordinea: verbul principal la FINAL', html: `<p>Modalul stă pe poziția 2, iar verbul principal, la <b>infinitiv, la sfârșitul propoziției</b> („paranteza verbală”).</p>
<ul class="ex"><li>Ich kann gut Englisch sprechen. — Știu să vorbesc bine engleza.</li><li>Ich muss heute den Server neu starten. — Trebuie să repornesc azi serverul.</li><li>Kannst du mir helfen? — Mă poți ajuta?</li><li>Hier darf man nicht rauchen. — Aici nu e voie să se fumeze.</li><li>Ich möchte einen Kaffee trinken. — Aș vrea să beau o cafea.</li></ul>` },
  ],
  exercises: [
    T('Ich ___ gut schwimmen. (können)', 'kann'),
    T('___ du mir helfen? (können)', 'Kannst'),
    T('Er ___ heute arbeiten. (müssen)', 'muss'),
    T('Wir ___ nach Berlin fahren. (wollen)', 'wollen'),
    T('Ihr ___ hier nicht parken. (dürfen)', 'dürft'),
    T('Ich ___ einen Tee, bitte. (möchten)', 'möchte'),
    T('Du ___ mehr schlafen. (sollen)', 'sollst'),
    T('Sie ___ Deutsch lernen. (müssen) — ea', 'muss', 'er/sie/es muss — fără -t!'),
    O('Trebuie să repornesc serverul.', 'Ich muss den Server neu starten.', 'Infinitivul la final.'),
    O('Mă poți ajuta?', 'Kannst du mir helfen?'),
    O('Azi vreau să învăț germana.', 'Heute will ich Deutsch lernen.', 'Modal pe 2, infinitiv la final.'),
    M('„Nu e nevoie să vii.”', ['Du darfst nicht kommen.', 'Du musst nicht kommen.', 'Du willst nicht kommen.'], 'Du musst nicht kommen.', 'nicht müssen = nu e nevoie.'),
    M('„Aici nu ai voie să fumezi.”', ['Hier musst du nicht rauchen.', 'Hier darfst du nicht rauchen.', 'Hier kannst du nicht rauchen.'], 'Hier darfst du nicht rauchen.'),
    T('Tradu: Aș vrea o cafea.', ['Ich möchte einen Kaffee', 'Ich möchte einen Kaffee bitte'], 'möchten + acuzativ (der Kaffee → einen).'),
  ],
},
{
  id: 'a1-12', level: 'A1', title: 'Verbele separabile', sub: 'aufstehen → ich stehe auf',
  sections: [
    { h: 'Prefixul pleacă la final', html: `<p>Unele verbe au un prefix separabil (accentuat): <b>auf-, an-, ab-, aus-, ein-, mit-, zu-, zurück-, fern-, vor-, weg-</b>. La prezent, prefixul <b>merge la sfârșitul propoziției</b>.</p>
<table><tr><th>infinitiv</th><th>propoziție</th></tr>
<tr><td>auf|stehen</td><td>Ich <b>stehe</b> um 7 Uhr <b>auf</b>.</td></tr>
<tr><td>an|rufen</td><td><b>Rufst</b> du mich morgen <b>an</b>?</td></tr>
<tr><td>ein|kaufen</td><td>Wir <b>kaufen</b> am Samstag <b>ein</b>.</td></tr>
<tr><td>an|fangen</td><td>Das Meeting <b>fängt</b> um 10 Uhr <b>an</b>.</td></tr>
<tr><td>fern|sehen</td><td>Er <b>sieht</b> abends <b>fern</b>.</td></tr>
<tr><td>aus|schalten</td><td>Ich <b>schalte</b> den Computer <b>aus</b>.</td></tr>
<tr><td>mit|kommen</td><td><b>Kommst</b> du <b>mit</b>?</td></tr></table>` },
    { h: 'Cu verb modal: lipit la final', html: `<p>Când verbul separabil e la infinitiv (după modal), stă <b>întreg</b> la final: <i>Ich muss um 6 Uhr <b>aufstehen</b>.</i></p>
<div class="note">Prefixe <b>NE</b>separabile: <b>be-, ver-, er-, ent-, ge-, zer-, emp-</b> — nu se despart niciodată: <i>Ich verstehe das. Ich bezahle.</i></div>
<ul class="ex"><li>Ich stehe jeden Tag um sieben Uhr auf. — Mă trezesc în fiecare zi la ora șapte.</li><li>Ich rufe dich später an. — Te sun mai târziu.</li><li>Kannst du das Licht ausmachen? — Poți stinge lumina?</li></ul>` },
  ],
  exercises: [
    O('Mă trezesc la ora 7.', 'Ich stehe um 7 Uhr auf.'),
    O('Te sun mâine.', 'Ich rufe dich morgen an.'),
    O('Ședința începe la ora 10.', 'Das Meeting fängt um 10 Uhr an.'),
    O('Trebuie să mă trezesc devreme.', 'Ich muss früh aufstehen.', 'După modal, verbul separabil stă întreg la final.'),
    T('Wir ___ am Samstag ___. (einkaufen) — scrie ambele părți separate prin spațiu', ['kaufen ein'], 'kaufen … ein.'),
    T('Er ___ abends ___. (fernsehen) — ambele părți', ['sieht fern'], 'sehen → er sieht + fern.'),
    T('___ du mit? (mitkommen)', 'Kommst'),
    T('Wann fängt der Kurs ___?', 'an', 'anfangen.'),
    T('Ich schalte den Laptop ___. (ausschalten)', 'aus'),
    M('Care verb NU este separabil?', ['aufstehen', 'verstehen', 'anrufen'], 'verstehen', 'ver- este prefix neseparabil.'),
    M('Corect:', ['Ich bezahle die Rechnung.', 'Ich zahle die Rechnung be.', 'Ich bezahle die Rechnung be.'], 'Ich bezahle die Rechnung.', 'be- nu se desparte.'),
    T('Tradu: Mă trezesc la ora șase.', ['Ich stehe um sechs Uhr auf', 'Ich stehe um 6 Uhr auf'], ''),
  ],
},
{
  id: 'a1-13', level: 'A1', title: 'Pronumele posesive', sub: 'mein, dein, sein, ihr, unser, euer, Ihr',
  sections: [
    { h: 'A cui?', html: `<table><tr><th>persoană</th><th>posesiv</th><th>română</th></tr>
<tr><td>ich</td><td>mein</td><td>meu</td></tr><tr><td>du</td><td>dein</td><td>tău</td></tr>
<tr><td>er / es</td><td>sein</td><td>lui</td></tr><tr><td>sie</td><td>ihr</td><td>ei</td></tr>
<tr><td>wir</td><td>unser</td><td>nostru</td></tr><tr><td>ihr</td><td>euer</td><td>vostru</td></tr>
<tr><td>sie</td><td>ihr</td><td>lor</td></tr><tr><td>Sie</td><td>Ihr</td><td>dumneavoastră</td></tr></table>` },
    { h: 'Terminațiile — ca la „ein”', html: `<p>Terminația depinde de genul obiectului posedat (nu al posesorului!):</p>
<table><tr><th></th><th>m</th><th>f</th><th>n</th><th>pl</th></tr>
<tr><td>Nominativ</td><td>mein</td><td>meine</td><td>mein</td><td>meine</td></tr>
<tr><td>Acuzativ</td><td>meinen</td><td>meine</td><td>mein</td><td>meine</td></tr></table>
<ul class="ex"><li>Das ist mein Laptop. — Acesta e laptopul meu.</li><li>Das ist meine Frau. — Aceasta e soția mea.</li><li>Wo ist dein Handy? — Unde e telefonul tău?</li><li>Er sucht seinen Schlüssel. — El își caută cheia.</li><li>Sie liebt ihren Sohn. — Ea își iubește fiul.</li><li>Ist das Ihr Auto? — E mașina dumneavoastră?</li></ul>
<div class="note"><b>euer</b> pierde -e- când are terminație: eure Firma, euren Chef.</div>` },
  ],
  exercises: [
    T('Das ist ___ Bruder. (meu)', 'mein'),
    T('Das ist ___ Schwester. (mea)', 'meine'),
    T('Wo ist ___ Handy? (tău)', 'dein'),
    T('Er sucht ___ Schlüssel. (lui, der Schlüssel, Acuzativ)', 'seinen'),
    T('Sie ruft ___ Mutter an. (ei)', 'ihre'),
    T('Das ist ___ Firma. (noastră)', 'unsere'),
    T('Ist das ___ Auto, Herr Weber? (dumneavoastră)', 'Ihr', 'Politețe → Ihr cu majusculă.'),
    T('Wir besuchen ___ Eltern. (noștri, plural)', 'unsere'),
    M('„Este laptopul ei.”', ['Das ist sein Laptop.', 'Das ist ihr Laptop.', 'Das ist ihre Laptop.'], 'Das ist ihr Laptop.', 'der Laptop → ihr (fără -e).'),
    M('Ich liebe ___ Frau.', ['mein', 'meine', 'meinen'], 'meine'),
    M('Ich brauche ___ Passwort. (das Passwort)', ['mein', 'meine', 'meinen'], 'mein', 'Neutru la acuzativ → mein.'),
    T('Tradu: Unde e cheia ta? (der Schlüssel)', ['Wo ist dein Schlüssel'], ''),
  ],
},
{
  id: 'a1-14', level: 'A1', title: 'Ora, zilele, lunile', sub: 'um · am · im · Wie spät ist es?',
  sections: [
    { h: 'Cât e ceasul?', html: `<p><i>Wie spät ist es? / Wie viel Uhr ist es?</i></p>
<table><tr><th>ora</th><th>oficial</th><th>colocvial</th></tr>
<tr><td>8:00</td><td>acht Uhr</td><td>acht</td></tr>
<tr><td>8:15</td><td>acht Uhr fünfzehn</td><td>Viertel nach acht</td></tr>
<tr><td>8:30</td><td>acht Uhr dreißig</td><td><b>halb neun</b> (!)</td></tr>
<tr><td>8:45</td><td>acht Uhr fünfundvierzig</td><td>Viertel vor neun</td></tr>
<tr><td>8:10</td><td>acht Uhr zehn</td><td>zehn nach acht</td></tr>
<tr><td>8:50</td><td>acht Uhr fünfzig</td><td>zehn vor neun</td></tr></table>
<div class="note"><b>halb neun</b> = 8:30 (jumătate spre nouă), nu 9:30!</div>` },
    { h: 'Prepoziții de timp', html: `<ul><li><b>um</b> + ora: <i>um 9 Uhr</i></li><li><b>am</b> + zi / parte a zilei: <i>am Montag, am Morgen, am Abend, am Wochenende</i> (dar: <b>in der Nacht</b>)</li><li><b>im</b> + lună / anotimp: <i>im Mai, im Sommer</i></li><li><b>von … bis</b>: <i>von 9 bis 17 Uhr</i></li></ul>
<p><b>Zilele</b> (der): Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag.<br>
<b>Lunile</b> (der): Januar, Februar, März, April, Mai, Juni, Juli, August, September, Oktober, November, Dezember.<br>
<b>Anotimpurile</b> (der): Frühling, Sommer, Herbst, Winter.</p>
<ul class="ex"><li>Das Meeting ist am Montag um zehn Uhr. — Ședința e luni la ora zece.</li><li>Ich arbeite von neun bis fünf. — Lucrez de la nouă la cinci.</li><li>Im Sommer fahren wir nach Italien. — Vara mergem în Italia.</li><li>Am Wochenende habe ich Zeit. — În weekend am timp.</li></ul>` },
  ],
  exercises: [
    T('Das Meeting ist ___ 10 Uhr.', 'um'),
    T('Ich komme ___ Montag.', 'am'),
    T('___ Sommer fahre ich ans Meer.', 'Im'),
    T('Ich habe ___ Wochenende frei.', 'am'),
    T('Sie hat ___ Mai Geburtstag.', 'im'),
    T('Ich arbeite ___ neun ___ fünf. (de la … până la) — ambele, cu spațiu', ['von bis'], 'von … bis.'),
    M('„halb acht” înseamnă:', ['8:30', '7:30', '7:50'], '7:30', 'halb acht = jumătate spre opt.'),
    M('9:15 colocvial:', ['Viertel vor neun', 'Viertel nach neun', 'halb zehn'], 'Viertel nach neun'),
    M('10:45 colocvial:', ['Viertel vor elf', 'Viertel nach zehn', 'halb elf'], 'Viertel vor elf'),
    T('Ziua după Montag:', 'Dienstag'),
    T('Ziua după Mittwoch:', 'Donnerstag'),
    T('Luna a treia:', 'März', 'März se scrie cu ä.'),
    O('Ședința e luni la ora zece.', 'Das Meeting ist am Montag um zehn Uhr.'),
    T('Tradu: Cât e ceasul?', ['Wie spät ist es', 'Wie viel Uhr ist es'], ''),
  ],
},
{
  id: 'a1-15', level: 'A1', title: 'Dativul și prepozițiile cu dativ', sub: 'dem · der · dem · den…n · mit, bei, zu, von, aus, nach, seit',
  sections: [
    { h: 'Formele dativului', html: `<p>Dativul răspunde la <b>cui?</b> (complement indirect) și apare după anumite prepoziții și verbe.</p>
<table><tr><th></th><th>m</th><th>f</th><th>n</th><th>pl</th></tr>
<tr><td>Nominativ</td><td>der / ein</td><td>die / eine</td><td>das / ein</td><td>die</td></tr>
<tr><td>Acuzativ</td><td>den / einen</td><td>die / eine</td><td>das / ein</td><td>die</td></tr>
<tr><td><b>Dativ</b></td><td><b>dem / einem</b></td><td><b>der / einer</b></td><td><b>dem / einem</b></td><td><b>den</b> + -n</td></tr></table>
<p>La plural, substantivul primește <b>-n</b> (dacă nu îl are deja și nu se termină în -s): mit den Kinder<b>n</b>, mit den Kollege<b>n</b>.</p>` },
    { h: 'Prepoziții care cer mereu dativul', html: `<p>Memorează-le ca o „melodie”: <b>aus, bei, mit, nach, seit, von, zu</b> (+ gegenüber).</p>
<ul><li><b>mit</b> — cu: <i>mit dem Bus, mit meiner Frau</i></li><li><b>bei</b> — la (cineva / o firmă): <i>bei Siemens, beim Arzt</i></li><li><b>zu</b> — la, spre (persoane, locuri): <i>zum Arzt, zur Arbeit</i></li><li><b>von</b> — de la: <i>von der Arbeit</i></li><li><b>aus</b> — din: <i>aus dem Büro, aus Polen</i></li><li><b>nach</b> — după; spre (orașe, țări fără articol, acasă): <i>nach dem Essen, nach Berlin, nach Hause</i></li><li><b>seit</b> — de (timp): <i>seit einem Jahr</i></li></ul>
<div class="note">Contrageri: zu + dem = <b>zum</b>, zu + der = <b>zur</b>, bei + dem = <b>beim</b>, von + dem = <b>vom</b>.</div>
<ul class="ex"><li>Ich fahre mit dem Zug. — Merg cu trenul.</li><li>Ich arbeite bei einer Bank. — Lucrez la o bancă.</li><li>Ich gehe zum Arzt. — Merg la doctor.</li><li>Ich lerne seit einem Monat Deutsch. — Învăț germana de o lună.</li><li>Nach der Arbeit gehe ich nach Hause. — După muncă merg acasă.</li></ul>` },
    { h: 'Verbe cu dativ', html: `<p><b>helfen, danken, gefallen, gehören, antworten, schmecken, passen</b>: <i>Ich helfe dem Kollegen. Das gefällt mir. Der Laptop gehört meinem Chef.</i></p>` },
  ],
  exercises: [
    T('Ich fahre mit ___ Bus. (der Bus)', 'dem'),
    T('Ich arbeite bei ___ Firma. (o, die Firma)', 'einer'),
    T('Er kommt aus ___ Büro. (das Büro)', 'dem'),
    T('Ich gehe ___ Arzt. (zu + dem)', 'zum'),
    T('Sie fährt ___ Arbeit. (zu + der)', 'zur'),
    T('Ich lerne seit ___ Jahr Deutsch. (un, das Jahr)', 'einem'),
    T('Wir sprechen mit den ___. (die Kollegen → dativ plural)', 'Kollegen', 'Kollegen are deja -n.'),
    T('Ich spiele mit den ___. (die Kinder → dativ plural)', 'Kindern', 'Plural dativ: + -n.'),
    M('Ich helfe ___ Kollegin.', ['die', 'der', 'den'], 'der', 'helfen + dativ; feminin → der.'),
    M('Nach ___ Essen trinke ich Kaffee.', ['das', 'dem', 'den'], 'dem', 'nach + dativ; das Essen → dem.'),
    M('Ich fahre ___ Berlin.', ['zu', 'nach', 'bei'], 'nach', 'Orașe / țări fără articol → nach.'),
    M('Ich wohne ___ meinen Eltern.', ['bei', 'mit', 'zu'], 'bei', 'bei = la (locuința cuiva).'),
    O('Merg cu trenul la muncă.', 'Ich fahre mit dem Zug zur Arbeit.'),
    T('Tradu: Învăț germana de o lună. (der Monat)', ['Ich lerne seit einem Monat Deutsch', 'Seit einem Monat lerne ich Deutsch'], 'seit + dativ + prezent.'),
  ],
},
{
  id: 'a1-16', level: 'A1', title: 'Unde? Încotro? De unde?', sub: 'in, nach, zu, aus, von · zu Hause / nach Hause',
  sections: [
    { h: 'Trei întrebări', html: `<table><tr><th>Wo? (unde — stare)</th><th>Wohin? (încotro — mișcare)</th><th>Woher? (de unde)</th></tr>
<tr><td>in Berlin</td><td>nach Berlin</td><td>aus Berlin</td></tr>
<tr><td>in der Schweiz / in der Türkei</td><td>in die Schweiz</td><td>aus der Schweiz</td></tr>
<tr><td>beim Arzt</td><td>zum Arzt</td><td>vom Arzt</td></tr>
<tr><td>im Büro</td><td>ins Büro</td><td>aus dem Büro</td></tr>
<tr><td><b>zu Hause</b></td><td><b>nach Hause</b></td><td>von zu Hause</td></tr></table>
<div class="note">Cele mai multe țări sunt fără articol (Deutschland, Rumänien, Moldau) → <b>nach</b>. Câteva au articol (die Schweiz, die Türkei, die USA) → <b>in die</b>.</div>
<p><b>in</b> cu Wo? cere dativul (im = in dem), cu Wohin? acuzativul (ins = in das). Vei aprofunda la A2 („prepoziții cu două cazuri”).</p>
<ul class="ex"><li>Ich bin heute im Büro. — Azi sunt la birou.</li><li>Ich gehe ins Büro. — Merg la birou.</li><li>Ich arbeite heute zu Hause. — Azi lucrez de acasă.</li><li>Um sechs gehe ich nach Hause. — La șase merg acasă.</li><li>Ich fahre nach Deutschland. — Merg în Germania.</li></ul>` },
  ],
  exercises: [
    M('Ich arbeite heute ___.', ['nach Hause', 'zu Hause', 'zum Hause'], 'zu Hause', 'Stare (Wo?) → zu Hause.'),
    M('Ich gehe jetzt ___.', ['nach Hause', 'zu Hause', 'in Hause'], 'nach Hause', 'Mișcare (Wohin?) → nach Hause.'),
    T('Ich fahre ___ Frankreich.', 'nach'),
    T('Er kommt ___ Schweden.', 'aus'),
    T('Wir fliegen ___ die Schweiz.', 'in', 'Țară cu articol → in die.'),
    T('Ich bin ___ Büro. (in + dem)', 'im'),
    T('Ich gehe ___ Büro. (in + das)', 'ins'),
    T('Ich gehe ___ Arzt. (încotro)', 'zum'),
    T('Ich bin ___ Arzt. (unde, bei + dem)', 'beim'),
    M('___ wohnst du? — In Graz.', ['Wo', 'Wohin', 'Woher'], 'Wo'),
    M('___ fährst du? — Nach Wien.', ['Wo', 'Wohin', 'Woher'], 'Wohin'),
    O('Azi lucrez de acasă.', 'Heute arbeite ich zu Hause.'),
    T('Tradu: Merg în Germania.', ['Ich fahre nach Deutschland', 'Ich gehe nach Deutschland', 'Ich fliege nach Deutschland'], ''),
  ],
},
{
  id: 'a1-17', level: 'A1', title: 'Imperativul', sub: 'Komm! · Kommt! · Kommen Sie!',
  sections: [
    { h: 'Trei forme', html: `<table><tr><th></th><th>regulă</th><th>kommen</th><th>sprechen</th><th>sein</th></tr>
<tr><td>du</td><td>forma de la du fără -st și fără „du”</td><td>Komm!</td><td>Sprich!</td><td>Sei!</td></tr>
<tr><td>ihr</td><td>forma de la ihr, fără „ihr”</td><td>Kommt!</td><td>Sprecht!</td><td>Seid!</td></tr>
<tr><td>Sie</td><td>infinitiv + Sie</td><td>Kommen Sie!</td><td>Sprechen Sie!</td><td>Seien Sie!</td></tr></table>
<ul><li>Verbele a→ä <b>nu</b> păstrează umlautul: du fährst → <b>Fahr!</b></li><li>Verbele e→i/ie îl păstrează: du nimmst → <b>Nimm!</b>, du liest → <b>Lies!</b></li><li>Rădăcina în -t/-d → <b>-e</b>: Warte! Arbeite!</li><li>Separabile: prefixul la final: <b>Ruf mich an!</b></li></ul>
<div class="tip">Adaugă <b>bitte</b> ca să fie politicos: <i>Hilf mir bitte! Warten Sie bitte!</i></div>
<ul class="ex"><li>Komm bitte her! — Vino, te rog, aici!</li><li>Speichern Sie die Datei! — Salvați fișierul!</li><li>Mach den Computer aus! — Închide calculatorul!</li><li>Seid leise! — Fiți liniștiți!</li></ul>` },
  ],
  exercises: [
    T('(du, kommen) ___ bitte!', 'Komm'),
    T('(du, sprechen) ___ langsam!', 'Sprich'),
    T('(du, nehmen) ___ das Buch!', 'Nimm'),
    T('(du, fahren) ___ vorsichtig!', 'Fahr', 'a → ä NU apare la imperativ.'),
    T('(du, warten) ___ einen Moment!', 'Warte'),
    T('(ihr, kommen) ___ mit!', 'Kommt'),
    T('(Sie, warten) ___ ___ bitte! — două cuvinte', ['Warten Sie'], ''),
    T('(du, sein) ___ ruhig!', 'Sei'),
    T('(du, lesen) ___ die E-Mail!', 'Lies'),
    O('Sună-mă mâine!', 'Ruf mich morgen an!', 'Separabil: an la final.'),
    O('Salvați fișierul, vă rog!', 'Speichern Sie bitte die Datei!', ''),
    M('Imperativ „du” de la „helfen”:', ['Helf!', 'Hilf!', 'Hilfst!'], 'Hilf!'),
  ],
},
{
  id: 'a1-18', level: 'A1', title: 'Pronumele la acuzativ și dativ', sub: 'mich/mir, dich/dir, ihn/ihm…',
  sections: [
    { h: 'Tabelul', html: `<table><tr><th>Nominativ</th><th>Acuzativ (pe cine?)</th><th>Dativ (cui?)</th></tr>
<tr><td>ich</td><td>mich</td><td>mir</td></tr><tr><td>du</td><td>dich</td><td>dir</td></tr>
<tr><td>er</td><td>ihn</td><td>ihm</td></tr><tr><td>sie</td><td>sie</td><td>ihr</td></tr>
<tr><td>es</td><td>es</td><td>ihm</td></tr><tr><td>wir</td><td>uns</td><td>uns</td></tr>
<tr><td>ihr</td><td>euch</td><td>euch</td></tr><tr><td>sie / Sie</td><td>sie / Sie</td><td>ihnen / Ihnen</td></tr></table>` },
    { h: 'Exemple', html: `<ul class="ex"><li>Ich sehe dich. — Te văd.</li><li>Kannst du mich anrufen? — Mă poți suna?</li><li>Ich kenne ihn. — Îl cunosc.</li><li>Kannst du mir helfen? — Mă poți ajuta? (helfen + dativ)</li><li>Wie geht es dir? — Ce mai faci?</li><li>Das gefällt mir. — Îmi place.</li><li>Ich gebe ihm das Buch. — Îi dau cartea (lui).</li><li>Ich danke Ihnen. — Vă mulțumesc.</li></ul>
<div class="note">Atenție la verbele cu dativ: <b>helfen, danken, gefallen, gehören, antworten</b> → <i>Ich helfe <b>dir</b></i> (nu „dich”).</div>` },
  ],
  exercises: [
    T('Ich liebe ___. (pe tine)', 'dich'),
    T('Kannst du ___ helfen? (mie)', 'mir', 'helfen + dativ.'),
    T('Wie geht es ___? (ție)', 'dir'),
    T('Ich kenne ___ nicht. (pe el)', 'ihn'),
    T('Ich gebe ___ den Schlüssel. (lui)', 'ihm'),
    T('Wir besuchen ___ morgen. (pe voi)', 'euch'),
    T('Das gefällt ___. (nouă)', 'uns'),
    T('Ich danke ___, Frau Klein. (dumneavoastră)', 'Ihnen'),
    T('Ruf ___ bitte an! (pe mine)', 'mich'),
    M('Ich helfe ___. (lui)', ['ihn', 'ihm', 'er'], 'ihm'),
    M('Siehst du ___? (pe ea)', ['ihr', 'sie', 'ihn'], 'sie'),
    O('Mă poți ajuta?', 'Kannst du mir helfen?'),
    T('Tradu: Îmi place. (gefallen)', ['Das gefällt mir', 'Es gefällt mir'], ''),
  ],
},
{
  id: 'a1-19', level: 'A1', title: 'Perfectul (Perfekt)', sub: 'Ich habe gearbeitet · Ich bin gefahren',
  sections: [
    { h: 'Formarea', html: `<p>Pentru trecut, în vorbire se folosește <b>Perfekt</b>: <b>haben/sein</b> (conjugat, poziția 2) + <b>participiul II</b> (la final).</p>
<ul class="ex"><li>Ich habe gestern lange gearbeitet. — Ieri am lucrat mult.</li><li>Wir haben Pizza gegessen. — Am mâncat pizza.</li><li>Ich bin nach Berlin gefahren. — Am mers la Berlin.</li></ul>` },
    { h: 'Participiul II', html: `<table><tr><th>tip</th><th>regulă</th><th>exemple</th></tr>
<tr><td>slabe (regulate)</td><td>ge- + rădăcină + -t</td><td>machen → gemacht, arbeiten → gearbeitet, kaufen → gekauft, lernen → gelernt</td></tr>
<tr><td>tari</td><td>ge- + (vocală schimbată) + -en</td><td>fahren → gefahren, essen → gegessen, trinken → getrunken, sehen → gesehen, schreiben → geschrieben</td></tr>
<tr><td>separabile</td><td>prefix + ge + …</td><td>einkaufen → eingekauft, aufstehen → aufgestanden, anrufen → angerufen</td></tr>
<tr><td>fără ge-</td><td>-ieren și prefixe be-, ver-, er-, ent-</td><td>studieren → studiert, reparieren → repariert, bezahlen → bezahlt, verstehen → verstanden</td></tr></table>` },
    { h: 'haben sau sein?', html: `<p>Majoritatea verbelor → <b>haben</b>. Cu <b>sein</b>: verbele de <b>mișcare dintr-un loc în altul</b> (gehen, fahren, kommen, fliegen, laufen) și de <b>schimbare de stare</b> (aufstehen, einschlafen, werden), plus <b>sein</b> și <b>bleiben</b>.</p>
<ul class="ex"><li>Ich bin um sieben aufgestanden. — M-am trezit la șapte.</li><li>Er ist zu Hause geblieben. — A rămas acasă.</li><li>Hast du die Datei gespeichert? — Ai salvat fișierul?</li><li>Wir haben das Problem gelöst. — Am rezolvat problema.</li></ul>` },
  ],
  exercises: [
    T('Ich habe gestern Deutsch ___. (lernen)', 'gelernt'),
    T('Wir haben viel ___. (arbeiten)', 'gearbeitet', 'Rădăcina în -t → -et.'),
    T('Hast du Brot ___? (kaufen)', 'gekauft'),
    T('Er ist nach Hause ___. (gehen)', 'gegangen'),
    T('Ich bin mit dem Zug ___. (fahren)', 'gefahren'),
    T('Wir haben Pizza ___. (essen)', 'gegessen'),
    T('Sie hat Kaffee ___. (trinken)', 'getrunken'),
    T('Ich habe Informatik ___. (studieren)', 'studiert', '-ieren → fără ge-.'),
    T('Ich habe die Rechnung ___. (bezahlen)', 'bezahlt', 'be- → fără ge-.'),
    T('Ich ___ um 6 Uhr aufgestanden. (haben/sein?)', 'bin', 'aufstehen → sein.'),
    T('Wir ___ einen Film gesehen. (haben/sein?)', 'haben'),
    T('Er ___ nach Wien geflogen. (haben/sein?)', 'ist', 'Mișcare → sein.'),
    T('Ich habe dich gestern ___. (anrufen)', 'angerufen', 'Separabil: an + ge + rufen.'),
    O('Am rezolvat problema.', 'Wir haben das Problem gelöst.'),
  ],
},
{
  id: 'a1-20', level: 'A1', title: 'war, hatte · conjuncții · gern', sub: 'Präteritum de la sein/haben · und, aber, oder, denn',
  sections: [
    { h: 'war și hatte', html: `<p>La <b>sein</b> și <b>haben</b> se folosește trecutul simplu (Präteritum), chiar și în vorbire:</p>
<table><tr><th></th><th>sein</th><th>haben</th></tr>
<tr><td>ich</td><td>war</td><td>hatte</td></tr><tr><td>du</td><td>warst</td><td>hattest</td></tr>
<tr><td>er/sie/es</td><td>war</td><td>hatte</td></tr><tr><td>wir</td><td>waren</td><td>hatten</td></tr>
<tr><td>ihr</td><td>wart</td><td>hattet</td></tr><tr><td>sie/Sie</td><td>waren</td><td>hatten</td></tr></table>
<ul class="ex"><li>Gestern war ich krank. — Ieri am fost bolnav.</li><li>Wir hatten keine Zeit. — Nu am avut timp.</li><li>Wo warst du? — Unde ai fost?</li></ul>` },
    { h: 'und, aber, oder, denn, sondern', html: `<p>Aceste conjuncții stau pe <b>poziția 0</b> — nu schimbă ordinea cuvintelor (verbul rămâne pe 2):</p>
<ul class="ex"><li>Ich lerne Deutsch, denn ich will in Deutschland arbeiten. — Învăț germana, pentru că vreau să lucrez în Germania.</li><li>Er ist müde, aber er arbeitet. — E obosit, dar lucrează.</li><li>Trinkst du Tee oder Kaffee? — Bei ceai sau cafea?</li><li>Das ist nicht MySQL, sondern PostgreSQL. — Nu e MySQL, ci PostgreSQL.</li></ul>
<div class="note"><b>denn</b> (pentru că) păstrează ordinea normală. <b>weil</b> (A2) trimite verbul la final.</div>` },
    { h: 'gern, lieber, am liebsten', html: `<p><b>gern</b> + verb = îmi place să…: <i>Ich koche gern.</i> — Îmi place să gătesc.<br><b>lieber</b> = prefer: <i>Ich trinke lieber Tee.</i><br><b>am liebsten</b> = cel mai mult îmi place: <i>Am liebsten lese ich.</i><br><b>nicht gern</b>: <i>Ich arbeite nicht gern am Wochenende.</i></p>` },
  ],
  exercises: [
    T('Gestern ___ ich müde. (sein)', 'war'),
    T('Wo ___ du gestern? (sein)', 'warst'),
    T('Wir ___ keine Zeit. (haben, trecut)', 'hatten'),
    T('Er ___ ein Problem mit dem Server. (haben, trecut)', 'hatte'),
    T('Ihr ___ im Urlaub. (sein, trecut)', 'wart'),
    M('Ich lerne Deutsch, ___ ich will in Deutschland arbeiten.', ['denn', 'aber', 'oder'], 'denn'),
    M('Er ist krank, ___ er kommt zur Arbeit.', ['denn', 'aber', 'oder'], 'aber'),
    M('Das ist kein Bug, ___ ein Feature.', ['aber', 'sondern', 'oder'], 'sondern', 'După negație: sondern = ci.'),
    O('Îmi place să gătesc.', 'Ich koche gern.'),
    O('Prefer să beau ceai.', 'Ich trinke lieber Tee.'),
    O('E obosit, dar lucrează.', 'Er ist müde, aber er arbeitet.'),
    T('Tradu: Ieri am fost acasă.', ['Gestern war ich zu Hause', 'Ich war gestern zu Hause'], ''),
  ],
},
];
