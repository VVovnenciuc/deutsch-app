// Capcane RO→DE: falși prieteni + greșelile tipice ale vorbitorilor de română
const T = (q, a, ex = '', hint = '') => ({ t: 'type', q, a: [].concat(a), ex, hint });
const M = (q, opts, a, ex = '') => ({ t: 'mc', q, opts, a: [a], ex });
const O = (q, a, ex = '') => ({ t: 'order', q, a: [].concat(a), ex });

// Falși prieteni: de = cuvântul german · right = ce înseamnă de fapt · wrong = ce crezi că înseamnă
// instead = cum spui în germană lucrul pe care îl credeai · src: RO (seamănă cu româna) sau EN (seamănă cu engleza)
export const FRIENDS = [
  { de: 'das Magazin', right: 'revista', wrong: 'magazinul', instead: ['das Geschäft', 'der Laden'], src: 'RO', ex: 'Ich lese ein Computer-Magazin.', exRo: 'Citesc o revistă de calculatoare.' },
  { de: 'das Gymnasium', right: 'liceul', wrong: 'școala gimnazială', instead: ['die Mittelschule'], src: 'RO', ex: 'Nach dem Gymnasium macht er Abitur.', exRo: 'După liceu își dă bacalaureatul.' },
  { de: 'der Termin', right: 'programarea (întâlnirea fixată)', wrong: 'termenul limită', instead: ['die Frist'], src: 'RO', ex: 'Ich habe morgen einen Termin beim Arzt.', exRo: 'Am mâine o programare la medic.' },
  { de: 'die Karte', right: 'harta / cardul / biletul / meniul', wrong: 'cartea', instead: ['das Buch'], src: 'RO', ex: 'Kann ich mit Karte zahlen?', exRo: 'Pot plăti cu cardul?' },
  { de: 'der Konkurs', right: 'falimentul', wrong: 'concursul', instead: ['der Wettbewerb'], src: 'RO', ex: 'Die Firma hat Konkurs angemeldet.', exRo: 'Firma a declarat faliment.' },
  { de: 'die Konkurrenz', right: 'concurența (firmele rivale)', wrong: 'concursul', instead: ['der Wettbewerb'], src: 'RO', ex: 'Die Konkurrenz ist billiger.', exRo: 'Concurența e mai ieftină.' },
  { de: 'die Rente', right: 'pensia', wrong: 'renta (venit din chirii)', instead: ['die Mieteinnahmen'], src: 'RO', ex: 'Mein Vater ist in Rente.', exRo: 'Tatăl meu e pensionar.' },
  { de: 'die Pension', right: 'pensiunea (mic hotel)', wrong: 'pensia', instead: ['die Rente'], src: 'RO', ex: 'Wir übernachten in einer kleinen Pension.', exRo: 'Înnoptăm într-o pensiune mică.' },
  { de: 'die Promotion', right: 'doctoratul', wrong: 'promovarea (în funcție)', instead: ['die Beförderung'], src: 'RO', ex: 'Nach der Promotion ist sie Doktor.', exRo: 'După doctorat ea e doctor.' },
  { de: 'der Prospekt', right: 'broșura (publicitară)', wrong: 'prospectul medicamentului', instead: ['der Beipackzettel'], src: 'RO', ex: 'Im Prospekt stehen die Preise.', exRo: 'În broșură sunt prețurile.' },
  { de: 'die Agenda', right: 'ordinea de zi', wrong: 'agenda (carnețelul)', instead: ['der Terminkalender'], src: 'RO', ex: 'Was steht heute auf der Agenda?', exRo: 'Ce e azi pe ordinea de zi?' },
  { de: 'das Kabinett', right: 'cabinetul (guvernul)', wrong: 'cabinetul medical', instead: ['die Praxis'], src: 'RO', ex: 'Das Kabinett trifft sich jeden Mittwoch.', exRo: 'Guvernul se întrunește în fiecare miercuri.' },
  { de: 'die Visite', right: 'vizita medicului în salon', wrong: 'vizita (la cineva)', instead: ['der Besuch'], src: 'RO', ex: 'Um neun ist Visite.', exRo: 'La nouă e vizita medicului.' },
  { de: 'die Dose', right: 'cutia (de conserve)', wrong: 'doza (de medicament)', instead: ['die Dosis'], src: 'RO', ex: 'Eine Dose Tomaten, bitte.', exRo: 'O cutie de roșii, vă rog.' },
  { de: 'der Keks', right: 'biscuitul', wrong: 'checul', instead: ['der Rührkuchen'], src: 'RO', ex: 'Zum Kaffee gibt es Kekse.', exRo: 'La cafea sunt biscuiți.' },
  { de: 'der Paprika', right: 'ardeiul', wrong: 'boiaua', instead: ['das Paprikapulver'], src: 'RO', ex: 'Ich schneide einen roten Paprika.', exRo: 'Tai un ardei roșu.' },
  { de: 'die Reklame', right: 'reclama (publicitatea)', wrong: 'reclamația', instead: ['die Reklamation', 'die Beschwerde'], src: 'RO', ex: 'Im Fernsehen läuft zu viel Reklame.', exRo: 'La TV sunt prea multe reclame.' },
  { de: 'blamieren', right: 'a face de râs', wrong: 'a blama (a învinui)', instead: ['beschuldigen', 'tadeln'], src: 'RO', ex: 'Ich habe mich total blamiert.', exRo: 'M-am făcut complet de râs.' },
  { de: 'der Dom', right: 'catedrala', wrong: 'cupola (domul)', instead: ['die Kuppel'], src: 'RO', ex: 'Der Kölner Dom ist berühmt.', exRo: 'Catedrala din Köln e celebră.' },
  { de: 'der Schal', right: 'fularul', wrong: 'șalul (de umeri)', instead: ['das Tuch'], src: 'RO', ex: 'Im Winter trage ich einen Schal.', exRo: 'Iarna port fular.' },
  { de: 'der Akkord', right: 'acordul muzical / munca în acord', wrong: 'acordul (înțelegerea)', instead: ['die Vereinbarung', 'die Zustimmung'], src: 'RO', ex: 'Er spielt drei Akkorde auf der Gitarre.', exRo: 'Cântă trei acorduri la chitară.' },
  { de: 'das Lokal', right: 'localul (restaurantul, barul)', wrong: 'localitatea', instead: ['der Ort'], src: 'RO', ex: 'Das Lokal hat bis Mitternacht offen.', exRo: 'Localul e deschis până la miezul nopții.' },
  { de: 'die Station', right: 'stația / secția de spital', wrong: 'gara', instead: ['der Bahnhof'], src: 'RO', ex: 'Er liegt auf Station 4.', exRo: 'E internat pe secția 4.' },
  { de: 'die Tablette', right: 'pastila', wrong: 'tableta (dispozitivul)', instead: ['das Tablet'], src: 'RO', ex: 'Nimm zwei Tabletten am Tag.', exRo: 'Ia două pastile pe zi.' },
  { de: 'die Marke', right: 'marca / timbrul', wrong: 'marcajul', instead: ['die Markierung'], src: 'RO', ex: 'Welche Marke ist dein Laptop?', exRo: 'Ce marcă e laptopul tău?' },
  { de: 'der Inhaber', right: 'patronul (proprietarul firmei)', wrong: 'locatarul', instead: ['der Bewohner'], src: 'RO', ex: 'Der Inhaber des Restaurants ist Italiener.', exRo: 'Patronul restaurantului e italian.' },
  { de: 'die Fabrik', right: 'fabrica', wrong: 'materialul textil (EN fabric)', instead: ['der Stoff'], src: 'EN', ex: 'Mein Onkel arbeitet in einer Fabrik.', exRo: 'Unchiul meu lucrează într-o fabrică.' },
  { de: 'also', right: 'deci', wrong: 'de asemenea (EN also)', instead: ['auch'], src: 'EN', ex: 'Es regnet, also bleiben wir zu Hause.', exRo: 'Plouă, deci rămânem acasă.' },
  { de: 'bekommen', right: 'a primi', wrong: 'a deveni (EN become)', instead: ['werden'], src: 'EN', ex: 'Ich habe eine E-Mail bekommen.', exRo: 'Am primit un e-mail.' },
  { de: 'eventuell', right: 'eventual, poate', wrong: 'în cele din urmă (EN eventually)', instead: ['schließlich', 'letztendlich'], src: 'EN', ex: 'Ich komme eventuell später.', exRo: 'Poate vin mai târziu.' },
  { de: 'aktuell', right: 'actual, curent', wrong: 'de fapt (EN actually)', instead: ['eigentlich', 'tatsächlich'], src: 'EN', ex: 'Das ist die aktuelle Version.', exRo: 'Aceasta e versiunea actuală.' },
  { de: 'der Chef', right: 'șeful', wrong: 'bucătarul-șef (EN chef)', instead: ['der Koch'], src: 'EN', ex: 'Mein Chef ist im Urlaub.', exRo: 'Șeful meu e în concediu.' },
  { de: 'das Gift', right: 'otrava', wrong: 'cadoul (EN gift)', instead: ['das Geschenk'], src: 'EN', ex: 'Diese Pilze sind Gift!', exRo: 'Ciupercile astea sunt otrăvitoare!' },
  { de: 'die Art', right: 'felul, tipul', wrong: 'arta (EN art)', instead: ['die Kunst'], src: 'EN', ex: 'Welche Art von Musik magst du?', exRo: 'Ce fel de muzică îți place?' },
  { de: 'der Rat', right: 'sfatul / consiliul', wrong: 'șobolanul (EN rat)', instead: ['die Ratte'], src: 'EN', ex: 'Danke für deinen Rat!', exRo: 'Mulțumesc pentru sfat!' },
  { de: 'fast', right: 'aproape', wrong: 'repede (EN fast)', instead: ['schnell'], src: 'EN', ex: 'Ich bin fast fertig.', exRo: 'Sunt aproape gata.' },
  { de: 'bald', right: 'curând', wrong: 'chel (EN bald)', instead: ['kahl', 'glatzköpfig'], src: 'EN', ex: 'Ich komme bald.', exRo: 'Vin curând.' },
  { de: 'die Hose', right: 'pantalonii', wrong: 'furtunul (EN hose)', instead: ['der Schlauch'], src: 'EN', ex: 'Die Hose ist zu lang.', exRo: 'Pantalonii sunt prea lungi.' },
  { de: 'still', right: 'liniștit, tăcut', wrong: 'încă (EN still)', instead: ['noch'], src: 'EN', ex: 'Sei bitte still!', exRo: 'Taci, te rog!' },
  { de: 'wer', right: 'cine', wrong: 'unde (EN where)', instead: ['wo'], src: 'EN', ex: 'Wer ist das?', exRo: 'Cine e acesta?' },
  { de: 'wo', right: 'unde', wrong: 'cine (EN who)', instead: ['wer'], src: 'EN', ex: 'Wo wohnst du?', exRo: 'Unde locuiești?' },
  { de: 'der Rock', right: 'fusta', wrong: 'stânca (EN rock)', instead: ['der Felsen'], src: 'EN', ex: 'Sie trägt einen blauen Rock.', exRo: 'Poartă o fustă albastră.' },
  { de: 'das Bad', right: 'baia', wrong: 'rău (EN bad)', instead: ['schlecht'], src: 'EN', ex: 'Das Bad ist rechts.', exRo: 'Baia e în dreapta.' },
  { de: 'der Brief', right: 'scrisoarea', wrong: 'scurt (EN brief)', instead: ['kurz'], src: 'EN', ex: 'Ich schreibe einen Brief an die Behörde.', exRo: 'Scriu o scrisoare instituției.' },
  { de: 'sensibel', right: 'sensibil', wrong: 'rezonabil (EN sensible)', instead: ['vernünftig'], src: 'EN', ex: 'Sie ist sehr sensibel.', exRo: 'E foarte sensibilă.' },
  { de: 'will', right: 'vreau / vrea (wollen)', wrong: 'va (viitor, EN will)', instead: ['wird'], src: 'EN', ex: 'Ich will nach Hause.', exRo: 'Vreau acasă.' },
  { de: 'das Handy', right: 'telefonul mobil', wrong: 'practic, la îndemână (EN handy)', instead: ['praktisch'], src: 'EN', ex: 'Mein Handy ist leer.', exRo: 'Telefonul meu e descărcat.' },
  { de: 'das Personal', right: 'personalul (angajații)', wrong: 'personal, privat (EN personal)', instead: ['persönlich'], src: 'EN', ex: 'Das Personal ist sehr freundlich.', exRo: 'Personalul e foarte amabil.' },
  { de: 'brav', right: 'cuminte', wrong: 'curajos (EN brave)', instead: ['mutig'], src: 'EN', ex: 'Die Kinder waren heute sehr brav.', exRo: 'Copiii au fost foarte cuminți azi.' },
  { de: 'das Kind', right: 'copilul', wrong: 'amabil (EN kind)', instead: ['freundlich', 'nett'], src: 'EN', ex: 'Das Kind spielt im Garten.', exRo: 'Copilul se joacă în grădină.' },
  { de: 'der Mist', right: 'gunoiul / prostia („rahat”)', wrong: 'ceața (EN mist)', instead: ['der Nebel'], src: 'EN', ex: 'So ein Mist! Der Server ist wieder down.', exRo: 'Ce naiba! Serverul iar a căzut.' },
];

