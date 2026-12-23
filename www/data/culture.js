// Cultură și viața practică în Germania (DE), Austria (AT), Elveția (CH)
const M = (q, opts, a, ex = '') => ({ t: 'mc', q, opts, a: [a], ex });
const T = (q, a, ex = '', hint = '') => ({ t: 'type', q, a: [].concat(a), ex, hint });

// Vocabular regional: germana din Germania / Austria / Elveția
export const REGIONAL = [
  { ro: 'roșia', de: 'die Tomate', at: 'der Paradeiser', ch: 'die Tomate' },
  { ro: 'cartoful', de: 'die Kartoffel', at: 'der Erdapfel', ch: 'die Kartoffel' },
  { ro: 'chifla', de: 'das Brötchen', at: 'die Semmel', ch: 'das Brötli' },
  { ro: 'smântâna (frișca)', de: 'die Sahne', at: 'das Schlagobers', ch: 'der Rahm' },
  { ro: 'caisa', de: 'die Aprikose', at: 'die Marille', ch: 'die Aprikose' },
  { ro: 'brânza de vaci', de: 'der Quark', at: 'der Topfen', ch: 'der Quark' },
  { ro: 'conopida', de: 'der Blumenkohl', at: 'der Karfiol', ch: 'der Blumenkohl' },
  { ro: 'hreanul', de: 'der Meerrettich', at: 'der Kren', ch: 'der Meerrettich' },
  { ro: 'ciuperca', de: 'der Pilz', at: 'das Schwammerl', ch: 'der Pilz' },
  { ro: 'sfecla roșie', de: 'die Rote Bete', at: 'die Rote Rübe', ch: 'die Rande' },
  { ro: 'puiul (la grătar)', de: 'das Hähnchen', at: 'das Hendl', ch: 'das Poulet' },
  { ro: 'clătita', de: 'der Pfannkuchen', at: 'die Palatschinke', ch: 'die Omelette' },
  { ro: 'înghețata', de: 'das Eis', at: 'das Eis', ch: 'die Glace' },
  { ro: 'ianuarie', de: 'der Januar', at: 'der Jänner', ch: 'der Januar' },
  { ro: 'bicicleta', de: 'das Fahrrad', at: 'das Fahrrad', ch: 'das Velo' },
  { ro: 'spitalul', de: 'das Krankenhaus', at: 'das Spital', ch: 'das Spital' },
  { ro: 'trotuarul', de: 'der Bürgersteig', at: 'der Gehsteig', ch: 'das Trottoir' },
  { ro: 'a parca', de: 'parken', at: 'parken', ch: 'parkieren' },
  { ro: 'a face grătar', de: 'grillen', at: 'grillen', ch: 'grillieren' },
  { ro: 'scările', de: 'die Treppe', at: 'die Stiege', ch: 'die Treppe' },
  { ro: 'dulapul', de: 'der Schrank', at: 'der Kasten', ch: 'der Kasten' },
  { ro: 'coșul de gunoi', de: 'der Mülleimer', at: 'der Mistkübel', ch: 'der Abfallkübel' },
  { ro: 'bacalaureatul', de: 'das Abitur', at: 'die Matura', ch: 'die Matura' },
  { ro: 'bună ziua (salut)', de: 'Guten Tag', at: 'Grüß Gott', ch: 'Grüezi' },
  { ro: 'pa! (la revedere, informal)', de: 'Tschüss', at: 'Servus', ch: 'Tschüss' },
];

