// Vocabular IT — B2 (partea 3)
export default { level: 'B2', pack: 'it', text: `
#Arhitectură și cloud
die Abfrageoptimierung|—|optimizarea interogărilor|Die Abfrageoptimierung spart viel Zeit.|Optimizarea interogărilor economisește mult timp.|Ich arbeite an der Abfrageoptimierung.|Lucrez la optimizarea interogărilor.
der Indexscan|Indexscans|scanarea indexului (index scan)|Der Plan zeigt einen Indexscan.|Planul arată un index scan.|Ein Indexscan ist hier schneller.|Un index scan e mai rapid aici.
die Verklemmung|Verklemmungen|interblocarea (deadlock)|Zwei Transaktionen verursachten eine Verklemmung.|Două tranzacții au cauzat o interblocare.|Die Datenbank löst die Verklemmung automatisch.|Baza de date rezolvă automat interblocarea.
die Isolationsstufe|Isolationsstufen|nivelul de izolare|Die Isolationsstufe ist Read Committed.|Nivelul de izolare e Read Committed.|Eine höhere Isolationsstufe kostet Leistung.|Un nivel de izolare mai mare costă performanță.
das Schreibprotokoll|Schreibprotokolle|jurnalul de scriere (WAL)|Das Schreibprotokoll wird archiviert.|Jurnalul de scriere e arhivat.|Ohne Schreibprotokoll keine Wiederherstellung.|Fără WAL nu există recuperare.
die Transaktionsprotokollierung|—|jurnalizarea tranzacțiilor|Die Transaktionsprotokollierung ist aktiviert.|Jurnalizarea tranzacțiilor e activată.|Die Transaktionsprotokollierung braucht viel Platz.|Jurnalizarea tranzacțiilor ocupă mult spațiu.
die Partition|Partitionen|partiția|Jede Partition enthält einen Monat.|Fiecare partiție conține o lună.|Wir löschen alte Partitionen.|Ștergem partițiile vechi.
die Denormalisierung|—|denormalizarea|Denormalisierung beschleunigt Berichte.|Denormalizarea accelerează rapoartele.|Wir haben uns für Denormalisierung entschieden.|Am ales denormalizarea.
die Zeichenkodierung|Zeichenkodierungen|codificarea caracterelor|Die Zeichenkodierung ist UTF-8.|Codificarea caracterelor e UTF-8.|Falsche Zeichenkodierung zerstört Umlaute.|O codificare greșită strică umlauturile.
die Sortierfolge|Sortierfolgen|ordinea de sortare (collation)|Die Sortierfolge ist falsch eingestellt.|Collation-ul e setat greșit.|Nach dem Upgrade änderte sich die Sortierfolge.|După upgrade s-a schimbat collation-ul.
der Zwischenspeicher|Zwischenspeicher|memoria cache|Die Daten liegen im Zwischenspeicher.|Datele sunt în cache.|Leere den Zwischenspeicher.|Golește cache-ul.
die Auslagerungsdatei|Auslagerungsdateien|fișierul de swap|Die Auslagerungsdatei ist voll.|Fișierul de swap e plin.|Wir vergrößern die Auslagerungsdatei.|Mărim fișierul de swap.
die Prozessorlast|—|încărcarea procesorului|Die Prozessorlast liegt bei 90 Prozent.|Încărcarea procesorului e de 90%.|Die Prozessorlast steigt nachts.|Încărcarea procesorului crește noaptea.
die Replik|Repliken|replica|Die Replik ist synchron.|Replica e sincronă.|Wir lesen von der Replik.|Citim de pe replică.
replizieren|er repliziert · hat repliziert|a replica|Die Daten werden in Echtzeit repliziert.|Datele sunt replicate în timp real.|Wir replizieren in ein zweites Rechenzentrum.|Replicăm într-un al doilea centru de date.
asynchron||asincron|Die Replikation ist asynchron.|Replicarea e asincronă.|Asynchrone Replikation kann Daten verlieren.|Replicarea asincronă poate pierde date.
der Verzug|—|întârzierea (lag)|Die Replik hat zehn Sekunden Verzug.|Replica are zece secunde de lag.|Wir überwachen den Verzug der Replikation.|Monitorizăm lag-ul replicării.
der Schreibzugriff|Schreibzugriffe|accesul de scriere|Der Benutzer hat keinen Schreibzugriff.|Utilizatorul nu are acces de scriere.|Schreibzugriffe gehen nur an den Primärknoten.|Scrierile merg doar la nodul primar.
der Lesezugriff|Lesezugriffe|accesul de citire|Das Team hat nur Lesezugriff.|Echipa are doar acces de citire.|Lesezugriffe werden verteilt.|Citirile sunt distribuite.
konsistent||consistent|Die Daten sind konsistent.|Datele sunt consistente.|Das Backup ist nicht konsistent.|Backup-ul nu e consistent.
das Upgrade|Upgrades|actualizarea (upgrade-ul)|Das Upgrade auf PostgreSQL 17 ist geplant.|Upgrade-ul la PostgreSQL 17 e planificat.|Nach dem Upgrade testen wir alles.|După upgrade testăm tot.
der Thread|Threads|firul de execuție|Jeder Thread bearbeitet eine Anfrage.|Fiecare fir de execuție tratează o cerere.|Zu viele Threads blockieren sich.|Prea multe fire se blochează reciproc.
das Abbild|Abbilder|imaginea (de container / disc)|Wir erstellen ein Abbild des Systems.|Creăm o imagine a sistemului.|Das Abbild ist 2 GB groß.|Imaginea are 2 GB.
der Hypervisor|Hypervisoren|hipervizorul|Der Hypervisor verwaltet die VMs.|Hipervizorul gestionează VM-urile.|Wir nutzen VMware als Hypervisor.|Folosim VMware ca hipervizor.
die Netzwerkkarte|Netzwerkkarten|placa de rețea|Die Netzwerkkarte ist defekt.|Placa de rețea e defectă.|Der Server hat zwei Netzwerkkarten.|Serverul are două plăci de rețea.
der Port|Ports|portul|PostgreSQL läuft auf Port 5432.|PostgreSQL rulează pe portul 5432.|Der Port ist in der Firewall gesperrt.|Portul e blocat în firewall.
die IP-Adresse|IP-Adressen|adresa IP|Der Server hat eine feste IP-Adresse.|Serverul are o adresă IP fixă.|Welche IP-Adresse hat die VM?|Ce adresă IP are VM-ul?
der DNS-Eintrag|DNS-Einträge|înregistrarea DNS|Wir ändern den DNS-Eintrag.|Modificăm înregistrarea DNS.|Der DNS-Eintrag zeigt auf den alten Server.|Înregistrarea DNS arată spre serverul vechi.
#DevOps și automatizare
die Konfigurationsdatei|Konfigurationsdateien|fișierul de configurare|Die Konfigurationsdatei liegt unter /etc.|Fișierul de configurare e în /etc.|Ansible erzeugt die Konfigurationsdatei.|Ansible generează fișierul de configurare.
die Umgebungsvariable|Umgebungsvariablen|variabila de mediu|Setze die Umgebungsvariable PGDATA.|Setează variabila de mediu PGDATA.|Passwörter gehören nicht in Umgebungsvariablen.|Parolele nu se pun în variabile de mediu.
skripten|er skriptet · hat geskriptet|a scrie scripturi (a automatiza)|Ich skripte die Installation.|Automatizez instalarea cu scripturi.|Alles, was man zweimal macht, sollte man skripten.|Ce faci de două ori ar trebui automatizat.
die Kommandozeile|Kommandozeilen|linia de comandă|Ich arbeite gern auf der Kommandozeile.|Îmi place să lucrez în linia de comandă.|Starte das Tool über die Kommandozeile.|Pornește unealta din linia de comandă.
das Terminal|Terminals|terminalul|Öffne ein Terminal.|Deschide un terminal.|Im Terminal sehe ich die Logs.|În terminal văd log-urile.
die Shell|Shells|shell-ul|Die Standard-Shell ist Bash.|Shell-ul implicit e Bash.|Ich schreibe ein Shell-Skript.|Scriu un script shell.
der Daemon|Daemons|daemonul (serviciul de fundal)|Der Daemon läuft im Hintergrund.|Daemonul rulează în fundal.|Der Daemon ist abgestürzt.|Daemonul a căzut.
der Neustart|Neustarts|repornirea|Nach dem Neustart funktioniert alles.|După repornire funcționează tot.|Ein Neustart ist nicht nötig.|Nu e necesară o repornire.
deinstallieren|er deinstalliert · hat deinstalliert|a dezinstala|Ich deinstalliere die alte Version.|Dezinstalez versiunea veche.|Das Paket wurde deinstalliert.|Pachetul a fost dezinstalat.
der Rollback|Rollbacks|revenirea (rollback-ul)|Wir machen einen Rollback.|Facem rollback.|Der Rollback dauerte fünf Minuten.|Rollback-ul a durat cinci minute.
der Fehlerbericht|Fehlerberichte|raportul de eroare|Ich schreibe einen Fehlerbericht.|Scriu un raport de eroare.|Der Fehlerbericht ist unvollständig.|Raportul de eroare e incomplet.
debuggen|er debuggt · hat gedebuggt|a depana (debug)|Ich debugge das Skript.|Depanez scriptul.|Wir haben stundenlang gedebuggt.|Am depanat ore întregi.
der Workaround|Workarounds|soluția de ocolire (workaround)|Bis zum Patch nutzen wir einen Workaround.|Până la patch folosim un workaround.|Der Workaround ist nicht schön.|Soluția de ocolire nu e frumoasă.
die Umgehungslösung|Umgehungslösungen|soluția temporară de ocolire|Wir haben eine Umgehungslösung gefunden.|Am găsit o soluție de ocolire.|Die Umgehungslösung ist dokumentiert.|Soluția de ocolire e documentată.
#Securitate avansată
das Kennwort|Kennwörter|parola|Das Kennwort ist abgelaufen.|Parola a expirat.|Ändern Sie Ihr Kennwort regelmäßig.|Schimbați-vă parola regulat.
die Kennwortrichtlinie|Kennwortrichtlinien|politica de parole|Die Kennwortrichtlinie verlangt 12 Zeichen.|Politica de parole cere 12 caractere.|Wir verschärfen die Kennwortrichtlinie.|Înăsprim politica de parole.
die Rolle|Rollen|rolul|Der Benutzer hat die Rolle Leser.|Utilizatorul are rolul de cititor.|Welche Rolle spielst du im Projekt?|Ce rol ai în proiect?
das Rollenkonzept|Rollenkonzepte|conceptul de roluri (modelul de acces)|Das Rollenkonzept regelt den Zugriff.|Modelul de roluri reglementează accesul.|Wir überarbeiten das Rollenkonzept.|Revizuim modelul de roluri.
die Sitzung (Login)|—|sesiunea (de conectare)|Die Sitzung läuft nach 30 Minuten ab.|Sesiunea expiră după 30 de minute.|Alle Sitzungen wurden beendet.|Toate sesiunile au fost închise.
das Zeitlimit|Zeitlimits|limita de timp (timeout)|Das Zeitlimit beträgt 60 Sekunden.|Timeout-ul e de 60 de secunde.|Die Abfrage hat das Zeitlimit überschritten.|Interogarea a depășit limita de timp.
entschlüsseln|er entschlüsselt · hat entschlüsselt|a decripta|Nur wir können die Daten entschlüsseln.|Doar noi putem decripta datele.|Die Nachricht wurde entschlüsselt.|Mesajul a fost decriptat.
die Signatur|Signaturen|semnătura (digitală)|Die Signatur ist gültig.|Semnătura e validă.|Pakete werden per Signatur geprüft.|Pachetele sunt verificate prin semnătură.
der Hashwert|Hashwerte|valoarea hash|Der Hashwert stimmt überein.|Valoarea hash corespunde.|Passwörter speichert man als Hashwert.|Parolele se stochează ca hash.
die Prüfsumme|Prüfsummen|suma de control|Die Prüfsumme ist falsch.|Suma de control e greșită.|pgBackRest prüft die Prüfsummen.|pgBackRest verifică sumele de control.
der Angreifer|Angreifer|atacatorul|Der Angreifer kam über eine Lücke.|Atacatorul a intrat printr-o breșă.|Angreifer suchen schwache Passwörter.|Atacatorii caută parole slabe.
das Phishing|—|phishingul|Vorsicht vor Phishing-Mails.|Atenție la e-mailurile de phishing.|Phishing ist der häufigste Angriff.|Phishingul e cel mai frecvent atac.
das Einmalpasswort|Einmalpasswörter|parola unică (OTP)|Das Einmalpasswort kommt per SMS.|Parola unică vine prin SMS.|Jedes Einmalpasswort gilt 30 Sekunden.|Fiecare OTP e valabil 30 de secunde.
die Sitzungsübernahme|—|deturnarea sesiunii (session hijacking)|Die Sitzungsübernahme ist ein bekannter Angriff.|Deturnarea sesiunii e un atac cunoscut.|HTTPS schützt vor Sitzungsübernahme.|HTTPS protejează de deturnarea sesiunii.
der Brute-Force-Angriff|Brute-Force-Angriffe|atacul brute force|Fail2ban blockiert Brute-Force-Angriffe.|Fail2ban blochează atacurile brute force.|Der Server wurde von einem Brute-Force-Angriff getroffen.|Serverul a fost lovit de un atac brute force.
die SQL-Injektion|SQL-Injektionen|injecția SQL|Prepared Statements verhindern SQL-Injektionen.|Prepared statements previn injecțiile SQL.|Die Webseite war anfällig für SQL-Injektion.|Site-ul era vulnerabil la injecție SQL.
die Eingabevalidierung|—|validarea datelor de intrare|Ohne Eingabevalidierung ist die App unsicher.|Fără validarea intrărilor aplicația e nesigură.|Die Eingabevalidierung prüft jedes Feld.|Validarea verifică fiecare câmp.
härten|er härtet · hat gehärtet|a securiza (hardening)|Wir härten den neuen Server.|Securizăm serverul nou.|Das System wurde nach CIS gehärtet.|Sistemul a fost securizat după CIS.
#Management IT
die Warnmeldung|Warnmeldungen|mesajul de avertizare|Zabbix schickt eine Warnmeldung.|Zabbix trimite o avertizare.|Zu viele Warnmeldungen werden ignoriert.|Prea multe avertizări sunt ignorate.
die Benachrichtigung|Benachrichtigungen|notificarea|Ich bekomme eine Benachrichtigung aufs Handy.|Primesc o notificare pe telefon.|Schalte die Benachrichtigungen aus.|Dezactivează notificările.
der Wartungsvertrag|Wartungsverträge|contractul de mentenanță|Der Wartungsvertrag läuft aus.|Contractul de mentenanță expiră.|Der Wartungsvertrag deckt Hardware ab.|Contractul de mentenanță acoperă hardware-ul.
die Ausfallzeit|Ausfallzeiten|timpul de nefuncționare (downtime)|Die Ausfallzeit betrug zwei Stunden.|Downtime-ul a fost de două ore.|Wir minimieren die Ausfallzeit.|Minimizăm downtime-ul.
die Sicherungskopie|Sicherungskopien|copia de siguranță|Mach eine Sicherungskopie vor dem Update.|Fă o copie de siguranță înainte de actualizare.|Die Sicherungskopie liegt auf dem NFS.|Copia de siguranță e pe NFS.
die Rotation|Rotationen|rotația (log-urilor / turelor)|Die Log-Rotation läuft täglich.|Rotația log-urilor rulează zilnic.|Wir haben eine Rotation für den Bereitschaftsdienst.|Avem o rotație pentru gardă.
die Revision|Revisionen|auditul intern / revizia|Die Revision prüft die Zugriffsrechte.|Auditul intern verifică drepturile de acces.|Die Revision kommt nächste Woche.|Auditul vine săptămâna viitoare.
der Revisor|Revisoren|auditorul (intern)|Der Revisor will die Protokolle sehen.|Auditorul vrea să vadă jurnalele.|Die Revisoren waren zufrieden.|Auditorii au fost mulțumiți.
die Compliance|—|conformitatea (compliance)|Die Compliance verlangt Verschlüsselung.|Conformitatea cere criptare.|Er arbeitet in der Compliance.|Lucrează în departamentul de conformitate.
das Handbuch|Handbücher|manualul|Das steht im Handbuch.|Asta scrie în manual.|Ich aktualisiere das Betriebshandbuch.|Actualizez manualul de operare.
das Ticketsystem|Ticketsysteme|sistemul de tichete|Jede Anfrage geht ins Ticketsystem.|Fiecare cerere intră în sistemul de tichete.|Wir nutzen Jira als Ticketsystem.|Folosim Jira ca sistem de tichete.
das Problemmanagement|—|managementul problemelor|Das Problemmanagement sucht die Ursache.|Managementul problemelor caută cauza.|Problemmanagement ist Teil von ITIL.|Managementul problemelor face parte din ITIL.
das Änderungsmanagement|—|managementul schimbărilor|Jede Änderung läuft über das Änderungsmanagement.|Orice schimbare trece prin managementul schimbărilor.|Das Änderungsmanagement hat die Änderung genehmigt.|Managementul schimbărilor a aprobat modificarea.
`};
