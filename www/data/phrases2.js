// Fraze utile suplimentare (B1–C1), adăugate la capitole după cele de bază. @capitol, apoi de|ro
export const PHRASES2 = {};
let ch = null;
for (const l of `
@k-b1-1
Es war das erste Mal, dass ich allein verreiste.|Era prima dată când călătoream singur.
Am Anfang hatte ich Angst, aber dann …|La început mi-a fost teamă, dar apoi …
Zum Glück ging alles gut aus.|Din fericire totul s-a terminat cu bine.
Daran erinnere ich mich gern.|Îmi amintesc cu plăcere de asta.
Seitdem mache ich das jedes Jahr.|De atunci fac asta în fiecare an.
@k-b1-2
Könnten wir den Termin auf Donnerstag verschieben?|Am putea muta întâlnirea pe joi?
Ich melde mich, sobald ich mehr weiß.|Vă contactez de îndată ce știu mai multe.
Anbei finden Sie meinen Lebenslauf.|Atașat găsiți CV-ul meu.
Ab wann könnten Sie bei uns anfangen?|De când ați putea începe la noi?
@k-b1-3
Drücken Sie den Knopf, bis das Licht angeht.|Apăsați butonul până se aprinde lumina.
Das Gerät lässt sich nicht mehr einschalten.|Aparatul nu mai poate fi pornit.
Wozu braucht man dieses Teil?|La ce folosește piesa asta?
Haben Sie es schon mit einem Neustart versucht?|Ați încercat deja o repornire?
So etwas passiert, wenn man die Anleitung nicht liest.|Așa ceva se întâmplă dacă nu citești instrucțiunile.
@k-b1-4
Sie ist jemand, auf den man sich verlassen kann.|E cineva pe care te poți baza.
Das habe ich nicht so gemeint.|N-am vrut să spun asta.
Es tut mir leid, dass ich dich verletzt habe.|Îmi pare rău că te-am rănit.
Können wir in Ruhe darüber reden?|Putem vorbi liniștiți despre asta?
Wir kennen uns seit einer Ewigkeit.|Ne cunoaștem de o veșnicie.
@k-b1-5
Ich hätte mich früher anmelden sollen.|Ar fi trebuit să mă înscriu mai devreme.
An deiner Stelle würde ich es versuchen.|În locul tău aș încerca.
Ich überlege, ob ich das Angebot annehme.|Mă gândesc dacă să accept oferta.
Welche Voraussetzungen muss man erfüllen?|Ce condiții trebuie îndeplinite?
Das ist die Mühe wert.|Merită efortul.
@k-b1-6
Du solltest dir mehr Zeit für dich nehmen.|Ar trebui să-ți iei mai mult timp pentru tine.
Seit ich weniger Kaffee trinke, schlafe ich besser.|De când beau mai puțină cafea, dorm mai bine.
Es geht mir schon viel besser.|Mă simt deja mult mai bine.
Damit sollte man nicht spaßen.|Cu asta nu e de glumit.
Nach der Arbeit schalte ich erst einmal ab.|După muncă mai întâi mă deconectez.
@k-b1-7
Er behauptet, dass er nichts davon gewusst habe.|Susține că nu a știut nimic de asta.
Woher hast du diese Information?|De unde ai informația asta?
Das kommt darauf an.|Depinde.
Man sollte beide Seiten hören.|Ar trebui ascultate ambele părți.
@k-b1-8
Könnten Sie mir das bitte schriftlich geben?|Mi-ați putea da asta în scris, vă rog?
Bis wann muss ich den Antrag abgeben?|Până când trebuie să depun cererea?
Es fehlt noch eine Unterschrift.|Mai lipsește o semnătură.
Ich habe noch keine Antwort erhalten.|Încă n-am primit niciun răspuns.
Welche Frist gilt in diesem Fall?|Ce termen se aplică în acest caz?
@k-b1-9
Hier hat sich in den letzten Jahren viel verändert.|Aici s-au schimbat multe în ultimii ani.
Das ist ja unglaublich!|Asta chiar e de necrezut!
Es wäre schön, wenn es mehr Radwege gäbe.|Ar fi frumos dacă ar fi mai multe piste de biciclete.
Wir sollten sparsamer mit Wasser umgehen.|Ar trebui să fim mai economi cu apa.
Was meinst du denn dazu?|Ce părere ai tu despre asta?
@k-b2-1
Darf ich dazu eine Rückfrage stellen?|Pot pune o întrebare suplimentară?
Das fällt nicht in meinen Zuständigkeitsbereich.|Asta nu ține de atribuțiile mele.
Wir müssen die Prioritäten neu setzen.|Trebuie să restabilim prioritățile.
Ich nehme das gern in Angriff.|Mă apuc cu plăcere de asta.
@k-b2-2
Darauf möchte ich später zurückkommen.|Aș vrea să revin asupra acestui lucru mai târziu.
Das mag sein, trotzdem überzeugt es mich nicht.|O fi, totuși nu mă convinge.
Kommen wir zum nächsten Punkt.|Să trecem la punctul următor.
Wenn ich dazu etwas ergänzen darf: …|Dacă pot să adaug ceva: …
@k-b2-3
Die Nachfrage übersteigt das Angebot.|Cererea depășește oferta.
Unter dem Strich bleibt kaum Gewinn übrig.|Per total abia mai rămâne profit.
Das Preis-Leistungs-Verhältnis stimmt.|Raportul calitate-preț e bun.
Innerhalb eines Jahres hat sich der Preis verdoppelt.|Într-un an prețul s-a dublat.
Wer trägt die Kosten?|Cine suportă costurile?
@k-b2-4
Das Verfahren befindet sich noch in der Testphase.|Procedeul e încă în faza de testare.
Der entscheidende Vorteil besteht darin, dass …|Avantajul decisiv constă în faptul că …
Dadurch wird der Energieverbrauch deutlich gesenkt.|Astfel consumul de energie scade considerabil.
Das ist technisch machbar, aber teuer.|E realizabil tehnic, dar scump.
Vereinfacht gesagt funktioniert es so: …|Simplificat, funcționează așa: …
@k-b2-5
Angeblich hat niemand davon gewusst.|Chipurile, nimeni nu a știut de asta.
Die Mehrheit spricht sich dagegen aus.|Majoritatea se pronunță împotrivă.
Er soll sein Amt niedergelegt haben.|Se zice că și-ar fi dat demisia din funcție.
Davon sind vor allem Familien betroffen.|De asta sunt afectate mai ales familiile.
Man müsste das Problem an der Wurzel packen.|Problema ar trebui rezolvată de la rădăcină.
@k-b2-6
Das ist nur ein Tropfen auf den heißen Stein.|E doar o picătură în ocean.
Dadurch, dass weniger geflogen wird, sinken die Emissionen.|Prin faptul că se zboară mai puțin, scad emisiile.
Es ist höchste Zeit, dass etwas passiert.|E momentul ca în sfârșit să se întâmple ceva.
Ohne klare Regeln wird sich nichts ändern.|Fără reguli clare nu se va schimba nimic.
Das wäre zumindest ein erster Schritt.|Ar fi măcar un prim pas.
@k-b2-7
Ich bin darauf angewiesen, dass man mir hilft.|Depind de ajutorul altora.
Das hat mir gutgetan.|Mi-a făcut bine.
Darauf muss man seinen Körper vorbereiten.|Pentru asta trebuie să-ți pregătești corpul.
Er ist seit Wochen krankgeschrieben.|E în concediu medical de săptămâni bune.
Man darf sich ruhig Hilfe holen.|Poți cere liniștit ajutor.
@k-b2-8
Was mich am meisten interessiert, ist die Praxis.|Ce mă interesează cel mai mult e practica.
Der Kurs baut auf Vorkenntnissen auf.|Cursul se bazează pe cunoștințe anterioare.
Darauf komme ich gleich zu sprechen.|Ajung imediat la asta.
Die Teilnahme wird mit einem Zertifikat bestätigt.|Participarea se confirmă printr-un certificat.
Ich würde gern mein Wissen vertiefen.|Aș vrea să-mi aprofundez cunoștințele.
@k-b2-9
Die Handlung spielt in den siebziger Jahren.|Acțiunea se petrece în anii șaptezeci.
Er tut so, als wüsste er von nichts.|Se face că nu știe nimic.
Das Ende hat mich ehrlich gesagt enttäuscht.|Finalul m-a dezamăgit, sincer să fiu.
Darüber gehen die Meinungen auseinander.|Aici părerile sunt împărțite.
Das Stück regt zum Nachdenken an.|Piesa te pune pe gânduri.
@k-b2-10
Ich fordere Sie auf, den Mangel zu beseitigen.|Vă solicit să remediați defectul.
Setzen Sie sich bitte umgehend mit mir in Verbindung.|Vă rog să mă contactați neîntârziat.
Die Frist läuft am Monatsende ab.|Termenul expiră la sfârșitul lunii.
Andernfalls sehe ich mich gezwungen, …|În caz contrar mă văd nevoit să …
Dem Schreiben sind folgende Unterlagen beigefügt: …|La scrisoare sunt anexate următoarele documente: …
@k-c1-1
Damit wäre beiden Seiten gedient.|Astfel ar fi avantajate ambele părți.
Wir liegen gar nicht so weit auseinander.|Nu suntem chiar atât de departe unul de altul.
Das würde ich ungern übers Knie brechen.|N-aș vrea să forțez lucrurile.
Vorbehaltlich der Zustimmung des Vorstands …|Sub rezerva aprobării consiliului …
Ich gehe davon aus, dass wir eine Lösung finden.|Pornesc de la ideea că vom găsi o soluție.
@k-c1-2
Die Stichprobe ist nicht repräsentativ.|Eșantionul nu e reprezentativ.
Der Zusammenhang ist statistisch signifikant.|Legătura e semnificativă statistic.
Dieser Befund widerspricht früheren Studien.|Această constatare contrazice studiile anterioare.
Korrelation bedeutet nicht zwangsläufig Kausalität.|Corelația nu înseamnă neapărat cauzalitate.
Offen bleibt die Frage, inwiefern …|Rămâne deschisă întrebarea în ce măsură …
@k-c1-3
Davon kann keine Rede sein.|Nici vorbă de așa ceva.
Es bedarf eines breiten gesellschaftlichen Konsenses.|E nevoie de un consens social larg.
Diese Gruppe wird häufig übersehen.|Acest grup e adesea trecut cu vederea.
So einfach ist die Sache nicht.|Lucrurile nu sunt atât de simple.
Hier klaffen Anspruch und Wirklichkeit auseinander.|Aici e o prăpastie între pretenții și realitate.
@k-c1-4
Die Lieferketten sind nach wie vor gestört.|Lanțurile de aprovizionare sunt în continuare perturbate.
Das geht zulasten der Verbraucher.|Asta e în defavoarea consumatorilor.
Der Konzern hat die Erwartungen übertroffen.|Concernul a depășit așteptările.
Davon profitieren in erster Linie die Exporteure.|De asta profită în primul rând exportatorii.
Mit einer raschen Erholung ist nicht zu rechnen.|Nu e de așteptat o revenire rapidă.
@k-c1-5
Der Begriff ist negativ besetzt.|Termenul are conotație negativă.
Das ist, gelinde gesagt, übertrieben.|E, ca să mă exprim blând, exagerat.
Mit anderen Worten: …|Cu alte cuvinte: …
Zwischen den Zeilen liest man etwas anderes.|Printre rânduri se citește altceva.
Sie haben mir das Wort aus dem Mund genommen.|Mi-ați luat vorba din gură.
@k-c1-6
Das geht vielen an die Substanz.|Pe mulți îi consumă profund.
Die Dunkelziffer dürfte weit höher liegen.|Cifra reală e probabil mult mai mare.
Betroffene fühlen sich oft alleingelassen.|Cei afectați se simt adesea lăsați singuri.
Das darf man nicht auf die leichte Schulter nehmen.|Asta nu trebuie luat ușor.
Die Behandlung schlägt gut an.|Tratamentul dă rezultate bune.
@k-c1-7
Uns läuft die Zeit davon.|Timpul ne scapă printre degete.
Das ist Wasser auf die Mühlen der Skeptiker.|Asta e apă la moara scepticilor.
Bis dahin ist es noch ein weiter Weg.|Până acolo mai e cale lungă.
Entgegen allen Erwartungen ist der Verbrauch gesunken.|Contrar tuturor așteptărilor, consumul a scăzut.
Man darf das eine nicht gegen das andere ausspielen.|Nu trebuie să le punem una împotriva celeilalte.
@k-c1-8
Das Gesetz tritt am 1. Januar in Kraft.|Legea intră în vigoare la 1 ianuarie.
Im Zweifel für den Angeklagten.|În dubiu, în favoarea acuzatului.
Dagegen kann man Berufung einlegen.|Împotriva acestui lucru se poate face apel.
Das verstößt gegen das Grundgesetz.|Asta încalcă constituția.
Der Zweck heiligt nicht die Mittel.|Scopul nu scuză mijloacele.
@k-c1-9
Der Dienst ist seit 14 Uhr wieder verfügbar.|Serviciul e din nou disponibil de la ora 14.
Die Daten waren zu keinem Zeitpunkt gefährdet.|Datele nu au fost în pericol în niciun moment.
Wir haben den Vorfall umgehend gemeldet.|Am raportat incidentul imediat.
Dafür fehlt uns derzeit ein klarer Prozess.|Pentru asta ne lipsește momentan un proces clar.
Wer hat in diesem Fall Bereitschaft?|Cine e de gardă în acest caz?
@k-c1-10
Das steht außer Frage.|E în afara oricărei discuții.
Ich möchte das zur Diskussion stellen.|Aș vrea să supun asta discuției.
Dessen ungeachtet halten wir am Plan fest.|Cu toate acestea ne ținem de plan.
Das bringt es auf den Punkt.|Asta spune exact esențialul.
Demzufolge müssen wir umdenken.|Prin urmare trebuie să gândim altfel.
@k-c1-11
Das Stück hat mich kaltgelassen.|Piesa m-a lăsat rece.
Zwischen den Figuren knistert es förmlich.|Între personaje chiar scapără scântei.
Der Autor spielt mit den Erwartungen der Leser.|Autorul se joacă cu așteptările cititorilor.
Über Geschmack lässt sich bekanntlich streiten.|Gusturile, după cum se știe, se discută.
Der Film kam beim Publikum gut an.|Filmul a fost bine primit de public.
@k-c1-12
Es kam, wie es kommen musste.|S-a întâmplat ce trebuia să se întâmple.
Die Ereignisse überschlugen sich.|Evenimentele s-au precipitat.
Das war ein Wendepunkt in der Geschichte.|A fost un punct de cotitură în istorie.
Im Nachhinein ist man immer klüger.|După aceea toți sunt mai deștepți.
Dieses Kapitel ist noch nicht aufgearbeitet.|Acest capitol n-a fost încă asumat pe deplin.
@k-c1-13
Das bleibt häufig auf der Strecke.|Asta rămâne deseori pe dinafară.
Jedes Kind lernt in seinem eigenen Tempo.|Fiecare copil învață în ritmul lui.
Daran hapert es in der Praxis.|Aici se împotmolește în practică.
Man lernt nie aus.|Omul cât trăiește învață.
Ich habe auf dem zweiten Bildungsweg studiert.|Am ajuns la facultate mai târziu, pe altă cale.
@k-c1-14
Jetzt haben wir den Salat!|Acum am dat de belea!
Ich drücke dir die Daumen.|Îți țin pumnii.
Das ist nicht mein Bier.|Nu e treaba mea.
Da liegt der Hund begraben.|Aici e buba.
Du nimmst mich wohl auf den Arm!|Cred că mă iei peste picior!
@k-c1-15
Das Modell liefert plausible, aber falsche Antworten.|Modelul dă răspunsuri plauzibile, dar greșite.
Der Aufwand steht in keinem Verhältnis zum Nutzen.|Efortul e disproporționat față de beneficiu.
Wir sollten klein anfangen und dann ausbauen.|Ar trebui să începem mic și apoi să extindem.
Ohne saubere Daten nützt das beste Modell nichts.|Fără date curate, nici cel mai bun model nu ajută.
Wer haftet, wenn etwas schiefgeht?|Cine răspunde dacă ceva merge prost?
`.split('\n').map((x) => x.trim()).filter(Boolean)) {
  if (l[0] === '@') { ch = l.slice(1); PHRASES2[ch] = []; continue; }
  const [de, ro] = l.split('|').map((x) => x.trim());
  PHRASES2[ch].push({ de, ro });
}
