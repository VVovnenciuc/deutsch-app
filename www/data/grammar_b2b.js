// Lecții de gramatică B2 (partea 2)
const T = (q, a, ex = '', hint = '') => ({ t: 'type', q, a: [].concat(a), ex, hint });
const M = (q, opts, a, ex = '') => ({ t: 'mc', q, opts, a: [a], ex });
const O = (q, a, ex = '') => ({ t: 'order', q, a: [].concat(a), ex });

export default [
{
  id: 'b2-11', level: 'B2', title: 'Presupuneri: viitorul și modalele subiective', sub: 'wird wohl · muss · dürfte · kann · soll · will',
  sections: [
    { h: 'Cât de sigur ești?', html: `<table><tr><th>siguranță</th><th>formă</th><th>exemplu</th></tr>
<tr><td>~100%</td><td>müssen</td><td>Der Server <b>muss</b> neu gestartet worden sein.</td></tr>
<tr><td>~90%</td><td>werden + wohl</td><td>Er <b>wird wohl</b> im Stau stehen.</td></tr>
<tr><td>~75%</td><td>dürfte (K II)</td><td>Das <b>dürfte</b> die Ursache sein.</td></tr>
<tr><td>~50%</td><td>können / könnte</td><td>Das <b>könnte</b> am Index liegen.</td></tr>
<tr><td>auzit de la alții</td><td>sollen</td><td>Die neue Version <b>soll</b> viel schneller sein.</td></tr>
<tr><td>afirmă despre sine</td><td>wollen</td><td>Er <b>will</b> das nicht gewusst haben.</td></tr></table>
<p><b>Futur II</b> (presupunere despre trecut): werden + participiu + haben/sein: <i>Er <b>wird</b> den Zug <b>verpasst haben</b>.</i> — Probabil a pierdut trenul.</p>
<p>Infinitiv trecut cu modal: participiu + haben/sein: <i>Sie <b>muss</b> es <b>vergessen haben</b>.</i></p>` },
  ],
  exercises: [
    M('„Probabil stă în trafic.”', ['Er wird wohl im Stau stehen.', 'Er will im Stau stehen.', 'Er soll im Stau stehen haben.'], 'Er wird wohl im Stau stehen.'),
    M('„Se zice că noua versiune e mult mai rapidă.”', ['Die neue Version soll viel schneller sein.', 'Die neue Version will viel schneller sein.', 'Die neue Version muss viel schneller sein.'], 'Die neue Version soll viel schneller sein.'),
    M('„Pretinde că n-a știut asta.”', ['Er will das nicht gewusst haben.', 'Er soll das nicht gewusst haben.', 'Er muss das nicht wissen.'], 'Er will das nicht gewusst haben.'),
    T('Das ___ die Ursache sein. (dürfen, ~75%)', 'dürfte'),
    T('Sie muss es vergessen ___.', 'haben'),
    T('Er wird den Zug verpasst ___. (Futur II)', 'haben'),
    T('Er wird nach Hause gegangen ___. (Futur II, sein)', 'sein'),
    T('Das ___ am Index liegen. (können, K II, ~50%)', 'könnte'),
    O('Probabil a pierdut trenul.', 'Er wird den Zug verpasst haben.'),
    O('Asta ar putea fi din cauza indexului.', 'Das könnte am Index liegen.'),
  ],
},
{
  id: 'b2-12', level: 'B2', title: 'Infinitivul: forme avansate', sub: 'scheinen zu · haben/sein zu · Infinitiv Perfekt',
  sections: [
    { h: 'Construcții', html: `<ul><li><b>scheinen zu</b> = a părea: <i>Der Server <b>scheint</b> überlastet <b>zu</b> sein.</i></li>
<li><b>haben zu</b> = a trebui (obligație): <i>Sie <b>haben</b> die Regeln <b>zu</b> beachten.</i></li>
<li><b>sein zu</b> = poate/trebuie (pasiv): <i>Das <b>ist</b> leicht <b>zu</b> erklären.</i></li>
<li><b>brauchen nicht zu / nur zu</b> = nu trebuie / trebuie doar: <i>Du <b>brauchst</b> nur an<b>zu</b>rufen.</i></li>
<li><b>Infinitiv Perfekt</b> (anterioritate): participiu + zu haben/sein: <i>Ich bin froh, das Projekt abgeschlossen <b>zu haben</b>.</i> · <i>Er behauptet, nie dort gewesen <b>zu sein</b>.</i></li>
<li><b>Infinitiv pasiv</b>: <i>Die Daten müssen gesichert <b>werden</b>.</i> · <i>Ich hoffe, eingeladen <b>zu werden</b>.</i></li></ul>
<ul class="ex"><li>Das Problem scheint gelöst zu sein. — Problema pare rezolvată.</li><li>Ich erinnere mich, das Backup gemacht zu haben. — Îmi amintesc că am făcut backup-ul.</li><li>Du brauchst dir keine Sorgen zu machen. — Nu trebuie să-ți faci griji.</li></ul>` },
  ],
  exercises: [
    T('Der Server scheint überlastet ___ sein.', 'zu'),
    T('Sie ___ die Regeln zu beachten. (haben)', 'haben'),
    T('Du brauchst nur an___rufen.', 'zu'),
    T('Ich bin froh, das Projekt abgeschlossen zu ___.', 'haben'),
    T('Er behauptet, nie dort gewesen zu ___.', 'sein'),
    T('Ich hoffe, eingeladen zu ___.', 'werden'),
    M('„Nu trebuie să-ți faci griji.”', ['Du brauchst dir keine Sorgen zu machen.', 'Du musst dir keine Sorgen zu machen.', 'Du brauchst dir keine Sorgen machen zu.'], 'Du brauchst dir keine Sorgen zu machen.'),
    O('Problema pare rezolvată.', 'Das Problem scheint gelöst zu sein.'),
    O('Îmi amintesc că am făcut backup-ul.', 'Ich erinnere mich, das Backup gemacht zu haben.'),
  ],
},
{
  id: 'b2-13', level: 'B2', title: 'Relative cu wer, was și genitiv', sub: 'Wer …, (der) … · alles, was … · dessen / deren',
  sections: [
    { h: 'wer / was ca subiect general', html: `<ul><li><b>Wer</b> … , <b>der</b> … = cine …, acela …: <i>Wer zu spät kommt, (der) muss warten.</i> · <i>Wer Fragen hat, kann mich anrufen.</i></li>
<li><b>Was</b> … , <b>das</b> … = ce …, aceea …: <i>Was du heute kannst besorgen, das verschiebe nicht auf morgen.</i></li>
<li><b>was</b> după o propoziție întreagă: <i>Der Server ist ausgefallen, <b>was</b> niemand erwartet hatte.</i></li></ul>` },
    { h: 'Genitiv relativ', html: `<p><b>dessen</b> (m/n), <b>deren</b> (f/pl) + substantiv fără articol:</p>
<ul class="ex"><li>Der Kollege, dessen Laptop kaputt ist, arbeitet heute im Büro. — Colegul al cărui laptop e stricat lucrează azi la birou.</li><li>Die Firma, deren Server wir betreuen, wächst schnell. — Firma ale cărei servere le administrăm crește repede.</li><li>Die Kunden, deren Daten betroffen sind, wurden informiert. — Clienții ale căror date sunt afectate au fost informați.</li></ul>` },
  ],
  exercises: [
    T('___ Fragen hat, kann mich anrufen.', 'Wer'),
    T('Der Server ist ausgefallen, ___ niemand erwartet hatte.', 'was'),
    T('Der Kollege, ___ Laptop kaputt ist, arbeitet im Büro.', 'dessen'),
    T('Die Firma, ___ Server wir betreuen, wächst.', 'deren'),
    T('Die Kunden, ___ Daten betroffen sind, wurden informiert.', 'deren'),
    T('Das Projekt, ___ Leiter ich bin, ist fertig.', 'dessen'),
    M('Wer zu spät kommt, ___ muss warten.', ['der', 'den', 'dem'], 'der'),
    M('Das ist alles, ___ ich weiß.', ['was', 'das', 'wer'], 'was'),
    O('Cine are întrebări mă poate suna.', 'Wer Fragen hat, kann mich anrufen.'),
  ],
},
{
  id: 'b2-14', level: 'B2', title: 'Conectori de text', sub: 'zunächst · anschließend · darüber hinaus · folglich · somit',
  sections: [
    { h: 'Ca să scrii coerent', html: `<table><tr><th>funcție</th><th>conectori</th></tr>
<tr><td>ordine</td><td>zunächst, zuerst, anschließend, daraufhin, schließlich, zuletzt</td></tr>
<tr><td>adăugare</td><td>außerdem, darüber hinaus, zudem, ferner, nicht zuletzt</td></tr>
<tr><td>consecință</td><td>folglich, somit, daher, deshalb, infolgedessen</td></tr>
<tr><td>opoziție</td><td>jedoch, allerdings, hingegen, dagegen</td></tr>
<tr><td>exemplu</td><td>beispielsweise, zum Beispiel, etwa, insbesondere</td></tr>
<tr><td>concluzie</td><td>zusammenfassend, abschließend, alles in allem, kurz gesagt</td></tr></table>
<p>Sunt adverbe: stau pe poziția 1 sau în interior; verbul rămâne pe locul 2: <i>Zunächst <b>wird</b> ein Backup erstellt. Anschließend <b>spielen</b> wir das Update ein.</i></p>
<div class="note">Exemplu de raport: <i>Zunächst wurde die Ursache analysiert. Daraufhin wurde ein Patch eingespielt. Darüber hinaus haben wir die Überwachung verbessert. Folglich ist das Risiko eines erneuten Ausfalls gering.</i></div>` },
  ],
  exercises: [
    M('Ordinea: „___ wird ein Backup erstellt.” (mai întâi)', ['Zunächst', 'Folglich', 'Jedoch'], 'Zunächst'),
    M('„___ spielen wir das Update ein.” (apoi)', ['Anschließend', 'Allerdings', 'Zudem'], 'Anschließend'),
    M('Consecință: „Der Index fehlt, ___ ist die Abfrage langsam.”', ['folglich', 'zudem', 'beispielsweise'], 'folglich'),
    M('Adăugare: „___ haben wir die Überwachung verbessert.”', ['Darüber hinaus', 'Folglich', 'Hingegen'], 'Darüber hinaus'),
    M('Concluzie: „___ kann man sagen, dass …”', ['Zusammenfassend', 'Zunächst', 'Ferner'], 'Zusammenfassend'),
    T('Zunächst ___ die Ursache analysiert. (werden, Präteritum pasiv)', 'wurde'),
    O('Mai întâi se face un backup.', 'Zunächst wird ein Backup erstellt.'),
    O('În concluzie, riscul e mic.', 'Zusammenfassend ist das Risiko gering.'),
  ],
},
{
  id: 'b2-15', level: 'B2', title: 'Comparație avansată', sub: 'immer + comparativ · umso · je … desto · weitaus',
  sections: [
    { h: 'Nuanțe', html: `<ul><li><b>immer + comparativ</b> = tot mai: <i>Die Datenbank wird <b>immer größer</b>.</i></li>
<li><b>je … desto/umso</b>: <i>Je früher wir anfangen, desto eher sind wir fertig.</i></li>
<li><b>umso + comparativ</b>, <b>als</b> / <b>weil</b>: <i>Das ist <b>umso wichtiger</b>, als wir keine Backups haben.</i></li>
<li>Intensificare: <b>viel / weitaus / deutlich</b> + comparativ: <i>deutlich schneller, weitaus teurer</i>.</li>
<li>Superlativ atributiv: <i>die <b>schnellste</b> Lösung</i>, <i>einer der <b>wichtigsten</b> Punkte</i> (genitiv plural!).</li>
<li>Egalitate / diferență: <i>genauso … wie, nicht so … wie, anders als, doppelt so … wie</i>.</li></ul>
<ul class="ex"><li>Die Preise steigen immer weiter. — Prețurile cresc tot mai mult.</li><li>Das ist einer der häufigsten Fehler. — E una dintre cele mai frecvente greșeli.</li><li>Die neue Lösung ist doppelt so schnell wie die alte. — Noua soluție e de două ori mai rapidă decât cea veche.</li></ul>` },
  ],
  exercises: [
    T('Die Datenbank wird immer ___. (groß)', 'größer'),
    T('Je früher wir anfangen, ___ eher sind wir fertig.', ['desto', 'umso']),
    T('Das ist einer der ___ Fehler. (häufig, superlativ)', 'häufigsten'),
    T('Die neue Lösung ist doppelt so schnell ___ die alte.', 'wie'),
    T('Das ist ___ wichtiger, als wir keine Backups haben. (cu atât mai)', 'umso'),
    T('Das ist die ___ Lösung. (schnell, superlativ)', 'schnellste'),
    M('„mult mai scump”:', ['weitaus teurer', 'weit teuer', 'mehr teuer'], 'weitaus teurer'),
    O('Prețurile cresc tot mai mult.', 'Die Preise steigen immer weiter.'),
    O('E una dintre cele mai frecvente greșeli.', 'Das ist einer der häufigsten Fehler.'),
  ],
},
{
  id: 'b2-16', level: 'B2', title: 'Discuție și negociere (Sprechen)', sub: 'propunere · obiecție · compromis · prezentare',
  sections: [
    { h: 'Fraze pentru discuție (Goethe B2 Sprechen)', html: `<table><tr><th>funcție</th><th>Redemittel</th></tr>
<tr><td>a propune</td><td>Ich schlage vor, dass … · Wie wäre es, wenn wir … · Was hältst du davon, …?</td></tr>
<tr><td>a fi de acord</td><td>Das ist eine gute Idee. · Da stimme ich dir voll zu. · Genau das denke ich auch.</td></tr>
<tr><td>a obiecta politicos</td><td>Da habe ich Bedenken. · Das sehe ich etwas anders. · Ich bin mir nicht sicher, ob …</td></tr>
<tr><td>a argumenta</td><td>Dafür spricht, dass … · Dagegen spricht, dass … · Ein wichtiger Aspekt ist …</td></tr>
<tr><td>compromis</td><td>Könnten wir uns darauf einigen, dass …? · Lass uns einen Kompromiss finden.</td></tr>
<tr><td>prezentare</td><td>Ich möchte heute über … sprechen. · Zunächst …, danach … · Zum Schluss fasse ich zusammen.</td></tr>
<tr><td>a câștiga timp</td><td>Das ist eine interessante Frage. · Lassen Sie mich kurz überlegen.</td></tr></table>` },
  ],
  exercises: [
    T('Ich schlage ___, dass wir morgen anfangen.', 'vor'),
    T('Wie ___ es, wenn wir das testen? (K II, sein)', 'wäre'),
    T('Was hältst du ___, das zu automatisieren?', 'davon'),
    T('Da habe ich ___. (rezerve)', 'Bedenken'),
    T('___ spricht, dass es billiger ist. (pentru asta)', 'Dafür'),
    T('Könnten wir uns ___ einigen? (asupra asta)', 'darauf'),
    M('Obiecție politicoasă:', ['Das sehe ich etwas anders.', 'Das ist Quatsch.', 'Nein, falsch.'], 'Das sehe ich etwas anders.'),
    O('Aș vrea să vorbesc azi despre securitate.', 'Ich möchte heute über Sicherheit sprechen.'),
    O('Lasă-mă să mă gândesc puțin.', 'Lassen Sie mich kurz überlegen.'),
  ],
},
{
  id: 'b2-17', level: 'B2', title: 'Scriere formală (Schreiben)', sub: 'reclamație · forum · raport · e-mail către superior',
  sections: [
    { h: 'Reclamație (Beschwerde)', html: `<div class="note">Sehr geehrte Damen und Herren,<br>ich wende mich an Sie, weil ich mit Ihrem Service leider nicht zufrieden bin. Am 3. Mai habe ich … bestellt. Bis heute ist jedoch … Ich erwarte daher, dass Sie … Sollte ich bis zum … keine Antwort erhalten, sehe ich mich gezwungen, …<br>Mit freundlichen Grüßen</div>` },
    { h: 'Fraze utile', html: `<ul><li><b>Introducere:</b> Ich wende mich an Sie, weil … · Bezug nehmend auf Ihr Schreiben vom …</li>
<li><b>Descriere:</b> Leider musste ich feststellen, dass … · Es handelt sich um …</li>
<li><b>Cerere:</b> Ich bitte Sie daher, … · Ich erwarte, dass … · Es wäre schön, wenn …</li>
<li><b>Opinie (forum):</b> Ich vertrete die Ansicht, dass … · Aus meiner Erfahrung kann ich sagen, … · Einerseits …, andererseits …</li>
<li><b>Încheiere:</b> Ich hoffe auf eine baldige Lösung. · Für Rückfragen stehe ich gern zur Verfügung.</li></ul>
<div class="tip">La examenul Goethe B2: Schreiben Teil 1 = opinie pe forum (~150 cuvinte), Teil 2 = mesaj formal (~100 cuvinte). Exersează-le cu Profesorul AI.</div>` },
  ],
  exercises: [
    T('Ich ___ mich an Sie, weil ich nicht zufrieden bin.', 'wende'),
    T('Leider musste ich ___, dass die Ware beschädigt ist.', 'feststellen'),
    T('Ich bitte Sie ___, den Betrag zu erstatten.', 'daher'),
    T('Ich vertrete die ___, dass Homeoffice produktiver ist.', 'Ansicht'),
    T('Ich hoffe auf eine ___ Lösung. (baldig)', 'baldige'),
    M('Început de reclamație formală:', ['Ich wende mich an Sie, weil …', 'Hey, ich hab ein Problem …', 'Also, wisst ihr …'], 'Ich wende mich an Sie, weil …'),
    M('Încheiere formală:', ['Für Rückfragen stehe ich gern zur Verfügung.', 'Tschüss und so.', 'Bis dann!'], 'Für Rückfragen stehe ich gern zur Verfügung.'),
    O('Vă rog să-mi rambursați suma.', 'Ich bitte Sie, mir den Betrag zu erstatten.'),
  ],
},
{
  id: 'b2-18', level: 'B2', title: 'Verbe cu prefix: sens schimbat', sub: 'über-, unter-, um-, durch- (separabile sau nu)',
  sections: [
    { h: 'Același prefix, două sensuri', html: `<p>Prefixele <b>über-, unter-, um-, durch-, wieder-</b> pot fi separabile (accent pe prefix, sens concret) sau neseparabile (accent pe verb, sens figurat).</p>
<table><tr><th>separabil (concret)</th><th>neseparabil (figurat)</th></tr>
<tr><td>Er <b>setzt</b> mit der Fähre <b>über</b>. (trece cu bacul)</td><td>Er <b>übersetzt</b> den Text. (traduce)</td></tr>
<tr><td>Ich <b>ziehe</b> mich <b>um</b>. (mă schimb)</td><td>Das Projekt <b>umfasst</b> drei Phasen. (cuprinde)</td></tr>
<tr><td>Ich <b>stelle</b> die Möbel <b>um</b>. (rearanjez)</td><td>Wir <b>umgehen</b> das Problem. (ocolim)</td></tr>
<tr><td>Er <b>kommt</b> morgen <b>wieder</b>. (revine)</td><td>Ich <b>wiederhole</b> die Frage. (repet)</td></tr>
<tr><td>Er <b>bricht</b> den Stock <b>durch</b>. (rupe în două)</td><td>Wir <b>durchsuchen</b> die Logs. (căutăm prin)</td></tr></table>
<p>Verbe neseparabile frecvente: übernehmen, überprüfen, überzeugen, überweisen, unterschreiben, unterstützen, unterbrechen, untersuchen, wiederholen, durchsuchen.</p>
<p>Separabile frecvente: umziehen, umsteigen, umtauschen, umbauen, untergehen, durchführen (!), wiederkommen, überlaufen.</p>` },
  ],
  exercises: [
    T('Er ___ den Text ins Deutsche. (übersetzen)', 'übersetzt'),
    T('Ich ziehe mich ___. (mă schimb)', 'um'),
    T('Ich ___ die Frage. (wiederholen)', 'wiederhole'),
    T('Wir ___ die Logs nach Fehlern. (durchsuchen)', 'durchsuchen'),
    T('Ich habe den Vertrag ___. (unterschreiben, participiu)', 'unterschrieben'),
    T('Wir haben die Migration ___. (durchführen, participiu)', 'durchgeführt'),
    T('Wir sind in Wien ___. (umsteigen, participiu)', 'umgestiegen'),
    M('Participiul lui „überprüfen”:', ['übergeprüft', 'überprüft', 'geüberprüft'], 'überprüft'),
    M('Participiul lui „umtauschen”:', ['umgetauscht', 'umtauscht', 'geumtauscht'], 'umgetauscht'),
  ],
},
{
  id: 'b2-19', level: 'B2', title: 'Pronume și referințe în text', sub: 'es · dies · dabei · womit · derselbe',
  sections: [
    { h: 'Trimiteri în text', html: `<ul><li><b>es</b> anticipează o propoziție: <i><b>Es</b> ist wichtig, dass alle informiert sind.</i> · <i>Ich finde <b>es</b> gut, dass …</i></li>
<li><b>dies / das</b> rezumă ce s-a spus: <i>Der Server fiel aus. <b>Dies</b> führte zu Verzögerungen.</i></li>
<li><b>da(r)-compuse</b> trimit la ideea anterioară: <i>Wir haben getestet. <b>Dabei</b> haben wir einen Fehler gefunden.</i> · <i><b>Dadurch</b> sparen wir Zeit.</i> · <i><b>Darauf</b> komme ich später zurück.</i></li>
<li><b>wo(r)-</b> ca relativ după propoziție: <i>Wir haben alles automatisiert, <b>wodurch</b> wir viel Zeit sparen.</i></li>
<li><b>derselbe / dieselbe / dasselbe</b> = același (lucru): <i>Wir haben <b>dasselbe</b> Problem.</i> · <b>der gleiche</b> = la fel (alt exemplar).</li></ul>` },
  ],
  exercises: [
    T('___ ist wichtig, dass alle informiert sind.', 'Es'),
    T('Der Server fiel aus. ___ führte zu Verzögerungen. (aceasta)', ['Dies', 'Das']),
    T('Wir haben getestet. ___ haben wir einen Fehler gefunden. (cu ocazia asta)', 'Dabei'),
    T('Wir automatisieren alles, ___ wir viel Zeit sparen. (prin ceea ce)', 'wodurch'),
    T('Wir haben ___ Problem wie letzte Woche. (același, das)', 'dasselbe'),
    T('___ komme ich später zurück. (la asta, auf)', 'Darauf'),
    M('„Găsesc bine că …”', ['Ich finde es gut, dass …', 'Ich finde gut es, dass …', 'Ich finde das, gut dass …'], 'Ich finde es gut, dass …'),
    O('Prin asta economisim timp.', 'Dadurch sparen wir Zeit.'),
  ],
},
{
  id: 'b2-20', level: 'B2', title: 'Capcane frecvente la nivel B2', sub: 'lassen/verlassen · scheinen/erscheinen · bekommen ≠ become',
  sections: [
    { h: 'Perechi ușor de confundat', html: `<table><tr><th>cuvânt</th><th>sens</th><th>atenție la</th></tr>
<tr><td>lassen / verlassen</td><td>a lăsa (să) / a părăsi</td><td>Ich verlasse das Büro um 17 Uhr.</td></tr>
<tr><td>scheinen / erscheinen</td><td>a părea, a străluci / a apărea</td><td>Das Buch erscheint im Mai.</td></tr>
<tr><td>bekommen</td><td>a primi (≠ engl. become)</td><td>Ich bekomme eine E-Mail.</td></tr>
<tr><td>sich ändern / verändern / wechseln</td><td>a se schimba / a transforma / a schimba (ceva cu altceva)</td><td>Ich wechsle den Job.</td></tr>
<tr><td>erklären / klären</td><td>a explica / a clarifica (o situație)</td><td>Das müssen wir noch klären.</td></tr>
<tr><td>Chef ≠ șef de bucătărie</td><td>șeful</td><td>Koch = bucătar</td></tr>
<tr><td>Rezept</td><td>rețetă (medicală sau culinară)</td><td>—</td></tr>
<tr><td>Gymnasium</td><td>liceu (nu sală de sport)</td><td>Fitnessstudio = sală</td></tr>
<tr><td>eventuell</td><td>posibil, poate (nu „în cele din urmă”)</td><td>schließlich = în cele din urmă</td></tr>
<tr><td>aktuell</td><td>actual, de actualitate</td><td>—</td></tr>
<tr><td>Termin</td><td>programare, întâlnire (nu „termen limită”)</td><td>Frist = termen limită</td></tr>
<tr><td>Fabrik</td><td>fabrică</td><td>Stoff = material textil</td></tr></table>` },
  ],
  exercises: [
    M('„Plec de la birou la 17.”', ['Ich lasse das Büro um 17 Uhr.', 'Ich verlasse das Büro um 17 Uhr.'], 'Ich verlasse das Büro um 17 Uhr.'),
    M('„Cartea apare în mai.”', ['Das Buch scheint im Mai.', 'Das Buch erscheint im Mai.'], 'Das Buch erscheint im Mai.'),
    M('„termen limită”:', ['der Termin', 'die Frist'], 'die Frist'),
    M('„eventuell” înseamnă:', ['poate, posibil', 'în cele din urmă'], 'poate, posibil'),
    M('„Schimb jobul.”', ['Ich ändere den Job.', 'Ich wechsle den Job.'], 'Ich wechsle den Job.'),
    M('„Trebuie să clarificăm asta.”', ['Das müssen wir noch klären.', 'Das müssen wir noch erklären.'], 'Das müssen wir noch klären.'),
    M('„Gymnasium” înseamnă:', ['liceu', 'sală de sport'], 'liceu'),
    M('„Ich bekomme eine Nachricht” =', ['Primesc un mesaj.', 'Devin un mesaj.'], 'Primesc un mesaj.'),
  ],
},
];
