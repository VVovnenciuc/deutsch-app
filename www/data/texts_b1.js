// Texte de citit / ascultat — B1
export default [
{ id: 't-b1-1', ch: 'k-b1-1', level: 'B1', kind: 'Erzählung', title: 'Der verpasste Zug',
  de: `Als ich zwanzig war, wollte ich zum ersten Mal allein nach Bukarest fahren. Ich hatte mein Ticket schon eine Woche vorher gekauft und war sehr aufgeregt. Am Morgen der Reise klingelte mein Wecker nicht, weil ich vergessen hatte, ihn einzustellen. Als ich aufwachte, war es schon zu spät. Ich rannte zum Bahnhof, aber der Zug war gerade abgefahren. Zuerst war ich wütend auf mich selbst. Dann sprach mich eine ältere Frau an, die auch den Zug verpasst hatte. Wir tranken zusammen einen Kaffee und nahmen später den Bus. Während der Fahrt erzählte sie mir viel über ihr Leben. Heute denke ich gern an diesen Tag zurück, denn manchmal führen Fehler zu schönen Begegnungen.`,
  ro: `Când aveam douăzeci de ani, voiam să merg pentru prima dată singur la București. Îmi cumpărasem biletul cu o săptămână înainte și eram foarte emoționat. În dimineața călătoriei nu a sunat deșteptătorul, pentru că uitasem să-l setez. Când m-am trezit, era deja prea târziu. Am alergat la gară, dar trenul tocmai plecase. La început am fost furios pe mine. Apoi m-a abordat o femeie mai în vârstă, care pierduse și ea trenul. Am băut împreună o cafea și am luat mai târziu autobuzul. În timpul călătoriei mi-a povestit multe despre viața ei. Astăzi mă gândesc cu plăcere la acea zi, pentru că uneori greșelile duc la întâlniri frumoase.`,
  q: [
    ['mc', 'Warum klingelte der Wecker nicht?', 'De ce nu a sunat deșteptătorul?', ['Er hatte vergessen, ihn einzustellen.', 'Der Wecker war kaputt.', 'Es gab keinen Strom.']],
    ['tf', 'Der Erzähler hat den Zug knapp verpasst.', 'Naratorul a pierdut trenul la limită.', true],
    ['mc', 'Wer sprach ihn am Bahnhof an?', 'Cine l-a abordat la gară?', ['eine ältere Frau', 'ein Schaffner', 'ein Freund']],
    ['mc', 'Wie sind sie schließlich gefahren?', 'Cum au călătorit până la urmă?', ['mit dem Bus', 'mit dem nächsten Zug', 'mit dem Taxi']],
    ['tf', 'Heute ärgert er sich noch über diesen Tag.', 'Astăzi încă se enervează din cauza acelei zile.', false],
  ],
  dict: ['Ich hatte mein Ticket schon eine Woche vorher gekauft.', 'Als ich aufwachte, war es schon zu spät.', 'Heute denke ich gern an diesen Tag zurück, denn manchmal führen Fehler zu schönen Begegnungen.'] },

{ id: 't-b1-2', ch: 'k-b1-2', level: 'B1', kind: 'Artikel', title: 'Homeoffice: Fluch oder Segen?',
  de: `Seit der Pandemie arbeiten viele Menschen zumindest teilweise von zu Hause. Eine Umfrage zeigt, dass zwei Drittel der Beschäftigten im Homeoffice zufriedener sind. Sie sparen Zeit, weil sie nicht pendeln müssen, und können ihren Tag flexibler planen. Allerdings gibt es auch Nachteile. Manche fühlen sich einsam, weil der Kontakt zu den Kollegen fehlt. Andere haben Schwierigkeiten, Arbeit und Freizeit zu trennen, und arbeiten abends noch E-Mails ab. Experten empfehlen deshalb feste Arbeitszeiten und einen eigenen Arbeitsplatz in der Wohnung. Viele Firmen setzen inzwischen auf ein Mischmodell: zwei oder drei Tage im Büro, den Rest zu Hause.`,
  ro: `De la pandemie, mulți oameni lucrează cel puțin parțial de acasă. Un sondaj arată că două treimi dintre angajați sunt mai mulțumiți lucrând de acasă. Economisesc timp, pentru că nu trebuie să facă naveta, și își pot planifica ziua mai flexibil. Totuși există și dezavantaje. Unii se simt singuri, pentru că lipsește contactul cu colegii. Alții au dificultăți în a separa munca de timpul liber și mai rezolvă e-mailuri seara. De aceea experții recomandă un program fix și un loc de muncă propriu în locuință. Între timp, multe firme mizează pe un model mixt: două sau trei zile la birou, restul acasă.`,
  q: [
    ['mc', 'Wie viele Beschäftigte sind im Homeoffice zufriedener?', 'Câți angajați sunt mai mulțumiți acasă?', ['zwei Drittel', 'die Hälfte', 'ein Drittel']],
    ['mc', 'Welcher Vorteil wird genannt?', 'Ce avantaj e menționat?', ['Man muss nicht pendeln.', 'Man verdient mehr.', 'Man hat mehr Urlaub.']],
    ['tf', 'Manche Menschen fühlen sich im Homeoffice einsam.', 'Unii oameni se simt singuri lucrând de acasă.', true],
    ['mc', 'Was empfehlen Experten?', 'Ce recomandă experții?', ['feste Arbeitszeiten', 'nur im Büro zu arbeiten', 'abends zu arbeiten']],
    ['tf', 'Die meisten Firmen wollen nur noch Homeoffice.', 'Majoritatea firmelor vor doar muncă de acasă.', false],
  ],
  dict: ['Sie sparen Zeit, weil sie nicht pendeln müssen.', 'Allerdings gibt es auch Nachteile.', 'Viele Firmen setzen inzwischen auf ein Mischmodell.'] },

{ id: 't-b1-3', ch: 'k-b1-3', level: 'B1', kind: 'E-Mail', title: 'Geplante Wartung',
  de: `Liebe Kolleginnen und Kollegen,
am Samstag, den 18. November, führen wir eine geplante Wartung der Datenbankserver durch. Die Arbeiten beginnen um 22 Uhr und dauern voraussichtlich vier Stunden. In dieser Zeit sind das Buchhaltungsprogramm und das Intranet nicht erreichbar. Wir installieren wichtige Sicherheitsupdates und erweitern den Speicher. Vorher erstellen wir natürlich eine vollständige Sicherung aller Daten. Bitte speichern Sie Ihre Arbeit rechtzeitig und melden Sie sich bis 21:45 Uhr ab. Falls nach der Wartung Probleme auftreten, wenden Sie sich bitte an den IT-Support unter der Durchwahl 300.
Vielen Dank für Ihr Verständnis!
Ihr IT-Team`,
  ro: `Dragi colegi,
sâmbătă, 18 noiembrie, efectuăm o mentenanță planificată a serverelor de baze de date. Lucrările încep la ora 22 și durează probabil patru ore. În acest timp, programul de contabilitate și intranetul nu sunt accesibile. Instalăm actualizări importante de securitate și extindem memoria. Înainte facem, desigur, o copie de siguranță completă a tuturor datelor. Vă rugăm să vă salvați lucrul la timp și să vă deconectați până la 21:45. Dacă apar probleme după mentenanță, vă rugăm să vă adresați suportului IT la interiorul 300.
Vă mulțumim pentru înțelegere!
Echipa IT`,
  q: [
    ['mc', 'Wie lange dauert die Wartung voraussichtlich?', 'Cât durează probabil mentenanța?', ['vier Stunden', 'zwei Stunden', 'den ganzen Tag']],
    ['tf', 'Während der Wartung kann man das Intranet benutzen.', 'În timpul mentenanței se poate folosi intranetul.', false],
    ['mc', 'Was macht das IT-Team vor der Wartung?', 'Ce face echipa IT înainte de mentenanță?', ['eine vollständige Sicherung', 'einen Neustart aller PCs', 'eine Schulung']],
    ['mc', 'Bis wann sollen sich die Kollegen abmelden?', 'Până când trebuie să se deconecteze colegii?', ['bis 21:45 Uhr', 'bis 22 Uhr', 'bis Mitternacht']],
    ['tf', 'Bei Problemen soll man den IT-Support anrufen.', 'La probleme trebuie sunat suportul IT.', true],
  ],
  dict: ['Die Arbeiten beginnen um 22 Uhr.', 'Wir installieren wichtige Sicherheitsupdates.', 'Vielen Dank für Ihr Verständnis!'] },

{ id: 't-b1-4', ch: 'k-b1-4', level: 'B1', kind: 'Forum', title: 'Ärger mit dem Nachbarn',
  de: `Frage von Lena_88: Mein Nachbar hört jeden Abend bis Mitternacht laute Musik. Ich habe schon zweimal geklingelt und ihn freundlich gebeten, leiser zu sein. Er hat sich entschuldigt, aber nichts hat sich geändert. Was soll ich tun?
Antwort von Thomas: Schreib ihm einen höflichen Brief. Manchmal wirkt das besser als ein Gespräch an der Tür.
Antwort von Mira: Sprich zuerst mit den anderen Nachbarn. Wenn sie sich auch gestört fühlen, könnt ihr gemeinsam zum Vermieter gehen. In der Hausordnung steht, dass ab 22 Uhr Ruhe herrschen muss.
Antwort von Karl: Bevor du dich beschwerst, lade ihn doch mal auf einen Kaffee ein. Wenn man sich besser kennt, nimmt man mehr Rücksicht.`,
  ro: `Întrebare de la Lena_88: Vecinul meu ascultă în fiecare seară muzică tare până la miezul nopții. Am sunat deja de două ori la ușă și l-am rugat politicos să dea mai încet. Și-a cerut scuze, dar nu s-a schimbat nimic. Ce să fac?
Răspuns de la Thomas: Scrie-i o scrisoare politicoasă. Uneori asta funcționează mai bine decât o discuție la ușă.
Răspuns de la Mira: Vorbește mai întâi cu ceilalți vecini. Dacă și ei se simt deranjați, puteți merge împreună la proprietar. În regulamentul blocului scrie că de la ora 22 trebuie să fie liniște.
Răspuns de la Karl: Înainte să te plângi, invită-l odată la o cafea. Când te cunoști mai bine, ții cont mai mult de celălalt.`,
  q: [
    ['mc', 'Was ist Lenas Problem?', 'Care e problema Lenei?', ['Ihr Nachbar hört laute Musik.', 'Ihr Nachbar parkt falsch.', 'Ihre Miete ist zu hoch.']],
    ['tf', 'Lena hat noch nie mit dem Nachbarn gesprochen.', 'Lena nu a vorbit niciodată cu vecinul.', false],
    ['mc', 'Was rät Thomas?', 'Ce sfătuiește Thomas?', ['einen höflichen Brief schreiben', 'die Polizei rufen', 'umziehen']],
    ['mc', 'Was schlägt Mira vor?', 'Ce propune Mira?', ['mit den anderen Nachbarn sprechen', 'laute Musik hören', 'nichts tun']],
    ['tf', 'Karl findet, sie sollte den Nachbarn besser kennenlernen.', 'Karl crede că ar trebui să-și cunoască mai bine vecinul.', true],
  ],
  dict: ['Er hat sich entschuldigt, aber nichts hat sich geändert.', 'Schreib ihm einen höflichen Brief.', 'Wenn man sich besser kennt, nimmt man mehr Rücksicht.'] },

{ id: 't-b1-5', ch: 'k-b1-5', level: 'B1', kind: 'Interview', title: 'Mit 40 noch einmal lernen',
  de: `Reporterin: Herr Moraru, Sie haben mit 41 Jahren eine Weiterbildung zum Cloud-Administrator gemacht. Warum?
Herr Moraru: Ich habe fünfzehn Jahre als Techniker gearbeitet. Aber ich habe gemerkt, dass sich die IT schnell verändert. Ohne neue Kenntnisse hätte ich bald keine Chancen mehr gehabt.
Reporterin: War es schwierig, wieder zu lernen?
Herr Moraru: Am Anfang schon. Ich habe abends nach der Arbeit gelernt und am Wochenende Online-Kurse besucht. Meine Familie hat mich zum Glück sehr unterstützt.
Reporterin: Hat es sich gelohnt?
Herr Moraru: Auf jeden Fall. Nach dem Zertifikat habe ich eine neue Stelle bekommen. Ich verdiene mehr und die Arbeit macht mir mehr Spaß. Ich kann jedem nur raten: Für das Lernen ist man nie zu alt.`,
  ro: `Reportera: Domnule Moraru, la 41 de ani ați făcut un curs de perfecționare ca administrator cloud. De ce?
Domnul Moraru: Am lucrat cincisprezece ani ca tehnician. Dar mi-am dat seama că IT-ul se schimbă repede. Fără cunoștințe noi, curând nu aș mai fi avut nicio șansă.
Reportera: A fost greu să învățați din nou?
Domnul Moraru: La început, da. Am învățat seara după muncă și în weekend am urmat cursuri online. Familia m-a susținut din fericire foarte mult.
Reportera: A meritat?
Domnul Moraru: Absolut. După certificat am primit un post nou. Câștig mai mult și munca îmi place mai mult. Nu pot decât să-i sfătuiesc pe toți: pentru învățat nu ești niciodată prea bătrân.`,
  q: [
    ['mc', 'Was hat Herr Moraru vorher gemacht?', 'Ce a făcut domnul Moraru înainte?', ['Er war Techniker.', 'Er war Lehrer.', 'Er war Student.']],
    ['mc', 'Warum hat er die Weiterbildung gemacht?', 'De ce a făcut cursul?', ['weil sich die IT schnell verändert', 'weil sein Chef es verlangt hat', 'weil er arbeitslos war']],
    ['mc', 'Wann hat er gelernt?', 'Când a învățat?', ['abends und am Wochenende', 'nur im Urlaub', 'während der Arbeitszeit']],
    ['tf', 'Seine Familie war gegen die Weiterbildung.', 'Familia lui a fost împotriva cursului.', false],
    ['tf', 'Nach dem Zertifikat hat er eine neue Stelle gefunden.', 'După certificat și-a găsit un post nou.', true],
  ],
  dict: ['Aber ich habe gemerkt, dass sich die IT schnell verändert.', 'Meine Familie hat mich zum Glück sehr unterstützt.', 'Für das Lernen ist man nie zu alt.'] },

{ id: 't-b1-6', ch: 'k-b1-6', level: 'B1', kind: 'Ratgeber', title: 'Besser schlafen',
  de: `Fast jeder dritte Erwachsene schläft schlecht. Die Folgen sind Müdigkeit, schlechte Konzentration und auf Dauer sogar ein höheres Risiko für Krankheiten. Was hilft? Gehen Sie möglichst jeden Tag zur gleichen Zeit ins Bett, auch am Wochenende. Verzichten Sie am Abend auf Kaffee und schweres Essen. Das blaue Licht von Handy und Laptop stört die Produktion des Schlafhormons, deshalb sollte man eine Stunde vor dem Schlafen keine Bildschirme mehr benutzen. Das Schlafzimmer sollte kühl, dunkel und ruhig sein. Wer trotzdem länger als vier Wochen schlecht schläft, sollte zum Arzt gehen.`,
  ro: `Aproape fiecare al treilea adult doarme prost. Consecințele sunt oboseala, concentrarea slabă și, pe termen lung, chiar un risc mai mare de boli. Ce ajută? Mergeți la culcare pe cât posibil în fiecare zi la aceeași oră, chiar și în weekend. Renunțați seara la cafea și la mâncarea grea. Lumina albastră a telefonului și a laptopului perturbă producția hormonului somnului, de aceea nu ar trebui să mai folosești ecrane cu o oră înainte de culcare. Dormitorul ar trebui să fie răcoros, întunecat și liniștit. Cine totuși doarme prost mai mult de patru săptămâni ar trebui să meargă la medic.`,
  q: [
    ['mc', 'Wie viele Erwachsene schlafen schlecht?', 'Câți adulți dorm prost?', ['fast jeder dritte', 'fast jeder zweite', 'jeder zehnte']],
    ['tf', 'Am Wochenende kann man ruhig viel später ins Bett gehen.', 'În weekend poți merge liniștit la culcare mult mai târziu.', false],
    ['mc', 'Warum soll man vor dem Schlafen keine Bildschirme benutzen?', 'De ce nu trebuie folosite ecrane înainte de culcare?', ['Das blaue Licht stört das Schlafhormon.', 'Sie sind zu laut.', 'Sie verbrauchen zu viel Strom.']],
    ['mc', 'Wie sollte das Schlafzimmer sein?', 'Cum ar trebui să fie dormitorul?', ['kühl, dunkel und ruhig', 'warm und hell', 'groß und modern']],
    ['tf', 'Nach vier Wochen mit Schlafproblemen sollte man zum Arzt gehen.', 'După patru săptămâni cu probleme de somn ar trebui să mergi la medic.', true],
  ],
  dict: ['Fast jeder dritte Erwachsene schläft schlecht.', 'Verzichten Sie am Abend auf Kaffee und schweres Essen.', 'Das Schlafzimmer sollte kühl, dunkel und ruhig sein.'] },

{ id: 't-b1-7', ch: 'k-b1-7', level: 'B1', kind: 'Artikel', title: 'Nachrichten aus dem Netz',
  de: `Immer mehr junge Menschen informieren sich nicht mehr über Zeitung oder Fernsehen, sondern über soziale Netzwerke. Das hat Vorteile: Die Informationen sind schnell und kostenlos. Aber es gibt auch Risiken. Algorithmen zeigen uns vor allem Beiträge, die zu unserer Meinung passen. So sehen wir oft nur eine Seite eines Themas. Außerdem verbreiten sich falsche Nachrichten im Internet besonders schnell. Medienexperten raten deshalb, immer zu prüfen, wer eine Nachricht geschrieben hat und ob auch andere Quellen darüber berichten. In vielen Schulen gibt es inzwischen Kurse, in denen Jugendliche lernen, seriöse von unseriösen Informationen zu unterscheiden.`,
  ro: `Tot mai mulți tineri nu se mai informează din ziare sau de la televizor, ci din rețelele sociale. Asta are avantaje: informațiile sunt rapide și gratuite. Dar există și riscuri. Algoritmii ne arată mai ales postări care se potrivesc cu opinia noastră. Astfel vedem adesea doar o parte a unei teme. În plus, știrile false se răspândesc deosebit de repede pe internet. De aceea experții media recomandă să verifici mereu cine a scris o știre și dacă și alte surse relatează despre ea. În multe școli există acum cursuri în care tinerii învață să deosebească informațiile serioase de cele neserioase.`,
  q: [
    ['mc', 'Wo informieren sich viele junge Menschen?', 'Unde se informează mulți tineri?', ['in sozialen Netzwerken', 'in der Zeitung', 'im Radio']],
    ['tf', 'Algorithmen zeigen uns alle Meinungen gleichermaßen.', 'Algoritmii ne arată toate opiniile în mod egal.', false],
    ['mc', 'Was raten Medienexperten?', 'Ce recomandă experții media?', ['Quellen prüfen', 'keine Nachrichten lesen', 'nur Fernsehen schauen']],
    ['tf', 'Falsche Nachrichten verbreiten sich im Internet schnell.', 'Știrile false se răspândesc repede pe internet.', true],
    ['mc', 'Was lernen Jugendliche in den Kursen?', 'Ce învață tinerii la cursuri?', ['seriöse von unseriösen Informationen zu unterscheiden', 'Programmieren', 'Zeitungen zu schreiben']],
  ],
  dict: ['Die Informationen sind schnell und kostenlos.', 'Aber es gibt auch Risiken.', 'So sehen wir oft nur eine Seite eines Themas.'] },

{ id: 't-b1-8', ch: 'k-b1-8', level: 'B1', kind: 'Brief', title: 'Reklamation',
  de: `Sehr geehrte Damen und Herren,
am 3. Oktober habe ich in Ihrem Online-Shop einen Laptop bestellt (Bestellnummer 48213). Leider bin ich mit der Lieferung nicht zufrieden. Der Laptop kam erst nach zwei Wochen an, obwohl auf Ihrer Webseite eine Lieferzeit von drei Tagen angegeben war. Außerdem funktioniert die Tastatur nicht richtig: Einige Tasten reagieren nur, wenn man sehr stark drückt. Da das Gerät noch Garantie hat, bitte ich Sie um einen kostenlosen Umtausch. Falls das nicht möglich ist, möchte ich mein Geld zurück. Ich bitte Sie, mir bis zum 25. Oktober zu antworten.
Mit freundlichen Grüßen
Ana Cebotari`,
  ro: `Stimate doamne și domni,
pe 3 octombrie am comandat un laptop din magazinul dvs. online (numărul comenzii 48213). Din păcate nu sunt mulțumită de livrare. Laptopul a sosit abia după două săptămâni, deși pe site-ul dvs. era indicat un termen de livrare de trei zile. În plus, tastatura nu funcționează corect: unele taste reacționează doar dacă apeși foarte tare. Deoarece aparatul este încă în garanție, vă rog să mi-l schimbați gratuit. Dacă nu e posibil, aș dori banii înapoi. Vă rog să-mi răspundeți până pe 25 octombrie.
Cu stimă,
Ana Cebotari`,
  q: [
    ['mc', 'Was hat Frau Cebotari bestellt?', 'Ce a comandat doamna Cebotari?', ['einen Laptop', 'ein Handy', 'einen Drucker']],
    ['mc', 'Wie lange hat die Lieferung gedauert?', 'Cât a durat livrarea?', ['zwei Wochen', 'drei Tage', 'einen Monat']],
    ['tf', 'Der Bildschirm ist kaputt.', 'Ecranul e stricat.', false],
    ['mc', 'Was möchte sie zuerst?', 'Ce vrea mai întâi?', ['einen kostenlosen Umtausch', 'einen Rabatt', 'einen Gutschein']],
    ['tf', 'Das Gerät hat keine Garantie mehr.', 'Aparatul nu mai are garanție.', false],
  ],
  dict: ['Leider bin ich mit der Lieferung nicht zufrieden.', 'Außerdem funktioniert die Tastatur nicht richtig.', 'Falls das nicht möglich ist, möchte ich mein Geld zurück.'] },

{ id: 't-b1-9', ch: 'k-b1-9', level: 'B1', kind: 'Reportage', title: 'Eine Stadt ohne Autos?',
  de: `In der Innenstadt von Pontevedra in Spanien dürfen seit über zwanzig Jahren fast keine Autos mehr fahren. Damals hatte der Bürgermeister die Idee, die Straßen wieder den Menschen zurückzugeben. Viele Geschäftsleute waren zuerst dagegen, weil sie Angst hatten, Kunden zu verlieren. Heute sind die meisten zufrieden: In der Innenstadt ist es ruhig, die Luft ist sauberer und es gibt kaum noch Unfälle. Kinder gehen allein zu Fuß zur Schule, und auf den Plätzen treffen sich Jung und Alt. Lieferwagen dürfen nur am Morgen kommen. Große Parkplätze am Stadtrand machen es Besuchern leicht, ihr Auto stehen zu lassen. Inzwischen interessieren sich Städte aus ganz Europa für dieses Modell.`,
  ro: `În centrul orașului Pontevedra din Spania, de peste douăzeci de ani aproape că nu mai au voie să circule mașini. Pe atunci primarul a avut ideea să le dea străzile înapoi oamenilor. Mulți comercianți au fost la început împotrivă, pentru că se temeau să nu piardă clienți. Astăzi majoritatea sunt mulțumiți: în centru e liniște, aerul e mai curat și aproape că nu mai sunt accidente. Copiii merg singuri pe jos la școală, iar în piețe se întâlnesc tineri și bătrâni. Furgonetele de livrare au voie să vină doar dimineața. Parcările mari de la marginea orașului le fac vizitatorilor ușor să-și lase mașina. Între timp, orașe din toată Europa se interesează de acest model.`,
  q: [
    ['mc', 'Seit wann gibt es kaum Autos in der Innenstadt?', 'De când aproape nu mai sunt mașini în centru?', ['seit über zwanzig Jahren', 'seit zwei Jahren', 'seit zehn Jahren']],
    ['tf', 'Die Geschäftsleute waren von Anfang an begeistert.', 'Comercianții au fost entuziasmați de la început.', false],
    ['mc', 'Was hat sich verbessert?', 'Ce s-a îmbunătățit?', ['Die Luft ist sauberer.', 'Die Mieten sind gesunken.', 'Es gibt mehr Parkplätze im Zentrum.']],
    ['mc', 'Wann dürfen Lieferwagen kommen?', 'Când au voie să vină furgonetele?', ['nur am Morgen', 'den ganzen Tag', 'nur am Wochenende']],
    ['tf', 'Andere europäische Städte interessieren sich für das Modell.', 'Alte orașe europene sunt interesate de model.', true],
  ],
  dict: ['Viele Geschäftsleute waren zuerst dagegen.', 'Kinder gehen allein zu Fuß zur Schule.', 'Lieferwagen dürfen nur am Morgen kommen.'] },
];
