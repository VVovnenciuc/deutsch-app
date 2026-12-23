// Examene, partea a doua: texte adăugate la setul 1 (@N1-…) și setul 2 complet (@N2-…).
// Format: textdsl.js. -l = Lesen, -h = Hören. Adunate în seturi în examsets.js.
import { parse } from './textdsl.js';
const T = {};
const add = (level, text) => { for (const t of parse(text, level, { prefix: 'x-' })) { const k = t.ch; delete t.ch; delete t.dict; (T[k] || (T[k] = [])).push(t); } };

add('A1', `
@a1s1-l|Nachricht|Der Kurs fällt aus
Liebe Kursteilnehmer,
Frau Berger ist krank. Der Deutschkurs am Dienstag fällt aus. Der nächste Kurs ist am Donnerstag um 18 Uhr, aber nicht in Raum 5, sondern in Raum 12. Bitte bringen Sie das Arbeitsbuch mit und machen Sie Übung 4 auf Seite 30.
Viele Grüße
Sekretariat der Sprachschule
=
Dragi cursanți,
doamna Berger e bolnavă. Cursul de germană de marți nu se ține. Următorul curs e joi la ora 18, dar nu în sala 5, ci în sala 12. Vă rugăm să aduceți caietul de exerciții și să faceți exercițiul 4 de la pagina 30.
Cu salutări,
Secretariatul școlii de limbi
-Am Dienstag ist Deutschkurs.|Marți este curs de germană.
?Wo ist der nächste Kurs?|Unde este următorul curs?|in Raum 12|in Raum 5|in Raum 30
+Frau Berger ist krank.|Doamna Berger e bolnavă.
?Was sollen die Teilnehmer mitbringen?|Ce trebuie să aducă participanții?|das Arbeitsbuch|ein Wörterbuch|Geld
@a1s1-h|Gespräch|Am Fahrkartenschalter
Kunde: Guten Tag. Eine Fahrkarte nach Köln, bitte.
Verkäuferin: Einfach oder hin und zurück?
Kunde: Hin und zurück. Wann fährt der nächste Zug?
Verkäuferin: Um zehn Uhr fünfzehn, von Gleis sieben.
Kunde: Gut. Und was kostet das?
Verkäuferin: Zweiundvierzig Euro.
Kunde: Kann ich mit Karte bezahlen?
Verkäuferin: Ja, natürlich.
=
Clientul: Bună ziua. Un bilet spre Köln, vă rog.
Vânzătoarea: Dus sau dus-întors?
Clientul: Dus-întors. Când pleacă următorul tren?
Vânzătoarea: La zece și cincisprezece, de la linia șapte.
Clientul: Bine. Și cât costă?
Vânzătoarea: Patruzeci și doi de euro.
Clientul: Pot plăti cu cardul?
Vânzătoarea: Da, desigur.
?Von welchem Gleis fährt der Zug?|De la ce linie pleacă trenul?|von Gleis 7|von Gleis 10|von Gleis 15
?Was kostet die Fahrkarte?|Cât costă biletul?|42 Euro|24 Euro|40 Euro
-Der Kunde bezahlt bar.|Clientul plătește cash.
@a1s2-l|E-Mail|Neue Wohnung
Hallo Ben,
ich habe endlich eine neue Wohnung! Sie ist klein, aber hell. Sie hat zwei Zimmer, eine Küche und einen Balkon. Die Miete ist 650 Euro. Am Samstag ziehe ich um. Hast du Zeit? Ich brauche Hilfe mit dem Sofa und dem Schrank. Danach gibt es Pizza für alle!
Viele Grüße
Nina
=
Bună, Ben,
am în sfârșit o locuință nouă! E mică, dar luminoasă. Are două camere, o bucătărie și un balcon. Chiria e 650 de euro. Sâmbătă mă mut. Ai timp? Am nevoie de ajutor la canapea și la dulap. După aceea e pizza pentru toți!
Cu drag,
Nina
+Die Wohnung hat einen Balkon.|Locuința are balcon.
-Die Wohnung ist sehr groß.|Locuința e foarte mare.
?Was macht Nina am Samstag?|Ce face Nina sâmbătă?|Sie zieht um.|Sie kocht Pizza.|Sie kauft ein Sofa.
?Was möchte Nina von Ben?|Ce vrea Nina de la Ben?|Hilfe|Geld|einen Schrank
@a1s2-l|Anzeige|Fahrrad zu verkaufen
Verkaufe Damenfahrrad, blau, drei Jahre alt, fährt sehr gut. Das Licht ist neu. Preis: 90 Euro. Ein Fahrradkorb ist auch dabei. Das Fahrrad steht in Bonn. Bitte nur abends nach 18 Uhr anrufen: 0228 55 41 03.
=
Vând bicicletă de damă, albastră, veche de trei ani, merge foarte bine. Lumina e nouă. Preț: 90 de euro. Include și un coș. Bicicleta e în Bonn. Vă rog sunați doar seara după ora 18: 0228 55 41 03.
-Das Fahrrad ist neu.|Bicicleta e nouă.
?Was kostet das Fahrrad?|Cât costă bicicleta?|90 Euro|55 Euro|18 Euro
?Wann kann man anrufen?|Când se poate suna?|am Abend|am Morgen|am Mittag
+Es gibt auch einen Korb.|Există și un coș.
@a1s2-l|Schild|Im Schwimmbad
Städtisches Schwimmbad
Erwachsene: 5 Euro, Kinder bis 12 Jahre: 2,50 Euro
Mittwoch ist Familientag: Kinder schwimmen kostenlos!
Bitte duschen Sie vor dem Schwimmen. Essen und Trinken nur im Café. Hunde sind nicht erlaubt.
=
Bazinul municipal
Adulți: 5 euro, copii până la 12 ani: 2,50 euro
Miercuri e ziua familiei: copiii înoată gratuit!
Vă rugăm să faceți duș înainte de înot. Mâncarea și băutura doar la cafenea. Câinii nu sunt permiși.
?Was bezahlen Kinder am Mittwoch?|Cât plătesc copiii miercurea?|nichts|2,50 Euro|5 Euro
-Man darf neben dem Wasser essen.|Se poate mânca lângă apă.
+Hunde dürfen nicht ins Schwimmbad.|Câinii nu au voie în bazin.
?Was soll man vor dem Schwimmen machen?|Ce trebuie făcut înainte de înot?|duschen|essen|warten
@a1s2-h|Gespräch|Im Café
Kellner: Guten Tag! Was möchten Sie?
Gast: Einen Tee mit Zitrone, bitte. Haben Sie auch Kuchen?
Kellner: Ja, wir haben Apfelkuchen und Käsekuchen.
Gast: Dann nehme ich den Apfelkuchen, aber ohne Sahne.
Kellner: Gern. Sonst noch etwas?
Gast: Nein, danke. Wo ist bitte die Toilette?
Kellner: Dort hinten links.
=
Chelnerul: Bună ziua! Ce doriți?
Clientul: Un ceai cu lămâie, vă rog. Aveți și prăjitură?
Chelnerul: Da, avem plăcintă cu mere și cheesecake.
Clientul: Atunci iau plăcinta cu mere, dar fără frișcă.
Chelnerul: Cu plăcere. Mai doriți ceva?
Clientul: Nu, mulțumesc. Unde e toaleta, vă rog?
Chelnerul: Acolo în spate, la stânga.
?Was trinkt der Gast?|Ce bea clientul?|Tee|Kaffee|Wasser
?Welchen Kuchen nimmt der Gast?|Ce prăjitură ia clientul?|Apfelkuchen|Käsekuchen|keinen
-Der Gast möchte Sahne.|Clientul vrea frișcă.
@a1s2-h|Durchsage|Am Bahnhof
Achtung am Gleis vier! Der Zug nach Hamburg, Abfahrt vierzehn Uhr zehn, hat heute zwanzig Minuten Verspätung. Der Zug fährt heute von Gleis neun. Wir bitten um Entschuldigung.
=
Atenție la linia patru! Trenul spre Hamburg, plecare la 14:10, are azi douăzeci de minute întârziere. Trenul pleacă azi de la linia nouă. Ne cerem scuze.
?Wohin fährt der Zug?|Unde merge trenul?|nach Hamburg|nach Homburg|nach Hannover
?Wie viele Minuten Verspätung hat der Zug?|Câte minute întârziere are trenul?|20|10|14
-Der Zug fährt heute von Gleis 4.|Trenul pleacă azi de la linia 4.
@a1s2-h|Telefonnachricht|Die Arztpraxis
Guten Tag, Frau Kaya. Hier ist die Praxis Doktor Lehmann. Ihr Termin morgen um neun Uhr geht leider nicht. Können Sie am Freitag um elf Uhr kommen? Bitte bringen Sie Ihre Versichertenkarte mit. Rufen Sie uns bitte heute bis siebzehn Uhr an. Vielen Dank und auf Wiederhören.
=
Bună ziua, doamnă Kaya. Sunt de la cabinetul doctorului Lehmann. Programarea de mâine de la ora nouă din păcate nu e posibilă. Puteți veni vineri la ora unsprezece? Vă rugăm să aduceți cardul de asigurat. Sunați-ne azi până la ora șaptesprezece. Mulțumim și la reauzire.
?Wann ist der neue Termin?|Când e noua programare?|am Freitag um 11 Uhr|morgen um 9 Uhr|am Freitag um 17 Uhr
?Was soll Frau Kaya mitbringen?|Ce trebuie să aducă doamna Kaya?|die Versichertenkarte|Medikamente|den Pass
+Frau Kaya soll heute anrufen.|Doamna Kaya trebuie să sune azi.
`);

