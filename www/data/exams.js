// Simulare examen (după modelul Goethe-Zertifikat A1–B2, adaptat pentru telefon).
// Texte NOI, diferite de cele din „Citire și ascultare”.
// Lesen / Hören: același format ca texts_*.js (q: ['tf'|'mc', DE, RO, răspuns]).
// Schreiben: sarcină + puncte de atins + text model.
export default {
A1: {
  mins: 35, plays: 2,
  lesen: [
    { id: 'x-a1-l1', kind: 'E-Mail', title: 'Einladung zum Geburtstag',
      de: `Liebe Ana,
am Samstag werde ich 30 Jahre alt! Ich mache eine Party bei mir zu Hause. Sie beginnt um 19 Uhr. Meine Adresse ist Lindenstraße 12, dritter Stock. Bitte bring keinen Wein mit, wir haben genug. Aber du kannst gern einen Salat machen. Kommst du? Bitte antworte bis Donnerstag.
Liebe Grüße
Mara`,
      ro: `Dragă Ana,
sâmbătă împlinesc 30 de ani! Fac o petrecere la mine acasă. Începe la ora 19. Adresa mea e Lindenstraße 12, etajul trei. Te rog nu aduce vin, avem destul. Dar poți face cu plăcere o salată. Vii? Te rog răspunde până joi.
Cu drag,
Mara`,
      q: [
        ['tf', 'Die Party ist am Samstag.', 'Petrecerea e sâmbătă.', true],
        ['tf', 'Mara wohnt im ersten Stock.', 'Mara locuiește la etajul întâi.', false],
        ['mc', 'Was soll Ana mitbringen?', 'Ce să aducă Ana?', ['einen Salat', 'Wein', 'einen Kuchen']],
        ['mc', 'Bis wann soll Ana antworten?', 'Până când să răspundă Ana?', ['bis Donnerstag', 'bis Samstag', 'bis Freitag']],
      ] },
    { id: 'x-a1-l2', kind: 'Schild', title: 'Öffnungszeiten',
      de: `Bibliothek am Rathaus
Montag bis Freitag: 10 bis 18 Uhr
Samstag: 10 bis 14 Uhr
Sonntag: geschlossen
Bücher können Sie vier Wochen ausleihen. Der Ausweis kostet 12 Euro im Jahr, für Studenten 6 Euro. Im Café im Erdgeschoss gibt es Kaffee und Kuchen.`,
      ro: `Biblioteca de lângă primărie
Luni până vineri: 10–18
Sâmbătă: 10–14
Duminică: închis
Cărțile le puteți împrumuta pentru patru săptămâni. Legitimația costă 12 euro pe an, pentru studenți 6 euro. La cafeneaua de la parter găsiți cafea și prăjituri.`,
      q: [
        ['tf', 'Am Sonntag ist die Bibliothek offen.', 'Duminica biblioteca e deschisă.', false],
        ['mc', 'Wie lange kann man Bücher ausleihen?', 'Pentru cât timp se pot împrumuta cărți?', ['vier Wochen', 'zwei Wochen', 'ein Jahr']],
        ['mc', 'Was kostet der Ausweis für Studenten?', 'Cât costă legitimația pentru studenți?', ['6 Euro', '12 Euro', 'nichts']],
        ['tf', 'Das Café ist im Erdgeschoss.', 'Cafeneaua e la parter.', true],
      ] },
  ],
  hoeren: [
    { id: 'x-a1-h1', kind: 'Ansage', title: 'Im Supermarkt',
      de: `Liebe Kundinnen und Kunden! Heute haben wir ein Sonderangebot: Ein Kilo Bananen kostet nur ein Euro neunundzwanzig. Und Milch gibt es zwei Packungen für einen Euro fünfzig. Unser Geschäft schließt heute schon um achtzehn Uhr. Vielen Dank für Ihren Einkauf!`,
      ro: `Dragi clienți! Astăzi avem o ofertă specială: un kilogram de banane costă doar un euro douăzeci și nouă. Iar laptele e două cutii la un euro cincizeci. Magazinul nostru se închide azi deja la ora optsprezece. Vă mulțumim pentru cumpărături!`,
      q: [
        ['mc', 'Was kostet ein Kilo Bananen?', 'Cât costă un kilogram de banane?', ['1,29 Euro', '1,50 Euro', '2,90 Euro']],
        ['mc', 'Was ist auch im Angebot?', 'Ce mai e la ofertă?', ['Milch', 'Brot', 'Äpfel']],
        ['tf', 'Das Geschäft schließt heute um 20 Uhr.', 'Magazinul se închide azi la ora 20.', false],
      ] },
    { id: 'x-a1-h2', kind: 'Telefonnachricht', title: 'Nachricht von Tom',
      de: `Hallo Lisa, hier ist Tom. Ich kann heute leider nicht kommen, ich bin krank. Können wir uns am Mittwoch treffen? Um fünf Uhr im Café Central? Ruf mich bitte zurück. Meine Nummer ist null eins fünf eins, drei vier sieben acht zwei. Tschüss!`,
      ro: `Bună, Lisa, sunt Tom. Din păcate nu pot veni azi, sunt bolnav. Ne putem întâlni miercuri? La ora cinci la Café Central? Te rog sună-mă înapoi. Numărul meu e 0151 34782. Pa!`,
      q: [
        ['mc', 'Warum kommt Tom nicht?', 'De ce nu vine Tom?', ['Er ist krank.', 'Er muss arbeiten.', 'Er hat keine Zeit.']],
        ['mc', 'Wann möchte Tom Lisa treffen?', 'Când vrea Tom să se întâlnească cu Lisa?', ['am Mittwoch um fünf', 'am Montag um fünf', 'am Mittwoch um drei']],
        ['tf', 'Lisa soll Tom zurückrufen.', 'Lisa trebuie să-l sune înapoi pe Tom.', true],
      ] },
  ],
  schreiben: {
    de: 'Sie haben am Freitag einen Termin beim Zahnarzt, aber Sie können nicht kommen. Schreiben Sie eine E-Mail an die Praxis.',
    ro: 'Ai vineri o programare la dentist, dar nu poți veni. Scrie un e-mail cabinetului.',
    points: ['Warum können Sie nicht kommen?', 'Bitten Sie um einen neuen Termin.', 'Wann haben Sie Zeit?'],
    words: [30, 50],
    model: `Sehr geehrte Damen und Herren,
ich habe am Freitag um 10 Uhr einen Termin bei Dr. Weber. Leider kann ich nicht kommen, denn ich muss arbeiten. Kann ich bitte einen neuen Termin bekommen? Ich habe am Montag oder am Dienstag nach 16 Uhr Zeit.
Vielen Dank!
Mit freundlichen Grüßen
Lukas Meyer`,
  },
},
A2: {
  mins: 45, plays: 2,
  lesen: [
    { id: 'x-a2-l1', kind: 'Anzeige', title: 'Sprachkurse an der Volkshochschule',
      de: `Neue Deutschkurse ab März!
Abendkurs A2: montags und mittwochs von 18:30 bis 20:00 Uhr, 12 Wochen, 160 Euro.
Intensivkurs A2: Montag bis Freitag von 9 bis 12 Uhr, 6 Wochen, 320 Euro.
Online-Kurs A2: dienstags und donnerstags von 19 bis 20:30 Uhr, 10 Wochen, 140 Euro.
Vor dem Kurs machen alle Teilnehmer einen kurzen Einstufungstest. Anmeldung bis zum 20. Februar im Büro (Zimmer 104) oder auf unserer Webseite. Wer nur ein kleines Einkommen hat, bekommt 50 Prozent Ermäßigung.`,
      ro: `Cursuri noi de germană din martie!
Curs de seară A2: lunea și miercurea de la 18:30 la 20:00, 12 săptămâni, 160 de euro.
Curs intensiv A2: luni–vineri de la 9 la 12, 6 săptămâni, 320 de euro.
Curs online A2: marțea și joia de la 19 la 20:30, 10 săptămâni, 140 de euro.
Înainte de curs toți participanții dau un scurt test de plasare. Înscrierea până pe 20 februarie la birou (camera 104) sau pe site-ul nostru. Cine are un venit mic primește 50% reducere.`,
      q: [
        ['mc', 'Sie arbeiten tagsüber und möchten abends im Kursraum lernen. Welcher Kurs passt?', 'Lucrezi ziua și vrei să înveți seara în sală. Ce curs se potrivește?', ['der Abendkurs', 'der Intensivkurs', 'der Online-Kurs']],
        ['mc', 'Welcher Kurs ist am billigsten?', 'Care curs e cel mai ieftin?', ['der Online-Kurs', 'der Abendkurs', 'der Intensivkurs']],
        ['tf', 'Vor dem Kurs gibt es einen Test.', 'Înainte de curs există un test.', true],
        ['tf', 'Man kann sich nur im Büro anmelden.', 'Te poți înscrie doar la birou.', false],
        ['mc', 'Wer bekommt eine Ermäßigung?', 'Cine primește reducere?', ['Personen mit kleinem Einkommen', 'alle Studenten', 'Personen über 60']],
      ] },
    { id: 'x-a2-l2', kind: 'Blog', title: 'Umzug nach Leipzig',
      de: `Vor drei Monaten bin ich von Porto nach Leipzig gezogen. Ich arbeite hier als Programmierer in einer Softwarefirma. Die ersten Wochen waren nicht einfach: Ich musste viele Formulare ausfüllen und eine Wohnung finden. Zuerst habe ich bei einem Kollegen gewohnt. Jetzt habe ich eine kleine Wohnung in der Nähe vom Park. Am meisten vermisse ich das Essen meiner Mutter. Aber ich habe schon neue Freunde gefunden. Wir spielen jeden Freitag zusammen Volleyball.`,
      ro: `Acum trei luni m-am mutat din Porto la Leipzig. Lucrez aici ca programator într-o firmă de software. Primele săptămâni n-au fost ușoare: a trebuit să completez multe formulare și să găsesc o locuință. La început am locuit la un coleg. Acum am un apartament mic aproape de parc. Cel mai mult îmi lipsește mâncarea mamei. Dar mi-am făcut deja prieteni noi. Jucăm volei împreună în fiecare vineri.`,
      q: [
        ['mc', 'Wann ist er nach Leipzig gezogen?', 'Când s-a mutat la Leipzig?', ['vor drei Monaten', 'vor drei Jahren', 'vor drei Wochen']],
        ['tf', 'Am Anfang hat er bei einem Kollegen gewohnt.', 'La început a locuit la un coleg.', true],
        ['mc', 'Was vermisst er am meisten?', 'Ce îi lipsește cel mai mult?', ['das Essen seiner Mutter', 'seine Arbeit', 'das Wetter']],
        ['tf', 'Er hat noch keine Freunde gefunden.', 'Încă nu și-a făcut prieteni.', false],
      ] },
  ],
  hoeren: [
    { id: 'x-a2-h1', kind: 'Radio', title: 'Wetter und Verkehr',
      de: `Und nun das Wetter für morgen: Im Norden ist es bewölkt und es regnet am Nachmittag. Im Süden scheint die Sonne bei bis zu zweiundzwanzig Grad. Am Wochenende wird es überall kühler. Und jetzt der Verkehr: Auf der A9 zwischen München und Nürnberg gibt es nach einem Unfall zehn Kilometer Stau. Bitte fahren Sie vorsichtig.`,
      ro: `Și acum vremea pentru mâine: în nord e înnorat și plouă după-amiază. În sud strălucește soarele, cu până la douăzeci și două de grade. În weekend se răcește peste tot. Și acum traficul: pe A9 între München și Nürnberg sunt zece kilometri de ambuteiaj după un accident. Vă rugăm să conduceți cu grijă.`,
      q: [
        ['mc', 'Wie ist das Wetter morgen im Süden?', 'Cum e vremea mâine în sud?', ['sonnig', 'regnerisch', 'bewölkt']],
        ['tf', 'Am Wochenende wird es wärmer.', 'În weekend se încălzește.', false],
        ['mc', 'Warum gibt es Stau auf der A9?', 'De ce e ambuteiaj pe A9?', ['wegen eines Unfalls', 'wegen einer Baustelle', 'wegen des Wetters']],
      ] },
    { id: 'x-a2-h2', kind: 'Gespräch', title: 'Im Büro',
      de: `Frau Klein: Herr Popa, haben Sie kurz Zeit? Der Drucker im zweiten Stock funktioniert schon wieder nicht.
Herr Popa: Schon wieder? Ich habe ihn erst letzte Woche repariert. Ich kann aber erst nach der Besprechung kommen, so gegen elf.
Frau Klein: Das ist zu spät, ich muss den Vertrag um zehn an den Kunden schicken.
Herr Popa: Dann drucken Sie doch im ersten Stock. Der Drucker dort funktioniert.
Frau Klein: Gute Idee, danke!`,
      ro: `Doamna Klein: Domnule Popa, aveți puțin timp? Imprimanta de la etajul doi iar nu funcționează.
Domnul Popa: Iar? Am reparat-o abia săptămâna trecută. Dar pot veni doar după ședință, pe la unsprezece.
Doamna Klein: E prea târziu, trebuie să trimit contractul clientului la zece.
Domnul Popa: Atunci imprimați la etajul unu. Imprimanta de acolo funcționează.
Doamna Klein: Bună idee, mulțumesc!`,
      q: [
        ['mc', 'Was ist das Problem?', 'Care e problema?', ['Der Drucker funktioniert nicht.', 'Der Computer ist kaputt.', 'Das Internet ist langsam.']],
        ['mc', 'Wann kann Herr Popa kommen?', 'Când poate veni domnul Popa?', ['gegen elf Uhr', 'sofort', 'morgen']],
        ['tf', 'Frau Klein druckt im ersten Stock.', 'Doamna Klein printează la etajul unu.', true],
      ] },
  ],
  schreiben: {
    de: 'Ihre Freundin Sara hat Sie zu ihrem Grillfest am Sonntag eingeladen. Schreiben Sie ihr eine Nachricht.',
    ro: 'Prietena ta Sara te-a invitat duminică la grătarul ei. Scrie-i un mesaj.',
    points: ['Bedanken Sie sich für die Einladung.', 'Sagen Sie, dass Sie später kommen, und warum.', 'Fragen Sie, was Sie mitbringen sollen.'],
    words: [40, 60],
    model: `Liebe Sara,
vielen Dank für deine Einladung zum Grillfest! Ich komme sehr gern. Leider kann ich erst um 16 Uhr kommen, weil ich am Vormittag meine Eltern am Bahnhof abholen muss. Ist das in Ordnung? Soll ich etwas mitbringen? Ich kann zum Beispiel einen Kartoffelsalat machen oder Getränke kaufen.
Bis Sonntag!
Viele Grüße
Nina`,
  },
},
B1: {
  mins: 60, plays: 1,
  lesen: [
    { id: 'x-b1-l1', kind: 'Zeitungsartikel', title: 'Gemeinschaftsgärten in der Stadt',
      de: `In vielen deutschen Städten entstehen Gemeinschaftsgärten. Auf ehemaligen Parkplätzen oder Brachflächen pflanzen Nachbarn gemeinsam Gemüse, Kräuter und Blumen. Einer der bekanntesten ist der Prinzessinnengarten in Berlin. Dort treffen sich jede Woche Menschen aus über zwanzig Nationen. „Hier lernt man nicht nur, wie man Tomaten zieht, sondern auch, wie man miteinander auskommt", erzählt die Mitbegründerin Katja. Die Gärten haben aber noch mehr Vorteile: Sie verbessern das Stadtklima, bieten Lebensraum für Bienen und sind ein Ort, an dem Kinder die Natur erleben. Ein Problem ist allerdings, dass viele Gärten nur befristete Verträge haben. Wenn die Stadt das Grundstück verkauft, müssen sie umziehen.`,
      ro: `În multe orașe germane apar grădini comunitare. Pe foste parcări sau terenuri virane, vecinii plantează împreună legume, ierburi aromatice și flori. Una dintre cele mai cunoscute e Prinzessinnengarten din Berlin. Acolo se întâlnesc în fiecare săptămână oameni din peste douăzeci de națiuni. „Aici nu înveți doar cum să crești roșii, ci și cum să te înțelegi unii cu alții”, povestește cofondatoarea Katja. Grădinile au însă și alte avantaje: îmbunătățesc clima orașului, oferă habitat pentru albine și sunt un loc unde copiii descoperă natura. O problemă e însă că multe grădini au doar contracte pe termen limitat. Dacă orașul vinde terenul, trebuie să se mute.`,
      q: [
        ['mc', 'Wo entstehen die Gärten oft?', 'Unde apar adesea grădinile?', ['auf ehemaligen Parkplätzen', 'auf Dächern von Schulen', 'in Wäldern']],
        ['tf', 'Im Prinzessinnengarten treffen sich nur Deutsche.', 'În Prinzessinnengarten se întâlnesc doar germani.', false],
        ['mc', 'Was lernt man laut Katja im Garten außerdem?', 'Ce mai înveți în grădină, după Katja?', ['miteinander auszukommen', 'Geld zu sparen', 'zu kochen']],
        ['mc', 'Welcher Vorteil für die Natur wird genannt?', 'Ce avantaj pentru natură e menționat?', ['Lebensraum für Bienen', 'weniger Verkehr', 'sauberes Wasser']],
        ['tf', 'Viele Gärten können nicht sicher sein, dass sie bleiben dürfen.', 'Multe grădini nu pot fi sigure că vor putea rămâne.', true],
      ] },
    { id: 'x-b1-l2', kind: 'Hausordnung', title: 'Regeln im Fitnessstudio',
      de: `Liebe Mitglieder, damit sich alle bei uns wohlfühlen, beachten Sie bitte folgende Regeln: Bringen Sie immer ein Handtuch mit und legen Sie es auf die Geräte. Nach dem Training reinigen Sie die Geräte bitte mit dem Desinfektionsspray. Saubere Sportschuhe sind Pflicht; Straßenschuhe sind im Trainingsbereich nicht erlaubt. Die Kurse sind kostenlos, aber Sie müssen sich vorher in der App anmelden, da die Plätze begrenzt sind. Wer zweimal ohne Absage nicht erscheint, kann sich zwei Wochen lang nicht für Kurse anmelden. Getränke dürfen nur in geschlossenen Flaschen mitgebracht werden.`,
      ro: `Dragi membri, pentru ca toată lumea să se simtă bine la noi, vă rugăm să respectați următoarele reguli: aduceți mereu un prosop și puneți-l pe aparate. După antrenament, vă rugăm să curățați aparatele cu sprayul dezinfectant. Încălțămintea sport curată e obligatorie; încălțămintea de stradă nu e permisă în zona de antrenament. Cursurile sunt gratuite, dar trebuie să vă înscrieți înainte în aplicație, deoarece locurile sunt limitate. Cine nu vine de două ori fără să anuleze nu se poate înscrie la cursuri timp de două săptămâni. Băuturile pot fi aduse doar în sticle închise.`,
      q: [
        ['tf', 'Man muss die Geräte nach dem Training sauber machen.', 'Trebuie să cureți aparatele după antrenament.', true],
        ['tf', 'Für die Kurse muss man extra bezahlen.', 'Pentru cursuri trebuie plătit în plus.', false],
        ['mc', 'Warum muss man sich für Kurse anmelden?', 'De ce trebuie să te înscrii la cursuri?', ['weil die Plätze begrenzt sind', 'weil sie teuer sind', 'weil es ein Gesetz gibt']],
        ['mc', 'Was passiert, wenn man zweimal ohne Absage fehlt?', 'Ce se întâmplă dacă lipsești de două ori fără să anulezi?', ['Man ist zwei Wochen für Kurse gesperrt.', 'Man muss eine Strafe zahlen.', 'Die Mitgliedschaft endet.']],
      ] },
  ],
  hoeren: [
    { id: 'x-b1-h1', kind: 'Radiointerview', title: 'Ein Leben ohne Auto',
      de: `Moderator: Bei uns im Studio ist heute Jonas Meier. Herr Meier, Sie haben vor zwei Jahren Ihr Auto verkauft. Warum?
Jonas Meier: Ehrlich gesagt hatte das zuerst finanzielle Gründe. Das Auto stand die meiste Zeit nur herum und hat trotzdem viel Geld gekostet – Versicherung, Reparaturen, Parkplatz. Dann habe ich gemerkt, dass ich in der Stadt mit dem Fahrrad oft schneller bin.
Moderator: Und wenn Sie weiter weg müssen?
Jonas Meier: Dann nehme ich den Zug oder ein Carsharing-Auto. Für den Urlaub mieten wir manchmal ein Auto. Insgesamt spare ich fast dreitausend Euro im Jahr.
Moderator: Gibt es auch Nachteile?
Jonas Meier: Klar, bei schlechtem Wetter ist es manchmal unangenehm. Und mit schweren Einkäufen ist es schwieriger. Aber zurück zum eigenen Auto möchte ich trotzdem nicht.`,
      ro: `Moderatorul: În studio îl avem azi pe Jonas Meier. Domnule Meier, acum doi ani v-ați vândut mașina. De ce?
Jonas Meier: Sincer, la început au fost motive financiare. Mașina stătea mai tot timpul nefolosită și totuși costa mulți bani – asigurare, reparații, parcare. Apoi am observat că în oraș sunt adesea mai rapid cu bicicleta.
Moderatorul: Și când trebuie să mergeți mai departe?
Jonas Meier: Atunci iau trenul sau o mașină car-sharing. Pentru concediu închiriem uneori o mașină. În total economisesc aproape trei mii de euro pe an.
Moderatorul: Există și dezavantaje?
Jonas Meier: Sigur, pe vreme rea e uneori neplăcut. Și cu cumpărături grele e mai greu. Dar totuși nu vreau să mă întorc la mașina proprie.`,
      q: [
        ['mc', 'Warum hat Herr Meier sein Auto zuerst verkauft?', 'De ce și-a vândut domnul Meier mașina, la început?', ['aus finanziellen Gründen', 'wegen der Umwelt', 'weil es kaputt war']],
        ['tf', 'In der Stadt ist er mit dem Fahrrad oft schneller.', 'În oraș e adesea mai rapid cu bicicleta.', true],
        ['mc', 'Wie viel spart er pro Jahr?', 'Cât economisește pe an?', ['fast 3000 Euro', 'fast 300 Euro', 'fast 30.000 Euro']],
        ['tf', 'Er möchte bald wieder ein eigenes Auto kaufen.', 'Vrea să-și cumpere curând din nou o mașină.', false],
      ] },
    { id: 'x-b1-h2', kind: 'Ansage', title: 'Am Flughafen',
      de: `Information für die Passagiere des Fluges LH 1742 nach Athen: Aufgrund eines technischen Problems verzögert sich der Abflug um voraussichtlich neunzig Minuten. Das Boarding beginnt nun um vierzehn Uhr dreißig an Gate B 22 statt an Gate A 15. Passagiere erhalten am Schalter der Lufthansa einen Gutschein über zehn Euro für Speisen und Getränke. Wir bitten um Ihr Verständnis.`,
      ro: `Informație pentru pasagerii zborului LH 1742 spre Atena: din cauza unei probleme tehnice, decolarea se amână cu aproximativ nouăzeci de minute. Îmbarcarea începe acum la ora paisprezece și treizeci la poarta B 22 în loc de poarta A 15. Pasagerii primesc la ghișeul Lufthansa un voucher de zece euro pentru mâncare și băuturi. Vă mulțumim pentru înțelegere.`,
      q: [
        ['mc', 'Wie lange ist die Verspätung voraussichtlich?', 'Cât e întârzierea, probabil?', ['90 Minuten', '30 Minuten', '19 Minuten']],
        ['mc', 'An welchem Gate beginnt das Boarding?', 'La ce poartă începe îmbarcarea?', ['B 22', 'A 15', 'B 15']],
        ['tf', 'Die Passagiere bekommen einen Gutschein für Essen und Trinken.', 'Pasagerii primesc un voucher pentru mâncare și băutură.', true],
      ] },
  ],
  schreiben: {
    de: 'In einem Online-Forum wird diskutiert: „Sollen Kinder schon in der Grundschule ein eigenes Smartphone haben?" Schreiben Sie Ihre Meinung.',
    ro: 'Pe un forum online se discută: „Ar trebui copiii să aibă deja la școala primară propriul smartphone?” Scrie-ți părerea.',
    points: ['Ihre Meinung zum Thema', 'Gründe für Ihre Meinung', 'ein Beispiel oder eigene Erfahrung'],
    words: [80, 100],
    model: `Ich finde, dass Kinder in der Grundschule noch kein eigenes Smartphone brauchen. Natürlich ist es praktisch, wenn Eltern ihre Kinder jederzeit erreichen können. Dafür reicht aber auch ein einfaches Handy ohne Internet. Smartphones lenken Kinder vom Lernen ab, und viele verbringen schon jetzt zu viel Zeit vor dem Bildschirm. Außerdem gibt es im Internet Gefahren, die kleine Kinder noch nicht verstehen. Bei Freunden sehe ich, dass Kinder ohne Handy viel lieber draußen spielen – das finde ich gut. Meiner Meinung nach ist ein Smartphone ab etwa zwölf Jahren sinnvoll.`,
  },
},
B2: {
  mins: 75, plays: 1,
  lesen: [
    { id: 'x-b2-l1', kind: 'Essay', title: 'Die Kunst des Nichtstuns',
      de: `In einer Gesellschaft, in der Produktivität als höchster Wert gilt, hat das Nichtstun einen schlechten Ruf. Wer am Wochenende nichts unternimmt, muss sich fast schon rechtfertigen. Dabei zeigen Erkenntnisse der Hirnforschung, dass gerade Phasen ohne gezielte Aufgabe für unsere geistige Gesundheit unverzichtbar sind. Wenn wir aus dem Fenster schauen oder ziellos spazieren gehen, ist unser Gehirn keineswegs untätig. Es verarbeitet Erlebnisse, verknüpft Informationen und entwickelt neue Ideen. Nicht zufällig berichten viele Menschen, dass ihnen die besten Einfälle unter der Dusche kommen.
Das Problem ist, dass das Smartphone jede Lücke im Alltag füllt. Kaum entsteht ein Moment der Langeweile, greifen wir zum Handy. Dadurch fehlt dem Gehirn die Gelegenheit, abzuschalten. Psychologen empfehlen deshalb, bewusst Momente des Nichtstuns einzuplanen – auch wenn das zunächst paradox klingt. Wer sich regelmäßig solche Pausen gönnt, ist langfristig nicht weniger, sondern mehr leistungsfähig.`,
      ro: `Într-o societate în care productivitatea e considerată valoarea supremă, statul degeaba are o reputație proastă. Cine nu face nimic în weekend aproape că trebuie să se justifice. Totuși, descoperirile cercetării creierului arată că tocmai perioadele fără o sarcină anume sunt indispensabile pentru sănătatea mintală. Când ne uităm pe fereastră sau ne plimbăm fără țintă, creierul nostru nu e deloc inactiv. Procesează trăiri, leagă informații și dezvoltă idei noi. Nu întâmplător mulți spun că cele mai bune idei le vin la duș.
Problema e că smartphone-ul umple orice gol din viața de zi cu zi. Abia apare un moment de plictiseală, că punem mâna pe telefon. Astfel creierul nu mai are ocazia să se deconecteze. De aceea psihologii recomandă să-ți planifici conștient momente de nefăcut nimic – chiar dacă la început sună paradoxal. Cine își acordă regulat astfel de pauze nu e pe termen lung mai puțin, ci mai performant.`,
      q: [
        ['mc', 'Welchen Ruf hat das Nichtstun laut Text?', 'Ce reputație are statul degeaba, conform textului?', ['einen schlechten', 'einen sehr guten', 'gar keinen']],
        ['tf', 'Beim Nichtstun ist das Gehirn völlig inaktiv.', 'Când nu facem nimic, creierul e complet inactiv.', false],
        ['mc', 'Was macht das Gehirn in diesen Phasen?', 'Ce face creierul în aceste perioade?', ['Es verarbeitet Erlebnisse und entwickelt Ideen.', 'Es schläft.', 'Es vergisst Informationen.']],
        ['mc', 'Welche Rolle spielt das Smartphone?', 'Ce rol joacă smartphone-ul?', ['Es füllt jede Lücke und verhindert das Abschalten.', 'Es hilft beim Entspannen.', 'Es fördert neue Ideen.']],
        ['tf', 'Regelmäßige Pausen steigern langfristig die Leistungsfähigkeit.', 'Pauzele regulate cresc pe termen lung performanța.', true],
      ] },
    { id: 'x-b2-l2', kind: 'Leserbriefe', title: 'Sollen Städte Touristen begrenzen?',
      de: `Brigitte S., Venedig: Ich bin hier geboren, aber viele meiner Freunde mussten wegziehen, weil Wohnungen nur noch an Touristen vermietet werden. Eine Eintrittsgebühr für Tagesbesucher ist ein erster Schritt, reicht aber bei Weitem nicht aus.
Marco R., Hotelbesitzer: Natürlich gibt es an manchen Tagen zu viele Besucher. Aber man darf nicht vergessen, dass Tausende Arbeitsplätze vom Tourismus abhängen. Statt Verboten brauchen wir eine bessere Verteilung über das ganze Jahr.
Lena K., Studentin: Ich reise selbst gern und finde es heuchlerisch, anderen das Reisen verbieten zu wollen. Jeder sollte aber überlegen, ob er wirklich in der Hauptsaison in die bekanntesten Städte fahren muss.`,
      ro: `Brigitte S., Veneția: M-am născut aici, dar mulți dintre prietenii mei au trebuit să se mute, pentru că locuințele se mai închiriază doar turiștilor. O taxă de intrare pentru vizitatorii de o zi e un prim pas, dar nu e nici pe departe suficientă.
Marco R., proprietar de hotel: Sigur, în unele zile sunt prea mulți vizitatori. Dar nu trebuie uitat că mii de locuri de muncă depind de turism. În loc de interdicții avem nevoie de o distribuție mai bună pe tot parcursul anului.
Lena K., studentă: Îmi place și mie să călătoresc și mi se pare ipocrit să vrei să le interzici altora să călătorească. Dar fiecare ar trebui să se gândească dacă trebuie neapărat să meargă în sezonul de vârf în cele mai cunoscute orașe.`,
      q: [
        ['mc', 'Wer berichtet über Folgen für die Einwohner?', 'Cine vorbește despre consecințele pentru locuitori?', ['Brigitte', 'Marco', 'Lena']],
        ['mc', 'Was schlägt Marco vor?', 'Ce propune Marco?', ['eine bessere Verteilung über das Jahr', 'ein Verbot für Tagesbesucher', 'höhere Hotelpreise']],
        ['tf', 'Brigitte hält die Eintrittsgebühr für ausreichend.', 'Brigitte consideră taxa de intrare suficientă.', false],
        ['mc', 'Wie steht Lena zu Reiseverboten?', 'Ce crede Lena despre interdicțiile de călătorie?', ['Sie lehnt sie ab.', 'Sie fordert sie.', 'Sie hat keine Meinung.']],
      ] },
  ],
  hoeren: [
    { id: 'x-b2-h1', kind: 'Vortrag', title: 'Warum wir Dinge aufschieben',
      de: `Guten Abend, meine Damen und Herren. Fast jeder kennt das Phänomen: Eine wichtige Aufgabe wartet, und plötzlich erscheint es uns dringend, die Küche aufzuräumen. Fachleute sprechen von Prokrastination. Lange hielt man das für ein Problem des Zeitmanagements. Neuere Studien zeigen jedoch, dass es vor allem um Gefühle geht. Wir schieben Aufgaben auf, die unangenehme Emotionen auslösen – etwa Angst vor dem Scheitern oder Langeweile. Das Aufschieben verschafft kurzfristig Erleichterung, verstärkt aber langfristig den Stress.
Was hilft also? Erstens: große Aufgaben in kleine, konkrete Schritte zerlegen. Zweitens: mit dem Satz „Ich mache nur fünf Minuten" beginnen – oft arbeitet man dann weiter. Und drittens: freundlich mit sich selbst umgehen. Wer sich für das Aufschieben verurteilt, schiebt erwiesenermaßen beim nächsten Mal eher wieder auf.`,
      ro: `Bună seara, doamnelor și domnilor. Aproape oricine cunoaște fenomenul: o sarcină importantă așteaptă și deodată ni se pare urgent să facem ordine în bucătărie. Specialiștii vorbesc de procrastinare. Multă vreme s-a crezut că e o problemă de gestionare a timpului. Studiile mai noi arată însă că e vorba mai ales de emoții. Amânăm sarcinile care declanșează emoții neplăcute – de exemplu frica de eșec sau plictiseala. Amânarea aduce pe termen scurt ușurare, dar pe termen lung amplifică stresul.
Ce ajută, deci? Unu: împarte sarcinile mari în pași mici și concreți. Doi: începe cu propoziția „Fac doar cinci minute” – adesea continui apoi să lucrezi. Și trei: fii blând cu tine însuți. Cine se condamnă pentru amânare amână, după cum s-a dovedit, mai ușor și data viitoare.`,
      q: [
        ['mc', 'Worum geht es bei der Prokrastination laut neueren Studien vor allem?', 'Despre ce e vorba în procrastinare, conform studiilor mai noi?', ['um Gefühle', 'um Zeitmanagement', 'um Intelligenz']],
        ['tf', 'Aufschieben reduziert langfristig den Stress.', 'Amânarea reduce stresul pe termen lung.', false],
        ['mc', 'Welcher Tipp wird gegeben?', 'Ce sfat e dat?', ['Aufgaben in kleine Schritte zerlegen', 'mehr Kaffee trinken', 'Aufgaben delegieren']],
        ['tf', 'Wer sich selbst verurteilt, schiebt eher wieder auf.', 'Cine se condamnă singur amână mai ușor din nou.', true],
      ] },
    { id: 'x-b2-h2', kind: 'Diskussion', title: 'Bargeld oder Karte?',
      de: `Moderatorin: In Deutschland wird noch immer viel bar bezahlt. Herr Wolf, Sie sind Bankexperte. Wird das Bargeld verschwinden?
Herr Wolf: Kurzfristig sicher nicht. Aber der Anteil sinkt jedes Jahr. Vor allem jüngere Menschen bezahlen fast nur noch mit Karte oder Handy.
Moderatorin: Frau Schulz, Sie engagieren sich für den Erhalt des Bargelds. Warum?
Frau Schulz: Bargeld schützt die Privatsphäre. Mit jeder Kartenzahlung entstehen Daten darüber, wo und was wir kaufen. Außerdem funktioniert Bargeld auch bei einem Stromausfall oder einem Hackerangriff.
Herr Wolf: Das Argument mit der Ausfallsicherheit ist berechtigt. Allerdings verursacht Bargeld für Händler hohe Kosten – Transport, Versicherung, Zählen.
Frau Schulz: Mir geht es nicht darum, Karten abzuschaffen. Die Menschen sollen nur weiterhin die Wahl haben.`,
      ro: `Moderatoarea: În Germania încă se plătește mult cash. Domnule Wolf, sunteți expert bancar. Va dispărea numerarul?
Domnul Wolf: Pe termen scurt sigur nu. Dar ponderea scade în fiecare an. Mai ales tinerii plătesc aproape doar cu cardul sau cu telefonul.
Moderatoarea: Doamnă Schulz, vă implicați pentru păstrarea numerarului. De ce?
Doamna Schulz: Numerarul protejează viața privată. La fiecare plată cu cardul apar date despre unde și ce cumpărăm. În plus, numerarul funcționează și la o pană de curent sau la un atac informatic.
Domnul Wolf: Argumentul cu siguranța în caz de avarie e justificat. Totuși numerarul generează costuri mari pentru comercianți – transport, asigurare, numărare.
Doamna Schulz: Nu vreau să desființez cardurile. Oamenii trebuie doar să aibă în continuare de ales.`,
      q: [
        ['tf', 'Herr Wolf glaubt, dass Bargeld bald verschwindet.', 'Domnul Wolf crede că numerarul va dispărea curând.', false],
        ['mc', 'Welches Argument nennt Frau Schulz für Bargeld?', 'Ce argument dă doamna Schulz pentru numerar?', ['Schutz der Privatsphäre', 'Es ist schneller.', 'Es ist billiger für Händler.']],
        ['mc', 'Welchen Nachteil von Bargeld nennt Herr Wolf?', 'Ce dezavantaj al numerarului menționează domnul Wolf?', ['hohe Kosten für Händler', 'Es ist unsicher bei Stromausfall.', 'Es wird nicht akzeptiert.']],
        ['tf', 'Frau Schulz möchte die Kartenzahlung abschaffen.', 'Doamna Schulz vrea să desființeze plata cu cardul.', false],
      ] },
  ],
  schreiben: {
    de: 'Ihre Firma plant, das Homeoffice abzuschaffen und alle Mitarbeiter wieder täglich ins Büro zu holen. Schreiben Sie eine E-Mail an die Geschäftsleitung.',
    ro: 'Firma ta plănuiește să elimine munca de acasă și să-i aducă din nou pe toți angajații zilnic la birou. Scrie un e-mail conducerii.',
    points: ['Äußern Sie Ihre Meinung zu dem Plan.', 'Begründen Sie Ihre Position mit Argumenten.', 'Machen Sie einen konkreten Gegenvorschlag.', 'Formeller Ton, passende Anrede und Gruß.'],
    words: [150, 180],
    model: `Sehr geehrte Damen und Herren,
mit großem Interesse, aber auch mit Sorge habe ich von dem Plan erfahren, das Homeoffice vollständig abzuschaffen. Erlauben Sie mir, dazu Stellung zu nehmen.
Ich verstehe durchaus, dass der persönliche Austausch im Team wichtig ist und manche Absprachen im Büro schneller gehen. Allerdings hat die bisherige Regelung zahlreiche Vorteile gebracht: Viele Kolleginnen und Kollegen sparen täglich über eine Stunde Fahrzeit, sind konzentrierter und können Beruf und Familie besser vereinbaren. Nicht zuletzt ist die Möglichkeit, mobil zu arbeiten, ein wichtiges Argument bei der Suche nach Fachkräften.
Ich möchte daher vorschlagen, ein Mischmodell einzuführen: drei feste Bürotage pro Woche für Besprechungen und Teamarbeit sowie zwei Tage im Homeoffice. Gern bin ich bereit, an einer Arbeitsgruppe zu diesem Thema mitzuwirken.
Mit freundlichen Grüßen
Daniel Weber`,
  },
},
C1: {
  mins: 90, plays: 1,
  lesen: [
    { id: 'x-c1-l1', kind: 'Wissenschaftsartikel', title: 'Warum wir an Falschmeldungen glauben',
      de: `Falschmeldungen verbreiten sich in sozialen Netzwerken nachweislich schneller als korrekte Nachrichten. Eine viel zitierte Untersuchung kam zu dem Ergebnis, dass erfundene Geschichten im Durchschnitt deutlich mehr Menschen erreichen als wahre. Verantwortlich dafür sind weniger automatisierte Programme als vielmehr die Nutzer selbst.
Psychologen erklären dieses Phänomen mit mehreren Mechanismen. Zum einen wirken Falschmeldungen häufig überraschend und lösen starke Emotionen wie Empörung oder Angst aus – beides fördert die Bereitschaft, Inhalte zu teilen. Zum anderen neigen Menschen dazu, Informationen eher zu glauben, wenn sie ihre bestehenden Überzeugungen bestätigen. Fachleute sprechen vom Bestätigungsfehler.
Bemerkenswert ist zudem der sogenannte Wahrheitseffekt: Eine Behauptung erscheint uns umso glaubwürdiger, je häufiger wir ihr begegnen – selbst dann, wenn sie zuvor ausdrücklich widerlegt wurde. Richtigstellungen können daher unbeabsichtigt dazu beitragen, einen Irrtum zu verfestigen, wenn sie die falsche Aussage wiederholen.
Was hilft? Studien deuten darauf hin, dass bereits ein kurzer Moment des Innehaltens die Wahrscheinlichkeit verringert, Falsches weiterzuleiten. Wer sich vor dem Teilen fragt, ob eine Nachricht zutreffend ist, teilt nachweislich seltener Unsinn.`,
      ro: `Știrile false se răspândesc dovedit mai repede în rețelele sociale decât știrile corecte. Un studiu mult citat a ajuns la concluzia că poveștile inventate ajung în medie la mult mai mulți oameni decât cele adevărate. Responsabili sunt mai puțin programele automate și mai mult utilizatorii înșiși.
Psihologii explică fenomenul prin mai multe mecanisme. Pe de o parte, știrile false par adesea surprinzătoare și declanșează emoții puternice precum indignarea sau frica – ambele cresc disponibilitatea de a distribui conținutul. Pe de altă parte, oamenii tind să creadă mai ușor informațiile care le confirmă convingerile existente. Specialiștii vorbesc de eroarea de confirmare.
Remarcabil este și așa-numitul efect de adevăr: o afirmație ni se pare cu atât mai credibilă cu cât o întâlnim mai des – chiar și atunci când a fost infirmată explicit înainte. Corecturile pot de aceea contribui neintenționat la consolidarea unei erori, dacă repetă afirmația falsă.
Ce ajută? Studiile sugerează că deja un scurt moment de oprire reduce probabilitatea de a transmite mai departe ceva fals. Cine se întreabă înainte de a distribui dacă o știre e corectă distribuie dovedit mai rar prostii.`,
      q: [
        ['mc', 'Wer ist laut Text hauptsächlich für die Verbreitung von Falschmeldungen verantwortlich?', 'Cine e în principal responsabil pentru răspândirea știrilor false?', ['die Nutzer selbst', 'automatisierte Programme', 'Journalisten']],
        ['mc', 'Welche Gefühle fördern laut Text das Teilen?', 'Ce sentimente favorizează distribuirea?', ['Empörung und Angst', 'Langeweile und Müdigkeit', 'Zufriedenheit']],
        ['tf', 'Menschen glauben eher Informationen, die ihren Überzeugungen widersprechen.', 'Oamenii cred mai ușor informațiile care le contrazic convingerile.', false],
        ['mc', 'Was besagt der Wahrheitseffekt?', 'Ce spune efectul de adevăr?', ['Häufig Gehörtes wirkt glaubwürdiger.', 'Wahre Nachrichten verbreiten sich schneller.', 'Widerlegte Aussagen werden sofort vergessen.']],
        ['tf', 'Richtigstellungen können einen Irrtum unbeabsichtigt verfestigen.', 'Corecturile pot consolida neintenționat o eroare.', true],
        ['mc', 'Was hilft laut Studien gegen das Weiterleiten von Falschem?', 'Ce ajută, conform studiilor, împotriva transmiterii de informații false?', ['ein kurzer Moment des Innehaltens', 'das Löschen aller Apps', 'mehr Werbung']],
      ] },
    { id: 'x-c1-l2', kind: 'Stellungnahmen', title: 'Ein bedingungsloses Grundeinkommen?',
      de: `Prof. Elena Moretti, Ökonomin: Ein bedingungsloses Grundeinkommen klingt verlockend, wäre aber kaum finanzierbar. Selbst bei einem bescheidenen Betrag müssten die Steuern drastisch steigen. Sinnvoller fände ich es, bestehende Sozialleistungen zu vereinfachen und zielgenauer zu gestalten.
Jonas Berg, Sozialarbeiter: In meiner Arbeit erlebe ich täglich, wie demütigend Anträge und Kontrollen für Betroffene sind. Ein Grundeinkommen würde Menschen die Angst nehmen und ihnen erlauben, sich weiterzubilden oder ehrenamtlich zu engagieren. Die Befürchtung, dann wolle niemand mehr arbeiten, halte ich für unbegründet.
Dr. Amina Haddad, Arbeitsmarktforscherin: Die bisherigen Pilotprojekte, etwa in Finnland, liefern gemischte Ergebnisse. Die Teilnehmenden fühlten sich gesünder und weniger gestresst, ihre Beschäftigung stieg aber nur geringfügig. Bevor man ein solches System landesweit einführt, bräuchte es größere und längere Studien.`,
      ro: `Prof. Elena Moretti, economistă: Un venit de bază necondiționat sună tentant, dar ar fi greu de finanțat. Chiar și la o sumă modestă, impozitele ar trebui să crească drastic. Mai rezonabil mi s-ar părea să simplificăm prestațiile sociale existente și să le facem mai bine țintite.
Jonas Berg, asistent social: În munca mea văd zilnic cât de umilitoare sunt cererile și controalele pentru cei afectați. Un venit de bază le-ar lua oamenilor frica și le-ar permite să se perfecționeze sau să facă voluntariat. Temerea că atunci nimeni n-ar mai vrea să muncească o consider neîntemeiată.
Dr. Amina Haddad, cercetătoare a pieței muncii: Proiectele-pilot de până acum, de exemplu în Finlanda, dau rezultate mixte. Participanții s-au simțit mai sănătoși și mai puțin stresați, dar gradul lor de ocupare a crescut doar puțin. Înainte de a introduce un astfel de sistem la nivel național, ar fi nevoie de studii mai mari și mai lungi.`,
      q: [
        ['mc', 'Wer hält das Grundeinkommen für kaum finanzierbar?', 'Cine consideră venitul de bază greu de finanțat?', ['Prof. Moretti', 'Jonas Berg', 'Dr. Haddad']],
        ['mc', 'Welche Erfahrung beschreibt Jonas Berg?', 'Ce experiență descrie Jonas Berg?', ['Anträge und Kontrollen sind für Betroffene demütigend.', 'Viele Menschen wollen nicht arbeiten.', 'Sozialleistungen sind zu hoch.']],
        ['tf', 'In Finnland stieg die Beschäftigung der Teilnehmenden stark an.', 'În Finlanda gradul de ocupare al participanților a crescut puternic.', false],
        ['mc', 'Was fordert Dr. Haddad?', 'Ce cere dr. Haddad?', ['größere und längere Studien', 'die sofortige Einführung', 'ein Verbot der Pilotprojekte']],
        ['tf', 'Prof. Moretti schlägt vor, bestehende Leistungen zu vereinfachen.', 'Prof. Moretti propune simplificarea prestațiilor existente.', true],
      ] },
  ],
  hoeren: [
    { id: 'x-c1-h1', kind: 'Podiumsdiskussion', title: 'Tempolimit auf der Autobahn',
      de: `Moderator: Deutschland ist eines der wenigen Länder ohne generelles Tempolimit auf Autobahnen. Frau Nowak, Sie fordern seit Jahren eine Begrenzung auf 130 Kilometer pro Stunde. Warum?
Frau Nowak: Aus drei Gründen. Erstens würde es den Ausstoß von Treibhausgasen spürbar senken, und zwar sofort und praktisch ohne Kosten. Zweitens zeigen Daten aus anderen Ländern, dass es weniger schwere Unfälle gibt. Und drittens fließt der Verkehr gleichmäßiger, was Staus reduziert.
Moderator: Herr Keller, Sie vertreten einen Automobilclub und sehen das anders.
Herr Keller: Ich bestreite nicht, dass ein Tempolimit einen gewissen Effekt hätte. Aber er wird oft überschätzt. Ein großer Teil der Autobahnen hat bereits Geschwindigkeitsbeschränkungen, und auf den übrigen Abschnitten fahren die meisten ohnehin nicht schneller als 130. Ich setze eher auf intelligente Verkehrssteuerung, die die Geschwindigkeit je nach Wetter und Verkehrslage anpasst.
Frau Nowak: Das eine schließt das andere ja nicht aus.
Herr Keller: Richtig. Nur sollten wir die Debatte nicht so führen, als hinge der Klimaschutz allein an dieser Frage.`,
      ro: `Moderatorul: Germania e una dintre puținele țări fără limită generală de viteză pe autostrăzi. Doamnă Nowak, cereți de ani buni o limită de 130 de kilometri pe oră. De ce?
Doamna Nowak: Din trei motive. Unu, ar reduce simțitor emisiile de gaze cu efect de seră, imediat și practic fără costuri. Doi, datele din alte țări arată că există mai puține accidente grave. Și trei, traficul curge mai uniform, ceea ce reduce ambuteiajele.
Moderatorul: Domnule Keller, reprezentați un club auto și vedeți lucrurile altfel.
Domnul Keller: Nu contest că o limită de viteză ar avea un anumit efect. Dar e adesea supraestimat. O mare parte din autostrăzi au deja limite de viteză, iar pe restul porțiunilor majoritatea oricum nu merg mai repede de 130. Eu mizez mai degrabă pe o dirijare inteligentă a traficului, care adaptează viteza după vreme și trafic.
Doamna Nowak: Una nu o exclude pe cealaltă.
Domnul Keller: Corect. Doar că n-ar trebui să purtăm dezbaterea ca și cum protecția climei ar depinde numai de această întrebare.`,
      q: [
        ['mc', 'Welches Argument nennt Frau Nowak nicht?', 'Ce argument NU menționează doamna Nowak?', ['niedrigere Benzinpreise', 'weniger schwere Unfälle', 'weniger Treibhausgase']],
        ['tf', 'Herr Keller bestreitet jeden Effekt eines Tempolimits.', 'Domnul Keller contestă orice efect al unei limite de viteză.', false],
        ['mc', 'Worauf setzt Herr Keller?', 'Pe ce mizează domnul Keller?', ['auf intelligente Verkehrssteuerung', 'auf höhere Steuern', 'auf mehr Autobahnen']],
        ['tf', 'Am Ende stimmen beide überein, dass sich die Maßnahmen nicht ausschließen.', 'La final amândoi sunt de acord că măsurile nu se exclud.', true],
        ['mc', 'Wovor warnt Herr Keller?', 'De ce avertizează domnul Keller?', ['den Klimaschutz auf diese Frage zu reduzieren', 'zu schnell zu fahren', 'zu viele Autos zu bauen']],
      ] },
    { id: 'x-c1-h2', kind: 'Vortrag', title: 'Mehrsprachigkeit im Gehirn',
      de: `Liebe Zuhörerinnen und Zuhörer, lange Zeit herrschte die Annahme, Kinder, die mit mehreren Sprachen aufwachsen, seien überfordert und würden keine der Sprachen richtig beherrschen. Diese Befürchtung hat sich als unbegründet erwiesen.
Die Forschung der letzten Jahrzehnte zeigt vielmehr, dass das Gehirn erstaunlich gut mit mehreren Sprachen umgehen kann. Zwar verfügen mehrsprachige Kinder in jeder einzelnen Sprache anfangs manchmal über einen etwas kleineren Wortschatz, ihr Gesamtwortschatz ist jedoch in der Regel größer. Das gelegentliche Mischen von Sprachen ist dabei kein Zeichen von Verwirrung, sondern eine normale Strategie.
Besonders interessant sind Befunde zum Alter. Mehrere Studien deuten darauf hin, dass lebenslange Mehrsprachigkeit die ersten Symptome einer Demenz um einige Jahre hinauszögern kann. Die Erklärung: Wer ständig zwischen Sprachen wechselt, trainiert jene Bereiche des Gehirns, die für Aufmerksamkeit und Kontrolle zuständig sind.
Und für alle, die erst als Erwachsene eine neue Sprache lernen: Es ist nie zu spät. Auch im späteren Leben profitiert das Gehirn nachweislich davon.`,
      ro: `Dragi ascultătoare și ascultători, multă vreme a dominat presupunerea că copiii care cresc cu mai multe limbi sunt suprasolicitați și nu vor stăpâni corect niciuna. Această temere s-a dovedit neîntemeiată.
Cercetarea ultimelor decenii arată dimpotrivă că creierul se descurcă surprinzător de bine cu mai multe limbi. Ce-i drept, copiii multilingvi au uneori la început un vocabular ceva mai mic în fiecare limbă luată separat, dar vocabularul lor total e de regulă mai mare. Amestecarea ocazională a limbilor nu e un semn de confuzie, ci o strategie normală.
Deosebit de interesante sunt descoperirile legate de vârstă. Mai multe studii sugerează că multilingvismul de-a lungul vieții poate întârzia cu câțiva ani primele simptome ale demenței. Explicația: cine schimbă permanent între limbi antrenează acele zone ale creierului responsabile de atenție și control.
Și pentru toți cei care învață o limbă nouă abia ca adulți: nu e niciodată prea târziu. Și la vârste mai înaintate creierul profită dovedit de asta.`,
      q: [
        ['tf', 'Die frühere Annahme über mehrsprachige Kinder hat sich bestätigt.', 'Presupunerea de altădată despre copiii multilingvi s-a confirmat.', false],
        ['mc', 'Wie ist der Gesamtwortschatz mehrsprachiger Kinder?', 'Cum e vocabularul total al copiilor multilingvi?', ['in der Regel größer', 'deutlich kleiner', 'genau gleich']],
        ['mc', 'Wie wird das Mischen von Sprachen bewertet?', 'Cum e evaluată amestecarea limbilor?', ['als normale Strategie', 'als Zeichen von Verwirrung', 'als Sprachstörung']],
        ['mc', 'Was kann lebenslange Mehrsprachigkeit laut Studien bewirken?', 'Ce poate produce multilingvismul de-a lungul vieții?', ['erste Demenzsymptome hinauszögern', 'die Intelligenz verdoppeln', 'Schlafstörungen verursachen']],
        ['tf', 'Laut Rednerin lohnt sich Sprachenlernen auch für Erwachsene.', 'Potrivit vorbitoarei, învățarea limbilor merită și pentru adulți.', true],
      ] },
  ],
  schreiben: {
    de: 'Sie haben in einer Zeitschrift einen Artikel mit dem Titel „Künstliche Intelligenz macht Fremdsprachenlernen überflüssig" gelesen. Schreiben Sie einen Leserbrief, in dem Sie sich mit dieser These auseinandersetzen.',
    ro: 'Ai citit într-o revistă un articol intitulat „Inteligența artificială face inutilă învățarea limbilor străine”. Scrie o scrisoare a cititorului în care analizezi această teză.',
    points: ['Bezug auf den Artikel und Ihre Hauptthese', 'Argumente, die für die These sprechen könnten', 'Gegenargumente mit Beispielen', 'abwägende Schlussfolgerung', 'gehobener, sachlicher Stil mit passenden Konnektoren'],
    words: [200, 250],
    model: `Sehr geehrte Redaktion,
mit Interesse habe ich Ihren Artikel „Künstliche Intelligenz macht Fremdsprachenlernen überflüssig" gelesen. So anregend die These auch ist, halte ich sie doch für verkürzt.
Zweifellos haben Übersetzungsprogramme enorme Fortschritte gemacht. Wer im Urlaub eine Speisekarte verstehen oder eine einfache E-Mail verfassen möchte, kommt heute auch ohne Sprachkenntnisse erstaunlich weit. Insofern ist nachvollziehbar, dass manche den Aufwand des Lernens infrage stellen.
Gleichwohl lässt der Artikel Wesentliches außer Acht. Sprache ist weit mehr als ein Mittel zur Informationsübertragung. Wer eine Sprache beherrscht, versteht Anspielungen, Humor und unausgesprochene Erwartungen – Dinge, die keine Software zuverlässig erfasst. Hinzu kommt, dass Vertrauen in Verhandlungen oder Freundschaften kaum über ein Gerät entsteht. Nicht zuletzt belegen zahlreiche Studien, dass Sprachenlernen das Gedächtnis trainiert und den Horizont erweitert.
Meines Erachtens wird KI das Sprachenlernen nicht ersetzen, sondern verändern. Sie kann als geduldiger Übungspartner dienen und Fehler erklären. Die eigentliche Arbeit – zuhören, sprechen, sich auf eine andere Kultur einlassen – bleibt jedoch uns überlassen.
Mit freundlichen Grüßen
Ana Petrović`,
  },
},
};
