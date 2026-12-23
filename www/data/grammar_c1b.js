// Lecții de gramatică C1 (partea 2)
const T = (q, a, ex = '', hint = '') => ({ t: 'type', q, a: [].concat(a), ex, hint });
const M = (q, opts, a, ex = '') => ({ t: 'mc', q, opts, a: [a], ex });
const O = (q, a, ex = '') => ({ t: 'order', q, a: [].concat(a), ex });

export default [
{
  id: 'c1-09', level: 'C1', title: 'Ordinea cuvintelor avansată', sub: 'Vorfeld · Mittelfeld · Nachfeld · poziția lui nicht și a pronumelor',
  sections: [
    { h: 'Câmpurile propoziției', html: `<table><tr><th>Vorfeld</th><th>verb 1</th><th>Mittelfeld</th><th>verb 2</th><th>Nachfeld</th></tr>
<tr><td>Gestern</td><td>hat</td><td>der Techniker den Aufzug</td><td>repariert,</td><td>weil er stehen geblieben war.</td></tr></table>
<ul><li><b>Vorfeld</b> (locul 1): orice element pe care vrei să-l <b>scoți în evidență</b> sau care face legătura cu propoziția anterioară.</li>
<li><b>Mittelfeld</b>: <b>pronumele</b> vin primele (<i>Ich habe <b>es ihm</b> gestern gegeben</i>), apoi substantivele: dativ înaintea acuzativului (<i>dem Kunden die Rechnung</i>), dar pronume acuzativ înaintea celui dativ (<i>es ihm</i>).</li>
<li>Complementele circumstanțiale: <b>Te-Ka-Mo-Lo</b> — temporal, cauzal, modal, local: <i>Ich fahre <b>morgen wegen des Termins mit dem Zug nach Wien</b>.</i></li>
<li><b>Nachfeld</b> (după verbul 2): subordonate, comparații cu <b>als/wie</b>, elemente lungi: <i>Er hat mehr gearbeitet <b>als ich</b>.</i></li></ul>` },
    { h: 'Unde stă „nicht”?', html: `<ul><li>Negația întregii propoziții: <b>nicht</b> cât mai spre final, dar înainte de verbul 2, de prefixul separabil și de complementele strâns legate de verb: <i>Ich rufe ihn heute <b>nicht</b> an. Er fährt <b>nicht</b> nach Hause.</i></li>
<li>Negația unui singur element: <b>nicht</b> direct înaintea lui (adesea cu <b>sondern</b>): <i>Ich fahre <b>nicht morgen</b>, sondern übermorgen.</i></li></ul>
<ul class="ex"><li>Den Fehler hat zum Glück eine Kollegin entdeckt. — Eroarea a descoperit-o, din fericire, o colegă.</li><li>Ich habe es ihr gestern erklärt. — I-am explicat-o ieri.</li></ul>` },
  ],
  exercises: [
    M('Ordinea corectă a pronumelor:', ['Ich habe es ihm gegeben.', 'Ich habe ihm es gegeben.', 'Ich habe gegeben es ihm.'], 'Ich habe es ihm gegeben.'),
    M('Ordinea corectă a substantivelor:', ['Ich schicke dem Kunden die Rechnung.', 'Ich schicke die Rechnung dem Kunden ihm.', 'Ich schicke die dem Kunden Rechnung.'], 'Ich schicke dem Kunden die Rechnung.'),
    M('Te-Ka-Mo-Lo corect:', ['Ich fahre morgen wegen des Termins mit dem Zug nach Wien.', 'Ich fahre nach Wien mit dem Zug morgen wegen des Termins.', 'Ich fahre mit dem Zug morgen nach Wien wegen des Termins.'], 'Ich fahre morgen wegen des Termins mit dem Zug nach Wien.'),
    M('Negația întregii propoziții:', ['Ich rufe ihn heute nicht an.', 'Ich rufe nicht ihn heute an.', 'Ich rufe ihn nicht heute an.'], 'Ich rufe ihn heute nicht an.'),
    M('„Nu plec mâine, ci poimâine.”', ['Ich fahre nicht morgen, sondern übermorgen.', 'Ich fahre morgen nicht, aber übermorgen.', 'Ich fahre morgen nicht, sondern übermorgen nicht.'], 'Ich fahre nicht morgen, sondern übermorgen.'),
    M('Ce stă de obicei în Nachfeld?', ['comparația cu als', 'pronumele personal', 'verbul conjugat'], 'comparația cu als'),
    T('Er hat mehr gearbeitet ___ ich. (comparație, Nachfeld)', 'als'),
    O('I-am explicat-o ieri.', 'Ich habe es ihr gestern erklärt.'),
    O('Eroarea a descoperit-o, din fericire, o colegă.', 'Den Fehler hat zum Glück eine Kollegin entdeckt.'),
    O('Nu merge acasă.', 'Er fährt nicht nach Hause.'),
  ],
},
{
  id: 'c1-10', level: 'C1', title: 'Construcții verb-substantiv cu sens pasiv', sub: 'zur Anwendung kommen · in Kraft treten · Berücksichtigung finden',
  sections: [
    { h: 'Sens activ vs. pasiv', html: `<p>Multe construcții verb-substantiv (Funktionsverbgefüge) au <b>sens pasiv</b> fără să folosească <i>werden</i>. Sunt tipice pentru stilul oficial:</p>
<table><tr><th>construcție</th><th>= pasiv</th></tr>
<tr><td>zur Anwendung <b>kommen</b></td><td>angewendet werden</td></tr>
<tr><td>in Kraft <b>treten</b></td><td>gültig werden</td></tr>
<tr><td>Berücksichtigung <b>finden</b></td><td>berücksichtigt werden</td></tr>
<tr><td>Zustimmung / Anerkennung <b>finden</b></td><td>zugestimmt / anerkannt werden</td></tr>
<tr><td>zur Diskussion <b>stehen</b></td><td>diskutiert werden</td></tr>
<tr><td>in Vergessenheit <b>geraten</b></td><td>vergessen werden</td></tr>
<tr><td>unter Druck <b>geraten</b></td><td>unter Druck gesetzt werden</td></tr>
<tr><td>eine Änderung <b>erfahren</b></td><td>geändert werden</td></tr>
<tr><td>zum Abschluss <b>kommen</b></td><td>abgeschlossen werden</td></tr></table>` },
    { h: 'Perechi activ / pasiv', html: `<ul><li>in Gang <b>setzen</b> (activ) ↔ in Gang <b>kommen</b> (pasiv)</li>
<li>zur Verfügung <b>stellen</b> ↔ zur Verfügung <b>stehen</b></li>
<li>in Frage <b>stellen</b> ↔ in Frage <b>stehen</b> / infrage kommen</li>
<li>unter Druck <b>setzen</b> ↔ unter Druck <b>geraten / stehen</b></li>
<li>zum Ausdruck <b>bringen</b> ↔ zum Ausdruck <b>kommen</b></li></ul>
<ul class="ex"><li>Das neue Gesetz tritt am 1. Januar in Kraft. — Noua lege intră în vigoare la 1 ianuarie.</li><li>Ihre Einwände haben leider keine Berücksichtigung gefunden. — Obiecțiile dumneavoastră din păcate n-au fost luate în considerare.</li></ul>` },
  ],
  exercises: [
    M('„Das Gesetz wird gültig.” =', ['Das Gesetz tritt in Kraft.', 'Das Gesetz setzt in Kraft.', 'Das Gesetz stellt in Kraft.'], 'Das Gesetz tritt in Kraft.'),
    T('Das Verfahren kommt nächstes Jahr zur ___. (wird angewendet)', 'Anwendung'),
    T('Ihre Einwände haben keine Berücksichtigung ___. (wurden nicht berücksichtigt)', 'gefunden'),
    T('Der Plan steht zur ___. (wird diskutiert)', 'Diskussion'),
    T('Die Tradition ist in Vergessenheit ___. (wurde vergessen)', 'geraten'),
    M('Perechea pasivă a lui „in Gang setzen”:', ['in Gang kommen', 'in Gang stellen', 'in Gang bringen'], 'in Gang kommen'),
    M('„Die Laptops werden zur Verfügung gestellt.” — varianta cu sens pasiv:', ['Die Laptops stehen zur Verfügung.', 'Die Laptops stellen zur Verfügung.', 'Die Laptops kommen zur Verfügung.'], 'Die Laptops stehen zur Verfügung.'),
    T('Der Vorschlag fand breite ___. (a fost aprobat larg)', 'Zustimmung'),
    T('Das Projekt kommt im Mai zum ___. (va fi încheiat)', 'Abschluss'),
    O('Noua lege intră în vigoare la 1 ianuarie.', 'Das neue Gesetz tritt am 1. Januar in Kraft.'),
  ],
},
{
  id: 'c1-11', level: 'C1', title: 'Registre și stil', sub: 'colocvial · neutru · formal · literar',
  sections: [
    { h: 'Același lucru, alt registru', html: `<table><tr><th>colocvial</th><th>neutru</th><th>formal / scris</th></tr>
<tr><td>kriegen</td><td>bekommen</td><td>erhalten</td></tr>
<tr><td>klappen</td><td>funktionieren</td><td>gelingen</td></tr>
<tr><td>gucken</td><td>sehen</td><td>betrachten</td></tr>
<tr><td>Bescheid sagen</td><td>informieren</td><td>in Kenntnis setzen</td></tr>
<tr><td>kapieren</td><td>verstehen</td><td>nachvollziehen</td></tr>
<tr><td>abhauen</td><td>weggehen</td><td>sich entfernen</td></tr>
<tr><td>total</td><td>sehr</td><td>äußerst</td></tr>
<tr><td>wegen dem Wetter</td><td>—</td><td>wegen des Wetters</td></tr></table>
<div class="tip">„wegen + dativ” e foarte răspândit în vorbire, dar în scris și la examen folosește genitivul.</div>` },
    { h: 'Marcatori ai stilului literar', html: `<ul><li><b>Präteritum</b> ca timp narativ, inclusiv forme rare: <i>er buk, sie schwor, es ward</i> (arhaic).</li>
<li><b>Konjunktiv II</b> cu forme proprii: <i>er käme, sie ginge, es bedürfte</i> în loc de <i>würde</i>.</li>
<li><b>Genitivul</b> antepus: <i>des Königs Tochter</i>, <i>Goethes Werke</i>.</li>
<li>Inversiuni și propoziții participiale: <i>In Gedanken versunken, ging sie nach Hause.</i></li></ul>
<ul class="ex"><li>Wir möchten Sie davon in Kenntnis setzen, dass … — Dorim să vă aducem la cunoștință că …</li><li>Die Ergebnisse lassen sich gut nachvollziehen. — Rezultatele pot fi bine înțelese.</li></ul>` },
  ],
  exercises: [
    M('Varianta formală pentru „kriegen”:', ['erhalten', 'kapieren', 'gucken'], 'erhalten'),
    M('Varianta formală pentru „Bescheid sagen”:', ['in Kenntnis setzen', 'abhauen', 'klappen'], 'in Kenntnis setzen'),
    M('Varianta colocvială pentru „funktionieren”:', ['klappen', 'gelingen', 'betrachten'], 'klappen'),
    T('In einer E-Mail an die Behörde: „Ich habe Ihren Brief ___.” (bekommen, formal)', 'erhalten'),
    T('Formal: Das Treffen fiel wegen ___ Wetters aus.', 'des'),
    M('Care propoziție e literară?', ['In Gedanken versunken, ging sie nach Hause.', 'Sie ist total nachdenklich heimgegangen.', 'Sie hat gedacht und ist gegangen.'], 'In Gedanken versunken, ging sie nach Hause.'),
    M('„Das ist sehr wichtig.” — varianta formală:', ['Das ist äußerst wichtig.', 'Das ist total wichtig.', 'Das ist mega wichtig.'], 'Das ist äußerst wichtig.'),
    T('Formal pentru „kapieren”: ___', ['nachvollziehen', 'verstehen']),
    M('Konjunktiv II literar pentru „würde kommen”:', ['käme', 'kam', 'kommte'], 'käme'),
    O('Dorim să vă aducem la cunoștință că data se schimbă.', 'Wir möchten Sie davon in Kenntnis setzen, dass sich der Termin ändert.'),
  ],
},
{
  id: 'c1-12', level: 'C1', title: 'Timpurile în narațiunea istorică', sub: 'Präteritum · Plusquamperfekt · prezentul istoric · „sollte … werden”',
  sections: [
    { h: 'Cum povestești istoria', html: `<ul><li><b>Präteritum</b> — firul principal al narațiunii: <i>1989 <b>fiel</b> die Mauer.</i></li>
<li><b>Plusquamperfekt</b> — ce se întâmplase <b>înainte</b>: <i>Monatelang <b>hatten</b> Menschen <b>demonstriert</b>.</i></li>
<li><b>Prezentul istoric</b> — în documentare și tabele cronologice, pentru dramatism: <i>1492: Kolumbus <b>erreicht</b> Amerika.</i></li>
<li><b>Viitorul în trecut</b> — ce urma să se întâmple, privit din trecut: <b>sollte</b> + infinitiv sau <b>würde</b> + infinitiv: <i>Niemand ahnte, dass dieser Tag die Welt verändern <b>sollte</b>. Er <b>sollte</b> später Kanzler <b>werden</b>.</i></li></ul>` },
    { h: 'Expresii utile', html: `<ul class="ex"><li>Damals ahnte noch niemand, dass … — Pe atunci nimeni nu bănuia că …</li>
<li>Im Laufe des 19. Jahrhunderts … — De-a lungul secolului al XIX-lea …</li>
<li>Kurz zuvor hatte die Regierung neue Gesetze erlassen. — Cu puțin înainte, guvernul emisese legi noi.</li>
<li>Es sollte noch zehn Jahre dauern, bis … — Aveau să mai treacă zece ani până …</li>
<li>Zu jener Zeit war das Land geteilt. — Pe vremea aceea țara era divizată.</li></ul>
<div class="tip">„sollte” aici nu înseamnă obligație, ci „avea să”: <i>Es <b>sollte</b> anders kommen.</i> — Avea să fie altfel.</div>` },
  ],
  exercises: [
    T('1989 ___ die Mauer. (fallen, Präteritum)', 'fiel'),
    T('Monatelang hatten Menschen ___. (demonstrieren, Plusquamperfekt)', 'demonstriert'),
    M('„El avea să devină mai târziu cancelar.”', ['Er sollte später Kanzler werden.', 'Er musste später Kanzler werden.', 'Er wollte später Kanzler werden.'], 'Er sollte später Kanzler werden.'),
    M('„Es sollte anders kommen.” înseamnă:', ['Avea să fie altfel.', 'Trebuia să fie altfel.', 'Ar fi trebuit să fie altfel.'], 'Avea să fie altfel.'),
    M('Ce timp folosesc tabelele cronologice pentru dramatism?', ['prezentul istoric', 'Plusquamperfekt', 'Futur II'], 'prezentul istoric'),
    T('Kurz zuvor ___ die Regierung neue Gesetze erlassen. (Plusquamperfekt)', 'hatte'),
    T('Es sollte noch zehn Jahre ___, bis die Grenze fiel. (dauern)', 'dauern'),
    T('Damals ___ noch niemand, was kommen würde. (ahnen, Präteritum)', 'ahnte'),
    O('Pe vremea aceea țara era divizată.', 'Zu jener Zeit war das Land geteilt.'),
    O('Nimeni nu bănuia că această zi avea să schimbe lumea.', 'Niemand ahnte, dass dieser Tag die Welt verändern sollte.'),
  ],
},
{
  id: 'c1-13', level: 'C1', title: 'Formarea cuvintelor (avansat)', sub: '-weise · -mäßig · -erweise · -haft · -los · -fähig · -wert',
  sections: [
    { h: 'Adverbe și adjective derivate', html: `<table><tr><th>sufix</th><th>sens</th><th>exemple</th></tr>
<tr><td><b>-erweise</b></td><td>comentariu al vorbitorului</td><td><b>glücklicherweise</b>, <b>überraschenderweise</b>, <b>verständlicherweise</b></td></tr>
<tr><td><b>-weise</b> (din substantiv)</td><td>mod, măsură</td><td><b>teilweise</b>, <b>schrittweise</b>, <b>beispielsweise</b>, <b>ausnahmsweise</b></td></tr>
<tr><td><b>-mäßig</b></td><td>în privința / conform</td><td><b>zeitmäßig</b>, <b>regelmäßig</b>, <b>planmäßig</b></td></tr>
<tr><td><b>-haft</b></td><td>având caracterul</td><td><b>vorbildhaft</b>, <b>fehlerhaft</b>, <b>beispielhaft</b></td></tr>
<tr><td><b>-los</b></td><td>fără</td><td><b>arbeitslos</b>, <b>kostenlos</b>, <b>ratlos</b></td></tr>
<tr><td><b>-fähig</b></td><td>capabil de</td><td><b>teamfähig</b>, <b>zahlungsfähig</b>, <b>belastbar</b> (dar: -bar)</td></tr>
<tr><td><b>-wert / -würdig</b></td><td>care merită</td><td><b>lesenswert</b>, <b>sehenswert</b>, <b>fragwürdig</b></td></tr>
<tr><td><b>-gemäß</b></td><td>conform cu</td><td><b>fristgemäß</b>, <b>ordnungsgemäß</b></td></tr></table>` },
    { h: 'Prefixe verbale care schimbă sensul', html: `<ul><li><b>ver-</b> (greșit / prea mult): <i>sich <b>ver</b>sprechen</i> (a greși vorbind), <i><b>ver</b>salzen</i> (a săra prea tare)</li>
<li><b>be-</b> (face verbul tranzitiv): <i>antworten <b>auf</b> → <b>be</b>antworten</i> + acuzativ</li>
<li><b>er-</b> (rezultat / început): <i><b>er</b>blühen, <b>er</b>arbeiten</i></li>
<li><b>zer-</b> (distrugere): <i><b>zer</b>brechen, <b>zer</b>stören</i></li>
<li><b>ent-</b> (îndepărtare): <i><b>ent</b>fernen, <b>ent</b>lasten</i></li></ul>
<ul class="ex"><li>Glücklicherweise wurde niemand verletzt. — Din fericire nimeni n-a fost rănit.</li><li>Das Buch ist absolut lesenswert. — Cartea merită absolut citită.</li></ul>` },
  ],
  exercises: [
    T('___ wurde niemand verletzt. (din fericire)', 'Glücklicherweise'),
    T('Die Reform wird ___ umgesetzt. (pas cu pas)', 'schrittweise'),
    T('Heute darfst du ___ länger aufbleiben. (în mod excepțional)', 'ausnahmsweise'),
    T('Das Buch ist absolut ___. (merită citit)', 'lesenswert'),
    T('Der Eintritt ist ___. (fără cost)', 'kostenlos'),
    M('„o persoană care lucrează bine în echipă”', ['teamfähig', 'teamlos', 'teamhaft'], 'teamfähig'),
    M('„Die Software ist ___.” (are erori)', ['fehlerhaft', 'fehlerlos', 'fehlerwert'], 'fehlerhaft'),
    M('„a răspunde la o întrebare” cu prefix be-:', ['eine Frage beantworten', 'auf eine Frage beantworten', 'eine Frage verantworten'], 'eine Frage beantworten'),
    T('Die Suppe ist ___. (sărată prea tare, salzen)', 'versalzen'),
    T('Die Rechnung wurde ___ bezahlt. (la termen, Frist)', 'fristgemäß'),
  ],
},
{
  id: 'c1-14', level: 'C1', title: 'Perechi de cuvinte și comparații fixe', sub: 'ab und zu · kurz und bündig · schlafen wie ein Murmeltier',
  sections: [
    { h: 'Perechi fixe (Paarformeln)', html: `<p>Două cuvinte legate prin <b>und / oder</b>, adesea cu rimă sau aliterație. Ordinea nu se schimbă!</p>
<ul><li><b>ab und zu</b> — din când în când</li><li><b>nach und nach</b> — treptat</li><li><b>kurz und bündig</b> — scurt și la obiect</li><li><b>klipp und klar</b> — foarte clar</li>
<li><b>hin und her</b> — încoace și încolo</li><li><b>mit Kind und Kegel</b> — cu toată familia</li><li><b>Hab und Gut</b> — toată averea</li><li><b>fix und fertig</b> — terminat, epuizat</li>
<li><b>Schritt für Schritt</b> — pas cu pas</li><li><b>über kurz oder lang</b> — mai devreme sau mai târziu</li><li><b>weit und breit</b> — în toată zona</li><li><b>ganz und gar</b> — cu totul</li></ul>` },
    { h: 'Comparații fixe', html: `<ul><li>schlafen <b>wie ein Murmeltier</b> — a dormi buștean</li><li>frieren <b>wie ein Schneider</b> — a tremura de frig</li>
<li>arbeiten <b>wie ein Pferd</b> — a munci ca un cal</li><li>wie <b>Hund und Katze</b> sein — a se înțelege ca câinele cu pisica</li>
<li><b>wie ein Elefant im Porzellanladen</b> — ca un elefant într-un magazin de porțelanuri</li><li><b>dumm wie Bohnenstroh</b> — prost ca noaptea</li>
<li><b>wie aus dem Ei gepellt</b> — ca scos din cutie</li><li><b>wie auf heißen Kohlen sitzen</b> — a sta ca pe ghimpi</li></ul>
<div class="tip">Compară cu româna: uneori imaginea e aceeași (Hund und Katze), alteori total diferită (Murmeltier = buștean).</div>` },
  ],
  exercises: [
    T('Wir gehen ab ___ zu ins Kino.', 'und'),
    T('Sag es mir kurz und ___. (scurt și la obiect)', 'bündig'),
    T('Nach der Wanderung war ich fix und ___. (epuizat)', 'fertig'),
    M('„mit Kind und Kegel” înseamnă:', ['cu toată familia', 'cu jucării', 'fără bagaje'], 'cu toată familia'),
    M('„a dormi buștean” în germană:', ['schlafen wie ein Murmeltier', 'schlafen wie ein Pferd', 'schlafen wie ein Schneider'], 'schlafen wie ein Murmeltier'),
    T('Die beiden streiten wie Hund und ___.', 'Katze'),
    M('„Ich habe es dir klipp und klar gesagt.” =', ['Ți-am spus-o foarte clar.', 'Ți-am spus-o pe scurt.', 'Ți-am spus-o în glumă.'], 'Ți-am spus-o foarte clar.'),
    T('Über kurz oder ___ müssen wir umziehen. (mai devreme sau mai târziu)', 'lang'),
    M('„a sta ca pe ghimpi”:', ['wie auf heißen Kohlen sitzen', 'wie aus dem Ei gepellt sein', 'wie ein Pferd arbeiten'], 'wie auf heißen Kohlen sitzen'),
    T('Er benimmt sich wie ein Elefant im ___.', 'Porzellanladen'),
  ],
},
{
  id: 'c1-15', level: 'C1', title: 'Descrierea datelor și a graficelor', sub: 'steigen um/auf · der Anteil · sich verdoppeln · im Vergleich zu',
  sections: [
    { h: 'Creștere, scădere, stagnare', html: `<table><tr><th>verb</th><th>substantiv</th></tr>
<tr><td>steigen, zunehmen, wachsen</td><td>der Anstieg, die Zunahme, das Wachstum</td></tr>
<tr><td>sinken, abnehmen, zurückgehen</td><td>der Rückgang, die Abnahme</td></tr>
<tr><td>sich verdoppeln / halbieren</td><td>die Verdopplung / Halbierung</td></tr>
<tr><td>stagnieren, gleich bleiben</td><td>die Stagnation</td></tr>
<tr><td>schwanken</td><td>die Schwankung</td></tr></table>
<p><b>um</b> = diferența, <b>auf</b> = valoarea finală, <b>von … auf</b> = de la … la:</p>
<ul><li>Der Umsatz stieg <b>um</b> 10 % (cu 10 %).</li><li>Der Umsatz stieg <b>auf</b> 2 Mio. Euro (la 2 mil.).</li><li>Die Zahl sank <b>von</b> 500 <b>auf</b> 300.</li></ul>` },
    { h: 'Formule pentru prezentare', html: `<ul class="ex"><li>Die Grafik zeigt / veranschaulicht … — Graficul arată / ilustrează …</li>
<li>Der Anteil der Frauen liegt bei 40 Prozent. — Ponderea femeilor e de 40 %.</li>
<li>Im Vergleich zum Vorjahr ist die Zahl deutlich gestiegen. — Comparativ cu anul anterior, numărul a crescut clar.</li>
<li>Auffällig ist, dass … — Remarcabil este că …</li>
<li>Den größten Anteil machen … aus. — Cea mai mare pondere o au …</li>
<li>Daraus lässt sich schließen, dass … — De aici se poate deduce că …</li></ul>
<div class="tip">Adverbe pentru nuanță: <b>leicht, geringfügig</b> (puțin) · <b>deutlich, erheblich, stark</b> (mult) · <b>sprunghaft</b> (brusc) · <b>kontinuierlich</b> (constant).</div>` },
  ],
  exercises: [
    T('Der Umsatz stieg ___ 10 Prozent. (cu)', 'um'),
    T('Der Umsatz stieg ___ 2 Millionen Euro. (la)', 'auf'),
    T('Die Zahl sank von 500 ___ 300.', 'auf'),
    M('Substantivul pentru „zurückgehen”:', ['der Rückgang', 'der Zurückgang', 'die Rückgehung'], 'der Rückgang'),
    T('Der Anteil der Frauen liegt ___ 40 Prozent.', 'bei'),
    T('Im Vergleich ___ Vorjahr ist die Zahl gestiegen.', 'zum'),
    M('„a crescut brusc”:', ['ist sprunghaft gestiegen', 'ist geringfügig gestiegen', 'ist kontinuierlich gestiegen'], 'ist sprunghaft gestiegen'),
    T('Die Zahl der Nutzer hat sich ___. (s-a dublat, verdoppeln)', 'verdoppelt'),
    M('„Remarcabil este că …”', ['Auffällig ist, dass …', 'Auffällig hat, dass …', 'Auffallend wird, dass …'], 'Auffällig ist, dass …'),
    O('De aici se poate deduce că cererea crește.', 'Daraus lässt sich schließen, dass die Nachfrage steigt.'),
  ],
},
];