add('A2', `
@a2s1-l|E-Mail|Ein verlorener Koffer
Sehr geehrte Damen und Herren,
am 3. Mai bin ich mit dem Zug von Wien nach Salzburg gefahren. Leider habe ich beim Aussteigen meinen Koffer vergessen. Er ist dunkelgrün, mittelgroß und hat einen roten Aufkleber. Im Koffer sind Kleidung und ein Fotoalbum, das für mich sehr wichtig ist. Mein Name steht auf dem Schild am Griff. Haben Sie den Koffer gefunden? Ich kann ihn selbst abholen, am liebsten am Wochenende.
Mit freundlichen Grüßen
Elena Popa
=
Stimate doamne și stimați domni,
pe 3 mai am mers cu trenul de la Viena la Salzburg. Din păcate mi-am uitat valiza când am coborât. E verde-închis, de mărime medie și are un abțibild roșu. În valiză sunt haine și un album foto care e foarte important pentru mine. Numele meu e pe eticheta de la mâner. Ați găsit valiza? O pot ridica eu, cel mai bine în weekend.
Cu stimă,
Elena Popa
?Wo hat Elena den Koffer vergessen?|Unde a uitat Elena valiza?|im Zug|im Hotel|am Flughafen
+Der Koffer hat einen roten Aufkleber.|Valiza are un abțibild roșu.
?Was ist Elena besonders wichtig?|Ce e deosebit de important pentru Elena?|das Fotoalbum|die Kleidung|das Schild
-Die Bahn soll den Koffer nach Hause schicken.|Calea ferată trebuie să trimită valiza acasă.
@a2s1-h|Telefongespräch|Der Tisch im Restaurant
Restaurant: Gasthaus Zur Post, guten Abend.
Anrufer: Guten Abend. Ich möchte für Samstag einen Tisch reservieren, für sechs Personen.
Restaurant: Um wie viel Uhr denn?
Anrufer: Um sieben, wenn es geht.
Restaurant: Um sieben ist leider alles voll. Um halb neun hätte ich noch einen Tisch im Garten.
Anrufer: Das ist etwas spät für die Kinder. Und am Sonntag?
Restaurant: Am Sonntag um sieben ist kein Problem.
Anrufer: Dann nehmen wir den Sonntag.
=
Restaurantul: Gasthaus Zur Post, bună seara.
Apelantul: Bună seara. Aș dori să rezerv o masă pentru sâmbătă, pentru șase persoane.
Restaurantul: La ce oră?
Apelantul: La șapte, dacă se poate.
Restaurantul: La șapte e plin, din păcate. La opt și jumătate aș mai avea o masă în grădină.
Apelantul: E cam târziu pentru copii. Și duminică?
Restaurantul: Duminică la șapte nu e nicio problemă.
Apelantul: Atunci luăm duminica.
?Für wann reserviert der Mann?|Pentru când rezervă bărbatul?|Sonntag um sieben|Samstag um halb neun|Samstag um sieben
?Warum passt halb neun nicht?|De ce nu e bine la opt și jumătate?|Es ist zu spät für die Kinder.|Es ist zu kalt im Garten.|Das Restaurant schließt dann.
+Es kommen sechs Personen.|Vin șase persoane.
@a2s1-h|Telefonnachricht|Die Werkstatt
Guten Tag, Herr Lindner, hier Autohaus Schreiber. Ihr Auto ist fast fertig. Wir haben die Bremsen repariert, aber wir brauchen noch ein neues Licht hinten rechts. Das Teil kommt erst morgen früh. Sie können das Auto also morgen ab vierzehn Uhr abholen. Es kostet insgesamt zweihundertachtzig Euro, das Licht ist schon dabei. Auf Wiederhören!
=
Bună ziua, domnule Lindner, sunt de la Autohaus Schreiber. Mașina dvs. e aproape gata. Am reparat frânele, dar mai avem nevoie de un far nou în spate dreapta. Piesa vine abia mâine dimineață. Puteți deci ridica mașina mâine de la ora 14. Costă în total două sute optzeci de euro, farul e deja inclus. La reauzire!
?Was fehlt noch?|Ce mai lipsește?|ein Licht|die Bremsen|ein Reifen
?Wann kann Herr Lindner das Auto abholen?|Când poate ridica domnul Lindner mașina?|morgen ab 14 Uhr|heute um 14 Uhr|morgen früh
-Das Licht kostet extra.|Farul costă separat.
@a2s2-l|Zeitungstext|Der älteste Bäcker der Stadt
Paul Hoffmann steht jeden Morgen um drei Uhr auf. Das ist für einen Bäcker normal, aber Paul ist 81 Jahre alt. Seine Bäckerei hat er vor zehn Jahren seiner Tochter gegeben. Trotzdem kommt er noch viermal in der Woche und backt das Roggenbrot. „Zu Hause langweile ich mich“, sagt er. Die Kunden kennt er seit vielen Jahren, manche waren schon als Kinder hier. Sein Rezept steht in keinem Buch. Nur seine Enkelin kennt es, denn sie macht gerade eine Ausbildung in der Bäckerei.
=
Paul Hoffmann se trezește în fiecare dimineață la ora trei. Pentru un brutar e normal, dar Paul are 81 de ani. Brutăria i-a dat-o fiicei lui acum zece ani. Totuși mai vine de patru ori pe săptămână și coace pâinea de secară. „Acasă mă plictisesc”, spune el. Pe clienți îi cunoaște de mulți ani, unii veneau aici încă de copii. Rețeta lui nu e în nicio carte. Doar nepoata lui o știe, fiindcă tocmai face ucenicia în brutărie.
?Wem gehört die Bäckerei heute?|A cui e brutăria azi?|der Tochter|der Enkelin|Paul
+Paul arbeitet noch an vier Tagen pro Woche.|Paul mai lucrează patru zile pe săptămână.
-Das Rezept steht in einem alten Buch.|Rețeta e într-o carte veche.
?Warum arbeitet Paul noch?|De ce mai lucrează Paul?|Ihm ist zu Hause langweilig.|Er braucht Geld.|Seine Tochter ist krank.
@a2s2-l|Informationstafel|Im Kaufhaus
Untergeschoss: Lebensmittel, Getränke, Schlüsseldienst
Erdgeschoss: Parfüm, Schmuck, Zeitschriften, Information
1. Stock: Damenmode, Damenschuhe
2. Stock: Herrenmode, Sportkleidung, Koffer
3. Stock: Spielzeug, Babykleidung, Schreibwaren
4. Stock: Haushaltsgeräte, Lampen, Bettwäsche, Restaurant, Toiletten
=
Subsol: alimente, băuturi, chei
Parter: parfumuri, bijuterii, reviste, informații
Etajul 1: modă pentru femei, pantofi de damă
Etajul 2: modă pentru bărbați, îmbrăcăminte sport, valize
Etajul 3: jucării, haine pentru bebeluși, papetărie
Etajul 4: electrocasnice, lămpi, lenjerie de pat, restaurant, toalete
?Sie suchen einen Teddybär. Wohin gehen Sie?|Căutați un ursuleț. Unde mergeți?|in den 3. Stock|in den 1. Stock|ins Untergeschoss
?Sie brauchen eine Kaffeemaschine.|Aveți nevoie de o cafetieră.|4. Stock|Untergeschoss|2. Stock
?Sie fahren in Urlaub und brauchen einen Koffer.|Plecați în concediu și vă trebuie o valiză.|2. Stock|Erdgeschoss|3. Stock
+Im 4. Stock kann man essen.|La etajul 4 se poate mânca.
@a2s2-l|E-Mail|Besuch in Bern
Liebe Judith,
danke für deine Einladung! Ich komme sehr gern nach Bern. Leider muss ich am Freitag bis vier Uhr arbeiten, deshalb nehme ich den Zug um 17.32 Uhr und bin gegen halb zehn bei dir. Du musst mich nicht abholen, ich fahre mit dem Bus. Am Samstag würde ich gern die Altstadt sehen. Sollen wir am Abend zusammen kochen? Ich bringe Käse aus dem Allgäu mit. Am Sonntag muss ich schon mittags zurück, weil mein Bruder Geburtstag hat.
Bis bald!
Carla
=
Dragă Judith,
mulțumesc pentru invitație! Vin cu mare plăcere la Berna. Din păcate vineri trebuie să lucrez până la patru, de aceea iau trenul de la 17:32 și ajung la tine pe la nouă și jumătate. Nu trebuie să mă iei, vin cu autobuzul. Sâmbătă aș vrea să văd orașul vechi. Gătim împreună seara? Aduc brânză din Allgäu. Duminică trebuie să mă întorc deja la prânz, fiindcă fratele meu își serbează ziua.
Pe curând!
Carla
?Wie kommt Carla vom Bahnhof zu Judith?|Cum ajunge Carla de la gară la Judith?|mit dem Bus|zu Fuß|Judith holt sie ab
-Carla kommt am Samstag an.|Carla ajunge sâmbătă.
?Was bringt Carla mit?|Ce aduce Carla?|Käse|Wein|Kuchen
+Ihr Bruder hat am Sonntag Geburtstag.|Fratele ei își serbează ziua duminică.
@a2s2-h|Radio|Veranstaltungen am Wochenende
Und nun unsere Tipps fürs Wochenende. Am Samstag findet im Stadtpark der große Flohmarkt statt, von acht bis sechzehn Uhr. Der Eintritt ist frei. Wer lieber Musik mag: Um zwanzig Uhr spielt die Gruppe „Nordlicht“ in der alten Fabrik, Karten gibt es für zwölf Euro an der Abendkasse. Am Sonntag soll es regnen, deshalb findet das Kinderfest nicht auf dem Marktplatz, sondern in der Sporthalle statt.
=
Și acum sfaturile noastre pentru weekend. Sâmbătă are loc în parcul orașului marele târg de vechituri, între orele 8 și 16. Intrarea e liberă. Cine preferă muzica: la ora 20 cântă grupul „Nordlicht” în vechea fabrică, biletele costă doisprezece euro la casă, seara. Duminică se anunță ploaie, de aceea serbarea copiilor nu are loc în piață, ci în sala de sport.
?Was kostet der Flohmarkt?|Cât costă târgul de vechituri?|nichts|12 Euro|8 Euro
?Wo ist das Konzert?|Unde e concertul?|in der alten Fabrik|im Stadtpark|in der Sporthalle
-Das Kinderfest ist auf dem Marktplatz.|Serbarea copiilor e în piață.
@a2s2-h|Gespräch|Pläne für den Urlaub
Sven: Fahren wir dieses Jahr wieder ans Meer?
Ute: Ach, da waren wir doch schon dreimal. Ich möchte lieber in die Berge.
Sven: Wandern? Mein Knie tut noch weh.
Ute: Dann vielleicht an einen See? Dort können wir schwimmen und Rad fahren.
Sven: Gute Idee. Nehmen wir das Zelt mit?
Ute: Nein, bitte eine Ferienwohnung. Letztes Jahr hat es nur geregnet.
Sven: Einverstanden. Ich schaue heute Abend im Internet.
=
Sven: Mergem anul ăsta din nou la mare?
Ute: Ah, acolo am fost deja de trei ori. Eu aș vrea mai degrabă la munte.
Sven: Drumeții? Încă mă doare genunchiul.
Ute: Atunci poate la un lac? Acolo putem înota și merge cu bicicleta.
Sven: Bună idee. Luăm cortul?
Ute: Nu, te rog, un apartament de vacanță. Anul trecut numai a plouat.
Sven: De acord. Mă uit diseară pe internet.
?Wohin fahren Sven und Ute?|Unde merg Sven și Ute?|an einen See|ans Meer|in die Berge
?Wo wollen sie schlafen?|Unde vor să doarmă?|in einer Ferienwohnung|im Zelt|im Hotel
+Sven hat Probleme mit dem Knie.|Sven are probleme cu genunchiul.
@a2s2-h|Durchsage|Im Museum
Sehr geehrte Besucherinnen und Besucher, unser Museum schließt in dreißig Minuten. Die Garderobe ist noch bis achtzehn Uhr fünfzehn geöffnet. Bitte vergessen Sie Ihre Taschen und Jacken nicht. Der Museumsladen neben dem Eingang hat heute zehn Prozent Rabatt auf alle Kalender. Morgen, am Montag, bleibt das Museum geschlossen.
=
Stimați vizitatori, muzeul nostru se închide în treizeci de minute. Garderoba mai e deschisă până la 18:15. Vă rugăm nu uitați gențile și jachetele. Magazinul muzeului, de lângă intrare, are azi zece la sută reducere la toate calendarele. Mâine, luni, muzeul rămâne închis.
?Was ist heute billiger?|Ce e azi mai ieftin?|die Kalender|die Eintrittskarten|die Taschen
-Das Museum ist morgen geöffnet.|Muzeul e deschis mâine.
?Wo ist der Museumsladen?|Unde e magazinul muzeului?|neben dem Eingang|im ersten Stock|neben der Garderobe
@a2s2-h|Interview|Eine Busfahrerin erzählt
Reporter: Frau Tesfaye, Sie fahren seit fünf Jahren Bus. Wie sind Sie dazu gekommen?
Tesfaye: Ich war früher Verkäuferin, aber ich wollte mehr draußen sein. Dann habe ich eine Anzeige gesehen.
Reporter: War die Ausbildung schwer?
Tesfaye: Die Prüfung war nicht leicht, besonders die Technik. Aber beim zweiten Mal hat es geklappt.
Reporter: Was gefällt Ihnen am besten?
Tesfaye: Die frühen Fahrten. Dann ist die Stadt noch leer. Nicht so schön sind die Staus am Nachmittag.
=
Reporterul: Doamnă Tesfaye, conduceți autobuzul de cinci ani. Cum ați ajuns la asta?
Tesfaye: Înainte eram vânzătoare, dar voiam să fiu mai mult afară. Apoi am văzut un anunț.
Reporterul: A fost grea formarea?
Tesfaye: Examenul n-a fost ușor, mai ales partea tehnică. Dar a doua oară a mers.
Reporterul: Ce vă place cel mai mult?
Tesfaye: Cursele de dimineață. Atunci orașul e încă gol. Mai puțin plăcute sunt ambuteiajele de după-amiază.
?Was war Frau Tesfaye früher von Beruf?|Ce meserie avea înainte doamna Tesfaye?|Verkäuferin|Technikerin|Reporterin
-Sie hat die Prüfung beim ersten Mal bestanden.|A luat examenul din prima.
?Was gefällt ihr am besten?|Ce îi place cel mai mult?|die Fahrten am frühen Morgen|die Staus|die Technik
`);

