// Texte și dialoguri suplimentare B2 (câte două pe capitol). Format: textdsl.js
import { parse } from './textdsl.js';
export default parse(`
@k-b2-1|Gespräch|Führung auf Probe
Personalchefin: Frau Lindner, wir würden Ihnen gern die Leitung des Teams anbieten, zunächst für sechs Monate.
Lindner: Das freut mich sehr. Trotzdem würde ich gern verstehen, warum die Stelle befristet ist.
Personalchefin: Wir haben gute Erfahrungen damit gemacht. Nach einem halben Jahr treffen beide Seiten eine Entscheidung.
Lindner: Und wenn es nicht passt, kehre ich in meine jetzige Position zurück?
Personalchefin: Genau, ohne finanzielle Nachteile. Das halten wir schriftlich fest.
Lindner: Stünde mir in dieser Zeit eine Weiterbildung zur Verfügung? Konflikte zu lösen habe ich nie gelernt.
Personalchefin: Selbstverständlich. Außerdem bekommen Sie eine Mentorin aus einer anderen Abteilung.
Lindner: Dann nehme ich das Angebot gern an, sofern ich mich mit meinem jetzigen Chef absprechen kann.
=
Șefa de personal: Doamnă Lindner, am dori să vă oferim conducerea echipei, deocamdată pentru șase luni.
Lindner: Mă bucură mult. Totuși aș vrea să înțeleg de ce postul e pe perioadă determinată.
Șefa de personal: Am avut experiențe bune cu asta. După o jumătate de an, ambele părți iau o decizie.
Lindner: Și dacă nu se potrivește, revin pe postul actual?
Șefa de personal: Exact, fără dezavantaje financiare. Consemnăm asta în scris.
Lindner: Aș avea la dispoziție în perioada asta un curs de perfecționare? N-am învățat niciodată să rezolv conflicte.
Șefa de personal: Desigur. În plus, primiți o mentoră din alt departament.
Lindner: Atunci accept cu plăcere oferta, cu condiția să mă pot pune de acord cu șeful meu actual.
?Was wird Frau Lindner angeboten?|Ce i se oferă doamnei Lindner?|eine befristete Leitungsstelle|eine Stelle in einer anderen Firma|eine unbefristete Mentorenstelle
-Wenn es nicht klappt, verliert sie Geld.|Dacă nu merge, pierde bani.
?Worin fehlt ihr nach eigener Aussage Erfahrung?|În ce spune că îi lipsește experiența?|im Umgang mit Konflikten|in der Buchhaltung|im Schreiben von Verträgen
+Sie möchte vorher noch mit ihrem Chef sprechen.|Vrea să vorbească înainte cu șeful ei.
*Das halten wir schriftlich fest.
*Nach einem halben Jahr treffen beide Seiten eine Entscheidung.
@k-b2-1|Artikel|Das Ende der festen Schreibtische
Immer mehr Unternehmen schaffen persönliche Arbeitsplätze ab. Wer morgens kommt, sucht sich einen freien Tisch und räumt ihn abends wieder leer. Begründet wird dies meist mit den gestiegenen Mietkosten und der Zunahme des Homeoffice: An manchen Tagen steht mehr als die Hälfte der Büros leer. Befürworter betonen, dass man auf diese Weise Kollegen aus anderen Abteilungen kennenlerne. Kritiker halten dagegen, dass ein Arbeitsplatz ohne Foto und Lieblingstasse schnell unpersönlich wirke. Hinzu kommt der tägliche Zeitverlust durch das Suchen und Einrichten. Entscheidend scheint zu sein, ob die Belegschaft an der Planung beteiligt wird. Wo Mitarbeitende mitbestimmen durften, etwa bei ruhigen Zonen und Schließfächern, fällt die Zufriedenheit deutlich höher aus.
=
Tot mai multe companii renunță la locurile de muncă personale. Cine vine dimineața își caută o masă liberă și o golește seara. Motivele invocate sunt de regulă chiriile crescute și răspândirea muncii de acasă: în unele zile, mai mult de jumătate din birouri sunt goale. Susținătorii subliniază că așa cunoști colegi din alte departamente. Criticii răspund că un loc de muncă fără poză și cană preferată pare repede impersonal. Se adaugă timpul pierdut zilnic cu căutatul și aranjatul. Decisiv pare să fie dacă personalul e implicat în planificare. Unde angajații au avut un cuvânt de spus, de exemplu la zonele de liniște și dulapuri, satisfacția e vizibil mai mare.
?Womit begründen Firmen die Veränderung?|Cu ce justifică firmele schimbarea?|mit hohen Mieten und Homeoffice|mit dem Wunsch der Angestellten|mit neuen Gesetzen
+Kritiker finden solche Arbeitsplätze unpersönlich.|Criticii consideră impersonale asemenea locuri de muncă.
-Man spart jeden Tag Zeit.|Se economisește timp în fiecare zi.
?Wann sind die Mitarbeitenden zufriedener?|Când sunt angajații mai mulțumiți?|wenn sie mitentscheiden dürfen|wenn sie mehr verdienen|wenn alle im Homeoffice sind
*Immer mehr Unternehmen schaffen persönliche Arbeitsplätze ab.
*Hinzu kommt der tägliche Zeitverlust durch das Suchen und Einrichten.
@k-b2-2|Diskussion|Tempo 30 in der ganzen Stadt?
Moderatorin: Herr Falk, Sie fordern Tempo 30 im gesamten Stadtgebiet. Ist das nicht übertrieben?
Falk: Keineswegs. Wo langsamer gefahren wird, gibt es weniger schwere Unfälle, und es wird leiser.
Moderatorin: Frau Osei, Sie leiten einen Handwerksbetrieb. Was halten Sie davon?
Osei: Vor Schulen bin ich sofort dafür. Auf den Hauptstraßen dagegen würde es uns täglich Zeit kosten, die uns niemand bezahlt.
Falk: Zwar dauert die Fahrt etwas länger, aber der Unterschied beträgt meist nur ein, zwei Minuten.
Osei: Bei zehn Kundenterminen am Tag summiert sich das. Ich könnte mir allerdings einen Kompromiss vorstellen.
Falk: Nämlich?
Osei: Nachts überall Tempo 30, tagsüber nur in Wohngebieten.
Falk: Das wäre zumindest ein Anfang.
=
Moderatoarea: Domnule Falk, cereți 30 km/h în tot orașul. Nu e exagerat?
Falk: Deloc. Unde se circulă mai încet, sunt mai puține accidente grave și e mai multă liniște.
Moderatoarea: Doamnă Osei, dvs. conduceți un atelier meșteșugăresc. Ce părere aveți?
Osei: În fața școlilor sunt imediat de acord. Pe arterele principale, în schimb, ne-ar costa zilnic timp pe care nu ni-l plătește nimeni.
Falk: E adevărat că drumul durează puțin mai mult, dar diferența e de obicei de numai un minut sau două.
Osei: La zece vizite la clienți pe zi, se adună. Mi-aș putea imagina totuși un compromis.
Falk: Și anume?
Osei: Noaptea peste tot 30, ziua doar în zonele rezidențiale.
Falk: Ar fi măcar un început.
?Welches Argument nennt Herr Falk?|Ce argument aduce domnul Falk?|weniger schwere Unfälle|weniger Autos|billigeres Benzin
-Frau Osei lehnt Tempo 30 vor Schulen ab.|Doamna Osei respinge limita de 30 în fața școlilor.
?Was schlägt Frau Osei vor?|Ce propune doamna Osei?|unterschiedliche Regeln für Tag und Nacht|ein Verbot von Autos|höhere Strafen
+Herr Falk ist zu einem ersten Schritt bereit.|Domnul Falk e dispus la un prim pas.
*Ich könnte mir allerdings einen Kompromiss vorstellen.
*Bei zehn Kundenterminen am Tag summiert sich das.
@k-b2-2|Ratgeber|Richtig widersprechen
Widerspruch fällt vielen schwer, vor allem gegenüber Vorgesetzten. Dabei kommt es weniger darauf an, was man sagt, als darauf, wie man es sagt. Zunächst sollte man zeigen, dass man den anderen verstanden hat: „Wenn ich Sie richtig verstehe, geht es Ihnen vor allem um die Kosten.“ Anschließend folgt der eigene Standpunkt, möglichst mit einem konkreten Beispiel. Vermeiden Sie dabei Wörter wie „immer“ oder „nie“, denn sie laden zum Gegenangriff ein. Auch das kleine Wort „aber“ macht häufig zunichte, was vorher gesagt wurde. Besser klingt „gleichzeitig“. Und schließlich: Nicht jeder Streit muss entschieden werden. Manchmal genügt es, die verschiedenen Meinungen nebeneinander stehen zu lassen.
=
Multora le e greu să contrazică, mai ales pe superiori. Contează însă mai puțin ce spui decât cum spui. Mai întâi ar trebui să arăți că l-ai înțeles pe celălalt: „Dacă vă înțeleg corect, vă preocupă mai ales costurile.” Urmează apoi propriul punct de vedere, pe cât posibil cu un exemplu concret. Evitați cuvinte ca „mereu” sau „niciodată”, căci invită la contraatac. Și micul cuvânt „dar” anulează des ce s-a spus înainte. Mai bine sună „în același timp”. Și în fine: nu orice dispută trebuie tranșată. Uneori ajunge să lași diferitele păreri să stea alături.
?Was soll man zuerst tun?|Ce trebuie făcut mai întâi?|zeigen, dass man den anderen verstanden hat|die eigene Meinung sagen|sich entschuldigen
+Wörter wie „immer“ sollte man vermeiden.|Cuvinte ca „mereu” ar trebui evitate.
?Welches Wort empfiehlt der Text statt „aber“?|Ce cuvânt recomandă textul în loc de „dar”?|gleichzeitig|trotzdem|niemals
-Jeder Streit muss am Ende entschieden werden.|Orice dispută trebuie tranșată la final.
*Nicht jeder Streit muss entschieden werden.
*Vermeiden Sie dabei Wörter wie „immer“ oder „nie“.
@k-b2-3|Interview|Lohnt sich Sparen noch?
Moderator: Frau Brandt, viele Menschen fragen sich, ob sich Sparen überhaupt noch lohnt.
Brandt: Verständlich. Solange die Zinsen unter der Inflation liegen, verliert das Geld auf dem Konto an Wert.
Moderator: Sollten also alle Aktien kaufen?
Brandt: Vorsicht. Zunächst braucht jeder eine Reserve von etwa drei Monatsgehältern, die jederzeit verfügbar ist.
Moderator: Und danach?
Brandt: Wer sein Geld mindestens zehn Jahre nicht benötigt, kann es breit gestreut anlegen. Kurzfristige Schwankungen lassen sich dann aushalten.
Moderator: Was raten Sie jemandem, der Schulden hat?
Brandt: Die sind zuerst zurückzuzahlen. Kein Sparprodukt bringt so viel ein, wie ein Überziehungskredit kostet.
=
Moderatorul: Doamnă Brandt, mulți oameni se întreabă dacă mai merită să economisești.
Brandt: E de înțeles. Atâta timp cât dobânzile sunt sub inflație, banii din cont își pierd din valoare.
Moderatorul: Ar trebui deci să cumpere toți acțiuni?
Brandt: Cu grijă. Mai întâi fiecare are nevoie de o rezervă de vreo trei salarii, disponibilă oricând.
Moderatorul: Și apoi?
Brandt: Cine nu are nevoie de bani cel puțin zece ani îi poate investi diversificat. Fluctuațiile pe termen scurt pot fi atunci suportate.
Moderatorul: Ce îi sfătuiți pe cei care au datorii?
Brandt: Acestea trebuie plătite primele. Niciun produs de economisire nu aduce atât cât costă un descoperit de cont.
?Warum verliert Geld auf dem Konto an Wert?|De ce își pierd valoarea banii din cont?|Die Inflation ist höher als die Zinsen.|Die Banken verlangen Strafen.|Der Staat besteuert es.
?Wie groß sollte die Reserve sein?|Cât de mare ar trebui să fie rezerva?|etwa drei Monatsgehälter|ein Jahresgehalt|zehn Prozent des Lohns
-Schulden soll man möglichst spät zurückzahlen.|Datoriile trebuie plătite cât mai târziu.
+Für langfristige Anlagen empfiehlt sie eine breite Streuung.|Pentru investiții pe termen lung recomandă diversificare.
*Kein Sparprodukt bringt so viel ein, wie ein Überziehungskredit kostet.
*Kurzfristige Schwankungen lassen sich dann aushalten.
@k-b2-3|Reportage|Der Laden, in dem man mitarbeitet
In einem Münchner Supermarkt darf nur einkaufen, wer auch mitarbeitet. Jedes Mitglied übernimmt alle vier Wochen eine Schicht von drei Stunden: an der Kasse, im Lager oder beim Putzen. Aufgrund der geringeren Personalkosten sind viele Produkte günstiger als im Bioladen, während die Bauern bessere Preise erhalten. Gewinne werden nicht ausgeschüttet, sondern in den Laden gesteckt. Kritiker bezweifeln, dass sich das Modell überall umsetzen lässt, denn es setzt voraus, dass genügend Menschen Zeit haben. Tatsächlich fallen gelegentlich Schichten aus. Dennoch wächst die Zahl der Mitglieder. Für viele, so berichtet eine Rentnerin an der Kasse, sei der Preis ohnehin zweitrangig: „Ich kenne hier inzwischen halb München.“
=
Într-un supermarket din München poate cumpăra doar cine și lucrează acolo. Fiecare membru preia la patru săptămâni o tură de trei ore: la casă, în depozit sau la curățenie. Datorită costurilor mai mici cu personalul, multe produse sunt mai ieftine decât la magazinul bio, în timp ce fermierii primesc prețuri mai bune. Profiturile nu se împart, ci se investesc în magazin. Criticii se îndoiesc că modelul poate fi aplicat peste tot, deoarece presupune ca destui oameni să aibă timp. Într-adevăr, uneori turele rămân neacoperite. Totuși, numărul membrilor crește. Pentru mulți, povestește o pensionară de la casă, prețul e oricum secundar: „Cunosc aici deja jumătate din München.”
?Wer darf in dem Laden einkaufen?|Cine poate cumpăra din magazin?|nur Mitglieder, die mitarbeiten|alle Bewohner der Stadt|nur Rentner
+Die Bauern bekommen dort mehr Geld.|Fermierii primesc acolo mai mulți bani.
-Der Gewinn wird unter den Mitgliedern verteilt.|Profitul se împarte între membri.
?Was ist der Rentnerin am wichtigsten?|Ce e cel mai important pentru pensionară?|die Kontakte zu anderen|die niedrigen Preise|die Bioqualität
*Tatsächlich fallen gelegentlich Schichten aus.
*Dennoch wächst die Zahl der Mitglieder.
@k-b2-4|Gespräch|Vertrauen in die Maschine
Reporterin: Herr Dr. Amani, Ihr Krankenhaus lässt Röntgenbilder von einer Software prüfen. Ersetzt sie die Ärzte?
Amani: Nein, sie ist eher eine zweite Meinung. Jedes Bild wird weiterhin von einem Menschen beurteilt.
Reporterin: Und wenn beide zu unterschiedlichen Ergebnissen kommen?
Amani: Dann schaut eine dritte Person darauf. Gerade diese Fälle sind besonders aufschlussreich.
Reporterin: Wer trägt die Verantwortung, falls etwas übersehen wird?
Amani: Der behandelnde Arzt. Eine Software kann man nicht zur Rechenschaft ziehen.
Reporterin: Hat sich Ihre Arbeit dadurch verändert?
Amani: Ja, wir gewinnen Zeit bei einfachen Fällen. Die Gefahr besteht allerdings darin, dass man sich zu sehr auf das System verlässt. Deshalb trainieren wir regelmäßig ohne.
=
Reporter: Domnule dr. Amani, spitalul dvs. verifică radiografiile cu un software. Îi înlocuiește pe medici?
Amani: Nu, e mai degrabă o a doua opinie. Fiecare imagine e evaluată în continuare de un om.
Reporter: Și dacă ajung la rezultate diferite?
Amani: Atunci se uită o a treia persoană. Tocmai cazurile acestea sunt deosebit de grăitoare.
Reporter: Cine poartă răspunderea dacă ceva e trecut cu vederea?
Amani: Medicul curant. Un software nu poate fi tras la răspundere.
Reporter: S-a schimbat munca dvs. astfel?
Amani: Da, câștigăm timp la cazurile simple. Pericolul e însă să te bazezi prea mult pe sistem. De aceea exersăm regulat fără el.
?Welche Rolle hat die Software?|Ce rol are softul?|Sie liefert eine zweite Meinung.|Sie entscheidet allein.|Sie schreibt Rechnungen.
-Bei unterschiedlichen Ergebnissen gilt immer die Software.|La rezultate diferite se ia mereu în calcul softul.
+Verantwortlich ist der behandelnde Arzt.|Răspunzător e medicul curant.
?Worin sieht Dr. Amani eine Gefahr?|În ce vede dr. Amani un pericol?|in zu großem Vertrauen in das System|in den hohen Kosten|in zu vielen Patienten
*Jedes Bild wird weiterhin von einem Menschen beurteilt.
*Eine Software kann man nicht zur Rechenschaft ziehen.
@k-b2-4|Artikel|Forschen am Küchentisch
Wie viele Vögel leben in deutschen Gärten? Diese Frage könnten Wissenschaftler allein kaum beantworten. Deshalb zählen jedes Jahr Tausende Freiwillige eine Stunde lang alle Vögel, die sie sehen, und melden die Ergebnisse. Solche Projekte, bei denen Laien Daten sammeln, werden als Bürgerforschung bezeichnet. Ihr Vorteil liegt auf der Hand: Es entstehen riesige Datenmengen, die sich sonst nicht bezahlen ließen. Allerdings müssen Fehler einkalkuliert werden, denn nicht jeder kann eine Meise von einem Fink unterscheiden. Durch den Vergleich vieler Meldungen lassen sich falsche Angaben jedoch meist erkennen. Darüber hinaus verändert das Mitmachen die Beteiligten selbst: Wer einmal eine Stunde lang hingeschaut hat, nimmt seinen Garten anders wahr.
=
Câte păsări trăiesc în grădinile germane? La această întrebare oamenii de știință singuri cu greu ar putea răspunde. De aceea mii de voluntari numără în fiecare an, timp de o oră, toate păsările pe care le văd și raportează rezultatele. Asemenea proiecte, în care nespecialiștii adună date, se numesc cercetare cetățenească. Avantajul e evident: rezultă cantități uriașe de date care altfel n-ar putea fi plătite. Trebuie însă luate în calcul greșelile, căci nu oricine deosebește un pițigoi de un cintezoi. Prin compararea multor raportări, datele greșite pot fi totuși de obicei recunoscute. În plus, participarea îi schimbă pe cei implicați: cine a privit atent o oră își percepe altfel grădina.
?Wer sammelt die Daten?|Cine adună datele?|Freiwillige|bezahlte Forscher|Schulklassen
?Was ist der größte Vorteil?|Care e cel mai mare avantaj?|sehr große Datenmengen|völlig fehlerfreie Daten|kurze Arbeitszeiten
+Falsche Angaben kann man oft erkennen.|Datele greșite se pot recunoaște adesea.
-Die Teilnahme hat auf die Menschen keine Wirkung.|Participarea nu are niciun efect asupra oamenilor.
*Ihr Vorteil liegt auf der Hand.
*Diese Frage könnten Wissenschaftler allein kaum beantworten.
@k-b2-5|Gespräch|Wählen mit 16?
Lehrer: Heute diskutieren wir, ob man bei allen Wahlen ab sechzehn wählen dürfen sollte. Wer beginnt?
Zoe: Ich bin dafür. Entscheidungen über Klima und Rente betreffen uns am längsten.
Benedikt: Mit sechzehn hat man aber kaum Lebenserfahrung. Viele würden einfach wählen, was ihre Eltern wählen.
Zoe: Das machen viele Erwachsene auch. Außerdem gibt es kein Alter, ab dem alle gut informiert sind.
Benedikt: Dann müsste zumindest der Politikunterricht verbessert werden, ehe man das Alter senkt.
Zoe: Da gebe ich dir recht. Beides könnte man gleichzeitig einführen.
Lehrer: Wie sieht es mit Rechten und Pflichten aus? Mit sechzehn darf man ja keinen Vertrag allein unterschreiben.
Benedikt: Genau das ist mein Punkt. Wer wählt, sollte auch für sich selbst verantwortlich sein.
=
Profesorul: Azi discutăm dacă ar trebui să se poată vota de la șaisprezece ani la toate alegerile. Cine începe?
Zoe: Eu sunt pentru. Deciziile despre climă și pensii ne afectează pe noi cel mai mult timp.
Benedikt: Dar la șaisprezece ani abia dacă ai experiență de viață. Mulți ar vota pur și simplu ce votează părinții.
Zoe: Asta fac și mulți adulți. În plus, nu există o vârstă de la care toți sunt bine informați.
Benedikt: Atunci ar trebui măcar îmbunătățite orele de politică înainte să se coboare vârsta.
Zoe: Aici îți dau dreptate. S-ar putea introduce amândouă deodată.
Profesorul: Cum rămâne cu drepturile și obligațiile? La șaisprezece ani nu poți semna singur un contract.
Benedikt: Exact asta e ideea mea. Cine votează ar trebui să răspundă și pentru sine.
?Warum ist Zoe für das Wahlrecht ab 16?|De ce e Zoe pentru votul de la 16 ani?|Junge Menschen sind am längsten betroffen.|Eltern wählen schlecht.|Es kostet nichts.
+Benedikt fordert besseren Politikunterricht.|Benedikt cere ore de politică mai bune.
-Zoe und Benedikt sind sich in keinem Punkt einig.|Zoe și Benedikt nu sunt de acord în niciun punct.
?Was dürfen Sechzehnjährige nicht?|Ce nu au voie tinerii de șaisprezece ani?|allein einen Vertrag unterschreiben|Politikunterricht besuchen|diskutieren
*Entscheidungen über Klima und Rente betreffen uns am längsten.
*Da gebe ich dir recht.
@k-b2-5|Bericht|Die Bürger entscheiden mit
In der Kleinstadt Ahlingen (Name geändert) bestimmt ein ausgeloster Bürgerrat mit, wofür das Geld der Gemeinde ausgegeben wird. Vierzig Personen im Alter von 17 bis 81 Jahren wurden zufällig ausgewählt, sodass auch Menschen vertreten sind, die sich sonst nie politisch engagieren. An vier Wochenenden hörten sie Fachleute an, diskutierten in kleinen Gruppen und formulierten Empfehlungen. Bindend sind diese nicht; der Stadtrat muss jedoch öffentlich begründen, wenn er davon abweicht. Von 22 Vorschlägen wurden bislang 15 umgesetzt, darunter ein Fahrdienst für Ältere. Skeptiker geben zu bedenken, ein Losverfahren könne Wahlen nicht ersetzen. Das sei auch nicht beabsichtigt, entgegnet die Bürgermeisterin: Der Rat ergänze die Demokratie lediglich.
=
În orășelul Ahlingen (nume schimbat), un consiliu cetățenesc tras la sorți participă la decizia privind banii comunei. Patruzeci de persoane între 17 și 81 de ani au fost alese la întâmplare, astfel încât sunt reprezentați și oameni care altfel nu se implică politic. În patru weekenduri au ascultat specialiști, au discutat în grupuri mici și au formulat recomandări. Acestea nu sunt obligatorii; consiliul local trebuie însă să justifice public dacă se abate de la ele. Din 22 de propuneri, 15 au fost puse în practică până acum, printre care un serviciu de transport pentru vârstnici. Scepticii atrag atenția că tragerea la sorți nu poate înlocui alegerile. Nici nu se intenționează asta, răspunde primărița: consiliul doar completează democrația.
?Wie wurden die Mitglieder ausgewählt?|Cum au fost aleși membrii?|durch Los|durch eine Wahl|von der Bürgermeisterin
-Der Stadtrat muss alle Empfehlungen umsetzen.|Consiliul local trebuie să aplice toate recomandările.
+Die meisten Vorschläge wurden umgesetzt.|Majoritatea propunerilor au fost aplicate.
?Was sagt die Bürgermeisterin?|Ce spune primărița?|Der Rat ergänzt die Demokratie.|Wahlen sind unnötig.|Das Projekt ist gescheitert.
*Bindend sind diese nicht.
*Von 22 Vorschlägen wurden bislang 15 umgesetzt.
@k-b2-6|Interview|Leben ohne Müll
Moderator: Frau Tran, Ihr Restmüll eines Jahres passt in ein Glas. Wie schaffen Sie das?
Tran: Indem ich mir vor jedem Kauf eine Frage stelle: Brauche ich das wirklich? Damit fällt das meiste weg.
Moderator: Kostet dieses Leben nicht viel Zeit?
Tran: Am Anfang schon. Je länger man es macht, desto leichter wird es. Inzwischen spare ich sogar Zeit, weil ich seltener einkaufe.
Moderator: Gibt es etwas, worauf Sie ungern verzichten?
Tran: Chips! Die gibt es fast nur in Plastik. Da mache ich gelegentlich eine Ausnahme.
Moderator: Kritiker sagen, der Einzelne könne ohnehin nichts bewirken.
Tran: Allein sicher nicht viel. Doch wenn viele nachfragen, stellt der Handel sein Angebot um. Trotzdem sehe ich in erster Linie die Hersteller in der Pflicht.
=
Moderatorul: Doamnă Tran, gunoiul dvs. nereciclabil dintr-un an încape într-un borcan. Cum reușiți?
Tran: Punându-mi înainte de orice cumpărătură o întrebare: chiar am nevoie de asta? Astfel cad cele mai multe lucruri.
Moderatorul: Nu cere mult timp viața asta?
Tran: La început, da. Cu cât o faci mai mult, cu atât devine mai ușor. Între timp chiar economisesc timp, pentru că fac mai rar cumpărături.
Moderatorul: Există ceva la care renunțați cu greu?
Tran: Chipsurile! Se găsesc aproape numai în plastic. Aici fac uneori o excepție.
Moderatorul: Criticii spun că individul oricum nu poate schimba nimic.
Tran: Singur, sigur nu mult. Dar dacă mulți cer, comerțul își schimbă oferta. Totuși, consider că în primul rând producătorii au obligația.
?Wie vermeidet Frau Tran Müll?|Cum evită doamna Tran gunoiul?|Sie überlegt vor jedem Kauf.|Sie verbrennt ihn.|Sie kauft nur online.
-Sie braucht heute mehr Zeit zum Einkaufen als früher.|Azi are nevoie de mai mult timp la cumpărături ca înainte.
+Für Chips macht sie manchmal eine Ausnahme.|Pentru chipsuri face uneori o excepție.
?Wen sieht sie vor allem in der Verantwortung?|Pe cine consideră în primul rând responsabil?|die Hersteller|die Kunden|die Kritiker
*Je länger man es macht, desto leichter wird es.
*Damit fällt das meiste weg.
@k-b2-6|Artikel|Wenn der Winter ausfällt
Das kleine Skigebiet am Rand des Schwarzwalds hatte im vergangenen Winter nur elf Tage geöffnet. Infolge der steigenden Temperaturen fällt der Niederschlag immer häufiger als Regen. Künstlicher Schnee wäre zwar eine Möglichkeit, doch seine Herstellung verbraucht viel Wasser und Strom und lohnt sich angesichts der kurzen Saison kaum. Der Betreiber hat daraus Konsequenzen gezogen: Der Lift befördert künftig Wanderer und Mountainbiker, im Gasthaus finden Seminare statt. Nicht alle im Ort sind begeistert. Ein Skilehrer beklagt, mit dem Winter gehe auch ein Stück Heimat verloren. Andererseits kommen die Gäste jetzt von April bis Oktober, wodurch sich die Einnahmen gleichmäßiger über das Jahr verteilen.
=
Micul domeniu schiabil de la marginea Pădurii Negre a fost deschis iarna trecută doar unsprezece zile. Ca urmare a creșterii temperaturilor, precipitațiile cad tot mai des sub formă de ploaie. Zăpada artificială ar fi o posibilitate, dar producerea ei consumă multă apă și curent și abia dacă merită, având în vedere sezonul scurt. Operatorul a tras concluziile: teleschiul va transporta pe viitor drumeți și bicicliști, iar la han au loc seminare. Nu toți din localitate sunt încântați. Un instructor de schi se plânge că odată cu iarna se pierde și o bucată din „acasă”. Pe de altă parte, oaspeții vin acum din aprilie până în octombrie, astfel încât veniturile se împart mai uniform pe parcursul anului.
?Warum war das Skigebiet nur kurz geöffnet?|De ce a fost deschis scurt timp?|Es fiel zu wenig Schnee.|Der Lift war kaputt.|Es gab keine Skilehrer.
-Der Betreiber setzt nun auf künstlichen Schnee.|Operatorul mizează acum pe zăpadă artificială.
+Der Lift wird für Wanderer genutzt.|Teleschiul e folosit pentru drumeți.
?Welchen Vorteil hat das neue Konzept?|Ce avantaj are noul concept?|Die Einnahmen verteilen sich besser.|Es kommen mehr Skifahrer.|Der Strom wird billiger.
*Nicht alle im Ort sind begeistert.
*Der Betreiber hat daraus Konsequenzen gezogen.
@k-b2-7|Gespräch|Rückkehr nach der Krankheit
Vorgesetzte: Schön, dass Sie wieder da sind, Herr Wendt. Wie geht es Ihnen?
Wendt: Besser, danke. Die Ärztin meint allerdings, ich solle nicht sofort wieder Vollzeit arbeiten.
Vorgesetzte: Das sollen Sie auch nicht. Wir haben die Möglichkeit einer stufenweisen Rückkehr: erst zwei Stunden täglich, dann vier, dann sechs.
Wendt: Das klingt gut. Ich habe ehrlich gesagt Angst, wieder in dieselbe Lage zu geraten.
Vorgesetzte: Dann lassen Sie uns darüber reden, was dazu geführt hat. War es die Menge an Arbeit?
Wendt: Weniger die Menge als die ständige Erreichbarkeit.
Vorgesetzte: Dafür finden wir eine Regelung. Ihre Vertretung bleibt vorerst Ansprechpartnerin für die Kunden.
Wendt: Dafür bin ich Ihnen wirklich dankbar.
=
Superioara: Mă bucur că v-ați întors, domnule Wendt. Cum vă simțiți?
Wendt: Mai bine, mulțumesc. Doctorița e de părere însă că n-ar trebui să lucrez imediat cu normă întreagă.
Superioara: Nici nu trebuie. Avem posibilitatea unei reveniri treptate: întâi două ore pe zi, apoi patru, apoi șase.
Wendt: Sună bine. Sincer, mi-e teamă să nu ajung din nou în aceeași situație.
Superioara: Atunci haideți să vorbim despre ce a dus la asta. A fost cantitatea de muncă?
Wendt: Mai puțin cantitatea, cât faptul că eram mereu disponibil.
Superioara: Pentru asta găsim o regulă. Înlocuitoarea dvs. rămâne deocamdată persoana de contact pentru clienți.
Wendt: Vă sunt cu adevărat recunoscător.
?Wie kehrt Herr Wendt zurück?|Cum revine domnul Wendt?|schrittweise|sofort in Vollzeit|in eine andere Firma
?Was hat ihn vor allem belastet?|Ce l-a apăsat mai ales?|die ständige Erreichbarkeit|der lange Arbeitsweg|der Streit mit Kollegen
+Er fürchtet, wieder krank zu werden.|Se teme să nu se îmbolnăvească din nou.
-Er muss sofort wieder alle Kunden betreuen.|Trebuie să se ocupe imediat din nou de toți clienții.
*Dafür finden wir eine Regelung.
*Weniger die Menge als die ständige Erreichbarkeit.
@k-b2-7|Sachtext|Warum wir aufschieben
Die Steuererklärung liegt seit Wochen auf dem Tisch, aber plötzlich erscheint es dringend, die Fenster zu putzen. Aufschieben hat, anders als oft angenommen, wenig mit Faulheit zu tun. Psychologen zufolge weichen wir nicht der Aufgabe selbst aus, sondern den unangenehmen Gefühlen, die sie auslöst: Langeweile, Unsicherheit oder Angst vor dem Scheitern. Kurzfristig sorgt das Ausweichen für Erleichterung, langfristig wächst der Druck. Gegen das Muster hilft es, die Aufgabe so stark zu verkleinern, dass sie harmlos wirkt. Wer sich vornimmt, lediglich fünf Minuten zu beginnen, macht häufig weiter. Ebenso wichtig ist es, nachsichtig mit sich zu sein: Selbstvorwürfe verstärken genau die Gefühle, vor denen man flieht.
=
Declarația de impozit stă de săptămâni pe masă, dar deodată pare urgent să speli geamurile. Amânarea are, altfel decât se crede adesea, puțin de-a face cu lenea. Potrivit psihologilor, nu evităm sarcina în sine, ci sentimentele neplăcute pe care le trezește: plictiseală, nesiguranță sau teama de eșec. Pe termen scurt evitarea aduce ușurare, pe termen lung crește presiunea. Împotriva tiparului ajută să micșorezi sarcina atât de mult încât să pară inofensivă. Cine își propune să înceapă doar cinci minute continuă adesea. La fel de important e să fii îngăduitor cu tine: autoreproșurile întăresc tocmai sentimentele de care fugi.
?Wovor weichen wir beim Aufschieben eigentlich aus?|Ce evităm de fapt când amânăm?|vor unangenehmen Gefühlen|vor anderen Menschen|vor kurzen Aufgaben
-Aufschieben ist vor allem ein Zeichen von Faulheit.|Amânarea e mai ales un semn de lene.
?Was hilft laut Text?|Ce ajută, conform textului?|mit einem kleinen Schritt zu beginnen|sich Vorwürfe zu machen|länger zu warten
+Kurzfristig fühlt man sich erleichtert.|Pe termen scurt te simți ușurat.
*Kurzfristig sorgt das Ausweichen für Erleichterung, langfristig wächst der Druck.
*Ebenso wichtig ist es, nachsichtig mit sich zu sein.
@k-b2-8|Gespräch|In der Sprechstunde
Professorin: Herr Okafor, ich habe Ihr Exposé gelesen. Das Thema ist spannend, aber noch zu weit gefasst.
Okafor: Das habe ich befürchtet. Wie könnte ich es eingrenzen?
Professorin: Statt „Mehrsprachigkeit an Schulen“ könnten Sie eine einzige Schule untersuchen, zum Beispiel den Pausenhof.
Okafor: Sie meinen, welche Sprachen die Kinder dort tatsächlich benutzen?
Professorin: Richtig. Dafür müssten Sie beobachten und Interviews führen. Denken Sie daran, dass die Eltern einwilligen müssen.
Okafor: Reichen zwanzig Interviews aus?
Professorin: Für eine Masterarbeit genügen zwölf, sofern Sie sie sorgfältig auswerten.
Okafor: Dann überarbeite ich das Exposé bis zum Monatsende.
Professorin: Einverstanden. Und fangen Sie früh mit dem Schreiben an, nicht erst, wenn alle Daten vorliegen.
=
Profesoara: Domnule Okafor, am citit proiectul dvs. Tema e interesantă, dar încă prea largă.
Okafor: De asta mă temeam. Cum aș putea s-o restrâng?
Profesoara: În loc de „Multilingvismul în școli”, ați putea cerceta o singură școală, de exemplu curtea școlii.
Okafor: Vă referiți la ce limbi folosesc copiii de fapt acolo?
Profesoara: Corect. Pentru asta ar trebui să observați și să faceți interviuri. Gândiți-vă că părinții trebuie să-și dea acordul.
Okafor: Ajung douăzeci de interviuri?
Profesoara: Pentru o lucrare de master sunt suficiente douăsprezece, cu condiția să le analizați atent.
Okafor: Atunci refac proiectul până la sfârșitul lunii.
Profesoara: De acord. Și începeți devreme să scrieți, nu abia când aveți toate datele.
?Was kritisiert die Professorin?|Ce critică profesoara?|Das Thema ist zu weit.|Der Text ist zu kurz.|Die Daten sind falsch.
+Die Eltern müssen zustimmen.|Părinții trebuie să fie de acord.
?Wie viele Interviews genügen?|Câte interviuri sunt suficiente?|zwölf|zwanzig|zwei
-Er soll erst schreiben, wenn alle Daten da sind.|Trebuie să scrie abia când are toate datele.
*Wie könnte ich es eingrenzen?
*Dann überarbeite ich das Exposé bis zum Monatsende.
@k-b2-8|Reportage|Die Schule im Zug
Montags um 7.12 Uhr beginnt für 24 Jugendliche der Unterricht, und zwar im Regionalzug. Weil ihr Schulweg fast eine Stunde dauert, hat ihre Schule einen ungewöhnlichen Versuch gestartet: In einem reservierten Wagen wird gelesen, gerechnet und diskutiert. Eine Lehrerin fährt mit. Die Zeit wird auf den Stundenplan angerechnet, sodass die Schüler nachmittags früher frei haben. Ganz reibungslos verläuft das Projekt nicht. Fällt der Zug aus, fällt auch die Stunde aus, und bei voller Fahrt leidet die Handschrift. Dennoch möchte kaum jemand zurück zum alten Modell. „Früher habe ich im Zug nur auf mein Handy gestarrt“, erzählt der fünfzehnjährige Emil. „Jetzt habe ich hier zum ersten Mal ein ganzes Buch gelesen.“
=
Lunea la 7:12 încep orele pentru 24 de adolescenți, și anume în trenul regional. Fiindcă drumul la școală durează aproape o oră, școala lor a pornit un experiment neobișnuit: într-un vagon rezervat se citește, se calculează și se discută. O profesoară merge cu ei. Timpul se scade din orar, astfel că elevii sunt liberi mai devreme după-amiaza. Proiectul nu merge chiar fără probleme. Dacă trenul se anulează, se anulează și ora, iar în viteză suferă scrisul de mână. Totuși, aproape nimeni nu vrea înapoi la vechiul model. „Înainte mă holbam în tren doar la telefon”, povestește Emil, de cincisprezece ani. „Acum am citit aici pentru prima dată o carte întreagă.”
?Warum findet der Unterricht im Zug statt?|De ce au loc orele în tren?|wegen des langen Schulwegs|weil die Schule renoviert wird|weil es billiger ist
+Die Schüler haben nachmittags früher frei.|Elevii sunt liberi mai devreme după-amiaza.
-Die meisten wollen zum alten Modell zurück.|Cei mai mulți vor înapoi la vechiul model.
?Was hat Emil im Zug gemacht?|Ce a făcut Emil în tren?|ein ganzes Buch gelesen|einen Film gedreht|nur geschlafen
*Fällt der Zug aus, fällt auch die Stunde aus.
*Ganz reibungslos verläuft das Projekt nicht.
@k-b2-9|Gespräch|Das Buch oder der Film?
Henrike: Und, wie hat dir der Film gefallen?
Davide: Ich bin enttäuscht. Im Roman erfährt man, was die Hauptfigur denkt. Davon ist im Film nichts übrig geblieben.
Henrike: Dafür waren die Bilder großartig. Die Szene am Meer kam ganz ohne Worte aus.
Davide: Das stimmt. Aber warum haben sie den Schluss geändert? Im Buch bleibt offen, ob er zurückkehrt.
Henrike: Vermutlich wollte man das Publikum nicht verärgern. Offene Enden verkaufen sich schlechter.
Davide: Genau das stört mich. Man hätte den Zuschauern mehr zutrauen können.
Henrike: Vielleicht sollte man beides als eigenständige Werke betrachten und gar nicht vergleichen.
Davide: Theoretisch ja. Praktisch vergleiche ich trotzdem jedes Mal.
=
Henrike: Și, cum ți-a plăcut filmul?
Davide: Sunt dezamăgit. În roman afli ce gândește personajul principal. Din asta n-a mai rămas nimic în film.
Henrike: În schimb, imaginile au fost grandioase. Scena de la mare s-a descurcat complet fără cuvinte.
Davide: Așa e. Dar de ce au schimbat finalul? În carte rămâne deschis dacă se întoarce.
Henrike: Probabil n-au vrut să supere publicul. Finalurile deschise se vând mai prost.
Davide: Exact asta mă deranjează. S-ar fi putut avea mai multă încredere în spectatori.
Henrike: Poate ar trebui să le privim ca opere de sine stătătoare și să nu le comparăm deloc.
Davide: Teoretic, da. Practic, compar totuși de fiecare dată.
?Was vermisst Davide im Film?|Ce îi lipsește lui Davide în film?|die Gedanken der Hauptfigur|die Landschaft|die Musik
+Das Ende im Buch ist offen.|Finalul din carte e deschis.
-Henrike fand die Bilder schlecht.|Henrike a găsit imaginile proaste.
?Warum wurde der Schluss wohl geändert?|De ce a fost probabil schimbat finalul?|um dem Publikum zu gefallen|weil der Autor es wollte|weil das Geld fehlte
*Offene Enden verkaufen sich schlechter.
*Man hätte den Zuschauern mehr zutrauen können.
@k-b2-9|Kritik|Ein Museum zum Anfassen
„Bitte berühren!“ steht am Eingang der neuen Ausstellung im Stadtmuseum. Wer gewohnt ist, im Museum die Hände auf dem Rücken zu halten, muss umdenken. In den ersten Räumen gelingt das hervorragend: Man riecht an Gewürzen, hört Stimmen aus alten Telefonen und zieht nachgenähte Kleider an. Je weiter man jedoch vordringt, desto stärker drängt sich die Technik in den Vordergrund. Vor den Bildschirmen bilden sich Schlangen, zwei Geräte waren bei meinem Besuch defekt. Auch hätte man sich gelegentlich eine ausführlichere Erklärung gewünscht. Insgesamt überwiegt dennoch der positive Eindruck. Besonders Familien dürften hier einen vergnüglichen Nachmittag verbringen, zumal der Eintritt für Kinder frei ist.
=
„Vă rugăm atingeți!” scrie la intrarea noii expoziții de la muzeul orașului. Cine e obișnuit să-și țină la muzeu mâinile la spate trebuie să-și schimbe gândirea. În primele săli reușește excelent: miroși condimente, auzi voci din telefoane vechi și îmbraci haine recreate. Cu cât înaintezi însă, cu atât tehnica iese mai mult în prim-plan. În fața ecranelor se formează cozi, două aparate erau defecte la vizita mea. Uneori ți-ai fi dorit și o explicație mai amplă. Per total predomină totuși impresia pozitivă. Mai ales familiile vor petrece probabil aici o după-amiază plăcută, cu atât mai mult cu cât intrarea pentru copii e gratuită.
?Was ist an der Ausstellung besonders?|Ce e deosebit la expoziție?|Man darf die Dinge anfassen.|Sie findet nachts statt.|Es gibt nur Gemälde.
-Alle Geräte funktionierten einwandfrei.|Toate aparatele funcționau impecabil.
+Kinder müssen keinen Eintritt bezahlen.|Copiii nu plătesc intrarea.
?Wie ist das Urteil insgesamt?|Care e verdictul general?|überwiegend positiv|völlig negativ|begeistert ohne Kritik
*Insgesamt überwiegt dennoch der positive Eindruck.
*Vor den Bildschirmen bilden sich Schlangen.
@k-b2-10|Gespräch|Beratung beim Mieterverein
Beraterin: Frau Ilić, was führt Sie zu uns?
Ilić: Mein Vermieter hat die Miete um 25 Prozent erhöht. Ist das überhaupt zulässig?
Beraterin: In der Regel nicht. Innerhalb von drei Jahren darf die Miete höchstens um zwanzig, in vielen Städten sogar nur um fünfzehn Prozent steigen.
Ilić: Muss ich also gar nicht reagieren?
Beraterin: Doch. Sie sollten der Erhöhung schriftlich widersprechen und eine Begründung verlangen.
Ilić: Bis wann?
Beraterin: Sie haben bis zum Ende des übernächsten Monats Zeit, sich zu entscheiden. Unterschreiben Sie bis dahin nichts.
Ilić: Könnte er mir deswegen kündigen?
Beraterin: Nein, eine Kündigung zum Zweck der Mieterhöhung ist ausgeschlossen. Ich setze Ihnen gern ein Schreiben auf.
=
Consiliera: Doamnă Ilić, ce vă aduce la noi?
Ilić: Proprietarul mi-a mărit chiria cu 25 la sută. E permis așa ceva?
Consiliera: De regulă, nu. În trei ani chiria poate crește cu cel mult douăzeci, în multe orașe chiar doar cu cincisprezece la sută.
Ilić: Deci nu trebuie să reacționez deloc?
Consiliera: Ba da. Ar trebui să contestați în scris majorarea și să cereți o justificare.
Ilić: Până când?
Consiliera: Aveți timp să vă decideți până la sfârșitul lunii a doua următoare. Până atunci nu semnați nimic.
Ilić: Ar putea să-mi rezilieze contractul din cauza asta?
Consiliera: Nu, rezilierea în scopul majorării chiriei e exclusă. Vă redactez cu plăcere o scrisoare.
?Was ist das Problem?|Care e problema?|eine zu hohe Mieterhöhung|eine kaputte Heizung|eine Kündigung
-Frau Ilić braucht nichts zu unternehmen.|Doamna Ilić nu trebuie să facă nimic.
?Was soll sie vorerst nicht tun?|Ce nu trebuie să facă deocamdată?|etwas unterschreiben|die Miete bezahlen|einen Brief schreiben
+Der Vermieter darf ihr deswegen nicht kündigen.|Proprietarul nu-i poate rezilia contractul din cauza asta.
*Ist das überhaupt zulässig?
*Unterschreiben Sie bis dahin nichts.
@k-b2-10|Kolumne|Bitte in dreifacher Ausfertigung
Neulich wollte ich lediglich meine Adresse ändern lassen. Ein Formular, dachte ich, zwei Minuten. Das Formular verwies auf ein Merkblatt, das Merkblatt auf eine Verordnung und die Verordnung auf ein weiteres Formular. „Der Antragsteller hat den Vordruck eigenhändig zu unterzeichnen“, las ich. Gemeint war: Bitte unterschreiben. Warum klingt Amtsdeutsch, als hätte es Angst, verstanden zu werden? Die Antwort der Behörden lautet meist, Texte müssten rechtlich sicher sein. Das mag stimmen. Manche Städte beweisen allerdings, dass beides möglich ist: Sie schreiben ihre Briefe um, und plötzlich rufen weniger verwirrte Bürger an. Eine klare Sprache ist eben kein Luxus, sondern spart allen Zeit. Meine Adresse ist übrigens inzwischen geändert. Der Bescheid ging an die alte.
=
Deunăzi voiam doar să-mi schimb adresa. Un formular, mi-am zis, două minute. Formularul trimitea la o notă informativă, nota la un regulament și regulamentul la un alt formular. „Solicitantul are obligația de a semna olograf imprimatul”, am citit. Însemna: vă rugăm să semnați. De ce sună limbajul administrativ de parcă i-ar fi teamă să fie înțeles? Răspunsul autorităților e de regulă că textele trebuie să fie sigure juridic. O fi adevărat. Unele orașe dovedesc însă că se pot amândouă: își rescriu scrisorile și deodată sună mai puțini cetățeni nedumeriți. Un limbaj clar nu e un lux, ci economisește timpul tuturor. Adresa mea, apropo, a fost între timp schimbată. Decizia a ajuns la cea veche.
?Was wollte der Autor erledigen?|Ce voia autorul să rezolve?|seine Adresse ändern|einen Pass beantragen|ein Auto anmelden
+In manchen Städten wurden die Briefe vereinfacht.|În unele orașe scrisorile au fost simplificate.
-Der Autor hält klare Sprache für Luxus.|Autorul consideră limbajul clar un lux.
?Was ist am Ende ironisch?|Ce e ironic la final?|Der Brief ging an die alte Adresse.|Er musste eine Strafe zahlen.|Er ist wieder umgezogen.
*Das mag stimmen.
*Warum klingt Amtsdeutsch, als hätte es Angst, verstanden zu werden?
`, 'B2');