// Greșeli tipice — lecții scurte (aceleași componente ca lecțiile de gramatică)
export const TRAP_LESSONS = [
{ id: 'tr-01', title: 'Verbul pe locul 2', sub: 'Heute gehe ich — nu „Heute ich gehe”',
  sections: [
    { h: 'Capcana', html: `<p>În română poți pune ce vrei la început și apoi subiectul: <i>„Azi eu merg la muncă.”</i> În germană, <b>verbul conjugat stă mereu pe locul 2</b>. Dacă pui altceva pe locul 1 (timp, loc, obiect), subiectul trece <b>după</b> verb.</p>
<table><tr><th>Locul 1</th><th>Locul 2 (verb)</th><th>Restul</th></tr>
<tr><td>Ich</td><td><b>gehe</b></td><td>heute ins Büro.</td></tr>
<tr><td>Heute</td><td><b>gehe</b></td><td>ich ins Büro.</td></tr>
<tr><td>Am Montag</td><td><b>habe</b></td><td>ich ein Meeting.</td></tr>
<tr><td>Leider</td><td><b>kann</b></td><td>ich nicht kommen.</td></tr></table>
<div class="tip">❌ Heute ich gehe ins Büro. ✅ Heute gehe ich ins Büro.</div>
<ul class="ex"><li>Morgen arbeite ich von zu Hause. — Mâine lucrez de acasă.</li><li>Dann starte ich den Server neu. — Apoi repornesc serverul.</li><li>Deshalb bin ich müde. — De aceea sunt obosit.</li></ul>` },
    { h: 'Excepții: und, aber, oder, denn, sondern', html: `<p>Conjuncțiile <b>und, aber, oder, denn, sondern</b> stau pe „locul 0” — nu schimbă ordinea: <i>Ich bin müde, <b>aber</b> ich arbeite weiter.</i> Dar <b>deshalb, trotzdem, dann, danach</b> ocupă locul 1: <i>Ich bin müde, <b>deshalb gehe ich</b> nach Hause.</i></p>` },
  ],
  exercises: [
    O('Mâine merg la Berlin.', 'Morgen fahre ich nach Berlin.'),
    O('Din păcate nu am timp.', 'Leider habe ich keine Zeit.'),
    M('Care e corect?', ['Heute arbeite ich lange.', 'Heute ich arbeite lange.', 'Heute ich lange arbeite.'], 'Heute arbeite ich lange.', 'Verbul pe locul 2, subiectul după el.'),
    M('Care e corect?', ['Ich bin krank, deshalb bleibe ich zu Hause.', 'Ich bin krank, deshalb ich bleibe zu Hause.', 'Ich bin krank, deshalb ich zu Hause bleibe.'], 'Ich bin krank, deshalb bleibe ich zu Hause.', '„deshalb” ocupă locul 1 → verb, apoi subiect.'),
    M('Care e corect?', ['Ich bin müde, aber ich arbeite weiter.', 'Ich bin müde, aber arbeite ich weiter.'], 'Ich bin müde, aber ich arbeite weiter.', '„aber” nu ocupă loc — ordinea rămâne normală.'),
    T('Completează: Am Wochenende ___ ich meine Eltern. (besuchen)', 'besuche', 'Verbul pe locul 2: Am Wochenende besuche ich…'),
    O('Apoi verific backup-ul.', 'Dann prüfe ich das Backup.'),
    O('În birou lucrăm cu Linux.', 'Im Büro arbeiten wir mit Linux.'),
  ] },
{ id: 'tr-02', title: 'Verbul la final (weil, dass, wenn, ob)', sub: '…, weil ich arbeiten muss',
  sections: [
    { h: 'Capcana', html: `<p>În română ordinea nu se schimbă după „pentru că”, „că”, „dacă”. În germană, după <b>weil, dass, wenn, ob, als, obwohl, damit, bevor, nachdem</b> și după pronumele relative, <b>verbul conjugat merge la sfârșitul propoziției</b>.</p>
<div class="tip">❌ …, weil ich habe keine Zeit. ✅ …, weil ich keine Zeit <b>habe</b>.</div>
<table><tr><th>Propoziția</th><th>Ultimul cuvânt</th></tr>
<tr><td>…, weil ich heute arbeiten <b>muss</b>.</td><td>modalul la final</td></tr>
<tr><td>…, dass er gestern gekommen <b>ist</b>.</td><td>auxiliarul la final</td></tr>
<tr><td>…, ob der Server <b>läuft</b>.</td><td>verbul simplu la final</td></tr>
<tr><td>…, wenn du Zeit <b>hast</b>.</td><td></td></tr></table>
<ul class="ex"><li>Ich weiß nicht, ob das Backup fertig ist. — Nu știu dacă backup-ul e gata.</li><li>Ich glaube, dass er recht hat. — Cred că are dreptate.</li><li>Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte. — Învăț germana pentru că vreau să lucrez în Germania.</li></ul>` },
    { h: 'Bonus: denn = weil, dar fără inversare', html: `<p><i>Ich bleibe zu Hause, <b>denn</b> ich bin krank.</i> = <i>…, <b>weil</b> ich krank <b>bin</b>.</i> Dacă nu ești sigur, folosește <b>denn</b> — ordinea rămâne normală.</p>` },
  ],
  exercises: [
    O('Nu vin pentru că sunt bolnav.', 'Ich komme nicht, weil ich krank bin.'),
    O('Cred că serverul e prea lent.', 'Ich glaube, dass der Server zu langsam ist.'),
    M('Care e corect?', ['…, weil ich keine Zeit habe.', '…, weil ich habe keine Zeit.', '…, weil habe ich keine Zeit.'], '…, weil ich keine Zeit habe.'),
    M('Care e corect?', ['Ich weiß nicht, ob er heute kommt.', 'Ich weiß nicht, ob er kommt heute.', 'Ich weiß nicht, ob kommt er heute.'], 'Ich weiß nicht, ob er heute kommt.'),
    T('Completează: Ich lerne viel, weil ich die Prüfung bestehen ___. (vreau — wollen)', 'will', 'Modalul conjugat merge la final.'),
    T('Completează: Er sagt, dass er gestern lange gearbeitet ___.', 'hat'),
    O('Sună-mă dacă ai timp.', 'Ruf mich an, wenn du Zeit hast.'),
    O('Știi dacă baza de date rulează?', 'Weißt du, ob die Datenbank läuft?'),
  ] },
{ id: 'tr-03', title: 'seit, vor, für, in (timp)', sub: '„de 3 ani” = seit drei Jahren',
  sections: [
    { h: 'Capcana', html: `<p>Româna folosește „de”, „acum”, „pentru”, „peste” — germana are 4 cuvinte diferite, toate cu <b>dativ</b> (cu excepția lui für + acuzativ):</p>
<table><tr><th>Română</th><th>Germană</th><th>Exemplu</th></tr>
<tr><td>locuiesc aici <b>de</b> 3 ani (și încă locuiesc)</td><td><b>seit</b> + Dativ + <b>prezent</b></td><td>Ich wohne <b>seit</b> drei Jahren hier.</td></tr>
<tr><td>am venit <b>acum</b> 3 ani</td><td><b>vor</b> + Dativ + trecut</td><td>Ich bin <b>vor</b> drei Jahren gekommen.</td></tr>
<tr><td>plec <b>pentru</b> 3 zile</td><td><b>für</b> + Akkusativ</td><td>Ich fahre <b>für</b> drei Tage nach Wien.</td></tr>
<tr><td>vin <b>peste</b> 3 zile</td><td><b>in</b> + Dativ</td><td>Ich komme <b>in</b> drei Tagen.</td></tr></table>
<div class="tip">❌ Ich habe seit drei Jahren hier gewohnt. ✅ Ich wohne <b>seit</b> drei Jahren hier. — acțiunea continuă → <b>prezent</b>!</div>` },
    { h: 'Atenție la dativ plural', html: `<p>seit drei Jahr<b>en</b>, vor zwei Woch<b>en</b>, in fünf Minut<b>en</b>, seit vier Monat<b>en</b> — dativul plural primește <b>-n</b>.</p>
<ul class="ex"><li>Ich lerne seit zwei Monaten Deutsch. — Învăț germana de două luni.</li><li>Vor einer Woche war ich in Iași. — Acum o săptămână am fost la Iași.</li><li>Das Meeting beginnt in zehn Minuten. — Ședința începe peste zece minute.</li></ul>` },
  ],
  exercises: [
    M('„Lucrez aici de 5 ani.”', ['Ich arbeite seit fünf Jahren hier.', 'Ich arbeite vor fünf Jahren hier.', 'Ich habe seit fünf Jahren hier gearbeitet.'], 'Ich arbeite seit fünf Jahren hier.', 'Acțiunea continuă → seit + prezent.'),
    M('„Am terminat facultatea acum 10 ani.”', ['Ich habe vor zehn Jahren das Studium beendet.', 'Ich habe seit zehn Jahren das Studium beendet.', 'Ich habe für zehn Jahre das Studium beendet.'], 'Ich habe vor zehn Jahren das Studium beendet.'),
    T('„Vin peste 5 minute.” — Ich komme ___ fünf Minuten.', 'in'),
    T('„Plec pentru o săptămână la Viena.” — Ich fahre ___ eine Woche nach Wien.', 'für'),
    T('„Învăț germana de 3 luni.” — Ich lerne ___ drei Monaten Deutsch.', 'seit'),
    T('Completează forma: seit zwei ___ (Woche, plural dativ)', 'Wochen'),
    O('Locuiesc în Bălți de 10 ani.', 'Ich wohne seit zehn Jahren in Bălți.'),
    O('Acum două zile serverul a căzut.', 'Vor zwei Tagen ist der Server ausgefallen.'),
  ] },
{ id: 'tr-04', title: 'wenn, als, wann, ob', sub: '„când” și „dacă” au câte două traduceri',
  sections: [
    { h: '„Când”', html: `<table><tr><th>Situația</th><th>Germană</th><th>Exemplu</th></tr>
<tr><td>întrebare (directă/indirectă)</td><td><b>wann</b></td><td><b>Wann</b> kommst du? Ich weiß nicht, <b>wann</b> er kommt.</td></tr>
<tr><td>o singură dată în trecut</td><td><b>als</b></td><td><b>Als</b> ich 20 war, habe ich in Chișinău studiert.</td></tr>
<tr><td>de fiecare dată / prezent / viitor</td><td><b>wenn</b></td><td><b>Wenn</b> ich müde bin, trinke ich Kaffee.</td></tr></table>` },
    { h: '„Dacă”', html: `<table><tr><th>Situația</th><th>Germană</th><th>Exemplu</th></tr>
<tr><td>condiție („în cazul în care”)</td><td><b>wenn</b> / falls</td><td><b>Wenn</b> es regnet, bleiben wir zu Hause.</td></tr>
<tr><td>întrebare indirectă („oare”)</td><td><b>ob</b></td><td>Ich weiß nicht, <b>ob</b> es regnet.</td></tr></table>
<div class="tip">Test rapid: dacă poți pune „oare” → <b>ob</b>. „Nu știu (oare) dacă vine” → ob.</div>` },
  ],
  exercises: [
    T('___ kommst du nach Hause? (Când)', 'Wann'),
    T('___ ich ein Kind war, wohnten wir in Bălți. (Când — o dată, în trecut)', 'Als'),
    T('___ ich Zeit habe, lese ich. (Când — de fiecare dată)', 'Wenn'),
    T('Ich weiß nicht, ___ der Zug Verspätung hat. (dacă — oare)', 'ob'),
    T('___ du Hilfe brauchst, ruf mich an. (Dacă — condiție)', 'Wenn'),
    M('„Mă întreabă dacă am timp.”', ['Er fragt, ob ich Zeit habe.', 'Er fragt, wenn ich Zeit habe.', 'Er fragt, wann ich Zeit habe.'], 'Er fragt, ob ich Zeit habe.'),
    M('„Când am ajuns, ședința începuse deja.”', ['Als ich ankam, hatte das Meeting schon begonnen.', 'Wenn ich ankam, hatte das Meeting schon begonnen.', 'Wann ich ankam, hatte das Meeting schon begonnen.'], 'Als ich ankam, hatte das Meeting schon begonnen.'),
    M('„Spune-mi când începe filmul.”', ['Sag mir, wann der Film beginnt.', 'Sag mir, wenn der Film beginnt.', 'Sag mir, als der Film beginnt.'], 'Sag mir, wann der Film beginnt.', 'Întrebare indirectă despre timp → wann.'),
  ] },
{ id: 'tr-05', title: 'wissen, kennen, können', sub: '„a ști” în trei feluri',
  sections: [
    { h: 'Capcana', html: `<table><tr><th>Română</th><th>Germană</th><th>Exemplu</th></tr>
<tr><td>a ști un fapt, o informație</td><td><b>wissen</b></td><td>Ich <b>weiß</b>, wo er wohnt. Ich <b>weiß</b> es nicht.</td></tr>
<tr><td>a cunoaște o persoană, un loc, un lucru</td><td><b>kennen</b></td><td>Ich <b>kenne</b> ihn. Ich <b>kenne</b> Berlin. Kennst du PostgreSQL?</td></tr>
<tr><td>a ști să faci ceva (abilitate)</td><td><b>können</b></td><td>Ich <b>kann</b> schwimmen. Ich <b>kann</b> Deutsch.</td></tr></table>
<div class="tip">❌ Ich weiß ihn. ✅ Ich kenne ihn. · ❌ Ich weiß schwimmen. ✅ Ich kann schwimmen.</div>
<p><b>wissen</b> e neregulat: ich weiß, du weißt, er weiß, wir wissen.</p>` },
  ],
  exercises: [
    T('Ich ___ nicht, wie spät es ist. (a ști)', 'weiß'),
    T('___ du meinen Kollegen Andrei? (a cunoaște)', 'Kennst'),
    T('Sie ___ sehr gut Klavier spielen. (a ști să)', 'kann'),
    T('Wir ___ die Stadt noch nicht. (a cunoaște)', 'kennen'),
    T('___ du, wann das Meeting beginnt?', 'Weißt'),
    M('„Știi să programezi în Python?”', ['Kannst du in Python programmieren?', 'Weißt du in Python programmieren?', 'Kennst du in Python programmieren?'], 'Kannst du in Python programmieren?'),
    M('„Cunosc bine problema asta.”', ['Ich kenne das Problem gut.', 'Ich weiß das Problem gut.', 'Ich kann das Problem gut.'], 'Ich kenne das Problem gut.'),
    T('Er ___ die Antwort nicht. (a ști, el)', 'weiß'),
  ] },
{ id: 'tr-06', title: 'lernen, studieren, lehren', sub: '„învăț la facultate” = ich studiere',
  sections: [
    { h: 'Capcana', html: `<table><tr><th>Română</th><th>Germană</th></tr>
<tr><td>a învăța (ceva nou, pentru examen, o limbă)</td><td><b>lernen</b>: Ich lerne Deutsch. Ich lerne für die Prüfung.</td></tr>
<tr><td>a studia la universitate / „învăț la facultate”</td><td><b>studieren</b>: Ich studiere Informatik in Iași.</td></tr>
<tr><td>a învăța pe alții, a preda</td><td><b>lehren</b> / <b>unterrichten</b> / <b>beibringen</b>: Er unterrichtet Mathe. Sie bringt mir Schach bei.</td></tr>
<tr><td>a afla</td><td><b>erfahren</b>: Ich habe gerade erfahren, dass…</td></tr></table>
<div class="tip">❌ Ich lerne an der Universität Informatik. ✅ Ich studiere Informatik. · ❌ Er lernt mich Deutsch. ✅ Er bringt mir Deutsch bei.</div>` },
  ],
  exercises: [
    T('Mein Bruder ___ Medizin in Bukarest. (studiază la facultate)', 'studiert'),
    T('Ich ___ jeden Tag 20 neue Wörter. (învăț)', 'lerne'),
    M('„Profesorul ne învață gramatica.”', ['Der Lehrer bringt uns Grammatik bei.', 'Der Lehrer lernt uns Grammatik.', 'Der Lehrer studiert uns Grammatik.'], 'Der Lehrer bringt uns Grammatik bei.'),
    M('„Am aflat azi de la șef.”', ['Ich habe es heute vom Chef erfahren.', 'Ich habe es heute vom Chef gelernt.', 'Ich habe es heute vom Chef studiert.'], 'Ich habe es heute vom Chef erfahren.'),
    T('Sie ___ an einer Schule Englisch. (predă)', ['unterrichtet', 'lehrt']),
    O('Am studiat inginerie și informatică.', 'Ich habe Ingenieurwesen und Informatik studiert.'),
  ] },
{ id: 'tr-07', title: 'Verbe cu alt caz decât crezi', sub: 'Ich helfe dir — nu „dich”',
  sections: [
    { h: 'Dativ, deși în română e „pe cineva”', html: `<p>În română spunem „îl ajut <b>pe</b> el” (acuzativ), dar în germană <b>helfen</b> cere <b>dativ</b>. La fel:</p>
<table><tr><th>Verb + Dativ</th><th>Exemplu</th></tr>
<tr><td>helfen (a ajuta)</td><td>Ich helfe <b>dir</b>. Kannst du <b>mir</b> helfen?</td></tr>
<tr><td>danken (a mulțumi)</td><td>Ich danke <b>Ihnen</b>.</td></tr>
<tr><td>gratulieren (a felicita)</td><td>Wir gratulieren <b>dir</b> zum Geburtstag.</td></tr>
<tr><td>folgen (a urma)</td><td>Folgen Sie <b>mir</b>, bitte.</td></tr>
<tr><td>glauben (a crede pe cineva)</td><td>Ich glaube <b>dir</b>.</td></tr>
<tr><td>gehören (a aparține)</td><td>Das Auto gehört <b>meinem</b> Vater.</td></tr>
<tr><td>gefallen / passen / schmecken</td><td>Das gefällt <b>mir</b>. Der Termin passt <b>mir</b>.</td></tr></table>` },
    { h: 'Acuzativ, deși în română e „lui / îi”', html: `<table><tr><th>Verb + Akkusativ</th><th>Exemplu</th></tr>
<tr><td>anrufen (a suna pe cineva)</td><td>Ich rufe <b>dich</b> an.</td></tr>
<tr><td>fragen (a întreba)</td><td>Frag <b>den</b> Chef!</td></tr>
<tr><td>besuchen (a vizita)</td><td>Ich besuche <b>meinen</b> Bruder.</td></tr>
<tr><td>brauchen (a avea nevoie de)</td><td>Ich brauche <b>einen</b> neuen Laptop.</td></tr></table>` },
  ],
  exercises: [
    T('Kannst du ___ helfen? (mie)', 'mir'),
    T('Ich rufe ___ morgen an. (pe tine)', 'dich'),
    T('Wir danken ___ für Ihre Hilfe. (dumneavoastră)', 'Ihnen'),
    M('„Îl ajut pe colegul meu.”', ['Ich helfe meinem Kollegen.', 'Ich helfe meinen Kollegen.', 'Ich helfe mein Kollege.'], 'Ich helfe meinem Kollegen.', 'helfen + Dativ: dem/meinem Kollegen.'),
    M('„Îl întreb pe șef.”', ['Ich frage den Chef.', 'Ich frage dem Chef.'], 'Ich frage den Chef.', 'fragen + Akkusativ.'),
    T('Das Handy gehört ___ Schwester. (surorii mele)', 'meiner'),
    T('Wir gratulieren ___ zur Hochzeit! (ție)', 'dir'),
    T('Ich glaube ___ nicht. (lui)', 'ihm'),
  ] },
{ id: 'tr-08', title: 'Verbe cu prepoziție', sub: 'warten auf, denken an, Angst vor…',
  sections: [
    { h: 'Capcana', html: `<p>Multe verbe au o prepoziție fixă, adesea diferită de română. Învață-le <b>în bloc</b>, cu cazul:</p>
<table><tr><th>Română</th><th>Germană</th></tr>
<tr><td>a aștepta <b>pe</b> cineva / ceva</td><td>warten <b>auf</b> + Akk: Ich warte auf den Bus.</td></tr>
<tr><td>a se gândi <b>la</b></td><td>denken <b>an</b> + Akk: Ich denke an dich.</td></tr>
<tr><td>a se bucura <b>de</b> (ce urmează)</td><td>sich freuen <b>auf</b> + Akk: Ich freue mich auf den Urlaub.</td></tr>
<tr><td>a se bucura <b>de</b> (ce s-a întâmplat)</td><td>sich freuen <b>über</b> + Akk: Ich freue mich über das Geschenk.</td></tr>
<tr><td>a-i fi frică <b>de</b></td><td>Angst haben <b>vor</b> + Dat: Er hat Angst vor Hunden.</td></tr>
<tr><td>a fi interesat <b>de</b></td><td>sich interessieren <b>für</b> + Akk: Ich interessiere mich für Sicherheit.</td></tr>
<tr><td>a participa <b>la</b></td><td>teilnehmen <b>an</b> + Dat: Ich nehme an dem Kurs teil.</td></tr>
<tr><td>a depinde <b>de</b></td><td>abhängen <b>von</b> + Dat: Das hängt vom Wetter ab.</td></tr>
<tr><td>a cere (ceva)</td><td>bitten <b>um</b> + Akk: Ich bitte um Hilfe.</td></tr>
<tr><td>a visa <b>la</b></td><td>träumen <b>von</b> + Dat: Ich träume von einem Haus.</td></tr>
<tr><td>a-și aminti <b>de</b></td><td>sich erinnern <b>an</b> + Akk: Ich erinnere mich an dich.</td></tr></table>` },
  ],
  exercises: [
    T('Ich warte ___ deine Antwort.', 'auf'),
    T('Er denkt oft ___ seine Familie.', 'an'),
    T('Sie hat Angst ___ der Prüfung.', 'vor'),
    T('Ich interessiere mich ___ Datenbanken.', 'für'),
    T('Wir freuen uns ___ das Wochenende. (care urmează)', 'auf'),
    T('Das hängt ___ dem Budget ab.', 'von'),
    T('Ich nehme ___ der Schulung teil.', 'an'),
    T('Darf ich Sie ___ einen Gefallen bitten?', 'um'),
    M('„Mă bucur de cadoul tău.” (l-am primit)', ['Ich freue mich über dein Geschenk.', 'Ich freue mich auf dein Geschenk.', 'Ich freue mich von deinem Geschenk.'], 'Ich freue mich über dein Geschenk.'),
    T('Erinnerst du dich ___ unseren ersten Chef?', 'an'),
  ] },
{ id: 'tr-09', title: 'Articol: unde lipsește, unde apare', sub: 'Ich bin Lehrer · in der Schweiz · nach Hause',
  sections: [
    { h: 'Fără articol (deși în română… depinde)', html: `<ul>
<li><b>Profesii, naționalități</b>: Ich bin <b>Datenbankadministrator</b>. Er ist <b>Rumäne</b>. (❌ ein Datenbankadministrator — doar dacă ai un adjectiv: Er ist ein <b>guter</b> Lehrer.)</li>
<li><b>Senzații</b>: Ich habe <b>Hunger / Durst / Zeit / Angst / Fieber</b>.</li>
<li><b>Limbi</b>: Ich spreche <b>Deutsch</b>.</li>
<li><b>Materii, cantități nedefinite</b>: Ich trinke <b>Wasser</b>. Ich brauche <b>Geld</b>.</li></ul>` },
    { h: 'Cu articol (deși în română nu)', html: `<ul>
<li><b>Țări feminine/plural</b>: <b>die</b> Schweiz, <b>die</b> Türkei, <b>die</b> Ukraine, <b>die</b> USA → in <b>der</b> Schweiz, in <b>die</b> Türkei. (Dar: Deutschland, Rumänien, Moldau — fără articol.)</li>
<li><b>Luni, anotimpuri, zile</b>: im Mai, im Winter, am Montag.</li>
<li><b>Străzi</b>: Ich wohne in <b>der</b> Lindenstraße.</li></ul>
<div class="tip">acasă = <b>zu Hause</b> (unde ești) · spre casă = <b>nach Hause</b> (unde mergi). ❌ Ich gehe zu Hause. ✅ Ich gehe nach Hause.</div>` },
  ],
  exercises: [
    M('„Sunt inginer.”', ['Ich bin Ingenieur.', 'Ich bin ein Ingenieur.', 'Ich bin der Ingenieur.'], 'Ich bin Ingenieur.'),
    M('„Mi-e foame.”', ['Ich habe Hunger.', 'Ich habe einen Hunger.', 'Ich bin hungrig auf.'], 'Ich habe Hunger.'),
    T('Ich fahre im Sommer in ___ Schweiz.', 'die'),
    T('Mein Freund wohnt in ___ Türkei.', 'der'),
    T('Nach der Arbeit gehe ich ___ Hause. (merg spre casă)', 'nach'),
    T('Am Wochenende bleibe ich ___ Hause. (stau acasă)', 'zu'),
    M('„Merg în Germania.”', ['Ich fahre nach Deutschland.', 'Ich fahre in die Deutschland.', 'Ich fahre zu Deutschland.'], 'Ich fahre nach Deutschland.', 'Țări fără articol → nach.'),
    M('„Ea e o profesoară foarte bună.”', ['Sie ist eine sehr gute Lehrerin.', 'Sie ist sehr gute Lehrerin.'], 'Sie ist eine sehr gute Lehrerin.', 'Cu adjectiv → articolul revine.'),
  ] },
{ id: 'tr-10', title: 'Negația: nicht, kein, nichts', sub: '„Nu am nimic” = Ich habe nichts',
  sections: [
    { h: 'kein sau nicht?', html: `<ul>
<li><b>kein</b> neagă un substantiv cu articol nehotărât sau fără articol: Ich habe <b>kein</b> Auto. Ich habe <b>keine</b> Zeit. Er ist <b>kein</b> Arzt.</li>
<li><b>nicht</b> neagă tot restul: verbe, adjective, substantive cu articol hotărât: Ich komme <b>nicht</b>. Das ist <b>nicht</b> mein Auto. Ich finde den Schlüssel <b>nicht</b>.</li></ul>` },
    { h: 'Fără dublă negație!', html: `<p>Româna dublează negația: „<b>nu</b> am <b>nimic</b>”, „<b>nu</b> vine <b>nimeni</b>”, „<b>nu</b> merg <b>niciodată</b>”. În germană — <b>o singură negație</b>:</p>
<table><tr><th>Română</th><th>✅ Germană</th><th>❌</th></tr>
<tr><td>Nu am nimic.</td><td>Ich habe <b>nichts</b>.</td><td>Ich habe nicht nichts.</td></tr>
<tr><td>Nu vine nimeni.</td><td><b>Niemand</b> kommt.</td><td>Niemand kommt nicht.</td></tr>
<tr><td>Nu fumez niciodată.</td><td>Ich rauche <b>nie</b>.</td><td>Ich rauche nicht nie.</td></tr>
<tr><td>Nu e nicăieri.</td><td>Er ist <b>nirgends</b>.</td><td></td></tr></table>` },
  ],
  exercises: [
    T('Ich habe ___ Zeit. (nu am timp)', 'keine'),
    T('Ich verstehe das ___. (nu înțeleg)', 'nicht'),
    T('Er hat ___ Bruder. (nu are frate)', 'keinen'),
    M('„Nu știu nimic.”', ['Ich weiß nichts.', 'Ich weiß nicht nichts.', 'Ich weiß kein nichts.'], 'Ich weiß nichts.'),
    M('„Nu a sunat nimeni.”', ['Niemand hat angerufen.', 'Niemand hat nicht angerufen.', 'Nicht niemand hat angerufen.'], 'Niemand hat angerufen.'),
    M('„Nu am fost niciodată în Viena.”', ['Ich war noch nie in Wien.', 'Ich war nicht nie in Wien.', 'Ich war noch nicht nie in Wien.'], 'Ich war noch nie in Wien.'),
    T('Das ist ___ mein Laptop. (nu e laptopul meu)', 'nicht'),
    T('Wir haben ___ Probleme. (nu avem probleme)', 'keine'),
  ] },
{ id: 'tr-11', title: 'Ora, numerele, datele', sub: 'halb acht = 7:30 (nu 8:30!)',
  sections: [
    { h: 'Ora', html: `<p><b>halb + ora următoare</b>: <i>halb acht</i> = jumătate <b>spre</b> opt = <b>7:30</b>. Româna gândește „opt și jumătate” = 8:30 — capcana clasică!</p>
<table><tr><th>Ora</th><th>Vorbit</th></tr>
<tr><td>7:30</td><td><b>halb acht</b></td></tr><tr><td>7:15</td><td>Viertel nach sieben</td></tr><tr><td>7:45</td><td>Viertel vor acht</td></tr><tr><td>7:10</td><td>zehn nach sieben</td></tr><tr><td>7:50</td><td>zehn vor acht</td></tr></table>` },
    { h: 'Numere și date', html: `<ul><li>Unitățile <b>înainte</b> de zeci: 21 = <b>einundzwanzig</b> (unu-și-douăzeci), 58 = achtundfünfzig.</li>
<li>Zecimale cu <b>virgulă</b>, mii cu <b>punct</b>: 2,5 (zwei Komma fünf) · 10.000 Euro.</li>
<li>Data: <b>am</b> 5. Mai (am fünften Mai); <b>im</b> Mai; <b>2026</b> fără „în”: „Ich bin 2026 umgezogen” sau „im Jahr 2026” (❌ in 2026).</li></ul>` },
  ],
  exercises: [
    M('Cât e ceasul la „halb neun”?', ['8:30', '9:30', '9:00'], '8:30'),
    M('Cum spui 6:30?', ['halb sieben', 'halb sechs', 'sechs halb'], 'halb sieben'),
    M('Cum spui 10:45?', ['Viertel vor elf', 'Viertel nach zehn', 'Viertel vor zehn'], 'Viertel vor elf'),
    T('Scrie în cuvinte: 34', 'vierunddreißig'),
    T('Scrie în cuvinte: 71', 'einundsiebzig'),
    M('„M-am născut în 1988.”', ['Ich bin 1988 geboren.', 'Ich bin in 1988 geboren.', 'Ich bin an 1988 geboren.'], 'Ich bin 1988 geboren.'),
    T('Ich habe ___ 3. Mai Geburtstag. (pe 3 mai)', 'am'),
    M('Cât e „zwei Komma fünf Millionen”?', ['2,5 milioane', '25 de milioane', '2.005.000'], '2,5 milioane'),
  ] },
{ id: 'tr-12', title: 'Timpuri: perfect, prezent pentru viitor', sub: 'Morgen fahre ich · Gestern habe ich…',
  sections: [
    { h: 'Trecutul în vorbire = Perfekt', html: `<p>Româna vorbită folosește perfectul compus — ca germana: <b>Ich habe gearbeitet</b> = am lucrat. Präteritum (ich arbeitete) e mai mult scris. Excepții frecvente în Präteritum și în vorbire: <b>war, hatte, konnte, musste, wollte, gab es</b>.</p>
<div class="tip">Verbele de mișcare / schimbare de stare iau <b>sein</b>: ich <b>bin</b> gefahren, gegangen, gekommen, aufgestanden, eingeschlafen; ❌ ich habe gefahren (cu excepția lui „a conduce ceva”: Ich habe das Auto gefahren).</div>` },
    { h: 'Viitor = adesea prezent', html: `<p>Când e clar din context, germana folosește <b>prezentul</b> pentru viitor: <i><b>Morgen fahre ich</b> nach Iași.</i> „werden” (Ich werde fahren) e pentru promisiuni, previziuni sau accent.</p>
<p>Iar „de 3 ani” cu acțiune care continuă → <b>prezent</b> (vezi lecția „seit”).</p>` },
  ],
  exercises: [
    T('Gestern ___ ich nach Chișinău gefahren. (auxiliar)', 'bin'),
    T('Ich ___ lange geschlafen. (auxiliar)', 'habe'),
    T('Wir ___ um 7 Uhr aufgestanden. (auxiliar)', 'sind'),
    M('„Mâine merg la medic.” (natural)', ['Morgen gehe ich zum Arzt.', 'Morgen ich werde zum Arzt gehen.', 'Morgen bin ich zum Arzt gegangen.'], 'Morgen gehe ich zum Arzt.'),
    M('„Ieri am fost la birou.” (natural)', ['Gestern war ich im Büro.', 'Gestern habe ich im Büro gewesen.', 'Gestern bin ich im Büro.'], 'Gestern war ich im Büro.'),
    T('Was ___ passiert? (ce s-a întâmplat — auxiliar)', 'ist'),
    O('Am așteptat o oră.', 'Ich habe eine Stunde gewartet.'),
  ] },
{ id: 'tr-13', title: 'Politețe: Sie, möchte, könnten', sub: '„Ich will” sună nepoliticos',
  sections: [
    { h: 'Registrul', html: `<ul>
<li>Cu necunoscuți, la birou, la oficii: <b>Sie</b> (cu S mare) + verbul la plural: <i>Haben <b>Sie</b> Zeit?</i> Treceți la <b>du</b> doar când vă propune celălalt (<i>Wollen wir uns duzen?</i>).</li>
<li><b>Ich will</b> = vreau (direct, poate suna brutal). Politicos: <b>Ich möchte</b> / <b>Ich hätte gern</b>.</li>
<li>Rugăminți: <b>Könnten Sie</b> mir bitte helfen? <b>Würden Sie</b> bitte die Tür schließen? (Mai politicos decât „Helfen Sie mir!”).</li>
<li>„Poftim?” = <b>Wie bitte?</b> · „Cu plăcere” = <b>Gern geschehen</b> / Bitte.</li></ul>` },
    { h: 'E-mail formal', html: `<p><b>Sehr geehrte Frau Weber,</b> / <b>Sehr geehrter Herr Weber,</b> / Sehr geehrte Damen und Herren, — după virgulă, prima linie începe cu <b>literă mică</b>: <i>ich schreibe Ihnen, weil…</i> Încheiere: <b>Mit freundlichen Grüßen</b> (fără virgulă după).</p>` },
  ],
  exercises: [
    M('La recepția hotelului, politicos:', ['Ich hätte gern ein Zimmer für zwei Nächte.', 'Ich will ein Zimmer für zwei Nächte.', 'Gib mir ein Zimmer für zwei Nächte.'], 'Ich hätte gern ein Zimmer für zwei Nächte.'),
    M('Rugăminte politicoasă către un necunoscut:', ['Könnten Sie mir bitte helfen?', 'Kannst du mir helfen?', 'Hilf mir!'], 'Könnten Sie mir bitte helfen?'),
    T('Sehr ___ Frau Müller, (formula de adresare)', 'geehrte'),
    T('Sehr ___ Herr Schmidt,', 'geehrter'),
    M('Încheierea unui e-mail formal:', ['Mit freundlichen Grüßen', 'Viele Küsse', 'Tschüss'], 'Mit freundlichen Grüßen'),
    M('Nu ai înțeles ce a spus colegul. Spui:', ['Wie bitte?', 'Was?', 'Hä?'], 'Wie bitte?'),
    T('___ Sie mir bitte die Datei schicken? (ați putea)', 'Könnten'),
  ] },
{ id: 'tr-14', title: 'Reflexiv sau nu?', sub: 'heiraten (nereflexiv!) · sich beeilen',
  sections: [
    { h: 'Reflexive în română, NU în germană', html: `<table><tr><th>Română</th><th>Germană</th></tr>
<tr><td>a <b>se</b> căsători</td><td><b>heiraten</b>: Wir heiraten im Mai.</td></tr>
<tr><td>a <b>se</b> plimba</td><td><b>spazieren gehen</b>: Wir gehen spazieren.</td></tr>
<tr><td>a <b>se</b> întâmpla</td><td><b>passieren</b>: Was ist passiert?</td></tr>
<tr><td>a <b>se</b> termina</td><td><b>enden</b> / zu Ende sein: Der Film endet um 10.</td></tr>
<tr><td>a <b>se</b> îmbolnăvi</td><td><b>krank werden</b></td></tr>
<tr><td>a <b>se</b> trezi</td><td><b>aufwachen</b>: Ich wache um 6 auf.</td></tr>
<tr><td>a <b>se</b> întoarce</td><td><b>zurückkommen</b></td></tr></table>` },
    { h: 'Reflexive în germană, NU în română', html: `<table><tr><th>Germană</th><th>Română</th></tr>
<tr><td><b>sich beeilen</b></td><td>a se grăbi (aici e la fel ✓)</td></tr>
<tr><td><b>sich erkälten</b></td><td>a răci</td></tr>
<tr><td><b>sich ausruhen</b></td><td>a se odihni ✓</td></tr>
<tr><td><b>sich bewerben</b></td><td>a candida, a aplica</td></tr>
<tr><td><b>sich entscheiden</b></td><td>a decide</td></tr>
<tr><td><b>sich beschweren</b></td><td>a se plânge ✓</td></tr>
<tr><td><b>sich verspäten</b></td><td>a întârzia</td></tr></table>` },
  ],
  exercises: [
    M('„Ne căsătorim în iunie.”', ['Wir heiraten im Juni.', 'Wir heiraten uns im Juni.', 'Wir verheiraten uns im Juni.'], 'Wir heiraten im Juni.'),
    M('„Ce s-a întâmplat?”', ['Was ist passiert?', 'Was hat sich passiert?', 'Was hat passiert?'], 'Was ist passiert?'),
    T('Ich habe ___ erkältet. (am răcit)', 'mich'),
    T('Er bewirbt ___ bei einer IT-Firma. (aplică)', 'sich'),
    M('„Am întârziat 10 minute.”', ['Ich habe mich um zehn Minuten verspätet.', 'Ich habe um zehn Minuten verspätet.', 'Ich bin zehn Minuten verspätet.'], 'Ich habe mich um zehn Minuten verspätet.'),
    M('„Mă trezesc la 6.”', ['Ich wache um sechs auf.', 'Ich wache mich um sechs auf.'], 'Ich wache um sechs auf.'),
    T('Hast du ___ schon entschieden? (te-ai decis)', 'dich'),
  ] },
{ id: 'tr-15', title: 'Expresii: „a lua”, „a face”, „a pune”', sub: 'eine Entscheidung treffen · es dauert',
  sections: [
    { h: 'Colocații care nu se traduc cuvânt cu cuvânt', html: `<table><tr><th>Română</th><th>✅ Germană</th><th>❌</th></tr>
<tr><td>a <b>lua</b> o decizie</td><td>eine Entscheidung <b>treffen</b></td><td>nehmen</td></tr>
<tr><td><b>ia</b> două ore</td><td>es <b>dauert</b> zwei Stunden</td><td>es nimmt</td></tr>
<tr><td>a <b>lua</b> pe cineva de la gară</td><td>jemanden vom Bahnhof <b>abholen</b></td><td>nehmen</td></tr>
<tr><td>a <b>pune</b> o întrebare</td><td>eine Frage <b>stellen</b></td><td>setzen</td></tr>
<tr><td>a <b>face</b> o poză</td><td>ein Foto <b>machen</b></td><td></td></tr>
<tr><td>a <b>face</b> o greșeală</td><td>einen Fehler <b>machen</b></td><td></td></tr>
<tr><td>a <b>da</b> un examen</td><td>eine Prüfung <b>machen / ablegen</b></td><td>geben</td></tr>
<tr><td>a <b>trece</b> un examen</td><td>eine Prüfung <b>bestehen</b></td><td></td></tr>
<tr><td>a <b>urma</b> un curs</td><td>einen Kurs <b>besuchen / machen</b></td><td>folgen</td></tr>
<tr><td>a-și <b>face</b> griji</td><td>sich Sorgen <b>machen</b></td><td></td></tr>
<tr><td>a <b>avea</b> dreptate</td><td><b>recht haben</b></td><td></td></tr>
<tr><td>a <b>ține</b> o prezentare</td><td>eine Präsentation <b>halten</b></td><td></td></tr></table>` },
  ],
  exercises: [
    T('Wir müssen heute eine Entscheidung ___.', 'treffen'),
    T('Die Migration ___ etwa drei Stunden. (ia, durează)', 'dauert'),
    T('Darf ich eine Frage ___?', 'stellen'),
    T('Ich hole dich um 8 vom Bahnhof ___.', 'ab'),
    T('Ich habe die Prüfung ___! (am trecut)', 'bestanden'),
    M('„Urmez un curs de germană.”', ['Ich besuche einen Deutschkurs.', 'Ich folge einem Deutschkurs.', 'Ich nehme einen Deutschkurs.'], 'Ich besuche einen Deutschkurs.'),
    T('Morgen ___ ich eine Präsentation über PostgreSQL.', 'halte'),
    M('„Nu-ți face griji!”', ['Mach dir keine Sorgen!', 'Mach keine Sorgen!', 'Hab keine Sorgen!'], 'Mach dir keine Sorgen!'),
  ] },
];