export const CULTURE = [
{ id: 'cu-01', flag: '🇩🇪', title: 'Primii pași: Anmeldung și acte', sub: 'Bürgeramt, Steuer-ID, cont, asigurare',
  sections: [
    { h: 'Înregistrarea domiciliului (Anmeldung)', html: `<p>În Germania trebuie să-ți înregistrezi adresa la <b>Bürgeramt</b> (în unele orașe: Einwohnermeldeamt) în <b>două săptămâni</b> de la mutare. Ai nevoie de pașaport/buletin și de <b>Wohnungsgeberbestätigung</b> — o confirmare semnată de proprietar. Primești <b>Meldebescheinigung</b>, adeverința de domiciliu, cerută aproape peste tot (bancă, angajator).</p>
<div class="tip">Programările la Bürgeramt se fac online și în orașele mari se ocupă repede — caută din timp un <b>Termin</b>.</div>` },
    { h: 'Ce urmează', html: `<ul>
<li><b>Steuer-ID</b> (numărul de identificare fiscală) vine automat <b>prin poștă</b> după Anmeldung, în câteva săptămâni. Angajatorul are nevoie de el.</li>
<li><b>Girokonto</b> — contul curent; salariul se plătește doar prin transfer.</li>
<li><b>Krankenversicherung</b> — asigurarea de sănătate e <b>obligatorie</b> pentru toți.</li>
<li><b>Rundfunkbeitrag</b> — o taxă lunară pentru radio/TV public, plătită <b>per locuință</b>, chiar dacă nu ai televizor.</li>
<li>La plecarea definitivă: <b>Abmeldung</b>.</li></ul>
<p>În <b>Austria</b> se numește <b>Meldezettel</b> (3 zile termen!), în <b>Elveția</b> te anunți la <b>Einwohnerkontrolle</b> a comunei.</p>` },
  ],
  quiz: [
    M('În cât timp trebuie făcută Anmeldung în Germania?', ['în două săptămâni', 'în trei luni', 'nu e obligatorie'], 'în două săptămâni'),
    M('Ce document îți trebuie de la proprietar pentru Anmeldung?', ['Wohnungsgeberbestätigung', 'Mietvertrag original', 'Kontoauszug'], 'Wohnungsgeberbestätigung'),
    M('Cum primești Steuer-ID?', ['automat, prin poștă', 'de la angajator', 'la bancă'], 'automat, prin poștă'),
    M('Rundfunkbeitrag se plătește…', ['per locuință, chiar fără televizor', 'doar dacă ai televizor', 'o singură dată'], 'per locuință, chiar fără televizor'),
    M('Cum se numește adeverința de domiciliu în Austria?', ['Meldezettel', 'Meldebescheinigung', 'Abmeldung'], 'Meldezettel'),
    T('Cum se numește adeverința de domiciliu în Germania? (die …)', 'die Meldebescheinigung', '', 'die M…'),
  ] },
{ id: 'cu-02', flag: '🇩🇪', title: 'Locuința și vecinii', sub: 'Kaltmiete, Kaution, Hausordnung, Mülltrennung',
  sections: [
    { h: 'Chiria', html: `<ul>
<li><b>Kaltmiete</b> = chiria „rece”, doar spațiul. <b>Nebenkosten</b> = întreținerea (apă, curățenie, gunoi, uneori încălzire). <b>Warmmiete</b> = totalul.</li>
<li><b>Kaution</b> = garanția: maximum <b>3 chirii reci</b>, se poate plăti în 3 rate.</li>
<li>Proprietarii cer des <b>SCHUFA-Auskunft</b> (istoric de credit), fluturași de salariu și copie după buletin.</li>
<li>Bucătăria nu e mereu inclusă! „mit <b>Einbauküche</b> (EBK)” = cu bucătărie mobilată.</li>
<li><b>WG</b> (Wohngemeinschaft) = apartament împărțit — foarte comun, nu doar la studenți.</li></ul>` },
    { h: 'Regulile casei', html: `<ul>
<li><b>Ruhezeiten</b>: de obicei 22–6 și duminica toată ziua — fără bormașină, fără muzică tare.</li>
<li><b>Mülltrennung</b>: hârtie (albastru), ambalaje/plastic (galben), bio (maro), rest (negru/gri), sticlă la containere pe culori.</li>
<li><b>Pfand</b>: pe sticle și doze plătești o garanție (25 de cenți la cele de unică folosință) pe care o primești înapoi la automatul din magazin.</li>
<li><b>Lüften</b>: aerisire scurtă și completă (<i>Stoßlüften</i>) de câteva ori pe zi, ca să nu apară mucegai.</li></ul>` },
  ],
  quiz: [
    M('Ce înseamnă Warmmiete?', ['chiria cu tot cu întreținerea', 'chiria doar pentru spațiu', 'chiria pe timp de iarnă'], 'chiria cu tot cu întreținerea'),
    M('Cât poate fi maximum garanția (Kaution)?', ['3 chirii reci', '1 chirie caldă', '6 chirii reci'], '3 chirii reci'),
    M('În ce tomberon pui ambalajele de plastic?', ['galben', 'albastru', 'maro'], 'galben'),
    M('Ce înseamnă „mit EBK” într-un anunț?', ['cu bucătărie mobilată', 'cu balcon', 'cu boxă în pivniță'], 'cu bucătărie mobilată'),
    M('Când sunt de obicei orele de liniște?', ['22–6 și duminica', '12–15 în fiecare zi', 'doar sâmbăta'], '22–6 și duminica'),
    M('Ce e Pfand?', ['garanția pe sticle și doze', 'o taxă pe gunoi', 'chiria pentru pivniță'], 'garanția pe sticle și doze'),
  ] },
{ id: 'cu-03', flag: '💼', title: 'Cultura de la birou', sub: 'Pünktlichkeit, Sie/du, Feierabend, concediu',
  sections: [
    { h: 'Reguli nescrise', html: `<ul>
<li><b>Punctualitatea</b> contează: 5 minute întârziere la o ședință înseamnă un mesaj de scuze înainte.</li>
<li><b>Sie</b> cu șefii și clienții până îți propun ei <b>du</b>. În firmele tinere se trece repede la <i>du</i>.</li>
<li>Comunicare <b>directă</b>: „Das funktioniert so nicht” nu e jignire, e feedback despre lucru, nu despre persoană.</li>
<li><b>Feierabend</b> e sfânt: după program, mulți nu răspund la e-mailuri.</li>
<li>La prânz, în unele regiuni colegii își spun <b>„Mahlzeit!”</b>.</li>
<li>La aniversare, în Germania <b>sărbătoritul</b> aduce prăjituri la birou.</li></ul>` },
    { h: 'Drepturi de bază (Germania)', html: `<ul>
<li><b>Probezeit</b> (perioada de probă): de obicei până la 6 luni.</li>
<li><b>Urlaub</b>: minimum legal 20 de zile lucrătoare pe an (săptămână de 5 zile); în practică des 25–30.</li>
<li><b>Krankmeldung</b>: anunți boala în prima zi; certificatul medical (AU) se transmite electronic de la medic, angajatorul îl poate cere din a 4-a zi (sau mai devreme, dacă așa scrie în contract).</li>
<li><b>Überstunden</b> se compensează cu bani sau timp liber, conform contractului.</li></ul>` },
  ],
  quiz: [
    M('Cum te adresezi noului tău șef în prima zi?', ['Sie, până îți propune el du', 'du, ca să pari prietenos', 'doar pe prenume, fără pronume'], 'Sie, până îți propune el du'),
    M('Ce înseamnă Feierabend?', ['sfârșitul programului de lucru', 'o petrecere de firmă', 'seara de vineri'], 'sfârșitul programului de lucru'),
    M('Cine aduce prăjitura la birou de ziua lui, în Germania?', ['sărbătoritul', 'colegii', 'șeful'], 'sărbătoritul'),
    M('Care e minimul legal de concediu în Germania (săptămână de 5 zile)?', ['20 de zile', '10 zile', '30 de zile'], '20 de zile'),
    M('Colegul spune: „Das ist so nicht optimal.” Ce înseamnă de obicei?', ['un feedback direct despre lucru, nu o jignire', 'că e supărat pe tine personal', 'că proiectul e anulat'], 'un feedback direct despre lucru, nu o jignire'),
    T('Cum se numește perioada de probă? (die …)', 'die Probezeit', '', 'die P…'),
  ] },
{ id: 'cu-04', flag: '🏥', title: 'La medic și asigurarea', sub: 'Hausarzt, Überweisung, 112 / 116117',
  sections: [
    { h: 'Cum funcționează', html: `<ul>
<li>Asigurarea e obligatorie: <b>gesetzlich</b> (de stat, majoritatea) sau <b>privat</b>. Cardul: <b>Versichertenkarte</b> (eGK).</li>
<li>Mergi întâi la <b>Hausarzt</b> (medicul de familie); pentru specialist primești uneori o <b>Überweisung</b> (trimitere).</li>
<li>Programare: <b>Termin</b> — la specialiști durează uneori săptămâni.</li>
<li>Medicamentele pe rețetă (<b>Rezept</b>) se iau doar din <b>Apotheke</b>; la cele de stat plătești o mică coplată.</li></ul>` },
    { h: 'Numere importante', html: `<table><tr><th>Număr</th><th>Pentru ce</th></tr>
<tr><td><b>112</b></td><td>urgențe: ambulanță, pompieri (în toată UE)</td></tr>
<tr><td><b>110</b></td><td>poliția (Germania)</td></tr>
<tr><td><b>116 117</b></td><td>medicul de gardă când cabinetul e închis (nu e urgență vitală) — Germania</td></tr></table>
<p>În Austria poliția e <b>133</b>, ambulanța <b>144</b>; în Elveția poliția <b>117</b>, ambulanța <b>144</b>. <b>112</b> funcționează peste tot.</p>` },
  ],
  quiz: [
    M('La cine mergi întâi cu o problemă de sănătate obișnuită?', ['la Hausarzt', 'direct la spital', 'la farmacie'], 'la Hausarzt'),
    M('Ce e o Überweisung?', ['trimitere la specialist', 'factura medicului', 'rețeta'], 'trimitere la specialist'),
    M('Ce număr suni seara pentru medicul de gardă (nu urgență vitală) în Germania?', ['116 117', '112', '110'], '116 117'),
    M('Ce număr de urgență funcționează în toată UE?', ['112', '911', '144'], '112'),
    M('De unde iei medicamentele pe rețetă?', ['din Apotheke', 'din Drogerie', 'din supermarket'], 'din Apotheke'),
  ] },
{ id: 'cu-05', flag: '🍽️', title: 'Mâncarea și masa', sub: 'Abendbrot, Kaffee und Kuchen, Trinkgeld',
  sections: [
    { h: 'Ritmul zilei', html: `<ul>
<li><b>Frühstück</b>: pâine/chifle, gem, brânză, mezeluri, cafea. Duminica e mai bogat.</li>
<li><b>Mittagessen</b>: tradițional masa caldă principală; la birou — cantina.</li>
<li><b>Kaffee und Kuchen</b>: în weekend, pe la 15–16, cafea și prăjitură cu familia.</li>
<li><b>Abendbrot</b>: seara des <b>rece</b> — pâine cu brânză și mezeluri.</li>
<li>Pâinea e mândrie națională: sute de feluri, iar „<b>Bäckerei</b>” e peste tot.</li></ul>` },
    { h: 'La restaurant', html: `<ul>
<li>Te așezi singur, dacă nu scrie „Bitte warten Sie, Sie werden platziert”.</li>
<li>Nota: <b>„Zusammen oder getrennt?”</b> — se plătește des separat, fără problemă.</li>
<li><b>Trinkgeld</b>: în jur de 5–10%, rotunjit și spus <b>la plată</b>: „<i>Machen Sie 30</i>” (la o notă de 27,50). Nu se lasă pe masă.</li>
<li>Apa de la robinet (<b>Leitungswasser</b>) e potabilă, dar în restaurant comanzi de obicei apă îmbuteliată.</li>
<li>„<b>Mahlzeit</b>” / „<b>Guten Appetit</b>” înainte de masă; „<b>Prost</b>” la ciocnit, privind în ochi.</li></ul>` },
  ],
  quiz: [
    M('Ce e Abendbrot?', ['cina, adesea rece: pâine cu brânză/mezeluri', 'micul dejun de duminică', 'pâinea de seară de la brutărie'], 'cina, adesea rece: pâine cu brânză/mezeluri'),
    M('Nota e 27,50 €. Vrei să lași bacșiș. Ce spui la plată?', ['„Machen Sie 30, bitte.”', '„Behalten Sie alles.”', 'Las banii pe masă și plec.'], '„Machen Sie 30, bitte.”'),
    M('Ce te întreabă chelnerul cu „Zusammen oder getrennt?”', ['dacă plătiți împreună sau separat', 'dacă vreți masă împreună', 'dacă vreți meniu sau à la carte'], 'dacă plătiți împreună sau separat'),
    M('Când e „Kaffee und Kuchen”?', ['după-amiaza, mai ales în weekend', 'dimineața devreme', 'după cină'], 'după-amiaza, mai ales în weekend'),
    M('Ce faci la „Prost!”?', ['ciocnești privind în ochii celuilalt', 'bei totul dintr-o dată', 'te ridici în picioare'], 'ciocnești privind în ochii celuilalt'),
  ] },
{ id: 'cu-06', flag: '🎄', title: 'Sărbători și tradiții', sub: 'Advent, Weihnachtsmarkt, Karneval, zile naționale',
  sections: [
    { h: 'Anul în sărbători', html: `<ul>
<li><b>Advent</b>: cele 4 duminici dinainte de Crăciun; calendarul de Advent și coronița cu 4 lumânări.</li>
<li><b>Weihnachtsmarkt</b>: târguri de Crăciun cu <i>Glühwein</i> (vin fiert) și turtă dulce.</li>
<li><b>Heiligabend (24 decembrie)</b>: seara se dau cadourile. 25–26 = Weihnachten.</li>
<li><b>Silvester</b> (31 dec.) — artificii; <b>Ostern</b> — Paștele catolic/protestant, de obicei la altă dată decât cel ortodox.</li>
<li><b>Karneval / Fasching / Fasnacht</b> (feb.): mai ales în Köln, Mainz, sudul Germaniei, Elveția (Basler Fasnacht).</li>
<li><b>Oktoberfest</b> la München — începe în septembrie, se termină în prima duminică din octombrie (aproximativ).</li></ul>` },
    { h: 'Zilele naționale', html: `<table><tr><th>Țara</th><th>Ziua</th></tr>
<tr><td>🇩🇪 Germania</td><td><b>3 octombrie</b> — Tag der Deutschen Einheit (reunificarea, 1990)</td></tr>
<tr><td>🇦🇹 Austria</td><td><b>26 octombrie</b> — Nationalfeiertag</td></tr>
<tr><td>🇨🇭 Elveția</td><td><b>1 august</b> — Bundesfeier</td></tr></table>
<p>În Germania sărbătorile legale diferă de la land la land (în Bavaria sunt mai multe).</p>` },
  ],
  quiz: [
    M('Când se dau cadourile de Crăciun în Germania?', ['seara de 24 decembrie', 'dimineața de 25', 'pe 6 ianuarie'], 'seara de 24 decembrie'),
    M('Care e ziua națională a Germaniei?', ['3 octombrie', '1 august', '26 octombrie'], '3 octombrie'),
    M('Care e ziua națională a Elveției?', ['1 august', '3 octombrie', '1 decembrie'], '1 august'),
    M('Ce e Glühwein?', ['vin fiert cu condimente', 'bere de Crăciun', 'lichior de ouă'], 'vin fiert cu condimente'),
    M('În ce lună începe Oktoberfest?', ['septembrie', 'octombrie', 'noiembrie'], 'septembrie', 'Începe în a doua jumătate a lui septembrie și se încheie la început de octombrie.'),
    T('Cum se numește ajunul Crăciunului? (der …)', 'der Heiligabend', '', 'der H…'),
  ] },
{ id: 'cu-07', flag: '🚆', title: 'Transportul', sub: 'Deutschlandticket, Autobahn, Vignette',
  sections: [
    { h: 'Germania', html: `<ul>
<li><b>Deutsche Bahn (DB)</b>: ICE/IC pe distanțe lungi, RE/RB regionale. Întârzierile sunt frecvente — la peste 60 de minute ai dreptul la o parte din bani înapoi.</li>
<li><b>Deutschlandticket</b>: abonament lunar pentru <b>tot transportul local și regional</b> din Germania (nu ICE/IC).</li>
<li>Biletul se cumpără <b>înainte</b> de urcare; controlul e aleatoriu, iar <b>Schwarzfahren</b> (fără bilet) costă o amendă.</li>
<li><b>Autobahn</b>: pe multe porțiuni nu există limită generală de viteză; viteza recomandată e 130 km/h. Nu plătești taxă pentru mașini.</li></ul>` },
    { h: 'Austria și Elveția', html: `<ul>
<li>Pe autostrăzile din <b>Austria</b> și <b>Elveția</b> ai nevoie de <b>Vignette</b> (vinietă) — în Austria există și digitală.</li>
<li><b>ÖBB</b> (Austria) și <b>SBB</b> (Elveția) — trenuri foarte punctuale; în Elveția trenurile pleacă la minut.</li>
<li>Limita pe autostradă: 130 km/h în Austria, 120 km/h în Elveția; amenzile elvețiene sunt foarte mari.</li></ul>` },
  ],
  quiz: [
    M('Ce acoperă Deutschlandticket?', ['transportul local și regional din toată Germania', 'toate trenurile, inclusiv ICE', 'doar autobuzele din orașul tău'], 'transportul local și regional din toată Germania'),
    M('Ce înseamnă Schwarzfahren?', ['a circula fără bilet', 'a conduce noaptea', 'a merge cu un tren întârziat'], 'a circula fără bilet'),
    M('De ce ai nevoie pe autostrada din Austria?', ['de vinietă (Vignette)', 'de nimic', 'de un permis special'], 'de vinietă (Vignette)'),
    M('Care e limita de viteză pe autostradă în Elveția?', ['120 km/h', '130 km/h', 'nu există'], '120 km/h'),
    M('Ce înseamnă RE / RB pe un tablou de plecări?', ['trenuri regionale', 'trenuri de mare viteză', 'autobuze de noapte'], 'trenuri regionale'),
  ] },
{ id: 'cu-08', flag: '🇦🇹', title: 'Austria', sub: 'Grüß Gott, Kaffeehaus, Jänner',
  sections: [
    { h: 'Pe scurt', html: `<ul>
<li>Capitala <b>Wien</b>, 9 landuri federale (<b>Bundesländer</b>), membră UE, moneda euro.</li>
<li>Salut: <b>„Grüß Gott!”</b> (formal), <b>„Servus!”</b> (informal, și la salut, și la plecare), <b>„Baba!”</b> (pa, foarte familiar).</li>
<li>Titlurile contează: „Frau <b>Magister</b>”, „Herr <b>Doktor</b>”, „Herr <b>Ingenieur</b>” — se folosesc mai des decât în Germania.</li>
<li><b>Kaffeehauskultur</b>: cafeneaua vieneză e patrimoniu UNESCO. Comanzi o <b>Melange</b> (ca un cappuccino), primești un pahar de apă și poți sta ore întregi.</li>
<li><b>Heuriger</b>: tavernă de vin nou, mai ales în jurul Vienei.</li></ul>` },
    { h: 'Austriacisme frecvente', html: `<p><b>Jänner</b> (ianuarie), <b>Paradeiser</b> (roșii), <b>Erdäpfel</b> (cartofi), <b>Marille</b> (caisă), <b>Topfen</b> (brânză de vaci), <b>Semmel</b> (chiflă), <b>Sackerl</b> (punguță), <b>Matura</b> (bacalaureat), <b>Stiege</b> (scară).</p>` },
  ],
  quiz: [
    M('Cum saluți formal în Austria?', ['Grüß Gott!', 'Grüezi!', 'Moin!'], 'Grüß Gott!'),
    M('Ce înseamnă „Servus!”?', ['salut / pa (informal)', 'la mulțumesc', 'noroc la ciocnit'], 'salut / pa (informal)'),
    M('Ce comanzi într-o cafenea vieneză ca să primești ceva ca un cappuccino?', ['eine Melange', 'einen Heurigen', 'ein Sackerl'], 'eine Melange'),
    M('Câte landuri federale are Austria?', ['9', '16', '26'], '9'),
    T('Cum se spune „ianuarie” în Austria?', 'Jänner', '', 'J…'),
    T('Cum se spune „roșie” în Austria? (der …)', 'der Paradeiser', '', 'der P…'),
  ] },
{ id: 'cu-09', flag: '🇨🇭', title: 'Elveția', sub: 'Grüezi, 4 limbi, democrație directă',
  sections: [
    { h: 'Pe scurt', html: `<ul>
<li><b>4 limbi oficiale</b>: germană, franceză, italiană, retoromană. Aproximativ 60% vorbesc germana.</li>
<li>Oamenii vorbesc <b>Schweizerdeutsch</b> (dialecte) între ei, dar scriu în germana standard. Cu străinii trec de obicei la „Hochdeutsch”.</li>
<li>În Elveția <b>nu se folosește ß</b>: <i>Strasse</i>, <i>gross</i>.</li>
<li>Salut: <b>„Grüezi”</b> (formal), <b>„Hoi” / „Sali”</b> (informal); „Merci” pentru mulțumesc.</li>
<li>26 de <b>cantoane</b>, capitala federală <b>Bern</b>. <b>Nu</b> e membră UE; moneda <b>franc elvețian (CHF)</b>.</li>
<li><b>Democrație directă</b>: cetățenii votează de câteva ori pe an în referendumuri (<b>Volksabstimmung</b>).</li></ul>` },
    { h: 'Helvetisme frecvente', html: `<p><b>Velo</b> (bicicletă), <b>parkieren</b> (a parca), <b>Poulet</b> (pui), <b>Glace</b> (înghețată), <b>Trottoir</b> (trotuar), <b>Rahm</b> (smântână), <b>Spital</b> (spital), <b>Natel</b> (telefon mobil, mai vechi), <b>Znüni</b> (gustarea de la ora 9).</p>` },
  ],
  quiz: [
    M('Câte limbi oficiale are Elveția?', ['4', '3', '2'], '4'),
    M('Cum se scrie „Straße” în Elveția?', ['Strasse', 'Straße', 'Strase'], 'Strasse'),
    M('Care e moneda Elveției?', ['francul elvețian (CHF)', 'euro', 'marca elvețiană'], 'francul elvețian (CHF)'),
    M('Ce înseamnă „Grüezi”?', ['bună ziua (formal)', 'la revedere', 'mulțumesc'], 'bună ziua (formal)'),
    T('Cum se spune „bicicletă” în Elveția? (das …)', 'das Velo', '', 'das V…'),
    M('Cum iau elvețienii multe decizii politice?', ['prin referendumuri (Volksabstimmungen)', 'doar prin parlament', 'prin decret al guvernului'], 'prin referendumuri (Volksabstimmungen)'),
  ] },
{ id: 'cu-10', flag: '🗣️', title: 'Cum comunică nemții', sub: 'direct, punctual, fără smalltalk lung',
  sections: [
    { h: 'Stilul', html: `<ul>
<li><b>Direct</b>: „Nein” e un răspuns complet, nu o jignire. Criticile sunt despre lucru, nu despre om.</li>
<li><b>„Wie geht's?”</b> e o întrebare reală, nu doar un salut — dar la birou se răspunde scurt: „Gut, danke. Und Ihnen?”</li>
<li>Smalltalk scurt; la ședințe se intră repede la subiect, cu <b>agendă</b> și <b>protocol</b>.</li>
<li><b>Planificare</b>: întâlnirile se stabilesc din timp, chiar și între prieteni („Hast du nächsten Samstag Zeit?”).</li>
<li>Promisiunile se țin: „Ich melde mich morgen” înseamnă chiar mâine.</li></ul>` },
    { h: 'Mic dicționar de politețe', html: `<ul class="ex"><li>Entschuldigung, darf ich kurz stören? — Scuzați, vă pot deranja puțin?</li><li>Das sehe ich etwas anders. — Eu văd lucrurile puțin diferit.</li><li>Könnten wir das bis Freitag klären? — Am putea clarifica asta până vineri?</li><li>Danke für die Info! — Mersi pentru informație!</li></ul>` },
  ],
  quiz: [
    M('Un coleg îți spune direct că ideea ta nu e bună. Ce înseamnă de obicei?', ['un feedback despre idee, nu despre tine', 'că nu te place', 'că vrea să te concedieze'], 'un feedback despre idee, nu despre tine'),
    M('Cum răspunzi la „Wie geht\'s?” la birou?', ['„Gut, danke. Und Ihnen?”', 'Povestești toată săptămâna.', 'Nu răspunzi, e doar un salut.'], '„Gut, danke. Und Ihnen?”'),
    M('Vrei să-ți vezi un prieten german. Ce e cel mai potrivit?', ['să stabiliți din timp o zi și o oră', 'să treci pe la el neanunțat', 'să-l suni cu 10 minute înainte'], 'să stabiliți din timp o zi și o oră'),
    M('Cum spui politicos că nu ești de acord?', ['Das sehe ich etwas anders.', 'Das ist falsch!', 'Quatsch!'], 'Das sehe ich etwas anders.'),
  ] },
{ id: 'cu-11', flag: '💶', title: 'Bani, taxe, cumpărături', sub: 'Girocard, Steuerklassen, duminica închis',
  sections: [
    { h: 'Plăți și cumpărături', html: `<ul>
<li>Cash-ul e încă des folosit; unele localuri mici primesc <b>doar numerar</b> („Nur Barzahlung”). Cardul de debit e <b>Girocard</b>/<b>EC-Karte</b>.</li>
<li><b>Duminica</b> magazinele sunt <b>închise</b> în Germania și Austria (excepție: gări, aeroporturi, benzinării).</li>
<li>La casă: îți pui singur cumpărăturile în pungă — repede! Punga se plătește.</li>
<li><b>Kassenbon</b>: păstrează-l pentru retur (<b>Umtausch</b>).</li></ul>` },
    { h: 'Salariul și taxele (Germania)', html: `<ul>
<li><b>Brutto → Netto</b>: din salariu se rețin impozitul pe venit (<b>Lohnsteuer</b>) și contribuțiile sociale (pensie, sănătate, șomaj, îngrijire) — net rămâne des în jur de 60–65% din brut.</li>
<li>Există <b>6 Steuerklassen</b> (clase de impozitare); necăsătoriții sunt de obicei în clasa I.</li>
<li><b>Kirchensteuer</b>: dacă ești înregistrat ca membru al unei biserici (catolică/protestantă), plătești 8–9% din impozitul pe venit în plus.</li>
<li><b>Steuererklärung</b> (declarația anuală) — des aduce bani înapoi.</li></ul>` },
  ],
  quiz: [
    M('Pot face cumpărături la supermarket duminica în Germania?', ['de regulă nu, magazinele sunt închise', 'da, ca în orice zi', 'doar dimineața'], 'de regulă nu, magazinele sunt închise'),
    M('Ce înseamnă „Nur Barzahlung”?', ['doar plata cash', 'doar cu cardul', 'plata la ieșire'], 'doar plata cash'),
    M('Câte clase de impozitare (Steuerklassen) există în Germania?', ['6', '3', '10'], '6'),
    M('Cine plătește Kirchensteuer?', ['membrii înregistrați ai unei biserici', 'toți angajații', 'doar pensionarii'], 'membrii înregistrați ai unei biserici'),
    T('Cum se numește declarația anuală de impozit? (die …)', 'die Steuererklärung', '', 'die S…'),
  ] },
{ id: 'cu-12', flag: '🎓', title: 'Școala și formarea', sub: 'Ausbildung, Abitur, recunoașterea diplomelor',
  sections: [
    { h: 'Sistemul german', html: `<ul>
<li><b>Grundschule</b>: 4 ani (6 în Berlin și Brandenburg). Apoi copiii merg la <b>Gymnasium</b> (până la <b>Abitur</b>), <b>Realschule</b>, <b>Hauptschule</b> sau <b>Gesamtschule</b>.</li>
<li><b>Duale Ausbildung</b>: formare profesională de 2–3,5 ani — câteva zile pe săptămână în firmă (cu salariu) și restul la <b>Berufsschule</b>. Ex.: <i>Fachinformatiker</i>.</li>
<li>Universitățile publice sunt în mare parte <b>fără taxă de școlarizare</b>; plătești doar o contribuție pe semestru (cu abonament de transport inclus des).</li></ul>` },
    { h: 'Diplome din străinătate', html: `<p>Diplomele obținute în afara Germaniei trebuie uneori <b>recunoscute</b> (<b>Anerkennung</b>) — mai ales la profesiile reglementate (medici, ingineri cu titlul protejat, profesori). Portalul oficial: <i>anerkennung-in-deutschland.de</i>. La profesiile nereglementate, de obicei, contează mai ales experiența și certificările.</p>` },
  ],
  quiz: [
    M('Câți ani durează de obicei Grundschule?', ['4', '8', '2'], '4'),
    M('Ce e „duale Ausbildung”?', ['formare în firmă + școală profesională', 'facultate cu două specializări', 'școală în două limbi'], 'formare în firmă + școală profesională'),
    M('Cu ce se încheie Gymnasium?', ['cu Abitur', 'cu Ausbildung', 'cu Promotion'], 'cu Abitur'),
    M('Universitățile publice din Germania au de obicei…', ['taxe foarte mici (contribuție pe semestru)', 'taxe mari de școlarizare', 'admitere doar cu bani'], 'taxe foarte mici (contribuție pe semestru)'),
    T('Cum se numește recunoașterea unei diplome străine? (die …)', 'die Anerkennung', '', 'die A…'),
  ] },
];
