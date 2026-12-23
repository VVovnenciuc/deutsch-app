// Sarcini de scriere — una pe capitol (format Goethe/telc „Schreiben").
// de: sarcina în germană · ro: traducere · points: ce trebuie să conțină · words: [min, max] · model: text model
export default [
// ---------------- A1 (25–40 de cuvinte)
{ id: 'w-a1-1', ch: 'k-a1-1', level: 'A1', title: 'Stell dich vor', words: [25, 40],
  de: 'Sie sind neu in einem Deutschkurs. Schreiben Sie einen kurzen Text über sich.',
  ro: 'Ești nou la un curs de germană. Scrie un text scurt despre tine.',
  points: ['Name und Herkunft', 'Wohnort', 'Beruf', 'Sprachen'],
  model: `Hallo! Ich heiße Aisha und komme aus Ägypten. Ich wohne in Köln. Ich bin Krankenschwester und arbeite in einem Krankenhaus. Ich spreche Arabisch, Englisch und ein bisschen Französisch. Jetzt lerne ich Deutsch.` },
{ id: 'w-a1-2', ch: 'k-a1-2', level: 'A1', title: 'Meine Familie', words: [25, 40],
  de: 'Schreiben Sie einer Freundin über Ihre Familie.',
  ro: 'Scrie-i unei prietene despre familia ta.',
  points: ['Wer gehört zu Ihrer Familie?', 'Wie alt sind sie?', 'Wo wohnen sie?'],
  model: `Liebe Anna,
meine Familie ist nicht groß. Mein Vater heißt Paolo, er ist 64. Meine Mutter heißt Giulia, sie ist 60. Ich habe einen Bruder. Er ist 35 und wohnt in Mailand. Meine Eltern wohnen in Turin.
Viele Grüße
Marco` },
{ id: 'w-a1-3', ch: 'k-a1-3', level: 'A1', title: 'Meine Wohnung', words: [25, 40],
  de: 'Sie haben eine neue Wohnung. Schreiben Sie eine Nachricht an einen Freund.',
  ro: 'Ai un apartament nou. Scrie un mesaj unui prieten.',
  points: ['Wie groß ist die Wohnung?', 'Welche Zimmer gibt es?', 'Was gefällt Ihnen?'],
  model: `Hallo Paul,
ich habe jetzt eine neue Wohnung! Sie ist 50 Quadratmeter groß. Es gibt ein Wohnzimmer, ein Schlafzimmer, eine Küche und ein Bad. Der Balkon ist sehr schön. Komm mich bald besuchen!
Lukas` },
{ id: 'w-a1-4', ch: 'k-a1-4', level: 'A1', title: 'Einkaufsliste', words: [25, 40],
  de: 'Ihr Mitbewohner geht einkaufen. Schreiben Sie ihm eine Nachricht.',
  ro: 'Colegul tău de apartament merge la cumpărături. Scrie-i un mesaj.',
  points: ['Was soll er kaufen? (mindestens 4 Dinge)', 'Wie viel?', 'Wann kochen Sie zusammen?'],
  model: `Hallo Max,
kannst du bitte einkaufen? Wir brauchen ein Brot, einen Liter Milch, sechs Eier und ein Kilo Kartoffeln. Und bitte zwei Tomaten. Heute Abend um sieben kochen wir zusammen.
Danke! Sara` },
{ id: 'w-a1-5', ch: 'k-a1-5', level: 'A1', title: 'Mein Tag', words: [25, 40],
  de: 'Beschreiben Sie Ihren Tag.',
  ro: 'Descrie-ți ziua.',
  points: ['Wann stehen Sie auf?', 'Wann arbeiten Sie?', 'Was machen Sie am Abend?'],
  model: `Ich stehe um sieben Uhr auf. Dann frühstücke ich und fahre mit dem Bus zur Arbeit. Ich arbeite von acht bis fünf. Am Abend koche ich und lerne Deutsch. Um elf gehe ich ins Bett.` },
{ id: 'w-a1-6', ch: 'k-a1-6', level: 'A1', title: 'Einladung zum Kino', words: [25, 40],
  de: 'Sie möchten mit einer Kollegin ins Kino gehen. Schreiben Sie ihr eine Nachricht.',
  ro: 'Vrei să mergi la cinema cu o colegă. Scrie-i un mesaj.',
  points: ['Wann?', 'Welcher Film?', 'Wo treffen Sie sich?'],
  model: `Hallo Lena,
hast du am Freitag Zeit? Ich möchte ins Kino gehen. Es gibt einen neuen Film mit Tom Hanks. Der Film beginnt um 20 Uhr. Treffen wir uns um halb acht vor dem Kino?
Liebe Grüße
Jonas` },
{ id: 'w-a1-7', ch: 'k-a1-7', level: 'A1', title: 'Der Weg zu mir', words: [25, 40],
  de: 'Ein Freund besucht Sie zum ersten Mal. Beschreiben Sie den Weg vom Bahnhof zu Ihrer Wohnung.',
  ro: 'Un prieten te vizitează prima dată. Descrie drumul de la gară la apartamentul tău.',
  points: ['Welcher Bus / zu Fuß?', 'Wohin gehen (links, rechts, geradeaus)?', 'Hausnummer und Stock'],
  model: `Hallo Tom,
vom Bahnhof nimmst du den Bus Nummer 5. Du fährst vier Stationen bis zum Park. Dann gehst du geradeaus und die erste Straße rechts. Ich wohne in der Gartenstraße 8 im zweiten Stock.
Bis Samstag!` },
{ id: 'w-a1-8', ch: 'k-a1-8', level: 'A1', title: 'Ich bin krank', words: [25, 40],
  de: 'Sie sind krank und können nicht zur Arbeit kommen. Schreiben Sie Ihrem Chef eine E-Mail.',
  ro: 'Ești bolnav și nu poți veni la serviciu. Scrie-i șefului un e-mail.',
  points: ['Was haben Sie?', 'Wie lange bleiben Sie zu Hause?', 'Was ist mit der Arbeit?'],
  model: `Sehr geehrter Herr Weber,
leider bin ich krank. Ich habe Fieber und Kopfschmerzen. Ich gehe heute zum Arzt und bleibe bis Mittwoch zu Hause. Die Liste für die Kunden ist fertig. Mein Kollege Andrei hilft bei Problemen.
Viele Grüße
Lukas Meyer` },
{ id: 'w-a1-9', ch: 'k-a1-9', level: 'A1', title: 'Mein Beruf', words: [25, 40],
  de: 'Beschreiben Sie Ihre Arbeit.',
  ro: 'Descrie-ți munca.',
  points: ['Was sind Sie von Beruf?', 'Wo arbeiten Sie?', 'Was machen Sie jeden Tag?', 'Gefällt Ihnen die Arbeit?'],
  model: `Ich bin Busfahrer. Ich arbeite in einer Firma in Graz. Jeden Tag fahre ich die Linie 7 durch die Stadt. Manchmal helfe ich den Fahrgästen. Die Arbeit ist interessant, aber manchmal stressig.` },
// ---------------- A2 (40–60)
{ id: 'w-a2-1', ch: 'k-a2-1', level: 'A2', title: 'Mein Lebenslauf', words: [40, 60],
  de: 'Schreiben Sie für ein Online-Profil einen kurzen Text über Ihren Lebensweg.',
  ro: 'Scrie pentru un profil online un text scurt despre parcursul tău.',
  points: ['Schule und Studium', 'erste Arbeit', 'was Sie jetzt machen'],
  model: `Ich bin in Vietnam geboren und habe dort die Schule besucht. Danach habe ich in Hanoi Wirtschaft studiert. Meine erste Stelle war in einem Hotel, wo ich an der Rezeption gearbeitet habe. Dort habe ich fünf Jahre gearbeitet. Jetzt wohne ich in Hamburg und lerne Deutsch, weil ich hier im Tourismus arbeiten möchte.` },
{ id: 'w-a2-2', ch: 'k-a2-2', level: 'A2', title: 'Nachricht an den Nachbarn', words: [40, 60],
  de: 'Sie machen am Samstag eine Party. Schreiben Sie einen Zettel für Ihre Nachbarn.',
  ro: 'Faci sâmbătă o petrecere. Scrie un bilet pentru vecini.',
  points: ['Was feiern Sie und wann?', 'Entschuldigen Sie sich für den Lärm.', 'Laden Sie die Nachbarn ein.'],
  model: `Liebe Nachbarn,
am Samstag feiere ich meinen Geburtstag. Die Party beginnt um 19 Uhr. Es kann vielleicht ein bisschen laut werden, dafür möchte ich mich schon jetzt entschuldigen. Um Mitternacht machen wir die Musik leiser. Sie sind herzlich eingeladen! Kommen Sie gern vorbei.
Sara Rossi, 2. Stock` },
{ id: 'w-a2-3', ch: 'k-a2-3', level: 'A2', title: 'Termin absagen', words: [40, 60],
  de: 'Sie haben morgen einen Termin beim Physiotherapeuten, aber Sie können nicht kommen. Schreiben Sie eine E-Mail an die Praxis.',
  ro: 'Ai mâine programare la fizioterapeut, dar nu poți veni. Scrie un e-mail cabinetului.',
  points: ['Entschuldigung und Grund', 'neuer Termin', 'Wann haben Sie Zeit?'],
  model: `Sehr geehrte Damen und Herren,
ich habe morgen um 15 Uhr einen Termin bei Frau Schmidt. Leider kann ich nicht kommen, weil ich eine wichtige Besprechung bei der Arbeit habe. Das tut mir leid. Könnte ich einen neuen Termin bekommen? Ich habe nächste Woche am Dienstag oder Donnerstag ab 16 Uhr Zeit.
Mit freundlichen Grüßen
Daniel Weber` },
{ id: 'w-a2-4', ch: 'k-a2-4', level: 'A2', title: 'Restaurant-Bewertung', words: [40, 60],
  de: 'Sie waren in einem neuen Restaurant. Schreiben Sie eine Bewertung im Internet.',
  ro: 'Ai fost la un restaurant nou. Scrie o recenzie pe internet.',
  points: ['Was haben Sie gegessen?', 'Wie waren Essen und Service?', 'Empfehlen Sie das Restaurant?'],
  model: `Gestern war ich mit meiner Familie im Restaurant „Zur Linde". Ich habe ein Schnitzel mit Salat gegessen, das war sehr lecker. Die Suppe war leider etwas kalt. Der Kellner war freundlich, aber wir mussten lange warten. Die Preise sind in Ordnung. Insgesamt kann ich das Restaurant empfehlen: vier von fünf Sternen.` },
{ id: 'w-a2-5', ch: 'k-a2-5', level: 'A2', title: 'Urlaubsgrüße', words: [40, 60],
  de: 'Sie sind im Urlaub. Schreiben Sie eine Postkarte an Ihre Kollegen.',
  ro: 'Ești în concediu. Scrie o carte poștală colegilor.',
  points: ['Wo sind Sie und wie sind Sie gereist?', 'Wie ist das Wetter?', 'Was haben Sie schon gemacht?'],
  model: `Liebe Kolleginnen und Kollegen,
viele Grüße aus Wien! Ich bin mit dem Zug gefahren, die Reise hat zwölf Stunden gedauert. Das Wetter ist super, jeden Tag scheint die Sonne. Gestern habe ich das Schloss Schönbrunn besucht und am Abend habe ich einen Wiener Kaffee getrunken. Am Montag bin ich wieder im Büro.
Bis bald!
Mia` },
{ id: 'w-a2-6', ch: 'k-a2-6', level: 'A2', title: 'Kurze Bewerbung', words: [40, 60],
  de: 'Sie haben eine Anzeige für eine Stelle am Empfang gelesen. Schreiben Sie eine kurze E-Mail.',
  ro: 'Ai citit un anunț pentru un post la recepție. Scrie un e-mail scurt.',
  points: ['Warum schreiben Sie?', 'Ihre Erfahrung', 'Fragen Sie nach einem Gespräch.'],
  model: `Sehr geehrte Frau Becker,
ich habe Ihre Anzeige im Internet gelesen und interessiere mich für die Stelle am Empfang. Ich habe zehn Jahre Erfahrung in Hotels und Büros. Ich arbeite gern im Team und lerne schnell. Gern möchte ich mich persönlich vorstellen. Wann hätten Sie Zeit für ein Gespräch?
Mit freundlichen Grüßen
Fatma Yilmaz` },
{ id: 'w-a2-7', ch: 'k-a2-7', level: 'A2', title: 'Ohne Handy?', words: [40, 60],
  de: 'In einem Forum fragt jemand: „Wie oft benutzt ihr euer Handy?" Schreiben Sie Ihre Antwort.',
  ro: 'Pe un forum cineva întreabă: „Cât de des vă folosiți telefonul?” Scrie-ți răspunsul.',
  points: ['Wie oft und wofür benutzen Sie das Handy?', 'Was ist gut daran?', 'Was ist ein Problem?'],
  model: `Ich benutze mein Handy sehr oft, bestimmt drei Stunden am Tag. Ich lese Nachrichten, schreibe mit meiner Familie und lerne Deutsch mit einer App. Das ist praktisch, weil ich alles schnell finden kann. Aber am Abend schaue ich zu lange auf den Bildschirm und schlafe dann schlecht. Deshalb mache ich das Handy jetzt um zehn Uhr aus.` },
{ id: 'w-a2-8', ch: 'k-a2-8', level: 'A2', title: 'Frage an die Bank', words: [40, 60],
  de: 'Ihre Bankkarte funktioniert nicht. Schreiben Sie eine E-Mail an Ihre Bank.',
  ro: 'Cardul tău bancar nu funcționează. Scrie un e-mail băncii.',
  points: ['Was ist passiert?', 'Was brauchen Sie?', 'Wie kann man Sie erreichen?'],
  model: `Sehr geehrte Damen und Herren,
seit gestern funktioniert meine Bankkarte nicht mehr. Im Supermarkt und am Geldautomaten kommt immer eine Fehlermeldung. Ich brauche die Karte dringend, weil ich nächste Woche verreise. Können Sie mir bitte eine neue Karte schicken? Sie erreichen mich unter der Nummer 0176 123 456.
Mit freundlichen Grüßen
Jonas Berg` },
{ id: 'w-a2-9', ch: 'k-a2-9', level: 'A2', title: 'Wochenende', words: [40, 60],
  de: 'Schreiben Sie einer Freundin, was Sie am Wochenende gemacht haben.',
  ro: 'Scrie-i unei prietene ce ai făcut în weekend.',
  points: ['Samstag', 'Sonntag', 'Was hat Ihnen am besten gefallen?'],
  model: `Hallo Sara,
mein Wochenende war toll! Am Samstag bin ich mit Freunden in die Berge gefahren. Wir sind vier Stunden gewandert und haben ein Picknick gemacht. Am Sonntag habe ich lange geschlafen und am Nachmittag ein Konzert im Park besucht. Am besten hat mir die Wanderung gefallen, die Aussicht war wunderschön.
Und du? Was hast du gemacht?
Emil` },
// ---------------- B1 (70–100)
{ id: 'w-b1-1', ch: 'k-b1-1', level: 'B1', title: 'Eine wichtige Erinnerung', words: [70, 100],
  de: 'Erzählen Sie in einem Blogbeitrag von einem Tag, den Sie nie vergessen werden.',
  ro: 'Povestește într-o postare de blog despre o zi pe care n-o vei uita niciodată.',
  points: ['Wann und wo war das?', 'Was ist passiert?', 'Warum ist der Tag so wichtig für Sie?'],
  model: `Einen Tag werde ich nie vergessen: meinen ersten Arbeitstag als Krankenpflegerin in Zürich. Ich war damals 24 Jahre alt und sehr nervös. Schon am Vormittag kamen viele Notfälle, und alle Kollegen waren gestresst. Die Stationsleiterin hat mich gebeten, einem älteren Patienten zu helfen. Er sprach nur Italienisch, und ich konnte für ihn übersetzen. Am Ende des Tages hat er sich mit einem großen Lächeln bedankt. An diesem Tag habe ich verstanden, dass ich den richtigen Beruf gewählt hatte.` },
{ id: 'w-b1-2', ch: 'k-b1-2', level: 'B1', title: 'Beschwerde über Überstunden', words: [70, 100],
  de: 'Sie müssen seit Wochen viele Überstunden machen. Schreiben Sie eine E-Mail an Ihre Teamleiterin.',
  ro: 'De săptămâni întregi trebuie să faci multe ore suplimentare. Scrie un e-mail team leader-ului.',
  points: ['Beschreiben Sie die Situation.', 'Welche Folgen hat das für Sie?', 'Machen Sie einen Vorschlag.'],
  model: `Liebe Frau Hoffmann,
ich möchte mit Ihnen über meine Arbeitszeiten sprechen. Seit dem Beginn des neuen Projekts arbeite ich fast jeden Tag zwei Stunden länger und oft auch am Wochenende. Ich mache die Arbeit gern, aber ich merke, dass ich müde und weniger konzentriert bin. Außerdem habe ich kaum noch Zeit für meine Familie. Wäre es möglich, eine zusätzliche Person für das Projekt einzusetzen oder einige Aufgaben zu verschieben? Ich würde mich über ein Gespräch freuen.
Viele Grüße
Lena` },
{ id: 'w-b1-3', ch: 'k-b1-3', level: 'B1', title: 'Anleitung schreiben', words: [70, 100],
  de: 'Ein neuer Kollege soll lernen, wie man abends das Geschäft schließt. Schreiben Sie ihm eine kurze Anleitung.',
  ro: 'Un coleg nou trebuie să învețe cum se închide seara magazinul. Scrie-i un ghid scurt.',
  points: ['Was muss er zuerst machen?', 'die einzelnen Schritte (zuerst, dann, danach…)', 'Was macht er bei Problemen?'],
  model: `Hallo Daniel,
hier ist eine kurze Anleitung für den Abend. Zuerst prüfst du, ob noch Kunden im Geschäft sind. Dann zählst du das Geld in der Kasse und schreibst den Betrag in die Liste. Danach kontrollierst du die Kühlschränke: Die Türen müssen gut geschlossen sein. Zum Schluss machst du das Licht aus, schaltest den Alarm ein und schließt die Tür zweimal ab. Einmal pro Woche wird auch das Lager kontrolliert. Wenn etwas nicht stimmt, ruf mich bitte sofort an.
Viele Grüße` },
{ id: 'w-b1-4', ch: 'k-b1-4', level: 'B1', title: 'Rat für einen Freund', words: [70, 100],
  de: 'Ein Freund hat Streit mit seinem Mitbewohner. Er bittet Sie um Rat. Schreiben Sie ihm.',
  ro: 'Un prieten s-a certat cu colegul de apartament. Îți cere un sfat. Scrie-i.',
  points: ['Zeigen Sie Verständnis.', 'Geben Sie zwei Ratschläge.', 'Bieten Sie Hilfe an.'],
  model: `Lieber Andrei,
danke für deine Nachricht. Ich kann gut verstehen, dass du dich ärgerst, wenn dein Mitbewohner nie die Küche aufräumt. Das kenne ich aus meiner Studienzeit. Ich würde an deiner Stelle in Ruhe mit ihm sprechen, nicht direkt nach einem Streit. Vielleicht könnt ihr zusammen einen Putzplan machen, dann ist alles klar geregelt. Wenn das nicht hilft, solltet ihr überlegen, ob ihr wirklich zusammenpasst. Wenn du willst, können wir am Wochenende telefonieren.
Viele Grüße
Felix` },
{ id: 'w-b1-5', ch: 'k-b1-5', level: 'B1', title: 'Meine Pläne', words: [70, 100],
  de: 'Ein Online-Magazin fragt: „Welche Pläne haben Sie für die nächsten fünf Jahre?" Schreiben Sie Ihre Antwort.',
  ro: 'O revistă online întreabă: „Ce planuri aveți pentru următorii cinci ani?” Scrie-ți răspunsul.',
  points: ['beruflich', 'privat', 'Was müssen Sie dafür tun?'],
  model: `In den nächsten fünf Jahren möchte ich mich beruflich weiterentwickeln. Mein Ziel ist es, als Ingenieurin in einem internationalen Team zu arbeiten. Dafür lerne ich jeden Tag Deutsch und mache abends einen Kurs für Projektmanagement. Privat möchte ich mit meinem Mann nach Österreich ziehen und vielleicht ein kleines Café eröffnen. Ich weiß, dass das viel Arbeit und Geduld kostet. Aber wenn man ein klares Ziel hat, findet man auch die Motivation.` },
{ id: 'w-b1-6', ch: 'k-b1-6', level: 'B1', title: 'Gesund leben', words: [70, 100],
  de: 'In einem Forum geht es um das Thema „Gesund leben trotz Bürojob". Schreiben Sie Ihre Tipps.',
  ro: 'Pe un forum se discută tema „Viață sănătoasă în ciuda jobului de birou”. Scrie-ți sfaturile.',
  points: ['Ihre Situation', 'zwei oder drei Tipps', 'Ihre Erfahrung damit'],
  model: `Ich arbeite auch acht Stunden am Tag am Computer und kenne das Problem gut. Früher hatte ich oft Rückenschmerzen. Inzwischen habe ich ein paar Dinge geändert. Erstens stehe ich jede Stunde auf und gehe ein paar Minuten. Zweitens fahre ich, wenn das Wetter gut ist, mit dem Fahrrad zur Arbeit. Drittens trinke ich mehr Wasser und weniger Kaffee. Seitdem fühle ich mich viel besser und kann mich auch besser konzentrieren. Probiert es einfach aus!` },
{ id: 'w-b1-7', ch: 'k-b1-7', level: 'B1', title: 'Soziale Medien – Ihre Meinung', words: [70, 100],
  de: 'Sollen Jugendliche erst ab 16 Jahren soziale Netzwerke benutzen dürfen? Schreiben Sie Ihre Meinung.',
  ro: 'Ar trebui tinerii să aibă voie să folosească rețelele sociale abia de la 16 ani? Scrie-ți părerea.',
  points: ['Ihre Meinung', 'Argumente dafür oder dagegen', 'ein Beispiel'],
  model: `Meiner Meinung nach ist ein Mindestalter von 16 Jahren für soziale Netzwerke sinnvoll. Jüngere Kinder können oft noch nicht erkennen, ob eine Nachricht wahr oder falsch ist. Außerdem gibt es in sozialen Medien viel Druck: Man vergleicht sich ständig mit anderen. Andererseits sind die Netzwerke auch ein Ort, an dem Jugendliche Kontakt zu Freunden halten. Ein komplettes Verbot ist deshalb schwierig zu kontrollieren. Wichtiger finde ich, dass Schulen und Eltern Kindern zeigen, wie man die Medien verantwortungsvoll nutzt.` },
{ id: 'w-b1-8', ch: 'k-b1-8', level: 'B1', title: 'Reklamation', words: [70, 100],
  de: 'Sie haben online eine Kaffeemaschine gekauft. Sie ist nach einer Woche kaputt. Schreiben Sie dem Online-Shop.',
  ro: 'Ai cumpărat online un espressor. După o săptămână s-a stricat. Scrie-i magazinului online.',
  points: ['Was haben Sie wann gekauft?', 'Was ist das Problem?', 'Was erwarten Sie?'],
  model: `Sehr geehrte Damen und Herren,
am 5. Mai habe ich in Ihrem Online-Shop eine Kaffeemaschine bestellt (Bestellnummer 77812). Leider funktioniert das Gerät schon nach einer Woche nicht mehr: Es kommt kein Wasser mehr durch, obwohl ich es genau nach Anleitung benutzt habe. Da die Maschine noch Garantie hat, bitte ich Sie, mir kostenlos ein neues Gerät zu schicken. Falls das nicht möglich ist, möchte ich mein Geld zurück. Bitte teilen Sie mir mit, wie ich die Maschine zurückschicken soll.
Mit freundlichen Grüßen
Olga Petrova` },
{ id: 'w-b1-9', ch: 'k-b1-9', level: 'B1', title: 'Leben in der Stadt oder auf dem Land?', words: [70, 100],
  de: 'Wo möchten Sie lieber leben: in der Stadt oder auf dem Land? Schreiben Sie einen Beitrag für ein Forum.',
  ro: 'Unde ai prefera să trăiești: la oraș sau la țară? Scrie o postare pe un forum.',
  points: ['Ihre Wahl', 'Vorteile', 'Nachteile', 'Ihre Erfahrung'],
  model: `Ich bin in einer kleinen Stadt aufgewachsen und lebe gern in der Stadt. Ein großer Vorteil ist, dass alles in der Nähe ist: Geschäfte, Ärzte, Kinos und gute Jobs, auch für junge Leute. Außerdem gibt es öffentliche Verkehrsmittel, sodass man kein Auto braucht. Natürlich hat die Stadt auch Nachteile: Es ist laut, die Luft ist schlechter und die Mieten sind hoch. Auf dem Land ist es ruhiger, aber dort würde ich mich wahrscheinlich langweilen. Für die Wochenenden fahre ich aber sehr gern aufs Land.` },
// ---------------- B2 (120–150)
{ id: 'w-b2-1', ch: 'k-b2-1', level: 'B2', title: 'Vier-Tage-Woche: Stellungnahme', words: [120, 150],
  de: 'Ihre Firma diskutiert die Einführung der Vier-Tage-Woche. Schreiben Sie eine Stellungnahme für die Mitarbeiterzeitung.',
  ro: 'Firma ta discută introducerea săptămânii de patru zile. Scrie o luare de poziție pentru revista angajaților.',
  points: ['Ihre Position', 'Vorteile und Nachteile abwägen', 'Bedingungen für eine erfolgreiche Einführung', 'Fazit'],
  model: `Die Diskussion über die Vier-Tage-Woche wird in unserer Firma intensiv geführt, und ich möchte meine Sicht darlegen. Grundsätzlich halte ich das Modell für eine große Chance. Erfahrungen aus anderen Unternehmen zeigen, dass Beschäftigte ausgeruhter und motivierter sind und dass die Produktivität häufig nicht sinkt. Zudem würden wir als Arbeitgeber attraktiver, was angesichts des Fachkräftemangels entscheidend ist.
Allerdings darf man die Risiken nicht unterschätzen. Gerade im Kundendienst muss die Erreichbarkeit bei Störungen jederzeit gewährleistet sein. Deshalb wäre ein rotierendes System sinnvoll, bei dem nicht alle am selben Tag frei haben. Außerdem sollten wir zunächst eine Testphase von sechs Monaten vereinbaren.
Mein Fazit: Mit klaren Regeln kann die Vier-Tage-Woche allen nützen.` },
{ id: 'w-b2-2', ch: 'k-b2-2', level: 'B2', title: 'Auf Kritik reagieren', words: [120, 150],
  de: 'Ein Kunde hat sich per E-Mail beschwert, dass ein Lieferausfall zu spät gemeldet wurde. Antworten Sie ihm.',
  ro: 'Un client s-a plâns pe e-mail că o livrare anulată a fost anunțată prea târziu. Răspunde-i.',
  points: ['Bedanken Sie sich für die Rückmeldung.', 'Erklären Sie sachlich, was passiert ist.', 'Entschuldigen Sie sich angemessen.', 'Nennen Sie konkrete Maßnahmen.'],
  model: `Sehr geehrter Herr Krämer,
vielen Dank für Ihre offene Rückmeldung. Sie haben völlig recht: Über den Ausfall der Lieferung am Dienstag hätten wir Sie früher informieren müssen. Dafür möchte ich mich ausdrücklich entschuldigen.
Zur Erklärung: Gegen 9 Uhr kam es aufgrund eines Motorschadens zu einem Ausfall unseres Lieferwagens. Unser Team hat sich zunächst ausschließlich auf die Suche nach einem Ersatzfahrzeug konzentriert, sodass die Benachrichtigung der Kunden zu spät erfolgte. Am Nachmittag konnte die Ware ausgeliefert werden; beschädigt wurde nichts.
Wir haben daraus gelernt: Künftig informiert eine fest zuständige Person die Kunden spätestens 15 Minuten nach Bekanntwerden einer Verzögerung. Zudem erhalten Sie einen Link, über den Sie den aktuellen Stand jederzeit sehen können.
Mit freundlichen Grüßen
Pierre Martin` },
{ id: 'w-b2-3', ch: 'k-b2-3', level: 'B2', title: 'Bargeld abschaffen?', words: [120, 150],
  de: 'Ein Wirtschaftsmagazin sammelt Meinungen zum Thema „Sollte Bargeld abgeschafft werden?". Schreiben Sie einen Leserbrief.',
  ro: 'O revistă economică strânge opinii pe tema „Ar trebui desființat numerarul?”. Scrie o scrisoare a cititorului.',
  points: ['Ihre Meinung', 'mindestens zwei Argumente', 'ein Gegenargument und Ihre Antwort darauf', 'Schluss'],
  model: `Sehr geehrte Redaktion,
mit Interesse habe ich Ihren Artikel über die Zukunft des Bargelds gelesen. Ich bin der Meinung, dass Bargeld auf keinen Fall abgeschafft werden sollte.
Erstens schützt Bargeld unsere Privatsphäre: Mit jeder digitalen Zahlung entstehen Daten, die gespeichert und ausgewertet werden können. Zweitens ist Bargeld krisensicher. Ein Stromausfall oder ein Hackerangriff kann Zahlungssysteme schnell lahmlegen. Außerdem kommen viele ältere Menschen mit digitalen Zahlungen nicht gut zurecht und wären ohne Bargeld vom Alltag ausgeschlossen.
Befürworter wenden ein, dass Bargeld teuer und unpraktisch sei. Das stimmt teilweise, doch niemand wird gezwungen, bar zu bezahlen. Es geht um die Wahlfreiheit.
Deshalb plädiere ich dafür, beide Zahlungsarten gleichberechtigt zu erhalten.
Mit freundlichen Grüßen
Laura Fischer` },
{ id: 'w-b2-4', ch: 'k-b2-4', level: 'B2', title: 'KI im Büro – ein Bericht', words: [120, 150],
  de: 'Ihr Abteilungsleiter möchte wissen, ob Ihr Team KI-Werkzeuge nutzen sollte. Schreiben Sie einen kurzen Bericht.',
  ro: 'Șeful de departament vrea să știe dacă echipa ar trebui să folosească unelte IA. Scrie un raport scurt.',
  points: ['Ausgangslage', 'Chancen', 'Risiken', 'Empfehlung'],
  model: `Bericht: Einsatz von KI-Werkzeugen im Kundenservice
Ausgangslage: In den letzten Monaten haben mehrere Kollegen privat KI-Assistenten getestet, etwa zur Formulierung von E-Mails oder zur Übersetzung von Anfragen.
Chancen: Routineaufgaben wie das Schreiben von Standardantworten oder Protokollen ließen sich deutlich beschleunigen. Besonders neue Kollegen könnten schneller eingearbeitet werden.
Risiken: Die Systeme liefern gelegentlich fehlerhafte Ergebnisse, die überzeugend wirken. Zudem dürfen vertrauliche Daten, etwa Kundendaten oder Zugangsdaten, keinesfalls in externe Dienste gelangen.
Empfehlung: Ich empfehle eine dreimonatige Testphase mit einem datenschutzkonformen Werkzeug. Alle generierten Texte müssen vor dem Versand geprüft und korrigiert werden. Danach sollte das Team die Erfahrungen gemeinsam auswerten.` },
{ id: 'w-b2-5', ch: 'k-b2-5', level: 'B2', title: 'Ehrenamt – ja oder nein?', words: [120, 150],
  de: 'Sollte ein soziales Jahr für alle jungen Menschen Pflicht werden? Schreiben Sie einen argumentativen Text.',
  ro: 'Ar trebui un an de serviciu social să devină obligatoriu pentru toți tinerii? Scrie un text argumentativ.',
  points: ['Einleitung zum Thema', 'Argumente dafür', 'Argumente dagegen', 'eigene Position'],
  model: `In letzter Zeit wird immer wieder gefordert, ein verpflichtendes soziales Jahr für junge Menschen einzuführen. Doch ist das eine gute Idee?
Befürworter argumentieren, dass ein solches Jahr den gesellschaftlichen Zusammenhalt stärke. Junge Menschen lernen Lebensbereiche kennen, mit denen sie sonst kaum in Berührung kämen, etwa die Pflege oder die Arbeit mit Geflüchteten. Zudem könnten Einrichtungen, die unter Personalmangel leiden, entlastet werden.
Kritiker halten dagegen, dass eine Pflicht dem Grundgedanken des Ehrenamts widerspreche, das von Freiwilligkeit lebt. Außerdem würde der Berufseinstieg um ein Jahr verzögert.
Ich persönlich halte eine Pflicht für den falschen Weg. Sinnvoller wäre es, freiwillige Dienste attraktiver zu machen, etwa durch eine bessere Bezahlung und die Anerkennung im Studium.` },
{ id: 'w-b2-6', ch: 'k-b2-6', level: 'B2', title: 'Vorschlag an die Stadt', words: [120, 150],
  de: 'Ihre Stadt bittet die Bürger um Vorschläge für mehr Nachhaltigkeit. Schreiben Sie einen formellen Brief.',
  ro: 'Orașul tău le cere cetățenilor propuneri pentru mai multă sustenabilitate. Scrie o scrisoare formală.',
  points: ['Anlass des Schreibens', 'ein konkreter Vorschlag', 'Vorteile des Vorschlags', 'mögliche Umsetzung'],
  model: `Sehr geehrte Damen und Herren,
mit großem Interesse habe ich gelesen, dass die Stadt Vorschläge für mehr Nachhaltigkeit sammelt. Gern möchte ich eine Idee einbringen.
Ich schlage vor, in jedem Stadtteil ein Repair-Café einzurichten, in dem Freiwillige gemeinsam mit den Bürgern defekte Geräte reparieren. Viele Elektrogeräte landen im Müll, obwohl sie mit wenig Aufwand wieder funktionieren würden.
Die Vorteile liegen auf der Hand: Es entsteht weniger Abfall, die Bürger sparen Geld, und es entsteht ein Treffpunkt für Menschen aller Generationen.
Für die Umsetzung würden lediglich Räume, zum Beispiel in Schulen oder Bibliotheken, sowie etwas Werkzeug benötigt. Ich selbst wäre bereit, bei der Organisation mitzuhelfen.
Mit freundlichen Grüßen
Kenji Tanaka` },
{ id: 'w-b2-7', ch: 'k-b2-7', level: 'B2', title: 'Ständig erreichbar?', words: [120, 150],
  de: 'Ein Gesundheitsmagazin fragt: „Sollte es ein Recht auf Nichterreichbarkeit nach Feierabend geben?" Schreiben Sie Ihre Meinung.',
  ro: 'O revistă de sănătate întreabă: „Ar trebui să existe dreptul de a nu fi contactat după program?” Scrie-ți părerea.',
  points: ['Ihre Position', 'Folgen ständiger Erreichbarkeit', 'Ausnahmen', 'Vorschlag'],
  model: `Ständige Erreichbarkeit ist in vielen Berufen zur Normalität geworden. Ich halte ein Recht auf Nichterreichbarkeit für dringend notwendig.
Wer abends und am Wochenende E-Mails beantwortet, kann nie wirklich abschalten. Studien zeigen, dass dies auf Dauer zu Schlafstörungen und Erschöpfung führen kann. Letztlich schadet das auch den Unternehmen, denn erschöpfte Mitarbeiter sind häufiger krank.
Natürlich gibt es Ausnahmen. In Krankenhäusern oder bei der Feuerwehr müssen Notfälle auch nachts bearbeitet werden. Dafür gibt es jedoch einen geregelten Bereitschaftsdienst, der klar begrenzt und zusätzlich bezahlt wird.
Mein Vorschlag wäre daher, dass Unternehmen verbindliche Regeln festlegen: Außerhalb der Arbeitszeit sollte niemand verpflichtet sein zu antworten, außer im vereinbarten Bereitschaftsdienst.` },
{ id: 'w-b2-8', ch: 'k-b2-8', level: 'B2', title: 'Lernen im Erwachsenenalter', words: [120, 150],
  de: 'Schreiben Sie für einen Blog einen Beitrag darüber, wie Erwachsene erfolgreich eine Fremdsprache lernen können.',
  ro: 'Scrie pentru un blog o postare despre cum pot adulții să învețe cu succes o limbă străină.',
  points: ['Ihre eigene Erfahrung', 'wirksame Methoden', 'typische Fehler', 'Ratschlag'],
  model: `Viele glauben, dass man als Erwachsener keine Sprache mehr richtig lernen kann. Die Erfahrung vieler Lernender zeigt das Gegenteil: Meine Kollegin Mei hat erst mit 40 angefangen, Deutsch zu lernen, und spricht heute fließend.
Am wirksamsten ist für mich das regelmäßige Lernen in kleinen Einheiten. Statt einmal pro Woche drei Stunden zu pauken, lerne ich täglich etwa eine Stunde – mit Karteikarten, die nach einem festen System wiederholt werden. Außerdem schreibe ich kurze Texte und lasse sie korrigieren.
Ein typischer Fehler ist, nur passiv zu lernen, also Texte zu lesen oder Vokabeln zu markieren. Erst wenn man Wörter aktiv abruft und selbst Sätze bildet, bleiben sie im Gedächtnis.
Mein Rat: Setzen Sie sich ein konkretes Ziel, etwa eine Prüfung, und bleiben Sie dran – auch an Tagen ohne Motivation.` },
{ id: 'w-b2-9', ch: 'k-b2-9', level: 'B2', title: 'Eine Rezension', words: [120, 150],
  de: 'Schreiben Sie eine Rezension über einen Film, eine Serie oder ein Buch, das Sie beeindruckt hat.',
  ro: 'Scrie o recenzie despre un film, un serial sau o carte care te-a impresionat.',
  points: ['kurze Inhaltsangabe', 'was Ihnen gefallen hat', 'Kritikpunkte', 'Empfehlung und Zielgruppe'],
  model: `Vor kurzem habe ich die Serie „Dark" gesehen, die in einer kleinen deutschen Stadt spielt. Nachdem ein Junge spurlos verschwindet, entdecken vier Familien ein Geheimnis, das über mehrere Generationen zurückreicht.
Besonders beeindruckt hat mich die dichte Atmosphäre. Musik, Kameraführung und die düstere Landschaft erzeugen eine Spannung, die bis zur letzten Folge anhält. Auch die Schauspieler überzeugen durchweg.
Allerdings ist die Handlung stellenweise so komplex, dass man ohne Notizen leicht den Überblick verliert. Wer die Serie nebenbei schaut, wird wahrscheinlich enttäuscht sein.
Insgesamt kann ich „Dark" allen empfehlen, die anspruchsvolle Geschichten mögen und bereit sind, sich darauf einzulassen. Für Deutschlernende ist die Serie zudem eine hervorragende Hörübung.` },
{ id: 'w-b2-10', ch: 'k-b2-10', level: 'B2', title: 'Antrag an eine Behörde', words: [120, 150],
  de: 'Sie möchten bei der Ausländerbehörde einen Termin verschieben, weil Sie ein Dokument noch nicht haben. Schreiben Sie einen formellen Brief.',
  ro: 'Vrei să amâni o programare la oficiul pentru străini, pentru că nu ai încă un document. Scrie o scrisoare formală.',
  points: ['Bezug (Termin, Aktenzeichen)', 'Grund für die Verschiebung', 'Bitte um neuen Termin', 'Angebot, fehlende Unterlagen nachzureichen'],
  model: `Sehr geehrte Damen und Herren,
für den 14. März um 10:30 Uhr habe ich einen Termin bei Ihnen zur Verlängerung meines Aufenthaltstitels (Aktenzeichen 2026-4417).
Leider muss ich Sie bitten, diesen Termin zu verschieben. Für den Antrag benötige ich eine beglaubigte Übersetzung meiner Geburtsurkunde. Diese habe ich bereits Anfang Februar beantragt, doch das Übersetzungsbüro kann sie aufgrund der hohen Nachfrage erst Ende März fertigstellen.
Daher bitte ich Sie, mir einen neuen Termin ab dem 1. April zu geben. Sollte eine Verschiebung nicht möglich sein, könnte ich die fehlende Übersetzung auch nachreichen. Bitte teilen Sie mir mit, welche Lösung Ihnen lieber ist.
Für Ihr Verständnis bedanke ich mich im Voraus.
Mit freundlichen Grüßen
Ines Garcia` },
// ---------------- C1 (180–220)
{ id: 'w-c1-1', ch: 'k-c1-1', level: 'C1', title: 'Führung im Wandel', words: [180, 220],
  de: 'Ein Wirtschaftsmagazin fragt: „Brauchen moderne Unternehmen noch klassische Hierarchien?" Verfassen Sie einen Kommentar.',
  ro: 'O revistă economică întreabă: „Mai au nevoie companiile moderne de ierarhii clasice?” Scrie un comentariu.',
  points: ['Einordnung des Themas', 'Argumente für flache Strukturen', 'Grenzen und Risiken', 'begründetes Fazit'],
  model: `Kaum ein Thema wird in der Arbeitswelt derzeit so intensiv diskutiert wie die Frage, ob klassische Hierarchien ausgedient haben. Agile Methoden, Homeoffice und eine junge Generation mit hohen Ansprüchen an Mitbestimmung stellen traditionelle Führungsmodelle zunehmend infrage.
Für flache Strukturen spricht vieles: Entscheidungen werden dort getroffen, wo das Fachwissen liegt, Abstimmungswege verkürzen sich, und Beschäftigte übernehmen mehr Eigenverantwortung. Studien zeigen zudem, dass Mitarbeitende in solchen Organisationen motivierter sind und seltener kündigen.
Allerdings wäre es naiv, Hierarchien pauschal zu verteufeln. Gerade in Krisensituationen braucht es jemanden, der rasch entscheidet und Verantwortung trägt. Ohne klare Zuständigkeiten drohen endlose Abstimmungsrunden, und informelle Machtstrukturen ersetzen die formellen – meist ohne Transparenz.
Meines Erachtens liegt die Lösung nicht im Entweder-oder. Unternehmen sollten Hierarchien dort beibehalten, wo sie Orientierung geben, und gleichzeitig Teams so viel Selbstorganisation wie möglich zugestehen. Entscheidend ist letztlich weniger die Struktur als eine Führungskultur, die auf Vertrauen statt auf Kontrolle setzt.` },
{ id: 'w-c1-2', ch: 'k-c1-2', level: 'C1', title: 'Wissenschaft und Öffentlichkeit', words: [180, 220],
  de: 'Schreiben Sie einen Beitrag für ein Wissenschaftsblog: Wie sollte Wissenschaft mit der Öffentlichkeit kommunizieren, damit Forschungsergebnisse verstanden und nicht missbraucht werden?',
  ro: 'Scrie o postare pentru un blog științific: cum ar trebui știința să comunice cu publicul, astfel încât rezultatele să fie înțelese și să nu fie folosite abuziv?',
  points: ['Problembeschreibung', 'Ursachen von Missverständnissen', 'konkrete Vorschläge', 'Schluss'],
  model: `Selten war Wissenschaft so präsent in den Medien wie in den vergangenen Jahren – und selten wurde sie so häufig missverstanden. Vorläufige Befunde werden als endgültige Wahrheiten verkauft, einzelne Studien aus dem Zusammenhang gerissen und für politische Zwecke instrumentalisiert.
Die Ursachen sind vielfältig. Zum einen ist wissenschaftliche Erkenntnis ihrem Wesen nach vorläufig: Hypothesen werden überprüft, revidiert und mitunter verworfen. Wer das nicht weiß, hält jede Korrektur für ein Zeichen von Inkompetenz. Zum anderen verwechseln selbst Journalisten gelegentlich Korrelation mit Kausalität.
Was also tun? Forschende sollten offen kommunizieren, wie sicher ein Ergebnis ist, und Unsicherheiten nicht verschweigen. Hilfreich wären verständliche Zusammenfassungen, die Methode und Grenzen einer Studie erläutern. Universitäten könnten zudem Schulungen in Wissenschaftskommunikation anbieten, denn fachliche Exzellenz bedeutet noch lange nicht, dass man komplexe Zusammenhänge anschaulich erklären kann.
Letztlich profitieren beide Seiten: Die Öffentlichkeit gewinnt Vertrauen in die Forschung, und die Wissenschaft erhält die gesellschaftliche Unterstützung, auf die sie angewiesen ist.` },
{ id: 'w-c1-3', ch: 'k-c1-3', level: 'C1', title: 'Die Stadt von morgen', words: [180, 220],
  de: 'Ihre Stadt plant die Umgestaltung eines Altbauviertels. Viele Bewohner fürchten steigende Mieten. Schreiben Sie einen Leserbrief an die Lokalzeitung.',
  ro: 'Orașul tău plănuiește reamenajarea unui cartier vechi. Mulți locuitori se tem de creșterea chiriilor. Scrie o scrisoare către ziarul local.',
  points: ['Bezug auf den Plan', 'Chancen der Sanierung', 'Gefahr der Verdrängung', 'konkrete Forderungen'],
  model: `Sehr geehrte Redaktion,
mit großem Interesse habe ich Ihren Bericht über die geplante Sanierung des Bahnhofsviertels gelesen. Als langjährige Bewohnerin möchte ich dazu Stellung nehmen.
Zweifellos ist eine Modernisierung überfällig: Viele Gebäude sind schlecht gedämmt, die Spielplätze verwahrlost, und es fehlt an Grünflächen. Insofern begrüße ich, dass die Stadt endlich investiert.
Gleichzeitig zeigt die Erfahrung anderer Städte, wohin solche Projekte führen können. Wo saniert wird, steigen die Mieten, und alteingesessene Bewohner – insbesondere Familien, Rentner und Alleinerziehende – werden verdrängt. Am Ende profitieren Investoren, während das Viertel seinen Charakter verliert.
Ich fordere die Stadt daher auf, verbindliche Regeln festzulegen: Mindestens ein Drittel der Wohnungen sollte als Sozialwohnungen erhalten bleiben, Mieterhöhungen nach der Sanierung müssen begrenzt werden, und die Bewohner sollten frühzeitig in die Planung einbezogen werden.
Nur so kann aus der Sanierung ein Gewinn für alle werden – und nicht nur für wenige.
Mit freundlichen Grüßen
Helga Brandt` },
{ id: 'w-c1-4', ch: 'k-c1-4', level: 'C1', title: 'Globalisierung neu denken', words: [180, 220],
  de: 'Nach mehreren Lieferkrisen fordern Politiker, Produktion nach Europa zurückzuholen. Erörtern Sie Vor- und Nachteile in einem argumentativen Text.',
  ro: 'După mai multe crize de aprovizionare, politicienii cer readucerea producției în Europa. Discută avantajele și dezavantajele într-un text argumentativ.',
  points: ['Ausgangslage', 'Argumente für die Rückverlagerung', 'Gegenargumente', 'eigene Position'],
  model: `Spätestens seit den Lieferengpässen der letzten Jahre ist klar, wie verletzlich globale Wertschöpfungsketten sind. Fehlten einzelne Bauteile aus Asien, standen in Europa ganze Fabriken still. Kein Wunder also, dass die Forderung laut wird, Produktion zurückzuholen.
Dafür sprechen gewichtige Gründe. Eine heimische Fertigung verringert die Abhängigkeit von einzelnen Ländern und erhöht die Versorgungssicherheit, etwa bei Medikamenten oder Halbleitern. Zudem entstehen Arbeitsplätze, und kürzere Transportwege verbessern die Klimabilanz.
Dem stehen jedoch erhebliche Nachteile gegenüber. Die Produktionskosten sind in Europa deutlich höher, was letztlich die Verbraucher über steigende Preise bezahlen würden. Außerdem fehlt es vielerorts an Fachkräften und Rohstoffen. Eine vollständige Rückverlagerung wäre daher weder realistisch noch wirtschaftlich sinnvoll.
Meiner Ansicht nach liegt der Schlüssel in der Diversifizierung: Statt alles im eigenen Land herzustellen, sollten Unternehmen ihre Lieferanten breiter streuen und für strategisch wichtige Güter Reserven aufbauen. So ließe sich die Widerstandsfähigkeit erhöhen, ohne die Vorteile des Welthandels aufzugeben.` },
{ id: 'w-c1-5', ch: 'k-c1-5', level: 'C1', title: 'Debattenkultur im Netz', words: [180, 220],
  de: 'Verfassen Sie einen Essay zum Thema: „Sind soziale Netzwerke eine Gefahr für die demokratische Diskussionskultur?"',
  ro: 'Scrie un eseu pe tema: „Sunt rețelele sociale un pericol pentru cultura dezbaterii democratice?”',
  points: ['Einleitung mit Bezug zur Aktualität', 'Chancen sozialer Netzwerke', 'Gefahren (Echokammern, Hassrede, Desinformation)', 'differenzierte Schlussfolgerung'],
  model: `Noch nie konnten sich so viele Menschen so einfach an öffentlichen Debatten beteiligen wie heute. Doch wer die Kommentarspalten großer Plattformen liest, gewinnt nicht unbedingt den Eindruck, dass dies der Demokratie guttut.
Unbestritten bieten soziale Netzwerke Chancen. Gruppen, die in klassischen Medien kaum Gehör finden, können ihre Anliegen sichtbar machen, und Missstände werden schneller öffentlich. Zahlreiche Protestbewegungen hätten ohne digitale Vernetzung kaum diese Reichweite erlangt.
Andererseits verstärken Algorithmen, was Aufmerksamkeit erzeugt – und das sind häufig Empörung und Polemik. In sogenannten Echokammern begegnen Nutzer überwiegend Meinungen, die ihre eigene bestätigen, während sachliche Argumente untergehen. Hinzu kommen Hassrede und gezielte Desinformation, die das Vertrauen in Institutionen untergraben.
Es wäre dennoch verkürzt, die Netzwerke allein verantwortlich zu machen. Sie wirken eher wie ein Verstärker bereits vorhandener gesellschaftlicher Spannungen. Notwendig sind daher sowohl klare Regeln für die Plattformen als auch mehr Medienkompetenz, die bereits in der Schule vermittelt werden sollte. Eine lebendige Streitkultur entsteht nicht von selbst – sie muss gepflegt werden, online wie offline.` },
{ id: 'w-c1-6', ch: 'k-c1-6', level: 'C1', title: 'Psychische Gesundheit am Arbeitsplatz', words: [180, 220],
  de: 'Verfassen Sie einen Essay: „Sollten Arbeitgeber mehr Verantwortung für die psychische Gesundheit ihrer Beschäftigten übernehmen?"',
  ro: 'Scrie un eseu: „Ar trebui angajatorii să-și asume mai multă responsabilitate pentru sănătatea mintală a angajaților?”',
  points: ['Ausgangslage (Zunahme psychischer Erkrankungen)', 'Argumente dafür', 'Grenzen und Gegenargumente', 'eigene Position'],
  model: `Psychische Erkrankungen gehören inzwischen zu den häufigsten Ursachen für lange Krankschreibungen. Damit stellt sich die Frage, welche Rolle Arbeitgeber bei der Vorbeugung spielen sollten.
Für ein stärkeres Engagement spricht zunächst, dass die Arbeitswelt selbst häufig zur Belastung beiträgt: ständige Erreichbarkeit, Zeitdruck und unklare Erwartungen. Unternehmen, die Überstunden begrenzen, Führungskräfte schulen und anonyme Beratung anbieten, verringern nachweislich Ausfallzeiten. Hinzu kommt, dass sie damit als Arbeitgeber attraktiver werden.
Gleichwohl hat diese Verantwortung Grenzen. Die Ursachen psychischer Probleme liegen oft auch im privaten Umfeld, und niemand möchte, dass der Chef sich in persönliche Angelegenheiten einmischt. Zudem können Unternehmen keine Therapie ersetzen.
Meines Erachtens sollten Arbeitgeber vor allem für gesunde Rahmenbedingungen sorgen und Hilfsangebote zugänglich machen, ohne die Privatsphäre zu verletzen. Psychische Gesundheit ist eine gemeinsame Aufgabe von Einzelnen, Unternehmen und Gesundheitssystem – keiner dieser Akteure kann sie allein bewältigen.` },
{ id: 'w-c1-7', ch: 'k-c1-7', level: 'C1', title: 'Verzicht oder Innovation?', words: [180, 220],
  de: 'Verfassen Sie einen Essay: „Lässt sich der Klimawandel eher durch technische Innovation oder durch Verzicht aufhalten?"',
  ro: 'Scrie un eseu: „Pot fi oprite schimbările climatice mai degrabă prin inovație tehnică sau prin renunțare?”',
  points: ['Einleitung', 'Chancen technischer Lösungen', 'Bedeutung von Suffizienz', 'abwägende Schlussfolgerung'],
  model: `Kaum eine Frage wird in der Klimadebatte so leidenschaftlich diskutiert wie diese: Retten uns neue Technologien, oder müssen wir unseren Lebensstil grundlegend ändern?
Die Befürworter der Innovation verweisen auf beeindruckende Fortschritte. Solar- und Windstrom sind heute vielerorts günstiger als Kohle, und neue Speichertechnologien machen die Energiewende verlässlicher. Ihr Argument: Verzicht lässt sich politisch kaum durchsetzen, während bessere Technik niemandem etwas wegnimmt.
Andererseits zeigt die Erfahrung, dass Effizienzgewinne oft durch höheren Konsum aufgezehrt werden. Sparsamere Autos werden größer, effizientere Geräte zahlreicher. Ohne ein gewisses Maß an Suffizienz – etwa weniger Flüge oder ein geringerer Fleischkonsum – dürften die Klimaziele kaum erreichbar sein.
Meiner Ansicht nach ist der Gegensatz konstruiert. Innovation verschafft uns Zeit und Handlungsspielraum, doch sie ersetzt nicht die Bereitschaft, Gewohnheiten zu hinterfragen. Entscheidend ist, beides so zu gestalten, dass klimafreundliches Verhalten zur einfachsten Wahl wird.` },
{ id: 'w-c1-8', ch: 'k-c1-8', level: 'C1', title: 'Wahlpflicht', words: [180, 220],
  de: 'Verfassen Sie einen Essay: „Sollte es in allen europäischen Ländern eine Wahlpflicht geben?" (In Belgien und Luxemburg gibt es sie bereits.)',
  ro: 'Scrie un eseu: „Ar trebui să existe vot obligatoriu în toate țările europene?” (În Belgia și Luxemburg există deja.)',
  points: ['Einleitung (sinkende Wahlbeteiligung)', 'Argumente für eine Wahlpflicht', 'Argumente dagegen', 'eigene begründete Meinung'],
  model: `In vielen europäischen Ländern geht ein immer kleinerer Teil der Bevölkerung zur Wahl. Belgien und Luxemburg kennen dieses Problem kaum – dort besteht eine Wahlpflicht. Wäre das ein Modell für ganz Europa?
Befürworter argumentieren, dass eine hohe Beteiligung die Legitimität gewählter Regierungen stärkt. Wenn alle wählen, sind auch sozial benachteiligte Gruppen angemessen vertreten, die heute besonders oft fernbleiben. Zudem müssten Parteien um die gesamte Bevölkerung werben und nicht nur um ihre treuen Anhänger.
Kritiker halten dagegen, dass zur Freiheit der Wahl auch die Freiheit gehört, nicht zu wählen. Wer aus Zwang abstimmt, entscheidet womöglich uninformiert oder zufällig. Außerdem beseitigt eine Pflicht nicht die Ursachen der Politikverdrossenheit, sondern verdeckt sie lediglich.
Ich halte eine Wahlpflicht für kein Allheilmittel. Wirksamer wäre es, politische Bildung zu stärken, Bürgerbeteiligung auszubauen und das Wählen zu erleichtern. Eine Demokratie lebt davon, dass Menschen sich aus Überzeugung beteiligen – nicht aus Angst vor einem Bußgeld.` },
{ id: 'w-c1-9', ch: 'k-c1-9', level: 'C1', title: 'Bericht nach einem Ausfall', words: [180, 220],
  de: 'Ein Online-Shop war vier Stunden nicht erreichbar, weil eine Rechnung des Internetanbieters nicht bezahlt wurde. Verfassen Sie als Verantwortliche/r einen Bericht für die Geschäftsleitung.',
  ro: 'Un magazin online a fost indisponibil patru ore pentru că nu s-a plătit o factură a furnizorului de internet. Scrie, ca responsabil, un raport pentru conducere.',
  points: ['Zusammenfassung des Vorfalls', 'zeitlicher Ablauf und Ursache', 'Auswirkungen', 'Maßnahmen zur Vermeidung'],
  model: `Am Dienstag war unser Online-Shop zwischen 9:10 und 13:05 Uhr für Kunden nicht erreichbar. Personenbezogene Daten waren zu keinem Zeitpunkt gefährdet.
Ursache war eine nicht beglichene Rechnung unseres Internetanbieters. Die Mahnungen gingen an die Adresse einer Kollegin, die das Unternehmen bereits im Frühjahr verlassen hat, und wurden daher von niemandem gelesen. Nach Ablauf der letzten Frist schaltete der Anbieter den Zugang ab. Da niemand die Seite regelmäßig kontrolliert, fiel der Ausfall erst durch Kundenbeschwerden auf. Nach der Überweisung des offenen Betrags wurde der Shop wieder freigeschaltet.
Nach unserer Schätzung entgingen uns rund 1.200 Bestellungen; zudem mussten zahlreiche Anfragen beim Kundenservice bearbeitet werden.
Um ein erneutes Auftreten zu verhindern, haben wir folgende Maßnahmen ergriffen: Rechnungen und Mahnungen gehen künftig an ein gemeinsames Postfach, wiederkehrende Beträge werden automatisch abgebucht, und für alle wichtigen Verträge gibt es eine feste Vertretung. Darüber hinaus wird bei jedem Austritt geprüft, welche Aufgaben neu verteilt werden müssen. Wir gehen davon aus, dass sich ein vergleichbarer Vorfall damit weitgehend ausschließen lässt.` },
{ id: 'w-c1-10', ch: 'k-c1-10', level: 'C1', title: 'Homeoffice: Fluch oder Segen?', words: [180, 220],
  de: 'Verfassen Sie eine Erörterung zum Thema Homeoffice. Verwenden Sie mindestens fünf Nomen-Verb-Verbindungen (z. B. in Kauf nehmen, zur Folge haben) und drei formale Konnektoren (z. B. gleichwohl, mithin, ungeachtet).',
  ro: 'Scrie o argumentare despre munca de acasă. Folosește cel puțin cinci construcții verb-substantiv și trei conectori formali.',
  points: ['Einleitung', 'Vorteile', 'Nachteile', 'Fazit', 'NVV und Konnektoren bewusst einsetzen'],
  model: `Seit einigen Jahren arbeiten deutlich mehr Menschen regelmäßig von zu Hause aus. Ob diese Entwicklung eher Vorteile oder Nachteile mit sich bringt, wird nach wie vor kontrovers diskutiert.
Zunächst möchte ich auf die Vorteile eingehen. Wer im Homeoffice arbeitet, spart sich den Arbeitsweg und kann Beruf und Familie besser vereinbaren. Viele Beschäftigte nehmen dafür sogar ein etwas geringeres Gehalt in Kauf. Auch Unternehmen ziehen das Modell zunehmend in Betracht, weil es Bürokosten senkt.
Gleichwohl darf man die Schattenseiten nicht außer Acht lassen. Der fehlende persönliche Austausch kann eine schwächere Bindung an das Team zur Folge haben. Hinzu kommt, dass die Grenze zwischen Arbeit und Freizeit verschwimmt, was manche Mitarbeitende zusätzlich unter Druck setzt.
Ungeachtet dieser Probleme halte ich das Homeoffice für einen Gewinn – vorausgesetzt, es wird klug organisiert. Feste Präsenztage und klare Regeln zur Erreichbarkeit können vielen Nachteilen entgegenwirken. Mithin kommt es weniger auf den Ort an als darauf, dass Führungskräfte Verantwortung tragen und die Bedürfnisse ihrer Teams zur Sprache bringen dürfen.` },
{ id: 'w-c1-11', ch: 'k-c1-11', level: 'C1', title: 'Eine Rezension', words: [180, 220],
  de: 'Schreiben Sie eine Rezension zu einem Buch, Film oder Theaterstück, das Sie kürzlich gesehen oder gelesen haben, für das Kulturmagazin einer Zeitung.',
  ro: 'Scrie o recenzie despre o carte, un film sau o piesă de teatru văzută sau citită recent, pentru pagina culturală a unui ziar.',
  points: ['kurze Einordnung (Autor/Regie, Genre)', 'Inhalt ohne das Ende zu verraten', 'Stärken und Schwächen', 'Empfehlung'],
  model: `„Die Stunde der Fähre“ ist der zweite Roman der norwegischen Autorin Ingrid Solberg und zweifellos einer der bemerkenswertesten Titel dieses Herbstes.
Schauplatz ist eine kleine Insel vor der Küste, deren Bewohner nur einmal täglich per Fähre mit dem Festland verbunden sind. Als die Gemeinde beschließt, die Verbindung einzustellen, gerät das Leben der Lehrerin Marit aus den Fugen. Mehr soll hier nicht verraten werden.
Besonders überzeugend ist die Erzählperspektive: Solberg wechselt kapitelweise zwischen mehreren Figuren, sodass sich das Bild der Insel nach und nach zusammensetzt. Die Sprache ist knapp, fast karg, und gerade dadurch eindringlich. Das Meer zieht sich als Leitmotiv durch den gesamten Text.
Etwas schwächer ist der Mittelteil, in dem sich manche Szenen wiederholen und die Handlung an Spannung verliert. Auch die Nebenfiguren bleiben teilweise blass.
Alles in allem ist der Roman jedoch eine lohnende Lektüre für alle, die leise, vielschichtige Geschichten mögen. Wer schnelle Action erwartet, wird enttäuscht sein – wer sich auf den Rhythmus einlässt, wird reich belohnt.` },
{ id: 'w-c1-12', ch: 'k-c1-12', level: 'C1', title: 'Erinnern im Unterricht', words: [180, 220],
  de: 'Verfassen Sie einen Essay: „Sollten Gedenkstättenbesuche für alle Schülerinnen und Schüler verpflichtend sein?"',
  ro: 'Scrie un eseu: „Ar trebui ca vizitele la memoriale să fie obligatorii pentru toți elevii?”',
  points: ['Einleitung (Zeitzeugen sterben)', 'Argumente dafür', 'Argumente dagegen', 'eigene Position'],
  model: `Die Generation der Zeitzeugen wird immer kleiner. Damit stellt sich die Frage, wie junge Menschen künftig einen Zugang zur Geschichte finden sollen. Einige Politiker fordern daher verpflichtende Besuche von Gedenkstätten.
Dafür spricht, dass ein authentischer Ort eine ganz andere Wirkung entfaltet als ein Schulbuch. Wer die Baracken eines ehemaligen Lagers betritt, begreift das Ausmaß des Leids unmittelbarer. Zudem würden auf diese Weise alle Jugendlichen erreicht – unabhängig davon, ob ihre Familien sich für Geschichte interessieren.
Andererseits warnen Pädagogen davor, Betroffenheit zu verordnen. Ein Besuch, der unvorbereitet und unter Zeitdruck stattfindet, kann Abwehr statt Nachdenken auslösen. Entscheidend ist nicht der Besuch an sich, sondern seine Vor- und Nachbereitung.
Meines Erachtens sollte jede Schule solche Besuche anbieten und gründlich begleiten. Eine reine Pflicht ohne pädagogisches Konzept halte ich dagegen für wenig sinnvoll. Erinnerungskultur lebt davon, dass Menschen Fragen stellen – und dafür braucht es Zeit, Gespräche und Lehrkräfte, die selbst überzeugt sind.` },
{ id: 'w-c1-13', ch: 'k-c1-13', level: 'C1', title: 'Gleiche Chancen für alle?', words: [180, 220],
  de: 'Verfassen Sie einen Essay: „Wie lässt sich erreichen, dass der Bildungserfolg weniger von der Herkunft abhängt?"',
  ro: 'Scrie un eseu: „Cum se poate face ca succesul școlar să depindă mai puțin de origine?”',
  points: ['Problem beschreiben', 'zwei bis drei konkrete Maßnahmen', 'mögliche Einwände (Kosten, Personal)', 'Fazit'],
  model: `Zahlreiche Studien belegen, dass Kinder aus Akademikerfamilien deutlich häufiger studieren als Kinder, deren Eltern keinen Abschluss haben. Bildung wird gewissermaßen vererbt – ein Befund, der mit dem Anspruch auf Chancengleichheit kaum vereinbar ist.
Ein erster Ansatz ist die Frühförderung. Je früher Kinder sprachlich gefördert werden, desto geringer sind spätere Rückstände. Kostenlose Kitaplätze mit gut ausgebildetem Personal wären hier ein wichtiger Schritt.
Zweitens könnte eine spätere Aufteilung auf verschiedene Schulformen helfen. In Ländern wie Finnland lernen Kinder bis zur neunten Klasse gemeinsam, und die Ergebnisse sind trotzdem – oder gerade deshalb – überdurchschnittlich.
Drittens brauchen Schulen in schwierigen Stadtteilen mehr Mittel: kleinere Klassen, Sozialarbeiter und kostenlose Nachhilfe.
Natürlich wird eingewandt, dass all dies viel Geld kostet und schon heute Lehrkräfte fehlen. Doch eine Gesellschaft, die Talente ungenutzt lässt, zahlt langfristig einen weit höheren Preis. Bildungsgerechtigkeit ist daher keine Wohltat, sondern eine Investition in die Zukunft.` },
{ id: 'w-c1-14', ch: 'k-c1-14', level: 'C1', title: 'Ein turbulenter Tag', words: [180, 220],
  de: 'Erzählen Sie in einem lebendigen Text (z. B. Blogbeitrag) von einem Tag, an dem alles schiefging. Verwenden Sie mindestens sechs Redewendungen aus diesem Kapitel.',
  ro: 'Povestește într-un text viu (de ex. o postare de blog) o zi în care totul a mers prost. Folosește cel puțin șase expresii idiomatice din capitol.',
  points: ['Einstieg', 'Verlauf des Tages', 'Höhepunkt', 'Schluss mit Pointe', 'mindestens sechs Redewendungen'],
  model: `Manche Tage sollte man einfach im Bett verbringen. Der letzte Montag war so einer.
Schon morgens hatte ich die Nase voll: Der Wecker hatte nicht geklingelt, und der Bus fuhr mir vor der Nase weg. Im Büro wartete die wichtige Präsentation, die ich – zugegeben – etwas auf die lange Bank geschoben hatte.
Kaum hatte ich angefangen, verlor ich den Faden. Dann trat ich auch noch ins Fettnäpfchen, als ich den neuen Kunden aus Lyon mit dem Namen seines Konkurrenten ansprach. Mein Kollege Tomás, der mir sonst gern unter die Arme greift, goss mit einem schlechten Witz zusätzlich Öl ins Feuer.
Nach der Sitzung las mir meine Chefin unter vier Augen die Leviten. Ich hätte am liebsten das Handtuch geworfen.
Doch dann geschah das Unerwartete: Der Kunde rief an und sagte, meine ehrliche Art habe ihn überzeugt – der Vertrag sei so gut wie unter Dach und Fach. Da hatte ich wohl einfach Schwein. Und die Moral der Geschichte? Man sollte den Teufel nicht zu früh an die Wand malen.` },
{ id: 'w-c1-15', ch: 'k-c1-15', level: 'C1', title: 'KI im Kundenservice', words: [180, 220],
  de: 'Ihr Unternehmen überlegt, im Kundenservice ein Sprachmodell einzusetzen. Verfassen Sie eine Stellungnahme für die Geschäftsleitung mit Chancen, Risiken und einer Empfehlung.',
  ro: 'Firma ta se gândește să folosească un model de limbaj în relația cu clienții. Scrie o poziție pentru conducere cu oportunități, riscuri și o recomandare.',
  points: ['Ausgangslage', 'Chancen', 'Risiken (Datenschutz, Halluzinationen, Kosten)', 'Empfehlung mit nächsten Schritten'],
  model: `Der Kundenservice erhält derzeit rund 4.000 Anfragen pro Woche, von denen etwa die Hälfte Standardfragen zu Lieferzeiten und Rücksendungen betrifft. Die Wartezeiten sind entsprechend lang.
Ein Sprachmodell könnte diese Routineanfragen rund um die Uhr beantworten und das Team spürbar entlasten. Die Mitarbeitenden hätten dadurch mehr Zeit für komplexe Fälle, was die Kundenzufriedenheit erhöhen dürfte.
Allerdings sind mehrere Risiken zu beachten. Erstens verarbeiten wir personenbezogene Daten; eine Datenschutz-Folgenabschätzung ist daher zwingend erforderlich. Zweitens neigen Sprachmodelle zu Halluzinationen, das heißt, sie erfinden gelegentlich falsche Informationen. Drittens entstehen laufende Lizenzkosten und eine gewisse Herstellerabhängigkeit.
Ich empfehle deshalb, zunächst einen dreimonatigen Pilotversuch durchzuführen. Das Modell sollte nur auf geprüfte Inhalte unserer Wissensdatenbank zugreifen, und bei Unsicherheit muss die Anfrage automatisch an einen Mitarbeiter weitergeleitet werden. Anhand klarer Kennzahlen – Lösungsquote, Fehlerrate, Kosten pro Anfrage – können wir anschließend fundiert entscheiden, ob sich ein dauerhafter Einsatz lohnt.` },
];
