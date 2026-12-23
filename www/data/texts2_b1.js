// Texte și dialoguri suplimentare B1 (câte două pe capitol). Format: textdsl.js
import { parse } from './textdsl.js';
export default parse(`
@k-b1-1|Dialog|Der Ring im Brot
Enkelin: Opa, wie hast du Oma eigentlich kennengelernt?
Opa: Das ist eine lustige Geschichte. Ich arbeitete damals in einer Bäckerei. Eines Tages kam eine junge Frau herein und war ganz aufgeregt.
Enkelin: Warum denn?
Opa: Sie hatte am Vortag ein Brot gekauft und darin einen Ring gefunden. Meinen Ring! Ich hatte ihn beim Backen verloren und überall gesucht.
Enkelin: Und sie hat ihn zurückgebracht?
Opa: Ja. Aus Dankbarkeit lud ich sie zum Kaffee ein. Ein Jahr später haben wir geheiratet.
Enkelin: Und der Ring?
Opa: Den trägt sie bis heute.
=
Nepoata: Bunicule, cum ai cunoscut-o de fapt pe bunica?
Bunicul: E o poveste amuzantă. Pe atunci lucram într-o brutărie. Într-o zi a intrat o tânără, foarte agitată.
Nepoata: De ce?
Bunicul: Cumpărase cu o zi înainte o pâine și găsise în ea un inel. Inelul meu! Îl pierdusem la copt și îl căutasem peste tot.
Nepoata: Și ți l-a adus înapoi?
Bunicul: Da. Drept mulțumire am invitat-o la o cafea. Un an mai târziu ne-am căsătorit.
Nepoata: Și inelul?
Bunicul: Îl poartă până azi.
?Wo arbeitete der Opa damals?|Unde lucra bunicul pe atunci?|in einer Bäckerei|in einem Café|bei einem Juwelier
+Der Ring gehörte dem Opa.|Inelul era al bunicului.
-Die Frau wollte den Ring behalten.|Femeia voia să păstreze inelul.
?Warum lud er sie zum Kaffee ein?|De ce a invitat-o la cafea?|weil er ihr dankbar war|weil sie Hunger hatte|weil er Geburtstag hatte
*Ich hatte ihn beim Backen verloren und überall gesucht.
*Ein Jahr später haben wir geheiratet.
@k-b1-1|Erzählung|Der Koffer
Als meine Großmutter ihre Wohnung verließ, um ins Altersheim zu ziehen, half ich ihr beim Packen. Unter dem Bett fand ich einen kleinen, braunen Koffer. „Den kannst du wegwerfen“, sagte sie, doch ihre Stimme klang seltsam. Ich öffnete ihn trotzdem. Darin lagen ein Paar Tanzschuhe, eine Zugfahrkarte nach Paris und ein Vertrag. Großmutter setzte sich. Mit zwanzig hatte sie eine Stelle als Tänzerin bekommen, aber am Tag der Abreise war ihr Vater krank geworden. Sie blieb. „Hast du es bereut?“, fragte ich. Sie überlegte lange. „Nein“, sagte sie schließlich. „Aber die Schuhe konnte ich nie wegwerfen.“ Im Frühling sind wir zusammen nach Paris gefahren.
=
Când bunica mea și-a părăsit locuința ca să se mute la căminul de bătrâni, am ajutat-o la împachetat. Sub pat am găsit o valiză mică, maro. „Pe aia poți s-o arunci”, a spus ea, dar vocea îi suna ciudat. Am deschis-o totuși. Înăuntru erau o pereche de pantofi de dans, un bilet de tren la Paris și un contract. Bunica s-a așezat. La douăzeci de ani primise un post de dansatoare, dar în ziua plecării tatăl ei se îmbolnăvise. A rămas. „Ai regretat?”, am întrebat. S-a gândit mult. „Nu”, a spus în cele din urmă. „Dar pantofii n-am putut să-i arunc niciodată.” În primăvară am mers împreună la Paris.
?Wo lag der Koffer?|Unde era valiza?|unter dem Bett|im Keller|auf dem Schrank
?Warum ist die Großmutter nicht nach Paris gefahren?|De ce n-a mers bunica la Paris?|Ihr Vater wurde krank.|Sie hatte kein Geld.|Sie wollte nicht mehr tanzen.
-Sie hat ihre Entscheidung sehr bereut.|Și-a regretat mult decizia.
+Später fuhren sie gemeinsam nach Paris.|Mai târziu au mers împreună la Paris.
*Unter dem Bett fand ich einen kleinen, braunen Koffer.
*Aber die Schuhe konnte ich nie wegwerfen.
@k-b1-2|Dialog|Das Vorstellungsgespräch
Frau Reuter: Herr Petrov, warum haben Sie sich gerade bei uns beworben?
Herr Petrov: Weil mir gefällt, dass Ihre Firma auf nachhaltige Produkte achtet. Außerdem suche ich eine Aufgabe mit mehr Verantwortung.
Frau Reuter: Sie haben zuletzt fünf Jahre in einem Hotel gearbeitet. Was war dort Ihre Aufgabe?
Herr Petrov: Ich habe den Empfang geleitet und neue Mitarbeiter eingearbeitet.
Frau Reuter: Und was würden Sie als Ihre Schwäche bezeichnen?
Herr Petrov: Ich bin manchmal ungeduldig, wenn etwas nicht vorangeht. Aber ich arbeite daran.
Frau Reuter: Haben Sie noch Fragen an uns?
Herr Petrov: Ja, wie lange dauert die Probezeit?
Frau Reuter: Sechs Monate. Wir melden uns bis Ende der Woche.
=
Doamna Reuter: Domnule Petrov, de ce ați candidat tocmai la noi?
Domnul Petrov: Pentru că îmi place că firma dvs. pune accent pe produse sustenabile. În plus, caut un post cu mai multă responsabilitate.
Doamna Reuter: Ultima dată ați lucrat cinci ani într-un hotel. Care era sarcina dvs. acolo?
Domnul Petrov: Conduceam recepția și îi instruiam pe angajații noi.
Doamna Reuter: Și ce ați numi drept slăbiciunea dvs.?
Domnul Petrov: Uneori sunt nerăbdător când ceva nu avansează. Dar lucrez la asta.
Doamna Reuter: Mai aveți întrebări pentru noi?
Domnul Petrov: Da, cât durează perioada de probă?
Doamna Reuter: Șase luni. Vă contactăm până la sfârșitul săptămânii.
?Was gefällt Herrn Petrov an der Firma?|Ce îi place domnului Petrov la firmă?|die nachhaltigen Produkte|das hohe Gehalt|die kurze Probezeit
+Er hat neue Kollegen eingearbeitet.|A instruit colegi noi.
?Was nennt er als Schwäche?|Ce numește drept slăbiciune?|Er ist manchmal ungeduldig.|Er kommt oft zu spät.|Er arbeitet ungern im Team.
-Die Probezeit dauert drei Monate.|Perioada de probă durează trei luni.
*Wir melden uns bis Ende der Woche.
*Ich habe den Empfang geleitet und neue Mitarbeiter eingearbeitet.
@k-b1-2|E-Mail|Schichttausch
Liebe Kolleginnen und Kollegen,
wie ihr wisst, wird unser Lager ab dem 4. November umgebaut. Während der Arbeiten können wir nur den Eingang an der Rückseite benutzen. Die Frühschicht beginnt deshalb eine halbe Stunde später, also um 6.30 Uhr. Wer aus familiären Gründen mit der neuen Zeit Schwierigkeiten hat, meldet sich bitte bis Freitag bei mir. Wir finden bestimmt eine Lösung. Schichten könnt ihr weiterhin untereinander tauschen, allerdings müsst ihr den Tausch spätestens zwei Tage vorher in die Liste eintragen. Der Umbau dauert voraussichtlich drei Wochen. Danke für eure Geduld!
Henning Vogt
=
Dragi colegi,
după cum știți, depozitul nostru va fi reamenajat din 4 noiembrie. În timpul lucrărilor putem folosi doar intrarea din spate. De aceea tura de dimineață începe cu o jumătate de oră mai târziu, adică la 6:30. Cine are dificultăți cu noul program din motive familiale e rugat să mă anunțe până vineri. Găsim cu siguranță o soluție. Turele le puteți schimba între voi în continuare, dar schimbul trebuie trecut pe listă cu cel puțin două zile înainte. Reamenajarea durează probabil trei săptămâni. Mulțumesc pentru răbdare!
Henning Vogt
?Warum ändert sich die Arbeitszeit?|De ce se schimbă programul?|wegen des Umbaus|wegen der Feiertage|wegen neuer Mitarbeiter
-Die Frühschicht beginnt früher als sonst.|Tura de dimineață începe mai devreme ca de obicei.
?Was muss man beim Tausch beachten?|La ce trebuie să fii atent la schimb?|Man muss ihn zwei Tage vorher eintragen.|Der Chef muss unterschreiben.|Er ist nur freitags möglich.
+Der Umbau dauert etwa drei Wochen.|Reamenajarea durează circa trei săptămâni.
*Wir finden bestimmt eine Lösung.
*Der Umbau dauert voraussichtlich drei Wochen.
@k-b1-3|Dialog|Das Update
Jana: Seit dem Update gestern öffnet sich das Programm nicht mehr. Ist das bei dir auch so?
Milan: Nein, bei mir läuft es. Hast du den Rechner neu gestartet?
Jana: Schon zweimal. Es erscheint nur eine Fehlermeldung.
Milan: Was steht denn da genau?
Jana: „Die Datei konnte nicht gefunden werden.“
Milan: Dann ist beim Update wahrscheinlich etwas nicht richtig installiert worden. Am besten wird das Programm komplett entfernt und neu installiert.
Jana: Gehen dabei meine Daten verloren?
Milan: Nein, die werden auf dem Server gespeichert. Aber mach zur Sicherheit vorher eine Kopie.
Jana: Gut, dann probiere ich das nach der Mittagspause.
=
Jana: De la actualizarea de ieri programul nu se mai deschide. E și la tine așa?
Milan: Nu, la mine merge. Ai repornit calculatorul?
Jana: Deja de două ori. Apare doar un mesaj de eroare.
Milan: Ce scrie exact?
Jana: „Fișierul nu a putut fi găsit.”
Milan: Atunci probabil că la actualizare ceva nu s-a instalat corect. Cel mai bine programul se șterge complet și se instalează din nou.
Jana: Îmi pierd datele?
Milan: Nu, se salvează pe server. Dar fă înainte o copie, pentru siguranță.
Jana: Bine, atunci încerc după pauza de prânz.
?Seit wann hat Jana das Problem?|De când are Jana problema?|seit dem Update|seit heute Morgen|seit einer Woche
-Milan hat das gleiche Problem.|Milan are aceeași problemă.
?Was empfiehlt Milan?|Ce recomandă Milan?|das Programm neu zu installieren|einen neuen Rechner zu kaufen|den Kundendienst anzurufen
+Die Daten sind auf dem Server gespeichert.|Datele sunt salvate pe server.
*Es erscheint nur eine Fehlermeldung.
*Aber mach zur Sicherheit vorher eine Kopie.
@k-b1-3|Artikel|Vom alten Handy zum neuen Rohstoff
Was passiert mit einem alten Handy, wenn es richtig entsorgt wird? Zuerst werden die Geräte gesammelt und geprüft. Funktionieren sie noch, werden die Daten gelöscht und das Handy wird wieder verkauft. Defekte Geräte werden in einer Fabrik zerlegt. Der Akku muss von Hand entfernt werden, weil er brennen kann. Danach werden die Teile zerkleinert und sortiert. Aus ungefähr 40 Handys kann ein Gramm Gold gewonnen werden. Trotzdem liegen in vielen Schubladen alte Telefone, die niemand mehr benutzt. Dabei ist die Rückgabe einfach: Größere Elektronikgeschäfte müssen alte Geräte kostenlos annehmen.
=
Ce se întâmplă cu un telefon vechi când e aruncat corect? Mai întâi aparatele sunt colectate și verificate. Dacă mai funcționează, datele sunt șterse și telefonul e revândut. Aparatele defecte sunt demontate într-o fabrică. Bateria trebuie scoasă manual, pentru că poate lua foc. Apoi piesele sunt mărunțite și sortate. Din aproximativ 40 de telefoane se poate obține un gram de aur. Cu toate acestea, în multe sertare zac telefoane vechi pe care nu le mai folosește nimeni. Și totuși, returnarea e simplă: magazinele mai mari de electronice trebuie să primească gratuit aparatele vechi.
?Was passiert mit Handys, die noch funktionieren?|Ce se întâmplă cu telefoanele care mai funcționează?|Sie werden wieder verkauft.|Sie werden zerlegt.|Sie werden verschenkt.
+Der Akku wird von Hand entfernt.|Bateria e scoasă manual.
-Für die Rückgabe muss man bezahlen.|Pentru returnare trebuie să plătești.
?Wie viele Handys braucht man für ein Gramm Gold?|Câte telefoane sunt necesare pentru un gram de aur?|etwa 40|etwa 4|etwa 400
*Defekte Geräte werden in einer Fabrik zerlegt.
*Dabei ist die Rückgabe einfach.
@k-b1-4|Dialog|Die geliehene Bohrmaschine
Frau Winter: Guten Abend, Herr Sahin. Sie erinnern sich bestimmt an die Bohrmaschine, die ich Ihnen geliehen habe?
Herr Sahin: Ach ja, natürlich! Es ist mir sehr peinlich, dass sie noch bei mir liegt.
Frau Winter: Kein Problem. Aber mein Sohn, der gerade umzieht, braucht sie am Wochenende.
Herr Sahin: Ich muss Ihnen etwas sagen. Das Kabel, das vorher schon beschädigt war, ist jetzt ganz kaputt.
Frau Winter: Oh. Kann man es reparieren?
Herr Sahin: Ein Freund, mit dem ich zusammenarbeite, macht das morgen. Und die Kosten übernehme ich.
Frau Winter: Das ist wirklich nett von Ihnen.
Herr Sahin: Das ist doch selbstverständlich. Darf ich Ihrem Sohn beim Umzug helfen?
=
Doamna Winter: Bună seara, domnule Sahin. Vă amintiți, desigur, de bormașina pe care v-am împrumutat-o?
Domnul Sahin: A, da, sigur! Mi-e foarte jenă că e încă la mine.
Doamna Winter: Nicio problemă. Dar fiul meu, care tocmai se mută, are nevoie de ea în weekend.
Domnul Sahin: Trebuie să vă spun ceva. Cablul, care era deja deteriorat, e acum complet stricat.
Doamna Winter: Oh. Se poate repara?
Domnul Sahin: Un prieten cu care lucrez îl repară mâine. Și cheltuielile le suport eu.
Doamna Winter: E chiar drăguț din partea dvs.
Domnul Sahin: E de la sine înțeles. Pot să-l ajut pe fiul dvs. la mutare?
?Warum braucht Frau Winter die Bohrmaschine?|De ce are nevoie doamna Winter de bormașină?|Ihr Sohn zieht um.|Sie will sie verkaufen.|Sie renoviert ihre Küche.
+Das Kabel war schon vorher beschädigt.|Cablul era deteriorat deja înainte.
-Frau Winter muss die Reparatur bezahlen.|Doamna Winter trebuie să plătească reparația.
?Was bietet Herr Sahin am Ende an?|Ce oferă domnul Sahin la final?|beim Umzug zu helfen|eine neue Maschine zu kaufen|zum Essen einzuladen
*Es ist mir sehr peinlich, dass sie noch bei mir liegt.
*Und die Kosten übernehme ich.
@k-b1-4|Text|Die Wohngemeinschaft der Generationen
Die Studentin Leonie wohnt mit der 78-jährigen Frau Hartmann zusammen, die nach dem Tod ihres Mannes nicht mehr allein leben wollte. Die Idee, die hinter dem Projekt steht, ist einfach: Junge Leute, die eine günstige Wohnung suchen, bekommen ein Zimmer bei älteren Menschen. Statt Miete zu bezahlen, helfen sie im Haushalt. Pro Quadratmeter leistet Leonie eine Stunde Hilfe im Monat. Sie kauft ein, geht mit dem Hund spazieren und erklärt das Tablet, mit dem Frau Hartmann ihre Enkel anruft. Pflege gehört nicht zu ihren Aufgaben. „Am Anfang war es ungewohnt“, sagt Leonie. „Jetzt ist sie jemand, dem ich alles erzählen kann.“
=
Studenta Leonie locuiește cu doamna Hartmann, de 78 de ani, care după moartea soțului n-a mai vrut să trăiască singură. Ideea din spatele proiectului e simplă: tinerii care caută o locuință ieftină primesc o cameră la oameni în vârstă. În loc să plătească chirie, ajută în gospodărie. Pentru fiecare metru pătrat, Leonie oferă o oră de ajutor pe lună. Face cumpărături, plimbă câinele și îi explică tableta cu care doamna Hartmann își sună nepoții. Îngrijirea nu face parte din sarcinile ei. „La început a fost neobișnuit”, spune Leonie. „Acum e cineva căruia îi pot povesti orice.”
?Warum wollte Frau Hartmann nicht allein leben?|De ce nu voia doamna Hartmann să trăiască singură?|Ihr Mann ist gestorben.|Die Miete war zu hoch.|Sie ist krank.
?Womit „bezahlt“ Leonie das Zimmer?|Cu ce „plătește” Leonie camera?|mit Hilfe im Haushalt|mit 300 Euro im Monat|mit Nachhilfestunden
-Leonie pflegt Frau Hartmann.|Leonie o îngrijește medical pe doamna Hartmann.
+Leonie vertraut Frau Hartmann.|Leonie are încredere în doamna Hartmann.
*Pflege gehört nicht zu ihren Aufgaben.
*Jetzt ist sie jemand, dem ich alles erzählen kann.
@k-b1-5|Dialog|Studium oder Ausbildung?
Mutter: Hast du dich inzwischen entschieden, Malte?
Malte: Noch nicht. Wenn ich bessere Noten gehabt hätte, hätte ich Medizin studiert.
Mutter: Du könntest doch eine Ausbildung zum Krankenpfleger machen.
Malte: Daran habe ich auch gedacht. Man verdient sofort Geld und sammelt praktische Erfahrung.
Mutter: Und danach könntest du immer noch studieren.
Malte: Stimmt. Mit drei Jahren Berufserfahrung bekommt man leichter einen Studienplatz. Um mehr zu erfahren, gehe ich nächste Woche zu einer Beratung.
Mutter: Gute Idee. Mach doch vorher ein Praktikum, damit du siehst, ob dir die Arbeit liegt.
Malte: Das habe ich schon organisiert. Ich fange am Montag an!
=
Mama: Te-ai hotărât între timp, Malte?
Malte: Încă nu. Dacă aș fi avut note mai bune, aș fi studiat medicina.
Mama: Ai putea totuși să faci o formare de asistent medical.
Malte: M-am gândit și eu la asta. Câștigi imediat bani și aduni experiență practică.
Mama: Și după aceea ai putea oricum să mai studiezi.
Malte: Așa e. Cu trei ani de experiență primești mai ușor un loc la facultate. Ca să aflu mai multe, merg săptămâna viitoare la o consiliere.
Mama: Bună idee. Fă înainte un stagiu, ca să vezi dacă ți se potrivește munca.
Malte: L-am aranjat deja. Încep luni!
?Warum studiert Malte nicht Medizin?|De ce nu studiază Malte medicina?|Seine Noten waren nicht gut genug.|Es dauert ihm zu lange.|Es ist zu teuer.
+In der Ausbildung verdient man Geld.|La formare câștigi bani.
?Was macht Malte nächste Woche?|Ce face Malte săptămâna viitoare?|Er geht zu einer Beratung.|Er beginnt sein Studium.|Er schreibt eine Prüfung.
-Malte muss noch ein Praktikum suchen.|Malte trebuie să mai caute un stagiu.
*Du könntest doch eine Ausbildung zum Krankenpfleger machen.
*Man verdient sofort Geld und sammelt praktische Erfahrung.
@k-b1-5|Ratgeber|Lernen, ohne zu leiden
Viele Menschen lernen kurz vor der Prüfung stundenlang und vergessen danach fast alles. Besser ist es, den Stoff auf mehrere Tage zu verteilen. Wer jeden Tag dreißig Minuten übt, behält mehr als jemand, der an einem Sonntag fünf Stunden am Schreibtisch sitzt. Lesen Sie den Text nicht immer wieder, sondern schließen Sie das Buch und erklären Sie den Inhalt mit eigenen Worten. Dabei merken Sie schnell, was Sie noch nicht verstanden haben. Machen Sie regelmäßig Pausen, um sich zu bewegen, und legen Sie das Handy in ein anderes Zimmer. Und schlafen Sie genug, denn das Gehirn ordnet das Gelernte in der Nacht.
=
Mulți oameni învață ore întregi chiar înainte de examen și uită apoi aproape tot. E mai bine să împărțiți materia pe mai multe zile. Cine exersează zilnic treizeci de minute reține mai mult decât cineva care stă cinci ore la birou într-o duminică. Nu recitiți textul la nesfârșit, ci închideți cartea și explicați conținutul cu propriile cuvinte. Așa observați repede ce n-ați înțeles încă. Faceți pauze regulate ca să vă mișcați și lăsați telefonul în altă cameră. Și dormiți destul, fiindcă noaptea creierul pune în ordine ce ați învățat.
?Wie lernt man laut Text am besten?|Cum se învață cel mai bine, conform textului?|jeden Tag ein bisschen|kurz vor der Prüfung viel|nur am Wochenende
-Man soll den Text immer wieder lesen.|Textul trebuie recitit de nenumărate ori.
+Das Handy soll nicht im gleichen Zimmer sein.|Telefonul nu trebuie să fie în aceeași cameră.
?Warum ist Schlaf wichtig?|De ce e important somnul?|Das Gehirn ordnet das Gelernte.|Man hat weniger Hunger.|Man wird schneller müde.
*Besser ist es, den Stoff auf mehrere Tage zu verteilen.
*Dabei merken Sie schnell, was Sie noch nicht verstanden haben.
@k-b1-6|Dialog|Ich kann nicht abschalten
Beraterin: Herr Moser, erzählen Sie bitte, was Sie zu mir führt.
Herr Moser: Obwohl ich todmüde bin, kann ich abends nicht einschlafen. Ich denke ständig an die Arbeit.
Beraterin: Lesen Sie zu Hause noch berufliche E-Mails?
Herr Moser: Ja, meistens bis ich ins Bett gehe.
Beraterin: Seit wann machen Sie das?
Herr Moser: Seitdem ich die Abteilung leite, also seit einem Jahr.
Beraterin: Versuchen Sie einmal Folgendes: Bevor Sie das Büro verlassen, schreiben Sie auf, was morgen wichtig ist. Danach bleibt das Diensthandy aus.
Herr Moser: Und wenn etwas Dringendes passiert?
Beraterin: Lassen Sie sich nur in echten Notfällen anrufen. Probieren Sie es zwei Wochen lang.
=
Consiliera: Domnule Moser, povestiți-mi, vă rog, ce vă aduce la mine.
Domnul Moser: Deși sunt mort de oboseală, seara nu pot adormi. Mă gândesc mereu la muncă.
Consiliera: Mai citiți acasă e-mailuri de serviciu?
Domnul Moser: Da, de obicei până mă culc.
Consiliera: De când faceți asta?
Domnul Moser: De când conduc departamentul, adică de un an.
Consiliera: Încercați următorul lucru: înainte să plecați de la birou, notați ce e important mâine. După aceea telefonul de serviciu rămâne închis.
Domnul Moser: Și dacă se întâmplă ceva urgent?
Consiliera: Lăsați să fiți sunat doar în urgențe reale. Încercați două săptămâni.
?Was ist Herrn Mosers Problem?|Care e problema domnului Moser?|Er kann nicht einschlafen.|Er steht zu spät auf.|Er hat keine Arbeit.
+Er liest abends E-Mails.|Citește seara e-mailuri.
?Seit wann leitet er die Abteilung?|De când conduce departamentul?|seit einem Jahr|seit zwei Wochen|seit fünf Jahren
-Die Beraterin sagt, er soll kündigen.|Consiliera îi spune să demisioneze.
*Ich denke ständig an die Arbeit.
*Danach bleibt das Diensthandy aus.
@k-b1-6|Interview|Eine Ärztin über das Wandern
Moderator: Frau Doktor Imhof, Sie schicken Ihre Patienten in den Wald. Warum?
Imhof: Weil es wirkt! Schon zwanzig Minuten zwischen Bäumen können helfen, sich zu beruhigen.
Moderator: Reicht nicht auch ein Spaziergang in der Stadt?
Imhof: Bewegung ist immer gut. Aber in der Stadt müssen wir auf den Verkehr achten, während wir im Wald wirklich abschalten können.
Moderator: Muss man dabei sportlich sein?
Imhof: Überhaupt nicht. Lassen Sie sich Zeit. Es geht nicht darum, möglichst viele Kilometer zu machen.
Moderator: Und was machen Sie, wenn es regnet?
Imhof: Dann ziehe ich eine Regenjacke an. Der Wald riecht nie so gut wie nach dem Regen.
=
Moderatorul: Doamnă doctor Imhof, dvs. vă trimiteți pacienții în pădure. De ce?
Imhof: Pentru că funcționează! Doar douăzeci de minute printre copaci pot ajuta să te liniștești.
Moderatorul: Nu ajunge și o plimbare prin oraș?
Imhof: Mișcarea e mereu bună. Dar în oraș trebuie să fim atenți la trafic, în timp ce în pădure ne putem deconecta cu adevărat.
Moderatorul: Trebuie să fii sportiv?
Imhof: Deloc. Nu vă grăbiți. Nu e vorba să faceți cât mai mulți kilometri.
Moderatorul: Și ce faceți când plouă?
Imhof: Îmi pun o geacă de ploaie. Pădurea nu miroase niciodată atât de bine ca după ploaie.
?Was empfiehlt Frau Imhof ihren Patienten?|Ce le recomandă doamna Imhof pacienților?|in den Wald zu gehen|mehr Medikamente|einen Marathon zu laufen
-Man muss dafür sehr sportlich sein.|Trebuie să fii foarte sportiv.
?Was ist in der Stadt anders?|Ce e diferit în oraș?|Man muss auf den Verkehr achten.|Es ist immer kälter.|Man läuft schneller.
+Auch bei Regen geht sie in den Wald.|Merge în pădure și pe ploaie.
*Lassen Sie sich Zeit.
*Der Wald riecht nie so gut wie nach dem Regen.
@k-b1-7|Dialog|Glaubst du das wirklich?
Yannik: Hast du gelesen? Ab nächstem Jahr soll es in unserer Stadt keine Schulferien mehr geben!
Rosa: Das glaube ich nicht. Wo steht das denn?
Yannik: In einer Gruppe im Internet. Der Text wurde schon tausendmal geteilt.
Rosa: Das heißt noch lange nicht, dass es stimmt. Gibt es eine Quelle?
Yannik: Hm, da steht nur: „Ein Lehrer sagt, es sei schon beschlossen.“
Rosa: Kein Name, kein Datum, das ist verdächtig. Schau, auf der Seite der Stadt steht nichts davon.
Yannik: Du hast recht. Ich hätte das vorher prüfen sollen.
Rosa: Am besten schreibst du das auch in die Gruppe. Entweder jemand hat einen Scherz gemacht, oder er wollte Aufmerksamkeit.
=
Yannik: Ai citit? De la anul nu vor mai fi vacanțe școlare în orașul nostru!
Rosa: Nu cred. Unde scrie asta?
Yannik: Într-un grup pe internet. Textul a fost distribuit deja de o mie de ori.
Rosa: Asta nu înseamnă deloc că e adevărat. Există vreo sursă?
Yannik: Hm, scrie doar: „Un profesor spune că s-a hotărât deja.”
Rosa: Niciun nume, nicio dată, e suspect. Uite, pe pagina orașului nu scrie nimic despre asta.
Yannik: Ai dreptate. Ar fi trebuit să verific înainte.
Rosa: Cel mai bine scrii asta și în grup. Ori cineva a făcut o glumă, ori voia atenție.
?Wo hat Yannik die Nachricht gelesen?|Unde a citit Yannik știrea?|in einer Internetgruppe|in der Zeitung|auf der Seite der Stadt
+Rosa findet die Nachricht verdächtig.|Rosei i se pare suspectă știrea.
-Auf der Seite der Stadt steht dieselbe Information.|Pe pagina orașului apare aceeași informație.
?Was fehlt in dem Text?|Ce lipsește din text?|ein Name und ein Datum|ein Foto|die Überschrift
*Der Text wurde schon tausendmal geteilt.
*Ich hätte das vorher prüfen sollen.
@k-b1-7|Kommentar|Weniger Nachrichten, mehr verstehen
Früher las man morgens die Zeitung und sah abends die Nachrichten. Heute meldet sich das Handy alle paar Minuten. Meiner Meinung nach sind wir dadurch nicht besser informiert. Einerseits erfahren wir alles sofort, andererseits vergessen wir es genauso schnell wieder. Je mehr Meldungen wir lesen, desto weniger verstehen wir die Zusammenhänge. Natürlich ist es wichtig zu wissen, was in der Welt passiert. Aber muss ich wirklich beim Frühstück erfahren, dass ein Schauspieler sich getrennt hat? Ich habe die Meldungen auf meinem Handy ausgeschaltet und lese stattdessen einmal pro Woche einen langen Artikel. Seitdem bin ich ruhiger und kann bei Diskussionen sogar mehr sagen als vorher.
=
Înainte se citea dimineața ziarul și se vedeau seara știrile. Azi telefonul dă semne de viață la fiecare câteva minute. După părerea mea, nu suntem astfel mai bine informați. Pe de o parte aflăm totul imediat, pe de altă parte uităm la fel de repede. Cu cât citim mai multe notificări, cu atât înțelegem mai puțin legăturile. Desigur, e important să știi ce se întâmplă în lume. Dar chiar trebuie să aflu la micul dejun că un actor s-a despărțit? Mi-am oprit notificările de pe telefon și citesc în schimb o dată pe săptămână un articol lung. De atunci sunt mai liniștit și pot spune în discuții chiar mai mult decât înainte.
?Was denkt der Autor über viele Meldungen?|Ce crede autorul despre multele notificări?|Man versteht dadurch nicht mehr.|Sie sind sehr nützlich.|Sie sind zu teuer.
-Er liest jetzt gar nichts mehr.|Acum nu mai citește nimic.
+Er hat die Meldungen auf dem Handy ausgeschaltet.|Și-a oprit notificările de pe telefon.
?Wie fühlt er sich heute?|Cum se simte azi?|ruhiger|schlechter informiert|einsamer
*Heute meldet sich das Handy alle paar Minuten.
*Je mehr Meldungen wir lesen, desto weniger verstehen wir die Zusammenhänge.
@k-b1-8|Dialog|Ärger mit dem Fitnessstudio
Mitarbeiter: Fitnessstudio „Vital“, was kann ich für Sie tun?
Frau Dorn: Ich habe meinen Vertrag im August gekündigt, aber trotzdem wurden im Oktober wieder 39 Euro abgebucht.
Mitarbeiter: Einen Augenblick. Ihre Kündigung ist am 3. September bei uns angekommen. Wegen der Frist von vier Wochen endet der Vertrag erst Ende Oktober.
Frau Dorn: Das kann nicht sein. Ich habe die Kündigung am 20. August per Einschreiben geschickt.
Mitarbeiter: Haben Sie den Beleg noch?
Frau Dorn: Ja, der liegt vor mir.
Mitarbeiter: Dann war das unser Fehler. Schicken Sie uns bitte ein Foto davon. Innerhalb von zehn Tagen bekommen Sie das Geld zurück.
Frau Dorn: Gut. Ich verlasse mich darauf, dass es diesmal klappt.
=
Angajatul: Sala de fitness „Vital”, cu ce vă pot ajuta?
Doamna Dorn: Mi-am reziliat contractul în august, dar totuși în octombrie mi s-au luat din nou 39 de euro.
Angajatul: Un moment. Rezilierea dvs. a ajuns la noi pe 3 septembrie. Din cauza termenului de patru săptămâni, contractul se încheie abia la sfârșitul lui octombrie.
Doamna Dorn: Nu se poate. Am trimis rezilierea pe 20 august prin scrisoare recomandată.
Angajatul: Mai aveți dovada?
Doamna Dorn: Da, e în fața mea.
Angajatul: Atunci a fost greșeala noastră. Trimiteți-ne, vă rog, o poză. În zece zile primiți banii înapoi.
Doamna Dorn: Bine. Mă bazez pe faptul că de data asta merge.
?Warum ruft Frau Dorn an?|De ce sună doamna Dorn?|Es wurde zu Unrecht Geld abgebucht.|Sie möchte Mitglied werden.|Sie hat ihren Beleg verloren.
-Sie hat die Kündigung per E-Mail geschickt.|A trimis rezilierea pe e-mail.
+Das Studio gibt den Fehler zu.|Sala își recunoaște greșeala.
?Was soll sie schicken?|Ce trebuie să trimită?|ein Foto vom Beleg|39 Euro|eine neue Kündigung
*Haben Sie den Beleg noch?
*Innerhalb von zehn Tagen bekommen Sie das Geld zurück.
@k-b1-8|Ratgeber|Mietvertrag: Was Sie prüfen sollten
Endlich eine Wohnung gefunden? Unterschreiben Sie trotz der Freude nicht sofort. Achten Sie zuerst darauf, wie hoch die Nebenkosten sind und was dazugehört. Heizung und Wasser sind oft enthalten, Strom und Internet dagegen meistens nicht. Die Kaution darf höchstens drei Kaltmieten betragen, und Sie können sie in drei Raten bezahlen. Notieren Sie bei der Übergabe alle Schäden und machen Sie Fotos, damit es später keinen Streit gibt. Fragen Sie auch, wer kleine Reparaturen bezahlt. Kündigen können Mieter normalerweise mit einer Frist von drei Monaten. Wenn Sie etwas nicht verstehen, hilft Ihnen ein Mieterverein gegen einen kleinen Jahresbeitrag.
=
Ați găsit în sfârșit o locuință? În ciuda bucuriei, nu semnați imediat. Fiți atenți întâi cât de mari sunt cheltuielile suplimentare și ce includ. Căldura și apa sunt des incluse, curentul și internetul însă de obicei nu. Garanția poate fi de cel mult trei chirii nete și o puteți plăti în trei rate. Notați la predare toate defectele și faceți poze, ca să nu existe ceartă mai târziu. Întrebați și cine plătește reparațiile mici. Chiriașii pot rezilia de regulă cu un preaviz de trei luni. Dacă nu înțelegeți ceva, vă ajută o asociație a chiriașilor contra unei mici cotizații anuale.
?Wie hoch darf die Kaution höchstens sein?|Cât poate fi cel mult garanția?|drei Kaltmieten|eine Kaltmiete|sechs Kaltmieten
-Strom ist fast immer in den Nebenkosten enthalten.|Curentul e aproape mereu inclus în cheltuieli.
?Warum soll man Fotos machen?|De ce trebuie făcute poze?|um späteren Streit zu vermeiden|um die Wohnung zu verkaufen|um Miete zu sparen
+Die Kündigungsfrist beträgt normalerweise drei Monate.|Preavizul e de regulă de trei luni.
*Unterschreiben Sie trotz der Freude nicht sofort.
*Fragen Sie auch, wer kleine Reparaturen bezahlt.
@k-b1-9|Dialog|Stadt oder Land?
Birgit: Und, wie lebt es sich auf dem Land?
Anton: Herrlich! Die Luft ist sauber, und nachts sieht man die Sterne.
Birgit: Fehlt dir die Stadt gar nicht?
Anton: Manchmal schon. Der nächste Supermarkt ist acht Kilometer entfernt, und der Bus fährt nur dreimal am Tag.
Birgit: Dann brauchst du ein Auto, oder?
Anton: Leider ja. Dafür habe ich jetzt einen Garten, in dem ich mein eigenes Gemüse anbaue.
Birgit: Das wäre nichts für mich. Ich gehe gern spontan ins Kino.
Anton: Das verstehe ich. Aber komm uns doch mal besuchen, dann änderst du vielleicht deine Meinung.
=
Birgit: Și, cum se trăiește la țară?
Anton: Minunat! Aerul e curat și noaptea se văd stelele.
Birgit: Nu-ți lipsește deloc orașul?
Anton: Uneori da. Cel mai apropiat supermarket e la opt kilometri, iar autobuzul circulă doar de trei ori pe zi.
Birgit: Atunci ai nevoie de mașină, nu?
Anton: Din păcate da. În schimb am acum o grădină în care îmi cultiv propriile legume.
Birgit: N-ar fi pentru mine. Îmi place să merg spontan la cinema.
Anton: Te înțeleg. Dar vino să ne vizitezi, poate îți schimbi părerea.
?Was gefällt Anton auf dem Land?|Ce îi place lui Anton la țară?|die saubere Luft|der Supermarkt|das Kino
-Der Bus fährt jede Stunde.|Autobuzul circulă la fiecare oră.
+Anton baut Gemüse an.|Anton cultivă legume.
?Warum möchte Birgit nicht auf dem Land leben?|De ce nu vrea Birgit să trăiască la țară?|Sie geht gern spontan ins Kino.|Sie hat Angst vor Tieren.|Sie mag keine Gärten.
*Fehlt dir die Stadt gar nicht?
*Der nächste Supermarkt ist acht Kilometer entfernt.
@k-b1-9|Artikel|Der Garten auf dem Parkhaus
Wo früher Autos standen, wachsen jetzt Tomaten. Auf dem Dach eines alten Parkhauses haben Anwohner in den letzten zwei Jahren einen Garten angelegt. Fast siebzig Personen machen inzwischen mit. Das Wasser zum Gießen kommt vom Regen, der in großen Behältern gesammelt wird. Im Sommer ist es zwischen den Pflanzen bis zu fünf Grad kühler als auf der Straße. Außerdem kommen Bienen und Schmetterlinge zurück, die man im Zentrum lange nicht gesehen hatte. Die Stadt unterstützt das Projekt, allerdings nur bis zum nächsten Jahr. Dann soll entschieden werden, ob das Parkhaus abgerissen wird. Die Gärtner haben schon 4000 Unterschriften dagegen gesammelt.
=
Unde înainte stăteau mașini, cresc acum roșii. Pe acoperișul unei vechi parcări etajate, locuitorii au amenajat în ultimii doi ani o grădină. Între timp participă aproape șaptezeci de persoane. Apa pentru udat vine de la ploaie, colectată în recipiente mari. Vara, printre plante e cu până la cinci grade mai răcoare decât pe stradă. În plus se întorc albinele și fluturii, care nu mai fuseseră văzuți de mult în centru. Orașul sprijină proiectul, însă doar până anul viitor. Atunci se va hotărî dacă parcarea va fi demolată. Grădinarii au strâns deja 4000 de semnături împotrivă.
?Woher kommt das Wasser für die Pflanzen?|De unde vine apa pentru plante?|vom Regen|aus dem Fluss|von der Feuerwehr
+Im Garten ist es im Sommer kühler.|Vara e mai răcoare în grădină.
-Die Zukunft des Gartens ist sicher.|Viitorul grădinii e sigur.
?Wofür haben die Gärtner Unterschriften gesammelt?|Pentru ce au strâns semnături grădinarii?|damit das Parkhaus stehen bleibt|damit es mehr Parkplätze gibt|damit die Stadt Bäume pflanzt
*Fast siebzig Personen machen inzwischen mit.
*Die Stadt unterstützt das Projekt, allerdings nur bis zum nächsten Jahr.
`, 'B1');
