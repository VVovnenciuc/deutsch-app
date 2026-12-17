// Texte de citit / ascultat — A1 (format ca la Goethe-Zertifikat A1: Lesen / Hören)
// q: ['tf', întrebare DE, traducere RO, true/false] sau ['mc', întrebare DE, traducere RO, [răspuns corect, variante greșite…]]
// dict: propoziții pentru dictare (identice cu cele din text)
export default [
{ id: 't-a1-1', ch: 'k-a1-1', level: 'A1', kind: 'E-Mail', title: 'Hallo, ich bin Carlos',
  de: `Hallo Anna,
ich heiße Carlos und komme aus Mexiko. Jetzt wohne ich in Leipzig, aber bald wohne ich in Berlin. Ich bin Koch. Ich spreche Spanisch, Englisch und ein bisschen Französisch. Ich lerne jetzt Deutsch. Deutsch ist schwer, aber schön!
Woher kommst du? Was machst du?
Viele Grüße
Carlos`,
  ro: `Bună, Anna,
mă numesc Carlos și sunt din Mexic. Acum locuiesc în Leipzig, dar în curând voi locui în Berlin. Sunt bucătar. Vorbesc spaniola, engleza și puțină franceză. Acum învăț germana. Germana e grea, dar frumoasă!
De unde ești? Ce faci?
Cu drag,
Carlos`,
  q: [
    ['tf', 'Carlos kommt aus Spanien.', 'Carlos e din Spania.', false],
    ['tf', 'Carlos wohnt jetzt in Leipzig.', 'Carlos locuiește acum în Leipzig.', true],
    ['mc', 'Was ist Carlos von Beruf?', 'Ce meserie are Carlos?', ['Koch', 'Lehrer', 'Arzt']],
    ['mc', 'Welche Sprache lernt Carlos jetzt?', 'Ce limbă învață Carlos acum?', ['Deutsch', 'Englisch', 'Französisch']],
    ['tf', 'Carlos findet Deutsch leicht.', 'Carlos crede că germana e ușoară.', false],
  ],
  dict: ['Ich spreche Spanisch, Englisch und ein bisschen Französisch.', 'Ich lerne jetzt Deutsch.', 'Woher kommst du?'] },

{ id: 't-a1-2', ch: 'k-a1-2', level: 'A1', kind: 'Text', title: 'Meine Familie',
  de: `Das ist meine Familie. Mein Vater heißt Jan. Er ist 65 Jahre alt und wohnt in Danzig. Meine Mutter heißt Maria. Sie ist Lehrerin. Ich habe eine Schwester. Sie heißt Elena und ist 30 Jahre alt. Elena ist verheiratet und hat ein Kind. Ihr Sohn heißt Luca. Er ist fünf Jahre alt. Am Sonntag essen wir oft zusammen.`,
  ro: `Aceasta e familia mea. Tatăl meu se numește Jan. Are 65 de ani și locuiește în Gdańsk. Mama mea se numește Maria. Ea e profesoară. Am o soră. Se numește Elena și are 30 de ani. Elena e căsătorită și are un copil. Fiul ei se numește Luca. Are cinci ani. Duminica mâncăm des împreună.`,
  q: [
    ['mc', 'Wie alt ist der Vater?', 'Câți ani are tatăl?', ['65', '56', '30']],
    ['tf', 'Die Mutter ist Ärztin.', 'Mama e medic.', false],
    ['tf', 'Elena hat ein Kind.', 'Elena are un copil.', true],
    ['mc', 'Wie heißt der Sohn von Elena?', 'Cum se numește fiul Elenei?', ['Luca', 'Jan', 'Tomasz']],
    ['mc', 'Wann isst die Familie oft zusammen?', 'Când mănâncă familia des împreună?', ['am Sonntag', 'am Montag', 'am Freitag']],
  ],
  dict: ['Mein Vater heißt Jan.', 'Ich habe eine Schwester.', 'Am Sonntag essen wir oft zusammen.'] },

{ id: 't-a1-3', ch: 'k-a1-3', level: 'A1', kind: 'Anzeige', title: 'Wohnung zu vermieten',
  de: `Schöne Wohnung im Zentrum!
Die Wohnung hat zwei Zimmer, eine Küche und ein Bad. Sie ist 55 Quadratmeter groß und hell. Das Wohnzimmer hat einen Balkon. Die Küche ist neu. Die Miete kostet 450 Euro im Monat. Der Bahnhof ist nicht weit. Haustiere sind leider nicht erlaubt.
Rufen Sie an: 0176 234 567 (ab 18 Uhr).`,
  ro: `Apartament frumos în centru!
Apartamentul are două camere, o bucătărie și o baie. Are 55 de metri pătrați și e luminos. Sufrageria are balcon. Bucătăria e nouă. Chiria costă 450 de euro pe lună. Gara nu e departe. Animalele de companie nu sunt permise, din păcate.
Sunați: 0176 234 567 (de la ora 18).`,
  q: [
    ['mc', 'Wie viele Zimmer hat die Wohnung?', 'Câte camere are apartamentul?', ['zwei', 'drei', 'eins']],
    ['tf', 'Die Wohnung hat einen Balkon.', 'Apartamentul are balcon.', true],
    ['mc', 'Was kostet die Wohnung im Monat?', 'Cât costă apartamentul pe lună?', ['450 Euro', '550 Euro', '55 Euro']],
    ['tf', 'Eine Katze ist kein Problem.', 'O pisică nu e o problemă.', false],
    ['mc', 'Wann kann man anrufen?', 'Când se poate suna?', ['ab 18 Uhr', 'bis 18 Uhr', 'am Morgen']],
  ],
  dict: ['Die Wohnung hat zwei Zimmer.', 'Die Küche ist neu.', 'Der Bahnhof ist nicht weit.'] },

{ id: 't-a1-4', ch: 'k-a1-4', level: 'A1', kind: 'Dialog', title: 'Auf dem Markt',
  de: `Verkäuferin: Guten Morgen! Was möchten Sie?
Kunde: Guten Morgen! Ich möchte ein Kilo Tomaten, bitte.
Verkäuferin: Gern. Sonst noch etwas?
Kunde: Haben Sie auch Äpfel?
Verkäuferin: Ja, die Äpfel sind heute sehr gut. Ein Kilo kostet zwei Euro.
Kunde: Dann nehme ich zwei Kilo Äpfel. Und sechs Eier, bitte.
Verkäuferin: Das macht sieben Euro fünfzig.
Kunde: Hier, bitte. Auf Wiedersehen!`,
  ro: `Vânzătoarea: Bună dimineața! Ce doriți?
Clientul: Bună dimineața! Aș vrea un kilogram de roșii, vă rog.
Vânzătoarea: Cu plăcere. Altceva?
Clientul: Aveți și mere?
Vânzătoarea: Da, merele sunt foarte bune azi. Un kilogram costă doi euro.
Clientul: Atunci iau două kilograme de mere. Și șase ouă, vă rog.
Vânzătoarea: Face șapte euro cincizeci.
Clientul: Poftiți. La revedere!`,
  q: [
    ['mc', 'Was kauft der Kunde zuerst?', 'Ce cumpără clientul mai întâi?', ['Tomaten', 'Äpfel', 'Eier']],
    ['mc', 'Was kostet ein Kilo Äpfel?', 'Cât costă un kilogram de mere?', ['zwei Euro', 'sieben Euro', 'sechs Euro']],
    ['tf', 'Der Kunde kauft ein Kilo Äpfel.', 'Clientul cumpără un kilogram de mere.', false],
    ['mc', 'Wie viele Eier kauft der Kunde?', 'Câte ouă cumpără clientul?', ['sechs', 'zwei', 'zehn']],
    ['mc', 'Wie viel bezahlt der Kunde?', 'Cât plătește clientul?', ['7,50 Euro', '5,70 Euro', '2 Euro']],
  ],
  dict: ['Ich möchte ein Kilo Tomaten, bitte.', 'Haben Sie auch Äpfel?', 'Das macht sieben Euro fünfzig.'] },

{ id: 't-a1-5', ch: 'k-a1-5', level: 'A1', kind: 'Text', title: 'Mein Tag',
  de: `Ich stehe jeden Tag um halb sieben auf. Dann dusche ich und trinke einen Kaffee. Um acht Uhr fahre ich mit dem Bus zur Arbeit. Ich arbeite von neun bis sechs. Um eins esse ich in der Kantine. Am Abend koche ich und lerne eine Stunde Deutsch. Um elf gehe ich ins Bett. Am Samstag schlafe ich lange.`,
  ro: `Mă trezesc în fiecare zi la șase și jumătate. Apoi fac duș și beau o cafea. La ora opt merg cu autobuzul la serviciu. Lucrez de la nouă la șase. La unu mănânc la cantină. Seara gătesc și învăț o oră germana. La unsprezece mă culc. Sâmbăta dorm mult.`,
  q: [
    ['mc', 'Wann steht er auf?', 'Când se trezește?', ['um halb sieben', 'um sieben', 'um halb acht']],
    ['mc', 'Wie fährt er zur Arbeit?', 'Cum merge la serviciu?', ['mit dem Bus', 'mit dem Auto', 'mit dem Fahrrad']],
    ['tf', 'Er isst mittags zu Hause.', 'Mănâncă la prânz acasă.', false],
    ['tf', 'Am Abend lernt er Deutsch.', 'Seara învață germana.', true],
    ['mc', 'Was macht er am Samstag?', 'Ce face sâmbăta?', ['Er schläft lange.', 'Er arbeitet.', 'Er steht früh auf.']],
  ],
  dict: ['Ich stehe jeden Tag um halb sieben auf.', 'Ich arbeite von neun bis sechs.', 'Um elf gehe ich ins Bett.'] },

{ id: 't-a1-6', ch: 'k-a1-6', level: 'A1', kind: 'Nachricht', title: 'Kommst du mit?',
  de: `Hallo Max,
was machst du am Wochenende? Am Samstag spiele ich mit Freunden Fußball im Park. Wir spielen um zehn Uhr. Kommst du mit? Am Abend gehen wir ins Kino. Der Film beginnt um acht. Am Sonntag habe ich keine Zeit, da besuche ich meine Eltern.
Schreib mir bitte!
Paul`,
  ro: `Bună, Max,
ce faci în weekend? Sâmbătă joc fotbal cu prietenii în parc. Jucăm la ora zece. Vii și tu? Seara mergem la cinema. Filmul începe la opt. Duminică nu am timp, atunci îmi vizitez părinții.
Scrie-mi te rog!
Paul`,
  q: [
    ['mc', 'Was macht Paul am Samstag um zehn?', 'Ce face Paul sâmbătă la zece?', ['Er spielt Fußball.', 'Er geht ins Kino.', 'Er besucht seine Eltern.']],
    ['tf', 'Der Film beginnt um zehn Uhr.', 'Filmul începe la ora zece.', false],
    ['tf', 'Am Sonntag hat Paul keine Zeit.', 'Duminică Paul nu are timp.', true],
    ['mc', 'Wen besucht Paul am Sonntag?', 'Pe cine vizitează Paul duminică?', ['seine Eltern', 'Max', 'seine Freunde']],
  ],
  dict: ['Kommst du mit?', 'Am Abend gehen wir ins Kino.', 'Am Sonntag habe ich keine Zeit.'] },

{ id: 't-a1-7', ch: 'k-a1-7', level: 'A1', kind: 'Dialog', title: 'Wo ist die Post?',
  de: `Frau: Entschuldigung, wo ist hier die Post?
Mann: Die Post? Gehen Sie hier geradeaus und dann die zweite Straße links.
Frau: Und dann?
Mann: Dann sehen Sie eine Apotheke. Die Post ist neben der Apotheke.
Frau: Ist das weit?
Mann: Nein, nur fünf Minuten zu Fuß.
Frau: Vielen Dank!
Mann: Bitte schön.`,
  ro: `Femeia: Scuzați-mă, unde e poșta aici?
Bărbatul: Poșta? Mergeți drept înainte și apoi a doua stradă la stânga.
Femeia: Și apoi?
Bărbatul: Apoi vedeți o farmacie. Poșta e lângă farmacie.
Femeia: E departe?
Bărbatul: Nu, doar cinci minute pe jos.
Femeia: Mulțumesc mult!
Bărbatul: Cu plăcere.`,
  q: [
    ['mc', 'Was sucht die Frau?', 'Ce caută femeia?', ['die Post', 'die Apotheke', 'den Bahnhof']],
    ['mc', 'Welche Straße muss sie nehmen?', 'Ce stradă trebuie să ia?', ['die zweite links', 'die erste rechts', 'die zweite rechts']],
    ['tf', 'Die Post ist neben der Apotheke.', 'Poșta e lângă farmacie.', true],
    ['tf', 'Die Post ist sehr weit.', 'Poșta e foarte departe.', false],
  ],
  dict: ['Entschuldigung, wo ist hier die Post?', 'Gehen Sie hier geradeaus.', 'Die Post ist neben der Apotheke.'] },

{ id: 't-a1-8', ch: 'k-a1-8', level: 'A1', kind: 'Dialog', title: 'Beim Arzt',
  de: `Ärztin: Guten Tag, Herr Popa. Was fehlt Ihnen?
Herr Popa: Ich habe Kopfschmerzen und Fieber. Mein Hals tut auch weh.
Ärztin: Seit wann haben Sie Fieber?
Herr Popa: Seit gestern.
Ärztin: Sie haben eine Erkältung. Bleiben Sie drei Tage zu Hause und trinken Sie viel Tee. Hier ist ein Rezept für Tabletten. Nehmen Sie dreimal am Tag eine Tablette.
Herr Popa: Danke, Frau Doktor.`,
  ro: `Doctorița: Bună ziua, domnule Popa. Ce vă supără?
Domnul Popa: Am dureri de cap și febră. Mă doare și gâtul.
Doctorița: De când aveți febră?
Domnul Popa: De ieri.
Doctorița: Aveți o răceală. Stați trei zile acasă și beți mult ceai. Iată o rețetă pentru tablete. Luați o tabletă de trei ori pe zi.
Domnul Popa: Mulțumesc, doamna doctor.`,
  q: [
    ['tf', 'Herr Popa hat Bauchschmerzen.', 'Domnul Popa are dureri de burtă.', false],
    ['mc', 'Seit wann hat er Fieber?', 'De când are febră?', ['seit gestern', 'seit einer Woche', 'seit heute']],
    ['mc', 'Was hat Herr Popa?', 'Ce are domnul Popa?', ['eine Erkältung', 'eine Allergie', 'nichts']],
    ['mc', 'Wie lange soll er zu Hause bleiben?', 'Cât timp trebuie să stea acasă?', ['drei Tage', 'eine Woche', 'einen Tag']],
    ['tf', 'Er soll dreimal am Tag eine Tablette nehmen.', 'Trebuie să ia o tabletă de trei ori pe zi.', true],
  ],
  dict: ['Ich habe Kopfschmerzen und Fieber.', 'Sie haben eine Erkältung.', 'Bleiben Sie drei Tage zu Hause und trinken Sie viel Tee.'] },

{ id: 't-a1-9', ch: 'k-a1-9', level: 'A1', kind: 'E-Mail', title: 'Der Server ist langsam',
  de: `Hallo Herr Weber,
der Server im Büro ist heute sehr langsam. Die Datenbank funktioniert, aber die Programme starten nicht gut. Ich prüfe das Problem jetzt. Vielleicht brauchen wir mehr Speicher. Um 14 Uhr habe ich Zeit. Können wir dann telefonieren?
Mit freundlichen Grüßen
Marek Nowak`,
  ro: `Bună ziua, domnule Weber,
serverul din birou e foarte lent azi. Baza de date funcționează, dar programele nu pornesc bine. Verific problema acum. Poate avem nevoie de mai multă memorie. La ora 14 am timp. Putem vorbi atunci la telefon?
Cu stimă,
Marek Nowak`,
  q: [
    ['mc', 'Was ist das Problem?', 'Care e problema?', ['Der Server ist langsam.', 'Die Datenbank ist kaputt.', 'Das Internet funktioniert nicht.']],
    ['tf', 'Die Datenbank funktioniert nicht.', 'Baza de date nu funcționează.', false],
    ['mc', 'Was brauchen sie vielleicht?', 'De ce au nevoie, poate?', ['mehr Speicher', 'einen neuen Computer', 'ein neues Programm']],
    ['mc', 'Wann hat Marek Zeit?', 'Când are Marek timp?', ['um 14 Uhr', 'um 4 Uhr', 'morgen']],
  ],
  dict: ['Die Datenbank funktioniert, aber die Programme starten nicht gut.', 'Ich prüfe das Problem jetzt.', 'Können wir dann telefonieren?'] },
];
