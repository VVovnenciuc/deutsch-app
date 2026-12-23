// Seturile de examen: setul 1 (exams.js + texte adăugate) și setul 2.
// PLAYS = de câte ori se ascultă fiecare parte de Hören, ca la examenele Goethe.
import exams from './exams.js';
import T from './exams2.js';
export const PLAYS = { A1: [2, 1, 2], A2: [2, 1, 1, 2], B1: [2, 1, 1, 2], B2: [1, 2, 1, 2], C1: [1, 2, 1, 2] };
const WRITE2 = {
A1: {
  de: 'Sie möchten im Sommer einen Deutschkurs in Bremen machen. Schreiben Sie eine E-Mail an die Sprachschule.',
  ro: 'Vrei să faci vara un curs de germană la Bremen. Scrie un e-mail școlii de limbi.',
  points: ['Warum schreiben Sie?', 'Fragen Sie nach dem Preis.', 'Wann beginnt der Kurs?'],
  words: [30, 50],
  model: `Sehr geehrte Damen und Herren,
ich komme im Sommer nach Bremen und möchte einen Deutschkurs machen. Ich lerne seit sechs Monaten Deutsch. Was kostet ein Kurs? Wann beginnt er im Juli und wie viele Stunden sind es pro Woche?
Vielen Dank für Ihre Antwort!
Mit freundlichen Grüßen
Sofia Marin`,
},
A2: {
  de: 'Sie sind neu in der Stadt und möchten Ihre Nachbarin, Frau Winter, zum Kaffee einladen. Schreiben Sie ihr eine Nachricht.',
  ro: 'Ești nou în oraș și vrei s-o inviți la cafea pe vecina ta, doamna Winter. Scrie-i un mesaj.',
  points: ['Stellen Sie sich kurz vor.', 'Laden Sie sie ein: Tag und Uhrzeit.', 'Fragen Sie, was sie nicht essen darf oder mag.'],
  words: [40, 60],
  model: `Liebe Frau Winter,
ich heiße Adam Kowalski und wohne seit zwei Wochen im dritten Stock. Ich möchte gern meine Nachbarn kennenlernen. Haben Sie am Samstag um 15 Uhr Zeit? Ich lade Sie zu Kaffee und Kuchen ein. Gibt es etwas, was Sie nicht essen? Dann backe ich etwas anderes. Bitte geben Sie mir bis Freitag Bescheid.
Viele Grüße
Adam Kowalski`,
},
B1: {
  de: 'In einem Online-Forum wird diskutiert: „Sollte man im Urlaub immer erreichbar sein?“ Schreiben Sie Ihre Meinung.',
  ro: 'Pe un forum se discută: „Ar trebui să fii mereu disponibil în concediu?” Scrie părerea ta.',
  points: ['Ihre eigene Meinung', 'ein Beispiel aus Ihrem Alltag', 'ein Gegenargument', 'ein Vorschlag'],
  words: [80, 100],
  model: `Meiner Meinung nach sollte man im Urlaub nicht erreichbar sein. Der Urlaub ist dafür da, dass man sich erholt. Letztes Jahr habe ich am Strand jeden Tag meine E-Mails gelesen. Danach war ich genauso müde wie vorher und meine Familie war sauer.
Natürlich gibt es Berufe, in denen das schwierig ist. Wer eine eigene Firma hat, kann nicht einfach drei Wochen verschwinden. Trotzdem kann man das gut organisieren: Eine Kollegin übernimmt die wichtigsten Aufgaben und man bekommt nur im Notfall einen Anruf. So können alle ruhig schlafen, auch der Chef.`,
},
B2: {
  de: 'In einem Forum zum Thema „Reisen und Klima“ wird gefragt, ob Kurzstreckenflüge verboten werden sollten. Schreiben Sie einen Beitrag.',
  ro: 'Pe un forum despre „Călătorii și climă” se întreabă dacă zborurile scurte ar trebui interzise. Scrie o contribuție.',
  points: ['Äußern Sie Ihre Meinung zum Verbot.', 'Begründen Sie, warum Menschen kurze Strecken fliegen.', 'Nennen Sie andere Möglichkeiten.', 'Nennen Sie Vorteile dieser Möglichkeiten.'],
  words: [150, 180],
  model: `Über Kurzstreckenflüge wird schon lange gestritten. Ich halte ein Verbot grundsätzlich für sinnvoll, allerdings nur dort, wo es eine vernünftige Alternative gibt.
Dass so viele Menschen kurze Strecken fliegen, hat nachvollziehbare Gründe. Häufig ist das Flugticket billiger als die Bahnfahrkarte, und Geschäftsreisende hoffen, Zeit zu sparen. Rechnet man jedoch den Weg zum Flughafen und die Sicherheitskontrolle mit, ist der Vorteil oft verschwunden.
Eine naheliegende Möglichkeit ist der Ausbau des Schienennetzes. Zwischen großen Städten sollten Züge mindestens stündlich und zuverlässig fahren. Außerdem könnten viele Besprechungen per Video stattfinden, sodass die Reise ganz entfällt. Für Urlauber wären mehr Nachtzüge attraktiv.
Diese Lösungen haben mehrere Vorteile: Sie verringern den Ausstoß von Treibhausgasen, und man kann unterwegs lesen, arbeiten oder schlafen. Darüber hinaus kommt man direkt im Zentrum an.
Statt sofort alles zu verbieten, sollte die Politik deshalb zuerst das Bahnfahren billiger und pünktlicher machen. Dann würde die Mehrheit freiwillig umsteigen, und ein Verbot wäre am Ende vielleicht gar nicht mehr nötig.`,
},
C1: {
  de: 'In einem Fachforum wird die These diskutiert: „Ein Studium ist heute überbewertet, praktische Erfahrung zählt mehr.“ Verfassen Sie einen Diskussionsbeitrag.',
  ro: 'Pe un forum de specialitate se discută teza: „Facultatea e azi supraevaluată, experiența practică contează mai mult.” Redactează o contribuție.',
  points: ['Stellen Sie die Ausgangslage dar.', 'Erörtern Sie Argumente für die These.', 'Setzen Sie sich mit Gegenargumenten auseinander.', 'Ziehen Sie ein begründetes Fazit.'],
  words: [200, 250],
  model: `Kaum eine Behauptung stößt derzeit auf so viel Zustimmung wie die, ein Studium sei überbewertet. Angesichts des Fachkräftemangels im Handwerk und steigender Abbrecherquoten an den Hochschulen erscheint dies zunächst plausibel. Bei näherer Betrachtung greift die These jedoch zu kurz.
Für sie spricht, dass Wissen in vielen Branchen rasch veraltet. Wer drei Jahre in einem Betrieb gearbeitet hat, kennt Kunden, Abläufe und typische Fehler, die in keinem Lehrbuch stehen. Hinzu kommt, dass Auszubildende von Beginn an Geld verdienen, während Studierende sich mitunter verschulden. Nicht wenige Unternehmen verzichten inzwischen bewusst auf formale Abschlüsse.
Dem ist allerdings entgegenzuhalten, dass ein Studium mehr vermittelt als verwertbare Kenntnisse. Es schult die Fähigkeit, Quellen zu prüfen, komplexe Zusammenhänge zu durchdringen und Unsicherheit auszuhalten. Gerade weil sich Berufe wandeln, dürfte dies künftig an Bedeutung gewinnen. Zudem sind bestimmte Tätigkeiten, etwa in der Medizin oder im Brückenbau, ohne wissenschaftliche Grundlage schlechterdings nicht zu verantworten.
Meines Erachtens führt die Gegenüberstellung in die Irre. Entscheidend ist nicht, welcher Weg höher bewertet wird, sondern wie durchlässig beide Wege sind. Wer nach einer Lehre studieren oder nach dem Studium ein Handwerk erlernen möchte, sollte dies ohne unnötige Hürden tun können. Duale Studiengänge zeigen, dass sich Theorie und Praxis keineswegs ausschließen. Überbewertet ist folglich nicht das Studium, sondern der Glaube, es gebe nur einen richtigen Weg.`,
},
};
const withPlays = (lv, list) => list.map((t, i) => ({ ...t, plays: PLAYS[lv][Math.min(i, PLAYS[lv].length - 1)] }));
const out = {};
for (const lv of Object.keys(exams)) {
  const X = exams[lv]; const k = lv.toLowerCase();
  out[lv] = {
    // timpul crește odată cu numărul de texte (Lesen + Hören) și cu Sprechen
    mins: X.mins + 20,
    sets: [
      { lesen: [...X.lesen, ...T[k + 's1-l']], hoeren: withPlays(lv, [...X.hoeren, ...T[k + 's1-h']]), schreiben: X.schreiben, sprechen: [`sp-${k}-1`, `sp-${k}-2`] },
      { lesen: T[k + 's2-l'], hoeren: withPlays(lv, T[k + 's2-h']), schreiben: WRITE2[lv], sprechen: [`sp-${k}-3`, `sp-${k}-4`] },
    ],
  };
}
export default out;
