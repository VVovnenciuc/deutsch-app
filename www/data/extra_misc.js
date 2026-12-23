// Exerciții suplimentare: capcane RO→DE și quiz-uri de cultură (se adaugă la finalul listei)
const T = (q, a, ex = '', hint = '') => ({ t: 'type', q, a: [].concat(a), ex, hint });
const M = (q, opts, a, ex = '') => ({ t: 'mc', q, opts, a: [a], ex });
const O = (q, a, ex = '') => ({ t: 'order', q, a: [].concat(a), ex });

export default {
'tr-01': [
  O('Seara citesc o carte.', 'Am Abend lese ich ein Buch.', 'Am Abend = locul 1, verbul = locul 2.'),
  M('Care e corect?', ['Nächste Woche haben wir Besuch.', 'Nächste Woche wir haben Besuch.', 'Wir nächste Woche haben Besuch.'], 'Nächste Woche haben wir Besuch.'),
  M('Care e corect?', ['Wenn es regnet, bleibe ich hier.', 'Wenn es regnet, ich bleibe hier.', 'Wenn regnet es, ich bleibe hier.'], 'Wenn es regnet, bleibe ich hier.', 'Subordonata ocupă locul 1, apoi vine verbul.'),
  O('Uneori mergem pe jos.', 'Manchmal gehen wir zu Fuß.', ''),
],
'tr-02': [
  O('Sper că vii.', 'Ich hoffe, dass du kommst.', ''),
  T('Ich weiß, dass du recht ___. (haben)', 'hast', ''),
  M('Care e corect?', ['…, wenn ich nach Hause komme.', '…, wenn ich komme nach Hause.', '…, wenn komme ich nach Hause.'], '…, wenn ich nach Hause komme.'),
  M('Care e corect?', ['…, weil er früh aufsteht.', '…, weil er steht früh auf.', '…, weil er früh auf steht er.'], '…, weil er früh aufsteht.', 'Verbul separabil se reunește la final.'),
],
'tr-03': [
  T('„Acum o lună” — ___ einem Monat', 'vor', ''),
  M('„Rămân două zile.”', ['Ich bleibe zwei Tage.', 'Ich bleibe seit zwei Tagen.', 'Ich bleibe vor zwei Tagen.'], 'Ich bleibe zwei Tage.', 'Durată simplă: acuzativ, fără prepoziție.'),
  M('„Ne cunoaștem din 2015.”', ['Wir kennen uns seit 2015.', 'Wir kennen uns von 2015.', 'Wir haben uns aus 2015 gekannt.'], 'Wir kennen uns seit 2015.', 'seit + prezent.'),
  T('„Cursul începe peste o săptămână.” — Der Kurs beginnt ___ einer Woche.', 'in', ''),
],
'tr-04': [
  T('___ ich 18 wurde, bekam ich ein Auto. (Când)', 'Als', 'O singură dată în trecut.'),
  T('Seit ___ lernst du Deutsch? (când)', 'wann', ''),
  M('„Dacă plouă, rămânem acasă.”', ['Wenn es regnet, bleiben wir zu Hause.', 'Ob es regnet, bleiben wir zu Hause.', 'Als es regnet, bleiben wir zu Hause.'], 'Wenn es regnet, bleiben wir zu Hause.'),
  M('Sie möchte wissen, ___ wir mitkommen.', ['ob', 'wenn', 'als'], 'ob', 'Se poate adăuga „sau nu” → ob.'),
],
'tr-05': [
  T('___ ihr ein gutes Restaurant hier? (a cunoaște)', 'Kennt', 'kennen + substantiv.'),
  T('Das Kind ___ schon lesen. (a ști să)', 'kann', 'können = abilitate.'),
  M('„Nu știu unde e cheia.”', ['Ich weiß nicht, wo der Schlüssel ist.', 'Ich kenne nicht, wo der Schlüssel ist.', 'Ich kann nicht, wo der Schlüssel ist.'], 'Ich weiß nicht, wo der Schlüssel ist.', 'wissen + propoziție.'),
  M('„L-am cunoscut la o petrecere.”', ['Ich habe ihn auf einer Party kennengelernt.', 'Ich habe ihn auf einer Party gewusst.', 'Ich habe ihn auf einer Party gekonnt.'], 'Ich habe ihn auf einer Party kennengelernt.', 'kennenlernen = a face cunoștință.'),
],
'tr-06': [
  T('Meine Oma hat mir das Kochen ___. (m-a învățat, beibringen)', 'beigebracht', ''),
  M('„Învăț pentru examen.”', ['Ich lerne für die Prüfung.', 'Ich studiere für die Prüfung.', 'Ich lehre für die Prüfung.'], 'Ich lerne für die Prüfung.', 'studieren = a fi student.'),
  M('„Ea e studentă la drept.”', ['Sie studiert Jura.', 'Sie lernt Jura an.', 'Sie lehrt Jura.'], 'Sie studiert Jura.'),
  T('Der Professor ___ an der Universität Bonn. (predă, formal)', ['lehrt', 'unterrichtet'], ''),
  O('Copilul învață să meargă pe bicicletă.', 'Das Kind lernt Fahrrad fahren.', ''),
],
'tr-07': [
  T('Ich folge ___. (ție)', 'dir', 'folgen + dativ.'),
  T('Der Pullover passt ___ gut. (ei)', 'ihr', 'passen + dativ.'),
  M('„O sun pe mama mea.”', ['Ich rufe meine Mutter an.', 'Ich rufe meiner Mutter an.', 'Ich rufe zu meiner Mutter an.'], 'Ich rufe meine Mutter an.', 'anrufen + acuzativ.'),
  M('Das Essen schmeckt ___.', ['mir', 'mich', 'ich'], 'mir', 'schmecken + dativ.'),
],
'tr-08': [
  T('Sie kümmert sich ___ ihre Großeltern.', 'um', 'sich kümmern um.'),
  T('Er hat sich ___ sie verliebt.', 'in', 'sich verlieben in + acuzativ.'),
  M('Ich gratuliere dir ___ Geburtstag!', ['zum', 'für', 'am'], 'zum', 'gratulieren zu.'),
  M('Wir haben lange ___ das Problem gesprochen.', ['über', 'an', 'auf'], 'über'),
],
'tr-09': [
  M('„Ea cântă la pian.”', ['Sie spielt Klavier.', 'Sie spielt zum Klavier.', 'Sie spielt ein Klavier an.'], 'Sie spielt Klavier.', 'Instrumentele: fără articol.'),
  M('„Am febră.”', ['Ich habe Fieber.', 'Ich habe das Fieber.', 'Ich bin Fieber.'], 'Ich habe Fieber.'),
  T('Er kommt aus ___ USA. (articol, dativ plural)', 'den', 'die USA (plural) → aus den USA.'),
  M('„Îmi place muzica.”', ['Ich mag Musik.', 'Ich mag der Musik.', 'Ich mag eine Musik.'], 'Ich mag Musik.', 'În general, fără articol.'),
],
'tr-10': [
  T('Ich esse ___ Fleisch. (nu mănânc carne)', 'kein', 'das Fleisch → kein.'),
  M('„Nu mai am bani.”', ['Ich habe kein Geld mehr.', 'Ich habe nicht Geld mehr.', 'Ich habe nie Geld mehr.'], 'Ich habe kein Geld mehr.', 'kein … mehr = nu mai.'),
  M('„Nimeni nu știe nimic.”', ['Niemand weiß etwas.', 'Niemand weiß nicht nichts.', 'Niemand nicht weiß nichts.'], 'Niemand weiß etwas.', 'Fără dublă negație în germană.'),
  T('Er ist ___ nicht da. (încă)', 'noch', 'noch nicht = încă nu.'),
],
'tr-11': [
  M('Cum spui 9:30?', ['halb zehn', 'halb neun', 'neun halb'], 'halb zehn', 'halb + ora următoare.'),
  T('Scrie în cuvinte: 58', 'achtundfünfzig', ''),
  M('„3,50 €” se citește:', ['drei Euro fünfzig', 'drei Komma Euro fünfzig', 'fünfzig drei Euro'], 'drei Euro fünfzig'),
  M('„1.000” scris în germană înseamnă:', ['o mie', 'unu virgulă zero', 'o sută'], 'o mie', 'Punctul separă miile, virgula zecimalele.'),
],
'tr-12': [
  T('Wir ___ zu Hause geblieben. (auxiliar)', 'sind', 'bleiben → sein.'),
  T('Sie ___ den ganzen Tag gearbeitet. (auxiliar, ea)', 'hat', ''),
  M('„Locuiesc aici din 2019.”', ['Ich wohne seit 2019 hier.', 'Ich habe seit 2019 hier gewohnt.', 'Ich wohnte seit 2019 hier.'], 'Ich wohne seit 2019 hier.', 'Acțiune încă valabilă: prezent.'),
  T('Er ___ schnell gelaufen. (auxiliar)', 'ist', 'Deplasare → sein.'),
],
'tr-13': [
  M('La telefon, politicos:', ['Könnte ich bitte mit Frau Lang sprechen?', 'Gib mir Frau Lang!', 'Ich will Frau Lang.'], 'Könnte ich bitte mit Frau Lang sprechen?'),
  M('Un medic necunoscut te întreabă ceva. Îi răspunzi cu:', ['Sie', 'du', 'ihr'], 'Sie'),
  T('Entschuldigen ___ bitte, wo ist der Bahnhof?', 'Sie', ''),
  M('Refuzi politicos:', ['Nein, danke.', 'Nein, will nicht.', 'Lass das.'], 'Nein, danke.'),
],
'tr-14': [
  T('Ich ruhe ___ ein bisschen aus. (mă odihnesc)', 'mich', 'sich ausruhen.'),
  M('„Mă grăbesc.”', ['Ich beeile mich.', 'Ich beeile.', 'Ich beeile mir.'], 'Ich beeile mich.'),
  M('„Mă joc cu mingea.”', ['Ich spiele mit dem Ball.', 'Ich spiele mich mit dem Ball.', 'Ich spiele mir den Ball.'], 'Ich spiele mit dem Ball.', 'În germană nu e reflexiv.'),
  M('„Filmul se termină la zece.”', ['Der Film endet um zehn.', 'Der Film endet sich um zehn.', 'Der Film sich endet um zehn.'], 'Der Film endet um zehn.'),
],
'tr-15': [
  T('Ich möchte heute duschen und mir die Zähne ___. (a se spăla pe dinți)', 'putzen', ''),
  M('„Facem o pauză.”', ['Wir machen eine Pause.', 'Wir nehmen eine Pause an.', 'Wir tun eine Pause.'], 'Wir machen eine Pause.'),
  M('„Am făcut o fotografie.”', ['Ich habe ein Foto gemacht.', 'Ich habe ein Foto getan.', 'Ich habe ein Foto genommen auf.'], 'Ich habe ein Foto gemacht.'),
  T('Kannst du bitte den Tisch ___? (a pune masa)', 'decken', 'den Tisch decken.'),
],
'cu-01': [
  M('Pentru ce există programările (Termin) la Bürgeramt?', ['ca să fii primit la o anumită oră', 'ca să plătești chiria', 'ca să obții un loc de parcare'], 'ca să fii primit la o anumită oră'),
  M('Ce trebuie făcut când părăsești definitiv Germania?', ['Abmeldung', 'Umtausch', 'Überweisung'], 'Abmeldung'),
  M('Unde se virează de obicei salariul?', ['pe Girokonto', 'în numerar, la ghișeu', 'pe cardul de sănătate'], 'pe Girokonto'),
],
'cu-02': [
  T('Cum se numește apartamentul împărțit cu alții? (prescurtare, două litere)', 'WG', 'Wohngemeinschaft.'),
  M('În ce tomberon arunci hârtia?', ['albastru', 'galben', 'maro'], 'albastru'),
  M('Ce înseamnă Stoßlüften?', ['aerisire scurtă, cu ferestrele larg deschise', 'fereastră rabatată toată ziua', 'aer condiționat'], 'aerisire scurtă, cu ferestrele larg deschise'),
],
'cu-03': [
  M('Când anunți că ești bolnav?', ['în prima zi', 'după o săptămână', 'la întoarcere'], 'în prima zi'),
  M('Ce îți spun unii colegi la prânz?', ['Mahlzeit!', 'Prost!', 'Servus Matura!'], 'Mahlzeit!'),
  M('Ce sunt Überstunden?', ['orele suplimentare', 'pauzele', 'zilele libere'], 'orele suplimentare'),
],
'cu-04': [
  T('Cum se numește rețeta medicală? (das …)', 'das Rezept', ''),
  M('Ce card arăți la medic?', ['Versichertenkarte', 'Girocard', 'Bahncard'], 'Versichertenkarte'),
  M('Ce înseamnă „gesetzlich versichert”?', ['asigurat în sistemul de stat', 'asigurat privat', 'fără asigurare'], 'asigurat în sistemul de stat'),
],
'cu-05': [
  M('Cum se numește apa de la robinet?', ['Leitungswasser', 'Mineralwasser', 'Regenwasser'], 'Leitungswasser'),
  T('Cum se numește bacșișul? (das …)', 'das Trinkgeld', ''),
  M('Ce spui înainte de masă?', ['Guten Appetit!', 'Gute Besserung!', 'Gute Reise!'], 'Guten Appetit!'),
],
'cu-06': [
  T('Cum se numește ultima zi a anului?', 'Silvester', '31 decembrie.'),
  M('Câte lumânări are coronița de Advent?', ['4', '3', '12'], '4', 'Câte una pentru fiecare duminică.'),
  M('Când e ziua națională a Austriei?', ['26 octombrie', '3 octombrie', '1 august'], '26 octombrie'),
],
'cu-07': [
  M('Ce viteză e recomandată pe Autobahn, unde nu există limită?', ['130 km/h', '100 km/h', '180 km/h'], '130 km/h'),
  M('Cum se numesc trenurile din Elveția?', ['SBB', 'ÖBB', 'DB'], 'SBB'),
  M('De la ce întârziere primești o parte din bani înapoi la trenurile germane?', ['60 de minute', '10 minute', '5 ore'], '60 de minute'),
],
'cu-08': [
  T('Cum se spune „cartofi” în Austria? (die …)', ['die Erdäpfel', 'Erdäpfel'], ''),
  M('Ce e un Heuriger?', ['o tavernă cu vin nou', 'un tren rapid', 'un tip de cafea'], 'o tavernă cu vin nou'),
  M('Ce înseamnă „Matura”?', ['bacalaureatul', 'pensia', 'majoratul'], 'bacalaureatul'),
],
'cu-09': [
  M('Care e capitala federală a Elveției?', ['Bern', 'Zürich', 'Genf'], 'Bern'),
  M('Câte cantoane are Elveția?', ['26', '16', '9'], '26'),
  M('Ce înseamnă „Znüni”?', ['gustarea de pe la ora 9', 'un salut', 'o bicicletă'], 'gustarea de pe la ora 9'),
],
'cu-10': [
  M('Colegul zice: „Ich melde mich morgen.” La ce te aștepți?', ['să te contacteze chiar mâine', 'să nu te mai caute', 'să te contacteze cândva'], 'să te contacteze chiar mâine'),
  M('Cum întrebi politicos dacă poți deranja?', ['Entschuldigung, darf ich kurz stören?', 'Hey, hör mal zu!', 'Hast du nichts zu tun?'], 'Entschuldigung, darf ich kurz stören?'),
  M('Cum decurg de obicei ședințele?', ['se intră repede la subiect, cu agendă', 'încep cu o masă lungă', 'fără oră fixă'], 'se intră repede la subiect, cu agendă'),
  M('Ce înseamnă „Danke für die Info!”?', ['Mersi pentru informație!', 'Vreau mai multe informații!', 'Informația e greșită!'], 'Mersi pentru informație!'),
],
'cu-11': [
  T('Cum se numește bonul de casă? (der …)', 'der Kassenbon', ''),
  M('Ce înseamnă „netto” la salariu?', ['suma care îți rămâne în mână', 'suma înainte de taxe', 'bonusul anual'], 'suma care îți rămâne în mână'),
  M('Ce înseamnă „Umtausch”?', ['schimbarea unui produs cumpărat', 'plata în rate', 'reducere'], 'schimbarea unui produs cumpărat'),
],
'cu-12': [
  M('Unde se face partea teoretică la „duale Ausbildung”?', ['la Berufsschule', 'la Gymnasium', 'la universitate'], 'la Berufsschule'),
  M('În care land durează Grundschule 6 ani?', ['Berlin', 'Bayern', 'Hamburg'], 'Berlin', 'Și în Brandenburg.'),
  M('Ce primești în timpul unei „duale Ausbildung”?', ['un salariu de la firmă', 'doar note', 'o diplomă universitară'], 'un salariu de la firmă'),
],
};
