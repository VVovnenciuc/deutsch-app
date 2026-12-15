// Lecții de gramatică B2 (partea 1)
const T = (q, a, ex = '', hint = '') => ({ t: 'type', q, a: [].concat(a), ex, hint });
const M = (q, opts, a, ex = '') => ({ t: 'mc', q, opts, a: [a], ex });
const O = (q, a, ex = '') => ({ t: 'order', q, a: [].concat(a), ex });

export default [
{
  id: 'b2-01', level: 'B2', title: 'Konjunktiv II — ireal și comparații', sub: 'als ob · als wenn · als + verb',
  sections: [
    { h: 'Recapitulare', html: `<p><b>Prezent:</b> würde + infinitiv sau formele proprii (wäre, hätte, könnte, müsste, dürfte, wüsste, käme, ginge, gäbe). <b>Trecut:</b> hätte/wäre + participiu II.</p>
<table><tr><th>funcție</th><th>exemplu</th></tr>
<tr><td>dorință ireală</td><td>Wenn ich doch mehr Zeit hätte! · Hätte ich das bloß gewusst!</td></tr>
<tr><td>condiție ireală</td><td>Wäre der Index vorhanden, liefe die Abfrage schneller.</td></tr>
<tr><td>politețe</td><td>Wären Sie so freundlich, mir das zu schicken?</td></tr>
<tr><td>presupunere prudentă</td><td>Das dürfte das Problem sein.</td></tr></table>
<p class="note">Fără <b>wenn</b>, verbul trece pe <b>locul 1</b>: <i>Hätte ich Zeit, käme ich mit.</i></p>` },
    { h: 'Comparații ireale', html: `<ul><li><b>als ob / als wenn</b> + verb la final: <i>Er tut so, als ob er alles wüsste.</i></li>
<li><b>als</b> + verb imediat după: <i>Er tut so, als wüsste er alles.</i></li>
<li>Trecut: <i>Sie sieht aus, als hätte sie die ganze Nacht gearbeitet.</i></li></ul>
<ul class="ex"><li>Es sieht so aus, als ob der Server überlastet wäre. — Pare că serverul ar fi supraîncărcat.</li><li>Er redet, als wäre er der Chef. — Vorbește de parcă ar fi șeful.</li><li>Hätten wir früher getestet, wäre das nicht passiert. — Dacă am fi testat mai devreme, nu s-ar fi întâmplat.</li></ul>` },
  ],
  exercises: [
    T('Er tut so, als ob er alles ___. (wissen, K II)', 'wüsste'),
    T('Er tut so, als ___ er alles. (wissen, K II, fără ob)', 'wüsste'),
    T('Sie sieht aus, als ___ sie nicht geschlafen. (haben)', 'hätte'),
    T('___ ich Zeit, käme ich mit. (haben, fără wenn)', 'Hätte'),
    T('Wenn der Index vorhanden ___, wäre die Abfrage schneller. (sein)', 'wäre'),
    T('Das ___ das Problem sein. (dürfen, presupunere)', 'dürfte'),
    T('Wenn es keine Backups ___, hätten wir alles verloren. (geben)', 'gäbe'),
    M('„De parcă n-ar fi auzit nimic.”', ['Als ob er nichts gehört hätte.', 'Als ob er nichts gehört hat.', 'Als hätte er nichts hören.'], 'Als ob er nichts gehört hätte.'),
    O('Vorbește de parcă ar fi șeful.', 'Er redet, als wäre er der Chef.'),
    O('Dacă am fi testat mai devreme, nu s-ar fi întâmplat.', 'Hätten wir früher getestet, wäre das nicht passiert.'),
  ],
},
{
  id: 'b2-02', level: 'B2', title: 'Vorbirea indirectă completă', sub: 'Konjunktiv I: prezent, trecut, viitor',
  sections: [
    { h: 'Forme', html: `<table><tr><th>timp</th><th>formă</th><th>exemplu</th></tr>
<tr><td>prezent</td><td>rădăcină + -e</td><td>Er sagt, er <b>habe</b> keine Zeit / er <b>komme</b> später.</td></tr>
<tr><td>trecut</td><td>habe / sei + participiu</td><td>Sie sagt, sie <b>habe</b> das Backup <b>gemacht</b> / sie <b>sei</b> krank <b>gewesen</b>.</td></tr>
<tr><td>viitor</td><td>werde + infinitiv</td><td>Er sagt, er <b>werde</b> das morgen <b>erledigen</b>.</td></tr></table>
<p>Unde Konjunktiv I e identic cu indicativul (mai ales la plural și ich), se folosește <b>Konjunktiv II</b>: <i>Sie sagen, sie <b>hätten</b> keine Zeit.</i></p>
<ul><li>Întrebări indirecte: <i>Er fragt, <b>ob</b> der Server laufe / <b>wann</b> das Update komme.</i></li><li>Imperativ indirect: <b>sollen / mögen</b>: <i>Er sagt, ich <b>solle</b> warten.</i></li></ul>
<ul class="ex"><li>Der Sprecher erklärte, die Störung sei behoben. — Purtătorul de cuvânt a explicat că defecțiunea ar fi remediată.</li><li>Laut Hersteller werde das Update nächste Woche veröffentlicht. — Potrivit producătorului, actualizarea va fi publicată săptămâna viitoare.</li></ul>` },
  ],
  exercises: [
    T('Er sagt, er ___ keine Zeit. (haben, K I)', 'habe'),
    T('Sie sagt, sie ___ krank gewesen. (sein, K I)', 'sei'),
    T('Er sagt, er ___ das morgen erledigen. (werden, K I)', 'werde'),
    T('Sie sagen, sie ___ keine Zeit. (haben — K II, pentru că K I = indicativ)', 'hätten'),
    T('Der Chef sagt, ich ___ warten. (sollen, K I)', 'solle'),
    T('Er fragt, ob der Server ___. (laufen, K I)', 'laufe'),
    T('Sie erklärte, sie ___ das Backup gemacht. (haben, K I)', 'habe'),
    M('„Spune că a venit ieri.” (vorbire indirectă)', ['Er sagt, er sei gestern gekommen.', 'Er sagt, er habe gestern gekommen.', 'Er sagt, er ist gestern kommen.'], 'Er sagt, er sei gestern gekommen.'),
    O('Purtătorul de cuvânt a explicat că defecțiunea ar fi remediată.', 'Der Sprecher erklärte, die Störung sei behoben.'),
    T('Tradu (K I): Spune că va suna mâine.', ['Er sagt, er werde morgen anrufen'], ''),
  ],
},
{
  id: 'b2-03', level: 'B2', title: 'Alternative la pasiv', sub: 'man · sich lassen · sein + zu · -bar · -lich',
  sections: [
    { h: 'Aceeași idee, altă formă', html: `<table><tr><th>pasiv cu modal</th><th>alternativă</th></tr>
<tr><td>Das Problem kann gelöst werden.</td><td>Das Problem <b>lässt sich</b> lösen. · Das Problem <b>ist</b> zu lösen. · Das Problem ist <b>lösbar</b>.</td></tr>
<tr><td>Die Regel muss beachtet werden.</td><td>Die Regel <b>ist zu</b> beachten.</td></tr>
<tr><td>Das kann man nicht erklären.</td><td>Das ist nicht <b>erklärbar</b> / unerklärlich.</td></tr>
<tr><td>Die Tür wird geöffnet.</td><td><b>Man</b> öffnet die Tür.</td></tr></table>
<div class="note"><b>sein + zu</b> = poate fi / trebuie (din context): <i>Die Formulare sind bis Freitag abzugeben.</i> (trebuie depuse) · <i>Der Fehler ist leicht zu finden.</i> (poate fi găsită)</div>
<ul class="ex"><li>Die Datenbank lässt sich problemlos migrieren. — Baza de date se poate migra fără probleme.</li><li>Die Anweisungen sind genau zu befolgen. — Instrucțiunile trebuie urmate exact.</li><li>Der Fehler ist reproduzierbar. — Eroarea poate fi reprodusă.</li></ul>` },
  ],
  exercises: [
    T('Das Problem ___ sich leicht lösen.', 'lässt'),
    T('Die Regel ist unbedingt ___ beachten.', 'zu'),
    T('Das kann man lesen → Das ist ___.', 'lesbar'),
    T('Das kann man nicht erklären → Das ist un___.', ['unerklärlich', 'erklärlich']),
    T('Die Formulare ___ bis Freitag abzugeben. (sein)', 'sind'),
    M('„Datele pot fi restaurate.” fără pasiv:', ['Die Daten lassen sich wiederherstellen.', 'Die Daten lässt wiederherstellen.', 'Die Daten sind wiederherstellen.'], 'Die Daten lassen sich wiederherstellen.'),
    M('„Der Fehler ist leicht zu finden” înseamnă:', ['Eroarea poate fi găsită ușor.', 'Eroarea trebuie găsită ușor.', 'Eroarea a fost găsită.'], 'Eroarea poate fi găsită ușor.'),
    O('Baza de date se poate migra fără probleme.', 'Die Datenbank lässt sich problemlos migrieren.'),
    O('Instrucțiunile trebuie urmate exact.', 'Die Anweisungen sind genau zu befolgen.'),
    T('Transformă: Das kann man nicht reparieren → Das ist nicht ___.', 'reparierbar'),
  ],
},
{
  id: 'b2-04', level: 'B2', title: 'Atributul extins cu participiu', sub: 'die seit Jahren steigenden Kosten',
  sections: [
    { h: 'Propoziția relativă „comprimată”', html: `<p>În textele scrise, o propoziție relativă se poate transforma într-un <b>atribut înaintea substantivului</b>, cu participiul la final:</p>
<table><tr><th>relativă</th><th>atribut extins</th></tr>
<tr><td>die Kosten, <b>die seit Jahren steigen</b></td><td>die <b>seit Jahren steigenden</b> Kosten (part. I = activ, simultan)</td></tr>
<tr><td>das Backup, <b>das gestern erstellt wurde</b></td><td>das <b>gestern erstellte</b> Backup (part. II = pasiv / încheiat)</td></tr>
<tr><td>der Server, <b>der nachts ausgefallen ist</b></td><td>der <b>nachts ausgefallene</b> Server</td></tr>
<tr><td>die Aufgabe, <b>die noch zu erledigen ist</b></td><td>die <b>noch zu erledigende</b> Aufgabe (zu + part. I = trebuie făcut)</td></tr></table>
<p>Participiul se declină ca un adjectiv. Citește atributul <b>de la substantiv înapoi</b>.</p>
<ul class="ex"><li>Die von uns entwickelte Lösung spart Zeit. — Soluția dezvoltată de noi economisește timp.</li><li>Die ständig wachsende Datenmenge ist ein Problem. — Volumul de date în continuă creștere e o problemă.</li><li>Die zu prüfenden Daten liegen im Ordner. — Datele de verificat sunt în folder.</li></ul>` },
  ],
  exercises: [
    T('die Kosten, die steigen → die ___ Kosten (part. I)', 'steigenden'),
    T('das Backup, das gestern erstellt wurde → das gestern ___ Backup', 'erstellte'),
    T('der Server, der ausgefallen ist → der ___ Server', 'ausgefallene'),
    T('die Daten, die zu prüfen sind → die zu ___ Daten', 'prüfenden'),
    T('die Lösung, die von uns entwickelt wurde → die von uns ___ Lösung', 'entwickelte'),
    M('„die ständig wachsende Datenmenge” =', ['volumul de date în continuă creștere', 'volumul de date care a crescut', 'volumul de date care trebuie să crească'], 'volumul de date în continuă creștere'),
    M('„die noch zu erledigende Aufgabe” =', ['sarcina încă de făcut', 'sarcina deja făcută', 'sarcina care se face acum'], 'sarcina încă de făcut'),
    O('Soluția dezvoltată de noi economisește timp.', 'Die von uns entwickelte Lösung spart Zeit.'),
    T('der Server, der seit Tagen läuft → der seit Tagen ___ Server', 'laufende'),
  ],
},
{
  id: 'b2-05', level: 'B2', title: 'Nominalizare și verbalizare', sub: 'stilul formal: wegen der Erhöhung … / weil … erhöht wurde',
  sections: [
    { h: 'Două stiluri', html: `<p>Textele oficiale și rapoartele folosesc <b>substantive</b> (stil nominal); vorbirea folosește <b>verbe</b> (stil verbal). La B2 trebuie să poți trece dintr-unul în altul.</p>
<table><tr><th>verbal</th><th>nominal</th></tr>
<tr><td>Weil die Preise erhöht wurden, …</td><td><b>Wegen der Erhöhung</b> der Preise …</td></tr>
<tr><td>Nachdem das System installiert war, …</td><td><b>Nach der Installation</b> des Systems …</td></tr>
<tr><td>Wenn ein Fehler auftritt, …</td><td><b>Bei Auftreten</b> eines Fehlers …</td></tr>
<tr><td>Obwohl es Probleme gab, …</td><td><b>Trotz</b> der Probleme …</td></tr>
<tr><td>Damit die Daten geschützt werden, …</td><td><b>Zum Schutz</b> der Daten …</td></tr>
<tr><td>Während wir migrieren, …</td><td><b>Während der Migration</b> …</td></tr></table>
<div class="tip">Conjuncție → prepoziție: weil → wegen/aufgrund · wenn → bei · nachdem → nach · bevor → vor · obwohl → trotz · damit/um…zu → zu/für · während → während. Complementul verbului devine <b>genitiv</b>: die Daten schützen → der Schutz <b>der Daten</b>.</div>` },
  ],
  exercises: [
    T('Weil die Preise erhöht wurden → Wegen der ___ der Preise', 'Erhöhung'),
    T('Nachdem das System installiert war → Nach der ___ des Systems', 'Installation'),
    T('Wenn ein Fehler auftritt → ___ Auftreten eines Fehlers', 'Bei'),
    T('Obwohl es Probleme gab → ___ der Probleme', 'Trotz'),
    T('Damit die Daten geschützt werden → Zum ___ der Daten', 'Schutz'),
    T('Bevor wir das Update einspielen → ___ dem Einspielen des Updates', 'Vor'),
    M('Nominal: „Weil der Server ausgefallen ist, …”', ['Wegen des Ausfalls des Servers …', 'Wegen der Server ausgefallen …', 'Bei Ausfall dem Server …'], 'Wegen des Ausfalls des Servers …'),
    M('Verbal: „Nach Abschluss der Arbeiten …”', ['Nachdem die Arbeiten abgeschlossen waren, …', 'Weil die Arbeiten abgeschlossen sind, …', 'Obwohl die Arbeiten abgeschlossen waren, …'], 'Nachdem die Arbeiten abgeschlossen waren, …'),
    O('În timpul migrării sistemul e offline.', 'Während der Migration ist das System offline.'),
    T('Nominal: um Kosten zu sparen → zur ___ von Kosten', 'Einsparung'),
  ],
},
{
  id: 'b2-06', level: 'B2', title: 'Expresii verbale fixe (Funktionsverbgefüge)', sub: 'zur Verfügung stellen · eine Entscheidung treffen',
  sections: [
    { h: 'Substantiv + verb „gol”', html: `<p>În limbajul formal, multe verbe se exprimă printr-un <b>substantiv + verb</b> fix. Sensul vine din substantiv.</p>
<table><tr><th>expresie</th><th>= verb simplu</th><th>română</th></tr>
<tr><td>eine Entscheidung treffen</td><td>entscheiden</td><td>a lua o decizie</td></tr>
<tr><td>zur Verfügung stellen</td><td>bereitstellen</td><td>a pune la dispoziție</td></tr>
<tr><td>in Frage kommen</td><td>möglich sein</td><td>a intra în discuție</td></tr>
<tr><td>Kritik üben an</td><td>kritisieren</td><td>a critica</td></tr>
<tr><td>einen Antrag stellen</td><td>beantragen</td><td>a depune o cerere</td></tr>
<tr><td>in Kraft treten</td><td>gültig werden</td><td>a intra în vigoare</td></tr>
<tr><td>zum Ausdruck bringen</td><td>ausdrücken</td><td>a exprima</td></tr>
<tr><td>Rücksicht nehmen auf</td><td>berücksichtigen</td><td>a ține cont de</td></tr>
<tr><td>in Anspruch nehmen</td><td>nutzen</td><td>a folosi / a solicita</td></tr>
<tr><td>Bescheid geben</td><td>informieren</td><td>a anunța</td></tr>
<tr><td>eine Rolle spielen</td><td>wichtig sein</td><td>a juca un rol</td></tr>
<tr><td>zu Ende bringen</td><td>beenden</td><td>a duce la capăt</td></tr>
<tr><td>in Betrieb nehmen</td><td>starten</td><td>a pune în funcțiune</td></tr>
<tr><td>Maßnahmen ergreifen</td><td>handeln</td><td>a lua măsuri</td></tr></table>` },
  ],
  exercises: [
    T('Wir müssen eine Entscheidung ___.', 'treffen'),
    T('Die Firma stellt uns die Server zur ___.', 'Verfügung'),
    T('Das Gesetz tritt im Januar in ___.', 'Kraft'),
    T('Diese Lösung kommt nicht in ___.', 'Frage'),
    T('Ich möchte einen Antrag ___.', 'stellen'),
    T('Wir nehmen das neue System in ___.', 'Betrieb'),
    T('Geld spielt keine ___.', 'Rolle'),
    T('Die Regierung muss Maßnahmen ___.', 'ergreifen'),
    M('„a ține cont de colegi”:', ['Rücksicht nehmen auf die Kollegen', 'Rücksicht geben auf die Kollegen', 'Rücksicht machen die Kollegen'], 'Rücksicht nehmen auf die Kollegen'),
    M('„Kritik üben an” =', ['a critica', 'a exersa critica', 'a accepta critica'], 'a critica'),
  ],
},
{
  id: 'b2-07', level: 'B2', title: 'Conjuncții avansate', sub: 'indem · sodass · so … dass · wobei · sofern · je nachdem',
  sections: [
    { h: 'Mod, consecință, condiție', html: `<table><tr><th>conj.</th><th>sens</th><th>exemplu</th></tr>
<tr><td>indem</td><td>prin faptul că (mod)</td><td>Man spart Zeit, indem man Aufgaben automatisiert.</td></tr>
<tr><td>dadurch, dass</td><td>prin faptul că</td><td>Dadurch, dass wir Indizes angelegt haben, ist die Abfrage schneller.</td></tr>
<tr><td>sodass / so …, dass</td><td>astfel încât</td><td>Der Server war so überlastet, dass er abstürzte.</td></tr>
<tr><td>sofern / falls</td><td>cu condiția să / în caz că</td><td>Sofern keine Fehler auftreten, sind wir um 22 Uhr fertig.</td></tr>
<tr><td>je nachdem, ob/wie</td><td>în funcție de</td><td>Je nachdem, wie groß die Datenbank ist, dauert das Backup lange.</td></tr>
<tr><td>wobei</td><td>deși / iar (restricție)</td><td>Das Update war erfolgreich, wobei es ein paar Warnungen gab.</td></tr>
<tr><td>ohne dass</td><td>fără ca</td><td>Er hat das geändert, ohne dass jemand es wusste.</td></tr>
<tr><td>(an)statt dass</td><td>în loc ca</td><td>Statt dass er hilft, beschwert er sich.</td></tr>
<tr><td>soweit / soviel</td><td>din câte</td><td>Soweit ich weiß, ist das Backup fertig.</td></tr></table>` },
  ],
  exercises: [
    M('Man spart Zeit, ___ man Aufgaben automatisiert.', ['indem', 'sodass', 'sofern'], 'indem'),
    M('Der Server war so überlastet, ___ er abstürzte.', ['dass', 'indem', 'wobei'], 'dass'),
    M('___ keine Fehler auftreten, sind wir um 22 Uhr fertig.', ['Sofern', 'Indem', 'Wobei'], 'Sofern'),
    M('___ wie groß die Datenbank ist, dauert es lange.', ['Je nachdem,', 'Sodass', 'Indem'], 'Je nachdem,'),
    M('Er hat das geändert, ___ jemand es wusste.', ['ohne dass', 'indem', 'sodass'], 'ohne dass'),
    M('___ ich weiß, ist das Backup fertig.', ['Soweit', 'Sodass', 'Indem'], 'Soweit'),
    T('___, dass wir Indizes angelegt haben, ist die Abfrage schneller. (prin faptul că)', 'Dadurch'),
    O('Economisești timp automatizând sarcinile.', 'Man spart Zeit, indem man Aufgaben automatisiert.'),
    O('Din câte știu, backup-ul e gata.', 'Soweit ich weiß, ist das Backup fertig.'),
  ],
},
{
  id: 'b2-08', level: 'B2', title: 'Concesie și opoziție', sub: 'obwohl · dennoch · zwar … aber · während · wohingegen',
  sections: [
    { h: 'Opoziție și concesie', html: `<table><tr><th>tip</th><th>cuvinte</th><th>exemplu</th></tr>
<tr><td>conjuncții (verb final)</td><td>obwohl, obgleich, wenngleich, während, wohingegen</td><td>Während MySQL weit verbreitet ist, bietet PostgreSQL mehr Funktionen.</td></tr>
<tr><td>adverbe (verb poz. 2)</td><td>trotzdem, dennoch, allerdings, jedoch, dagegen, hingegen</td><td>Das System ist alt, dennoch läuft es stabil.</td></tr>
<tr><td>prepoziții (gen.)</td><td>trotz, ungeachtet</td><td>Trotz intensiver Tests trat der Fehler auf.</td></tr>
<tr><td>perechi</td><td>zwar … aber · auch wenn · selbst wenn</td><td>Die Lösung ist zwar teuer, aber effektiv. · Selbst wenn wir sofort anfangen, schaffen wir es nicht.</td></tr></table>
<div class="note"><b>während</b> are două sensuri: temporal („în timp ce”) și adversativ („pe când”): <i>Während ich arbeite, hört er Musik</i> (temporal) · <i>Während er viel verdient, verdiene ich wenig</i> (opoziție).</div>` },
  ],
  exercises: [
    M('Das System ist alt, ___ läuft es stabil.', ['dennoch', 'obwohl', 'während'], 'dennoch'),
    M('___ intensiver Tests trat der Fehler auf.', ['Trotz', 'Obwohl', 'Dennoch'], 'Trotz'),
    M('Die Lösung ist ___ teuer, aber effektiv.', ['zwar', 'trotz', 'obwohl'], 'zwar'),
    M('___ wir sofort anfangen, schaffen wir es nicht.', ['Selbst wenn', 'Dennoch', 'Trotz'], 'Selbst wenn'),
    M('Er verdient viel, ___ ich wenig verdiene.', ['wohingegen', 'dennoch', 'trotzdem'], 'wohingegen'),
    T('___ es regnete, fuhren wir los. (deși)', ['Obwohl', 'Obgleich']),
    T('Es regnete, ___ fuhren wir los. (totuși)', ['trotzdem', 'dennoch']),
    O('Deși e scump, e eficient.', 'Obwohl es teuer ist, ist es effektiv.'),
    O('Sistemul e vechi, totuși merge stabil.', 'Das System ist alt, dennoch läuft es stabil.'),
  ],
},
{
  id: 'b2-09', level: 'B2', title: 'Prepoziții cu genitiv (stil formal)', sub: 'aufgrund · angesichts · hinsichtlich · infolge · mithilfe · anhand',
  sections: [
    { h: 'Listă de bază B2', html: `<table><tr><th>prep.</th><th>sens</th><th>exemplu</th></tr>
<tr><td>aufgrund</td><td>din cauza / pe baza</td><td>aufgrund technischer Probleme</td></tr>
<tr><td>angesichts</td><td>având în vedere</td><td>angesichts der hohen Kosten</td></tr>
<tr><td>hinsichtlich / bezüglich</td><td>în ceea ce privește</td><td>bezüglich Ihrer Anfrage</td></tr>
<tr><td>infolge</td><td>ca urmare a</td><td>infolge eines Stromausfalls</td></tr>
<tr><td>mithilfe</td><td>cu ajutorul</td><td>mithilfe eines Skripts</td></tr>
<tr><td>anhand</td><td>pe baza (unor date)</td><td>anhand der Protokolle</td></tr>
<tr><td>zugunsten</td><td>în favoarea</td><td>zugunsten der Kunden</td></tr>
<tr><td>innerhalb / außerhalb</td><td>în interiorul / în afara</td><td>innerhalb von 24 Stunden / außerhalb der Geschäftszeiten</td></tr>
<tr><td>anlässlich</td><td>cu ocazia</td><td>anlässlich des Jubiläums</td></tr>
<tr><td>laut / gemäß</td><td>conform (+ Dat)</td><td>laut Vertrag, gemäß der Richtlinie</td></tr></table>
<ul class="ex"><li>Aufgrund technischer Probleme ist der Dienst nicht verfügbar. — Din cauza unor probleme tehnice, serviciul nu e disponibil.</li><li>Anhand der Protokolle konnten wir die Ursache finden. — Pe baza log-urilor am putut găsi cauza.</li><li>Bezüglich Ihrer Anfrage teile ich Ihnen mit, … — În legătură cu solicitarea dumneavoastră vă comunic …</li></ul>` },
  ],
  exercises: [
    T('___ technischer Probleme ist der Dienst offline. (din cauza)', 'Aufgrund'),
    T('___ der hohen Kosten verzichten wir darauf. (având în vedere)', 'Angesichts'),
    T('___ Ihrer Anfrage teile ich Ihnen mit … (în legătură cu)', ['Bezüglich', 'Hinsichtlich']),
    T('___ eines Stromausfalls fiel das System aus. (ca urmare a)', 'Infolge'),
    T('___ eines Skripts automatisieren wir das. (cu ajutorul)', 'Mithilfe'),
    T('___ der Protokolle fanden wir die Ursache. (pe baza)', 'Anhand'),
    T('Aufgrund ___ Fehlers (ein) ist die Seite offline.', 'eines'),
    M('„conform contractului”:', ['laut Vertrag', 'angesichts Vertrag', 'mithilfe Vertrag'], 'laut Vertrag'),
    O('Din cauza unor probleme tehnice, serviciul nu e disponibil.', 'Aufgrund technischer Probleme ist der Dienst nicht verfügbar.'),
  ],
},
{
  id: 'b2-10', level: 'B2', title: 'Adjective și substantive cu prepoziție', sub: 'abhängig von · stolz auf · Interesse an',
  sections: [
    { h: 'Adjective', html: `<table><tr><th>adjectiv + prep.</th><th>caz</th><th>română</th></tr>
<tr><td>abhängig von</td><td>Dat</td><td>dependent de</td></tr>
<tr><td>stolz auf</td><td>Akk</td><td>mândru de</td></tr>
<tr><td>interessiert an</td><td>Dat</td><td>interesat de</td></tr>
<tr><td>verantwortlich für</td><td>Akk</td><td>responsabil de</td></tr>
<tr><td>zufrieden mit</td><td>Dat</td><td>mulțumit de</td></tr>
<tr><td>bekannt für</td><td>Akk</td><td>cunoscut pentru</td></tr>
<tr><td>überzeugt von</td><td>Dat</td><td>convins de</td></tr>
<tr><td>gespannt auf</td><td>Akk</td><td>curios (nerăbdător) să</td></tr>
<tr><td>enttäuscht von</td><td>Dat</td><td>dezamăgit de</td></tr>
<tr><td>bereit zu</td><td>Dat</td><td>pregătit să</td></tr></table>` },
    { h: 'Substantive', html: `<p>das Interesse an (Dat) · die Angst vor (Dat) · die Lust auf (Akk) · die Erfahrung mit (Dat) · der Grund für (Akk) · die Frage nach (Dat) · die Kritik an (Dat) · der Einfluss auf (Akk) · die Voraussetzung für (Akk) · die Bitte um (Akk)</p>
<ul class="ex"><li>Ich bin für die Datenbanken verantwortlich. — Răspund de bazele de date.</li><li>Ich habe viel Erfahrung mit PostgreSQL. — Am multă experiență cu PostgreSQL.</li><li>Was ist der Grund für den Ausfall? — Care e motivul căderii?</li><li>Ich bin gespannt auf das Ergebnis. — Sunt curios de rezultat.</li></ul>` },
  ],
  exercises: [
    T('Das ist ___ Wetter abhängig. (von + dem)', 'vom'),
    T('Ich bin stolz ___ mein Team.', 'auf'),
    T('Sie ist an dem Projekt ___. (interesat)', 'interessiert'),
    T('Ich bin ___ die Backups verantwortlich.', 'für'),
    T('Ich habe viel Erfahrung ___ PostgreSQL.', 'mit'),
    T('Was ist der Grund ___ den Ausfall?', 'für'),
    T('Er hat Angst ___ Fehlern.', 'vor'),
    T('Ich bin gespannt ___ das Ergebnis.', 'auf'),
    M('Ich bin mit dem Ergebnis ___.', ['zufrieden', 'stolz', 'gespannt'], 'zufrieden'),
    M('„influența asupra pieței”:', ['der Einfluss auf den Markt', 'der Einfluss an den Markt', 'der Einfluss von dem Markt'], 'der Einfluss auf den Markt'),
  ],
},
];