add('B1', `
@b1s1-l|Forumsbeiträge|Trinkgeld abschaffen?
Miriam: Ich habe jahrelang gekellnert und war auf das Trinkgeld angewiesen, weil der Lohn niedrig war. Trotzdem wäre es mir lieber gewesen, wenn der Chef anständig bezahlt hätte. Dann hätte ich nicht jeden Abend hoffen müssen.
Oskar: In Japan gibt man gar kein Trinkgeld und der Service ist ausgezeichnet. Bei uns weiß man nie genau, wie viel angemessen ist. Das macht mich als Gast unsicher.
Renate: Ich gebe gern etwas, wenn ich zufrieden bin. Es ist ein Zeichen der Dankbarkeit und niemand wird dazu gezwungen. Das sollte man nicht mit Regeln kaputt machen.
=
Miriam: Am lucrat ani de zile ca ospătăriță și depindeam de bacșiș, fiindcă salariul era mic. Totuși aș fi preferat ca șeful să plătească decent. Atunci n-ar fi trebuit să sper în fiecare seară.
Oskar: În Japonia nu se dă deloc bacșiș și serviciul e excelent. La noi nu știi niciodată exact cât e potrivit. Asta mă face nesigur ca client.
Renate: Dau cu plăcere ceva când sunt mulțumită. E un semn de recunoștință și nimeni nu e obligat. Nu ar trebui stricat cu reguli.
?Wer möchte das Trinkgeld behalten?|Cine vrea să păstreze bacșișul?|Renate|Oskar|Miriam
+Miriam hat selbst in der Gastronomie gearbeitet.|Miriam a lucrat ea însăși în gastronomie.
?Was stört Oskar?|Ce îl deranjează pe Oskar?|Man weiß nicht, wie viel man geben soll.|Der Service ist schlecht.|In Japan ist es teuer.
-Miriam war mit ihrem Lohn zufrieden.|Miriam era mulțumită de salariu.
@b1s1-h|Gespräch|Streit um den Garten
Frau Kunze: Herr Yilmaz, gut, dass ich Sie treffe. Ihr Baum wirft so viel Schatten, dass bei mir keine Tomaten mehr wachsen.
Herr Yilmaz: Das tut mir leid, das war mir gar nicht bewusst. Ich wollte ihn sowieso im Herbst schneiden lassen.
Frau Kunze: Im Herbst ist der Sommer vorbei. Ginge es nicht früher?
Herr Yilmaz: Während die Vögel brüten, darf man Bäume nicht stark zurückschneiden. Aber zwei, drei Äste könnte ich am Samstag selbst entfernen.
Frau Kunze: Damit wäre mir schon geholfen. Soll ich Ihnen eine Leiter leihen?
Herr Yilmaz: Die habe ich. Aber gegen ein Glas Tomatensoße hätte ich nichts.
=
Doamna Kunze: Domnule Yilmaz, bine că vă întâlnesc. Copacul dvs. face atâta umbră, încât la mine nu mai cresc roșiile.
Domnul Yilmaz: Îmi pare rău, nici nu mi-am dat seama. Oricum voiam să pun să fie tăiat la toamnă.
Doamna Kunze: La toamnă s-a dus vara. Nu s-ar putea mai devreme?
Domnul Yilmaz: Cât clocesc păsările, nu e voie să tai copacii prea mult. Dar două-trei crengi aș putea îndepărta eu sâmbătă.
Doamna Kunze: M-ar ajuta deja. Să vă împrumut o scară?
Domnul Yilmaz: Am. Dar n-aș zice nu la un borcan de sos de roșii.
?Worüber beschwert sich Frau Kunze?|De ce se plânge doamna Kunze?|über den Schatten|über die Vögel|über den Lärm
?Was macht Herr Yilmaz am Samstag?|Ce face domnul Yilmaz sâmbătă?|Er schneidet einige Äste ab.|Er fällt den Baum.|Er leiht eine Leiter.
-Herr Yilmaz reagiert unfreundlich.|Domnul Yilmaz reacționează neprietenos.
@b1s1-h|Radiodiskussion|Handyverbot in der Schule?
Moderatorin: Heute diskutieren wir über Handys in der Schule. Frau Seidel, Sie leiten eine Realschule und haben sie verboten.
Seidel: Ja, seit zwei Jahren. In den Pausen wird wieder geredet und gespielt. Auch Streit wegen Fotos kommt seltener vor.
Moderatorin: Herr Demir, Sie sind Vater von zwei Kindern. Wie finden Sie das?
Demir: Ich verstehe die Gründe. Allerdings möchte ich meine Tochter erreichen können, wenn der Bus ausfällt.
Seidel: Das Handy darf ja in der Tasche bleiben, nur eben ausgeschaltet. Nach dem Unterricht ist es erlaubt.
Demir: Damit könnte ich leben. Trotzdem sollten Kinder lernen, vernünftig damit umzugehen, statt nur Verbote zu hören.
Seidel: Da stimme ich Ihnen zu. Deshalb haben wir jede Woche eine Stunde Medienkunde.
=
Moderatoarea: Azi discutăm despre telefoane la școală. Doamnă Seidel, conduceți o școală și le-ați interzis.
Seidel: Da, de doi ani. În pauze se vorbește și se joacă din nou. Și certurile din cauza pozelor apar mai rar.
Moderatoarea: Domnule Demir, sunteți tată a doi copii. Ce părere aveți?
Demir: Înțeleg motivele. Totuși vreau să-mi pot contacta fiica dacă nu vine autobuzul.
Seidel: Telefonul poate rămâne în geantă, doar că închis. După ore e permis.
Demir: Cu asta m-aș împăca. Totuși copiii ar trebui să învețe să-l folosească rațional, nu doar să audă interdicții.
Seidel: Aici sunt de acord. De aceea avem în fiecare săptămână o oră de educație media.
?Was hat sich in Frau Seidels Schule verändert?|Ce s-a schimbat în școala doamnei Seidel?|Die Kinder reden in den Pausen wieder mehr.|Es gibt mehr Streit.|Die Noten sind schlechter.
?Warum soll Herrn Demirs Tochter ein Handy dabeihaben?|De ce să aibă fiica domnului Demir telefonul la ea?|damit er sie erreichen kann|damit sie Fotos macht|damit sie nicht langweilig ist
-Die Handys müssen zu Hause bleiben.|Telefoanele trebuie să rămână acasă.
+Es gibt Unterricht zum Thema Medien.|Există ore despre media.
@b1s2-l|Blog|Ein Monat ohne Zucker
Vier Wochen lang habe ich auf Zucker verzichtet, und ich kann euch sagen: Die erste Woche war furchtbar. Ich hatte Kopfschmerzen und war schlecht gelaunt. Das Schwierigste war aber nicht die Schokolade, sondern der versteckte Zucker. Wer hätte gedacht, dass er auch in Brot, Wurst und Salatsoße steckt? Deshalb habe ich angefangen, fast alles selbst zu kochen. Ab der dritten Woche wurde es leichter und ich konnte plötzlich besser schlafen. Außerdem schmeckt mir Obst jetzt viel süßer als vorher. Werde ich weitermachen? Nicht ganz so streng. Am Wochenende gibt es wieder Kuchen, aber unter der Woche bleibe ich dabei.
=
Patru săptămâni am renunțat la zahăr și vă pot spune: prima săptămână a fost îngrozitoare. Am avut dureri de cap și eram prost dispusă. Cel mai greu n-a fost însă cu ciocolata, ci cu zahărul ascuns. Cine s-ar fi gândit că se găsește și în pâine, mezeluri și dressing? De aceea am început să gătesc aproape totul singură. Din a treia săptămână a devenit mai ușor și deodată am putut dormi mai bine. În plus, fructele mi se par acum mult mai dulci decât înainte. Voi continua? Nu chiar atât de strict. În weekend e din nou prăjitură, dar în timpul săptămânii rămân la asta.
?Was fand die Autorin am schwierigsten?|Ce i s-a părut cel mai greu autoarei?|den versteckten Zucker|den Verzicht auf Schokolade|das Kochen
+Nach einiger Zeit schlief sie besser.|După un timp a dormit mai bine.
-Sie will nie wieder Kuchen essen.|Nu mai vrea niciodată să mănânce prăjitură.
?Wie war die erste Woche?|Cum a fost prima săptămână?|sehr unangenehm|überraschend leicht|langweilig
@b1s2-l|Zeitungsartikel|Repair-Café feiert Geburtstag
Vor fünf Jahren hat Ingenieur Rolf Brandt im Gemeindehaus einen Tisch, drei Stühle und einen Werkzeugkasten aufgestellt. Inzwischen helfen jeden ersten Samstag im Monat 25 Freiwillige beim Reparieren. Gebracht wird alles, was nicht mehr funktioniert: Toaster, Lampen, Jacken mit kaputtem Reißverschluss. Etwa zwei Drittel der Gegenstände können gerettet werden. Die Reparatur kostet nichts, Spenden sind aber willkommen, denn davon werden Ersatzteile gekauft. „Wir sind kein kostenloser Kundendienst“, betont Brandt. „Die Besucher sollen mitmachen und etwas lernen.“ Für das nächste Jahr plant die Gruppe einen Kurs, in dem Jugendliche lernen, ihre Fahrräder selbst zu reparieren.
=
Acum cinci ani, inginerul Rolf Brandt a pus în casa comunității o masă, trei scaune și o trusă de scule. Între timp, în fiecare primă sâmbătă din lună 25 de voluntari ajută la reparat. Se aduce tot ce nu mai funcționează: prăjitoare de pâine, lămpi, jachete cu fermoar stricat. Cam două treimi dintre obiecte pot fi salvate. Reparația nu costă nimic, dar donațiile sunt binevenite, căci din ele se cumpără piese. „Nu suntem un service gratuit”, subliniază Brandt. „Vizitatorii trebuie să participe și să învețe ceva.” Pentru anul viitor grupul plănuiește un curs în care tinerii învață să-și repare singuri bicicletele.
?Wie oft findet das Repair-Café statt?|Cât de des are loc Repair-Café?|einmal im Monat|jeden Samstag|einmal im Jahr
-Alle Gegenstände können repariert werden.|Toate obiectele pot fi reparate.
?Wofür werden Spenden verwendet?|La ce se folosesc donațiile?|für Ersatzteile|für die Miete|für Löhne
+Besucher sollen beim Reparieren helfen.|Vizitatorii trebuie să ajute la reparat.
@b1s2-l|Anzeigen|Freizeit in der Stadt
Kochstudio Lena: Italienisch kochen für Anfänger. Zwei Abende, 60 Euro, Zutaten inklusive. Anmeldung bis Montag nötig.
Lauftreff am Fluss: Jeden Mittwoch um 18.30 Uhr, kostenlos, für jedes Tempo. Einfach vorbeikommen!
Chor Klangfarbe: Wir suchen vor allem Männerstimmen. Notenkenntnisse sind nicht notwendig. Probe donnerstags, Monatsbeitrag 10 Euro.
Tierheim Sonnental: Sie mögen Hunde, können aber keinen halten? Gehen Sie mit unseren Hunden spazieren! Mindestalter 18 Jahre.
=
Studioul de gătit Lena: bucătărie italiană pentru începători. Două seri, 60 de euro, ingrediente incluse. Înscriere necesară până luni.
Întâlnire de alergare la râu: în fiecare miercuri la 18:30, gratuit, pentru orice ritm. Veniți pur și simplu!
Corul Klangfarbe: căutăm mai ales voci bărbătești. Nu e nevoie să cunoașteți notele. Repetiții joia, cotizație lunară 10 euro.
Adăpostul Sonnental: vă plac câinii, dar nu puteți ține unul? Ieșiți la plimbare cu câinii noștri! Vârsta minimă 18 ani.
?Jan möchte Sport machen, aber nichts bezahlen.|Jan vrea să facă sport, dar să nu plătească nimic.|Lauftreff|Kochstudio|Chor
?Für welches Angebot muss man sich anmelden?|Pentru ce ofertă e nevoie de înscriere?|für das Kochstudio|für den Lauftreff|für das Tierheim
-Im Chor muss man Noten lesen können.|La cor trebuie să știi să citești notele.
?Paula ist 16. Welches Angebot ist für sie nicht möglich?|Paula are 16 ani. Ce ofertă nu e posibilă pentru ea?|Tierheim|Lauftreff|Chor
@b1s2-h|Ansage|Im Zug
Meine Damen und Herren, wegen einer Störung an den Signalen hält unser Zug heute nicht in Göttingen. Reisende nach Göttingen steigen bitte in Hannover um. Dort steht am Gleis elf ein Ersatzzug für Sie bereit. Ihre Fahrkarte bleibt gültig. Das Bordrestaurant ist leider geschlossen, am Platz erhalten Sie jedoch kostenlos Wasser.
=
Doamnelor și domnilor, din cauza unei defecțiuni la semnale trenul nostru nu oprește azi la Göttingen. Călătorii spre Göttingen sunt rugați să schimbe la Hanovra. Acolo vă așteaptă la linia unsprezece un tren de înlocuire. Biletul rămâne valabil. Restaurantul e din păcate închis, dar la loc primiți gratuit apă.
?Warum hält der Zug nicht in Göttingen?|De ce nu oprește trenul la Göttingen?|wegen einer technischen Störung|wegen des Wetters|wegen einer Baustelle
-Man muss eine neue Fahrkarte kaufen.|Trebuie cumpărat un bilet nou.
?Was bekommen die Reisenden kostenlos?|Ce primesc gratuit călătorii?|Wasser|Essen|Zeitungen
@b1s2-h|Vortrag|Führung durch die Glasfabrik
Herzlich willkommen in unserer Glasfabrik! Bevor wir beginnen, noch ein paar Hinweise. In der Halle ist es sehr heiß, etwa vierzig Grad, ziehen Sie also ruhig Ihre Jacken aus. Fotografieren dürfen Sie überall, nur bitte ohne Blitz, weil er die Arbeiter stört. Wir schauen uns zuerst den Ofen an, danach können Sie zusehen, wie eine Vase entsteht. Zum Schluss darf jeder, der möchte, selbst eine Glaskugel blasen. Die Führung dauert ungefähr eine Stunde. Im Laden erhalten Sie mit Ihrer Eintrittskarte zehn Prozent Rabatt.
=
Bun venit în fabrica noastră de sticlă! Înainte să începem, câteva indicații. În hală e foarte cald, circa patruzeci de grade, deci scoateți-vă liniștiți jachetele. Aveți voie să fotografiați peste tot, dar vă rog fără bliț, fiindcă îi deranjează pe muncitori. Ne uităm întâi la cuptor, apoi puteți vedea cum ia naștere o vază. La final, oricine dorește poate sufla singur un glob de sticlă. Turul durează aproximativ o oră. În magazin primiți zece la sută reducere cu biletul de intrare.
?Was ist beim Fotografieren verboten?|Ce e interzis la fotografiat?|der Blitz|das Stativ|Fotos vom Ofen
?Was dürfen die Besucher am Ende machen?|Ce au voie să facă vizitatorii la final?|eine Glaskugel blasen|eine Vase mitnehmen|den Ofen anmachen
-In der Halle ist es kalt.|În hală e frig.
+Mit der Eintrittskarte ist der Einkauf billiger.|Cu biletul, cumpărăturile sunt mai ieftine.
@b1s2-h|Gespräch|Wiedersehen in der U-Bahn
Anja: Marek? Das gibt es doch nicht! Wie lange ist das her?
Marek: Mindestens acht Jahre. Wohnst du nicht mehr in Kiel?
Anja: Doch, ich bin nur für eine Fortbildung hier. Und du? Bist du immer noch Lehrer?
Marek: Nein, ich habe vor drei Jahren aufgehört und eine kleine Schreinerei übernommen. Ich verdiene weniger, aber ich schlafe besser.
Anja: Das klingt toll. Hast du heute Abend Zeit?
Marek: Heute leider nicht, meine Frau hat Nachtdienst und ich bin bei den Kindern. Aber komm doch morgen zum Essen!
Anja: Sehr gern. Ich muss allerdings um zehn im Hotel sein, mein Zug fährt sehr früh.
=
Anja: Marek? Nu se poate! Cât timp a trecut?
Marek: Cel puțin opt ani. Nu mai locuiești în Kiel?
Anja: Ba da, sunt aici doar pentru un curs de perfecționare. Și tu? Mai ești profesor?
Marek: Nu, am renunțat acum trei ani și am preluat un mic atelier de tâmplărie. Câștig mai puțin, dar dorm mai bine.
Anja: Sună grozav. Ai timp diseară?
Marek: Azi din păcate nu, soția mea e de gardă noaptea și stau cu copiii. Dar vino mâine la masă!
Anja: Cu mare drag. Trebuie însă să fiu la zece la hotel, trenul meu pleacă foarte devreme.
?Was macht Marek heute beruflich?|Ce lucrează azi Marek?|Er ist Schreiner.|Er ist Lehrer.|Er arbeitet im Hotel.
-Anja wohnt nicht mehr in Kiel.|Anja nu mai locuiește în Kiel.
?Warum hat Marek heute keine Zeit?|De ce nu are Marek timp azi?|Er passt auf die Kinder auf.|Er hat Nachtdienst.|Er muss verreisen.
+Sie treffen sich morgen.|Se întâlnesc mâine.
@b1s2-h|Radiodiskussion|Sollen Geschäfte sonntags öffnen?
Moderator: Sonntags einkaufen, ja oder nein? Frau Lorenz, Sie haben ein Modegeschäft.
Lorenz: Ich bin dafür. Online kann man rund um die Uhr bestellen. Wenn wir geschlossen haben, verlieren wir Kunden.
Moderator: Herr Wirth, Sie arbeiten im Verkauf und sehen das anders.
Wirth: Der Sonntag ist der einzige Tag, an dem meine ganze Familie frei hat. Außerdem kaufen die Leute nicht mehr, sondern nur an einem anderen Tag.
Lorenz: Man könnte es freiwillig machen und besser bezahlen.
Wirth: Freiwillig klingt gut, aber wer sagt schon Nein zu seiner Chefin?
Moderator: Wäre ein Sonntag im Monat ein Kompromiss?
Lorenz: Für mich wäre das ein Anfang.
Wirth: Darüber könnte man reden.
=
Moderatorul: Cumpărături duminica, da sau nu? Doamnă Lorenz, aveți un magazin de modă.
Lorenz: Eu sunt pentru. Online poți comanda non-stop. Dacă suntem închiși, pierdem clienți.
Moderatorul: Domnule Wirth, lucrați în vânzări și vedeți altfel lucrurile.
Wirth: Duminica e singura zi în care toată familia mea e liberă. În plus, oamenii nu cumpără mai mult, ci doar în altă zi.
Lorenz: S-ar putea face voluntar și plătit mai bine.
Wirth: Voluntar sună bine, dar cine îi spune nu șefei?
Moderatorul: Ar fi o duminică pe lună un compromis?
Lorenz: Pentru mine ar fi un început.
Wirth: Despre asta s-ar putea vorbi.
?Warum ist Frau Lorenz dafür?|De ce e doamna Lorenz pentru?|wegen der Online-Konkurrenz|wegen ihrer Familie|wegen der Touristen
?Was ist Herrn Wirth wichtig?|Ce e important pentru domnul Wirth?|gemeinsame Zeit mit der Familie|ein höherer Umsatz|der Online-Handel
-Herr Wirth glaubt, dass die Leute dann mehr kaufen.|Domnul Wirth crede că oamenii ar cumpăra atunci mai mult.
+Ein Kompromiss scheint möglich.|Un compromis pare posibil.
`);

