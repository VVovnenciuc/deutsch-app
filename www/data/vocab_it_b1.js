// Vocabular IT — B1 (baze de date, arhitectură, procese, securitate)
export default { level: 'B1', pack: 'it', general: ['Comunicare profesională'], text: `
#Arhitectură și baze de date
die Datenbankverwaltung|—|administrarea bazelor de date|Ich bin für die Datenbankverwaltung zuständig.|Răspund de administrarea bazelor de date.|Die Datenbankverwaltung wird automatisiert.|Administrarea bazelor de date e automatizată.
das Datenbanksystem|Datenbanksysteme|sistemul de baze de date|Wir nutzen mehrere Datenbanksysteme.|Folosim mai multe sisteme de baze de date.|Welches Datenbanksystem empfiehlst du?|Ce sistem de baze de date recomanzi?
die Abfragesprache|Abfragesprachen|limbajul de interogare|SQL ist eine Abfragesprache.|SQL e un limbaj de interogare.|Die Abfragesprache ist leicht zu lernen.|Limbajul de interogare se învață ușor.
die Prozedur|Prozeduren|procedura (stocată)|Die Logik liegt in einer gespeicherten Prozedur.|Logica e într-o procedură stocată.|Wir rufen die gespeicherte Prozedur auf.|Apelăm procedura stocată.
der Auslöser|Auslöser|trigger-ul / declanșatorul|Der Auslöser schreibt in die Protokolltabelle.|Trigger-ul scrie în tabela de log.|Was war der Auslöser für den Ausfall?|Ce a declanșat căderea?
die Partitionierung|Partitionierungen|partiționarea|Die Partitionierung verbessert die Leistung.|Partiționarea îmbunătățește performanța.|Wir planen eine Partitionierung nach Datum.|Planificăm o partiționare după dată.
die Normalisierung|—|normalizarea|Die Normalisierung vermeidet doppelte Daten.|Normalizarea evită datele duplicate.|Die Tabelle braucht eine Normalisierung.|Tabela are nevoie de normalizare.
die Integrität|—|integritatea|Die Datenintegrität ist gesichert.|Integritatea datelor e asigurată.|Wir prüfen die Integrität der Sicherung.|Verificăm integritatea backup-ului.
die Konsistenz|—|consistența|Die Konsistenz der Daten ist wichtig.|Consistența datelor e importantă.|Nach dem Absturz prüfen wir die Konsistenz.|După crash verificăm consistența.
die Abhängigkeit|Abhängigkeiten|dependența|Die Anwendung hat viele Abhängigkeiten.|Aplicația are multe dependențe.|Wir prüfen die Abhängigkeiten vor dem Update.|Verificăm dependențele înainte de actualizare.
die Zeitpunktwiederherstellung|—|restaurarea la un moment dat (PITR)|Mit WAL ist eine Zeitpunktwiederherstellung möglich.|Cu WAL e posibilă restaurarea la un moment dat.|Wir testen die Zeitpunktwiederherstellung jeden Monat.|Testăm PITR în fiecare lună.
inkrementelle Sicherung||backup-ul incremental|Die inkrementelle Sicherung läuft täglich.|Backup-ul incremental rulează zilnic.|Die inkrementelle Sicherung ist schneller.|Backup-ul incremental e mai rapid.
die Aufbewahrungsfrist|Aufbewahrungsfristen|perioada de retenție|Die Aufbewahrungsfrist beträgt 30 Tage.|Perioada de retenție e de 30 de zile.|Wir müssen die Aufbewahrungsfrist einhalten.|Trebuie să respectăm perioada de retenție.
der Speicherengpass|Speicherengpässe|lipsa de spațiu / memorie|Wir haben einen Speicherengpass.|Avem o lipsă de spațiu.|Der Speicherengpass verursacht Abstürze.|Lipsa de memorie cauzează crash-uri.
der Engpass|Engpässe|blocajul (bottleneck)|Die Festplatte ist der Engpass.|Discul e blocajul.|Wir suchen den Engpass im System.|Căutăm bottleneck-ul din sistem.
die Skalierung|—|scalarea|Die Skalierung in der Cloud ist einfach.|Scalarea în cloud e simplă.|Wir planen eine horizontale Skalierung.|Planificăm o scalare orizontală.
skalierbar||scalabil|Die Lösung muss skalierbar sein.|Soluția trebuie să fie scalabilă.|PostgreSQL ist gut skalierbar.|PostgreSQL scalează bine.
der Lastausgleich|—|load balancing-ul|HAProxy übernimmt den Lastausgleich.|HAProxy face load balancing.|Ohne Lastausgleich ist ein Server überlastet.|Fără load balancing un server e supraîncărcat.
überlastet||supraîncărcat|Der Server ist überlastet.|Serverul e supraîncărcat.|Das Team ist zurzeit überlastet.|Echipa e supraîncărcată acum.
die Umschaltung|Umschaltungen|comutarea (failover/switchover)|Die Umschaltung auf das Replikat hat funktioniert.|Comutarea pe replică a funcționat.|Wir testen die Umschaltung im Wartungsfenster.|Testăm comutarea în fereastra de mentenanță.
das Replikat|Replikate|replica|Das Replikat ist synchron.|Replica e sincronă.|Wir lesen vom Replikat.|Citim de pe replică.
synchron||sincron|Die Replikation läuft synchron.|Replicarea rulează sincron.|Die Uhren sind nicht synchron.|Ceasurile nu sunt sincronizate.
die Zeitsynchronisation|—|sincronizarea timpului (NTP)|Die Zeitsynchronisation funktioniert nicht.|Sincronizarea timpului nu funcționează.|Ohne Zeitsynchronisation gibt es Probleme im Cluster.|Fără sincronizarea timpului apar probleme în cluster.
#Procese și management IT
der Änderungsantrag|Änderungsanträge|cererea de modificare (change request)|Ich stelle einen Änderungsantrag.|Depun o cerere de modificare.|Der Änderungsantrag wurde genehmigt.|Cererea de modificare a fost aprobată.
die Freigabe|Freigaben|aprobarea / release-ul / partajarea|Wir warten auf die Freigabe.|Așteptăm aprobarea.|Die Freigabe ist für Freitag geplant.|Release-ul e planificat vineri.
freigeben|er gibt frei · hat freigegeben|a aproba / a elibera|Der Chef hat das Update freigegeben.|Șeful a aprobat actualizarea.|Der Speicher wird freigegeben.|Memoria e eliberată.
die Bereitstellung|Bereitstellungen|deploy-ul / punerea la dispoziție|Die Bereitstellung läuft automatisch.|Deploy-ul rulează automat.|Die Bereitstellung neuer Server dauert Minuten.|Punerea la dispoziție a serverelor noi durează minute.
bereitstellen|er stellt bereit · hat bereitgestellt|a pune la dispoziție / a face deploy|Wir stellen die neue Version bereit.|Facem deploy la versiunea nouă.|Bitte stellen Sie die Daten bereit.|Vă rog puneți datele la dispoziție.
die Versionsverwaltung|—|controlul versiunilor|Wir nutzen Git zur Versionsverwaltung.|Folosim Git pentru controlul versiunilor.|Alle Skripte sind in der Versionsverwaltung.|Toate scripturile sunt în controlul versiunilor.
das Repository|Repositorys|repository-ul|Das Skript liegt im Repository.|Scriptul e în repository.|Ich klone das Repository.|Clonez repository-ul.
die Pipeline|Pipelines|pipeline-ul|Die Pipeline ist fehlgeschlagen.|Pipeline-ul a eșuat.|Die Pipeline baut die App automatisch.|Pipeline-ul construiește aplicația automat.
fehlschlagen|es schlägt fehl · ist fehlgeschlagen|a eșua|Die Sicherung ist fehlgeschlagen.|Backup-ul a eșuat.|Wenn der Test fehlschlägt, stoppen wir.|Dacă testul eșuează, ne oprim.
die Anforderungsanalyse|Anforderungsanalysen|analiza cerințelor|Die Anforderungsanalyse ist abgeschlossen.|Analiza cerințelor e finalizată.|Wir beginnen mit der Anforderungsanalyse.|Începem cu analiza cerințelor.
die Risikobewertung|Risikobewertungen|evaluarea riscului|Wir machen eine Risikobewertung.|Facem o evaluare a riscului.|Die Risikobewertung zeigt ein hohes Risiko.|Evaluarea riscului arată un risc mare.
das Risiko|Risiken|riscul|Das Risiko ist zu hoch.|Riscul e prea mare.|Wir minimieren das Risiko.|Minimizăm riscul.
der Notfallplan|Notfallpläne|planul de urgență (DR)|Wir aktualisieren den Notfallplan.|Actualizăm planul de urgență.|Der Notfallplan wurde getestet.|Planul de urgență a fost testat.
die Notfallwiederherstellung|—|recuperarea în caz de dezastru|Die Notfallwiederherstellung dauert vier Stunden.|Recuperarea în caz de dezastru durează patru ore.|Wir üben die Notfallwiederherstellung zweimal im Jahr.|Exersăm recuperarea de două ori pe an.
die Wiederanlaufzeit|—|timpul de repornire (RTO)|Die Wiederanlaufzeit darf maximal zwei Stunden betragen.|Timpul de repornire poate fi maxim două ore.|Wir haben die Wiederanlaufzeit verkürzt.|Am redus timpul de repornire.
die Verfügbarkeit|—|disponibilitatea|Die Verfügbarkeit liegt bei 99,9 Prozent.|Disponibilitatea e de 99,9%.|Wir messen die Verfügbarkeit jeden Monat.|Măsurăm disponibilitatea lunar.
die Dienstleistungsvereinbarung|Dienstleistungsvereinbarungen|acordul de nivel de serviciu (SLA)|Die Dienstleistungsvereinbarung garantiert 99,9 Prozent.|SLA-ul garantează 99,9%.|Wir haben die Dienstleistungsvereinbarung eingehalten.|Am respectat SLA-ul.
die Kapazitätsplanung|—|planificarea capacității|Die Kapazitätsplanung ist für nächstes Jahr.|Planificarea capacității e pentru anul viitor.|Ohne Kapazitätsplanung wird der Speicher knapp.|Fără planificarea capacității, spațiul devine insuficient.
die Nachbereitung|—|analiza post-incident|In der Nachbereitung analysieren wir den Vorfall.|În analiza post-incident discutăm incidentul.|Die Nachbereitung ist für Montag geplant.|Analiza post-incident e planificată luni.
die Maßnahme|Maßnahmen|măsura|Welche Maßnahmen schlagen Sie vor?|Ce măsuri propuneți?|Die Maßnahmen wurden umgesetzt.|Măsurile au fost implementate.
umsetzen|er setzt um · hat umgesetzt|a implementa / a pune în practică|Wir setzen den Plan um.|Punem planul în practică.|Die Änderung wurde schnell umgesetzt.|Modificarea a fost implementată repede.
die Umsetzung|Umsetzungen|implementarea|Die Umsetzung dauert zwei Wochen.|Implementarea durează două săptămâni.|Die Umsetzung war erfolgreich.|Implementarea a reușit.
der Zeitplan|Zeitpläne|planificarea / calendarul|Wir sind im Zeitplan.|Suntem în grafic.|Der Zeitplan ist sehr eng.|Calendarul e foarte strâns.
der Meilenstein|Meilensteine|jalonul (milestone)|Wir haben den ersten Meilenstein erreicht.|Am atins primul jalon.|Der nächste Meilenstein ist im März.|Următorul jalon e în martie.
#Securitate și conformitate
der Datenschutz|—|protecția datelor|Der Datenschutz ist in Deutschland streng.|Protecția datelor e strictă în Germania.|Die Datenschutzerklärung ist auf der Webseite.|Declarația de protecție a datelor e pe site.
personenbezogen||cu caracter personal|Die Tabelle enthält personenbezogene Daten.|Tabela conține date cu caracter personal.|Personenbezogene Daten müssen geschützt werden.|Datele personale trebuie protejate.
die Zugriffskontrolle|Zugriffskontrollen|controlul accesului|Die Zugriffskontrolle ist sehr streng.|Controlul accesului e foarte strict.|Wir prüfen die Zugriffskontrolle jedes Quartal.|Verificăm controlul accesului trimestrial.
die Zwei-Faktor-Authentifizierung|—|autentificarea în doi pași|Bitte aktivieren Sie die Zwei-Faktor-Authentifizierung.|Vă rog activați autentificarea în doi pași.|Ohne Zwei-Faktor-Authentifizierung kein Zugang.|Fără autentificare în doi pași nu e acces.
das Zertifikat|Zertifikate|certificatul (SSL/TLS)|Das Zertifikat läuft nächste Woche ab.|Certificatul expiră săptămâna viitoare.|Wir erneuern das Zertifikat.|Reînnoim certificatul.
ablaufen|es läuft ab · ist abgelaufen|a expira|Das Passwort ist abgelaufen.|Parola a expirat.|Wann läuft der Vertrag ab?|Când expiră contractul?
die Schwachstelle|Schwachstellen|vulnerabilitatea|Der Scan hat drei Schwachstellen gefunden.|Scanarea a găsit trei vulnerabilități.|Die Schwachstelle wurde geschlossen.|Vulnerabilitatea a fost închisă.
der Patch|Patches|patch-ul|Wir spielen den Patch heute Nacht ein.|Aplicăm patch-ul diseară.|Der Patch behebt die Sicherheitslücke.|Patch-ul remediază vulnerabilitatea.
einspielen|er spielt ein · hat eingespielt|a aplica (un patch / un backup)|Ich spiele das Backup auf dem Testserver ein.|Aplic backup-ul pe serverul de test.|Die Updates wurden eingespielt.|Actualizările au fost aplicate.
das Audit|Audits|auditul|Nächsten Monat haben wir eine Prüfung.|Luna viitoare avem un audit.|Die Prüfung war ohne Befund.|Auditul a fost fără observații.
die Richtlinie|Richtlinien|politica / directiva|Laut Richtlinie muss das Passwort 12 Zeichen haben.|Conform politicii, parola trebuie să aibă 12 caractere.|Die Richtlinie gilt für alle Mitarbeiter.|Politica se aplică tuturor angajaților.
die Protokollierung|—|logarea (audit logging)|Die Protokollierung ist aktiviert.|Logarea e activată.|Ohne Protokollierung können wir nichts nachweisen.|Fără logare nu putem dovedi nimic.
nachvollziehbar||trasabil / ușor de urmărit|Jede Änderung muss nachvollziehbar sein.|Fiecare modificare trebuie să fie trasabilă.|Die Dokumentation ist gut nachvollziehbar.|Documentația e ușor de urmărit.
der Verstoß|Verstöße|încălcarea|Das ist ein Verstoß gegen den Datenschutz.|E o încălcare a protecției datelor.|Verstöße werden gemeldet.|Încălcările sunt raportate.
#Comunicare profesională
die Rückfrage|Rückfragen|întrebarea suplimentară|Bei Rückfragen melden Sie sich bitte.|Pentru întrebări, vă rog contactați-ne.|Ich habe noch eine Rückfrage.|Mai am o întrebare.
die Abstimmung|Abstimmungen|coordonarea / votul|Wir brauchen eine Abstimmung mit dem Netzwerkteam.|Avem nevoie de o coordonare cu echipa de rețea.|Die Abstimmung dauert länger.|Coordonarea durează mai mult.
abstimmen|er stimmt ab · hat abgestimmt|a coordona / a vota|Ich stimme den Termin mit dem Kunden ab.|Coordonez data cu clientul.|Wir haben die Änderung abgestimmt.|Am coordonat modificarea.
der Stand|Stände|stadiul|Was ist der aktuelle Stand?|Care e stadiul actual?|Ich gebe dir morgen den Stand durch.|Îți comunic mâine stadiul.
die Zusammenfassung|Zusammenfassungen|rezumatul|Hier ist eine kurze Zusammenfassung.|Iată un scurt rezumat.|Bitte schick mir eine Zusammenfassung.|Te rog trimite-mi un rezumat.
die Tagesordnung|Tagesordnungen|ordinea de zi (agenda)|Was steht auf der Tagesordnung?|Ce e pe ordinea de zi?|Ich habe die Tagesordnung verschickt.|Am trimis agenda.
das Sitzungsprotokoll|Sitzungsprotokolle|procesul-verbal al ședinței|Wer schreibt das Protokoll?|Cine scrie procesul-verbal?|Das Protokoll ist im Anhang.|Procesul-verbal e în atașament.
verlängern|er verlängert · hat verlängert|a prelungi|Können wir die Frist verlängern?|Putem prelungi termenul?|Die Frist wurde um eine Woche verlängert.|Termenul a fost prelungit cu o săptămână.
`};
