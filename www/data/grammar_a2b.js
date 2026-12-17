// Lecții de gramatică A2 (partea 2)
const T = (q, a, ex = '', hint = '') => ({ t: 'type', q, a: [].concat(a), ex, hint });
const M = (q, opts, a, ex = '') => ({ t: 'mc', q, opts, a: [a], ex });
const O = (q, a, ex = '') => ({ t: 'order', q, a: [].concat(a), ex });

export default [
{
  id: 'a2-12', level: 'A2', title: 'Konjunktiv II — politețe și dorințe', sub: 'würde, hätte, wäre, könnte',
  sections: [
    { h: 'Forme', html: `<table><tr><th></th><th>werden → würde</th><th>haben → hätte</th><th>sein → wäre</th><th>können → könnte</th></tr>
<tr><td>ich</td><td>würde</td><td>hätte</td><td>wäre</td><td>könnte</td></tr>
<tr><td>du</td><td>würdest</td><td>hättest</td><td>wärst</td><td>könntest</td></tr>
<tr><td>er/sie/es</td><td>würde</td><td>hätte</td><td>wäre</td><td>könnte</td></tr>
<tr><td>wir</td><td>würden</td><td>hätten</td><td>wären</td><td>könnten</td></tr>
<tr><td>ihr</td><td>würdet</td><td>hättet</td><td>wärt</td><td>könntet</td></tr>
<tr><td>sie/Sie</td><td>würden</td><td>hätten</td><td>wären</td><td>könnten</td></tr></table>
<p>Și <b>sollen → sollte</b> (sfat), <b>müssen → müsste</b>, <b>dürfen → dürfte</b>.</p>` },
    { h: 'Utilizări', html: `<ul><li><b>rugăminți politicoase</b>: <i>Könnten Sie mir helfen? Würden Sie das Fenster öffnen?</i></li><li><b>dorințe</b>: <i>Ich hätte gern einen Kaffee. Ich wäre gern in Berlin.</i></li><li><b>sfaturi</b>: <i>Du solltest mehr schlafen. An deiner Stelle würde ich ein Backup machen.</i></li><li><b>ipoteze</b>: <i>Wenn ich mehr Zeit hätte, würde ich mehr lernen.</i></li></ul>
<p>La celelalte verbe se folosește de obicei <b>würde + infinitiv</b> (la final): <i>Ich würde gern in Deutschland arbeiten.</i></p>
<ul class="ex"><li>Könnten Sie das bitte wiederholen? — Ați putea repeta, vă rog?</li><li>Ich hätte gern eine Tasse Tee. — Aș dori o ceașcă de ceai.</li><li>Du solltest das Passwort ändern. — Ar trebui să schimbi parola.</li><li>Wenn ich reich wäre, würde ich reisen. — Dacă aș fi bogat, aș călători.</li></ul>` },
  ],
  exercises: [
    T('___ Sie mir bitte helfen? (können, politicos)', 'Könnten'),
    T('Ich ___ gern einen Kaffee. (haben)', 'hätte'),
    T('Das ___ schön! (sein)', 'wäre'),
    T('Du ___ mehr schlafen. (sollen, sfat)', 'solltest'),
    T('Ich ___ gern in Deutschland arbeiten. (werden)', 'würde'),
    T('Wenn ich Zeit ___, würde ich mitkommen. (haben)', 'hätte'),
    T('Wenn ich du ___, würde ich das nicht machen. (sein)', 'wäre'),
    T('___ du mir das Passwort schicken? (werden, politicos)', 'Würdest'),
    M('Cea mai politicoasă:', ['Gib mir das Salz!', 'Kannst du mir das Salz geben?', 'Könnten Sie mir bitte das Salz geben?'], 'Könnten Sie mir bitte das Salz geben?'),
    O('Ați putea repeta, vă rog?', 'Könnten Sie das bitte wiederholen?'),
    O('Ar trebui să schimbi parola.', 'Du solltest das Passwort ändern.'),
    T('Tradu: Aș dori o apă.', ['Ich hätte gern ein Wasser', 'Ich möchte ein Wasser', 'Ich hätte gerne ein Wasser'], ''),
  ],
},
{
  id: 'a2-13', level: 'A2', title: 'Verbe cu prepoziție fixă', sub: 'warten auf, denken an, sich freuen auf/über…',
  sections: [
    { h: 'Se învață împreună cu prepoziția', html: `<table><tr><th>verb + prep.</th><th>caz</th><th>română</th></tr>
<tr><td>warten auf</td><td>Akk</td><td>a aștepta (pe)</td></tr>
<tr><td>denken an</td><td>Akk</td><td>a se gândi la</td></tr>
<tr><td>sich freuen auf</td><td>Akk</td><td>a aștepta cu bucurie (viitor)</td></tr>
<tr><td>sich freuen über</td><td>Akk</td><td>a se bucura de (prezent/trecut)</td></tr>
<tr><td>sich interessieren für</td><td>Akk</td><td>a se interesa de</td></tr>
<tr><td>sich ärgern über</td><td>Akk</td><td>a se enerva din cauza</td></tr>
<tr><td>sprechen / reden über</td><td>Akk</td><td>a vorbi despre</td></tr>
<tr><td>sich kümmern um</td><td>Akk</td><td>a se ocupa de</td></tr>
<tr><td>sich bewerben um / bei</td><td>Akk / Dat</td><td>a candida pentru / la</td></tr>
<tr><td>teilnehmen an</td><td>Dat</td><td>a participa la</td></tr>
<tr><td>fragen nach</td><td>Dat</td><td>a întreba de</td></tr>
<tr><td>sprechen mit</td><td>Dat</td><td>a vorbi cu</td></tr>
<tr><td>Angst haben vor</td><td>Dat</td><td>a-i fi frică de</td></tr>
<tr><td>gehören zu</td><td>Dat</td><td>a face parte din</td></tr></table>` },
    { h: 'Întrebări și înlocuiri: wo(r)- / da(r)-', html: `<p>Pentru <b>lucruri</b>: <b>wo(r)+prep.</b> în întrebare, <b>da(r)+prep.</b> ca înlocuitor (r apare înaintea vocalei):</p>
<ul class="ex"><li>Worauf wartest du? – Auf das Update. – Ich warte schon lange darauf. — La ce aștepți? – La actualizare. – Aștept de mult.</li><li>Woran denkst du? – An den Urlaub. — La ce te gândești? – La concediu.</li><li>Wofür interessierst du dich? – Für Datenbanken. — De ce te interesezi? – De baze de date.</li></ul>
<p>Pentru <b>persoane</b>: prepoziție + pronume: <i>Auf wen wartest du? – Auf meinen Kollegen. – Ich warte auf ihn.</i></p>` },
  ],
  exercises: [
    T('Ich warte ___ den Bus.', 'auf'),
    T('Ich denke oft ___ meine Familie.', 'an'),
    T('Ich freue mich ___ den Urlaub. (viitor)', 'auf'),
    T('Ich freue mich ___ das Geschenk. (deja primit)', 'über'),
    T('Er interessiert sich ___ Technik.', 'für'),
    T('Wir sprechen ___ das Projekt.', 'über'),
    T('Wer kümmert sich ___ das Backup?', 'um'),
    T('Ich nehme ___ dem Kurs teil.', 'an'),
    T('___ wartest du? – Auf die E-Mail. (lucru)', 'Worauf'),
    T('___ denkst du? – An den Urlaub.', 'Woran'),
    T('Auf ___ wartest du? – Auf meinen Chef. (persoană)', 'wen'),
    M('Ich warte auf das Update. → Ich warte ___.', ['darauf', 'auf es', 'worauf'], 'darauf'),
    O('Mă interesez de baze de date.', 'Ich interessiere mich für Datenbanken.'),
    T('Tradu: Aștept răspunsul tău. (die Antwort)', ['Ich warte auf deine Antwort'], ''),
  ],
},
{
  id: 'a2-14', level: 'A2', title: 'Genitivul și „von”', sub: 'des Servers · der Firma · das Auto von meinem Bruder',
  sections: [
    { h: 'Forme', html: `<p>Genitivul arată apartenența (al, a, ai, ale). În limba vorbită se folosește des <b>von + dativ</b>.</p>
<table><tr><th></th><th>m</th><th>f</th><th>n</th><th>pl</th></tr>
<tr><td>hotărât</td><td>des Server<b>s</b></td><td>der Firma</td><td>des Projekt<b>s</b> / des Hauses</td><td>der Kunden</td></tr>
<tr><td>nehotărât</td><td>eines Kunden / eines Tages</td><td>einer Firma</td><td>eines Projekts</td><td>—</td></tr></table>
<p>Masculinul și neutrul primesc <b>-s</b> (cuvinte lungi) sau <b>-es</b> (monosilabice, terminate în -s, -ß, -z): des Tag<b>es</b>, des Haus<b>es</b>.</p>
<p>Nume proprii: <b>-s</b> fără apostrof: <i>Peters Laptop</i>, <i>Annas Auto</i>.</p>` },
    { h: 'Exemple', html: `<ul class="ex"><li>Das ist das Büro des Chefs. — Acesta e biroul șefului.</li><li>Die Größe der Datenbank ist 2 TB. — Dimensiunea bazei de date e 2 TB.</li><li>Der Name des Servers ist db01. — Numele serverului e db01.</li><li>Das ist das Auto von meinem Bruder. — E mașina fratelui meu.</li><li>Peters Laptop ist neu. — Laptopul lui Peter e nou.</li></ul>
<div class="note">Prepoziții cu genitiv (frecvente, B1): <b>wegen</b> (din cauza), <b>während</b> (în timpul), <b>trotz</b> (în ciuda), <b>statt</b> (în loc de).</div>` },
  ],
  exercises: [
    T('Das ist das Büro ___ Chefs.', 'des'),
    T('Die Größe ___ Datenbank ist 2 TB.', 'der'),
    T('Der Name des Server___ ist db01.', 's'),
    T('Das Ende ___ Projekts ist im Mai.', 'des'),
    T('Die Wünsche ___ Kunden (pl.) sind wichtig.', 'der'),
    T('___ Laptop ist neu. (Peter — genitiv)', 'Peters'),
    T('Das ist das Auto ___ meinem Bruder. (von + dativ)', 'von'),
    M('„mașina tatălui meu” (genitiv)', ['das Auto meines Vaters', 'das Auto mein Vater', 'das Auto meinem Vater'], 'das Auto meines Vaters'),
    M('Wegen ___ Regens bleiben wir zu Hause.', ['dem', 'des', 'der'], 'des', 'wegen + genitiv (der Regen → des Regens).'),
    O('Acesta e biroul șefului.', 'Das ist das Büro des Chefs.'),
    T('Tradu: Numele bazei de date e „buget”.', ['Der Name der Datenbank ist buget', 'Der Name der Datenbank ist „buget“'], ''),
  ],
},
{
  id: 'a2-15', level: 'A2', title: 'Două complemente: dativ + acuzativ', sub: 'Ich gebe dem Kollegen das Passwort · Ich gebe es ihm',
  sections: [
    { h: 'Ordinea', html: `<p>Verbe ca <b>geben, schicken, zeigen, erklären, bringen, schenken, empfehlen, leihen</b> au o persoană (dativ, cui?) și un lucru (acuzativ, ce?).</p>
<ul><li>Două <b>substantive</b>: <b>dativ înainte de acuzativ</b>: <i>Ich schicke <b>dem Chef</b> <b>den Bericht</b>.</i></li>
<li>Un <b>pronume</b> stă înaintea substantivului: <i>Ich schicke <b>ihm</b> den Bericht. Ich schicke <b>ihn</b> dem Chef.</i></li>
<li>Două <b>pronume</b>: <b>acuzativ înainte de dativ</b>: <i>Ich schicke <b>ihn ihm</b>.</i></li></ul>
<ul class="ex"><li>Kannst du mir das Dokument schicken? — Îmi poți trimite documentul?</li><li>Ich zeige dir den neuen Server. — Îți arăt serverul nou.</li><li>Ich erkläre es dir. — Ți-l explic.</li><li>Wir schenken unserer Mutter Blumen. — Îi dăruim mamei flori.</li><li>Der Kollege hat es mir gestern gegeben. — Colegul mi l-a dat ieri.</li></ul>` },
  ],
  exercises: [
    O('Îi trimit șefului raportul.', 'Ich schicke dem Chef den Bericht.'),
    O('Îți arăt serverul nou.', 'Ich zeige dir den neuen Server.'),
    O('Ți-l explic.', 'Ich erkläre es dir.'),
    O('Îmi poți trimite documentul?', 'Kannst du mir das Dokument schicken?'),
    M('Ich gebe ___ das Buch. (colegei)', ['die Kollegin', 'der Kollegin', 'den Kollegin'], 'der Kollegin', 'Cui? → dativ.'),
    M('Ich schicke den Bericht → ___ (pronume: ihn ihm)', ['Ich schicke ihm ihn.', 'Ich schicke ihn ihm.'], 'Ich schicke ihn ihm.', 'Două pronume: acuzativ, apoi dativ.'),
    T('Kannst du ___ helfen? (mie)', 'mir'),
    T('Ich empfehle ___ dieses Restaurant. (ție)', 'dir'),
    T('Wir schenken ___ Vater ein Buch. (unser, dativ)', 'unserem'),
    T('Tradu: Îți dau parola.', ['Ich gebe dir das Passwort'], ''),
  ],
},
{
  id: 'a2-16', level: 'A2', title: 'Prepoziții de timp', sub: 'vor, nach, seit, ab, bis, in, für, während',
  sections: [
    { h: 'Cele mai folosite', html: `<table><tr><th>prep.</th><th>caz</th><th>sens</th><th>exemplu</th></tr>
<tr><td>vor</td><td>Dat</td><td>înainte de / acum (în urmă)</td><td>vor dem Meeting · vor zwei Jahren</td></tr>
<tr><td>nach</td><td>Dat</td><td>după</td><td>nach der Arbeit</td></tr>
<tr><td>seit</td><td>Dat</td><td>de (încă durează)</td><td>seit drei Monaten</td></tr>
<tr><td>ab</td><td>Dat</td><td>începând cu</td><td>ab nächster Woche · ab 1. Januar</td></tr>
<tr><td>bis</td><td>Akk</td><td>până (la)</td><td>bis Freitag · bis morgen</td></tr>
<tr><td>in</td><td>Dat</td><td>peste (viitor) / în</td><td>in zwei Wochen · in der Nacht</td></tr>
<tr><td>für</td><td>Akk</td><td>pentru (durată planificată)</td><td>für eine Woche</td></tr>
<tr><td>während</td><td>Gen</td><td>în timpul</td><td>während des Meetings</td></tr>
<tr><td>innerhalb</td><td>Gen</td><td>în decurs de</td><td>innerhalb einer Stunde</td></tr></table>
<div class="note"><b>vor zwei Jahren</b> = acum doi ani (trecut) · <b>in zwei Jahren</b> = peste doi ani (viitor) · <b>seit zwei Jahren</b> = de doi ani (și acum).</div>
<ul class="ex"><li>Ich wohne seit einem Jahr in Dresden. — Locuiesc de un an în Dresda.</li><li>Vor drei Jahren habe ich mit PostgreSQL angefangen. — Acum trei ani am început cu PostgreSQL.</li><li>In einer Stunde ist das Backup fertig. — Peste o oră backup-ul e gata.</li><li>Ab Montag arbeite ich im Homeoffice. — De luni lucrez de acasă.</li></ul>` },
  ],
  exercises: [
    T('Ich lerne ___ drei Monaten Deutsch. (de)', 'seit'),
    T('___ zwei Jahren war ich in Wien. (acum… în urmă)', 'Vor'),
    T('___ einer Stunde ist das Backup fertig. (peste)', 'In'),
    T('___ Montag arbeite ich im Homeoffice. (începând cu)', 'Ab'),
    T('Ich bleibe ___ Freitag. (până)', 'bis'),
    T('Wir fahren ___ eine Woche nach Italien. (pentru)', 'für'),
    T('___ der Arbeit gehe ich ins Fitnessstudio. (după)', 'Nach'),
    T('Seit ___ Jahr wohne ich hier. (ein, dativ)', 'einem'),
    M('„acum doi ani”', ['in zwei Jahren', 'vor zwei Jahren', 'seit zwei Jahren'], 'vor zwei Jahren'),
    M('Während ___ Meetings war das Handy aus.', ['dem', 'des', 'den'], 'des', 'während + genitiv.'),
    O('Locuiesc de un an în Dresda.', 'Ich wohne seit einem Jahr in Dresden.'),
    T('Tradu: Peste o oră sunt gata.', ['In einer Stunde bin ich fertig', 'Ich bin in einer Stunde fertig'], ''),
  ],
},
{
  id: 'a2-17', level: 'A2', title: 'Numerale ordinale și data', sub: 'der erste, am dritten Mai',
  sections: [
    { h: 'Formare', html: `<p>1–19: număr + <b>-te</b>; de la 20: număr + <b>-ste</b>. Neregulate: <b>erste, dritte, siebte, achte</b>.</p>
<p>1. der erste · 2. der zweite · 3. der dritte · 4. der vierte · 7. der siebte · 8. der achte · 10. der zehnte · 19. der neunzehnte · 20. der zwanzigste · 21. der einundzwanzigste · 31. der einunddreißigste</p>
<p>În scris: număr + punct: <b>3.</b> = dritte.</p>` },
    { h: 'Data', html: `<ul><li>Ce dată e azi? <i>Der Wievielte ist heute? / Welches Datum ist heute?</i> → <i>Heute ist der erste Dezember.</i> (der 1. Dezember)</li><li>Când? <b>am</b> + ordinal + <b>-en</b>: <i>am ersten Dezember, am 24. Dezember (am vierundzwanzigsten)</i></li><li>Data în scris: <i>01.12.2026</i> — ziua mai întâi.</li><li>Anii: 1998 = neunzehnhundertachtundneunzig; 2026 = zweitausendsechsundzwanzig. „În 2026” = <b>2026</b> sau <b>im Jahr 2026</b> (nu „in 2026”).</li></ul>
<ul class="ex"><li>Mein Geburtstag ist am zwölften März. — Ziua mea e pe 12 martie.</li><li>Ich wohne im dritten Stock. — Locuiesc la etajul trei.</li><li>Das ist mein erster Job in Deutschland. — E primul meu job în Germania.</li></ul>` },
  ],
  exercises: [
    T('1. → der ___', 'erste'),
    T('3. → der ___', 'dritte'),
    T('7. → der ___', 'siebte'),
    T('20. → der ___', 'zwanzigste'),
    T('Heute ist der ___ Dezember. (1.)', 'erste'),
    T('Mein Geburtstag ist am ___ März. (12.)', 'zwölften'),
    T('Weihnachten ist am ___ Dezember. (25.)', 'fünfundzwanzigsten'),
    T('Ich wohne im ___ Stock. (3.)', 'dritten'),
    M('„În 2026 mă mut.”', ['In 2026 ziehe ich um.', '2026 ziehe ich um.', 'Am 2026 ziehe ich um.'], '2026 ziehe ich um.'),
    M('Data 03.04.2026 este:', ['3 aprilie', '4 martie'], '3 aprilie'),
    T('Tradu: Azi e 1 decembrie.', ['Heute ist der erste Dezember', 'Heute ist der 1. Dezember'], ''),
  ],
},
{
  id: 'a2-18', level: 'A2', title: 'Infinitiv cu zu', sub: 'Ich habe keine Zeit, … zu …',
  sections: [
    { h: 'Când folosim zu', html: `<p>După multe verbe, substantive și adjective, infinitivul vine cu <b>zu</b>, la final:</p>
<ul><li>verbe: anfangen, aufhören, versuchen, vergessen, vorhaben, beginnen, hoffen, planen: <i>Ich versuche, jeden Tag zu lernen.</i></li><li>Lust / Zeit / Angst haben: <i>Ich habe keine Lust, heute zu kochen.</i></li><li>Es ist + adjectiv: <i>Es ist wichtig, regelmäßig Backups zu machen.</i></li></ul>
<p>La verbele separabile, <b>zu</b> stă între prefix și verb: <i>an<b>zu</b>rufen, auf<b>zu</b>stehen, ein<b>zu</b>kaufen</i>.</p>
<div class="note"><b>Fără zu</b> după verbele modale (können, müssen…) și după werden, lassen, gehen, bleiben: <i>Ich muss arbeiten.</i></div>
<ul class="ex"><li>Vergiss nicht, das Passwort zu ändern! — Nu uita să schimbi parola!</li><li>Ich habe vor, in Zürich zu wohnen. — Am de gând să locuiesc în Zürich.</li><li>Es ist schwer, früh aufzustehen. — E greu să te trezești devreme.</li><li>Hast du Zeit, mir zu helfen? — Ai timp să mă ajuți?</li></ul>` },
  ],
  exercises: [
    O('Nu uita să schimbi parola!', 'Vergiss nicht, das Passwort zu ändern!'),
    O('Încerc să învăț în fiecare zi.', 'Ich versuche, jeden Tag zu lernen.'),
    O('Ai timp să mă ajuți?', 'Hast du Zeit, mir zu helfen?'),
    T('Es ist wichtig, Backups zu ___. (machen)', 'machen'),
    T('Ich habe keine Lust, heute ___ kochen.', 'zu'),
    T('Es ist schwer, früh ___. (aufstehen + zu, un cuvânt)', 'aufzustehen'),
    T('Vergiss nicht, mich ___! (anrufen + zu, un cuvânt)', 'anzurufen'),
    M('Corect:', ['Ich muss zu arbeiten.', 'Ich muss arbeiten.'], 'Ich muss arbeiten.', 'Fără zu după modale.'),
    M('Corect:', ['Ich beginne Deutsch lernen.', 'Ich beginne, Deutsch zu lernen.'], 'Ich beginne, Deutsch zu lernen.'),
    T('Tradu: Am de gând să locuiesc în Zürich. (vorhaben)', ['Ich habe vor, in Zürich zu wohnen'], ''),
  ],
},
{
  id: 'a2-19', level: 'A2', title: 'dieser, jeder, welcher · man, jemand, niemand', sub: 'pronume demonstrative și nehotărâte',
  sections: [
    { h: 'dieser / jeder / welcher', html: `<p>Se declină exact ca <b>der/die/das</b>:</p>
<table><tr><th></th><th>m</th><th>f</th><th>n</th><th>pl</th></tr>
<tr><td>Nom</td><td>dieser</td><td>diese</td><td>dieses</td><td>diese</td></tr>
<tr><td>Akk</td><td>diesen</td><td>diese</td><td>dieses</td><td>diese</td></tr>
<tr><td>Dat</td><td>diesem</td><td>dieser</td><td>diesem</td><td>diesen</td></tr></table>
<p><b>jeder</b> (fiecare) — doar singular. <b>welcher</b> (care?) — în întrebări.</p>
<ul class="ex"><li>Dieser Server ist neu. — Serverul acesta e nou.</li><li>Ich arbeite jeden Tag. — Lucrez în fiecare zi.</li><li>Welche Datenbank benutzt ihr? — Ce bază de date folosiți?</li><li>Mit welchem Bus fährst du? — Cu ce autobuz mergi?</li></ul>` },
    { h: 'man, jemand, niemand, alle, etwas, nichts', html: `<ul><li><b>man</b> = „se” impersonal, verb la pers. a 3-a: <i>Hier spricht man Deutsch.</i> — Aici se vorbește germana. <i>Wie schreibt man das?</i></li><li><b>jemand</b> = cineva · <b>niemand</b> = nimeni: <i>Ist jemand da? – Nein, niemand.</i></li><li><b>alle</b> = toți · <b>alles</b> = tot · <b>etwas</b> = ceva · <b>nichts</b> = nimic</li></ul>
<ul class="ex"><li>Man muss regelmäßig Backups machen. — Trebuie făcute backup-uri regulat.</li><li>Hat jemand das Passwort? — Are cineva parola?</li><li>Niemand hat angerufen. — N-a sunat nimeni.</li><li>Alles ist in Ordnung. — Totul e în regulă.</li></ul>` },
  ],
  exercises: [
    T('___ Server ist neu. (acesta, der)', 'Dieser'),
    T('Ich nehme ___ Jacke. (aceasta, die)', 'diese'),
    T('Ich arbeite ___ Tag. (în fiecare, Akk)', 'jeden'),
    T('___ Datenbank benutzt ihr? (care)', 'Welche'),
    T('Mit ___ Bus fährst du? (welcher, dativ)', 'welchem'),
    T('Wie schreibt ___ das? (se, impersonal)', 'man'),
    T('Ist ___ da? (cineva)', 'jemand'),
    T('___ hat angerufen. (nimeni)', 'Niemand'),
    T('___ ist in Ordnung. (totul)', 'Alles'),
    M('„Aici se vorbește germana.”', ['Hier spricht man Deutsch.', 'Hier sprechen man Deutsch.', 'Hier man spricht Deutsch.'], 'Hier spricht man Deutsch.'),
    O('Trebuie făcute backup-uri regulat.', 'Man muss regelmäßig Backups machen.'),
  ],
},
{
  id: 'a2-20', level: 'A2', title: 'werden: viitorul și „a deveni”', sub: 'Ich werde … machen · Er wird Ingenieur',
  sections: [
    { h: 'Futur I', html: `<p><b>werden</b> (conjugat, poz. 2) + <b>infinitiv</b> (final). Se folosește pentru promisiuni, planuri, presupuneri — dar adesea germanii folosesc simplu prezentul + un cuvânt de timp.</p>
<table><tr><td>ich werde</td><td>wir werden</td></tr><tr><td>du wirst</td><td>ihr werdet</td></tr><tr><td>er/sie/es wird</td><td>sie/Sie werden</td></tr></table>
<ul class="ex"><li>Ich werde das morgen erledigen. — O să rezolv asta mâine.</li><li>Wir werden nach Köln umziehen. — Ne vom muta la Köln.</li><li>Es wird bald regnen. — O să plouă curând.</li><li>Er wird wohl krank sein. — Probabil e bolnav. (presupunere)</li></ul>` },
    { h: 'werden = a deveni', html: `<ul class="ex"><li>Er wird Ingenieur. — Devine inginer.</li><li>Es wird kalt. — Se face frig.</li><li>Ich bin 40 geworden. — Am împlinit 40 de ani.</li><li>Die Datenbank wird immer größer. — Baza de date devine tot mai mare.</li></ul>
<div class="note">Atenție la sensul fals: <i>Ich <b>will</b> …</i> = vreau (nu „voi”!). Viitorul este <i>Ich <b>werde</b> …</i></div>` },
  ],
  exercises: [
    T('Ich ___ das morgen machen. (werden)', 'werde'),
    T('___ du mir helfen? (werden)', 'Wirst'),
    T('Es ___ bald regnen.', 'wird'),
    T('Wir ___ nach Köln umziehen.', 'werden'),
    T('Ihr ___ das schaffen!', 'werdet'),
    T('Ich bin letztes Jahr 40 ___. (werden, Perfekt)', 'geworden'),
    M('„Vreau să învăț germana.”', ['Ich werde Deutsch lernen.', 'Ich will Deutsch lernen.'], 'Ich will Deutsch lernen.', 'wollen = a vrea; werden = viitor.'),
    M('„Se face întuneric.”', ['Es wird dunkel.', 'Es will dunkel.', 'Es ist dunkel werden.'], 'Es wird dunkel.'),
    O('O să rezolv asta mâine.', 'Ich werde das morgen erledigen.'),
    T('Tradu: Baza de date devine tot mai mare.', ['Die Datenbank wird immer größer'], ''),
  ],
},
{
  id: 'a2-21', level: 'A2', title: 'als și wenn în trecut · Präteritum', sub: 'Als ich Kind war… · ging, kam, sah',
  sections: [
    { h: 'als vs. wenn', html: `<ul><li><b>als</b> = când — o <b>singură dată în trecut</b> (sau o perioadă): <i>Als ich in Madrid wohnte, …</i> <i>Als ich 20 war, …</i></li><li><b>wenn</b> = când — <b>repetat</b> (orice timp) sau prezent/viitor: <i>Immer wenn ich Zeit hatte, …</i> <i>Wenn ich nach Hause komme, …</i></li></ul>
<ul class="ex"><li>Als ich Kind war, habe ich viel Fußball gespielt. — Când eram copil, jucam mult fotbal.</li><li>Als der Server ausgefallen ist, war ich im Urlaub. — Când a căzut serverul, eram în concediu.</li><li>Immer wenn es regnete, blieben wir zu Hause. — De fiecare dată când ploua, rămâneam acasă.</li></ul>` },
    { h: 'Präteritum — să-l recunoști', html: `<p>În texte scrise și povestiri apare Präteritum. Verbe slabe: rădăcină + <b>-te</b> (machte, wohnte, arbeitete). Verbe tari — formă proprie:</p>
<table><tr><th>infinitiv</th><th>Präteritum (ich/er)</th></tr>
<tr><td>gehen</td><td>ging</td></tr><tr><td>kommen</td><td>kam</td></tr><tr><td>sehen</td><td>sah</td></tr><tr><td>geben</td><td>gab</td></tr><tr><td>fahren</td><td>fuhr</td></tr><tr><td>finden</td><td>fand</td></tr><tr><td>stehen</td><td>stand</td></tr><tr><td>sprechen</td><td>sprach</td></tr><tr><td>wissen</td><td>wusste</td></tr><tr><td>denken</td><td>dachte</td></tr></table>
<p>Persoanele: ich ging, du gingst, er ging, wir gingen, ihr gingt, sie gingen (ich = er, fără terminație).</p>` },
  ],
  exercises: [
    M('___ ich Kind war, wohnte ich in Madrid.', ['Als', 'Wenn', 'Ob'], 'Als', 'O perioadă unică în trecut → als.'),
    M('Immer ___ ich Zeit hatte, las ich.', ['als', 'wenn'], 'wenn', 'Repetat → wenn.'),
    M('___ ich nach Hause komme, rufe ich dich an.', ['Als', 'Wenn'], 'Wenn'),
    M('___ der Server ausgefallen ist, war ich im Urlaub.', ['Als', 'Wenn'], 'Als'),
    T('gehen → er ___ (Präteritum)', 'ging'),
    T('kommen → er ___', 'kam'),
    T('sehen → ich ___', 'sah'),
    T('fahren → wir ___', 'fuhren'),
    T('machen → ich ___', 'machte'),
    T('arbeiten → er ___', 'arbeitete'),
    O('Când eram copil, jucam fotbal.', 'Als ich Kind war, habe ich Fußball gespielt.'),
  ],
},
];