add('B2', `
@b2s1-l|Zeitungsartikel|Wenn Hausärzte fehlen
In vielen ländlichen Regionen findet sich für ausscheidende Hausärzte kein Nachfolger. Die Gründe sind bekannt: lange Arbeitstage, viel Bürokratie und die Sorge junger Mediziner, dass der Partner auf dem Land keine Stelle findet. Einige Gemeinden gehen deshalb ungewöhnliche Wege. Im Odenwald etwa hat eine Kommune selbst ein Versorgungszentrum gegründet und stellt Ärztinnen und Ärzte an. Sie müssen kein unternehmerisches Risiko tragen und können in Teilzeit arbeiten. Anderswo rollt eine mobile Praxis von Dorf zu Dorf. Fachleute begrüßen solche Projekte, warnen aber davor, sie als Lösung für alles zu betrachten. Solange zu wenige Studienplätze angeboten würden, verschiebe man den Mangel lediglich von einer Region in die andere.
=
În multe regiuni rurale nu se găsește urmaș pentru medicii de familie care se retrag. Motivele sunt cunoscute: zile lungi de lucru, multă birocrație și teama tinerilor medici că partenerul nu găsește de lucru la țară. De aceea unele comune aleg căi neobișnuite. În Odenwald, de pildă, o comună a înființat ea însăși un centru medical și angajează medici. Aceștia nu trebuie să-și asume riscul antreprenorial și pot lucra cu jumătate de normă. În altă parte, un cabinet mobil merge din sat în sat. Specialiștii salută astfel de proiecte, dar avertizează să nu fie privite ca soluție la toate. Cât timp se oferă prea puține locuri la facultate, lipsa e doar mutată dintr-o regiune în alta.
?Was ist das Besondere am Projekt im Odenwald?|Ce e deosebit la proiectul din Odenwald?|Die Gemeinde ist selbst Arbeitgeber.|Die Ärzte fahren durch die Dörfer.|Die Behandlung ist kostenlos.
+Manche Ärzte sorgen sich um die Arbeit ihres Partners.|Unii medici își fac griji pentru locul de muncă al partenerului.
-Fachleute lehnen die Projekte ab.|Specialiștii resping proiectele.
?Was halten Fachleute für nötig?|Ce consideră necesar specialiștii?|mehr Studienplätze|höhere Preise|weniger Teilzeit
@b2s1-h|Interview|Ein Jahr auf Weltreise mit Kindern
Moderatorin: Herr Falk, Sie sind mit zwei schulpflichtigen Kindern ein Jahr um die Welt gereist. Durften Sie das überhaupt?
Falk: Nicht ohne Weiteres. In Deutschland gilt Schulpflicht, wir mussten eine Beurlaubung beantragen und Lernpläne vorlegen.
Moderatorin: Und haben die Kinder tatsächlich gelernt?
Falk: Anfangs jeden Vormittag. Später haben wir gemerkt, dass sie unterwegs mehr mitnehmen als am Klapptisch. Mathematik haben wir allerdings nie ausfallen lassen.
Moderatorin: Was war die größte Herausforderung?
Falk: Nicht das Geld, wie alle vermuten, sondern dass man nie allein ist. Vier Personen in einem Bus, da braucht man klare Absprachen.
Moderatorin: Wie war die Rückkehr?
Falk: Schwieriger als der Aufbruch. Meine Tochter hat sich schnell eingelebt, ich selbst habe Monate gebraucht.
=
Moderatoarea: Domnule Falk, ați călătorit un an în jurul lumii cu doi copii de vârstă școlară. Aveați voie?
Falk: Nu fără formalități. În Germania școala e obligatorie, a trebuit să cerem o învoire și să prezentăm planuri de învățare.
Moderatoarea: Și copiii chiar au învățat?
Falk: La început în fiecare dimineață. Mai târziu am observat că pe drum rețin mai mult decât la masa pliantă. La matematică însă n-am renunțat niciodată.
Moderatoarea: Care a fost cea mai mare provocare?
Falk: Nu banii, cum presupun toți, ci faptul că nu ești niciodată singur. Patru persoane într-o dubă, ai nevoie de înțelegeri clare.
Moderatoarea: Cum a fost întoarcerea?
Falk: Mai grea decât plecarea. Fiica mea s-a readaptat repede, eu am avut nevoie de luni.
?Was musste die Familie vor der Reise tun?|Ce a trebuit să facă familia înainte de călătorie?|eine Beurlaubung beantragen|die Kinder abmelden|ein Haus verkaufen
?Was war am schwierigsten?|Ce a fost cel mai greu?|die fehlende Privatsphäre|das Geld|die Sprachen
-Mathematik wurde unterwegs nicht gelernt.|Matematica nu s-a învățat pe drum.
+Herrn Falk fiel die Rückkehr schwer.|Domnului Falk i-a fost grea întoarcerea.
@b2s1-h|Vortrag|Warum Städte wärmer sind
Vielleicht haben Sie es im Sommer selbst erlebt: Sie fahren abends aus der Stadt hinaus, und plötzlich ist es deutlich kühler. In klaren Nächten kann der Unterschied bis zu zehn Grad betragen. Fachleute sprechen von einer Wärmeinsel. Verantwortlich dafür sind vor allem drei Faktoren. Erstens speichern Beton und Asphalt tagsüber Wärme und geben sie nachts wieder ab. Zweitens fehlt Grün, denn Pflanzen kühlen, indem sie Wasser verdunsten. Und drittens verhindern hohe Gebäude, dass frische Luft hineinströmt. Was lässt sich dagegen unternehmen? Klimaanlagen sind keine gute Antwort, da sie die Wärme bloß nach draußen befördern. Sinnvoller sind helle Dächer, mehr Bäume und frei gehaltene Luftschneisen.
=
Poate ați trăit chiar dvs. asta vara: seara ieșiți din oraș cu mașina și deodată e mult mai răcoare. În nopțile senine diferența poate ajunge la zece grade. Specialiștii vorbesc despre o insulă de căldură. Răspunzători sunt mai ales trei factori. În primul rând, betonul și asfaltul acumulează căldură ziua și o eliberează noaptea. În al doilea rând, lipsește verdeața, căci plantele răcoresc evaporând apă. Iar în al treilea rând, clădirile înalte împiedică aerul proaspăt să pătrundă. Ce se poate face? Aparatele de aer condiționat nu sunt un răspuns bun, fiindcă doar trimit căldura afară. Mai utile sunt acoperișurile deschise la culoare, mai mulți copaci și culoare de aer păstrate libere.
?Was machen Beton und Asphalt?|Ce fac betonul și asfaltul?|Sie speichern Wärme.|Sie verdunsten Wasser.|Sie lassen Luft durch.
-Der Redner empfiehlt Klimaanlagen.|Vorbitorul recomandă aparate de aer condiționat.
?Wie kühlen Pflanzen die Luft?|Cum răcoresc plantele aerul?|durch Verdunstung|durch Schatten allein|durch Sauerstoff
+Der Unterschied kann bis zu zehn Grad betragen.|Diferența poate ajunge la zece grade.
@b2s2-l|Reportage|Nachts im Schlaflabor
Um 22 Uhr klebt eine Assistentin Henrik W. zwanzig Elektroden an Kopf und Beine. Seit Jahren fühlt sich der 46-jährige Lastwagenfahrer tagsüber erschöpft, zweimal wäre er am Steuer beinahe eingeschlafen. Im Schlaflabor wird aufgezeichnet, wie er atmet, wie sein Herz schlägt und in welcher Schlafphase er sich befindet. Am Morgen liegt das Ergebnis vor: Henriks Atmung setzt bis zu vierzigmal pro Stunde aus. Er selbst hat davon nichts bemerkt, wohl aber seine Frau, die ihn schließlich zu der Untersuchung gedrängt hat. Behandelt wird die sogenannte Schlafapnoe meist mit einer Atemmaske. Viele Patienten empfinden sie zunächst als lästig, doch wer durchhält, berichtet häufig schon nach wenigen Tagen von einem ganz neuen Lebensgefühl.
=
La ora 22 o asistentă îi lipește lui Henrik W. douăzeci de electrozi pe cap și picioare. De ani de zile, șoferul de camion de 46 de ani se simte epuizat ziua, de două ori era să adoarmă la volan. În laboratorul de somn se înregistrează cum respiră, cum îi bate inima și în ce fază de somn se află. Dimineața rezultatul e gata: respirația lui Henrik se oprește de până la patruzeci de ori pe oră. El însuși n-a observat nimic, însă soția lui da, și ea l-a împins în cele din urmă la această investigație. Așa-numita apnee în somn se tratează de obicei cu o mască de respirat. Mulți pacienți o percep la început ca supărătoare, dar cine rezistă povestește adesea după câteva zile despre o stare cu totul nouă.
?Warum ist Henriks Problem gefährlich?|De ce e periculoasă problema lui Henrik?|Er fährt beruflich Lkw.|Er schläft zu lange.|Er nimmt Medikamente.
-Henrik hat die Atempausen selbst bemerkt.|Henrik a observat singur pauzele de respirație.
?Wer hat ihn zur Untersuchung gedrängt?|Cine l-a împins la investigație?|seine Frau|sein Chef|eine Assistentin
+Die Maske stört viele Patienten am Anfang.|Masca îi deranjează la început pe mulți pacienți.
@b2s2-l|Kommentar|Bewertungen, denen niemand traut
Ob Restaurant, Zahnarzt oder Toaster: Kaum jemand trifft heute noch eine Entscheidung, ohne vorher Sterne zu zählen. Dabei wissen wir längst, dass ein beträchtlicher Teil der Bewertungen gekauft oder zumindest geschönt ist. Warum lesen wir sie trotzdem? Vermutlich, weil sie uns das unangenehme Gefühl nehmen, allein verantwortlich zu sein. War das Essen schlecht, haben sich eben tausend andere geirrt. Auch ehrliche Bewertungen verzerren das Bild, denn es schreiben vor allem Begeisterte und Verärgerte; die zufriedene Mitte schweigt. Mein Vorschlag: Lesen Sie die Drei-Sterne-Kommentare. Dort steht meist, was wirklich los ist. Oder, noch kühner, fragen Sie einen Menschen, den Sie kennen.
=
Fie restaurant, dentist sau prăjitor de pâine: aproape nimeni nu mai ia azi o decizie fără să numere înainte stelele. Și totuși știm de mult că o parte considerabilă a recenziilor e cumpărată sau măcar cosmetizată. De ce le citim totuși? Probabil pentru că ne scapă de senzația neplăcută de a fi singurii responsabili. Dacă mâncarea a fost proastă, s-au înșelat alți o mie. Și recenziile sincere deformează imaginea, căci scriu mai ales entuziaștii și supărații; mijlocul mulțumit tace. Propunerea mea: citiți comentariile de trei stele. Acolo scrie de obicei ce se întâmplă de fapt. Sau, și mai îndrăzneț, întrebați un om pe care îl cunoașteți.
?Warum lesen wir laut Autor Bewertungen?|De ce citim recenzii, după autor?|um weniger Verantwortung zu spüren|um Geld zu sparen|um andere zu ärgern
+Zufriedene Kunden schreiben selten.|Clienții mulțumiți scriu rar.
-Der Autor empfiehlt, nur Fünf-Sterne-Kommentare zu lesen.|Autorul recomandă să citim doar comentariile de cinci stele.
?Welchen Ton hat der Text?|Ce ton are textul?|kritisch und humorvoll|streng wissenschaftlich|traurig
@b2s2-l|Vertragsinformation|Kündigung des Fitnessvertrags
Der Vertrag wird für eine Laufzeit von zwölf Monaten geschlossen. Wird er nicht spätestens einen Monat vor Ablauf gekündigt, verlängert er sich auf unbestimmte Zeit und kann dann jederzeit mit einer Frist von einem Monat beendet werden. Die Kündigung bedarf der Textform, eine E-Mail genügt. Bei einem Umzug besteht kein automatisches Sonderkündigungsrecht. Im Krankheitsfall kann der Vertrag gegen Vorlage eines ärztlichen Attests für die Dauer der Erkrankung ruhen; Beiträge fallen in diesem Zeitraum nicht an. Preiserhöhungen teilen wir Ihnen mindestens sechs Wochen im Voraus mit. In diesem Fall können Sie den Vertrag zum Zeitpunkt der Erhöhung kündigen.
=
Contractul se încheie pe o durată de douăsprezece luni. Dacă nu e reziliat cu cel puțin o lună înainte de expirare, se prelungește pe durată nedeterminată și poate fi încheiat oricând cu un preaviz de o lună. Rezilierea trebuie făcută în scris, un e-mail e suficient. La mutare nu există drept automat de reziliere specială. În caz de boală, contractul poate fi suspendat pe durata bolii, pe baza unui certificat medical; în această perioadă nu se plătesc cotizații. Majorările de preț vă sunt comunicate cu cel puțin șase săptămâni înainte. În acest caz puteți rezilia contractul la data majorării.
?Wie kann man kündigen?|Cum se poate rezilia?|per E-Mail|nur persönlich|telefonisch
-Wer umzieht, darf den Vertrag sofort beenden.|Cine se mută poate rezilia imediat.
?Was passiert bei längerer Krankheit?|Ce se întâmplă la o boală mai lungă?|Man zahlt vorübergehend nichts.|Der Vertrag endet.|Man bekommt Geld zurück.
+Bei einer Preiserhöhung darf man kündigen.|La o majorare de preț se poate rezilia.
@b2s2-h|Radiobeitrag|Die Rückkehr der Nachtzüge
Vor zehn Jahren galten Nachtzüge als Auslaufmodell. Die Deutsche Bahn stellte ihr Angebot damals sogar vollständig ein. Inzwischen sind viele Verbindungen auf Wochen ausgebucht. Betrieben werden sie überwiegend von den Österreichischen Bundesbahnen, die einen Teil der alten Wagen übernommen haben. Wer mitfährt, spart eine Hotelnacht und schont das Klima. Billig ist das Vergnügen jedoch nicht: Ein Platz im Schlafwagen kostet mitunter mehr als ein Flug. Das liegt unter anderem daran, dass in einem Schlafwagen wesentlich weniger Menschen Platz finden als in einem Sitzwagen und dass für jeden Kilometer Gebühren anfallen.
=
Acum zece ani, trenurile de noapte erau considerate pe cale de dispariție. Deutsche Bahn și-a oprit atunci complet oferta. Între timp, multe legături sunt rezervate cu săptămâni înainte. Sunt operate în principal de Căile Ferate Austriece, care au preluat o parte din vechile vagoane. Cine călătorește astfel economisește o noapte de hotel și protejează clima. Ieftină nu e însă plăcerea: un loc în vagonul de dormit costă uneori mai mult decât un zbor. Asta și pentru că într-un vagon de dormit încap mult mai puțini oameni decât într-unul cu scaune și pentru că se plătesc taxe pentru fiecare kilometru.
?Wer betreibt die meisten Nachtzüge?|Cine operează cele mai multe trenuri de noapte?|die österreichische Bahn|die Deutsche Bahn|private Airlines
-Nachtzüge sind immer billiger als Flüge.|Trenurile de noapte sunt mereu mai ieftine decât zborurile.
?Warum sind Schlafwagen teuer?|De ce sunt scumpe vagoanele de dormit?|Es passen weniger Menschen hinein.|Das Personal streikt oft.|Sie sind ganz neu.
@b2s2-h|Interview|Eine Gerichtsdolmetscherin
Moderator: Frau Arslan, Sie dolmetschen vor Gericht. Was unterscheidet das von anderen Einsätzen?
Arslan: Ich muss alles wiedergeben, auch Beleidigungen, Pausen und Widersprüche. Glätten ist verboten.
Moderator: Fällt es Ihnen schwer, neutral zu bleiben?
Arslan: Während der Verhandlung nicht, da bin ich vollkommen konzentriert. Schwierig wird es danach auf dem Heimweg.
Moderator: Was tun Sie, wenn Sie etwas nicht verstehen?
Arslan: Nachfragen, und zwar sofort. Aus falschem Stolz zu raten könnte für jemanden Gefängnis bedeuten.
Moderator: Bereiten Sie sich vor?
Arslan: Soweit ich die Akten bekomme, ja. Leider teilt man mir oft nur die Uhrzeit und den Saal mit.
=
Moderatorul: Doamnă Arslan, interpretați la tribunal. Ce diferențiază asta de alte misiuni?
Arslan: Trebuie să redau tot, și jignirile, pauzele, contradicțiile. E interzis să cosmetizezi.
Moderatorul: Vă e greu să rămâneți neutră?
Arslan: În timpul procesului nu, atunci sunt total concentrată. Greu devine după aceea, pe drumul spre casă.
Moderatorul: Ce faceți când nu înțelegeți ceva?
Arslan: Întreb, și anume imediat. A ghici din orgoliu greșit ar putea însemna închisoare pentru cineva.
Moderatorul: Vă pregătiți?
Arslan: În măsura în care primesc dosarele, da. Din păcate mi se comunică adesea doar ora și sala.
?Was ist vor Gericht verboten?|Ce e interzis la tribunal?|Aussagen zu verschönern|nachzufragen|Pausen zu machen
?Wann belastet sie die Arbeit?|Când o apasă munca?|nach der Verhandlung|während der Verhandlung|bei der Vorbereitung
-Sie rät, wenn sie etwas nicht versteht.|Ghicește când nu înțelege ceva.
+Oft bekommt sie vorab zu wenige Informationen.|Adesea primește prea puține informații dinainte.
@b2s2-h|Diskussion|Mehr Tempo-30-Zonen?
Moderatorin: Viele Städte wollen Tempo 30 zur Regel machen. Frau Hartwig, Sie sind Verkehrsforscherin.
Hartwig: Der Bremsweg halbiert sich beinahe, schwere Unfälle nehmen nachweislich ab. Für mich ist die Sache eindeutig.
Moderatorin: Herr Pohl, Sie führen einen Lieferdienst.
Pohl: Vor Schulen bin ich sofort dabei. Auf Hauptstraßen bedeutet es für uns aber längere Touren und damit höhere Kosten.
Hartwig: In der Praxis verlieren Sie pro Kilometer nur wenige Sekunden, weil Sie ohnehin ständig an Ampeln halten.
Pohl: Das mag im Durchschnitt stimmen. Frühmorgens sieht es anders aus.
Moderatorin: Könnten Sie sich eine zeitliche Regelung vorstellen?
Pohl: Tagsüber dreißig, nachts fünfzig? Damit wäre uns geholfen.
Hartwig: Gerade nachts leiden die Anwohner unter dem Lärm. Umgekehrt wäre es sinnvoller.
=
Moderatoarea: Multe orașe vor să facă din 30 km/h regula. Doamnă Hartwig, sunteți cercetătoare în trafic.
Hartwig: Distanța de frânare se reduce aproape la jumătate, accidentele grave scad dovedit. Pentru mine lucrurile sunt clare.
Moderatoarea: Domnule Pohl, conduceți un serviciu de livrări.
Pohl: În fața școlilor sunt imediat de acord. Pe străzile principale însă înseamnă pentru noi trasee mai lungi și deci costuri mai mari.
Hartwig: În practică pierdeți doar câteva secunde pe kilometru, fiindcă oricum opriți mereu la semafoare.
Pohl: În medie o fi adevărat. Dimineața devreme arată altfel.
Moderatoarea: V-ați putea imagina o reglementare pe ore?
Pohl: Ziua treizeci, noaptea cincizeci? Ne-ar ajuta.
Hartwig: Tocmai noaptea suferă locuitorii din cauza zgomotului. Invers ar fi mai logic.
?Womit argumentiert Frau Hartwig?|Cu ce argumentează doamna Hartwig?|mit der Sicherheit|mit den Kosten|mit dem Tourismus
+Herr Pohl ist vor Schulen für Tempo 30.|Domnul Pohl e pentru 30 km/h în fața școlilor.
?Warum lehnt Frau Hartwig 50 km/h in der Nacht ab?|De ce respinge doamna Hartwig 50 km/h noaptea?|wegen des Lärms|wegen der Ampeln|wegen der Schulen
-Am Ende sind sich beide völlig einig.|La final sunt complet de acord.
@b2s2-h|Vortrag|Die Macht der Farben im Supermarkt
Guten Abend. Wussten Sie, dass Fleisch in der Theke oft unter rötlichem Licht liegt? Es wirkt dadurch frischer, als es womöglich ist. Obst und Gemüse stehen fast immer am Eingang. Das ist kein Zufall: Wer zuerst Gesundes in den Wagen legt, gönnt sich später eher Schokolade. Teure Marken finden Sie auf Augenhöhe, preiswerte Produkte müssen Sie suchen, meist ganz unten. Und die Größe der Einkaufswagen hat in den letzten Jahrzehnten deutlich zugenommen, denn ein halb leerer Wagen erzeugt das Gefühl, es fehle noch etwas. Mein Rat ist altmodisch, aber wirksam: Schreiben Sie eine Liste, essen Sie vorher etwas und nehmen Sie einen Korb.
=
Bună seara. Știați că în vitrină carnea stă adesea sub o lumină roșiatică? Pare astfel mai proaspătă decât e, poate, în realitate. Fructele și legumele stau aproape mereu la intrare. Nu e întâmplător: cine pune întâi ceva sănătos în cărucior își permite mai târziu mai ușor ciocolată. Mărcile scumpe le găsiți la nivelul ochilor, produsele ieftine trebuie să le căutați, de obicei jos de tot. Iar mărimea cărucioarelor a crescut mult în ultimele decenii, căci un cărucior pe jumătate gol dă senzația că mai lipsește ceva. Sfatul meu e demodat, dar eficient: faceți o listă, mâncați ceva înainte și luați un coș.
?Warum liegt Obst am Eingang?|De ce sunt fructele la intrare?|Man kauft danach leichter Süßes.|Dort ist es kühler.|Es ist dort billiger.
?Wo stehen die günstigen Produkte meistens?|Unde stau de obicei produsele ieftine?|unten im Regal|auf Augenhöhe|am Eingang
+Große Einkaufswagen verführen zum Kaufen.|Cărucioarele mari te îndeamnă să cumperi.
-Der Redner empfiehlt, hungrig einzukaufen.|Vorbitorul recomandă să mergi flămând la cumpărături.
`);

