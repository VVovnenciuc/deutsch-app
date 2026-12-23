// Pronunție: sunete dificile pentru vorbitorii de română. Fără recunoaștere vocală:
// asculți (TTS), deosebești perechi minimale, înveți regulile de citire și accentul.
// pairs: [cuvânt1, cuvânt2, traducere1, traducere2] — la exercițiu se redă unul dintre ele
const M = (q, opts, a, ex = '') => ({ t: 'mc', q, opts, a: [a], ex });

export const PRON = [
{ id: 'pr-01', title: 'Umlaut: ä, ö, ü', sub: 'schon ≠ schön, Bruder ≠ Brüder',
  sections: [
    { h: 'Cum se formează', html: `<ul>
<li><b>ä</b> ≈ <b>e</b> deschis (ca în „mere”): <span class="say">Käse</span>, <span class="say">Äpfel</span>, <span class="say">spät</span>.</li>
<li><b>ö</b>: spune <b>e</b> și rotunjește buzele ca pentru <b>o</b>: <span class="say">schön</span>, <span class="say">hören</span>, <span class="say">können</span>.</li>
<li><b>ü</b>: spune <b>i</b> și rotunjește buzele ca pentru <b>u</b>: <span class="say">Tür</span>, <span class="say">müde</span>, <span class="say">fünf</span>.</li></ul>
<div class="tip">Truc: ține limba exact ca la „e” / „i” și doar buzele le duci în față, ca la un fluierat. Dacă umlautul lipsește, se schimbă sensul: <i>schon</i> (deja) ≠ <i>schön</i> (frumos).</div>` },
    { h: 'Ascultă și repetă', html: `<ul class="ex"><li>schon — schön</li><li>Bruder — Brüder</li><li>zahlen — zählen</li><li>vier — für</li><li>kennen — können</li><li>Die Tür ist schön grün. — Ușa e frumos verde.</li></ul>` },
  ],
  pairs: [['schon', 'schön', 'deja', 'frumos'], ['Bruder', 'Brüder', 'frate', 'frați'], ['zahlen', 'zählen', 'a plăti', 'a număra'], ['wurde', 'würde', 'a devenit', 'ar (condițional)'],
    ['konnte', 'könnte', 'putea', 'ar putea'], ['drucken', 'drücken', 'a printa', 'a apăsa'], ['Kuchen', 'Küchen', 'prăjitură', 'bucătării'], ['vier', 'für', 'patru', 'pentru'],
    ['kennen', 'können', 'a cunoaște', 'a putea'], ['lesen', 'lösen', 'a citi', 'a rezolva'], ['Tier', 'Tür', 'animal', 'ușă'], ['Kissen', 'küssen', 'pernă', 'a săruta'],
    ['Mutter', 'Mütter', 'mamă', 'mame'], ['Vogel', 'Vögel', 'pasăre', 'păsări'], ['fordern', 'fördern', 'a cere', 'a sprijini']],
  exercises: [
    M('Cum formezi sunetul <b>ü</b>?', ['spui „i” cu buzele rotunjite', 'spui „u” cu buzele întinse', 'spui „iu”'], 'spui „i” cu buzele rotunjite'),
    M('Cum formezi sunetul <b>ö</b>?', ['spui „e” cu buzele rotunjite', 'spui „o” mai lung', 'spui „eo”'], 'spui „e” cu buzele rotunjite'),
    M('Ce înseamnă <i>schon</i> și <i>schön</i>?', ['deja · frumos', 'frumos · deja', 'același lucru'], 'deja · frumos'),
  ] },
{ id: 'pr-02', title: 'Vocale lungi și scurte', sub: 'Staat ≠ Stadt, Miete ≠ Mitte',
  sections: [
    { h: 'Regula', html: `<p>În germană durata vocalei schimbă sensul. Vocala e <b>lungă</b> când:</p>
<ul><li>e dublată: <span class="say">Staat</span>, <span class="say">Meer</span>, <span class="say">Boot</span></li>
<li>e urmată de <b>h</b> mut: <span class="say">fahren</span>, <span class="say">Uhr</span>, <span class="say">ihn</span></li>
<li>e <b>ie</b>: <span class="say">Liebe</span>, <span class="say">vier</span></li>
<li>e urmată de o <b>singură consoană</b>: <span class="say">Name</span>, <span class="say">gut</span>, <span class="say">Tag</span></li></ul>
<p>Vocala e <b>scurtă</b> înaintea a <b>două consoane</b> (inclusiv dublate): <span class="say">Stadt</span>, <span class="say">Mitte</span>, <span class="say">Bett</span>, <span class="say">offen</span>.</p>` },
    { h: 'Ascultă și repetă', html: `<ul class="ex"><li>Staat — Stadt</li><li>Miete — Mitte</li><li>Ofen — offen</li><li>Beet — Bett</li><li>den — denn</li><li>ihn — in</li></ul>` },
  ],
  pairs: [['Staat', 'Stadt', 'stat', 'oraș'], ['Miete', 'Mitte', 'chirie', 'mijloc'], ['Ofen', 'offen', 'cuptor', 'deschis'], ['Beet', 'Bett', 'strat de flori', 'pat'],
    ['Höhle', 'Hölle', 'peșteră', 'iad'], ['bieten', 'bitten', 'a oferi', 'a ruga'], ['den', 'denn', 'pe (articol)', 'pentru că'], ['ihn', 'in', 'pe el', 'în'], ['Saat', 'satt', 'sămânță', 'sătul'],
    ['fühlen', 'füllen', 'a simți', 'a umple'], ['Schal', 'Schall', 'fular', 'sunet'], ['stehlen', 'stellen', 'a fura', 'a pune']],
  exercises: [
    M('Vocala din <b>Bett</b> e:', ['scurtă (două consoane)', 'lungă', 'nu se pronunță'], 'scurtă (două consoane)'),
    M('Vocala din <b>fahren</b> e:', ['lungă (h mut)', 'scurtă', 'dublă „aa-h”'], 'lungă (h mut)'),
    M('Vocala din <b>Name</b> e:', ['lungă (o singură consoană după)', 'scurtă', 'nu contează'], 'lungă (o singură consoană după)'),
    M('Cum se citește <b>h</b> în <b>Uhr</b>?', ['nu se citește, lungește vocala', 'h aspirat', 'ca „ch”'], 'nu se citește, lungește vocala'),
  ] },
{ id: 'pr-03', title: 'ch: „ich” și „ach”', sub: 'două sunete diferite + ch = k / ks',
  sections: [
    { h: 'Două pronunții', html: `<ul>
<li><b>ach-Laut</b> (h aspru, ca în „hrean” spus tare) după <b>a, o, u, au</b>: <span class="say">Buch</span>, <span class="say">acht</span>, <span class="say">noch</span>, <span class="say">auch</span>.</li>
<li><b>ich-Laut</b> (h moale, ca în „chiar” fără „k”: șuierat ușor, limba sus) după <b>e, i, ä, ö, ü, ei, eu</b> și după consoane: <span class="say">ich</span>, <span class="say">Milch</span>, <span class="say">möchte</span>, <span class="say">leicht</span>.</li>
<li>Terminația <b>-ig</b> se citește ca <b>ich</b>: <span class="say">richtig</span>, <span class="say">zwanzig</span>.</li>
<li><b>chs</b> = <b>ks</b>: <span class="say">sechs</span>, <span class="say">wachsen</span>. La început, în cuvinte străine, <b>ch</b> = <b>k</b>: <span class="say">Chor</span>, <span class="say">Charakter</span>.</li></ul>
<div class="tip">Greșeala clasică: „iș” în loc de „ich”. Sunetul nu e „ș”: limba nu se rotunjește, aerul trece pe la mijlocul limbii.</div>` },
    { h: 'Ascultă și repetă', html: `<ul class="ex"><li>ich — ach</li><li>Bach — Bäche</li><li>Buch — Bücher</li><li>Ich möchte Milch. — Aș vrea lapte.</li><li>Das ist richtig. — E corect.</li></ul>` },
  ],
  pairs: [['Kirche', 'Kirsche', 'biserică', 'cireașă'], ['mich', 'misch', 'pe mine', 'amestecă!'], ['Buch', 'Bücher', 'carte', 'cărți'],
    ['nicht', 'nickt', 'nu', 'dă din cap'], ['Löcher', 'locker', 'găuri', 'lejer'], ['dich', 'dick', 'pe tine', 'gros'], ['Dach', 'Tag', 'acoperiș', 'zi'], ['Nacht', 'nackt', 'noapte', 'gol'], ['acht', 'Akt', 'opt', 'act'], ['Fichte', 'fischte', 'molid', 'pescuia'], ['Männchen', 'Menschen', 'omuleț', 'oameni'], ['wach', 'wag', 'treaz', 'îndrăznește!'], ['Loch', 'Lok', 'gaură', 'locomotivă'], ['reich', 'Reis', 'bogat', 'orez'], ['Wache', 'Waage', 'pază', 'cântar']],
  exercises: [
    M('<b>ch</b> în <span class="say">Buch</span> se citește:', ['h aspru (ach-Laut)', 'h moale (ich-Laut)', 'k'], 'h aspru (ach-Laut)'),
    M('<b>ch</b> în <span class="say">Milch</span> se citește:', ['h moale (ich-Laut)', 'h aspru (ach-Laut)', 'ș'], 'h moale (ich-Laut)'),
    M('Cum se citește <b>sechs</b>?', ['zeks', 'zeș', 'zehs'], 'zeks', 'chs = ks; s la început înainte de vocală = z.'),
    M('Terminația <b>-ig</b> din <b>richtig</b> se citește:', ['ca „ich”', 'ca „ig”', 'ca „ik” mereu'], 'ca „ich”', 'În germana standard nordică -ig = ich; în sud se aude și -ik.'),
    M('<b>ch</b> în <b>Chor</b> (cor) se citește:', ['k', 'ș', 'h'], 'k'),
  ] },
{ id: 'pr-04', title: 'R-ul german', sub: 'Lehrer ≈ „Lehra”, r în gât',
  sections: [
    { h: 'Două r-uri', html: `<ul>
<li>La începutul silabei, <b>r</b> se pronunță în <b>gât</b> (uvular), ca un gargarism ușor — nu rulat cu vârful limbii ca în română: <span class="say">rot</span>, <span class="say">Reise</span>, <span class="say">Brot</span>.</li>
<li>La <b>final</b> și după vocală lungă, r devine o vocală scurtă, ca un <b>„ă” / „a”</b>: <span class="say">Lehrer</span> ≈ „Leeră”, <span class="say">Vater</span> ≈ „Fatăr” → „Fată”, <span class="say">besser</span>, <span class="say">Tür</span>, <span class="say">mir</span>.</li></ul>
<div class="tip">R-ul rulat românesc e înțeles în Germania (și e normal în unele regiuni, în Austria, Elveția), dar terminația <b>-er</b> spusă „-er” sună foarte străin. Exersează „-er” → „-ă”.</div>` },
    { h: 'Ascultă și repetă', html: `<ul class="ex"><li>Mutter — Vater — Bruder — Schwester</li><li>Der Lehrer ist hier. — Profesorul e aici.</li><li>Das Wetter ist besser. — Vremea e mai bună.</li><li>Rote Rosen — Trandafiri roșii</li></ul>` },
  ],
  pairs: [['Lehrer', 'Lehre', 'profesor', 'ucenicie / învățătură'], ['dieser', 'diese', 'acesta', 'aceasta'], ['kleiner', 'kleine', 'mic (m.)', 'mică'],
    ['Rand', 'Land', 'margine', 'țară'], ['Reise', 'leise', 'călătorie', 'încet'], ['Rose', 'lose', 'trandafir', 'desprins'], ['Rippe', 'Lippe', 'coastă', 'buză'], ['rot', 'Lot', 'roșu', 'fir cu plumb'], ['braten', 'baten', 'a prăji', 'rugau'], ['warten', 'waten', 'a aștepta', 'a merge prin apă'], ['führen', 'fühlen', 'a conduce', 'a simți'], ['Herr', 'hell', 'domn', 'luminos'], ['Schüler', 'Schule', 'elev', 'școală'], ['Ohr', 'Uhr', 'ureche', 'ceas']],
  exercises: [
    M('Cum sună finalul cuvântului <span class="say">Lehrer</span>?', ['ca un „ă” scurt', 'cu r rulat puternic', 'ca „-e”'], 'ca un „ă” scurt'),
    M('Unde se formează r-ul german standard la început de cuvânt?', ['în gât (uvular)', 'cu vârful limbii', 'pe buze'], 'în gât (uvular)'),
    M('Cum se citește aproximativ <b>Wasser</b>?', ['Vassă', 'Uașer', 'Vaser cu r rulat'], 'Vassă'),
  ] },
{ id: 'pr-05', title: 'H aspirat și h mut', sub: 'Haus ≠ aus, Hund ≠ und',
  sections: [
    { h: 'Regula', html: `<ul>
<li><b>h</b> la începutul silabei se <b>aude</b> clar, ca o respirație: <span class="say">Haus</span>, <span class="say">heute</span>, <span class="say">Hand</span>.</li>
<li><b>h</b> după vocală e <b>mut</b> și doar lungește vocala: <span class="say">gehen</span>, <span class="say">Sohn</span>, <span class="say">Bahn</span>.</li></ul>
<div class="tip">Româna nu aspiră h-ul atât de puternic. Fără h, <i>Haus</i> (casă) devine <i>aus</i> (din, afară) și <i>heiß</i> (fierbinte) devine <i>Eis</i> (gheață).</div>` },
  ],
  pairs: [['Haus', 'aus', 'casă', 'din, afară'], ['Hund', 'und', 'câine', 'și'], ['heiß', 'Eis', 'fierbinte', 'gheață / înghețată'], ['Halle', 'alle', 'hală', 'toți'], ['Hände', 'Ende', 'mâini', 'sfârșit'], ['hier', 'ihr', 'aici', 'voi'],
    ['halt', 'alt', 'stai!', 'vechi'], ['Hecke', 'Ecke', 'gard viu', 'colț'], ['heilen', 'eilen', 'a vindeca', 'a se grăbi'], ['hoffen', 'offen', 'a spera', 'deschis']],
  exercises: [
    M('Se aude h-ul în <span class="say">gehen</span>?', ['nu, e mut', 'da, clar', 'da, ca „ch”'], 'nu, e mut'),
    M('Se aude h-ul în <span class="say">heute</span>?', ['da, aspirat', 'nu', 'doar în sudul Germaniei'], 'da, aspirat'),
  ] },
{ id: 'pr-06', title: 's, z, ß, sch, sp, st', sub: 'Sonne = „Zone”, Zeit = „Țait”',
  sections: [
    { h: 'Tabel', html: `<table><tr><th>Scris</th><th>Se citește</th><th>Exemple</th></tr>
<tr><td>s + vocală (început / între vocale)</td><td><b>z</b></td><td><span class="say">Sonne</span>, <span class="say">sieben</span>, <span class="say">Rose</span></td></tr>
<tr><td>s la final, ss, ß</td><td><b>s</b></td><td><span class="say">Haus</span>, <span class="say">Wasser</span>, <span class="say">Straße</span></td></tr>
<tr><td>z, tz</td><td><b>ț</b></td><td><span class="say">Zeit</span>, <span class="say">zehn</span>, <span class="say">Katze</span></td></tr>
<tr><td>sch</td><td><b>ș</b></td><td><span class="say">Schule</span>, <span class="say">Tisch</span></td></tr>
<tr><td>sp, st la început de cuvânt / silabă</td><td><b>șp, șt</b></td><td><span class="say">sprechen</span>, <span class="say">Stadt</span>, <span class="say">verstehen</span></td></tr>
<tr><td>st în interior / la final</td><td><b>st</b></td><td><span class="say">Fenster</span>, <span class="say">ist</span>, <span class="say">Gast</span></td></tr></table>` },
  ],
  pairs: [['seit', 'Zeit', 'de (timp)', 'timp'], ['reißen', 'reizen', 'a rupe', 'a irita'], ['Kasse', 'Katze', 'casă de marcat', 'pisică'], ['Masse', 'Matze', 'masă (cantitate)', 'azimă'],
    ['Sohn', 'schon', 'fiu', 'deja'], ['selten', 'schelten', 'rar', 'a certa'], ['so', 'Zoo', 'așa', 'grădină zoologică'], ['Tasse', 'Tasche', 'ceașcă', 'geantă'], ['Soll', 'Zoll', 'obligație', 'vamă'], ['weise', 'weiße', 'înțelept', 'albă']],
  exercises: [
    M('Cum se citește <b>s</b> în <span class="say">Sonne</span>?', ['z', 's', 'ș'], 'z'),
    M('Cum se citește <b>z</b> în <span class="say">Zeit</span>?', ['ț', 'z', 's'], 'ț'),
    M('Cum se citește <b>st</b> în <span class="say">Stadt</span>?', ['șt', 'st', 'ț'], 'șt'),
    M('Cum se citește <b>st</b> în <span class="say">Fenster</span>?', ['st', 'șt', 'ț'], 'st'),
    M('Cum se citește <b>sp</b> în <span class="say">sprechen</span>?', ['șp', 'sp', 'zp'], 'șp'),
  ] },
{ id: 'pr-07', title: 'ei, ie, eu, äu', sub: 'Wein ≠ Wien, Leid ≠ Lied',
  sections: [
    { h: 'Diftongii', html: `<table><tr><th>Scris</th><th>Se citește</th><th>Exemple</th></tr>
<tr><td><b>ei</b> (și ai)</td><td><b>ai</b></td><td><span class="say">mein</span>, <span class="say">drei</span>, <span class="say">Mai</span></td></tr>
<tr><td><b>ie</b></td><td><b>i lung</b></td><td><span class="say">Liebe</span>, <span class="say">sie</span>, <span class="say">Bier</span></td></tr>
<tr><td><b>eu, äu</b></td><td><b>oi</b></td><td><span class="say">heute</span>, <span class="say">Euro</span>, <span class="say">Häuser</span></td></tr>
<tr><td><b>au</b></td><td><b>au</b></td><td><span class="say">Haus</span>, <span class="say">auch</span></td></tr></table>
<div class="tip">Regula sigură: <b>ie = i lung</b>, <b>ei = ai</b>. <i>Wien</i> (Viena) se citește „Vin”, <i>Wein</i> (vin) se citește „Vain”.</div>` },
  ],
  pairs: [['Wein', 'Wien', 'vin', 'Viena'], ['Leid', 'Lied', 'suferință', 'cântec'], ['Bein', 'Biene', 'picior', 'albină'], ['leider', 'Lieder', 'din păcate', 'cântece'],
    ['Eile', 'Eule', 'grabă', 'bufniță'], ['leiten', 'läuten', 'a conduce', 'a suna (clopot)'], ['Reihe', 'Reue', 'rând', 'căință'], ['bleiben', 'blieben', 'a rămâne', 'au rămas'], ['Zeile', 'Ziele', 'rând de text', 'ținte'], ['heiser', 'Häuser', 'răgușit', 'case']],
  exercises: [
    M('Cum se citește <b>Euro</b> în germană?', ['Oiro', 'Euro', 'Iuro'], 'Oiro'),
    M('Cum se citește <b>Bier</b>?', ['Bir (i lung)', 'Biăr', 'Baier'], 'Bir (i lung)'),
    M('Cum se citește <b>drei</b>?', ['drai', 'drei', 'dri'], 'drai'),
  ] },
{ id: 'pr-08', title: 'Consoanele finale surde', sub: 'Tag = „Tak”, Hund = „Hunt”',
  sections: [
    { h: 'Auslautverhärtung', html: `<p>La <b>sfârșitul</b> cuvântului sau al silabei, <b>b, d, g</b> se pronunță <b>p, t, k</b>:</p>
<ul><li><span class="say">Tag</span> = „Tak”, <span class="say">Hund</span> = „Hunt”, <span class="say">ab</span> = „ap”, <span class="say">Abend</span> = „A-bent”.</li>
<li>Dar în plural, când consoana trece la silaba următoare, se aude iar sonor: <span class="say">Tage</span>, <span class="say">Hunde</span>, <span class="say">Kinder</span>.</li></ul>
<div class="tip">De aceea <i>Rad</i> (roată) și <i>Rat</i> (sfat) se pronunță <b>identic</b>!</div>` },
  ],
  pairs: [['Hund', 'Hunde', 'câine', 'câini'], ['Tag', 'Tage', 'zi', 'zile'], ['Kind', 'Kinder', 'copil', 'copii'],
    ['Weg', 'weck', 'drum', 'trezește!'], ['Rad', 'Räder', 'roată', 'roți'], ['Lob', 'Lobe', 'laudă', '(eu) laud'], ['Berg', 'Berge', 'munte', 'munți'], ['lügt', 'Lücke', 'minte', 'gol'], ['Dieb', 'Diebe', 'hoț', 'hoți'], ['Freund', 'Freunde', 'prieten', 'prieteni'], ['Zug', 'Züge', 'tren', 'trenuri'], ['gelb', 'gelbe', 'galben', 'galbenă']],
  exercises: [
    M('Cum se aude finalul lui <span class="say">Tag</span>?', ['k', 'g', 'h'], 'k'),
    M('Cum se aude <b>d</b> în <span class="say">Abend</span>?', ['t', 'd', 'nu se aude'], 't'),
    M('Care două cuvinte se pronunță identic?', ['Rad și Rat', 'Rad și Rade', 'Rat și Rate'], 'Rad și Rat'),
    M('Cum se aude <b>d</b> în <span class="say">Kinder</span>?', ['d (sonor)', 't', 'nu se aude'], 'd (sonor)'),
  ] },
{ id: 'pr-09', title: 'v, w, f, pf', sub: 'Vater = „Fater”, Wasser = „Vasă”',
  sections: [
    { h: 'Regula', html: `<ul>
<li><b>w</b> = <b>v</b>: <span class="say">Wasser</span>, <span class="say">wie</span>, <span class="say">wir</span>.</li>
<li><b>v</b> = <b>f</b> în cuvintele germane: <span class="say">Vater</span>, <span class="say">viel</span>, <span class="say">vier</span>, <span class="say">Vogel</span>. În cuvinte străine = v: <span class="say">Vase</span>, <span class="say">Video</span>.</li>
<li><b>pf</b> = p + f rapid, ambele se aud: <span class="say">Pferd</span>, <span class="say">Apfel</span>, <span class="say">Kopf</span>.</li></ul>` },
  ],
  pairs: [['Wein', 'fein', 'vin', 'fin'], ['wir', 'vier', 'noi', 'patru'], ['Pfund', 'Fund', 'livră', 'descoperire'], ['Pfad', 'fad', 'cărare', 'fad'],
    ['Vetter', 'Wetter', 'văr', 'vreme'], ['Fall', 'Wall', 'caz', 'val de pământ'], ['vier', 'Bier', 'patru', 'bere'], ['Wald', 'bald', 'pădure', 'curând'], ['Pfeil', 'feil', 'săgeată', 'de vânzare'], ['Pflaume', 'Flaum', 'prună', 'puf'], ['Pferd', 'fährt', 'cal', 'merge (vehicul)'], ['Kopf', 'Koffer', 'cap', 'valiză']],
  exercises: [
    M('Cum se citește <b>v</b> în <span class="say">Vater</span>?', ['f', 'v', 'u'], 'f'),
    M('Cum se citește <b>w</b> în <span class="say">Wasser</span>?', ['v', 'u', 'f'], 'v'),
    M('Cum se citește <b>v</b> în <span class="say">Video</span>?', ['v (cuvânt străin)', 'f', 'u'], 'v (cuvânt străin)'),
    M('În <span class="say">Apfel</span> se aude:', ['p și f', 'doar f', 'doar p'], 'p și f'),
  ] },
{ id: 'pr-10', title: 'Accentul cuvântului', sub: 'ANrufen, verSTEHen, InformaTION',
  sections: [
    { h: 'Reguli', html: `<ul>
<li>Cuvintele germane au accentul pe <b>prima silabă</b> a rădăcinii: <span class="say">Arbeit</span> (AR-beit), <span class="say">Mutter</span>, <span class="say">heute</span>.</li>
<li><b>Prefixele separabile</b> sunt accentuate: <span class="say">anrufen</span> (AN-ru-fen), <span class="say">einkaufen</span>, <span class="say">aufstehen</span>.</li>
<li><b>Prefixele neseparabile</b> (be-, ge-, er-, ver-, zer-, ent-, emp-, miss-) <b>nu</b> sunt accentuate: <span class="say">verstehen</span> (ver-STE-hen), <span class="say">bezahlen</span>, <span class="say">erklären</span>.</li>
<li>Cuvintele străine au des accentul la <b>final</b>: -<b>ion</b> (Informa<b>TION</b>), -<b>tät</b> (Universi<b>TÄT</b>), -<b>ie</b> (Biolo<b>GIE</b>), -<b>ieren</b> (stu<b>DIE</b>ren), -<b>ei</b> (Bäcke<b>REI</b>).</li>
<li>Compusele: accentul pe <b>primul</b> cuvânt: <span class="say">Datenbank</span> (DA-ten-bank), <span class="say">Bahnhof</span>.</li></ul>` },
  ],
  pairs: [],
  exercises: [
    M('Unde cade accentul în <span class="say">anrufen</span>?', ['AN-ru-fen', 'an-RU-fen', 'an-ru-FEN'], 'AN-ru-fen'),
    M('Unde cade accentul în <span class="say">verstehen</span>?', ['ver-STE-hen', 'VER-ste-hen', 'ver-ste-HEN'], 'ver-STE-hen'),
    M('Unde cade accentul în <span class="say">Universität</span>?', ['U-ni-ver-si-TÄT', 'U-ni-VER-si-tät', 'U-NI-ver-si-tät'], 'U-ni-ver-si-TÄT'),
    M('Unde cade accentul în <span class="say">studieren</span>?', ['stu-DIE-ren', 'STU-die-ren', 'stu-die-REN'], 'stu-DIE-ren'),
    M('Unde cade accentul în <span class="say">Bahnhof</span>?', ['BAHN-hof', 'bahn-HOF'], 'BAHN-hof'),
    M('Unde cade accentul în <span class="say">bezahlen</span>?', ['be-ZAH-len', 'BE-zah-len', 'be-zah-LEN'], 'be-ZAH-len'),
    M('Unde cade accentul în <span class="say">Information</span>?', ['In-for-ma-TION', 'IN-for-ma-tion', 'In-FOR-ma-tion'], 'In-for-ma-TION'),
    M('Unde cade accentul în <span class="say">einkaufen</span>?', ['EIN-kau-fen', 'ein-KAU-fen'], 'EIN-kau-fen'),
  ] },
{ id: 'pr-11', title: 'E-ul final și -en', sub: 'Name = „Na-mă”, nu „Nam”',
  sections: [
    { h: 'Regula', html: `<ul>
<li><b>-e</b> final se pronunță mereu, ca un <b>„ă”</b> scurt: <span class="say">Name</span> (Na-mă), <span class="say">bitte</span>, <span class="say">Schule</span>. Nu-l înghiți — <i>Nam</i> nu e un cuvânt german.</li>
<li><b>-en</b> final e redus, se aude aproape doar <b>n</b>: <span class="say">machen</span> ≈ „mahn”, <span class="say">gehen</span> ≈ „geen”, <span class="say">haben</span> ≈ „haabm”.</li>
<li><b>-el</b> final: ca „l” silabic: <span class="say">Apfel</span>, <span class="say">Tafel</span>.</li></ul>` },
  ],
  pairs: [['bitte', 'bitter', 'te rog', 'amar'], ['Liebe', 'lieber', 'iubire', 'mai bine / dragă'], ['Schule', 'Schulen', 'școală', 'școli'],
    ['Reise', 'Reis', 'călătorie', 'orez'], ['Tasche', 'Taschen', 'geantă', 'genți'], ['Liebe', 'lieb', 'iubire', 'drag'], ['Kanne', 'kann', 'cană', 'poate'], ['müde', 'müder', 'obosit', 'mai obosit']],
  exercises: [
    M('Cum se termină <span class="say">Name</span>?', ['cu un „ă” scurt', 'cu „e” clar', 'fără vocală'], 'cu un „ă” scurt'),
    M('Cum sună <b>-en</b> în <span class="say">machen</span>, în vorbirea normală?', ['aproape doar „n”', '„en” clar', '„ăm”'], 'aproape doar „n”'),
  ] },
{ id: 'pr-12', title: 'Intonația propoziției', sub: 'întrebări cu și fără W-Wort',
  sections: [
    { h: 'Melodia', html: `<ul>
<li><b>Afirmații</b>: tonul <b>coboară</b> la final ↘: <span class="say">Ich komme aus Spanien.</span></li>
<li><b>Întrebări cu W</b> (wer, wo, was, wann…): tonul <b>coboară</b> ↘: <span class="say">Wo wohnst du?</span></li>
<li><b>Întrebări da/nu</b> (verbul primul): tonul <b>urcă</b> ↗: <span class="say">Kommst du morgen?</span></li>
<li>Accentul de propoziție cade pe informația <b>nouă</b> sau importantă: <i>Ich komme <b>morgen</b></i> (nu azi).</li></ul>
<div class="tip">În română întrebările cu „unde/când” urcă des la final; în germană ele coboară — altfel sună nesigur sau surprins.</div>` },
  ],
  pairs: [],
  exercises: [
    M('Cum e tonul la finalul întrebării <span class="say">Wo wohnst du?</span>', ['coboară ↘', 'urcă ↗', 'rămâne la fel'], 'coboară ↘'),
    M('Cum e tonul la finalul întrebării <span class="say">Hast du Zeit?</span>', ['urcă ↗', 'coboară ↘'], 'urcă ↗'),
    M('Care întrebare are tonul urcător?', ['Kommst du heute?', 'Wann kommst du?', 'Wer kommt heute?'], 'Kommst du heute?'),
    M('Vrei să spui că vii <b>mâine</b>, nu azi. Ce cuvânt accentuezi în „Ich komme morgen”?', ['morgen', 'ich', 'komme'], 'morgen'),
  ] },
];
