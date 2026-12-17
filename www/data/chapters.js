// Capitole tematice (structură ca în manualele Menschen / Netzwerk neu / Schritte):
// fiecare capitol = temă + obiective + vocabular (teme din pachete) + gramatică (lecții) + fraze utile (Redemittel).
// topics: numele temelor din fișierele de vocabular (zi cu zi și IT) ale aceluiași nivel.
const P = (text) => text.trim().split('\n').map((l) => { const [de, ro] = l.split('|'); return { de: de.trim(), ro: (ro || '').trim() }; });

export default [
// ------------------------------------------------------------------ A1
{ id: 'k-a1-1', level: 'A1', title: 'Hallo! — Prezentarea', icon: '👋',
  goals: ['să saluți și să te prezinți', 'să spui de unde ești și unde locuiești', 'să pui întrebări simple'],
  topics: ['Salutări și politețe', 'Date personale', 'Verbe de bază'], lessons: ['a1-01', 'a1-02', 'a1-03', 'a1-07'],
  phrases: P(`
Guten Tag, ich heiße Maria Lopez.|Bună ziua, mă numesc Maria Lopez.
Ich komme aus Spanien.|Sunt din Spania.
Ich wohne in Frankfurt.|Locuiesc în Frankfurt.
Wie heißen Sie?|Cum vă numiți?
Woher kommst du?|De unde ești?
Freut mich!|Îmi pare bine!
Wie bitte?|Poftim? (n-am înțeles)
Können Sie das bitte wiederholen?|Puteți repeta, vă rog?
Wie schreibt man das?|Cum se scrie asta?
Ich spreche ein bisschen Deutsch.|Vorbesc puțină germană.`) },
{ id: 'k-a1-2', level: 'A1', title: 'Familie și prieteni', icon: '👨‍👩‍👧',
  goals: ['să vorbești despre familie', 'să spui vârsta', 'să folosești numerele'],
  topics: ['Persoane și familie', 'Numere și cantități'], lessons: ['a1-04', 'a1-13'],
  phrases: P(`
Das ist mein Bruder.|Acesta e fratele meu.
Ich bin verheiratet und habe zwei Kinder.|Sunt căsătorit și am doi copii.
Wie alt bist du?|Câți ani ai?
Ich bin 40 Jahre alt.|Am 40 de ani.
Hast du Geschwister?|Ai frați?
Meine Eltern wohnen in Krakau.|Părinții mei locuiesc în Cracovia.
Wie ist deine Telefonnummer?|Care e numărul tău de telefon?`) },
{ id: 'k-a1-3', level: 'A1', title: 'Acasă', icon: '🏠',
  goals: ['să descrii locuința', 'să numești obiectele', 'să spui ce nu ai (kein / nicht)'],
  topics: ['Casa și locuința', 'Culori', 'Adjective uzuale'], lessons: ['a1-05', 'a1-06', 'a1-08'],
  phrases: P(`
Die Wohnung hat drei Zimmer.|Apartamentul are trei camere.
Die Küche ist klein, aber schön.|Bucătăria e mică, dar frumoasă.
Wie viel kostet die Miete?|Cât costă chiria?
Ich suche eine Wohnung.|Caut un apartament.
Das ist kein Problem.|Nu e nicio problemă.
Die Heizung funktioniert nicht.|Încălzirea nu funcționează.`) },
{ id: 'k-a1-4', level: 'A1', title: 'Mâncare și cumpărături', icon: '🛒',
  goals: ['să cumperi alimente', 'să comanzi la restaurant', 'să întrebi de preț'],
  topics: ['Mâncare și băutură', 'Cumpărături și bani', 'Îmbrăcăminte'], lessons: ['a1-09'],
  phrases: P(`
Ich hätte gern ein Kilo Äpfel.|Aș dori un kilogram de mere.
Was kostet das?|Cât costă?
Kann ich mit Karte zahlen?|Pot plăti cu cardul?
Die Speisekarte, bitte.|Meniul, vă rog.
Ich nehme eine Suppe und ein Wasser.|Iau o supă și o apă.
Zahlen, bitte!|Nota, vă rog!
Zusammen oder getrennt?|Împreună sau separat?
Haben Sie das in Größe M?|Aveți asta în mărimea M?`) },
{ id: 'k-a1-5', level: 'A1', title: 'Ziua mea și timpul', icon: '⏰',
  goals: ['să spui ora', 'să descrii programul zilnic', 'să faci o programare'],
  topics: ['Timp: ore, zile, luni'], lessons: ['a1-14', 'a1-12', 'a1-10'],
  phrases: P(`
Wie spät ist es?|Cât e ceasul?
Es ist halb acht.|E șapte și jumătate.
Ich stehe um sechs Uhr auf.|Mă trezesc la ora șase.
Hast du am Freitag Zeit?|Ai timp vineri?
Ich möchte einen Termin machen.|Aș vrea să fac o programare.
Passt Ihnen Montag um zehn?|Vă convine luni la zece?
Am Wochenende habe ich frei.|În weekend am liber.`) },
{ id: 'k-a1-6', level: 'A1', title: 'Timp liber', icon: '⚽',
  goals: ['să vorbești despre hobby-uri', 'să spui ce poți / vrei / trebuie', 'să faci o invitație'],
  topics: ['Timp liber și hobby'], lessons: ['a1-11', 'a1-20'],
  phrases: P(`
Was machst du gern in der Freizeit?|Ce-ți place să faci în timpul liber?
Ich lese gern und fahre Fahrrad.|Îmi place să citesc și să merg cu bicicleta.
Hast du Lust auf Kino?|Ai chef de cinema?
Gute Idee!|Bună idee!
Leider kann ich nicht.|Din păcate nu pot.
Wann treffen wir uns?|Când ne întâlnim?`) },
{ id: 'k-a1-7', level: 'A1', title: 'Orașul și drumul', icon: '🚌',
  goals: ['să întrebi de drum', 'să folosești transportul', 'să dai indicații'],
  topics: ['Oraș și transport'], lessons: ['a1-15', 'a1-16', 'a1-17'],
  phrases: P(`
Entschuldigung, wo ist der Bahnhof?|Scuzați, unde e gara?
Gehen Sie geradeaus und dann links.|Mergeți drept înainte, apoi la stânga.
Wie komme ich zum Zentrum?|Cum ajung în centru?
Ist das weit?|E departe?
Eine Fahrkarte nach Berlin, bitte.|Un bilet până la Berlin, vă rog.
Von welchem Gleis fährt der Zug?|De la ce linie pleacă trenul?
Muss ich umsteigen?|Trebuie să schimb?`) },
{ id: 'k-a1-8', level: 'A1', title: 'Sănătate', icon: '🩺',
  goals: ['să spui ce te doare', 'să mergi la doctor', 'să dai sfaturi simple'],
  topics: ['Corp și sănătate'], lessons: ['a1-18'],
  phrases: P(`
Mir geht es nicht gut.|Nu mă simt bine.
Ich habe Kopfschmerzen.|Mă doare capul.
Mein Bauch tut weh.|Mă doare burta.
Ich brauche einen Termin beim Arzt.|Am nevoie de o programare la doctor.
Gute Besserung!|Însănătoșire grabnică!
Ich bin heute krank.|Azi sunt bolnav.`) },
{ id: 'k-a1-9', level: 'A1', title: 'Muncă și IT', icon: '💻',
  goals: ['să spui ce lucrezi', 'să povestești ce ai făcut (Perfekt)', 'vocabular IT de bază'],
  topics: ['Muncă și școală', 'Cuvinte de legătură', 'Calculator și hardware', 'Software și fișiere', 'Verbe IT', 'Internet și comunicare', 'Securitate și acces', 'Baze de date și servere', 'La birou IT'],
  lessons: ['a1-19'],
  phrases: P(`
Was sind Sie von Beruf?|Ce profesie aveți?
Ich arbeite als Softwareentwickler.|Lucrez ca dezvoltator de software.
Ich arbeite bei einer IT-Firma.|Lucrez la o firmă de IT.
Der Server funktioniert nicht.|Serverul nu funcționează.
Ich habe das Passwort vergessen.|Am uitat parola.
Kannst du mir helfen?|Mă poți ajuta?
Ich schicke dir die Datei per E-Mail.|Îți trimit fișierul pe e-mail.`) },
// ------------------------------------------------------------------ A2
{ id: 'k-a2-1', level: 'A2', title: 'Biografie și experiențe', icon: '📖',
  goals: ['să povestești despre trecut', 'să spui date și evenimente', 'să vorbești despre școală și studii'],
  topics: ['Educație și învățare', 'Relații și sentimente'], lessons: ['a2-01', 'a2-21', 'a2-17'],
  phrases: P(`
Ich bin 1990 in Porto geboren.|M-am născut în 1990 în Porto.
Als Kind habe ich viel Fußball gespielt.|Copil fiind, jucam mult fotbal.
Nach der Schule habe ich Informatik studiert.|După școală am studiat informatica.
Das war eine tolle Zeit.|A fost o perioadă grozavă.
Ich erinnere mich gut daran.|Îmi amintesc bine.
Seit 2024 wohne ich in Stuttgart.|Din 2024 locuiesc în Stuttgart.`) },
{ id: 'k-a2-2', level: 'A2', title: 'Locuință și vecini', icon: '🛋️',
  goals: ['să descrii unde e ceva', 'să rezolvi probleme în locuință', 'să vorbești cu vecinii'],
  topics: ['Locuință și gospodărie'], lessons: ['a2-03', 'a2-04'],
  phrases: P(`
Der Schlüssel liegt auf dem Tisch.|Cheia e pe masă.
Wohin soll ich das Sofa stellen?|Unde să pun canapeaua?
Die Dusche ist kaputt. Können Sie sie reparieren?|Dușul e stricat. Îl puteți repara?
Entschuldigung, die Musik ist zu laut.|Scuzați, muzica e prea tare.
Sind die Nebenkosten inklusive?|Utilitățile sunt incluse?
Wann kann ich die Wohnung besichtigen?|Când pot vedea apartamentul?`) },
{ id: 'k-a2-3', level: 'A2', title: 'Sănătate și corp', icon: '💊',
  goals: ['să descrii simptome', 'să vorbești la telefon cu cabinetul', 'să ceri politicos'],
  topics: ['Sănătate și corp'], lessons: ['a2-05', 'a2-12'],
  phrases: P(`
Ich fühle mich seit gestern schlecht.|Mă simt rău de ieri.
Ich habe Fieber und Husten.|Am febră și tușesc.
Könnte ich heute noch einen Termin bekommen?|Aș putea primi încă azi o programare?
Ich brauche eine Krankmeldung.|Am nevoie de concediu medical.
Wie oft soll ich die Tabletten nehmen?|Cât de des să iau pastilele?
Du solltest dich ausruhen.|Ar trebui să te odihnești.`) },
{ id: 'k-a2-4', level: 'A2', title: 'Cumpărături și mâncare', icon: '🍲',
  goals: ['să descrii lucruri (adjective)', 'să compari produse', 'să reclami o problemă'],
  topics: ['Mâncare, gătit, restaurant', 'Cumpărături și servicii'], lessons: ['a2-06', 'a2-07', 'a2-08'],
  phrases: P(`
Ich suche eine warme Jacke.|Caut o geacă groasă.
Haben Sie die Hose eine Nummer größer?|Aveți pantalonii cu o mărime mai mare?
Das ist mir zu teuer.|E prea scump pentru mine.
Was können Sie empfehlen?|Ce ne recomandați?
Das Essen war sehr lecker.|Mâncarea a fost foarte gustoasă.
Ich möchte das umtauschen.|Aș vrea să schimb asta.
Die Suppe ist leider kalt.|Din păcate, supa e rece.`) },
{ id: 'k-a2-5', level: 'A2', title: 'Călătorii și transport', icon: '✈️',
  goals: ['să rezervi un hotel', 'să te descurci în călătorie', 'să vorbești despre vreme'],
  topics: ['Călătorii și vacanță', 'Transport și mașină', 'Natură și vreme'], lessons: ['a2-10', 'a2-16'],
  phrases: P(`
Ich möchte ein Doppelzimmer für drei Nächte reservieren.|Aș vrea să rezerv o cameră dublă pentru trei nopți.
Ist das Frühstück inklusive?|Micul dejun e inclus?
Der Zug hat Verspätung.|Trenul are întârziere.
Ich habe meinen Anschluss verpasst.|Am pierdut legătura.
Wie wird das Wetter morgen?|Cum va fi vremea mâine?
Können Sie mir sagen, wo die Haltestelle ist?|Îmi puteți spune unde e stația?`) },
{ id: 'k-a2-6', level: 'A2', title: 'Muncă și carieră', icon: '💼',
  goals: ['să vorbești despre job și sarcini', 'să motivezi (weil / dass)', 'vocabular IT de bază'],
  topics: ['Muncă și carieră', 'Baze de date', 'Sisteme și infrastructură', 'Incidente și suport', 'Comunicare la birou IT'],
  lessons: ['a2-09', 'a2-02', 'a2-20'],
  phrases: P(`
Ich bin für die Datenbanken zuständig.|Răspund de bazele de date.
Ich arbeite seit zehn Jahren in der IT.|Lucrez de zece ani în IT.
Ich habe heute viel zu tun.|Am mult de lucru azi.
Der Server ist ausgefallen, weil die Festplatte voll war.|Serverul a căzut pentru că discul era plin.
Ich gebe dir Bescheid, wenn ich fertig bin.|Te anunț când termin.
Können wir das morgen besprechen?|Putem discuta asta mâine?`) },
{ id: 'k-a2-7', level: 'A2', title: 'Comunicare și media', icon: '📱',
  goals: ['să-ți spui părerea simplu', 'să vorbești la telefon', 'să explici și să rogi'],
  topics: ['Comunicare și media'], lessons: ['a2-13', 'a2-15', 'a2-18'],
  phrases: P(`
Ich bin der Meinung, dass …|Sunt de părere că …
Kann ich bitte mit Frau Weber sprechen?|Pot vorbi, vă rog, cu doamna Weber?
Ich rufe wegen der Rechnung an.|Sun în legătură cu factura.
Können Sie mir das bitte erklären?|Îmi puteți explica asta, vă rog?
Ich warte auf Ihre Antwort.|Aștept răspunsul dumneavoastră.
Vergiss nicht, mich anzurufen!|Nu uita să mă suni!`) },
{ id: 'k-a2-8', level: 'A2', title: 'Bani, bancă și oficii', icon: '🏦',
  goals: ['să deschizi un cont', 'să completezi formulare', 'să te descurci la autorități'],
  topics: ['Bani, bancă și oficii'], lessons: ['a2-14', 'a2-19'],
  phrases: P(`
Ich möchte ein Konto eröffnen.|Aș vrea să deschid un cont.
Welche Unterlagen brauche ich?|De ce acte am nevoie?
Wo muss ich unterschreiben?|Unde trebuie să semnez?
Ich muss meine Wohnung anmelden.|Trebuie să-mi declar domiciliul.
Bis wann ist die Frist?|Până când e termenul?
Wie hoch ist die Gebühr?|Cât e taxa?`) },
{ id: 'k-a2-9', level: 'A2', title: 'Timp liber și cultură', icon: '🎭',
  goals: ['să faci planuri', 'să argumentezi simplu (deshalb, trotzdem)', 'să vorbești despre evenimente'],
  topics: ['Timp liber și cultură', 'Verbe A2 frecvente', 'Adjective și adverbe A2'], lessons: ['a2-11'],
  phrases: P(`
Was hast du am Wochenende vor?|Ce planuri ai pentru weekend?
Ich gehe heute Abend ins Konzert.|Diseară merg la concert.
Es regnet, trotzdem gehen wir spazieren.|Plouă, totuși ne plimbăm.
Ich habe keine Zeit, deshalb komme ich nicht.|N-am timp, de aceea nu vin.
Das klingt spannend!|Sună interesant!
Wie war das Konzert?|Cum a fost concertul?`) },
// ------------------------------------------------------------------ B1
{ id: 'k-b1-1', level: 'B1', title: 'Povești și amintiri', icon: '🕰️',
  goals: ['să povestești în scris (Präteritum)', 'să ordonezi evenimente în trecut', 'să exprimi sentimente'],
  topics: ['Sentimente și relații', 'Povești și amintiri'], lessons: ['b1-01', 'b1-02'],
  phrases: P(`
Damals wohnte ich noch bei meinen Eltern.|Pe atunci încă locuiam cu părinții.
Plötzlich passierte etwas Unerwartetes.|Deodată s-a întâmplat ceva neașteptat.
Nachdem ich das gemerkt hatte, rief ich sofort an.|După ce am observat asta, am sunat imediat.
Ich werde diesen Tag nie vergessen.|Nu voi uita niciodată ziua asta.
Das hat mich sehr beeindruckt.|Asta m-a impresionat foarte mult.`) },
{ id: 'k-b1-2', level: 'B1', title: 'Lumea muncii', icon: '🏢',
  goals: ['să scrii e-mailuri formale', 'să vorbești la interviu', 'să negociezi condiții'],
  topics: ['Muncă și companie', 'Comunicare profesională', 'Candidatură și interviu'], lessons: ['b1-19', 'b1-12', 'b1-13'],
  phrases: P(`
Ich interessiere mich für die ausgeschriebene Stelle.|Mă interesează postul anunțat.
Zu meinen Stärken gehört die Teamfähigkeit.|Printre punctele mele forte e lucrul în echipă.
Ich verfüge über zehn Jahre Berufserfahrung.|Am zece ani de experiență profesională.
Wie sieht ein typischer Arbeitstag aus?|Cum arată o zi tipică de lucru?
Ich würde gern über das Gehalt sprechen.|Aș vrea să discutăm despre salariu.
Für Rückfragen stehe ich Ihnen gern zur Verfügung.|Pentru întrebări vă stau cu plăcere la dispoziție.`) },
{ id: 'k-b1-3', level: 'B1', title: 'Tehnică și procese', icon: '⚙️',
  goals: ['să descrii procese (pasiv)', 'să explici o procedură tehnică', 'vocabular IT B1'],
  topics: ['Tehnică și internet', 'Arhitectură și baze de date', 'Procese și management IT', 'Securitate și conformitate'],
  lessons: ['b1-03', 'b1-04'],
  phrases: P(`
Zuerst wird ein Backup erstellt.|Mai întâi se face un backup.
Danach wird das Update eingespielt.|Apoi se aplică actualizarea.
Das System wurde erfolgreich migriert.|Sistemul a fost migrat cu succes.
Die Ursache muss noch analysiert werden.|Cauza trebuie încă analizată.
Wir halten Sie auf dem Laufenden.|Vă ținem la curent.`) },
{ id: 'k-b1-4', level: 'B1', title: 'Oameni și viața de zi cu zi', icon: '🤝',
  goals: ['să descrii persoane și lucruri (propoziții relative)', 'să vorbești despre obiceiuri', 'să rezolvi conflicte'],
  topics: ['Viața cotidiană'], lessons: ['b1-05', 'b1-06'],
  phrases: P(`
Das ist der Kollege, mit dem ich das Projekt mache.|E colegul cu care fac proiectul.
Ich kenne jemanden, der dir helfen kann.|Cunosc pe cineva care te poate ajuta.
Lass uns einen Kompromiss finden.|Hai să găsim un compromis.
Ich verstehe deinen Standpunkt.|Îți înțeleg punctul de vedere.
Das ist alles, was ich weiß.|Asta e tot ce știu.`) },
{ id: 'k-b1-5', level: 'B1', title: 'Formare și planuri', icon: '🎓',
  goals: ['să vorbești despre scopuri (um … zu, damit)', 'să exprimi regrete (hätte … sollen)', 'formare și cursuri'],
  topics: ['Educație și formare'], lessons: ['b1-07', 'b1-09'],
  phrases: P(`
Ich mache den Kurs, um meine Chancen zu verbessern.|Fac cursul ca să-mi îmbunătățesc șansele.
Ich lerne Deutsch, damit ich in Deutschland arbeiten kann.|Învăț germana ca să pot lucra în Germania.
Wenn ich mehr Zeit gehabt hätte, hätte ich mehr gelernt.|Dacă aș fi avut mai mult timp, aș fi învățat mai mult.
Ich habe vor, eine Zertifizierung zu machen.|Am de gând să fac o certificare.
Mein Ziel ist es, B2 zu erreichen.|Scopul meu e să ating B2.`) },
{ id: 'k-b1-6', level: 'B1', title: 'Sănătate și echilibru', icon: '🧘',
  goals: ['să vorbești despre stil de viață', 'să legi acțiuni în timp (bevor, nachdem, während)', 'să dai sfaturi'],
  topics: ['Sănătate și viață'], lessons: ['b1-08', 'b1-15'],
  phrases: P(`
Ich versuche, mich gesünder zu ernähren.|Încerc să mă hrănesc mai sănătos.
Bevor ich zur Arbeit gehe, jogge ich.|Înainte să merg la muncă, alerg.
Während ich arbeite, mache ich regelmäßig Pausen.|În timp ce lucrez, fac pauze regulat.
Ich lasse mich beim Arzt untersuchen.|Merg la control la doctor.
Stress kann krank machen.|Stresul te poate îmbolnăvi.`) },
{ id: 'k-b1-7', level: 'B1', title: 'Societate și media', icon: '📰',
  goals: ['să-ți exprimi și argumentezi opinia', 'să redai ce a spus altcineva', 'să compari pro și contra'],
  topics: ['Societate și media', 'Comunicare și limbă'], lessons: ['b1-16', 'b1-20', 'b1-10'],
  phrases: P(`
Meiner Meinung nach hat das mehr Vorteile als Nachteile.|După părerea mea, are mai multe avantaje decât dezavantaje.
Einerseits …, andererseits …|Pe de o parte …, pe de altă parte …
Laut einer Studie …|Conform unui studiu …
Das sehe ich ganz anders.|Văd lucrurile cu totul altfel.
Da muss ich dir recht geben.|Aici trebuie să-ți dau dreptate.
Zusammenfassend kann man sagen, dass …|În concluzie, se poate spune că …`) },
{ id: 'k-b1-8', level: 'B1', title: 'Bani și administrație', icon: '📑',
  goals: ['să te descurci cu contracte și facturi', 'să faci o reclamație', 'să înțelegi scrisori oficiale'],
  topics: ['Bani, contracte, administrație', 'Consum și servicii'], lessons: ['b1-11', 'b1-14'],
  phrases: P(`
Ich möchte mich über die Rechnung beschweren.|Aș vrea să fac o reclamație în legătură cu factura.
Wegen eines Fehlers wurde der Betrag doppelt abgebucht.|Din cauza unei erori, suma a fost retrasă de două ori.
Ich bitte um eine schriftliche Bestätigung.|Vă rog o confirmare în scris.
Ich möchte den Vertrag fristgerecht kündigen.|Aș vrea să reziliez contractul în termen.
Bitte überweisen Sie den Betrag auf mein Konto.|Vă rog transferați suma în contul meu.`) },
{ id: 'k-b1-9', level: 'B1', title: 'Oraș, natură și mediu', icon: '🌍',
  goals: ['să vorbești despre mediu și climă', 'să descrii orașul și cartierul', 'să folosești particule în conversație'],
  topics: ['Locuință, oraș, mediu', 'Natură și climă', 'Călătorii și mobilitate', 'Cultură și timp liber', 'Verbe B1', 'Adjective și conectori B1'],
  lessons: ['b1-17', 'b1-18'],
  phrases: P(`
Ich wohne in einem ruhigen Stadtteil.|Locuiesc într-un cartier liniștit.
Wir trennen den Müll und sparen Energie.|Separăm gunoiul și economisim energie.
Was kann jeder für die Umwelt tun?|Ce poate face fiecare pentru mediu?
Das ist halt so.|Așa stau lucrurile.
Komm doch mal vorbei!|Mai treci pe la noi!`) },
// ------------------------------------------------------------------ B2
{ id: 'k-b2-1', level: 'B2', title: 'Lumea muncii modernă', icon: '🧑‍💻',
  goals: ['să discuți despre carieră și schimbări la locul de muncă', 'să scrii în stil formal (nominalizare)', 'să folosești expresii verbale fixe'],
  topics: ['Muncă și carieră B2'], lessons: ['b2-05', 'b2-06'],
  phrases: P(`
Ich verfüge über umfangreiche Erfahrung im Bereich Datenbanken.|Am o experiență vastă în domeniul bazelor de date.
Die Arbeitsbedingungen haben sich deutlich verbessert.|Condițiile de muncă s-au îmbunătățit considerabil.
Wir sollten eine Entscheidung treffen.|Ar trebui să luăm o decizie.
Die Firma stellt uns die nötigen Ressourcen zur Verfügung.|Firma ne pune la dispoziție resursele necesare.
Die Work-Life-Balance spielt eine große Rolle.|Echilibrul muncă-viață joacă un rol important.
Ich strebe eine Führungsposition an.|Aspir la o poziție de conducere.`) },
{ id: 'k-b2-2', level: 'B2', title: 'Comunicare și argumentare', icon: '🗣️',
  goals: ['să participi la o discuție și să negociezi', 'să structurezi un text cu conectori', 'să exprimi concesie și opoziție'],
  topics: ['Comunicare și argumentare'], lessons: ['b2-16', 'b2-08', 'b2-14'],
  phrases: P(`
Dafür spricht, dass …|În favoarea acestui lucru vorbește faptul că …
Dagegen lässt sich einwenden, dass …|Împotriva acestui lucru se poate obiecta că …
Da habe ich gewisse Bedenken.|Aici am anumite rezerve.
Könnten wir uns darauf einigen, dass …?|Am putea cădea de acord că …?
Ich verstehe Ihren Standpunkt, allerdings …|Vă înțeleg punctul de vedere, totuși …
Lassen Sie mich das kurz zusammenfassen.|Permiteți-mi să rezum pe scurt.`) },
{ id: 'k-b2-3', level: 'B2', title: 'Economie și finanțe', icon: '📈',
  goals: ['să vorbești despre economie, firme și consum', 'să folosești prepoziții formale cu genitiv', 'alternative la pasiv'],
  topics: ['Economie și finanțe'], lessons: ['b2-09', 'b2-03'],
  phrases: P(`
Aufgrund der hohen Inflation steigen die Preise.|Din cauza inflației ridicate, prețurile cresc.
Angesichts der Kosten müssen wir sparen.|Având în vedere costurile, trebuie să economisim.
Der Umsatz ist im Vergleich zum Vorjahr gestiegen.|Cifra de afaceri a crescut față de anul trecut.
Das lässt sich nicht so einfach lösen.|Asta nu se poate rezolva atât de simplu.
Die Investition hat sich gelohnt.|Investiția a meritat.`) },
{ id: 'k-b2-4', level: 'B2', title: 'Știință și tehnologie', icon: '🔬',
  goals: ['să descrii procese tehnice în stil formal', 'să înțelegi atribute extinse', 'vocabular IT avansat: cloud, DevOps, securitate'],
  topics: ['Știință și tehnologie', 'Arhitectură și cloud', 'DevOps și automatizare', 'Securitate avansată', 'Management IT'],
  lessons: ['b2-04', 'b2-12'],
  phrases: P(`
Die von uns entwickelte Lösung ist skalierbar.|Soluția dezvoltată de noi e scalabilă.
Die Daten werden verschlüsselt übertragen.|Datele sunt transmise criptat.
Das System scheint überlastet zu sein.|Sistemul pare supraîncărcat.
Wir haben die Ursache anhand der Protokolle ermittelt.|Am stabilit cauza pe baza log-urilor.
Die Infrastruktur wird vollständig automatisiert.|Infrastructura e complet automatizată.`) },
{ id: 'k-b2-5', level: 'B2', title: 'Societate și politică', icon: '🏛️',
  goals: ['să redai afirmațiile altora (vorbire indirectă)', 'să exprimi presupuneri și zvonuri', 'să discuți teme sociale'],
  topics: ['Societate și politică'], lessons: ['b2-02', 'b2-11'],
  phrases: P(`
Laut Medienberichten soll die Regierung neue Gesetze planen.|Potrivit presei, guvernul ar plănui legi noi.
Der Minister sagte, man werde das Problem lösen.|Ministrul a spus că problema va fi rezolvată.
Das dürfte viele Menschen betreffen.|Asta probabil îi va afecta pe mulți oameni.
Es ist umstritten, ob diese Maßnahme wirkt.|E controversat dacă măsura funcționează.
Die Gesellschaft steht vor großen Herausforderungen.|Societatea se confruntă cu mari provocări.`) },
{ id: 'k-b2-6', level: 'B2', title: 'Mediu și sustenabilitate', icon: '♻️',
  goals: ['să discuți despre climă și energie', 'să exprimi mod, consecință și condiție', 'să compari cu nuanțe'],
  topics: ['Mediu și sustenabilitate'], lessons: ['b2-07', 'b2-15'],
  phrases: P(`
Man kann Energie sparen, indem man …|Poți economisi energie prin faptul că …
Der Klimawandel wird immer spürbarer.|Schimbările climatice se simt tot mai tare.
Je mehr wir recyceln, desto weniger Müll entsteht.|Cu cât reciclăm mai mult, cu atât apare mai puțin gunoi.
Sofern alle mitmachen, lässt sich viel erreichen.|Dacă participă toți, se poate realiza mult.
Das ist einer der wichtigsten Aspekte.|E unul dintre cele mai importante aspecte.`) },
{ id: 'k-b2-7', level: 'B2', title: 'Sănătate și psihologie', icon: '🧠',
  goals: ['să vorbești despre stres, sănătate mintală și prevenție', 'adjective și substantive cu prepoziție', 'să dai sfaturi nuanțate'],
  topics: ['Sănătate și psihologie'], lessons: ['b2-10'],
  phrases: P(`
Ich bin mit meiner Work-Life-Balance nicht zufrieden.|Nu sunt mulțumit de echilibrul meu muncă-viață.
Stress hat einen großen Einfluss auf die Gesundheit.|Stresul are o mare influență asupra sănătății.
Es wäre sinnvoll, regelmäßig Pausen zu machen.|Ar fi util să faci pauze regulat.
Er leidet unter Schlafstörungen.|Suferă de tulburări de somn.
Prävention ist besser als Behandlung.|Prevenția e mai bună decât tratamentul.`) },
{ id: 'k-b2-8', level: 'B2', title: 'Educație și cercetare', icon: '🎓',
  goals: ['să vorbești despre formare continuă și studii', 'propoziții relative cu wer/was/dessen', 'trimiteri coerente în text'],
  topics: ['Educație și cercetare'], lessons: ['b2-13', 'b2-19'],
  phrases: P(`
Wer sich weiterbildet, hat bessere Chancen.|Cine se perfecționează are șanse mai bune.
Lebenslanges Lernen ist heute unverzichtbar.|Învățarea pe tot parcursul vieții e indispensabilă azi.
Die Studie, deren Ergebnisse überraschen, wurde veröffentlicht.|Studiul, ale cărui rezultate surprind, a fost publicat.
Dabei hat sich gezeigt, dass …|Cu această ocazie s-a dovedit că …
Ich habe mich für eine Zertifizierung entschieden.|M-am decis pentru o certificare.`) },
{ id: 'k-b2-9', level: 'B2', title: 'Media și cultură', icon: '🎬',
  goals: ['să discuți despre media, artă și cultură', 'comparații ireale (als ob)', 'să eviți capcanele de vocabular'],
  topics: ['Media și cultură'], lessons: ['b2-01', 'b2-20'],
  phrases: P(`
Der Film hat mich tief beeindruckt.|Filmul m-a impresionat profund.
Es wirkt, als ob die Medien übertreiben würden.|Pare că media ar exagera.
Ich finde es bedenklich, dass …|Mi se pare îngrijorător că …
Die Ausstellung ist absolut sehenswert.|Expoziția merită neapărat văzută.
Soziale Medien beeinflussen unsere Meinung.|Rețelele sociale ne influențează părerea.`) },
{ id: 'k-b2-10', level: 'B2', title: 'Drept, administrație și scriere formală', icon: '⚖️',
  goals: ['să scrii reclamații și scrisori oficiale', 'să înțelegi documente juridice simple', 'verbe cu prefixe și sensuri'],
  topics: ['Drept și administrație', 'Verbe B2', 'Adjective și conectori B2'], lessons: ['b2-17', 'b2-18'],
  phrases: P(`
Ich wende mich an Sie, weil …|Mă adresez dumneavoastră deoarece …
Bezug nehmend auf Ihr Schreiben vom 3. Mai …|Cu referire la scrisoarea dumneavoastră din 3 mai …
Ich lege hiermit Widerspruch ein.|Prin prezenta depun contestație.
Gemäß Paragraf 5 des Vertrags …|Conform paragrafului 5 din contract …
Ich bitte um eine schriftliche Stellungnahme.|Vă rog să vă exprimați poziția în scris.`) },
// ---------------- C1 (doar vocabular + fraze utile)
{ id: 'k-c1-1', level: 'C1', title: 'Muncă, conducere și negociere', icon: '💼',
  goals: ['să vorbești despre stiluri de conducere și cultura organizațională', 'să negociezi condiții de lucru', 'vocabularul pieței muncii'],
  topics: ['Muncă și management C1'], lessons: ['c1-01'],
  phrases: P(`
Ich möchte zu bedenken geben, dass …|Aș vrea să atrag atenția că …
Lassen Sie uns zunächst die Rahmenbedingungen klären.|Să clarificăm mai întâi condițiile-cadru.
Ich wäre unter der Voraussetzung einverstanden, dass …|Aș fi de acord cu condiția ca …
Das kommt für uns nicht in Frage.|Asta nu intră în discuție pentru noi.
Können wir uns auf einen Kompromiss einigen?|Putem cădea de acord asupra unui compromis?`) },
{ id: 'k-c1-2', level: 'C1', title: 'Știință și cercetare', icon: '🔬',
  goals: ['să prezinți rezultatele unui studiu', 'să discuți metode și limite', 'vocabular academic'],
  topics: ['Știință și cercetare C1'], lessons: ['c1-02'],
  phrases: P(`
Die Studie kommt zu dem Ergebnis, dass …|Studiul ajunge la concluzia că …
Aus den Daten lässt sich ableiten, dass …|Din date se poate deduce că …
Es ist allerdings fraglich, ob …|E însă discutabil dacă …
Dies deutet darauf hin, dass …|Acest lucru indică faptul că …
Weitere Untersuchungen sind erforderlich.|Sunt necesare cercetări suplimentare.`) },
{ id: 'k-c1-3', level: 'C1', title: 'Societate și schimbare', icon: '🏙️',
  goals: ['să discuți schimbările sociale', 'să argumentezi despre egalitate și participare', 'să exprimi poziții nuanțate'],
  topics: ['Societate și schimbare C1'], lessons: ['c1-03'],
  phrases: P(`
Einerseits …, andererseits darf man nicht vergessen, dass …|Pe de o parte …, pe de altă parte nu trebuie uitat că …
Man muss hier differenzieren.|Aici trebuie făcute distincții.
Das greift meiner Ansicht nach zu kurz.|După părerea mea, asta e prea simplist.
Es ist nicht von der Hand zu weisen, dass …|Nu se poate nega că …
Unterm Strich lässt sich sagen, dass …|În final se poate spune că …`) },
{ id: 'k-c1-4', level: 'C1', title: 'Economie globală', icon: '🌍',
  goals: ['să înțelegi știri economice', 'să discuți comerțul internațional', 'vocabularul companiilor și finanțelor'],
  topics: ['Economie globală C1'], lessons: ['c1-04'],
  phrases: P(`
Die Zahlen sprechen eine deutliche Sprache.|Cifrele vorbesc de la sine.
Die Entwicklung ist auf mehrere Faktoren zurückzuführen.|Evoluția se datorează mai multor factori.
Im Vergleich zum Vorjahr ist der Umsatz gestiegen.|Față de anul trecut, cifra de afaceri a crescut.
Es bleibt abzuwarten, wie sich der Markt entwickelt.|Rămâne de văzut cum va evolua piața.
Langfristig dürfte sich das auszahlen.|Pe termen lung, probabil că va merita.`) },
{ id: 'k-c1-5', level: 'C1', title: 'Limbă, retorică și media', icon: '🎙️',
  goals: ['să analizezi stilul și registrul unui text', 'să dezbați civilizat', 'să evaluezi critic sursele media'],
  topics: ['Limbă, comunicare și media C1'], lessons: ['c1-05'],
  phrases: P(`
Wenn ich Sie richtig verstanden habe, meinen Sie …|Dacă v-am înțeles bine, vreți să spuneți …
Darf ich hier kurz einhaken?|Pot să intervin puțin aici?
Das sehe ich grundlegend anders.|Văd lucrurile cu totul altfel.
Da muss ich Ihnen widersprechen.|Aici trebuie să vă contrazic.
Lassen Sie mich das an einem Beispiel verdeutlichen.|Permiteți-mi să ilustrez asta printr-un exemplu.`) },
{ id: 'k-c1-6', level: 'C1', title: 'Psihologie și sănătate', icon: '🧠',
  goals: ['să discuți despre sănătatea mintală fără tabuuri', 'să înțelegi texte despre sistemul de sănătate', 'să argumentezi în dezbateri etice medicale'],
  topics: ['Psihologie și sănătate C1'], lessons: ['c1-06'],
  phrases: P(`
Es ist wissenschaftlich belegt, dass …|E dovedit științific că …
Das lässt sich nicht pauschal beantworten.|La asta nu se poate răspunde în general.
Hier spielen mehrere Faktoren zusammen.|Aici intervin mai mulți factori.
Man sollte das nicht verharmlosen.|N-ar trebui minimalizat.
Entscheidend ist, wie früh man Hilfe sucht.|Decisiv e cât de devreme ceri ajutor.`) },
{ id: 'k-c1-7', level: 'C1', title: 'Mediu și viitor', icon: '🌍',
  goals: ['să discuți scenarii de viitor', 'să înțelegi rapoarte despre climă și energie', 'să compari soluții ecologice'],
  topics: ['Mediu și viitor C1'], lessons: ['c1-07'],
  phrases: P(`
Wenn wir so weitermachen wie bisher, …|Dacă o ținem tot așa ca până acum, …
Langfristig führt kein Weg daran vorbei.|Pe termen lung nu există altă cale.
Das ist leichter gesagt als getan.|E mai ușor de zis decât de făcut.
Die Kosten des Nichthandelns sind höher.|Costurile inacțiunii sunt mai mari.
Es kommt auf jeden Einzelnen an.|Contează fiecare dintre noi.`) },
{ id: 'k-c1-8', level: 'C1', title: 'Drept, politică și etică', icon: '⚖️',
  goals: ['să înțelegi știri politice și juridice', 'să argumentezi pe teme etice', 'să descrii sistemul politic din țările germanofone'],
  topics: ['Drept, politică și etică C1'], lessons: ['c1-08'],
  phrases: P(`
Aus rechtlicher Sicht ist das problematisch.|Din punct de vedere juridic, asta e problematic.
Das ist eine Frage der Abwägung.|E o chestiune de cântărire.
Man muss zwischen … und … unterscheiden.|Trebuie făcută distincția între … și …
Darüber lässt sich trefflich streiten.|Despre asta se poate discuta mult.
Letztlich geht es um die Frage, ob …|În cele din urmă e vorba de întrebarea dacă …`) },
{ id: 'k-c1-9', level: 'C1', title: 'IT la nivel C1', icon: '🛡️',
  goals: ['să explici arhitecturi și planuri de continuitate', 'să discuți conformitatea (GDPR) și securitatea', 'să scrii o analiză post-incident'],
  topics: ['IT C1: arhitectură și operare'], lessons: ['c1-09'],
  phrases: P(`
Nach aktuellem Kenntnisstand …|Conform informațiilor actuale …
Die Ursache konnte eingegrenzt werden.|Cauza a putut fi delimitată.
Als Sofortmaßnahme haben wir …|Ca măsură imediată am …
Um ein erneutes Auftreten zu verhindern, …|Pentru a preveni reapariția, …
Das Risiko schätzen wir als gering ein.|Estimăm riscul ca fiind scăzut.`) },
{ id: 'k-c1-10', level: 'C1', title: 'Verbe, construcții și conectori', icon: '🔗',
  goals: ['să folosești construcții verb-substantiv (in Frage stellen)', 'să legi ideile cu conectori formali', 'să scrii texte argumentative fluente'],
  topics: ['Verbe și construcții C1', 'Conectori C1'], lessons: ['c1-10'],
  phrases: P(`
Zunächst möchte ich darauf eingehen, …|Mai întâi aș vrea să abordez …
Hinzu kommt, dass …|La aceasta se adaugă faptul că …
Daraus lässt sich schließen, dass …|De aici se poate trage concluzia că …
Nicht zuletzt sollte man bedenken, dass …|Nu în ultimul rând trebuie avut în vedere că …
Alles in allem überwiegen die Vorteile.|Per total, avantajele predomină.`) },
{ id: 'k-c1-11', level: 'C1', title: 'Cultură, literatură și artă', icon: '🎭',
  goals: ['să vorbești despre cărți, filme și spectacole', 'să scrii o recenzie', 'să interpretezi un text literar'],
  topics: ['Cultură și artă C1'], lessons: ['c1-11'],
  phrases: P(`
Was mich besonders beeindruckt hat, war …|Ce m-a impresionat în mod deosebit a fost …
Die Inszenierung wirkt auf mich etwas überladen.|Montarea mi se pare puțin încărcată.
Der Roman lässt sich auf verschiedene Weise deuten.|Romanul poate fi interpretat în diverse feluri.
Es lohnt sich, das Buch ein zweites Mal zu lesen.|Merită să citești cartea a doua oară.
Alles in allem kann ich den Film nur empfehlen.|Per total, nu pot decât să recomand filmul.`) },
{ id: 'k-c1-12', level: 'C1', title: 'Istorie și memorie', icon: '🏛️',
  goals: ['să povestești evenimente istorice', 'să discuți despre cultura memoriei', 'să înțelegi texte despre istoria Germaniei și Austriei'],
  topics: ['Istorie și memorie C1'], lessons: ['c1-12'],
  phrases: P(`
Damals ahnte noch niemand, dass …|Pe atunci nimeni nu bănuia că …
Dieses Ereignis hat das Land nachhaltig geprägt.|Acest eveniment a marcat durabil țara.
Aus heutiger Sicht ist das kaum vorstellbar.|Din perspectiva de azi, asta e greu de imaginat.
Man darf die Geschichte nicht vergessen.|Nu trebuie să uităm istoria.
Die Folgen sind bis heute spürbar.|Consecințele se simt și astăzi.`) },
{ id: 'k-c1-13', level: 'C1', title: 'Educație și învățare', icon: '🎓',
  goals: ['să compari sisteme de învățământ', 'să discuți despre reforme educaționale', 'să descrii parcursul tău educațional'],
  topics: ['Educație și învățare C1'], lessons: ['c1-13'],
  phrases: P(`
Im Vergleich zu anderen Ländern …|În comparație cu alte țări …
Das hängt stark vom Elternhaus ab.|Asta depinde mult de familie.
Eine Reform ist längst überfällig.|O reformă e de mult necesară.
Studien zeigen eindeutig, dass …|Studiile arată clar că …
Lernen hört nach der Schule nicht auf.|Învățatul nu se oprește după școală.`) },
{ id: 'k-c1-14', level: 'C1', title: 'Expresii idiomatice', icon: '🐷',
  goals: ['să înțelegi expresiile idiomatice frecvente', 'să le folosești natural în conversație', 'să nu le traduci cuvânt cu cuvânt'],
  topics: ['Expresii idiomatice C1'], lessons: ['c1-14'],
  phrases: P(`
Wie sagt man so schön: …|Cum se spune frumos: …
Das ist nicht wörtlich gemeint.|Nu e spus la propriu.
Im übertragenen Sinne bedeutet das …|În sens figurat înseamnă …
Auf Rumänisch würde man sagen …|În română s-ar spune …
Das ist eine typisch österreichische Redewendung.|E o expresie tipic austriacă.`) },
{ id: 'k-c1-15', level: 'C1', title: 'IT C1: date, IA și management', icon: '🤖',
  goals: ['să discuți arhitecturi de date și performanță', 'să argumentezi despre IA și datele de antrenare', 'să scrii o evaluare tehnică pentru management'],
  topics: ['IT C1: date, IA și management'], lessons: ['c1-15'],
  phrases: P(`
Aus technischer Sicht spricht vieles dafür, …|Din punct de vedere tehnic, multe pledează pentru …
Der Engpass liegt eindeutig bei …|Blocajul e clar la …
Kurzfristig ist das die günstigere Lösung, langfristig aber …|Pe termen scurt e soluția mai ieftină, dar pe termen lung …
Wir sollten die Risiken transparent machen.|Ar trebui să facem riscurile transparente.
Ich empfehle, zunächst einen Prototyp zu bauen.|Recomand să construim mai întâi un prototip.`) },
];
