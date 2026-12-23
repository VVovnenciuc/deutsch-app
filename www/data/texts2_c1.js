// Texte și dialoguri suplimentare C1 (câte două pe capitol). Format: textdsl.js
import { parse } from './textdsl.js';
export default parse(`
@k-c1-1|Gespräch|Die Verhandlung
Einkäuferin: Herr Stahl, bei allem Respekt, eine Preissteigerung von zwölf Prozent ist für uns nicht tragbar.
Stahl: Ich verstehe Ihre Bedenken. Angesichts der Rohstoffpreise bleibt uns jedoch kaum Spielraum.
Einkäuferin: Dann sollten wir über das Volumen sprechen. Angenommen, wir binden uns für drei Jahre, was wäre dann denkbar?
Stahl: Unter dieser Voraussetzung könnte ich Ihnen mit sieben Prozent entgegenkommen.
Einkäuferin: Fünf, und wir übernehmen die Transportkosten.
Stahl: Sechs, sofern Sie innerhalb von vierzehn Tagen zahlen.
Einkäuferin: Vorbehaltlich der Zustimmung meiner Geschäftsführung, einverstanden.
=
Responsabila de achiziții: Domnule Stahl, cu tot respectul, o creștere de preț de doisprezece la sută nu e suportabilă pentru noi.
Stahl: Vă înțeleg rezervele. Având în vedere prețurile materiilor prime, abia dacă avem loc de manevră.
Responsabila de achiziții: Atunci ar trebui să vorbim despre volum. Presupunând că ne angajăm pentru trei ani, ce ar fi posibil?
Stahl: În această condiție, v-aș putea veni în întâmpinare cu șapte la sută.
Responsabila de achiziții: Cinci, și preluăm noi costurile de transport.
Stahl: Șase, cu condiția să plătiți în paisprezece zile.
Responsabila de achiziții: Sub rezerva acordului conducerii mele, de acord.
?Womit begründet Herr Stahl die Erhöhung?|Cu ce justifică domnul Stahl majorarea?|mit den Rohstoffpreisen|mit höheren Löhnen|mit neuen Steuern
-Sie einigen sich auf fünf Prozent.|Se înțeleg la cinci la sută.
?Was bietet die Einkäuferin an?|Ce oferă responsabila de achiziții?|eine längere Vertragsbindung|eine sofortige Barzahlung|einen neuen Kunden
+Die Geschäftsführung muss noch zustimmen.|Conducerea trebuie să-și dea încă acordul.
*Angesichts der Rohstoffpreise bleibt uns jedoch kaum Spielraum.
*Dann sollten wir über das Volumen sprechen.
@k-c1-1|Kommentar|Lob ist kein Führungsinstrument
Kaum ein Seminar für Führungskräfte kommt ohne den Rat aus, häufiger zu loben. Dabei wird übersehen, dass Lob stets ein Gefälle voraussetzt: Wer lobt, beurteilt. Mitarbeitende spüren sehr genau, ob eine Anerkennung ihnen gilt oder lediglich dazu dient, sie bei Laune zu halten. Weitaus wirksamer als das routinierte „Gut gemacht“ ist aufrichtiges Interesse. Wer fragt, wie jemand auf eine Lösung gekommen ist, zeigt Wertschätzung, ohne ein Zeugnis auszustellen. Das soll nicht heißen, dass man auf Dank verzichten sollte. Ein konkreter, zeitnaher Dank schadet nie. Er ersetzt allerdings weder ein angemessenes Gehalt noch die Möglichkeit, eigene Entscheidungen zu treffen.
=
Aproape niciun seminar pentru manageri nu se lipsește de sfatul de a lăuda mai des. Se trece însă cu vederea că lauda presupune mereu o diferență de nivel: cine laudă, judecă. Angajații simt foarte exact dacă o apreciere îi vizează pe ei sau servește doar la a-i ține bine dispuși. Mult mai eficient decât rutinatul „Bravo” este interesul sincer. Cine întreabă cum a ajuns cineva la o soluție arată prețuire fără să dea note. Asta nu înseamnă că ar trebui să renunțăm la mulțumiri. O mulțumire concretă și promptă nu strică niciodată. Ea nu înlocuiește însă nici un salariu potrivit, nici posibilitatea de a lua propriile decizii.
?Was setzt Lob nach Ansicht des Autors voraus?|Ce presupune lauda, după părerea autorului?|ein Gefälle zwischen den Beteiligten|eine enge Freundschaft|einen großen Erfolg
+Interesse zu zeigen hält der Autor für wirksamer.|Autorul consideră mai eficient să arăți interes.
-Der Autor rät, auf Dank ganz zu verzichten.|Autorul sfătuiește să renunțăm complet la mulțumiri.
?Was kann Dank nicht ersetzen?|Ce nu poate înlocui mulțumirea?|ein angemessenes Gehalt|ein Seminar|ein Zeugnis
*Wer lobt, beurteilt.
*Ein konkreter, zeitnaher Dank schadet nie.
@k-c1-2|Interview|Wenn Ergebnisse ausbleiben
Moderatorin: Frau Professorin Adler, Sie haben eine Zeitschrift für gescheiterte Experimente gegründet. Warum?
Adler: Weil negative Ergebnisse in der Regel in der Schublade verschwinden. Andere wiederholen dann ahnungslos denselben Versuch.
Moderatorin: Woran liegt das?
Adler: Am Belohnungssystem. Veröffentlicht wird, was überrascht. Ein ausgebliebener Effekt gilt als uninteressant, obwohl er ebenso aussagekräftig sein kann.
Moderatorin: Schadet es nicht dem Ruf, Misserfolge offenzulegen?
Adler: Diese Befürchtung höre ich oft. Meiner Erfahrung nach verhält es sich umgekehrt: Wer transparent arbeitet, gewinnt an Glaubwürdigkeit.
Moderatorin: Was müsste sich ändern?
Adler: Studien sollten angemeldet werden, bevor die Daten erhoben sind.
=
Moderatoarea: Doamnă profesoară Adler, ați fondat o revistă pentru experimente eșuate. De ce?
Adler: Pentru că rezultatele negative dispar de regulă în sertar. Alții repetă apoi, fără să știe, același experiment.
Moderatoarea: Care e cauza?
Adler: Sistemul de recompense. Se publică ceea ce surprinde. Un efect absent e considerat neinteresant, deși poate fi la fel de grăitor.
Moderatoarea: Nu dăunează reputației să-ți dezvălui eșecurile?
Adler: Aud des această temere. Din experiența mea e invers: cine lucrează transparent câștigă în credibilitate.
Moderatoarea: Ce ar trebui să se schimbe?
Adler: Studiile ar trebui înregistrate înainte ca datele să fie culese.
?Was passiert meist mit negativen Ergebnissen?|Ce se întâmplă de regulă cu rezultatele negative?|Sie werden nicht veröffentlicht.|Sie werden gefälscht.|Sie werden gut bezahlt.
-Transparenz schadet laut Adler dem Ruf.|Transparența dăunează reputației, spune Adler.
+Ausgebliebene Effekte können aussagekräftig sein.|Efectele absente pot fi grăitoare.
?Was fordert Frau Adler?|Ce cere doamna Adler?|Studien vorab anzumelden|weniger Studien|mehr Geld für Zeitschriften
*Veröffentlicht wird, was überrascht.
*Wer transparent arbeitet, gewinnt an Glaubwürdigkeit.
@k-c1-2|Sachtext|Der Zufall im Labor
Als Alexander Fleming 1928 aus dem Urlaub zurückkehrte, hatte sich in einer seiner Schalen Schimmel gebildet, in dessen Umgebung keine Bakterien mehr wuchsen. Die Entdeckung des Penizillins gilt seither als Musterbeispiel für den glücklichen Zufall in der Wissenschaft. Diese Darstellung greift jedoch zu kurz. Verschimmelte Proben hatten vor Fleming bereits andere bemerkt und weggeworfen. Entscheidend war nicht der Zufall allein, sondern ein Beobachter, der die Abweichung als bedeutsam erkannte. Überdies vergingen mehr als zehn Jahre, bis es einem Team in Oxford gelang, den Wirkstoff in brauchbaren Mengen herzustellen. Der Zufall liefert demnach bestenfalls den Anstoß; der Rest ist Vorwissen, Hartnäckigkeit und Zusammenarbeit.
=
Când Alexander Fleming s-a întors din concediu în 1928, într-unul din vasele lui se formase mucegai, în jurul căruia nu mai creșteau bacterii. Descoperirea penicilinei e considerată de atunci exemplul clasic al întâmplării fericite în știință. Prezentarea aceasta e însă prea simplă. Probe mucegăite observaseră și alții înainte de Fleming și le aruncaseră. Decisivă n-a fost doar întâmplarea, ci un observator care a recunoscut abaterea ca fiind importantă. În plus, au trecut mai mult de zece ani până când o echipă din Oxford a reușit să producă substanța în cantități utilizabile. Întâmplarea oferă deci în cel mai bun caz impulsul; restul e cunoaștere prealabilă, perseverență și colaborare.
?Was kritisiert der Text an der bekannten Geschichte?|Ce critică textul la povestea cunoscută?|Sie überbewertet den Zufall.|Sie nennt ein falsches Land.|Sie vergisst Flemings Namen.
+Andere Forscher hatten Schimmel in Proben weggeworfen.|Alți cercetători aruncaseră probele mucegăite.
-Das Medikament war sofort in großen Mengen verfügbar.|Medicamentul a fost imediat disponibil în cantități mari.
?Was war neben dem Zufall entscheidend?|Ce a fost decisiv pe lângă întâmplare?|ein aufmerksamer Beobachter|ein teures Labor|ein langer Urlaub
*Diese Darstellung greift jedoch zu kurz.
*Der Zufall liefert demnach bestenfalls den Anstoß.
@k-c1-3|Gespräch|Wem gehört die Innenstadt?
Moderator: Leere Schaufenster, sinkende Umsätze: Stirbt die Innenstadt?
Stadtplanerin: Sie stirbt nicht, sie häutet sich. Ihre Verengung auf den Handel war historisch gesehen ohnehin eine Ausnahme.
Kaufmann: Das sagt sich leicht, wenn man keine Miete zu erwirtschaften hat. Ohne Kundschaft gibt es auch keine Belebung.
Stadtplanerin: Gewiss. Nur kommen die Menschen nicht zurück, weil wir sie dazu auffordern, sondern weil sie dort etwas erleben.
Kaufmann: Woran denken Sie konkret?
Stadtplanerin: An Bibliotheken, Werkstätten, Wohnungen über den Läden. Und an Bänke, auf denen man sitzen darf, ohne etwas zu bestellen.
Kaufmann: Gegen Wohnungen hätte ich nichts einzuwenden, vorausgesetzt, die Lieferzufahrt bleibt gewährleistet.
=
Moderatorul: Vitrine goale, vânzări în scădere: moare centrul orașului?
Urbanista: Nu moare, își schimbă pielea. Restrângerea lui la comerț a fost oricum, istoric vorbind, o excepție.
Comerciantul: Ușor de zis când nu trebuie să scoți banii de chirie. Fără clienți nu există nici animație.
Urbanista: Desigur. Doar că oamenii nu se întorc pentru că îi îndemnăm noi, ci pentru că trăiesc acolo ceva.
Comerciantul: La ce vă gândiți concret?
Urbanista: La biblioteci, ateliere, locuințe deasupra magazinelor. Și la bănci pe care ai voie să stai fără să comanzi ceva.
Comerciantul: Împotriva locuințelor n-aș avea nimic de obiectat, cu condiția ca accesul pentru aprovizionare să fie asigurat.
?Wie sieht die Stadtplanerin die Lage?|Cum vede urbanista situația?|als Wandel|als endgültigen Verfall|als Erfolg des Handels
+Sie möchte Sitzplätze ohne Konsumzwang.|Vrea locuri de stat fără obligația de a consuma.
-Der Kaufmann lehnt Wohnungen grundsätzlich ab.|Comerciantul respinge din principiu locuințele.
?Welche Bedingung stellt der Kaufmann?|Ce condiție pune comerciantul?|Die Lieferzufahrt muss möglich bleiben.|Die Mieten müssen steigen.|Es darf keine Bibliothek geben.
*Ohne Kundschaft gibt es auch keine Belebung.
*Sie stirbt nicht, sie häutet sich.
@k-c1-3|Essay|Die Kunst, nicht dazuzugehören
Wer in ein anderes Land zieht, verliert zunächst eine Selbstverständlichkeit, die er zuvor gar nicht bemerkt hatte: die Fähigkeit, nebenbei zu verstehen. Witze, Andeutungen, das Schweigen an der falschen Stelle, all dies will plötzlich entschlüsselt werden. Man mag darin einen Mangel sehen. Mit der Zeit erweist sich die Distanz jedoch als eine besondere Form der Aufmerksamkeit. Wer nicht ganz dazugehört, dem fällt auf, was den anderen längst unsichtbar geworden ist: dass man hier an der roten Ampel wartet, obwohl weit und breit kein Auto zu sehen ist, oder dass „Wir müssen mal telefonieren“ keineswegs eine Verabredung bedeutet. Vielleicht besteht Ankommen nicht darin, diesen Blick abzulegen, sondern ihn behalten zu dürfen.
=
Cine se mută în altă țară pierde mai întâi un lucru de la sine înțeles, pe care nici nu-l observase: capacitatea de a înțelege în treacăt. Glume, aluzii, tăcerea în locul nepotrivit, toate cer deodată să fie descifrate. Se poate vedea în asta o lipsă. Cu timpul însă distanța se dovedește o formă aparte de atenție. Cine nu aparține pe deplin observă ceea ce pentru ceilalți a devenit demult invizibil: că aici se așteaptă la semaforul roșu, deși nu se vede nicio mașină cât vezi cu ochii, sau că „Trebuie să vorbim la telefon cândva” nu înseamnă nicidecum o întâlnire stabilită. Poate că a ajunge undeva nu înseamnă să renunți la această privire, ci să ai voie s-o păstrezi.
?Was verliert man laut Text zuerst?|Ce pierzi întâi, conform textului?|das mühelose Verstehen im Alltag|die eigene Sprache|die alten Freunde
-Der Autor betrachtet die Distanz nur als Nachteil.|Autorul vede distanța doar ca dezavantaj.
+Außenstehende bemerken, was Einheimischen nicht mehr auffällt.|Cei din afară observă ce localnicii nu mai remarcă.
?Was bedeutet Ankommen für den Autor?|Ce înseamnă pentru autor să ajungi undeva?|den besonderen Blick behalten zu dürfen|alle Regeln zu vergessen|keinen Akzent mehr zu haben
*Man mag darin einen Mangel sehen.
*Mit der Zeit erweist sich die Distanz jedoch als eine besondere Form der Aufmerksamkeit.
@k-c1-4|Gespräch|Faire Schokolade?
Journalist: Frau Mbeki, auf Ihrer Schokolade steht kein Siegel. Weshalb verzichten Sie darauf?
Mbeki: Weil wir über die Mindeststandards hinausgehen. Wir kaufen direkt bei zwei Kooperativen in Ghana und legen sämtliche Preise offen.
Journalist: Verbraucher müssen Ihnen also glauben.
Mbeki: Sie können es nachprüfen. Unsere Verträge stehen im Netz.
Journalist: Eine Tafel kostet dafür fünf Euro. Wer kann sich das leisten?
Mbeki: Der Einwand ist berechtigt. Billige Schokolade ist allerdings nur deshalb billig, weil andere den Preis zahlen.
Journalist: Halten Sie strengere Gesetze für sinnvoll?
Mbeki: Unbedingt. Es kann nicht sein, dass ausgerechnet diejenigen im Nachteil sind, die sich anständig verhalten.
=
Jurnalistul: Doamnă Mbeki, pe ciocolata dvs. nu apare nicio certificare. De ce renunțați la ea?
Mbeki: Pentru că depășim standardele minime. Cumpărăm direct de la două cooperative din Ghana și facem publice toate prețurile.
Jurnalistul: Deci consumatorii trebuie să vă creadă pe cuvânt.
Mbeki: Pot verifica. Contractele noastre sunt pe internet.
Jurnalistul: În schimb o tabletă costă cinci euro. Cine își permite asta?
Mbeki: Obiecția e îndreptățită. Ciocolata ieftină e însă ieftină doar pentru că plătesc alții prețul.
Jurnalistul: Considerați utile legi mai stricte?
Mbeki: Neapărat. Nu se poate ca tocmai cei care se poartă corect să fie dezavantajați.
?Warum trägt die Schokolade kein Siegel?|De ce nu are ciocolata certificare?|Die Firma übertrifft die Standards.|Das Siegel wurde abgelehnt.|Die Verträge sind geheim.
+Die Verträge sind öffentlich einsehbar.|Contractele pot fi consultate public.
-Frau Mbeki hält den Einwand zum Preis für unsinnig.|Doamna Mbeki consideră absurdă obiecția despre preț.
?Warum wünscht sie strengere Gesetze?|De ce vrea legi mai stricte?|damit faire Firmen nicht benachteiligt sind|damit Schokolade billiger wird|damit Importe verboten werden
*Der Einwand ist berechtigt.
*Unsere Verträge stehen im Netz.
@k-c1-4|Wirtschaftsbericht|Das Schiff, das querstand
Im März 2021 blockierte ein einziges Containerschiff sechs Tage lang den Suezkanal. Rund zwölf Prozent des Welthandels nehmen diesen Weg, entsprechend rasch machten sich die Folgen bemerkbar: Fabriken warteten auf Bauteile, Händler auf Ware. Der Vorfall führte vor Augen, wie störanfällig Lieferketten sind, die auf Effizienz getrimmt wurden. Jahrzehntelang galt Lagerhaltung als Verschwendung; bestellt wurde erst, wenn Bedarf bestand. Seither haben zahlreiche Unternehmen umgedacht. Sie halten größere Vorräte und verteilen ihre Aufträge auf mehrere Lieferanten, auch wenn dies die Kosten in die Höhe treibt. Ob dieser Sinneswandel anhält, darf bezweifelt werden. Erfahrungsgemäß verblasst die Erinnerung an Krisen schneller, als Bilanzen geschrieben werden.
=
În martie 2021, o singură navă-container a blocat Canalul Suez timp de șase zile. Circa doisprezece la sută din comerțul mondial trece pe aici, așa că urmările s-au simțit repede: fabricile așteptau piese, comercianții marfă. Incidentul a arătat cât de vulnerabile sunt lanțurile de aprovizionare optimizate pentru eficiență. Decenii la rând stocurile au fost considerate risipă; se comanda abia când exista nevoie. De atunci numeroase companii și-au schimbat gândirea. Păstrează stocuri mai mari și își împart comenzile la mai mulți furnizori, chiar dacă asta crește costurile. Că această schimbare va dura e îndoielnic. Din experiență, amintirea crizelor pălește mai repede decât se întocmesc bilanțurile.
?Was zeigte der Vorfall?|Ce a arătat incidentul?|wie anfällig Lieferketten sind|wie klein Schiffe geworden sind|wie billig der Handel ist
-Große Lager galten lange als vorbildlich.|Depozitele mari au fost mult timp considerate exemplare.
+Viele Firmen haben heute mehrere Lieferanten.|Multe firme au azi mai mulți furnizori.
?Wie beurteilt der Autor die Zukunft?|Cum apreciază autorul viitorul?|skeptisch|begeistert|gleichgültig
*Seither haben zahlreiche Unternehmen umgedacht.
*Ob dieser Sinneswandel anhält, darf bezweifelt werden.
@k-c1-5|Interview|Pausen sind Argumente
Moderatorin: Herr Lindqvist, Sie schreiben Reden für Politiker. Was macht eine gute Rede aus?
Lindqvist: Sie hat genau einen Gedanken. Wer drei wichtige Botschaften hat, hat keine.
Moderatorin: Und stilistisch?
Lindqvist: Kurze Hauptsätze. Verben statt Substantive. Und vor allem Pausen. Erst in der Stille begreift das Publikum, was gesagt wurde.
Moderatorin: Woran scheitern die meisten?
Lindqvist: An der Angst, zu einfach zu klingen. Dabei erfordert Einfachheit wesentlich mehr Arbeit als ein verschachtelter Satz.
Moderatorin: Haben Sie schon einmal etwas geschrieben, hinter dem Sie nicht standen?
Lindqvist: Ein einziges Mal. Man hat es der Rede angehört, und zwar jedem Satz.
=
Moderatoarea: Domnule Lindqvist, scrieți discursuri pentru politicieni. Ce face un discurs să fie bun?
Lindqvist: Are exact o idee. Cine are trei mesaje importante nu are niciunul.
Moderatoarea: Și stilistic?
Lindqvist: Propoziții principale scurte. Verbe în loc de substantive. Și mai ales pauze. Abia în tăcere pricepe publicul ce s-a spus.
Moderatoarea: De ce eșuează cei mai mulți?
Lindqvist: Din teama de a suna prea simplu. Și totuși simplitatea cere mult mai multă muncă decât o frază încâlcită.
Moderatoarea: Ați scris vreodată ceva în care nu credeați?
Lindqvist: O singură dată. Se simțea în discurs, și anume în fiecare propoziție.
?Wie viele Gedanken sollte eine Rede haben?|Câte idei ar trebui să aibă un discurs?|einen|drei|möglichst viele
+Pausen helfen dem Publikum beim Verstehen.|Pauzele ajută publicul să înțeleagă.
-Einfache Sätze sind schneller geschrieben.|Propozițiile simple se scriu mai repede.
?Was war an der einen Rede problematisch?|Ce a fost problematic la acel unic discurs?|Er war nicht überzeugt davon.|Sie war zu kurz.|Er hatte sie abgeschrieben.
*Wer drei wichtige Botschaften hat, hat keine.
*Verben statt Substantive.
@k-c1-5|Glosse|Zeitnah, zielführend, alternativlos
Es gibt Wörter, die so viel gearbeitet haben, dass man sie in Rente schicken möchte. „Zeitnah“ etwa. Früher sagte man „bald“ und wurde beim Wort genommen; „zeitnah“ hingegen verpflichtet zu nichts. Ähnlich verhält es sich mit „zielführend“, das vorzugsweise dann fällt, wenn niemand mehr weiß, welches Ziel gemeint war. Und wer eine Maßnahme „alternativlos“ nennt, hat schlicht keine Lust auf Diskussionen. Nun ließe sich einwenden, Sprache wandle sich eben. Unbestritten! Doch nicht jeder Wandel ist unschuldig. Verschleiernde Wörter breiten sich vor allem dort aus, wo jemand etwas zu verbergen hat. Ich gelobe Besserung und werde diesen Gedanken zeitnah vertiefen.
=
Există cuvinte care au muncit atât de mult încât ai vrea să le trimiți la pensie. „Zeitnah”, de pildă. Înainte se spunea „curând” și erai luat pe cuvânt; „zeitnah” în schimb nu te obligă la nimic. La fel stau lucrurile cu „zielführend” (care duce la țintă), rostit de preferință când nimeni nu mai știe despre ce țintă era vorba. Iar cine numește o măsură „fără alternativă” pur și simplu n-are chef de discuții. S-ar putea obiecta că limba se schimbă. Incontestabil! Dar nu orice schimbare e nevinovată. Cuvintele care ascund se răspândesc mai ales acolo unde cineva are ceva de ascuns. Promit să mă îndrept și voi aprofunda gândul acesta „în timp util”.
?Was stört den Autor an „zeitnah“?|Ce îl deranjează pe autor la „zeitnah”?|Es verpflichtet zu nichts.|Es ist zu altmodisch.|Es ist grammatisch falsch.
+Wer „alternativlos“ sagt, will nicht diskutieren.|Cine spune „fără alternativă” nu vrea să discute.
-Der Autor hält jeden Sprachwandel für harmlos.|Autorul consideră inofensivă orice schimbare a limbii.
?Wie endet der Text?|Cum se termină textul?|mit Selbstironie|mit einer Drohung|mit einer Statistik
*Doch nicht jeder Wandel ist unschuldig.
*Ähnlich verhält es sich mit „zielführend“.
@k-c1-6|Gespräch|Das Gedächtnis täuscht
Studentin: Herr Professor, ich erinnere mich ganz deutlich an meinen dritten Geburtstag. Ist das ungewöhnlich?
Professor: Deutlichkeit ist leider kein Beweis. Vermutlich haben Sie Fotos gesehen und Erzählungen gehört.
Studentin: Sie meinen, ich hätte mir das eingebildet?
Professor: Nicht eingebildet, rekonstruiert. Bei jedem Abruf wird eine Erinnerung gewissermaßen neu geschrieben.
Studentin: Dann sind Zeugenaussagen vor Gericht ja höchst problematisch.
Professor: Durchaus. Schon die Formulierung einer Frage kann verändern, was jemand gesehen zu haben glaubt.
Studentin: Wozu taugt ein so unzuverlässiges System überhaupt?
Professor: Es dient weniger der Vergangenheit als der Zukunft. Wir erinnern uns, um planen zu können.
=
Studenta: Domnule profesor, îmi amintesc foarte clar a treia mea zi de naștere. E neobișnuit?
Profesorul: Claritatea nu e, din păcate, o dovadă. Probabil ați văzut poze și ați auzit povestiri.
Studenta: Vreți să spuneți că mi-am imaginat?
Profesorul: Nu imaginat, reconstruit. La fiecare accesare, o amintire e într-un fel rescrisă.
Studenta: Atunci declarațiile martorilor la tribunal sunt extrem de problematice.
Profesorul: Fără îndoială. Simpla formulare a unei întrebări poate schimba ceea ce cineva crede că a văzut.
Studenta: La ce bun un sistem atât de nesigur?
Profesorul: Servește mai puțin trecutului decât viitorului. Ne amintim ca să putem planifica.
?Was sagt der Professor über deutliche Erinnerungen?|Ce spune profesorul despre amintirile clare?|Sie sind kein Beweis.|Sie sind immer wahr.|Sie sind gefährlich.
+Fragen können Aussagen beeinflussen.|Întrebările pot influența declarațiile.
-Erinnerungen bleiben ein Leben lang unverändert.|Amintirile rămân neschimbate toată viața.
?Wozu dient das Gedächtnis vor allem?|La ce servește mai ales memoria?|zum Planen|zum Vergessen|zum Unterhalten
*Wir erinnern uns, um planen zu können.
*Nicht eingebildet, rekonstruiert.
@k-c1-6|Sachtext|Placebo mit offenen Karten
Dass Scheinmedikamente wirken können, ist seit Langem belegt. Erstaunlicher ist, dass dies mitunter selbst dann gilt, wenn die Patienten Bescheid wissen. In mehreren kleineren Studien erhielten Menschen mit chronischen Rückenschmerzen oder Reizdarm Tabletten, die ausdrücklich als wirkstofffrei bezeichnet wurden. Dennoch berichteten sie im Durchschnitt über geringere Beschwerden als eine unbehandelte Vergleichsgruppe. Als Erklärung wird angeführt, dass das Ritual der Einnahme und die Zuwendung des Personals Erwartungen wecken. Vor voreiligen Schlüssen ist indes zu warnen: Gemessen wurden subjektive Empfindungen, nicht die Ursachen einer Krankheit. Eine Entzündung lässt sich durch Hoffnung nicht heilen. Gleichwohl zeigen die Befunde, dass die Art der Behandlung selbst ein Teil der Therapie ist.
=
Că medicamentele false pot avea efect e dovedit de mult. Mai uimitor e că asta se întâmplă uneori chiar și când pacienții știu. În mai multe studii mici, oameni cu dureri cronice de spate sau colon iritabil au primit tablete prezentate explicit ca fiind fără substanță activă. Totuși au raportat în medie dureri mai mici decât un grup de comparație netratat. Drept explicație se invocă faptul că ritualul administrării și atenția personalului trezesc așteptări. Trebuie însă evitate concluziile pripite: s-au măsurat senzații subiective, nu cauzele unei boli. O inflamație nu se vindecă prin speranță. Cu toate acestea, rezultatele arată că felul tratamentului face el însuși parte din terapie.
?Was ist an den Studien erstaunlich?|Ce e uimitor la studii?|Die Patienten wussten vom fehlenden Wirkstoff.|Die Tabletten waren sehr teuer.|Alle Patienten wurden geheilt.
-Placebos können Entzündungen heilen.|Placebo poate vindeca inflamații.
+Gemessen wurden subjektive Empfindungen.|S-au măsurat senzații subiective.
?Womit wird die Wirkung erklärt?|Cum se explică efectul?|mit Erwartungen und Zuwendung|mit versteckten Wirkstoffen|mit der Ernährung
*Vor voreiligen Schlüssen ist indes zu warnen.
*Eine Entzündung lässt sich durch Hoffnung nicht heilen.
@k-c1-7|Interview|Der Wolf ist zurück
Reporterin: Herr Baumann, Sie halten Schafe, und seit einigen Jahren lebt in der Nähe ein Wolfsrudel. Wie gehen Sie damit um?
Baumann: Mit Zäunen, Hunden und schlechtem Schlaf. Im Frühjahr habe ich trotz allem elf Tiere verloren.
Reporterin: Fordern Sie den Abschuss?
Baumann: Pauschal nicht. Ein Tier, das wiederholt Zäune überwindet, müsste man allerdings entnehmen dürfen.
Reporterin: Naturschützer verweisen darauf, dass der Wolf den Wald gesund halte.
Baumann: Das bestreite ich gar nicht. Mich ärgert nur, wenn Leute darüber urteilen, die noch nie nachts auf einer Weide standen.
Reporterin: Was würde Ihnen helfen?
Baumann: Entschädigungen, die nicht erst nach einem Jahr ausgezahlt werden.
=
Reporter: Domnule Baumann, creșteți oi, iar de câțiva ani în apropiere trăiește o haită de lupi. Cum vă descurcați?
Baumann: Cu garduri, câini și somn prost. În primăvară am pierdut, în ciuda tuturor măsurilor, unsprezece animale.
Reporter: Cereți împușcarea lor?
Baumann: În general, nu. Dar un animal care trece în mod repetat de garduri ar trebui să poată fi eliminat.
Reporter: Ecologiștii arată că lupul menține pădurea sănătoasă.
Baumann: Nici nu contest asta. Mă supără doar când judecă oameni care n-au stat niciodată noaptea pe o pășune.
Reporter: Ce v-ar ajuta?
Baumann: Despăgubiri care să nu fie plătite abia după un an.
?Welche Haltung hat Herr Baumann?|Ce atitudine are domnul Baumann?|Er ist für Lösungen im Einzelfall.|Er will alle Wölfe töten.|Der Wolf stört ihn nicht.
+Er hat trotz Schutzmaßnahmen Schafe verloren.|A pierdut oi în ciuda măsurilor de protecție.
-Er bestreitet den Nutzen des Wolfs für den Wald.|Contestă folosul lupului pentru pădure.
?Was wünscht er sich?|Ce își dorește?|schnellere Entschädigungen|weniger Zäune|mehr Touristen
*Das bestreite ich gar nicht.
*Wie gehen Sie damit um?
@k-c1-7|Leitartikel|Verzicht ist das falsche Wort
Kaum ein Begriff lähmt die Klimadebatte so sehr wie das Wort „Verzicht“. Es unterstellt, dass der gegenwärtige Zustand der Normalfall sei und jede Änderung ein Verlust. Dabei verzichten wir längst: auf saubere Luft an Hauptstraßen, auf Schnee zu Weihnachten, auf ruhige Nächte. Diese Verluste tauchen in keiner Rechnung auf, da sie schleichend eintreten. Gewiss wäre es unredlich zu behaupten, der Umbau koste niemanden etwas. Wer auf dem Land lebt und pendelt, kann nicht einfach aufs Fahrrad umsteigen. Umso dringlicher ist es, die Lasten gerecht zu verteilen. Doch solange wir nur darüber sprechen, was uns genommen wird, übersehen wir, was es zu gewinnen gibt.
=
Aproape niciun termen nu paralizează dezbaterea climatică atât de mult ca „renunțarea”. El sugerează că starea actuală e normalitatea și orice schimbare o pierdere. Dar renunțăm de mult: la aer curat pe străzile principale, la zăpadă de Crăciun, la nopți liniștite. Aceste pierderi nu apar în nicio socoteală, fiindcă vin pe nesimțite. Desigur, ar fi necinstit să susținem că transformarea nu costă pe nimeni nimic. Cine trăiește la țară și face naveta nu poate trece pur și simplu pe bicicletă. Cu atât mai urgent e să împărțim poverile echitabil. Dar atâta timp cât vorbim doar despre ce ni se ia, trecem cu vederea ce e de câștigat.
?Was kritisiert der Autor am Wort „Verzicht“?|Ce critică autorul la cuvântul „renunțare”?|Es stellt jede Änderung als Verlust dar.|Es ist veraltet.|Es wird zu selten benutzt.
+Manche Verluste bemerkt man kaum.|Unele pierderi abia se observă.
-Der Autor behauptet, der Umbau koste nichts.|Autorul susține că transformarea nu costă nimic.
?Was hält er für dringlich?|Ce consideră urgent?|eine gerechte Verteilung der Lasten|ein Verbot des Pendelns|höhere Rechnungen
*Dabei verzichten wir längst.
*Umso dringlicher ist es, die Lasten gerecht zu verteilen.
@k-c1-8|Gespräch|Darf man das?
Moderator: Eine Ärztin behandelt einen Patienten, der sie beleidigt. Muss sie weitermachen, Frau Dr. Roth?
Roth: Im Notfall zweifellos. Die Hilfspflicht hängt nicht vom Benehmen ab.
Moderator: Und außerhalb eines Notfalls?
Roth: Dort kann sie die Behandlung ablehnen, sofern das Vertrauensverhältnis zerstört ist und der Patient anderweitig versorgt wird.
Moderator: Rechtlich ist das also geklärt. Und moralisch?
Roth: Das Recht legt lediglich das Minimum fest. Die Ethik fragt darüber hinaus, was für ein Mensch man sein will.
Moderator: Ist das nicht jedem selbst überlassen?
Roth: Letztlich schon. Doch wer seine Gründe nicht nennen kann, sollte seiner Entscheidung misstrauen.
=
Moderatorul: O doctoriță tratează un pacient care o jignește. Trebuie să continue, doamnă dr. Roth?
Roth: În caz de urgență, fără îndoială. Obligația de a ajuta nu depinde de comportament.
Moderatorul: Și în afara unei urgențe?
Roth: Acolo poate refuza tratamentul, dacă relația de încredere e distrusă și pacientul primește îngrijire în altă parte.
Moderatorul: Juridic e deci clar. Dar moral?
Roth: Dreptul stabilește doar minimul. Etica întreabă, dincolo de asta, ce fel de om vrei să fii.
Moderatorul: Nu e treaba fiecăruia?
Roth: În ultimă instanță, da. Dar cine nu-și poate numi motivele ar trebui să nu se încreadă în decizia sa.
?Wann muss die Ärztin in jedem Fall helfen?|Când trebuie doctorița să ajute în orice caz?|im Notfall|nie|nur bei höflichen Patienten
-Außerhalb von Notfällen darf sie nie ablehnen.|În afara urgențelor nu poate refuza niciodată.
+Das Recht regelt laut Roth nur das Mindeste.|Dreptul reglementează, spune Roth, doar minimul.
?Wovor warnt Frau Roth?|De ce avertizează doamna Roth?|vor Entscheidungen ohne Gründe|vor zu vielen Gesetzen|vor Notfällen
*Das Recht legt lediglich das Minimum fest.
*Die Hilfspflicht hängt nicht vom Benehmen ab.
@k-c1-8|Bericht|Das Recht des Flusses
Kann ein Fluss vor Gericht ziehen? In Neuseeland ist das seit 2017 grundsätzlich möglich. Damals wurde dem Whanganui per Gesetz der Status einer Rechtsperson zuerkannt. Vorausgegangen war ein mehr als hundertjähriger Streit mit den Maori, denen der Fluss als Vorfahre gilt. Zwei Vertreter nehmen seither seine Interessen wahr: einer im Auftrag des Staates, einer im Auftrag der Maori. Befürworter sehen darin einen Paradigmenwechsel, da die Natur nicht länger bloß als Eigentum betrachtet werde. Juristen geben indes zu bedenken, dass mit Rechten üblicherweise auch Pflichten einhergehen. Haftet der Fluss etwa für Überschwemmungen? So absurd die Frage anmutet: Auch Unternehmen sind keine Menschen und treten dennoch selbstverständlich vor Gericht auf.
=
Poate un râu să dea pe cineva în judecată? În Noua Zeelandă e în principiu posibil din 2017. Atunci râului Whanganui i s-a acordat prin lege statutul de persoană juridică. A precedat o dispută de peste o sută de ani cu maorii, pentru care râul e un strămoș. De atunci doi reprezentanți îi apără interesele: unul din partea statului, altul din partea maorilor. Susținătorii văd aici o schimbare de paradigmă, întrucât natura nu mai e privită doar ca proprietate. Juriștii atrag însă atenția că drepturile vin de obicei cu obligații. Răspunde râul, de exemplu, pentru inundații? Oricât de absurdă pare întrebarea: nici firmele nu sunt oameni și totuși apar firesc în fața instanței.
?Was geschah 2017?|Ce s-a întâmplat în 2017?|Der Fluss wurde zur Rechtsperson.|Der Fluss wurde verkauft.|Der Fluss wurde umgeleitet.
+Der Fluss hat zwei Vertreter.|Râul are doi reprezentanți.
-Der Streit dauerte nur wenige Jahre.|Disputa a durat doar câțiva ani.
?Womit vergleicht der Autor den Fluss am Ende?|Cu ce compară autorul râul la final?|mit Unternehmen|mit Tieren|mit Kindern
*Kann ein Fluss vor Gericht ziehen?
*Zwei Vertreter nehmen seither seine Interessen wahr.
@k-c1-9|Gespräch|Nach dem Angriff
Geschäftsführer: Frau Sokolova, wie konnte das passieren?
Sokolova: Der Angreifer verfügte über gültige Zugangsdaten eines externen Dienstleisters. Rein technisch sah alles nach einer normalen Anmeldung aus.
Geschäftsführer: Und warum wurde das erst nach drei Tagen bemerkt?
Sokolova: Weil die Warnung in über vierhundert anderen Meldungen unterging. Wir haben kein Erkennungs-, sondern ein Priorisierungsproblem.
Geschäftsführer: Wer ist dafür verantwortlich?
Sokolova: Mit Verlaub, die Suche nach einem Schuldigen bringt uns jetzt nicht weiter. Entscheidend ist, dass niemand Fehler verschweigt.
Geschäftsführer: Einverstanden. Welche Maßnahmen schlagen Sie vor?
Sokolova: Zeitlich begrenzte Zugänge für Externe und deutlich weniger, dafür aussagekräftige Alarme.
=
Directorul: Doamnă Sokolova, cum s-a putut întâmpla?
Sokolova: Atacatorul dispunea de datele de acces valabile ale unui furnizor extern. Pur tehnic, totul arăta ca o autentificare normală.
Directorul: Și de ce s-a observat abia după trei zile?
Sokolova: Pentru că avertizarea s-a pierdut printre alte peste patru sute de mesaje. Nu avem o problemă de detectare, ci de prioritizare.
Directorul: Cine e răspunzător?
Sokolova: Dacă-mi permiteți, căutarea unui vinovat nu ne ajută acum. Decisiv e ca nimeni să nu ascundă greșeli.
Directorul: De acord. Ce măsuri propuneți?
Sokolova: Accesuri limitate în timp pentru externi și mult mai puține alarme, dar relevante.
?Wie gelangte der Angreifer ins System?|Cum a pătruns atacatorul în sistem?|mit gültigen Zugangsdaten|durch einen Einbruch|über einen USB-Stick
-Es gab überhaupt keine Warnung.|Nu a existat nicio avertizare.
+Sokolova möchte keinen Schuldigen suchen.|Sokolova nu vrea să caute un vinovat.
?Was schlägt sie vor?|Ce propune?|weniger, aber bessere Alarme|noch mehr Meldungen|die Entlassung des Dienstleisters
*Entscheidend ist, dass niemand Fehler verschweigt.
*Welche Maßnahmen schlagen Sie vor?
@k-c1-9|Fachartikel|Technische Schulden
Der Begriff der „technischen Schuld“ geht auf den Programmierer Ward Cunningham zurück. Wer unter Zeitdruck eine unsaubere Lösung einbaut, nimmt gewissermaßen einen Kredit auf: Er kommt schneller voran, zahlt dafür aber fortan Zinsen in Form von Mehraufwand. Problematisch ist nicht die Schuld an sich, sondern dass sie selten irgendwo verzeichnet wird. Im Management fällt sie erst auf, wenn vermeintlich kleine Änderungen plötzlich Wochen beanspruchen. Bewährt hat sich, einen festen Anteil jeder Arbeitsphase für die Tilgung zu reservieren, statt auf den großen Umbau zu hoffen, der ohnehin nie genehmigt wird. Manche Schulden darf man übrigens getrost ignorieren: Ein System, das nächstes Jahr abgeschaltet wird, braucht keine Renovierung mehr.
=
Noțiunea de „datorie tehnică” îi aparține programatorului Ward Cunningham. Cine introduce sub presiunea timpului o soluție nu prea curată ia, într-un fel, un credit: avansează mai repede, dar plătește de atunci încolo dobândă sub formă de efort suplimentar. Problematică nu e datoria în sine, ci faptul că rareori e notată undeva. Conducerea o observă abia când modificări aparent mici cer deodată săptămâni. S-a dovedit util să rezervi o parte fixă din fiecare etapă de lucru pentru rambursare, în loc să speri la marea refacere, care oricum nu se aprobă niciodată. Unele datorii pot fi, apropo, liniștit ignorate: un sistem care se închide la anul nu mai are nevoie de renovare.
?Womit wird die unsaubere Lösung verglichen?|Cu ce e comparată soluția necurată?|mit einem Kredit|mit einem Geschenk|mit einer Krankheit
+Technische Schulden werden selten dokumentiert.|Datoriile tehnice sunt rar documentate.
-Der Autor empfiehlt, auf einen großen Umbau zu warten.|Autorul recomandă să aștepți o refacere mare.
?Welche Schulden darf man ignorieren?|Ce datorii pot fi ignorate?|die in bald abgeschalteten Systemen|die ältesten|die teuersten
*Problematisch ist nicht die Schuld an sich.
*Er kommt schneller voran, zahlt dafür aber fortan Zinsen.
@k-c1-10|Gespräch|Zwischen den Zeilen
Volontär: Frau Keller, hätten Sie einen Moment? Es geht um meinen Artikel.
Redakteurin: Setzen Sie sich. Er ist gründlich recherchiert, nur liest er sich, als hätte ihn ein Amt verfasst.
Volontär: Inwiefern?
Redakteurin: „Die Inbetriebnahme der Anlage erfolgte im Mai.“ Warum nicht: „Seit Mai läuft die Anlage“?
Volontär: Ich dachte, das klänge seriöser.
Redakteurin: Seriös ist, was verstanden wird. Je mehr Substantive, desto müder der Leser. Es sei denn, Sie schreiben einen Vertrag.
Volontär: Und die vielen „jedoch“ und „allerdings“?
Redakteurin: Streichen Sie jedes zweite und sehen Sie nach, ob etwas fehlt. Meistens nicht.
=
Stagiarul: Doamnă Keller, ați avea un moment? E vorba de articolul meu.
Redactoarea: Luați loc. E temeinic documentat, doar că se citește de parcă l-ar fi scris o instituție.
Stagiarul: În ce sens?
Redactoarea: „Punerea în funcțiune a instalației s-a efectuat în mai.” De ce nu: „Din mai, instalația merge”?
Stagiarul: Credeam că sună mai serios.
Redactoarea: Serios e ceea ce se înțelege. Cu cât mai multe substantive, cu atât mai obosit cititorul. Doar dacă nu scrieți un contract.
Stagiarul: Și mulții „jedoch” și „allerdings”?
Redactoarea: Tăiați unul din doi și vedeți dacă lipsește ceva. De obicei, nu.
?Was kritisiert die Redakteurin?|Ce critică redactoarea?|den bürokratischen Stil|die schlechte Recherche|die Länge
+In Verträgen akzeptiert sie den Nominalstil.|În contracte acceptă stilul nominal.
-Der Volontär wollte absichtlich komisch schreiben.|Stagiarul voia intenționat să scrie amuzant.
?Was rät sie zu Wörtern wie „jedoch“?|Ce sfătuiește despre cuvinte ca „jedoch”?|viele davon zu streichen|sie häufiger zu benutzen|sie fett zu drucken
*Seriös ist, was verstanden wird.
*Je mehr Substantive, desto müder der Leser.
@k-c1-10|Essay|Über das Warten
Wer wartet, hat verloren, so scheint es. Apps zeigen an, in wie vielen Minuten der Bus kommt, und an der Kasse öffnet sich eine zweite Reihe, sobald sich vier Menschen angestellt haben. Dabei hat das Warten einen schlechteren Ruf, als es verdient. Es ist eine der letzten Zeiten, die niemand von uns verlangt zu nutzen. Freilich kommt es darauf an, worauf man wartet: Auf eine Diagnose wartet es sich anders als auf den Sommer. Und wer warten lässt, übt Macht aus, weshalb Behördenflure so lang und Chefzimmer so schwer zugänglich sind. Trotzdem möchte ich den Augenblick nicht missen, bevor der Vorhang aufgeht. Hätte man ihn abgeschafft, wäre das Stück ärmer.
=
Cine așteaptă a pierdut, așa pare. Aplicațiile arată în câte minute vine autobuzul, iar la casă se deschide un al doilea rând de îndată ce s-au așezat patru oameni. Și totuși așteptarea are o reputație mai proastă decât merită. E unul dintre ultimele răgazuri pe care nimeni nu ne cere să le folosim. Firește, contează ce aștepți: un diagnostic se așteaptă altfel decât vara. Iar cine te lasă să aștepți exercită putere, de aceea coridoarele instituțiilor sunt atât de lungi și birourile șefilor atât de greu accesibile. Cu toate acestea n-aș vrea să-mi lipsească clipa dinaintea ridicării cortinei. Dacă ar fi fost desființată, piesa ar fi mai săracă.
?Was ist für den Autor das Gute am Warten?|Ce e bun la așteptare, pentru autor?|Niemand verlangt, diese Zeit zu nutzen.|Man verdient dabei Geld.|Man trifft wichtige Leute.
+Wer andere warten lässt, zeigt Macht.|Cine îi lasă pe alții să aștepte arată putere.
-Der Autor möchte jedes Warten abschaffen.|Autorul ar vrea să desființeze orice așteptare.
?Welchen Moment liebt der Autor?|Ce moment iubește autorul?|kurz bevor das Theaterstück beginnt|wenn der Bus kommt|an der Supermarktkasse
*Dabei hat das Warten einen schlechteren Ruf, als es verdient.
*Auf eine Diagnose wartet es sich anders als auf den Sommer.
@k-c1-11|Interview|Übersetzen heißt entscheiden
Moderator: Frau Castellanos, Sie haben einen Roman mit 900 Seiten ins Deutsche übertragen. Was war das Schwierigste?
Castellanos: Ein einziges Wort auf Seite drei. Es bedeutet zugleich „Heimweh“ und „Vorwurf“. Dafür gibt es im Deutschen keine Entsprechung.
Moderator: Wie haben Sie das gelöst?
Castellanos: Ich habe die zweite Bedeutung einen Satz später untergebracht. Etwas geht immer verloren, dafür entsteht anderes.
Moderator: Könnte das nicht längst eine Maschine übernehmen?
Castellanos: Gebrauchsanweisungen gewiss. Eine Maschine wählt jedoch das Wahrscheinliche, und gute Literatur ist unwahrscheinlich.
Moderator: Stört es Sie, dass Ihr Name nur klein im Buch steht?
Castellanos: Er steht inzwischen auf dem Umschlag. Dafür haben wir lange gekämpft.
=
Moderatorul: Doamnă Castellanos, ați tradus în germană un roman de 900 de pagini. Ce a fost cel mai greu?
Castellanos: Un singur cuvânt de la pagina trei. Înseamnă deopotrivă „dor de casă” și „reproș”. Nu există echivalent în germană.
Moderatorul: Cum ați rezolvat?
Castellanos: Am plasat al doilea sens o propoziție mai târziu. Mereu se pierde ceva, în schimb se naște altceva.
Moderatorul: N-ar putea face asta de mult o mașină?
Castellanos: Instrucțiuni de folosire, desigur. O mașină alege însă ce e probabil, iar literatura bună e improbabilă.
Moderatorul: Vă deranjează că numele dvs. apare mic în carte?
Castellanos: Între timp apare pe copertă. Am luptat mult pentru asta.
?Was war besonders schwierig?|Ce a fost deosebit de greu?|ein Wort mit zwei Bedeutungen|die Länge des Romans|der Kontakt zum Autor
+Maschinen eignen sich ihrer Meinung nach für Gebrauchsanweisungen.|După părerea ei, mașinile sunt potrivite pentru instrucțiuni.
-Ihr Name fehlt auf dem Umschlag.|Numele ei lipsește de pe copertă.
?Wie sieht sie Verluste beim Übersetzen?|Cum vede pierderile din traducere?|Es entsteht dafür etwas Neues.|Man kann sie immer vermeiden.|Sie sind unverzeihlich.
*Dafür haben wir lange gekämpft.
*Etwas geht immer verloren, dafür entsteht anderes.
@k-c1-11|Rezension|Ein Leben in Kisten
In seinem dritten Roman erzählt Matteo Hirt von einer Archivarin, die den Nachlass eines unbekannten Malers ordnet und dabei zunehmend an ihrem eigenen Leben zweifelt. Hirt schreibt knapp, beinahe spröde, und gerade daraus bezieht der Text seine Spannung. Kein Satz erklärt, was die Figur fühlt; man liest es an den Gegenständen ab, die sie in Kisten legt. Weniger überzeugend gerät der Mittelteil, in dem sich Rückblenden häufen, ohne die Handlung voranzubringen. Hier hätte ein beherztes Lektorat gutgetan. Umso eindringlicher ist das letzte Kapitel. Ohne zu viel zu verraten: Man klappt das Buch zu und betrachtet die eigenen Schubladen mit anderen Augen. Ein leiser, lange nachwirkender Roman. (Autor und Buch sind erfunden.)
=
În al treilea roman al său, Matteo Hirt povestește despre o arhivistă care ordonează moștenirea unui pictor necunoscut și ajunge tot mai mult să se îndoiască de propria viață. Hirt scrie concis, aproape arid, și tocmai de aici își trage textul tensiunea. Nicio frază nu explică ce simte personajul; o citești din obiectele pe care le pune în cutii. Mai puțin convingătoare e partea de mijloc, unde se adună retrospective fără să împingă acțiunea înainte. Aici ar fi prins bine un redactor curajos. Cu atât mai pătrunzător e ultimul capitol. Fără să dezvălui prea mult: închizi cartea și îți privești propriile sertare cu alți ochi. Un roman discret, cu ecou îndelungat. (Autorul și cartea sunt inventați.)
?Wie erfährt man, was die Figur fühlt?|Cum afli ce simte personajul?|durch die Gegenstände|durch lange Erklärungen|durch Briefe
-Der Mittelteil gefällt dem Kritiker am besten.|Partea de mijloc îi place cel mai mult criticului.
+Das letzte Kapitel ist besonders stark.|Ultimul capitol e deosebit de puternic.
?Welchen Stil hat der Autor?|Ce stil are autorul?|knapp und zurückhaltend|blumig und ausführlich|humorvoll und laut
*Hier hätte ein beherztes Lektorat gutgetan.
*Umso eindringlicher ist das letzte Kapitel.
@k-c1-12|Gespräch|Was bleibt vom Zeitzeugen?
Schülerin: Frau Silbermann, Sie sprechen seit dreißig Jahren vor Schulklassen. Werden Sie nicht müde?
Silbermann: Doch. Aber solange jemand fragt, antworte ich.
Schülerin: Was fragen die Jugendlichen am häufigsten?
Silbermann: Ob ich hasse. Dann sage ich: Dazu hatte ich keine Zeit, ich musste ja leben.
Schülerin: Was geschieht, wenn es einmal keine Zeitzeugen mehr gibt?
Silbermann: Davor habe ich keine Angst. Wer mir heute zuhört, kann später erzählen, dass er mich gehört hat.
Schülerin: Gibt es etwas, das wir besser machen können als Ihre Generation?
Silbermann: Früher widersprechen. Nicht erst, wenn es Mut kostet, sondern solange es noch leicht ist.
=
Eleva: Doamnă Silbermann, vorbiți de treizeci de ani în fața claselor. Nu obosiți?
Silbermann: Ba da. Dar cât timp întreabă cineva, răspund.
Eleva: Ce întreabă cel mai des tinerii?
Silbermann: Dacă urăsc. Atunci spun: n-am avut timp de asta, trebuia să trăiesc.
Eleva: Ce se întâmplă când nu vor mai exista martori?
Silbermann: De asta nu mi-e teamă. Cine mă ascultă azi poate povesti mai târziu că m-a auzit.
Eleva: Există ceva ce putem face mai bine decât generația dvs.?
Silbermann: Să vă opuneți mai devreme. Nu abia când cere curaj, ci cât timp e încă ușor.
?Was wird Frau Silbermann oft gefragt?|Ce e întrebată des doamna Silbermann?|ob sie Hass empfindet|wie alt sie ist|wo sie wohnt
-Sie fürchtet die Zeit ohne Zeitzeugen.|Se teme de vremea fără martori.
+Die Zuhörer können die Erinnerung weitertragen.|Ascultătorii pot duce mai departe amintirea.
?Was rät sie der jungen Generation?|Ce sfătuiește tânăra generație?|früh zu widersprechen|zu schweigen|auszuwandern
*Aber solange jemand fragt, antworte ich.
*Werden Sie nicht müde?
@k-c1-12|Sachtext|Luftbrücke
Am 24. Juni 1948 sperrte die Sowjetunion sämtliche Land- und Wasserwege nach West-Berlin. Mehr als zwei Millionen Menschen waren damit von der Versorgung abgeschnitten. Statt die Stadt aufzugeben, entschlossen sich die USA und Großbritannien, sie aus der Luft zu beliefern, ein Vorhaben, das selbst Fachleute für undurchführbar hielten. Bis zu 1400 Flugzeuge landeten an Spitzentagen; befördert wurden vor allem Kohle und Lebensmittel. Der amerikanische Pilot Gail Halvorsen warf überdies Süßigkeiten an kleinen Fallschirmen ab, woraufhin die Berliner die Maschinen „Rosinenbomber“ tauften. Nach knapp elf Monaten wurde die Blockade aufgehoben. Aus ehemaligen Kriegsgegnern waren in den Augen vieler Beschützer geworden. Zugleich war die Teilung der Stadt besiegelt.
=
Pe 24 iunie 1948, Uniunea Sovietică a închis toate căile terestre și pe apă spre Berlinul de Vest. Peste două milioane de oameni au rămas astfel fără aprovizionare. În loc să renunțe la oraș, SUA și Marea Britanie au hotărât să-l aprovizioneze pe calea aerului, un plan pe care chiar și specialiștii îl considerau irealizabil. În zilele de vârf aterizau până la 1400 de avioane; se transportau mai ales cărbune și alimente. Pilotul american Gail Halvorsen arunca în plus dulciuri cu mici parașute, drept care berlinezii au botezat avioanele „bombardiere cu stafide”. După aproape unsprezece luni blocada a fost ridicată. Foștii inamici de război deveniseră, în ochii multora, protectori. Totodată, diviziunea orașului era pecetluită.
?Was tat die Sowjetunion 1948?|Ce a făcut Uniunea Sovietică în 1948?|Sie sperrte die Wege nach West-Berlin.|Sie lieferte Kohle nach West-Berlin.|Sie baute die Mauer.
+Viele Experten hielten die Luftbrücke für unmöglich.|Mulți experți considerau imposibil podul aerian.
-Die Blockade dauerte drei Jahre.|Blocada a durat trei ani.
?Woher kommt der Name „Rosinenbomber“?|De unde vine numele „Rosinenbomber”?|von abgeworfenen Süßigkeiten|von der Form der Flugzeuge|von einem General
*Nach knapp elf Monaten wurde die Blockade aufgehoben.
*Zugleich war die Teilung der Stadt besiegelt.
@k-c1-13|Gespräch|Elternabend mit Zündstoff
Lehrerin: Wir möchten im kommenden Schuljahr auf Hausaufgaben verzichten. Ich bin gespannt auf Ihre Meinung.
Vater: Offen gestanden halte ich das für fahrlässig. Wo sollen die Kinder denn lernen, selbstständig zu arbeiten?
Lehrerin: In der Schule. Wir richten täglich eine Lernzeit ein, in der jemand für Fragen da ist.
Mutter: Ich begrüße das ausdrücklich. Bei uns endet fast jeder Abend in Tränen, und mein Mann arbeitet im Schichtdienst.
Vater: Und wer mehr leisten möchte, wird gebremst?
Lehrerin: Keineswegs. Freiwillige Vertiefungsaufgaben stehen jederzeit bereit.
Vater: Dann schlage ich vor, das Ganze zunächst ein Halbjahr zu erproben und anschließend Bilanz zu ziehen.
Lehrerin: Damit kann ich gut leben.
=
Profesoara: În anul școlar următor am dori să renunțăm la teme. Sunt curioasă ce părere aveți.
Tatăl: Sincer să fiu, mi se pare neglijent. Unde să învețe copiii să lucreze independent?
Profesoara: La școală. Introducem zilnic un timp de studiu, în care e cineva disponibil pentru întrebări.
Mama: Eu salut expres ideea. La noi aproape fiecare seară se termină cu lacrimi, iar soțul meu lucrează în ture.
Tatăl: Și cine vrea să facă mai mult e frânat?
Profesoara: Nicidecum. Sarcini opționale de aprofundare sunt oricând disponibile.
Tatăl: Atunci propun să încercăm întâi un semestru și apoi să tragem linie.
Profesoara: Cu asta mă împac bine.
?Was plant die Schule?|Ce plănuiește școala?|keine Hausaufgaben mehr zu geben|die Noten abzuschaffen|längere Ferien
+Die Mutter unterstützt die Idee.|Mama susține ideea.
-Leistungsstarke Kinder bekommen keine Zusatzaufgaben.|Copiii buni nu primesc sarcini suplimentare.
?Worauf einigt man sich?|La ce se înțeleg?|auf eine Probezeit|auf mehr Hausaufgaben|auf eine Abstimmung der Kinder
*Damit kann ich gut leben.
*Freiwillige Vertiefungsaufgaben stehen jederzeit bereit.
@k-c1-13|Kommentar|Zeugnisse für Fehler
Unsere Schulen behandeln Fehler wie Schmutz: Sie sind zu vermeiden und, falls vorhanden, rot zu markieren. Wer so lernt, entwickelt eine erstaunliche Fertigkeit, nämlich die, Unsicherheit zu verbergen. Dabei zeigt gerade ein aufschlussreicher Fehler, wie jemand denkt. Ein Kind, das „ich bin gegeht“ sagt, hat eine Regel begriffen und wendet sie konsequent an. Eine Lehrkraft, die lediglich die Endung korrigiert, verpasst den eigentlichen Lernfortschritt. Nun wäre es naiv, jede Falschheit zu feiern; eine Brücke muss am Ende halten. Doch zwischen Üben und Prüfen besteht ein Unterschied, den der Schulalltag verwischt. Wer beim Üben benotet wird, übt nicht, er wird geprüft.
=
Școlile noastre tratează greșelile ca pe murdărie: trebuie evitate și, dacă există, marcate cu roșu. Cine învață așa dezvoltă o abilitate uimitoare, și anume aceea de a-și ascunde nesiguranța. Or tocmai o greșeală revelatoare arată cum gândește cineva. Un copil care spune „ich bin gegeht” a înțeles o regulă și o aplică consecvent. Un profesor care corectează doar terminația pierde progresul propriu-zis. Ar fi naiv, desigur, să sărbătorim orice eroare; un pod trebuie să țină până la urmă. Dar între exersare și examinare există o diferență pe care viața școlară o estompează. Cine primește note când exersează nu exersează, ci e examinat.
?Was lernen Schüler nach Ansicht des Autors?|Ce învață elevii, după autor?|ihre Unsicherheit zu verstecken|gern Fehler zu machen|Brücken zu bauen
+„Ich bin gegeht“ zeigt, dass eine Regel verstanden wurde.|„Ich bin gegeht” arată că s-a înțeles o regulă.
-Der Autor will alle Prüfungen abschaffen.|Autorul vrea să desființeze toate examenele.
?Welche Unterscheidung ist ihm wichtig?|Ce distincție e importantă pentru el?|zwischen Üben und Prüfen|zwischen Jungen und Mädchen|zwischen Schule und Beruf
*Nun wäre es naiv, jede Falschheit zu feiern.
*Dabei zeigt gerade ein aufschlussreicher Fehler, wie jemand denkt.
@k-c1-14|Gespräch|Alles in Butter?
Zeynep: Du, was heißt eigentlich „Da steppt der Bär“?
Holger: Dass richtig was los ist. Auf einer Party zum Beispiel.
Zeynep: Und mein Chef meinte heute, ich solle die Kirche im Dorf lassen.
Holger: Oje. Dann fand er, dass du übertreibst.
Zeynep: Ich habe doch nur gesagt, das Projekt sei für die Katz!
Holger: Na ja, damit hast du kein Blatt vor den Mund genommen.
Zeynep: Hätte ich lieber um den heißen Brei herumreden sollen?
Holger: Nein. Aber der Ton macht die Musik. Sag ihm morgen, was konkret schiefläuft, dann ist wieder alles in Butter.
=
Zeynep: Auzi, ce înseamnă de fapt „Da steppt der Bär”?
Holger: Că e mare distracție. La o petrecere, de exemplu.
Zeynep: Iar șeful meu mi-a zis azi să las biserica în sat.
Holger: Vai. Atunci i s-a părut că exagerezi.
Zeynep: Dar n-am spus decât că proiectul e degeaba!
Holger: Păi, n-ai avut chiar perdea.
Zeynep: Ar fi trebuit mai degrabă să ocolesc subiectul?
Holger: Nu. Dar tonul face muzica. Spune-i mâine ce anume merge prost și totul e iar în regulă.
?Was bedeutet „die Kirche im Dorf lassen“?|Ce înseamnă „die Kirche im Dorf lassen”?|nicht übertreiben|sonntags beten|aufs Land ziehen
+Zeynep hat ihre Meinung sehr direkt gesagt.|Zeynep și-a spus părerea foarte direct.
-„Für die Katz“ bedeutet „sehr erfolgreich“.|„Für die Katz” înseamnă „foarte reușit”.
?Was rät Holger?|Ce sfătuiește Holger?|das Problem konkret anzusprechen|zu kündigen|nichts mehr zu sagen
*Aber der Ton macht die Musik.
*Da steppt der Bär.
@k-c1-14|Kolumne|Warum der Deutsche Schwein hat
Wer in Deutschland „Schwein gehabt“ hat, besitzt keinen Bauernhof, sondern hatte Glück. Woher die Wendung stammt, ist umstritten. Einer verbreiteten Erklärung zufolge erhielt bei mittelalterlichen Wettkämpfen der Letzte ein Schwein als Trostpreis: Er hatte verloren und ging doch nicht leer aus. Belegen lässt sich das nicht eindeutig. Überhaupt sind Redensarten ein Paradies für hübsche, aber erfundene Geschichten. Für Lernende ist das ohnehin zweitrangig. Wichtiger ist, sie dosiert einzusetzen. Eine Redewendung pro Gespräch wirkt souverän; bei fünf klingt man, als hätte man ein Kalenderblatt verschluckt. Und wer sie leicht verdreht, etwa „Das ist nicht mein Brot“, erntet immerhin Sympathie. Gemeint war wohl das Bier.
=
Cine în Germania „a avut porc” nu deține o fermă, ci a avut noroc. De unde vine expresia e controversat. Potrivit unei explicații răspândite, la întrecerile medievale ultimul primea un porc drept premiu de consolare: pierduse și totuși nu pleca cu mâna goală. Clar dovedit nu e. De altfel, expresiile sunt un paradis pentru povești drăguțe, dar inventate. Pentru cei care învață, asta e oricum secundar. Mai important e să le folosești cu măsură. O expresie pe conversație pare stăpână pe sine; la cinci pari să fi înghițit o foaie de calendar. Iar cine le sucește puțin, de pildă „Nu e pâinea mea”, culege măcar simpatie. Probabil era vorba de bere.
?Was bedeutet „Schwein haben“?|Ce înseamnă „Schwein haben”?|Glück haben|reich sein|dumm sein
-Die Herkunft der Redewendung ist sicher bewiesen.|Originea expresiei e dovedită cu certitudine.
+Man sollte Redewendungen sparsam verwenden.|Expresiile ar trebui folosite cu măsură.
?Wie lautet die richtige Wendung am Ende?|Care e expresia corectă de la final?|Das ist nicht mein Bier.|Das ist nicht mein Brot.|Das ist nicht mein Schwein.
*Woher die Wendung stammt, ist umstritten.
*Wichtiger ist, sie dosiert einzusetzen.
@k-c1-15|Gespräch|Pilotprojekt mit Fragezeichen
Projektleiterin: Der Chatbot beantwortet inzwischen achtzig Prozent aller Anfragen. Ich würde das einen Erfolg nennen.
Datenschützer: Kommt darauf an, wie viele Antworten stimmen. Wurde das stichprobenartig überprüft?
Projektleiterin: Die Kunden bewerten ihn mit 4,2 von 5 Sternen.
Datenschützer: Zufriedenheit misst Freundlichkeit, nicht Richtigkeit. Außerdem ist unklar, wo die eingegebenen Daten gespeichert werden.
Projektleiterin: Beim Anbieter, soweit ich weiß.
Datenschützer: „Soweit ich weiß“ wird der Aufsichtsbehörde kaum genügen.
Projektleiterin: Was schlagen Sie vor?
Datenschützer: Den Vertrag prüfen, hundert Dialoge auswerten und bis dahin keine personenbezogenen Angaben zulassen.
Projektleiterin: Gut. Lieber zwei Wochen Verzögerung als ein Bußgeld.
=
Șefa de proiect: Chatbotul răspunde deja la optzeci la sută din cereri. Eu aș numi asta un succes.
Responsabilul cu protecția datelor: Depinde câte răspunsuri sunt corecte. S-a verificat prin sondaj?
Șefa de proiect: Clienții îi dau 4,2 din 5 stele.
Responsabilul cu protecția datelor: Satisfacția măsoară amabilitatea, nu corectitudinea. În plus, nu e clar unde se stochează datele introduse.
Șefa de proiect: La furnizor, din câte știu.
Responsabilul cu protecția datelor: „Din câte știu” cu greu îi va fi de ajuns autorității de supraveghere.
Șefa de proiect: Ce propuneți?
Responsabilul cu protecția datelor: Să verificăm contractul, să analizăm o sută de dialoguri și până atunci să nu permitem date cu caracter personal.
Șefa de proiect: Bine. Mai bine două săptămâni întârziere decât o amendă.
?Was bezweifelt der Datenschützer?|De ce se îndoiește responsabilul?|ob die Antworten richtig sind|ob die Kunden freundlich sind|ob der Bot schnell ist
-Der Speicherort der Daten ist eindeutig dokumentiert.|Locul stocării datelor e clar documentat.
+Bis zur Prüfung sollen keine persönlichen Daten eingegeben werden.|Până la verificare nu trebuie introduse date personale.
?Wie entscheidet die Projektleiterin?|Ce decide șefa de proiect?|Sie akzeptiert eine Verzögerung.|Sie beendet das Projekt.|Sie ignoriert die Bedenken.
*Wurde das stichprobenartig überprüft?
*Ich würde das einen Erfolg nennen.
@k-c1-15|Fachartikel|Der Mittelwert lügt nicht, aber er schweigt
In einem Raum sitzen neun Angestellte mit je 3000 Euro Monatsgehalt. Tritt eine Managerin mit 93 000 Euro ein, steigt der Durchschnitt auf 12 000 Euro, ohne dass sich für irgendjemanden etwas geändert hätte. Der Median, also der Wert in der Mitte, bliebe hingegen bei 3000. Welche Kennzahl angemessen ist, hängt von der Frage ab. Wer wissen möchte, was eine typische Person verdient, ist mit dem Median besser beraten; wer die gesamte Lohnsumme berechnen will, braucht den Mittelwert. Misstrauen ist geboten, sobald eine einzelne Zahl ohne Angaben zur Verteilung präsentiert wird. Ein einfaches Diagramm entlarvt manche Behauptung schneller als jede ausgefeilte Analyse.
=
Într-o cameră stau nouă angajați cu câte 3000 de euro salariu lunar. Dacă intră o manageră cu 93 000 de euro, media urcă la 12 000 de euro, fără să se fi schimbat ceva pentru cineva. Mediana, adică valoarea din mijloc, ar rămâne însă la 3000. Ce indicator e potrivit depinde de întrebare. Cine vrea să știe cât câștigă o persoană tipică e mai bine sfătuit cu mediana; cine vrea să calculeze suma totală a salariilor are nevoie de medie. Neîncrederea se impune de îndată ce e prezentată o singură cifră fără date despre distribuție. O diagramă simplă demască unele afirmații mai repede decât orice analiză sofisticată.
?Was passiert, wenn die Managerin eintritt?|Ce se întâmplă când intră managera?|Der Durchschnitt steigt stark.|Der Median steigt stark.|Alle verdienen mehr.
+Der Median beschreibt eine typische Person besser.|Mediana descrie mai bine o persoană tipică.
-Eine einzelne Zahl genügt immer.|O singură cifră e mereu suficientă.
?Was empfiehlt der Autor?|Ce recomandă autorul?|die Verteilung in einem Diagramm anzusehen|nur den Mittelwert zu nutzen|auf Zahlen zu verzichten
*Welche Kennzahl angemessen ist, hängt von der Frage ab.
*Misstrauen ist geboten, sobald eine einzelne Zahl ohne Angaben zur Verteilung präsentiert wird.
`, 'C1');
