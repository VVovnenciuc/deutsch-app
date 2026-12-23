// Texte și dialoguri suplimentare A1 (câte două pe capitol). Format: textdsl.js
import { parse } from './textdsl.js';
export default parse(`
@k-a1-1|Dialog|Im Deutschkurs
Emma: Hallo! Ist der Platz frei?
Omar: Ja, bitte. Ich bin Omar. Und wie heißt du?
Emma: Ich heiße Emma. Ich komme aus Schweden. Und du?
Omar: Ich komme aus Ägypten, aber ich wohne jetzt in Bonn.
Emma: Was sprichst du?
Omar: Arabisch, Englisch und ein bisschen Deutsch.
Emma: Ich spreche Schwedisch und Englisch. Freut mich, Omar!
=
Emma: Bună! E liber locul?
Omar: Da, te rog. Eu sunt Omar. Și pe tine cum te cheamă?
Emma: Mă numesc Emma. Sunt din Suedia. Și tu?
Omar: Sunt din Egipt, dar acum locuiesc în Bonn.
Emma: Ce limbi vorbești?
Omar: Arabă, engleză și puțină germană.
Emma: Eu vorbesc suedeză și engleză. Îmi pare bine, Omar!
-Emma kommt aus Ägypten.|Emma e din Egipt.
?Wo wohnt Omar jetzt?|Unde locuiește Omar acum?|in Bonn|in Berlin|in Schweden
+Omar spricht Arabisch.|Omar vorbește arabă.
?Welche Sprache sprechen beide?|Ce limbă vorbesc amândoi?|Englisch|Schwedisch|Arabisch
*Ist der Platz frei?
*Ich komme aus Schweden.
@k-a1-1|Formular|Anmeldung für den Kurs
Vorname: Sofia
Familienname: Rossi
Land: Italien
Wohnort: Köln
Straße: Gartenstraße 8
Telefon: 0176 55 43 21
Sprachen: Italienisch, Französisch
Kurs: Deutsch A1, Montag und Mittwoch, 18 Uhr
=
Prenume: Sofia
Nume: Rossi
Țară: Italia
Localitate: Köln
Stradă: Gartenstraße 8
Telefon: 0176 55 43 21
Limbi: italiană, franceză
Curs: germană A1, luni și miercuri, ora 18
-Der Familienname ist Sofia.|Numele de familie e Sofia.
?Woher kommt Sofia?|De unde e Sofia?|aus Italien|aus Frankreich|aus Deutschland
+Sofia wohnt in Köln.|Sofia locuiește în Köln.
?Wann ist der Kurs?|Când e cursul?|am Montag und am Mittwoch|am Dienstag und am Freitag|am Wochenende
*Montag und Mittwoch, 18 Uhr
*Italienisch, Französisch
@k-a1-2|Dialog|Das Foto
Lea: Wer ist das auf dem Foto?
Paul: Das ist mein Bruder Max.
Lea: Wie alt ist er?
Paul: Er ist 28. Und das hier ist seine Frau Nina.
Lea: Haben sie Kinder?
Paul: Ja, zwei Töchter. Sie sind drei und sechs Jahre alt.
Lea: Und wo sind deine Eltern?
Paul: Meine Eltern sind nicht auf dem Foto. Meine Mutter macht das Foto!
=
Lea: Cine e în poză?
Paul: E fratele meu, Max.
Lea: Câți ani are?
Paul: Are 28. Și aici e soția lui, Nina.
Lea: Au copii?
Paul: Da, două fete. Au trei și șase ani.
Lea: Și unde sunt părinții tăi?
Paul: Părinții mei nu sunt în poză. Mama face poza!
?Wer ist Max?|Cine e Max?|der Bruder von Paul|der Vater von Paul|der Mann von Lea
-Max und Nina haben zwei Söhne.|Max și Nina au doi băieți.
?Wie alt sind die Kinder?|Câți ani au copiii?|drei und sechs|zwei und acht|drei und sieben
+Die Mutter macht das Foto.|Mama face poza.
*Das ist mein Bruder Max.
*Meine Eltern sind nicht auf dem Foto.
@k-a1-2|Text|Drei Freunde
Ben, Aylin und Tom sind Freunde. Ben ist 24 Jahre alt und Student. Er hat einen Hund. Der Hund heißt Rocky. Aylin ist 26. Sie ist Ärztin und hat wenig Zeit. Tom ist 31 und verheiratet. Seine Frau heißt Julia. Sie haben ein Baby. Am Freitag kochen die Freunde zusammen. Ben macht den Salat, Aylin macht die Suppe und Tom kauft das Brot.
=
Ben, Aylin și Tom sunt prieteni. Ben are 24 de ani și e student. Are un câine. Câinele se numește Rocky. Aylin are 26. E medic și are puțin timp. Tom are 31 și e căsătorit. Soția lui se numește Julia. Au un bebeluș. Vineri prietenii gătesc împreună. Ben face salata, Aylin face supa, iar Tom cumpără pâinea.
?Wer hat einen Hund?|Cine are un câine?|Ben|Aylin|Tom
+Aylin ist Ärztin.|Aylin e medic.
-Tom ist nicht verheiratet.|Tom nu e căsătorit.
?Was macht Tom am Freitag?|Ce face Tom vineri?|Er kauft das Brot.|Er macht die Suppe.|Er macht den Salat.
*Am Freitag kochen die Freunde zusammen.
*Sie ist Ärztin und hat wenig Zeit.
@k-a1-3|Dialog|Die neue Wohnung
Mia: Hallo, Jonas! Wie ist deine neue Wohnung?
Jonas: Sie ist klein, aber sehr schön. Komm rein!
Mia: Oh, das Zimmer ist hell! Ist das Sofa neu?
Jonas: Nein, das Sofa ist alt. Aber der Tisch ist neu.
Mia: Was kostet so ein Tisch?
Jonas: Nur 60 Euro. Und hier ist die Küche.
Mia: Wo ist der Kühlschrank?
Jonas: Ich habe noch keinen Kühlschrank. Der kommt am Montag.
=
Mia: Bună, Jonas! Cum e noua ta locuință?
Jonas: E mică, dar foarte frumoasă. Intră!
Mia: Oh, camera e luminoasă! E nouă canapeaua?
Jonas: Nu, canapeaua e veche. Dar masa e nouă.
Mia: Cât costă o masă ca asta?
Jonas: Doar 60 de euro. Și aici e bucătăria.
Mia: Unde e frigiderul?
Jonas: Încă nu am frigider. Vine luni.
-Die Wohnung ist groß.|Locuința e mare.
?Was ist neu?|Ce e nou?|der Tisch|das Sofa|die Küche
?Wie viel kostet der Tisch?|Cât costă masa?|60 Euro|16 Euro|600 Euro
+Der Kühlschrank kommt am Montag.|Frigiderul vine luni.
*Sie ist klein, aber sehr schön.
*Ich habe noch keinen Kühlschrank.
@k-a1-3|Nachricht|Schlüssel beim Nachbarn
Hallo Oma!
Ich bin bis acht Uhr im Büro. Der Schlüssel ist beim Nachbarn, Herrn Klein. Er wohnt im zweiten Stock links. Im Kühlschrank sind Käse und Tomaten, das Brot liegt auf dem Tisch. Das Bad ist neben der Küche. Bitte öffne das Fenster im Schlafzimmer nicht, es ist kaputt.
Bis später!
Hanna
=
Bună, bunico!
Sunt la birou până la opt. Cheia e la vecin, domnul Klein. Locuiește la etajul doi, pe stânga. În frigider sunt brânză și roșii, pâinea e pe masă. Baia e lângă bucătărie. Te rog nu deschide fereastra din dormitor, e stricată.
Pe mai târziu!
Hanna
?Wo ist der Schlüssel?|Unde e cheia?|bei Herrn Klein|im Büro|auf dem Tisch
+Das Bad ist neben der Küche.|Baia e lângă bucătărie.
-Der Nachbar wohnt im dritten Stock.|Vecinul locuiește la etajul trei.
?Was ist kaputt?|Ce e stricat?|das Fenster|der Kühlschrank|die Tür
*Er wohnt im zweiten Stock links.
*Das Bad ist neben der Küche.
@k-a1-4|Dialog|Im Café
Kellner: Guten Tag! Was möchten Sie trinken?
Frau Sommer: Einen Tee mit Zitrone, bitte.
Kellner: Und möchten Sie auch etwas essen?
Frau Sommer: Haben Sie Apfelkuchen?
Kellner: Leider nicht mehr. Wir haben noch Käsekuchen.
Frau Sommer: Gut, dann nehme ich ein Stück Käsekuchen.
Kellner: Das macht zusammen sieben Euro vierzig.
Frau Sommer: Hier sind acht Euro. Stimmt so.
=
Chelnerul: Bună ziua! Ce doriți să beți?
Doamna Sommer: Un ceai cu lămâie, vă rog.
Chelnerul: Și doriți și ceva de mâncare?
Doamna Sommer: Aveți plăcintă cu mere?
Chelnerul: Din păcate nu mai avem. Mai avem prăjitură cu brânză.
Doamna Sommer: Bine, atunci iau o bucată de prăjitură cu brânză.
Chelnerul: Face în total șapte euro patruzeci.
Doamna Sommer: Poftim opt euro. E în regulă așa.
?Was trinkt Frau Sommer?|Ce bea doamna Sommer?|Tee|Kaffee|Wasser
-Es gibt noch Apfelkuchen.|Mai este plăcintă cu mere.
?Was kostet alles zusammen?|Cât costă totul?|7,40 Euro|8,00 Euro|4,70 Euro
+Frau Sommer gibt Trinkgeld.|Doamna Sommer lasă bacșiș.
*Einen Tee mit Zitrone, bitte.
*Das macht zusammen sieben Euro vierzig.
@k-a1-4|Rezept|Obstsalat für vier Personen
Sie brauchen: zwei Äpfel, zwei Bananen, eine Orange, ein paar Trauben und etwas Honig.
Waschen Sie das Obst. Schneiden Sie die Äpfel und die Bananen klein. Machen Sie aus der Orange Saft. Mischen Sie alles in einer großen Schüssel. Dann kommt der Honig dazu. Stellen Sie den Salat eine Stunde in den Kühlschrank. Guten Appetit!
=
Aveți nevoie de: două mere, două banane, o portocală, câțiva struguri și puțină miere.
Spălați fructele. Tăiați mărunt merele și bananele. Faceți suc din portocală. Amestecați totul într-un castron mare. Apoi se adaugă mierea. Puneți salata o oră în frigider. Poftă bună!
?Für wie viele Personen ist der Salat?|Pentru câte persoane e salata?|für vier|für zwei|für sechs
-Man braucht drei Äpfel.|Ai nevoie de trei mere.
?Was macht man aus der Orange?|Ce faci din portocală?|Saft|Kuchen|Tee
+Der Salat kommt in den Kühlschrank.|Salata se pune în frigider.
*Waschen Sie das Obst.
*Mischen Sie alles in einer großen Schüssel.
@k-a1-5|Dialog|Wann hast du Zeit?
Nora: Hast du am Dienstag Zeit?
Felix: Am Dienstag arbeite ich bis sechs. Und am Mittwoch?
Nora: Am Mittwoch habe ich Deutschkurs. Der Kurs beginnt um halb sieben.
Felix: Und am Donnerstag um sieben?
Nora: Das geht! Wo treffen wir uns?
Felix: Vor dem Kino. Der Film fängt um Viertel nach sieben an.
Nora: Super. Bis Donnerstag!
=
Nora: Ai timp marți?
Felix: Marți lucrez până la șase. Și miercuri?
Nora: Miercuri am curs de germană. Cursul începe la șase și jumătate.
Felix: Și joi la șapte?
Nora: Merge! Unde ne întâlnim?
Felix: În fața cinematografului. Filmul începe la șapte și un sfert.
Nora: Super. Pe joi!
?Was macht Nora am Mittwoch?|Ce face Nora miercuri?|Sie hat einen Kurs.|Sie arbeitet bis sechs.|Sie geht ins Kino.
-Der Deutschkurs beginnt um halb acht.|Cursul de germană începe la șapte și jumătate.
?Wann treffen sie sich?|Când se întâlnesc?|am Donnerstag um sieben|am Dienstag um sechs|am Donnerstag um acht
+Der Film beginnt um 19:15 Uhr.|Filmul începe la 19:15.
*Am Dienstag arbeite ich bis sechs.
*Der Film fängt um Viertel nach sieben an.
@k-a1-5|Text|Der Bäcker
Herr Yilmaz ist Bäcker. Er steht jeden Tag um zwei Uhr nachts auf. Um drei Uhr beginnt seine Arbeit. Er macht Brot, Brötchen und Kuchen. Um sechs Uhr öffnet das Geschäft und die ersten Kunden kommen. Herr Yilmaz frühstückt um neun. Um elf Uhr ist er fertig und geht nach Hause. Am Nachmittag schläft er zwei Stunden. Am Montag ist die Bäckerei geschlossen. Dann hat er frei.
=
Domnul Yilmaz e brutar. Se trezește în fiecare zi la două noaptea. La trei începe munca. Face pâine, chifle și prăjituri. La șase se deschide magazinul și vin primii clienți. Domnul Yilmaz ia micul dejun la nouă. La unsprezece a terminat și merge acasă. După-amiaza doarme două ore. Lunea brutăria e închisă. Atunci e liber.
?Wann steht Herr Yilmaz auf?|Când se trezește domnul Yilmaz?|um zwei Uhr|um drei Uhr|um sechs Uhr
-Das Geschäft öffnet um sieben Uhr.|Magazinul se deschide la șapte.
+Am Nachmittag schläft er.|După-amiaza doarme.
?Wann hat er frei?|Când e liber?|am Montag|am Sonntag|am Freitag
*Um drei Uhr beginnt seine Arbeit.
*Am Montag ist die Bäckerei geschlossen.
@k-a1-6|Dialog|Pläne für Samstag
Lars: Was machst du am Samstag?
Ines: Ich möchte schwimmen gehen. Kommst du mit?
Lars: Ich kann nicht so gut schwimmen. Und das Wetter ist schlecht.
Ines: Stimmt. Wollen wir dann ins Museum gehen?
Lars: Museen finde ich langweilig. Spielst du gern Karten?
Ines: Ja, sehr gern! Komm doch um vier zu mir.
Lars: Gute Idee. Ich bringe Kuchen mit.
=
Lars: Ce faci sâmbătă?
Ines: Aș vrea să merg la înot. Vii cu mine?
Lars: Nu știu să înot prea bine. Și vremea e rea.
Ines: Așa e. Atunci mergem la muzeu?
Lars: Muzeele mi se par plictisitoare. Îți place să joci cărți?
Ines: Da, foarte mult! Vino la mine la patru.
Lars: Bună idee. Aduc prăjitură.
-Das Wetter ist am Samstag gut.|Vremea e bună sâmbătă.
?Wie findet Lars Museen?|Cum i se par muzeele lui Lars?|langweilig|toll|teuer
?Was machen sie am Samstag?|Ce fac sâmbătă?|Karten spielen|schwimmen|ins Museum gehen
+Lars bringt Kuchen mit.|Lars aduce prăjitură.
*Ich kann nicht so gut schwimmen.
*Komm doch um vier zu mir.
@k-a1-6|Anzeige|Wer macht mit?
Laufgruppe im Stadtpark! Wir laufen jeden Dienstag und Donnerstag um 18 Uhr, auch bei Regen. Du musst nicht schnell sein. Wir laufen langsam und sprechen viel. Die Gruppe ist kostenlos. Du brauchst nur gute Schuhe und Wasser. Nach dem Sport trinken wir oft zusammen einen Saft im Parkcafé. Treffpunkt ist der große Baum am Eingang. Fragen? Schreib an Kim: 0151 22 33 44.
=
Grup de alergare în parc! Alergăm în fiecare marți și joi la ora 18, chiar și pe ploaie. Nu trebuie să fii rapid. Alergăm încet și vorbim mult. Grupul e gratuit. Ai nevoie doar de pantofi buni și apă. După sport bem des împreună un suc la cafeneaua din parc. Locul de întâlnire e copacul mare de la intrare. Întrebări? Scrie-i lui Kim: 0151 22 33 44.
?Wie oft läuft die Gruppe pro Woche?|De câte ori pe săptămână aleargă grupul?|zweimal|einmal|dreimal
-Bei Regen läuft die Gruppe nicht.|Pe ploaie grupul nu aleargă.
+Die Gruppe kostet nichts.|Grupul nu costă nimic.
?Wo treffen sie sich?|Unde se întâlnesc?|am Eingang|im Café|am Bahnhof
*Du musst nicht schnell sein.
*Du brauchst nur gute Schuhe und Wasser.
@k-a1-7|Dialog|Am Fahrkartenschalter
Kunde: Guten Morgen. Eine Fahrkarte nach Ulm, bitte.
Angestellte: Hin und zurück oder nur hin?
Kunde: Nur hin, bitte. Wann fährt der nächste Zug?
Angestellte: Um 9 Uhr 20 von Gleis fünf. Sie müssen in Augsburg umsteigen.
Kunde: Gibt es auch einen Zug ohne Umsteigen?
Angestellte: Ja, um 10 Uhr 5. Der kostet 24 Euro.
Kunde: Dann nehme ich den Zug um 10 Uhr 5.
=
Clientul: Bună dimineața. Un bilet la Ulm, vă rog.
Angajata: Dus-întors sau doar dus?
Clientul: Doar dus, vă rog. Când pleacă următorul tren?
Angajata: La 9:20 de la linia cinci. Trebuie să schimbați la Augsburg.
Clientul: Există și un tren fără schimbare?
Angajata: Da, la 10:05. Costă 24 de euro.
Clientul: Atunci iau trenul de la 10:05.
?Wohin möchte der Kunde fahren?|Unde vrea să meargă clientul?|nach Ulm|nach Augsburg|nach München
-Er kauft eine Fahrkarte hin und zurück.|Cumpără un bilet dus-întors.
+Der Zug um 10:05 Uhr fährt direkt.|Trenul de la 10:05 merge direct.
?Was kostet die Fahrkarte?|Cât costă biletul?|24 Euro|20 Euro|42 Euro
*Hin und zurück oder nur hin?
*Wann fährt der nächste Zug?
@k-a1-7|E-Mail|So kommst du zu mir
Hallo Marek,
du kommst am Samstag zu mir, toll! Vom Bahnhof nimmst du die Straßenbahn Linie 4. An der Haltestelle „Rathaus“ steigst du aus. Dann gehst du geradeaus und an der Ampel nach links. Mein Haus ist gelb und steht neben der Apotheke. Zu Fuß sind es vom Rathaus nur fünf Minuten. Mit dem Auto ist es schwierig, es gibt keine Parkplätze.
Bis Samstag!
Carla
=
Bună, Marek,
sâmbătă vii la mine, super! De la gară iei tramvaiul 4. Cobori la stația „Rathaus”. Apoi mergi drept înainte și la semafor la stânga. Casa mea e galbenă și e lângă farmacie. Pe jos sunt doar cinci minute de la primărie. Cu mașina e dificil, nu sunt locuri de parcare.
Pe sâmbătă!
Carla
?Wie kommt Marek zu Carla?|Cum ajunge Marek la Carla?|mit der Straßenbahn|mit dem Auto|mit dem Bus
-An der Ampel geht er nach rechts.|La semafor o ia la dreapta.
+Das Haus ist gelb.|Casa e galbenă.
?Was ist neben dem Haus?|Ce e lângă casă?|die Apotheke|der Bahnhof|das Rathaus
*Mein Haus ist gelb und steht neben der Apotheke.
*Dann gehst du geradeaus und an der Ampel nach links.
@k-a1-8|Dialog|In der Apotheke
Apothekerin: Guten Tag, was kann ich für Sie tun?
Herr Lang: Ich habe Halsschmerzen und Husten.
Apothekerin: Haben Sie auch Fieber?
Herr Lang: Nein, kein Fieber.
Apothekerin: Nehmen Sie diese Tabletten dreimal am Tag nach dem Essen.
Herr Lang: Darf ich damit Auto fahren?
Apothekerin: Ja, kein Problem. Trinken Sie viel Tee und schlafen Sie viel.
Herr Lang: Danke. Was kostet das?
Apothekerin: Sechs Euro neunzig.
=
Farmacista: Bună ziua, cu ce vă pot ajuta?
Domnul Lang: Mă doare gâtul și tușesc.
Farmacista: Aveți și febră?
Domnul Lang: Nu, nu am febră.
Farmacista: Luați aceste tablete de trei ori pe zi, după masă.
Domnul Lang: Pot să conduc după ele?
Farmacista: Da, nicio problemă. Beți mult ceai și dormiți mult.
Domnul Lang: Mulțumesc. Cât costă?
Farmacista: Șase euro nouăzeci.
-Herr Lang hat Fieber.|Domnul Lang are febră.
?Wie oft nimmt er die Tabletten?|De câte ori ia tabletele?|dreimal am Tag|einmal am Tag|zweimal am Tag
+Er darf Auto fahren.|Are voie să conducă.
?Wann nimmt er die Tabletten?|Când ia tabletele?|nach dem Essen|vor dem Schlafen|vor dem Essen
*Ich habe Halsschmerzen und Husten.
*Trinken Sie viel Tee und schlafen Sie viel.
@k-a1-8|E-Mail|Ich bin krank
Liebe Frau Peters,
ich kann heute leider nicht zur Arbeit kommen. Ich bin krank. Mein Kopf und mein Bauch tun weh und ich habe 38,5 Grad Fieber. Um elf Uhr habe ich einen Termin beim Arzt. Danach schreibe ich Ihnen noch einmal. Die Liste für Herrn Braun ist schon fertig, sie liegt auf meinem Tisch.
Mit freundlichen Grüßen
Dina Aziz
=
Stimată doamnă Peters,
din păcate azi nu pot veni la serviciu. Sunt bolnavă. Mă dor capul și burta și am febră 38,5. La unsprezece am programare la medic. După aceea vă mai scriu. Lista pentru domnul Braun e deja gata, e pe masa mea.
Cu stimă,
Dina Aziz
?Was tut Dina weh?|Ce o doare pe Dina?|Kopf und Bauch|Hals und Ohren|der Rücken
+Sie geht heute zum Arzt.|Merge azi la medic.
-Die Liste ist noch nicht fertig.|Lista nu e încă gata.
?Wo liegt die Liste?|Unde e lista?|auf Dinas Tisch|bei Herrn Braun|beim Arzt
*Danach schreibe ich Ihnen noch einmal.
*Um elf Uhr habe ich einen Termin beim Arzt.
@k-a1-9|Dialog|Der erste Arbeitstag
Chefin: Willkommen, Herr Costa! Das ist Ihr Büro.
Herr Costa: Danke. Ist das mein Computer?
Chefin: Ja. Hier ist Ihr Passwort. Bitte ändern Sie es heute noch.
Herr Costa: Und wo ist der Drucker?
Chefin: Der Drucker steht im Flur. Er ist manchmal langsam.
Herr Costa: Wann machen wir Pause?
Chefin: Von zwölf bis halb eins. Die Küche ist hinten rechts.
=
Șefa: Bine ați venit, domnule Costa! Acesta e biroul dvs.
Domnul Costa: Mulțumesc. E calculatorul meu?
Șefa: Da. Aici e parola dvs. Vă rog s-o schimbați chiar azi.
Domnul Costa: Și unde e imprimanta?
Șefa: Imprimanta e pe hol. Uneori e lentă.
Domnul Costa: Când facem pauză?
Șefa: De la doisprezece la doisprezece și jumătate. Bucătăria e în spate, la dreapta.
?Was soll Herr Costa heute machen?|Ce trebuie să facă azi domnul Costa?|das Passwort ändern|den Drucker reparieren|die Küche putzen
-Der Drucker steht in der Küche.|Imprimanta e în bucătărie.
?Wie lange ist die Pause?|Cât durează pauza?|30 Minuten|eine Stunde|15 Minuten
+Der Drucker ist manchmal langsam.|Imprimanta e uneori lentă.
*Der Drucker steht im Flur.
*Bitte ändern Sie es heute noch.
@k-a1-9|Nachricht|Hilfe, mein Laptop!
Hi Samir,
mein Laptop geht nicht an! Gestern war alles gut. Heute ist der Bildschirm schwarz. Der Akku ist voll. Ich muss heute noch eine E-Mail mit einer Datei schicken. Kannst du mir helfen? Ich bin bis fünf im Büro, Zimmer 12. Mein Telefon funktioniert, du kannst mich auch anrufen. Danke!
Olga
=
Salut, Samir,
laptopul meu nu pornește! Ieri totul era bine. Azi ecranul e negru. Bateria e plină. Trebuie să mai trimit azi un e-mail cu un fișier. Mă poți ajuta? Sunt la birou până la cinci, camera 12. Telefonul meu merge, mă poți și suna. Mulțumesc!
Olga
?Was ist das Problem?|Care e problema?|Der Laptop geht nicht an.|Das Telefon ist kaputt.|Olga hat kein Passwort.
-Der Akku ist leer.|Bateria e goală.
+Olga muss heute eine E-Mail schicken.|Olga trebuie să trimită azi un e-mail.
?Wo ist Olga?|Unde e Olga?|in Zimmer 12|zu Hause|bei Samir
*Heute ist der Bildschirm schwarz.
*Kannst du mir helfen?
`, 'A1');
