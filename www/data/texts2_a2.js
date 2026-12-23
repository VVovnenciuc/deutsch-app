// Texte și dialoguri suplimentare A2 (câte două pe capitol). Format: textdsl.js
import { parse } from './textdsl.js';
export default parse(`
@k-a2-1|Dialog|Nach zehn Jahren
Katja: Timo? Bist du das? Wir waren zusammen in der Schule!
Timo: Katja! Das ist ja zehn Jahre her. Was hast du nach der Schule gemacht?
Katja: Zuerst bin ich ein Jahr gereist. Dann habe ich in Graz Biologie studiert.
Timo: Und jetzt arbeitest du als Biologin?
Katja: Nein, ich habe ein kleines Restaurant eröffnet. Und du?
Timo: Ich habe eine Ausbildung zum Tischler gemacht. Seit März habe ich meine eigene Werkstatt.
Katja: Das passt gut, ich brauche nämlich neue Tische!
=
Katja: Timo? Tu ești? Am fost colegi de școală!
Timo: Katja! Au trecut zece ani. Ce ai făcut după școală?
Katja: Mai întâi am călătorit un an. Apoi am studiat biologia la Graz.
Timo: Și acum lucrezi ca biolog?
Katja: Nu, am deschis un mic restaurant. Și tu?
Timo: Am făcut o formare de tâmplar. Din martie am atelierul meu.
Katja: Se potrivește de minune, tocmai am nevoie de mese noi!
?Was hat Katja direkt nach der Schule gemacht?|Ce a făcut Katja imediat după școală?|Sie ist gereist.|Sie hat studiert.|Sie hat ein Restaurant eröffnet.
-Katja arbeitet heute als Biologin.|Katja lucrează azi ca biolog.
+Timo ist Tischler.|Timo e tâmplar.
?Was braucht Katja?|De ce are nevoie Katja?|neue Tische|eine Werkstatt|einen Koch
*Dann habe ich in Graz Biologie studiert.
*Seit März habe ich meine eigene Werkstatt.
@k-a2-1|Biografie|Der Weg einer Pilotin
Amelie wurde 1988 in Rostock geboren. Als Kind wollte sie Tierärztin werden. Mit vierzehn ist sie zum ersten Mal geflogen, und danach hatte sie nur noch einen Traum. Nach dem Abitur hat sie sich bei einer Flugschule beworben, aber sie hat die Prüfung nicht bestanden. Sie hat ein Jahr am Flughafen gearbeitet und es dann noch einmal versucht. Diesmal hat es geklappt. Heute fliegt sie nach Asien und Amerika. Am liebsten ist sie aber zu Hause am Meer.
=
Amelie s-a născut în 1988 la Rostock. În copilărie voia să devină medic veterinar. La paisprezece ani a zburat prima dată, iar după aceea a avut un singur vis. După bacalaureat s-a înscris la o școală de zbor, dar n-a trecut examenul. A lucrat un an la aeroport și apoi a încercat din nou. De data asta a reușit. Azi zboară în Asia și America. Cel mai mult îi place însă acasă, la mare.
?Was wollte Amelie als Kind werden?|Ce voia Amelie să devină în copilărie?|Tierärztin|Pilotin|Lehrerin
-Sie hat die Prüfung beim ersten Mal bestanden.|A trecut examenul din prima.
?Wo hat sie ein Jahr gearbeitet?|Unde a lucrat un an?|am Flughafen|in einer Schule|am Meer
+Heute arbeitet sie als Pilotin.|Azi lucrează ca pilot.
*Als Kind wollte sie Tierärztin werden.
*Diesmal hat es geklappt.
@k-a2-2|Dialog|Wohin mit dem Schrank?
Sven: Wohin stellen wir den Schrank?
Rita: Neben die Tür. Nein, warte, dort hängt schon der Spiegel.
Sven: Dann vielleicht zwischen das Fenster und das Bett?
Rita: Ja, da ist genug Platz. Und die Lampe?
Sven: Die habe ich auf den Schreibtisch gestellt.
Rita: Gut. Wo sind eigentlich meine Bücher?
Sven: Die liegen noch im Auto. Ich bin müde, können wir eine Pause machen?
Rita: Klar. Der Kaffee steht schon auf dem Tisch.
=
Sven: Unde punem dulapul?
Rita: Lângă ușă. Nu, stai, acolo atârnă deja oglinda.
Sven: Atunci poate între fereastră și pat?
Rita: Da, acolo e destul loc. Și lampa?
Sven: Am pus-o pe birou.
Rita: Bine. De fapt, unde sunt cărțile mele?
Sven: Sunt încă în mașină. Sunt obosit, putem face o pauză?
Rita: Sigur. Cafeaua e deja pe masă.
?Wo steht der Schrank am Ende?|Unde ajunge dulapul?|zwischen Fenster und Bett|neben der Tür|im Flur
+Neben der Tür hängt ein Spiegel.|Lângă ușă atârnă o oglindă.
-Die Bücher sind schon in der Wohnung.|Cărțile sunt deja în locuință.
?Warum machen sie Pause?|De ce fac pauză?|Sven ist müde.|Der Kaffee ist kalt.|Es ist zu spät.
*Wohin stellen wir den Schrank?
*Die liegen noch im Auto.
@k-a2-2|Brief|Zu laut in der Nacht
Liebe Nachbarn im dritten Stock,
wir freuen uns, dass Sie Musik mögen. Leider hören wir Ihre Musik auch in unserem Schlafzimmer, oft bis ein Uhr nachts. Unsere Kinder können dann nicht schlafen, und wir müssen um sechs aufstehen. Können Sie die Musik nach zehn Uhr bitte leiser machen? Am Wochenende stört es uns nicht so sehr. Vielleicht möchten Sie am Sonntag zum Kaffee kommen? Dann lernen wir uns besser kennen.
Familie Berger, zweiter Stock
=
Dragi vecini de la etajul trei,
ne bucurăm că vă place muzica. Din păcate o auzim și în dormitorul nostru, des până la unu noaptea. Copiii noștri nu pot dormi atunci, iar noi trebuie să ne trezim la șase. Puteți da, vă rog, muzica mai încet după ora zece? În weekend nu ne deranjează atât de mult. Poate vreți să veniți duminică la o cafea? Așa ne cunoaștem mai bine.
Familia Berger, etajul doi
?Was ist das Problem?|Care e problema?|laute Musik in der Nacht|ein kaputter Aufzug|Müll im Treppenhaus
+Die Kinder können nicht schlafen.|Copiii nu pot dormi.
-Am Wochenende stört die Musik am meisten.|În weekend muzica deranjează cel mai mult.
?Was schlägt Familie Berger vor?|Ce propune familia Berger?|zusammen Kaffee trinken|die Polizei rufen|umziehen
*Unsere Kinder können dann nicht schlafen.
*Am Wochenende stört es uns nicht so sehr.
@k-a2-3|Dialog|Beim Physiotherapeuten
Therapeut: Wo tut es Ihnen weh, Frau Nowak?
Frau Nowak: Hier im Rücken, besonders wenn ich lange sitze.
Therapeut: Seit wann haben Sie die Schmerzen?
Frau Nowak: Seit ungefähr drei Wochen.
Therapeut: Bewegen Sie sich genug?
Frau Nowak: Ehrlich gesagt nicht. Ich fahre mit dem Auto zur Arbeit und sitze acht Stunden.
Therapeut: Sie sollten jede Stunde kurz aufstehen. Ich zeige Ihnen drei einfache Übungen.
Frau Nowak: Wie oft muss ich sie machen?
Therapeut: Zweimal am Tag, jeweils fünf Minuten.
=
Terapeutul: Unde vă doare, doamnă Nowak?
Doamna Nowak: Aici, la spate, mai ales când stau mult jos.
Terapeutul: De când aveți dureri?
Doamna Nowak: De vreo trei săptămâni.
Terapeutul: Faceți destulă mișcare?
Doamna Nowak: Sincer, nu. Merg cu mașina la serviciu și stau opt ore pe scaun.
Terapeutul: Ar trebui să vă ridicați puțin în fiecare oră. Vă arăt trei exerciții simple.
Doamna Nowak: De câte ori trebuie să le fac?
Terapeutul: De două ori pe zi, câte cinci minute.
?Wann hat Frau Nowak Schmerzen?|Când are dureri doamna Nowak?|wenn sie lange sitzt|wenn sie läuft|wenn sie schläft
-Sie bewegt sich viel.|Face multă mișcare.
?Was soll sie jede Stunde machen?|Ce ar trebui să facă în fiecare oră?|kurz aufstehen|Wasser trinken|eine Tablette nehmen
+Sie soll die Übungen zweimal am Tag machen.|Trebuie să facă exercițiile de două ori pe zi.
*Sie sollten jede Stunde kurz aufstehen.
*Seit wann haben Sie die Schmerzen?
@k-a2-3|Forum|Wie habt ihr mit dem Rauchen aufgehört?
Hallo zusammen, ich rauche seit zwölf Jahren und möchte endlich aufhören. Wer hat einen Tipp?
Rolf: Ich habe von einem Tag auf den anderen aufgehört. Die erste Woche war schrecklich, aber dann wurde es leichter.
Selma: Mir hat Sport geholfen. Immer wenn ich rauchen wollte, bin ich spazieren gegangen.
Ivo: Sag es allen Freunden! Dann ist es dir peinlich, wieder anzufangen. Mit dem gesparten Geld habe ich mir ein Fahrrad gekauft.
=
Bună tuturor, fumez de doisprezece ani și vreau în sfârșit să mă las. Cine are un sfat?
Rolf: Eu m-am lăsat de pe o zi pe alta. Prima săptămână a fost îngrozitoare, dar apoi a devenit mai ușor.
Selma: Pe mine m-a ajutat sportul. De câte ori voiam să fumez, mergeam la plimbare.
Ivo: Spune-le tuturor prietenilor! Atunci ți-e jenă să te apuci din nou. Cu banii economisiți mi-am cumpărat o bicicletă.
?Wer ist oft spazieren gegangen?|Cine a mers des la plimbare?|Selma|Rolf|Ivo
+Für Rolf war die erste Woche schwer.|Pentru Rolf prima săptămână a fost grea.
-Ivo hat niemandem davon erzählt.|Ivo nu a spus nimănui.
?Was hat Ivo gekauft?|Ce și-a cumpărat Ivo?|ein Fahrrad|Zigaretten|Sportschuhe
*Die erste Woche war schrecklich, aber dann wurde es leichter.
*Mir hat Sport geholfen.
@k-a2-4|Dialog|Die Hose passt nicht
Verkäufer: Kann ich Ihnen helfen?
Kundin: Ja, ich habe diese Hose gestern gekauft, aber sie ist mir zu eng.
Verkäufer: Möchten Sie sie umtauschen?
Kundin: Gern. Haben Sie die gleiche Hose eine Nummer größer?
Verkäufer: In Schwarz leider nicht mehr. Aber in Dunkelblau.
Kundin: Dunkelblau gefällt mir sogar besser. Kann ich sie anprobieren?
Verkäufer: Natürlich, die Kabinen sind dort hinten. Haben Sie den Kassenbon dabei?
Kundin: Ja, hier bitte.
=
Vânzătorul: Vă pot ajuta?
Clienta: Da, am cumpărat ieri acești pantaloni, dar îmi sunt prea strâmți.
Vânzătorul: Doriți să-i schimbați?
Clienta: Cu plăcere. Aveți aceiași pantaloni cu un număr mai mare?
Vânzătorul: Pe negru, din păcate, nu mai avem. Dar pe bleumarin, da.
Clienta: Bleumarinul îmi place chiar mai mult. Pot să-i probez?
Vânzătorul: Desigur, cabinele sunt acolo în spate. Aveți bonul la dvs.?
Clienta: Da, poftim.
?Warum kommt die Kundin?|De ce vine clienta?|Die Hose ist zu eng.|Die Hose ist kaputt.|Die Hose war zu teuer.
-Die schwarze Hose gibt es in der richtigen Größe.|Pantalonii negri există pe mărimea potrivită.
+Dunkelblau gefällt ihr besser.|Bleumarinul îi place mai mult.
?Was hat sie dabei?|Ce are la ea?|den Kassenbon|den Ausweis|das Geld
*Möchten Sie sie umtauschen?
*Kann ich sie anprobieren?
@k-a2-4|Bewertung|Drei Sterne für das „Olivenhaus“
Letzten Samstag waren wir zu viert im „Olivenhaus“. Das Lokal ist gemütlich und die Bedienung war freundlich. Leider mussten wir fast eine Stunde auf das Essen warten. Meine Nudeln waren lecker, aber das Fleisch von meinem Freund war kalt. Der Kellner hat sich entschuldigt und uns einen Nachtisch geschenkt. Die Preise sind günstiger als in anderen Restaurants im Zentrum. Wir kommen vielleicht wieder, aber dann unter der Woche, wenn weniger los ist.
=
Sâmbăta trecută am fost patru persoane la „Olivenhaus”. Localul e primitor, iar servirea a fost amabilă. Din păcate a trebuit să așteptăm aproape o oră mâncarea. Pastele mele au fost gustoase, dar carnea prietenului meu era rece. Chelnerul și-a cerut scuze și ne-a oferit un desert. Prețurile sunt mai mici decât în alte restaurante din centru. Poate mai venim, dar în timpul săptămânii, când e mai puțin aglomerat.
?Wie lange haben sie gewartet?|Cât au așteptat?|fast eine Stunde|zehn Minuten|zwei Stunden
+Die Bedienung war nett.|Servirea a fost amabilă.
-Das Restaurant ist teurer als andere.|Restaurantul e mai scump decât altele.
?Was haben sie geschenkt bekommen?|Ce au primit gratuit?|einen Nachtisch|eine Flasche Wein|das Essen
*Das Lokal ist gemütlich und die Bedienung war freundlich.
*Der Kellner hat sich entschuldigt.
@k-a2-5|Dialog|Am Hotelempfang
Gast: Guten Abend, ich habe ein Zimmer auf den Namen Varga reserviert.
Rezeption: Einen Moment. Ja, ein Einzelzimmer für drei Nächte. Darf ich Ihren Ausweis sehen?
Gast: Hier, bitte. Ist das Frühstück inklusive?
Rezeption: Ja, von halb sieben bis zehn Uhr im Erdgeschoss.
Gast: Ich muss am Freitag schon um sechs zum Flughafen. Wie komme ich am besten dorthin?
Rezeption: Nehmen Sie den Bus 21. Er hält direkt vor dem Hotel. Wir können Ihnen auch ein Frühstückspaket machen.
Gast: Das wäre sehr nett, danke.
=
Oaspetele: Bună seara, am rezervat o cameră pe numele Varga.
Recepția: Un moment. Da, o cameră single pentru trei nopți. Pot să văd actul dvs.?
Oaspetele: Poftim. Micul dejun e inclus?
Recepția: Da, de la șase și jumătate la zece, la parter.
Oaspetele: Vineri trebuie să plec la aeroport deja la șase. Cum ajung cel mai bine acolo?
Recepția: Luați autobuzul 21. Oprește chiar în fața hotelului. Vă putem face și un pachet pentru micul dejun.
Oaspetele: Ar fi foarte amabil, mulțumesc.
?Wie lange bleibt der Gast?|Cât stă oaspetele?|drei Nächte|eine Nacht|eine Woche
-Das Frühstück kostet extra.|Micul dejun costă separat.
?Wie kommt er zum Flughafen?|Cum ajunge la aeroport?|mit dem Bus|mit dem Taxi|mit dem Zug
+Am Freitag bekommt er ein Frühstückspaket.|Vineri primește un pachet cu micul dejun.
*Darf ich Ihren Ausweis sehen?
*Er hält direkt vor dem Hotel.
@k-a2-5|Blog|Mit dem Rad an der Donau
Tag 3: Heute sind wir 55 Kilometer gefahren. Am Morgen war es neblig und kühl, aber gegen Mittag kam die Sonne. Der Weg an der Donau ist flach und sehr schön. In Melk haben wir das berühmte Kloster besichtigt. Danach hatte Pia eine Panne: Ihr Reifen war kaputt. Zum Glück hat uns ein älterer Mann geholfen, denn wir hatten kein Werkzeug dabei. Jetzt sitzen wir müde, aber glücklich auf dem Campingplatz. Wenn es morgen regnet, bleiben wir hier.
=
Ziua 3: Azi am mers 55 de kilometri. Dimineața a fost ceață și răcoare, dar spre prânz a apărut soarele. Drumul de-a lungul Dunării e plat și foarte frumos. La Melk am vizitat celebra mănăstire. Apoi Pia a avut o pană: i s-a stricat cauciucul. Din fericire ne-a ajutat un domn mai în vârstă, căci nu aveam unelte la noi. Acum stăm obosiți, dar fericiți la camping. Dacă plouă mâine, rămânem aici.
?Wie war das Wetter am Morgen?|Cum a fost vremea dimineața?|neblig|sonnig|heiß
-Der Weg geht über viele Berge.|Drumul trece peste mulți munți.
?Was war das Problem?|Care a fost problema?|ein kaputter Reifen|kein Hotel|starker Regen
+Ein Mann hat ihnen geholfen.|I-a ajutat un bărbat.
*Der Weg an der Donau ist flach und sehr schön.
*Wenn es morgen regnet, bleiben wir hier.
@k-a2-6|Dialog|Kann ich am Freitag freihaben?
Elif: Herr Krause, haben Sie kurz Zeit?
Herr Krause: Ja, worum geht es?
Elif: Ich möchte am Freitag gern freinehmen, weil meine Schwester heiratet.
Herr Krause: Oh, wie schön! Aber am Freitag kommt der große Kunde aus Prag.
Elif: Ich weiß. Mario hat gesagt, dass er die Präsentation übernehmen kann.
Herr Krause: Gut, wenn Mario das macht, ist es kein Problem. Schicken Sie mir bitte den Antrag.
Elif: Den habe ich gestern schon geschickt. Vielen Dank!
=
Elif: Domnule Krause, aveți puțin timp?
Domnul Krause: Da, despre ce e vorba?
Elif: Aș dori să-mi iau liber vineri, pentru că se căsătorește sora mea.
Domnul Krause: Oh, ce frumos! Dar vineri vine clientul cel mare din Praga.
Elif: Știu. Mario a spus că poate prelua prezentarea.
Domnul Krause: Bine, dacă o face Mario, nu e nicio problemă. Trimiteți-mi, vă rog, cererea.
Elif: Am trimis-o deja ieri. Mulțumesc mult!
?Warum möchte Elif freihaben?|De ce vrea Elif liber?|Ihre Schwester heiratet.|Sie ist krank.|Sie fährt nach Prag.
+Am Freitag kommt ein wichtiger Kunde.|Vineri vine un client important.
?Wer macht die Präsentation?|Cine face prezentarea?|Mario|Elif|Herr Krause
-Elif muss den Antrag noch schreiben.|Elif trebuie să mai scrie cererea.
*Schicken Sie mir bitte den Antrag.
*Den habe ich gestern schon geschickt.
@k-a2-6|Text|Ein ungewöhnlicher Beruf
Hauke ist Leuchtturmwärter auf einer kleinen Insel in der Nordsee. Früher musste ein Wärter jede Nacht das Licht kontrollieren. Heute funktioniert alles automatisch. Hauke repariert die Technik, putzt die Fenster und zeigt Touristen den Turm. 172 Stufen muss er jeden Tag hinaufgehen, manchmal dreimal. Im Sommer kommen viele Besucher, im Winter ist er oft allein. „Mir ist nie langweilig“, sagt er. „Ich lese viel und beobachte die Vögel.“ Nur den Zahnarzt gibt es auf der Insel nicht.
=
Hauke e paznic de far pe o insulă mică din Marea Nordului. Înainte, paznicul trebuia să verifice lumina în fiecare noapte. Azi totul funcționează automat. Hauke repară tehnica, spală geamurile și le arată turiștilor turnul. Trebuie să urce zilnic 172 de trepte, uneori de trei ori. Vara vin mulți vizitatori, iarna e des singur. „Nu mă plictisesc niciodată”, spune el. „Citesc mult și urmăresc păsările.” Doar dentist nu există pe insulă.
?Wo arbeitet Hauke?|Unde lucrează Hauke?|auf einer Insel|in Hamburg|auf einem Schiff
-Er muss das Licht jede Nacht selbst einschalten.|Trebuie să aprindă singur lumina în fiecare noapte.
+Im Winter ist er oft allein.|Iarna e des singur.
?Was gibt es auf der Insel nicht?|Ce nu există pe insulă?|einen Zahnarzt|Touristen|Vögel
*Heute funktioniert alles automatisch.
*Im Sommer kommen viele Besucher.
@k-a2-7|Dialog|Das falsche Paket
Hotline: Kundenservice, guten Tag. Was kann ich für Sie tun?
Herr Albers: Ich habe ein Paket bekommen, aber es ist das falsche.
Hotline: Das tut mir leid. Was haben Sie bestellt?
Herr Albers: Einen Kopfhörer. Im Paket war aber eine Tastatur.
Hotline: Können Sie mir bitte die Bestellnummer sagen?
Herr Albers: Ja, 4 0 8 8 1.
Hotline: Danke. Wir schicken Ihnen den Kopfhörer heute noch. Die Tastatur schicken Sie bitte kostenlos zurück.
Herr Albers: Und wann kommt der Kopfhörer an?
Hotline: Spätestens am Donnerstag.
=
Hotline: Serviciul clienți, bună ziua. Cu ce vă pot ajuta?
Domnul Albers: Am primit un pachet, dar e cel greșit.
Hotline: Îmi pare rău. Ce ați comandat?
Domnul Albers: Niște căști. În pachet era însă o tastatură.
Hotline: Îmi puteți spune, vă rog, numărul comenzii?
Domnul Albers: Da, 4 0 8 8 1.
Hotline: Mulțumesc. Vă trimitem căștile chiar azi. Tastatura o trimiteți, vă rog, gratuit înapoi.
Domnul Albers: Și când ajung căștile?
Hotline: Cel târziu joi.
?Was hat Herr Albers bestellt?|Ce a comandat domnul Albers?|einen Kopfhörer|eine Tastatur|ein Handy
-Er muss für das Zurückschicken bezahlen.|Trebuie să plătească returul.
+Er bekommt den Kopfhörer spätestens am Donnerstag.|Primește căștile cel târziu joi.
?Wonach fragt die Hotline?|Ce întreabă operatorul?|nach der Bestellnummer|nach der Adresse|nach dem Preis
*Ich habe ein Paket bekommen, aber es ist das falsche.
*Im Paket war aber eine Tastatur.
@k-a2-7|Artikel|Briefe schreiben ist wieder modern
Wer schreibt heute noch Briefe? Mehr Menschen, als man denkt. In Hannover treffen sich jeden ersten Sonntag im Monat rund dreißig Leute in einem Café, um Briefe zu schreiben. „Eine Nachricht auf dem Handy vergesse ich schnell“, sagt Studentin Lotte. „Aber einen Brief lese ich dreimal.“ Manche schreiben an ihre Großeltern, andere an Fremde in anderen Ländern. Das Café schenkt den Gästen Papier und Briefumschläge. Nur die Briefmarken muss man selbst bezahlen.
=
Cine mai scrie azi scrisori? Mai mulți oameni decât s-ar crede. La Hanovra, în prima duminică din lună, vreo treizeci de oameni se întâlnesc într-o cafenea ca să scrie scrisori. „Un mesaj pe telefon îl uit repede”, spune studenta Lotte. „Dar o scrisoare o citesc de trei ori.” Unii le scriu bunicilor, alții unor necunoscuți din alte țări. Cafeneaua le oferă oaspeților hârtie și plicuri. Doar timbrele trebuie plătite.
?Wie oft treffen sich die Leute?|Cât de des se întâlnesc oamenii?|einmal im Monat|jeden Sonntag|einmal im Jahr
+Lotte liest Briefe mehrmals.|Lotte citește scrisorile de mai multe ori.
-Alle schreiben nur an Verwandte.|Toți scriu doar rudelor.
?Was müssen die Gäste selbst bezahlen?|Ce trebuie să plătească oaspeții?|die Briefmarken|das Papier|die Briefumschläge
*Eine Nachricht auf dem Handy vergesse ich schnell.
*Das Café schenkt den Gästen Papier und Briefumschläge.
@k-a2-8|Dialog|Beim Bürgeramt
Beamtin: Nummer 57, bitte! Guten Tag.
Frau Mensah: Guten Tag. Ich bin umgezogen und möchte mich anmelden.
Beamtin: Haben Sie das Formular ausgefüllt?
Frau Mensah: Ja. Aber diese Frage habe ich nicht verstanden: „Tag des Einzugs“.
Beamtin: Das ist der Tag, an dem Sie in die Wohnung gezogen sind.
Frau Mensah: Ach so, das war der erste Oktober.
Beamtin: Gut. Dann brauche ich noch Ihren Pass und die Bestätigung vom Vermieter.
Frau Mensah: Die Bestätigung habe ich leider vergessen. Muss ich noch einmal kommen?
Beamtin: Nein, Sie können sie per E-Mail schicken.
=
Funcționara: Numărul 57, vă rog! Bună ziua.
Doamna Mensah: Bună ziua. M-am mutat și vreau să mă înregistrez.
Funcționara: Ați completat formularul?
Doamna Mensah: Da. Dar n-am înțeles întrebarea asta: „Tag des Einzugs”.
Funcționara: E ziua în care v-ați mutat în locuință.
Doamna Mensah: A, așa, a fost întâi octombrie.
Funcționara: Bine. Atunci mai am nevoie de pașaport și de confirmarea de la proprietar.
Doamna Mensah: Confirmarea, din păcate, am uitat-o. Trebuie să mai vin o dată?
Funcționara: Nu, o puteți trimite pe e-mail.
?Was möchte Frau Mensah?|Ce dorește doamna Mensah?|sich anmelden|einen Pass bekommen|eine Wohnung suchen
+Sie ist am 1. Oktober eingezogen.|S-a mutat pe 1 octombrie.
?Was hat sie vergessen?|Ce a uitat?|die Bestätigung vom Vermieter|den Pass|das Formular
-Sie muss noch einmal zum Amt kommen.|Trebuie să mai vină o dată la oficiu.
*Ich bin umgezogen und möchte mich anmelden.
*Haben Sie das Formular ausgefüllt?
@k-a2-8|Ratgeber|Fünf Tipps zum Sparen
1. Schreiben Sie einen Monat lang alle Ausgaben auf. So sehen Sie, wo Ihr Geld bleibt.
2. Machen Sie vor dem Einkauf eine Liste und gehen Sie nie hungrig in den Supermarkt.
3. Vergleichen Sie Ihren Strom- und Handyvertrag einmal im Jahr mit anderen Angeboten.
4. Überweisen Sie am Anfang des Monats Geld auf ein Sparkonto, nicht am Ende.
5. Kochen Sie zu Hause. Wer jeden Tag im Büro isst, gibt schnell 200 Euro im Monat aus.
=
1. Notați timp de o lună toate cheltuielile. Așa vedeți unde se duc banii.
2. Faceți o listă înainte de cumpărături și nu mergeți niciodată flămând la supermarket.
3. Comparați o dată pe an contractul de curent și de telefon cu alte oferte.
4. Transferați bani într-un cont de economii la începutul lunii, nu la sfârșit.
5. Gătiți acasă. Cine mănâncă zilnic la birou cheltuiește repede 200 de euro pe lună.
?Was soll man einen Monat lang machen?|Ce ar trebui făcut timp de o lună?|alle Ausgaben aufschreiben|nichts kaufen|im Büro essen
-Man soll hungrig einkaufen gehen.|Ar trebui să mergi flămând la cumpărături.
?Wann soll man Geld auf das Sparkonto überweisen?|Când trebuie transferați banii în contul de economii?|am Monatsanfang|am Monatsende|am Jahresende
+Zu Hause kochen spart Geld.|Gătitul acasă economisește bani.
*So sehen Sie, wo Ihr Geld bleibt.
*Kochen Sie zu Hause.
@k-a2-9|Dialog|Zwei Karten für das Konzert
Marlene: Stell dir vor, ich habe zwei Karten für das Konzert gewonnen!
Kofi: Wirklich? Für welches Konzert?
Marlene: Am 12. Mai in der Stadthalle, eine Jazzband aus Kuba. Hast du Lust?
Kofi: Eigentlich mag ich lieber Rock. Aber Livemusik ist immer gut.
Marlene: Es beginnt um acht. Wir könnten vorher etwas essen gehen.
Kofi: Gern. Deshalb esse ich an dem Tag kein Mittagessen!
Marlene: Einverstanden. Du bezahlst das Essen und ich bringe die Karten mit.
=
Marlene: Imaginează-ți, am câștigat două bilete la concert!
Kofi: Serios? La ce concert?
Marlene: Pe 12 mai la Stadthalle, o trupă de jazz din Cuba. Ai chef?
Kofi: De fapt îmi place mai mult rockul. Dar muzica live e mereu bună.
Marlene: Începe la opt. Am putea merge înainte să mâncăm ceva.
Kofi: Cu plăcere. De aceea nu iau prânzul în ziua aia!
Marlene: De acord. Tu plătești masa și eu aduc biletele.
?Woher hat Marlene die Karten?|De unde are Marlene biletele?|Sie hat sie gewonnen.|Sie hat sie gekauft.|Kofi hat sie geschenkt.
-Kofi hört am liebsten Jazz.|Kofi ascultă cel mai mult jazz.
+Vor dem Konzert gehen sie essen.|Înainte de concert merg să mănânce.
?Was bezahlt Kofi?|Ce plătește Kofi?|das Essen|die Karten|das Taxi
*Livemusik ist immer gut.
*Wir könnten vorher etwas essen gehen.
@k-a2-9|Text|Das Theater ohne Bühne
In Freiburg gibt es ein besonderes Theater. Es hat keine Bühne und keine festen Plätze. Die Schauspieler spielen in Straßenbahnen, in Gärten oder in leeren Geschäften. Die Zuschauer gehen mit und stehen manchmal mitten in der Szene. „Zuerst war ich nervös“, erzählt eine Besucherin, „aber dann habe ich sogar mitgespielt.“ Eine Karte kostet zwölf Euro, Schüler zahlen die Hälfte. Im Winter macht das Theater Pause, denn die meisten Stücke finden draußen statt.
=
La Freiburg există un teatru deosebit. Nu are scenă și nici locuri fixe. Actorii joacă în tramvaie, în grădini sau în magazine goale. Spectatorii merg cu ei și uneori stau chiar în mijlocul scenei. „La început am avut emoții”, povestește o vizitatoare, „dar apoi am jucat și eu.” Un bilet costă doisprezece euro, elevii plătesc jumătate. Iarna teatrul face pauză, pentru că majoritatea pieselor se joacă afară.
?Was fehlt in diesem Theater?|Ce lipsește în acest teatru?|die Bühne|die Schauspieler|die Zuschauer
+Schüler bezahlen sechs Euro.|Elevii plătesc șase euro.
-Das Theater spielt das ganze Jahr.|Teatrul joacă tot anul.
?Wo spielen die Schauspieler zum Beispiel?|Unde joacă actorii, de exemplu?|in der Straßenbahn|im Kino|in der Schule
*Die Zuschauer gehen mit und stehen manchmal mitten in der Szene.
*Es hat keine Bühne und keine festen Plätze.
`, 'A2');
