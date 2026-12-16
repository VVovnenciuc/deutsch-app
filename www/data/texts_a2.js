// Texte de citit / ascultat — A2
export default [
{ id: 't-a2-1', ch: 'k-a2-1', level: 'A2', kind: 'Blog', title: 'Mein erster Job',
  de: `Nach der Schule habe ich in Chișinău Informatik studiert. Das Studium hat fünf Jahre gedauert. Mein erster Job war in einer kleinen Firma. Dort habe ich Programme getestet und Kunden geholfen. Am Anfang war alles neu und ich war oft nervös. Aber meine Kollegen waren sehr nett und haben mir viel erklärt. Nach zwei Jahren bin ich zu einer größeren Firma gewechselt. Dort habe ich mit Datenbanken gearbeitet. Das hat mir sofort gefallen.`,
  ro: `După școală am studiat informatica la Chișinău. Studiile au durat cinci ani. Primul meu job a fost într-o firmă mică. Acolo am testat programe și am ajutat clienți. La început totul era nou și eram des emoționat. Dar colegii mei au fost foarte drăguți și mi-au explicat multe. După doi ani m-am mutat la o firmă mai mare. Acolo am lucrat cu baze de date. Asta mi-a plăcut imediat.`,
  q: [
    ['mc', 'Wie lange hat das Studium gedauert?', 'Cât au durat studiile?', ['fünf Jahre', 'zwei Jahre', 'drei Jahre']],
    ['tf', 'Der erste Job war in einer großen Firma.', 'Primul job a fost într-o firmă mare.', false],
    ['mc', 'Was hat er im ersten Job gemacht?', 'Ce a făcut la primul job?', ['Programme getestet und Kunden geholfen', 'Datenbanken verwaltet', 'Kurse gegeben']],
    ['tf', 'Die Kollegen haben ihm geholfen.', 'Colegii l-au ajutat.', true],
    ['mc', 'Wann hat er die Firma gewechselt?', 'Când a schimbat firma?', ['nach zwei Jahren', 'nach fünf Jahren', 'nach einem Jahr']],
  ],
  dict: ['Mein erster Job war in einer kleinen Firma.', 'Am Anfang war alles neu.', 'Dort habe ich mit Datenbanken gearbeitet.'] },

{ id: 't-a2-2', ch: 'k-a2-2', level: 'A2', kind: 'Aushang', title: 'Information für alle Mieter',
  de: `Liebe Mieterinnen und Mieter,
am Dienstag, den 14. März, kommt der Handwerker und repariert die Heizung. Von 8 bis 12 Uhr gibt es kein warmes Wasser. Bitte stellen Sie keine Fahrräder in den Keller, denn der Handwerker braucht Platz. Außerdem erinnern wir an die Hausordnung: Von 22 bis 6 Uhr ist Ruhezeit. Den Müll bitte richtig trennen: Papier in die blaue Tonne, Plastik in die gelbe Tonne.
Vielen Dank!
Ihre Hausverwaltung`,
  ro: `Dragi chiriași,
marți, 14 martie, vine meșterul și repară încălzirea. De la 8 la 12 nu va fi apă caldă. Vă rugăm să nu puneți biciclete în pivniță, pentru că meșterul are nevoie de loc. În plus, vă reamintim regulamentul: de la 22 la 6 sunt ore de liniște. Vă rugăm să sortați corect gunoiul: hârtia în tomberonul albastru, plasticul în cel galben.
Mulțumim!
Administrația clădirii`,
  q: [
    ['mc', 'Was repariert der Handwerker?', 'Ce repară meșterul?', ['die Heizung', 'den Aufzug', 'die Fenster']],
    ['tf', 'Am Dienstagnachmittag gibt es kein warmes Wasser.', 'Marți după-amiază nu e apă caldă.', false],
    ['tf', 'Die Mieter sollen keine Fahrräder in den Keller stellen.', 'Chiriașii nu trebuie să pună biciclete în pivniță.', true],
    ['mc', 'Wann ist Ruhezeit?', 'Când sunt orele de liniște?', ['von 22 bis 6 Uhr', 'von 8 bis 12 Uhr', 'von 12 bis 14 Uhr']],
    ['mc', 'Wohin kommt das Papier?', 'Unde se pune hârtia?', ['in die blaue Tonne', 'in die gelbe Tonne', 'in den Keller']],
  ],
  dict: ['Von 8 bis 12 Uhr gibt es kein warmes Wasser.', 'Von 22 bis 6 Uhr ist Ruhezeit.', 'Den Müll bitte richtig trennen.'] },

{ id: 't-a2-3', ch: 'k-a2-3', level: 'A2', kind: 'Artikel', title: 'Gesund im Büro',
  de: `Viele Menschen sitzen acht Stunden am Tag vor dem Computer. Das ist nicht gesund. Oft hat man dann Rückenschmerzen oder Kopfschmerzen. Was kann man tun? Stehen Sie jede Stunde kurz auf und gehen Sie ein paar Schritte. Trinken Sie genug Wasser, mindestens zwei Liter am Tag. Machen Sie mittags einen kurzen Spaziergang. Und benutzen Sie lieber die Treppe als den Aufzug. Auch ein guter Stuhl ist wichtig.`,
  ro: `Mulți oameni stau opt ore pe zi în fața calculatorului. Asta nu e sănătos. Adesea ai apoi dureri de spate sau de cap. Ce poți face? Ridicați-vă în fiecare oră pentru scurt timp și faceți câțiva pași. Beți suficientă apă, cel puțin doi litri pe zi. Faceți la prânz o scurtă plimbare. Și folosiți mai bine scările decât liftul. Și un scaun bun e important.`,
  q: [
    ['mc', 'Welche Probleme hat man oft?', 'Ce probleme ai adesea?', ['Rückenschmerzen oder Kopfschmerzen', 'Bauchschmerzen', 'Fieber']],
    ['mc', 'Wie oft soll man aufstehen?', 'Cât de des trebuie să te ridici?', ['jede Stunde', 'jeden Tag', 'alle zwei Stunden']],
    ['tf', 'Man soll einen Liter Wasser am Tag trinken.', 'Trebuie să bei un litru de apă pe zi.', false],
    ['tf', 'Die Treppe ist besser als der Aufzug.', 'Scările sunt mai bune decât liftul.', true],
  ],
  dict: ['Das ist nicht gesund.', 'Trinken Sie genug Wasser.', 'Auch ein guter Stuhl ist wichtig.'] },

{ id: 't-a2-4', ch: 'k-a2-4', level: 'A2', kind: 'Dialog', title: 'Im Restaurant',
  de: `Kellner: Guten Abend! Haben Sie reserviert?
Gast: Ja, auf den Namen Ionescu, für zwei Personen.
Kellner: Bitte, hier ist Ihr Tisch. Möchten Sie schon etwas trinken?
Gast: Ein Mineralwasser und ein Glas Rotwein, bitte.
Kellner: Und zum Essen?
Gast: Ich nehme die Gemüsesuppe und danach das Schnitzel mit Kartoffelsalat. Meine Frau ist Vegetarierin. Haben Sie etwas ohne Fleisch?
Kellner: Ja, wir haben Nudeln mit Pilzen. Die sind sehr lecker.
Gast: Gut, dann nehmen wir die Nudeln. Und am Ende bitte die Rechnung zusammen.`,
  ro: `Ospătarul: Bună seara! Ați rezervat?
Clientul: Da, pe numele Ionescu, pentru două persoane.
Ospătarul: Poftiți, aici e masa dumneavoastră. Doriți deja ceva de băut?
Clientul: O apă minerală și un pahar de vin roșu, vă rog.
Ospătarul: Și de mâncare?
Clientul: Iau supa de legume și apoi șnițelul cu salată de cartofi. Soția mea e vegetariană. Aveți ceva fără carne?
Ospătarul: Da, avem paste cu ciuperci. Sunt foarte gustoase.
Clientul: Bine, atunci luăm pastele. Și la sfârșit nota împreună, vă rog.`,
  q: [
    ['tf', 'Der Gast hat einen Tisch reserviert.', 'Clientul a rezervat o masă.', true],
    ['mc', 'Was trinkt der Gast?', 'Ce bea clientul?', ['Mineralwasser und Rotwein', 'Bier', 'Kaffee und Saft']],
    ['mc', 'Was isst der Gast als Hauptgericht?', 'Ce mănâncă clientul ca fel principal?', ['Schnitzel mit Kartoffelsalat', 'Nudeln mit Pilzen', 'Gemüsesuppe']],
    ['tf', 'Die Frau isst kein Fleisch.', 'Soția nu mănâncă carne.', true],
    ['mc', 'Wie möchten sie bezahlen?', 'Cum vor să plătească?', ['zusammen', 'getrennt', 'mit Karte']],
  ],
  dict: ['Möchten Sie schon etwas trinken?', 'Haben Sie etwas ohne Fleisch?', 'Und am Ende bitte die Rechnung zusammen.'] },

{ id: 't-a2-5', ch: 'k-a2-5', level: 'A2', kind: 'Durchsage', title: 'Am Bahnhof',
  de: `Achtung an Gleis 5! Der ICE 578 nach Hamburg hat heute etwa 20 Minuten Verspätung. Grund ist eine technische Störung. Reisende nach Hannover nehmen bitte den Regionalexpress um 10 Uhr 15 von Gleis 7. Wir bitten um Entschuldigung.
Und eine weitere Information: Der Zug nach Berlin fährt heute nicht von Gleis 3, sondern von Gleis 4 ab. Bitte beachten Sie die Änderung.`,
  ro: `Atenție la linia 5! ICE 578 spre Hamburg are azi aproximativ 20 de minute întârziere. Motivul e o defecțiune tehnică. Călătorii spre Hanovra sunt rugați să ia trenul regional expres de la ora 10:15 de la linia 7. Ne cerem scuze.
Și încă o informație: trenul spre Berlin nu pleacă azi de la linia 3, ci de la linia 4. Vă rugăm să țineți cont de schimbare.`,
  q: [
    ['mc', 'Wie viel Verspätung hat der Zug nach Hamburg?', 'Câtă întârziere are trenul spre Hamburg?', ['etwa 20 Minuten', 'etwa 10 Minuten', 'eine Stunde']],
    ['mc', 'Warum hat der Zug Verspätung?', 'De ce are trenul întârziere?', ['technische Störung', 'schlechtes Wetter', 'ein Streik']],
    ['mc', 'Von welchem Gleis fährt der Regionalexpress nach Hannover?', 'De la ce linie pleacă trenul regional spre Hanovra?', ['Gleis 7', 'Gleis 5', 'Gleis 4']],
    ['tf', 'Der Zug nach Berlin fährt heute von Gleis 3.', 'Trenul spre Berlin pleacă azi de la linia 3.', false],
  ],
  dict: ['Grund ist eine technische Störung.', 'Wir bitten um Entschuldigung.', 'Bitte beachten Sie die Änderung.'] },

{ id: 't-a2-6', ch: 'k-a2-6', level: 'A2', kind: 'Stellenanzeige', title: 'IT-Mitarbeiter gesucht',
  de: `Wir suchen ab sofort einen IT-Mitarbeiter (m/w/d) in Vollzeit.
Ihre Aufgaben: Sie betreuen unsere Server und Datenbanken, machen Backups und helfen den Kollegen bei Problemen.
Sie haben: eine Ausbildung oder ein Studium in Informatik und zwei Jahre Berufserfahrung. Sie sprechen gut Englisch, Deutsch auf Niveau B1 ist ein Vorteil.
Wir bieten: ein gutes Gehalt, flexible Arbeitszeiten und zwei Tage Homeoffice pro Woche.
Bitte schicken Sie Ihre Bewerbung mit Lebenslauf per E-Mail an jobs@datafirma.de.`,
  ro: `Căutăm de urgență un angajat IT (b/f/d) cu normă întreagă.
Sarcinile dvs.: vă ocupați de serverele și bazele noastre de date, faceți backup-uri și ajutați colegii cu problemele.
Aveți: o calificare sau studii în informatică și doi ani de experiență profesională. Vorbiți bine engleza, germana la nivel B1 e un avantaj.
Oferim: un salariu bun, program flexibil și două zile de lucru de acasă pe săptămână.
Vă rugăm să trimiteți candidatura cu CV pe e-mail la jobs@datafirma.de.`,
  q: [
    ['tf', 'Die Stelle ist in Teilzeit.', 'Postul e cu jumătate de normă.', false],
    ['mc', 'Was gehört zu den Aufgaben?', 'Ce face parte din sarcini?', ['Backups machen', 'Kunden besuchen', 'Rechnungen schreiben']],
    ['mc', 'Wie viel Berufserfahrung braucht man?', 'De câtă experiență e nevoie?', ['zwei Jahre', 'fünf Jahre', 'keine']],
    ['tf', 'Deutsch B1 ist Pflicht.', 'Germana B1 e obligatorie.', false],
    ['mc', 'Wie viele Tage Homeoffice gibt es?', 'Câte zile de lucru de acasă sunt?', ['zwei pro Woche', 'fünf pro Woche', 'keine']],
  ],
  dict: ['Wir suchen ab sofort einen IT-Mitarbeiter.', 'Sie sprechen gut Englisch.', 'Wir bieten ein gutes Gehalt.'] },

{ id: 't-a2-7', ch: 'k-a2-7', level: 'A2', kind: 'Text', title: 'Ohne Handy?',
  de: `Letzten Monat hat Sophie ein Experiment gemacht: eine Woche ohne Smartphone. Am ersten Tag war es sehr schwer. Sie wollte immer ihre Nachrichten lesen. Am zweiten Tag hat sie einen Wecker gekauft, denn ihr Handy war auch ihr Wecker. Nach drei Tagen hat sie gemerkt: Sie hat mehr Zeit. Sie hat zwei Bücher gelesen und mit ihren Freunden telefoniert – mit dem alten Telefon zu Hause. Nach einer Woche hat sie das Handy wieder benutzt, aber jetzt macht sie es abends um neun Uhr aus.`,
  ro: `Luna trecută Sophie a făcut un experiment: o săptămână fără smartphone. În prima zi a fost foarte greu. Voia mereu să-și citească mesajele. În a doua zi și-a cumpărat un ceas deșteptător, pentru că telefonul era și deșteptătorul ei. După trei zile și-a dat seama: are mai mult timp. A citit două cărți și a vorbit la telefon cu prietenii – cu telefonul vechi de acasă. După o săptămână a folosit din nou telefonul, dar acum îl închide seara la ora nouă.`,
  q: [
    ['mc', 'Wie lange war Sophie ohne Smartphone?', 'Cât timp a stat Sophie fără smartphone?', ['eine Woche', 'einen Monat', 'drei Tage']],
    ['tf', 'Der erste Tag war leicht.', 'Prima zi a fost ușoară.', false],
    ['mc', 'Warum hat sie einen Wecker gekauft?', 'De ce și-a cumpărat un deșteptător?', ['Ihr Handy war ihr Wecker.', 'Ihr alter Wecker war kaputt.', 'Er war billig.']],
    ['mc', 'Was hat sie mit der Zeit gemacht?', 'Ce a făcut cu timpul?', ['Sie hat Bücher gelesen.', 'Sie hat Filme gesehen.', 'Sie hat gearbeitet.']],
    ['tf', 'Jetzt macht sie das Handy abends aus.', 'Acum își închide telefonul seara.', true],
  ],
  dict: ['Am ersten Tag war es sehr schwer.', 'Sie hat zwei Bücher gelesen.', 'Sie wollte immer ihre Nachrichten lesen.'] },

{ id: 't-a2-8', ch: 'k-a2-8', level: 'A2', kind: 'Dialog', title: 'Ein Konto eröffnen',
  de: `Bankangestellte: Guten Tag, wie kann ich Ihnen helfen?
Kunde: Ich möchte ein Girokonto eröffnen. Ich wohne seit einem Monat hier.
Bankangestellte: Gern. Haben Sie Ihren Reisepass und Ihre Meldebescheinigung dabei?
Kunde: Ja, hier sind sie.
Bankangestellte: Danke. Das Konto kostet fünf Euro im Monat. Sie bekommen eine Bankkarte und können auch online Überweisungen machen.
Kunde: Wann bekomme ich die Karte?
Bankangestellte: Die Karte kommt in etwa einer Woche per Post. Ihre PIN schicken wir Ihnen in einem separaten Brief.`,
  ro: `Angajata băncii: Bună ziua, cu ce vă pot ajuta?
Clientul: Aș vrea să deschid un cont curent. Locuiesc aici de o lună.
Angajata băncii: Cu plăcere. Aveți la dumneavoastră pașaportul și adeverința de domiciliu?
Clientul: Da, poftiți.
Angajata băncii: Mulțumesc. Contul costă cinci euro pe lună. Primiți un card bancar și puteți face și transferuri online.
Clientul: Când primesc cardul?
Angajata băncii: Cardul vine în aproximativ o săptămână prin poștă. PIN-ul vi-l trimitem într-o scrisoare separată.`,
  q: [
    ['mc', 'Was möchte der Kunde?', 'Ce vrea clientul?', ['ein Konto eröffnen', 'Geld abheben', 'einen Kredit']],
    ['mc', 'Was braucht er?', 'De ce are nevoie?', ['Reisepass und Meldebescheinigung', 'nur den Führerschein', 'seinen Arbeitsvertrag']],
    ['tf', 'Das Konto ist kostenlos.', 'Contul e gratuit.', false],
    ['mc', 'Wie bekommt er die Karte?', 'Cum primește cardul?', ['per Post', 'sofort in der Bank', 'per E-Mail']],
    ['tf', 'Die PIN kommt zusammen mit der Karte.', 'PIN-ul vine împreună cu cardul.', false],
  ],
  dict: ['Ich möchte ein Girokonto eröffnen.', 'Das Konto kostet fünf Euro im Monat.', 'Die Karte kommt in etwa einer Woche per Post.'] },

{ id: 't-a2-9', ch: 'k-a2-9', level: 'A2', kind: 'Programm', title: 'Stadtfest am Wochenende',
  de: `Großes Stadtfest am 20. und 21. Juli!
Am Samstag beginnt das Fest um 11 Uhr auf dem Marktplatz. Für Kinder gibt es ein Puppentheater um 14 Uhr. Am Abend spielt eine Rockband aus Wien, das Konzert beginnt um 20 Uhr. Der Eintritt ist frei.
Am Sonntag gibt es einen Flohmarkt im Park von 9 bis 16 Uhr. Um 18 Uhr endet das Fest mit einem Feuerwerk am Fluss.
Bei Regen findet das Konzert in der Stadthalle statt.`,
  ro: `Mare sărbătoare a orașului pe 20 și 21 iulie!
Sâmbătă sărbătoarea începe la ora 11 în piața centrală. Pentru copii există un teatru de păpuși la ora 14. Seara cântă o trupă rock din Viena, concertul începe la ora 20. Intrarea e liberă.
Duminică are loc un târg de vechituri în parc de la 9 la 16. La ora 18 sărbătoarea se încheie cu artificii la râu.
Dacă plouă, concertul are loc în sala orașului.`,
  q: [
    ['mc', 'Wo beginnt das Fest am Samstag?', 'Unde începe sărbătoarea sâmbătă?', ['auf dem Marktplatz', 'im Park', 'am Fluss']],
    ['mc', 'Wann ist das Puppentheater?', 'Când e teatrul de păpuși?', ['um 14 Uhr', 'um 11 Uhr', 'um 20 Uhr']],
    ['tf', 'Das Konzert kostet Eintritt.', 'Concertul costă bilet.', false],
    ['tf', 'Der Flohmarkt ist am Sonntag.', 'Târgul de vechituri e duminică.', true],
    ['mc', 'Wo ist das Konzert bei Regen?', 'Unde e concertul dacă plouă?', ['in der Stadthalle', 'im Park', 'auf dem Marktplatz']],
  ],
  dict: ['Der Eintritt ist frei.', 'Am Sonntag gibt es einen Flohmarkt im Park.', 'Bei Regen findet das Konzert in der Stadthalle statt.'] },
];