add('C1', `
@c1s1-l|Feuilleton|Das Verschwinden der Handschrift
Wann haben Sie zuletzt einen längeren Text mit der Hand geschrieben? Wer bei dieser Frage ins Grübeln gerät, ist in guter Gesellschaft. Die Handschrift, jahrhundertelang Ausweis von Bildung, droht zur Liebhaberei zu werden. Kulturpessimisten beklagen den Verlust, Pragmatiker zucken mit den Schultern. Beide machen es sich zu leicht. Untersuchungen legen nahe, dass Studierende, die mit der Hand mitschreiben, Inhalte gründlicher verarbeiten, gerade weil sie langsamer sind und auswählen müssen. Andererseits haben Kinder mit motorischen Schwierigkeiten durch die Tastatur erstmals die Chance, ihre Gedanken flüssig zu Papier zu bringen. Es geht folglich weniger um ein Entweder-oder als um die Frage, welches Werkzeug wozu taugt. Dass man einen Liebesbrief weiterhin mit der Hand schreiben sollte, versteht sich dabei von selbst.
=
Când ați scris ultima dată un text mai lung de mână? Cine cade pe gânduri la această întrebare e în companie bună. Scrisul de mână, secole la rând dovadă de educație, riscă să devină un hobby. Pesimiștii culturali deplâng pierderea, pragmaticii ridică din umeri. Și unii, și alții o iau prea ușor. Studiile sugerează că studenții care iau notițe de mână prelucrează conținuturile mai temeinic, tocmai pentru că sunt mai lenți și trebuie să selecteze. Pe de altă parte, copiii cu dificultăți motorii au datorită tastaturii pentru prima dată șansa de a-și așterne fluent gândurile. E vorba deci mai puțin de un „ori-ori” și mai mult de întrebarea ce unealtă e bună la ce. Că o scrisoare de dragoste ar trebui scrisă în continuare de mână se înțelege de la sine.
?Wie beurteilt der Autor Pessimisten und Pragmatiker?|Cum îi judecă autorul pe pesimiști și pragmatici?|Beide vereinfachen zu stark.|Die Pessimisten haben recht.|Die Pragmatiker haben recht.
?Warum lernt man beim Handschreiben gründlicher?|De ce înveți mai temeinic scriind de mână?|Man muss auswählen.|Man schreibt mehr mit.|Man ist schneller fertig.
-Tastaturen haben laut Text nur Nachteile für Kinder.|Tastaturile au, conform textului, doar dezavantaje pentru copii.
+Der Autor plädiert für den passenden Einsatz beider Mittel.|Autorul pledează pentru folosirea potrivită a ambelor mijloace.
@c1s1-h|Gespräch|Wer bezahlt den Journalismus?
Moderatorin: Herr Ehlers, Ihre Lokalzeitung erscheint seit Januar nur noch digital. Ein Abschied auf Raten?
Ehlers: Im Gegenteil, eine Überlebensstrategie. Druck und Zustellung verschlangen zuletzt mehr als die Hälfte unserer Einnahmen.
Moderatorin: Haben Sie dadurch nicht ältere Leser verloren?
Ehlers: Etliche, das will ich nicht beschönigen. Wir haben allerdings Schulungen angeboten, und fast ein Drittel ist zurückgekehrt.
Moderatorin: Manche fordern staatliche Zuschüsse für die Presse.
Ehlers: Da bin ich zwiegespalten. Wer den Bürgermeister kontrollieren soll, darf nicht von dessen Haushalt abhängen. Denkbar wären steuerliche Erleichterungen, die für alle gleichermaßen gelten.
Moderatorin: Was geschieht dort, wo die Lokalzeitung verschwindet?
Ehlers: Studien aus den USA zufolge sinkt die Wahlbeteiligung, und die Verwaltung wird teurer. Es schaut eben niemand mehr hin.
=
Moderatoarea: Domnule Ehlers, ziarul dvs. local apare din ianuarie doar digital. Un adio în rate?
Ehlers: Dimpotrivă, o strategie de supraviețuire. Tipărirea și distribuția înghițeau în ultima vreme peste jumătate din venituri.
Moderatoarea: N-ați pierdut astfel cititori mai în vârstă?
Ehlers: Destui, nu vreau să înfrumusețez. Am oferit însă cursuri și aproape o treime s-au întors.
Moderatoarea: Unii cer subvenții de stat pentru presă.
Ehlers: Aici sunt împărțit. Cine trebuie să-l controleze pe primar nu poate depinde de bugetul acestuia. Ar fi de imaginat facilități fiscale valabile pentru toți în egală măsură.
Moderatoarea: Ce se întâmplă acolo unde dispare ziarul local?
Ehlers: Conform unor studii din SUA, scade prezența la vot, iar administrația devine mai scumpă. Pur și simplu nu se mai uită nimeni.
?Warum erscheint die Zeitung nur noch digital?|De ce apare ziarul doar digital?|wegen der hohen Druckkosten|wegen fehlender Texte|auf Wunsch der Leser
-Ehlers fordert direkte staatliche Zuschüsse.|Ehlers cere subvenții directe de la stat.
?Was ist die Folge, wenn Lokalzeitungen verschwinden?|Care e urmarea dispariției ziarelor locale?|Weniger Menschen gehen wählen.|Die Steuern sinken.|Die Verwaltung wird billiger.
+Ein Teil der älteren Leser kam zurück.|O parte din cititorii vârstnici s-a întors.
@c1s1-h|Vortrag|Entscheidungen in der Gruppe
Man sollte meinen, sechs kluge Köpfe entschieden besser als einer. Häufig ist das Gegenteil der Fall. In Gruppen setzt sich nicht zwangsläufig das beste Argument durch, sondern dasjenige, das zuerst und mit der größten Überzeugung vorgetragen wird. Hinzu kommt, dass vorwiegend über das gesprochen wird, was ohnehin alle wissen. Hat jemand eine abweichende Information, behält er sie oft für sich, um die Harmonie nicht zu stören. Was hilft dagegen? Bewährt haben sich zwei schlichte Mittel. Zum einen sollten alle ihre Einschätzung schriftlich festhalten, bevor die Diskussion beginnt. Zum anderen empfiehlt es sich, dass die ranghöchste Person zuletzt spricht. Beides kostet keine fünf Minuten. Erstaunlich ist nur, wie selten es getan wird.
=
S-ar crede că șase minți luminate decid mai bine decât una. Adesea e invers. În grupuri nu se impune neapărat cel mai bun argument, ci acela care e prezentat primul și cu cea mai mare convingere. În plus, se vorbește preponderent despre ceea ce știu oricum toți. Dacă cineva are o informație diferită, o păstrează deseori pentru sine, ca să nu strice armonia. Ce ajută? S-au dovedit utile două mijloace simple. Pe de o parte, toți ar trebui să-și noteze aprecierea înainte de începerea discuției. Pe de altă parte, e recomandabil ca persoana cu rangul cel mai înalt să vorbească ultima. Ambele nu costă nici cinci minute. Uimitor e doar cât de rar se face.
?Welches Argument setzt sich oft durch?|Ce argument se impune deseori?|das zuerst und überzeugt vorgetragene|das am besten belegte|das der Mehrheit nützliche
+Abweichende Informationen werden oft verschwiegen.|Informațiile diferite sunt adesea trecute sub tăcere.
?Wann soll die ranghöchste Person sprechen?|Când ar trebui să vorbească persoana cu rangul cel mai înalt?|am Schluss|am Anfang|gar nicht
-Die vorgeschlagenen Mittel sind zeitaufwendig.|Mijloacele propuse cer mult timp.
@c1s2-l|Wissenschaftsartikel|Was Pflanzen einander mitteilen
Wird eine Akazie von Antilopen angefressen, steigert sie binnen kurzer Zeit den Gerbstoffgehalt ihrer Blätter, wodurch diese ungenießbar werden. Zugleich gibt sie Ethylen ab, ein Gas, das benachbarte Bäume dazu veranlasst, vorsorglich dasselbe zu tun. Solche Befunde haben in populären Büchern zu der Vorstellung geführt, Pflanzen „sprächen“ miteinander und kümmerten sich um ihre Nachkommen. In der Fachwelt stößt diese Deutung auf Skepsis. Unstrittig ist, dass Signale ausgesandt und empfangen werden. Ob dahinter jedoch so etwas wie eine Absicht steht, lässt sich daraus nicht ableiten. Womöglich handelt es sich schlicht um Abfallprodukte des Stoffwechsels, auf die die Nachbarn zu reagieren gelernt haben. Die vermenschlichende Sprache hat gleichwohl einen Vorzug: Sie weckt Interesse an Lebewesen, die sonst übersehen werden. Bedenklich wird sie erst, wenn das Bild an die Stelle der Erklärung tritt.
=
Dacă un salcâm e ros de antilope, își mărește în scurt timp conținutul de tanin din frunze, care devin astfel necomestibile. Totodată emană etilenă, un gaz care îi determină pe copacii vecini să facă preventiv același lucru. Asemenea constatări au dus în cărțile populare la ideea că plantele „vorbesc” între ele și au grijă de urmași. În lumea specialiștilor interpretarea e întâmpinată cu scepticism. Necontestat e că semnalele sunt emise și recepționate. Dacă în spatele lor stă însă ceva ca o intenție nu se poate deduce de aici. Poate sunt pur și simplu produse reziduale ale metabolismului, la care vecinii au învățat să reacționeze. Limbajul antropomorfizant are totuși un avantaj: trezește interesul pentru ființe altfel trecute cu vederea. Îngrijorător devine abia când imaginea ia locul explicației.
?Wie reagieren benachbarte Akazien auf das Gas?|Cum reacționează salcâmii vecini la gaz?|Sie bilden mehr Gerbstoffe.|Sie verlieren ihre Blätter.|Sie wachsen schneller.
-Dass Pflanzen Signale aussenden, ist umstritten.|E controversat că plantele emit semnale.
?Was ist für Fachleute fraglich?|Ce e discutabil pentru specialiști?|ob eine Absicht dahintersteht|ob Ethylen ein Gas ist|ob Antilopen Akazien fressen
+Die vermenschlichende Sprache hat auch einen Vorteil.|Limbajul antropomorfizant are și un avantaj.
?Wann wird die bildhafte Sprache problematisch?|Când devine problematic limbajul figurat?|wenn sie Erklärungen ersetzt|wenn Kinder sie benutzen|wenn sie Interesse weckt
@c1s2-l|Essay|Vom Recht, vergessen zu werden
Früher sorgte das Papier dafür, dass Jugendsünden verblassten. Heute genügt ein Klick, um einem Bewerber eine Bemerkung vorzuhalten, die er mit siebzehn gemacht hat. 2014 entschied der Europäische Gerichtshof, dass Suchmaschinen unter bestimmten Voraussetzungen Verweise auf veraltete personenbezogene Inhalte entfernen müssen. Kritiker sprachen von Zensur. Das Urteil verlangt indes nicht, dass die Inhalte selbst gelöscht werden; sie sollen lediglich nicht mehr bei jeder Namenssuche obenauf liegen. Problematisch erscheint eher, dass die Abwägung zwischen Privatsphäre und öffentlichem Interesse zunächst bei privaten Konzernen liegt. Eine Gesellschaft, die nichts vergisst, verlernt auch das Verzeihen. Allerdings gibt es Dinge, an die erinnert werden muss, gerade gegen den Willen derer, die sie getan haben. Beides zugleich zu wollen, ist kein Widerspruch, sondern eine Aufgabe.
=
Pe vremuri hârtia avea grijă ca păcatele tinereții să pălească. Azi ajunge un clic ca să-i reproșezi unui candidat o remarcă făcută la șaptesprezece ani. În 2014, Curtea Europeană de Justiție a decis că motoarele de căutare trebuie, în anumite condiții, să elimine trimiterile la conținuturi personale învechite. Criticii au vorbit de cenzură. Hotărârea nu cere însă ștergerea conținuturilor; ele doar nu trebuie să mai apară sus la fiecare căutare după nume. Problematic pare mai degrabă că aprecierea între viața privată și interesul public revine întâi unor concerne private. O societate care nu uită nimic se dezvață și să ierte. Există totuși lucruri care trebuie amintite, tocmai împotriva voinței celor care le-au făcut. A le vrea pe amândouă nu e o contradicție, ci o sarcină.
?Was verlangt das Urteil?|Ce cere hotărârea?|bestimmte Suchtreffer zu entfernen|alle Inhalte zu löschen|Namen zu ändern
?Was hält der Autor für problematisch?|Ce consideră autorul problematic?|dass Konzerne die Abwägung vornehmen|dass das Urteil zu alt ist|dass Papier verblasst
-Der Autor möchte, dass alles vergessen wird.|Autorul vrea ca totul să fie uitat.
+Kritiker sahen in dem Urteil eine Form der Zensur.|Criticii au văzut în hotărâre o formă de cenzură.
@c1s2-l|Stellungnahmen|Eintritt in Kirchen und Dome?
Dompropst Reinhold: Ein Gotteshaus ist kein Museum. Wer eine Kasse vor das Portal stellt, sendet ein fatales Signal, mag der Unterhalt auch Millionen verschlingen. Wir setzen auf Spenden, und siehe da: Seit wir offenlegen, was eine einzige Turmsanierung kostet, haben sie sich verdoppelt.
Kunsthistorikerin Vogt: Täglich drängen sich Tausende durch den Dom, die meisten bleiben keine Viertelstunde. Eine moderate Gebühr für Touristen, bei freiem Zugang zum Gebet, würde nicht nur Geld einbringen, sondern auch den Andrang dämpfen. In Italien und Spanien ist das seit Langem gang und gäbe.
Stadtführer Ozan: Für eine vierköpfige Familie summieren sich solche Gebühren rasch. Weshalb beteiligt sich nicht die Stadt? Schließlich lebt der ganze Tourismus von diesem Bauwerk.
=
Prepozitul Reinhold: O casă a Domnului nu e muzeu. Cine pune o casă de bilete în fața portalului trimite un semnal fatal, chiar dacă întreținerea înghite milioane. Noi mizăm pe donații și iată: de când arătăm public cât costă o singură restaurare de turn, s-au dublat.
Istorica de artă Vogt: Zilnic mii de oameni se înghesuie prin dom, cei mai mulți nu stau nici un sfert de oră. O taxă moderată pentru turiști, cu acces liber la rugăciune, ar aduce nu doar bani, ci ar și reduce aglomerația. În Italia și Spania e de mult ceva obișnuit.
Ghidul Ozan: Pentru o familie de patru, asemenea taxe se adună repede. De ce nu contribuie orașul? Până la urmă tot turismul trăiește din această clădire.
?Wer befürwortet eine Gebühr?|Cine susține o taxă?|Frau Vogt|Herr Reinhold|Herr Ozan
+Transparenz hat die Spenden erhöht.|Transparența a crescut donațiile.
?Welchen zusätzlichen Vorteil nennt Frau Vogt?|Ce avantaj suplimentar numește doamna Vogt?|weniger Gedränge|mehr Gläubige|kürzere Führungen
?Was schlägt Herr Ozan vor?|Ce propune domnul Ozan?|eine Beteiligung der Stadt|höhere Preise für Familien|die Schließung für Touristen
-Reinhold vergleicht den Dom mit einem Museum.|Reinhold compară domul cu un muzeu.
@c1s2-h|Radiobeitrag|Die Sprache der Bienen
Wenn eine Biene eine ergiebige Futterquelle entdeckt hat, kehrt sie in den Stock zurück und tanzt. Entschlüsselt hat diesen sogenannten Schwänzeltanz der österreichische Forscher Karl von Frisch, der dafür 1973 den Nobelpreis erhielt. Der Winkel des Tanzes verrät die Richtung im Verhältnis zur Sonne, die Dauer gibt Auskunft über die Entfernung. Jahrzehntelang bezweifelten Fachkollegen, dass die Bienen diese Angaben tatsächlich auswerten; sie vermuteten, der Duft allein genüge. Erst Versuche mit winzigen Radarsendern zeigten, dass die Tiere wirklich in die angegebene Richtung fliegen. Neuere Arbeiten deuten zudem darauf hin, dass junge Bienen das Tanzen von erfahrenen lernen müssen. Fehlen die Vorbilder, geraten die Angaben ungenau.
=
Când o albină a descoperit o sursă bogată de hrană, se întoarce în stup și dansează. Acest așa-numit dans al abdomenului a fost descifrat de cercetătorul austriac Karl von Frisch, care a primit pentru asta Premiul Nobel în 1973. Unghiul dansului trădează direcția în raport cu soarele, durata dă informații despre distanță. Decenii la rând, colegii de breaslă s-au îndoit că albinele chiar folosesc aceste date; bănuiau că mirosul singur ajunge. Abia experimentele cu minuscule emițătoare radar au arătat că insectele zboară într-adevăr în direcția indicată. Lucrări mai noi sugerează în plus că albinele tinere trebuie să învețe dansul de la cele experimentate. Dacă lipsesc modelele, indicațiile ies inexacte.
?Was gibt die Dauer des Tanzes an?|Ce indică durata dansului?|die Entfernung|die Richtung|die Art der Blüte
?Was vermuteten die Kritiker?|Ce bănuiau criticii?|dass der Duft ausreicht|dass Bienen nicht fliegen|dass der Tanz angeboren ist
+Junge Bienen lernen von erfahrenen.|Albinele tinere învață de la cele experimentate.
-Radarversuche widerlegten von Frisch.|Experimentele radar l-au contrazis pe von Frisch.
@c1s2-h|Interview|Der Restaurator
Moderatorin: Herr Bellini, Sie restaurieren Gemälde. Wann ist ein Bild fertig?
Bellini: Wenn man meine Arbeit nicht bemerkt und sie trotzdem nachweisen kann. Unter UV-Licht muss jede Ergänzung sichtbar sein.
Moderatorin: Weshalb diese Strenge?
Bellini: Im 19. Jahrhundert wurde munter übermalt, was nicht gefiel. Heute gilt: Jeder Eingriff muss rückgängig zu machen sein. Spätere Generationen verfügen womöglich über bessere Methoden.
Moderatorin: Haben Sie schon einmal einen Fehler gemacht?
Bellini: Als junger Mann habe ich einen Firnis entfernt, der vom Maler selbst stammte. Niemand hat es mir vorgeworfen, aber ich denke heute noch daran.
Moderatorin: Lehnen Sie auch Aufträge ab?
Bellini: Regelmäßig. Manche Sammler wünschen, dass ein altes Bild wie neu aussieht. Ich pflege dann zu fragen, ob sie das bei ihrer Großmutter auch verlangen würden.
=
Moderatoarea: Domnule Bellini, restaurați tablouri. Când e gata un tablou?
Bellini: Când munca mea nu se observă și totuși poate fi dovedită. Sub lumină UV orice completare trebuie să fie vizibilă.
Moderatoarea: De ce atâta strictețe?
Bellini: În secolul al XIX-lea se picta vesel peste ce nu plăcea. Azi e valabil: orice intervenție trebuie să poată fi anulată. Generațiile viitoare vor avea poate metode mai bune.
Moderatoarea: Ați făcut vreodată o greșeală?
Bellini: În tinerețe am îndepărtat un verni care provenea chiar de la pictor. Nimeni nu mi-a reproșat-o, dar mă gândesc și azi la asta.
Moderatoarea: Refuzați și comenzi?
Bellini: Regulat. Unii colecționari doresc ca un tablou vechi să arate ca nou. Obișnuiesc atunci să întreb dacă ar cere asta și bunicii lor.
?Welche Regel gilt heute bei Restaurierungen?|Ce regulă e valabilă azi la restaurări?|Eingriffe müssen umkehrbar sein.|Fehlende Teile bleiben leer.|Alte Firnisse werden entfernt.
-Ergänzungen dürfen auch unter UV-Licht nicht zu sehen sein.|Completările nu trebuie văzute nici sub lumină UV.
?Was bereut Herr Bellini?|Ce regretă domnul Bellini?|Er entfernte einen originalen Firnis.|Er lehnte einen Auftrag ab.|Er übermalte ein Bild.
+Manchen Kunden erteilt er eine Absage.|Unor clienți le dă un refuz.
@c1s2-h|Podiumsdiskussion|Darf Kunst subventioniert werden?
Moderator: Jede Opernkarte wird mit einem hohen Betrag aus Steuergeld bezuschusst. Ist das gerecht, Frau Steinmetz?
Steinmetz: Gerecht wäre es, wenn alle davon profitierten. Tatsächlich fördern wir vor allem das Vergnügen gut verdienender Akademiker.
Moderator: Herr Okafor, Sie leiten ein Stadttheater.
Okafor: Diesen Vorwurf höre ich oft. Streicht man die Zuschüsse, wird die Karte jedoch dreimal so teuer, und dann kommen tatsächlich nur noch Reiche.
Steinmetz: Dann verteilen Sie das Geld doch direkt an die Bürger, als Kulturgutschein. Jeder entscheidet selbst, ob er ins Theater oder auf ein Rockkonzert geht.
Okafor: Ein reizvoller Gedanke. Nur: Ein Ensemble plant drei Jahre voraus. Von Gutscheinen, die vielleicht eingelöst werden, kann ich niemanden einstellen.
Steinmetz: Ein Teil könnte ja fest bleiben.
Okafor: Darüber ließe sich reden, sofern der feste Teil überwiegt.
=
Moderatorul: Fiecare bilet la operă e subvenționat cu o sumă mare din bani publici. E drept, doamnă Steinmetz?
Steinmetz: Drept ar fi dacă toți ar profita. În realitate finanțăm mai ales plăcerea universitarilor bine plătiți.
Moderatorul: Domnule Okafor, conduceți un teatru municipal.
Okafor: Aud des acest reproș. Dacă se taie subvențiile, biletul devine însă de trei ori mai scump, și atunci chiar vin numai bogații.
Steinmetz: Atunci împărțiți banii direct cetățenilor, ca voucher cultural. Fiecare decide singur dacă merge la teatru sau la un concert rock.
Okafor: O idee atrăgătoare. Numai că un ansamblu planifică trei ani înainte. Din vouchere care poate vor fi folosite nu pot angaja pe nimeni.
Steinmetz: O parte ar putea rămâne fixă.
Okafor: Despre asta s-ar putea discuta, dacă partea fixă predomină.
?Was kritisiert Frau Steinmetz?|Ce critică doamna Steinmetz?|Vor allem Gutverdiener profitieren.|Die Opern sind zu lang.|Theater planen zu kurzfristig.
?Was befürchtet Herr Okafor ohne Zuschüsse?|De ce se teme domnul Okafor fără subvenții?|deutlich höhere Kartenpreise|zu viele Besucher|weniger Rockkonzerte
-Herr Okafor lehnt Gutscheine kategorisch ab.|Domnul Okafor respinge categoric voucherele.
+Planungssicherheit ist für das Theater entscheidend.|Siguranța planificării e decisivă pentru teatru.
@c1s2-h|Vortrag|Warum Prognosen scheitern
1943 soll der Chef von IBM gesagt haben, er sehe weltweit einen Markt für vielleicht fünf Computer. Das Zitat ist vermutlich erfunden, aber es wird gern erzählt, weil es uns das Gefühl gibt, klüger zu sein. Dabei liegen auch heutige Fachleute regelmäßig daneben. In einer Langzeitstudie ließ der Psychologe Philip Tetlock Hunderte von Experten Vorhersagen abgeben. Im Schnitt schnitten sie kaum besser ab als der Zufall, und ausgerechnet die bekanntesten irrten am häufigsten. Es gab jedoch eine Gruppe, die deutlich besser war. Was zeichnete sie aus? Nicht mehr Wissen, sondern die Bereitschaft, die eigene Meinung zu ändern. Diese Menschen dachten in Wahrscheinlichkeiten statt in Gewissheiten und überprüften ihre Einschätzung, sobald neue Informationen vorlagen. Wer Ihnen also mit absoluter Sicherheit die Zukunft erklärt, verdient vor allem eines: Ihre Skepsis.
=
În 1943, șeful IBM ar fi spus că vede în toată lumea o piață pentru poate cinci calculatoare. Citatul e probabil inventat, dar se povestește cu drag, fiindcă ne dă senzația că suntem mai deștepți. Și totuși și specialiștii de azi greșesc regulat. Într-un studiu de lungă durată, psihologul Philip Tetlock a pus sute de experți să facă predicții. În medie abia dacă s-au descurcat mai bine decât hazardul, și tocmai cei mai cunoscuți s-au înșelat cel mai des. A existat însă un grup mult mai bun. Ce îl caracteriza? Nu mai multe cunoștințe, ci disponibilitatea de a-și schimba părerea. Acești oameni gândeau în probabilități, nu în certitudini, și își revizuiau aprecierea de îndată ce apăreau informații noi. Cine vă explică deci viitorul cu siguranță absolută merită mai ales un lucru: scepticismul dvs.
?Was sagt der Redner über das IBM-Zitat?|Ce spune vorbitorul despre citatul IBM?|Es ist wahrscheinlich nicht echt.|Es stammt von Tetlock.|Es hat sich bestätigt.
?Wer irrte sich besonders oft?|Cine s-a înșelat deosebit de des?|die berühmtesten Experten|die jüngsten Experten|die vorsichtigsten Experten
+Gute Prognostiker ändern ihre Meinung.|Cei care prezic bine își schimbă părerea.
-Die besten Teilnehmer hatten das größte Fachwissen.|Cei mai buni participanți aveau cele mai multe cunoștințe.
`);
export default T;
