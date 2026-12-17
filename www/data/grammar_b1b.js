// Lecții de gramatică B1 (partea 2)
const T = (q, a, ex = '', hint = '') => ({ t: 'type', q, a: [].concat(a), ex, hint });
const M = (q, opts, a, ex = '') => ({ t: 'mc', q, opts, a: [a], ex });
const O = (q, a, ex = '') => ({ t: 'order', q, a: [].concat(a), ex });

export default [
{
  id: 'b1-11', level: 'B1', title: 'Prepoziții cu genitiv', sub: 'wegen, trotz, während, statt, innerhalb, außerhalb',
  sections: [
    { h: 'Cele mai folosite', html: `<table><tr><th>prep.</th><th>sens</th><th>exemplu</th></tr>
<tr><td>wegen</td><td>din cauza</td><td>wegen des Ausfalls</td></tr>
<tr><td>trotz</td><td>în ciuda</td><td>trotz des Regens</td></tr>
<tr><td>während</td><td>în timpul</td><td>während der Wartung</td></tr>
<tr><td>(an)statt</td><td>în loc de</td><td>statt eines Meetings</td></tr>
<tr><td>innerhalb</td><td>în decurs de / în interiorul</td><td>innerhalb einer Stunde</td></tr>
<tr><td>außerhalb</td><td>în afara</td><td>außerhalb der Arbeitszeit</td></tr>
<tr><td>aufgrund</td><td>pe baza / din cauza</td><td>aufgrund eines Fehlers</td></tr></table>
<p>Genitiv: m/n <b>des …(e)s</b>, f/pl <b>der</b>; nehotărât: <b>eines …s / einer</b>.</p>
<div class="note">În vorbire se aude des <i>wegen dem …</i> (dativ), dar în scris și la examen folosește <b>genitivul</b>.</div>
<ul class="ex"><li>Wegen des Ausfalls konnten die Kunden nicht arbeiten. — Din cauza căderii, clienții n-au putut lucra.</li><li>Trotz des Updates ist das Problem noch da. — În ciuda actualizării, problema persistă.</li><li>Während der Wartung ist das System nicht erreichbar. — În timpul mentenanței sistemul nu e accesibil.</li><li>Ich antworte innerhalb eines Tages. — Răspund în decurs de o zi.</li></ul>` },
  ],
  exercises: [
    T('Wegen ___ Ausfalls konnten wir nicht arbeiten. (der Ausfall)', 'des'),
    T('Trotz ___ Regens gehen wir spazieren. (der Regen)', 'des'),
    T('Während ___ Wartung ist das System offline. (die Wartung)', 'der'),
    T('Innerhalb ___ Stunde ist das Backup fertig. (o, die Stunde)', 'einer'),
    T('Außerhalb ___ Arbeitszeit bin ich nicht erreichbar.', 'der'),
    T('Statt ___ Meetings schreiben wir eine E-Mail. (un, das Meeting)', 'eines'),
    T('Wegen des Fehler___ ist der Server langsam.', 's'),
    M('___ des schlechten Wetters fahren wir.', ['Wegen', 'Trotz', 'Statt'], 'Trotz'),
    M('Ich antworte ___ eines Tages.', ['innerhalb', 'außerhalb', 'trotz'], 'innerhalb'),
    O('În timpul mentenanței sistemul nu e accesibil.', 'Während der Wartung ist das System nicht erreichbar.'),
    T('Tradu: Din cauza ambuteiajului am întârziat. (der Stau)', ['Wegen des Staus bin ich zu spät gekommen', 'Wegen des Staus kam ich zu spät'], ''),
  ],
},
{
  id: 'b1-12', level: 'B1', title: 'Declinarea N (n-Deklination)', sub: 'der Kollege → den Kollegen',
  sections: [
    { h: 'Ce substantive', html: `<p>Unele substantive <b>masculine</b> primesc <b>-(e)n</b> în toate cazurile în afară de nominativ singular:</p>
<ul><li>în <b>-e</b> (persoane, animale): der Kollege, der Kunde, der Junge, der Name*, der Neffe, der Löwe</li>
<li>străine în <b>-ent, -ant, -ist, -at, -oge, -graf</b>: der Student, der Praktikant, der Spezialist, der Kandidat, der Biologe, der Fotograf</li>
<li>câteva: der Mensch, der Herr (den Herrn), der Nachbar, der Bauer</li></ul>
<table><tr><th></th><th>singular</th><th>plural</th></tr>
<tr><td>Nom</td><td>der Kollege</td><td>die Kollegen</td></tr>
<tr><td>Akk</td><td>den Kolleg<b>en</b></td><td>die Kollegen</td></tr>
<tr><td>Dat</td><td>dem Kolleg<b>en</b></td><td>den Kollegen</td></tr>
<tr><td>Gen</td><td>des Kolleg<b>en</b></td><td>der Kollegen</td></tr></table>
<p class="muted">*der Name: des Namens (cu -s în plus la genitiv).</p>
<ul class="ex"><li>Ich frage den Kollegen. — Îl întreb pe coleg.</li><li>Wir helfen dem Kunden. — Îl ajutăm pe client.</li><li>Kennst du den neuen Praktikanten? — Îl cunoști pe noul stagiar?</li><li>Ich schreibe Herrn Weber eine E-Mail. — Îi scriu domnului Weber un e-mail.</li></ul>` },
  ],
  exercises: [
    T('Ich frage den ___. (der Kollege)', 'Kollegen'),
    T('Wir helfen dem ___. (der Kunde)', 'Kunden'),
    T('Kennst du den neuen ___? (der Praktikant)', 'Praktikanten'),
    T('Ich schreibe ___ Weber eine E-Mail. (Herr, dativ)', 'Herrn'),
    T('Das ist das Büro des ___. (der Spezialist)', 'Spezialisten'),
    T('Ich spreche mit dem ___. (der Nachbar)', 'Nachbarn'),
    T('Der ___ kommt morgen. (der Student, nominativ)', 'Student'),
    M('Ich sehe ___ Jungen.', ['der', 'den', 'dem'], 'den'),
    M('Corect:', ['Ich rufe den Kunde an.', 'Ich rufe den Kunden an.'], 'Ich rufe den Kunden an.'),
    O('Îl întreb pe coleg.', 'Ich frage den Kollegen.'),
  ],
},
{
  id: 'b1-13', level: 'B1', title: 'Adjective substantivate și participii', sub: 'der Angestellte · ein Bekannter · die laufende Abfrage',
  sections: [
    { h: 'Adjective folosite ca substantive', html: `<p>Se scriu cu majusculă, dar se <b>declină ca adjectivele</b>:</p>
<table><tr><th></th><th>cu der</th><th>cu ein</th></tr>
<tr><td>m</td><td>der Angestellte</td><td>ein Angestellter</td></tr>
<tr><td>f</td><td>die Angestellte</td><td>eine Angestellte</td></tr>
<tr><td>pl</td><td>die Angestellten</td><td>Angestellte</td></tr></table>
<p>La fel: der/die Deutsche, Bekannte, Verwandte, Erwachsene, Kranke, Arbeitslose, Vorgesetzte (șeful), Beamte.</p>
<p>Și <b>etwas/nichts + adjectiv neutru</b>: <i>etwas Neues, nichts Wichtiges, alles Gute</i>.</p>` },
    { h: 'Participii ca adjective', html: `<ul><li><b>Participiu I</b> (infinitiv + d) = acțiune în desfășurare: <i>die laufend<b>e</b> Abfrage</i> (interogarea care rulează), <i>das wachsende Problem</i></li>
<li><b>Participiu II</b> = acțiune încheiată / pasivă: <i>die gelöschte Tabelle</i> (tabela ștearsă), <i>das getestete Backup</i></li></ul>
<ul class="ex"><li>Mein Vorgesetzter ist im Urlaub. — Șeful meu e în concediu.</li><li>Er ist ein Bekannter von mir. — E un cunoscut de-al meu.</li><li>Gibt es etwas Neues? — E ceva nou?</li><li>Die laufende Transaktion blockiert die Tabelle. — Tranzacția în curs blochează tabela.</li><li>Das gelöschte Konto kann wiederhergestellt werden. — Contul șters poate fi restaurat.</li></ul>` },
  ],
  exercises: [
    T('Mein Vorgesetzt___ ist im Urlaub. (m, după mein)', 'er'),
    T('Die Angestellt___ (pl.) bekommen mehr Gehalt.', 'en'),
    T('Er ist ein Bekannt___ von mir.', 'er'),
    T('Gibt es etwas Neu___?', 'es'),
    T('Ich wünsche dir alles Gut___!', 'e'),
    T('Die ___ Transaktion blockiert alles. (laufen, part. I)', 'laufende'),
    T('Die ___ Tabelle kann wiederhergestellt werden. (löschen, part. II)', 'gelöschte'),
    M('„un german” (m):', ['ein Deutsche', 'ein Deutscher', 'ein Deutschen'], 'ein Deutscher'),
    M('„nimic important”:', ['nichts wichtig', 'nichts Wichtiges', 'nichts Wichtige'], 'nichts Wichtiges'),
    O('Șeful meu e în concediu.', 'Mein Vorgesetzter ist im Urlaub.'),
  ],
},
{
  id: 'b1-14', level: 'B1', title: 'da-compuse cu subordonată', sub: 'Ich freue mich darauf, dass … / … zu …',
  sections: [
    { h: 'Verb cu prepoziție + propoziție', html: `<p>Când după un verb cu prepoziție fixă urmează o propoziție (dass/ob/W-/zu-infinitiv), se pune <b>da(r)+prepoziție</b> ca „anunț”:</p>
<ul class="ex"><li>Ich freue mich darauf, dass du kommst. — Mă bucur că vii.</li><li>Ich warte darauf, dass das Backup fertig ist. — Aștept să se termine backup-ul.</li><li>Denk bitte daran, das Passwort zu ändern! — Nu uita să schimbi parola!</li><li>Es hängt davon ab, wie groß die Datenbank ist. — Depinde de cât de mare e baza de date.</li><li>Wir sprechen darüber, ob wir migrieren. — Discutăm dacă migrăm.</li><li>Ich kümmere mich darum, dass alles funktioniert. — Mă ocup ca totul să funcționeze.</li></ul>
<p>Verbe utile: sich freuen auf/über, warten auf, denken an, abhängen von, sich kümmern um, sich beschweren über, bitten um, aufpassen auf, sich gewöhnen an, sorgen für.</p>` },
  ],
  exercises: [
    T('Ich freue mich ___, dass du kommst. (auf)', 'darauf'),
    T('Ich warte ___, dass das Backup fertig ist.', 'darauf'),
    T('Denk bitte ___, das Passwort zu ändern! (an)', 'daran'),
    T('Es hängt ___ ab, wie groß die Datenbank ist. (von)', 'davon'),
    T('Wir sprechen ___, ob wir migrieren. (über)', 'darüber'),
    T('Ich kümmere mich ___, dass alles läuft. (um)', 'darum'),
    T('Ich habe mich ___ gewöhnt, früh aufzustehen. (an)', 'daran'),
    M('„Am grijă ca backup-ul să ruleze.”', ['Ich sorge dafür, dass das Backup läuft.', 'Ich sorge, dass das Backup läuft dafür.'], 'Ich sorge dafür, dass das Backup läuft.'),
    O('Depinde de cât de mare e baza de date.', 'Es hängt davon ab, wie groß die Datenbank ist.'),
    O('Nu uita să schimbi parola!', 'Denk daran, das Passwort zu ändern!'),
  ],
},
{
  id: 'b1-15', level: 'B1', title: 'lassen și verbe cu infinitiv', sub: 'Ich lasse das Auto reparieren.',
  sections: [
    { h: 'lassen', html: `<ul><li><b>a pune pe altcineva să facă</b>: <i>Ich lasse mein Auto reparieren.</i> — Îmi repar mașina (la service).</li>
<li><b>a permite</b>: <i>Lass mich das machen!</i> — Lasă-mă pe mine să fac asta!</li>
<li><b>a lăsa</b>: <i>Ich habe den Laptop im Büro gelassen.</i></li></ul>
<p>La Perfekt cu infinitiv: <b>dublu infinitiv</b>: <i>Ich habe das Auto reparieren <b>lassen</b>.</i></p>
<p>Alte verbe cu infinitiv fără zu: <b>sehen, hören, gehen, bleiben, lernen, helfen</b>: <i>Ich höre ihn kommen. Wir gehen essen. Bleib sitzen!</i></p>
<ul class="ex"><li>Ich lasse den Server vom Techniker prüfen. — Pun tehnicianul să verifice serverul.</li><li>Lass uns anfangen! — Hai să începem!</li><li>Ich lasse mir die Haare schneiden. — Mă tund (la frizer).</li></ul>` },
  ],
  exercises: [
    T('Ich ___ mein Auto reparieren. (lassen)', 'lasse'),
    T('Er ___ den Server prüfen. (lassen)', 'lässt'),
    T('___ uns anfangen! (hai să)', 'Lass'),
    T('Ich habe das Auto reparieren ___. (Perfekt)', 'lassen'),
    T('Wir gehen heute ___. (essen)', 'essen'),
    M('„Mă tund.”', ['Ich schneide meine Haare.', 'Ich lasse mir die Haare schneiden.'], 'Ich lasse mir die Haare schneiden.'),
    O('Îmi repar mașina la service.', 'Ich lasse mein Auto reparieren.'),
    O('Hai să începem!', 'Lass uns anfangen!'),
    T('Tradu: Lasă-mă să fac asta!', ['Lass mich das machen'], ''),
  ],
},
{
  id: 'b1-16', level: 'B1', title: 'Vorbirea indirectă (Konjunktiv I)', sub: 'Er sagt, er sei krank.',
  sections: [
    { h: 'Recunoaștere', html: `<p>În știri, rapoarte și e-mailuri oficiale, cuvintele altcuiva se redau cu <b>Konjunktiv I</b>. La B1 e important să-l <b>recunoști</b>; în vorbire se folosește de obicei indicativul sau Konjunktiv II.</p>
<table><tr><th></th><th>sein</th><th>haben</th><th>werden</th><th>können</th><th>kommen</th></tr>
<tr><td>er/sie/es</td><td>sei</td><td>habe</td><td>werde</td><td>könne</td><td>komme</td></tr>
<tr><td>sie (pl.)</td><td>seien</td><td>hätten*</td><td>würden*</td><td>könnten*</td><td>kämen*</td></tr></table>
<p class="muted">* Unde forma coincide cu indicativul, se ia Konjunktiv II.</p>
<ul class="ex"><li>Der Kollege sagt, er sei krank. — Colegul spune că e bolnav.</li><li>Der Hersteller teilt mit, das Update komme nächste Woche. — Producătorul anunță că actualizarea vine săptămâna viitoare.</li><li>Sie sagte, sie habe keine Zeit. — Ea a spus că nu are timp.</li><li>Der Chef meint, wir sollten warten. — Șeful zice că ar trebui să așteptăm.</li></ul>` },
  ],
  exercises: [
    T('Er sagt, er ___ krank. (sein, Konj. I)', 'sei'),
    T('Sie sagte, sie ___ keine Zeit. (haben, Konj. I)', 'habe'),
    T('Der Hersteller schreibt, das Update ___ bald. (kommen, Konj. I)', 'komme'),
    T('Er meint, er ___ das schaffen. (können, Konj. I)', 'könne'),
    M('„Er sei im Büro” înseamnă:', ['El ar fi la birou (spune cineva).', 'El a fost la birou.', 'El trebuie să fie la birou.'], 'El ar fi la birou (spune cineva).'),
    M('Vorbire indirectă corectă:', ['Er sagt, dass er kommt morgen.', 'Er sagt, er komme morgen.', 'Er sagt, er kommen morgen.'], 'Er sagt, er komme morgen.'),
    O('Colegul spune că e bolnav.', 'Der Kollege sagt, er sei krank.'),
    T('Tradu (Konj. I): Ea spune că are timp.', ['Sie sagt, sie habe Zeit'], ''),
  ],
},
{
  id: 'b1-17', level: 'B1', title: 'Formarea cuvintelor', sub: 'un-, -bar, -los, -lich, -ung, -heit, -keit',
  sections: [
    { h: 'Sufixe și prefixe utile', html: `<table><tr><th>formant</th><th>sens</th><th>exemple</th></tr>
<tr><td>un-</td><td>ne-</td><td>unklar, unmöglich, unsicher, ungültig</td></tr>
<tr><td>-bar</td><td>care se poate</td><td>lesbar, machbar, erreichbar, verfügbar</td></tr>
<tr><td>-los</td><td>fără</td><td>kostenlos, arbeitslos, fehlerlos, sinnlos</td></tr>
<tr><td>-lich / -ig</td><td>adjectiv</td><td>täglich, freundlich, wichtig, richtig</td></tr>
<tr><td>-ung</td><td>verb → substantiv (die)</td><td>sichern → die Sicherung, prüfen → die Prüfung</td></tr>
<tr><td>-heit / -keit</td><td>adjectiv → substantiv (die)</td><td>sicher → die Sicherheit, möglich → die Möglichkeit</td></tr>
<tr><td>-er</td><td>cine face (der)</td><td>entwickeln → der Entwickler, nutzen → der Nutzer</td></tr>
<tr><td>verb → das (infinitiv)</td><td>acțiunea</td><td>das Laden, das Speichern, das Lernen</td></tr></table>
<div class="tip">Când vezi un cuvânt lung nou, desparte-l: <i>Wieder|herstellung|s|zeit</i> = timpul de restaurare. Articolul e dat de ultima parte.</div>` },
  ],
  exercises: [
    T('möglich → ne-: ___', 'unmöglich'),
    T('erreichen → care se poate atinge: ___', 'erreichbar'),
    T('Kosten → fără costuri: ___', 'kostenlos'),
    T('sichern → substantiv: die ___', 'Sicherung'),
    T('sicher → substantiv: die ___', 'Sicherheit'),
    T('möglich → substantiv: die ___', 'Möglichkeit'),
    T('entwickeln → cine dezvoltă: der ___', 'Entwickler'),
    M('Articolul lui „Wiederherstellungszeit”:', ['der', 'die', 'das'], 'die', 'Ultima parte: die Zeit.'),
    M('„Das ist nicht machbar” înseamnă:', ['Nu se poate face.', 'Nu e făcut.', 'Nu e permis.'], 'Nu se poate face.'),
    M('„täglich” înseamnă:', ['zilnic', 'astăzi', 'ziua'], 'zilnic'),
  ],
},
{
  id: 'b1-18', level: 'B1', title: 'Particule modale', sub: 'doch, mal, ja, eben, halt, denn, wohl',
  sections: [
    { h: 'Mici cuvinte, mare efect', html: `<p>Particulele modale nu schimbă informația, ci <b>tonul</b>. Sunt foarte frecvente în vorbire.</p>
<table><tr><th>particulă</th><th>efect</th><th>exemplu</th></tr>
<tr><td>mal</td><td>îndulcește o rugăminte</td><td>Kannst du mal kurz helfen?</td></tr>
<tr><td>doch</td><td>insistență / „doar știi”</td><td>Komm doch mit! · Das weißt du doch!</td></tr>
<tr><td>ja</td><td>lucru cunoscut / surpriză</td><td>Das ist ja super! · Du weißt ja, wie das ist.</td></tr>
<tr><td>denn</td><td>întrebare mai prietenoasă / curioasă</td><td>Was ist denn los?</td></tr>
<tr><td>eben / halt</td><td>„așa stau lucrurile”</td><td>Das ist halt so. · Dann machen wir es eben morgen.</td></tr>
<tr><td>wohl</td><td>presupunere</td><td>Er ist wohl krank.</td></tr>
<tr><td>schon</td><td>liniștire</td><td>Das klappt schon.</td></tr></table>
<ul class="ex"><li>Schau mal! — Ia uite!</li><li>Was machst du denn hier? — Ce faci tu aici?</li><li>Das habe ich dir doch gesagt! — Doar ți-am spus!</li><li>Keine Sorge, das wird schon. — Nicio grijă, o să fie bine.</li></ul>` },
  ],
  exercises: [
    M('Rugăminte îndulcită: „Kannst du ___ kurz helfen?”', ['mal', 'denn', 'wohl'], 'mal'),
    M('Întrebare curioasă: „Was ist ___ los?”', ['mal', 'denn', 'halt'], 'denn'),
    M('Presupunere: „Er ist ___ krank.”', ['wohl', 'mal', 'doch'], 'wohl'),
    M('„Asta e situația”: „Das ist ___ so.”', ['halt', 'mal', 'denn'], 'halt'),
    M('Încurajare: „Komm ___ mit!”', ['doch', 'wohl', 'denn'], 'doch'),
    M('Liniștire: „Das klappt ___.”', ['schon', 'denn', 'mal'], 'schon'),
    O('Ce faci tu aici?', 'Was machst du denn hier?'),
    O('Doar ți-am spus!', 'Das habe ich dir doch gesagt!'),
  ],
},
{
  id: 'b1-19', level: 'B1', title: 'E-mailuri și limbaj formal', sub: 'Sehr geehrte … · Bezüglich … · Mit freundlichen Grüßen',
  sections: [
    { h: 'Structura unui e-mail de lucru', html: `<ul><li><b>Salut:</b> Sehr geehrte Frau Klein, / Sehr geehrter Herr Weber, / Sehr geehrte Damen und Herren, · informal: Hallo Anna, / Liebe Kolleginnen und Kollegen,</li>
<li><b>Motiv:</b> ich schreibe Ihnen wegen … / bezüglich Ihrer Anfrage … / vielen Dank für Ihre Nachricht.</li>
<li><b>Informație:</b> Hiermit teile ich Ihnen mit, dass … / Leider muss ich Ihnen mitteilen, dass … / Im Anhang finden Sie …</li>
<li><b>Rugăminte:</b> Könnten Sie bitte … ? / Ich wäre Ihnen dankbar, wenn … / Bitte geben Sie mir bis Freitag Bescheid.</li>
<li><b>Încheiere:</b> Für Rückfragen stehe ich Ihnen gern zur Verfügung. / Ich freue mich auf Ihre Antwort. / Mit freundlichen Grüßen (formal) · Viele Grüße / Beste Grüße (neutru)</li></ul>` },
    { h: 'Exemplu', html: `<div class="note">Sehr geehrter Herr Weber,<br>hiermit teile ich Ihnen mit, dass die Datenbank am Samstag von 22 bis 2 Uhr gewartet wird. Während dieser Zeit ist das System nicht erreichbar.<br>Für Rückfragen stehe ich Ihnen gern zur Verfügung.<br>Mit freundlichen Grüßen<br>Julia Schneider</div>` },
  ],
  exercises: [
    T('Sehr ___ Herr Weber, (salut formal)', 'geehrter'),
    T('Sehr ___ Frau Klein,', 'geehrte'),
    T('Im ___ finden Sie den Bericht.', 'Anhang'),
    T('Mit freundlichen ___', 'Grüßen'),
    T('Für Rückfragen stehe ich Ihnen gern zur ___.', 'Verfügung'),
    M('Formula cea mai formală de încheiere:', ['Viele Grüße', 'Mit freundlichen Grüßen', 'Tschüss'], 'Mit freundlichen Grüßen'),
    M('„Vă rog anunțați-mă până vineri.”', ['Bitte geben Sie mir bis Freitag Bescheid.', 'Bitte sagen Sie bis Freitag Bescheid mir.'], 'Bitte geben Sie mir bis Freitag Bescheid.'),
    O('Aștept cu plăcere răspunsul dumneavoastră.', 'Ich freue mich auf Ihre Antwort.'),
    O('Vă scriu în legătură cu comanda dumneavoastră.', 'Ich schreibe Ihnen wegen Ihrer Bestellung.'),
  ],
},
{
  id: 'b1-20', level: 'B1', title: 'Exprimarea opiniei și argumentarea', sub: 'Meiner Meinung nach … · Einerseits … andererseits',
  sections: [
    { h: 'Expresii', html: `<ul><li><b>Opinie:</b> Meiner Meinung nach … (+ verb!) · Ich finde/denke/glaube, dass … · Ich bin der Meinung, dass … · Aus meiner Sicht …</li>
<li><b>Acord:</b> Da hast du recht. · Das sehe ich auch so. · Ich stimme dir zu.</li>
<li><b>Dezacord:</b> Das sehe ich anders. · Da bin ich nicht sicher. · Ich bin dagegen, weil …</li>
<li><b>Argumente:</b> Einerseits …, andererseits … · Ein Vorteil ist, dass … · Ein Nachteil ist … · Außerdem … · Zum Beispiel …</li>
<li><b>Concluzie:</b> Zusammenfassend kann man sagen, dass … · Deshalb bin ich für …</li></ul>
<div class="note"><b>Meiner Meinung nach</b> ocupă poziția 1 → urmează verbul: <i>Meiner Meinung nach <b>ist</b> PostgreSQL die bessere Wahl.</i></div>
<ul class="ex"><li>Einerseits ist die Cloud flexibel, andererseits ist sie teuer. — Pe de o parte cloud-ul e flexibil, pe de altă parte e scump.</li><li>Ein Vorteil von Homeoffice ist, dass man keine Fahrzeit hat. — Un avantaj al muncii de acasă e că nu pierzi timp pe drum.</li></ul>` },
  ],
  exercises: [
    M('Meiner Meinung nach ___ das eine gute Idee.', ['ist', 'das ist', 'sein'], 'ist'),
    T('___ ist die Cloud flexibel, andererseits teuer. (pe de o parte)', 'Einerseits'),
    T('Da hast du ___. (dreptate)', 'recht'),
    T('Das sehe ich ___. (altfel)', 'anders'),
    T('Ich ___ dir zu. (sunt de acord)', 'stimme'),
    T('Ein ___ ist, dass man keine Fahrzeit hat. (avantaj)', 'Vorteil'),
    T('Ein ___ ist der hohe Preis. (dezavantaj)', 'Nachteil'),
    O('Din punctul meu de vedere, PostgreSQL e alegerea mai bună.', 'Meiner Meinung nach ist PostgreSQL die bessere Wahl.'),
    O('Văd lucrurile altfel.', 'Das sehe ich anders.'),
  ],
},
];
