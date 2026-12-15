// Vocabular IT — B2 (partea 2)
export default { level: 'B2', pack: 'it', text: `
#Arhitectură și cloud
die Hochverfügbarkeitslösung|Hochverfügbarkeitslösungen|soluția de disponibilitate ridicată|Patroni ist unsere Hochverfügbarkeitslösung.|Patroni e soluția noastră de HA.|Wir evaluieren mehrere Hochverfügbarkeitslösungen.|Evaluăm mai multe soluții de HA.
der Primärknoten|Primärknoten|nodul primar|Der Primärknoten ist ausgefallen.|Nodul primar a căzut.|Alle Schreibzugriffe gehen an den Primärknoten.|Toate scrierile merg la nodul primar.
der Sekundärknoten|Sekundärknoten|nodul secundar|Der Sekundärknoten übernimmt.|Nodul secundar preia.|Wir lesen vom Sekundärknoten.|Citim de pe nodul secundar.
das Quorum|Quoren|cvorumul|Ohne Quorum gibt es keinen Failover.|Fără cvorum nu există failover.|etcd braucht ein Quorum aus drei Knoten.|etcd are nevoie de un cvorum de trei noduri.
die Split-Brain-Situation|Split-Brain-Situationen|situația de split-brain|Eine Split-Brain-Situation muss verhindert werden.|O situație de split-brain trebuie prevenită.|Das Quorum verhindert eine Split-Brain-Situation.|Cvorumul previne split-brain-ul.
die Speichervirtualisierung|—|virtualizarea stocării|Die Speichervirtualisierung vereinfacht die Verwaltung.|Virtualizarea stocării simplifică administrarea.|Wir nutzen Speichervirtualisierung im SAN.|Folosim virtualizarea stocării în SAN.
die Momentaufnahme|Momentaufnahmen|snapshot-ul|Vor dem Update machen wir eine Momentaufnahme.|Înainte de actualizare facem un snapshot.|Die Momentaufnahme dauert nur Sekunden.|Snapshot-ul durează doar câteva secunde.
die Wiederherstellungsprobe|Wiederherstellungsproben|testul de restaurare|Die Wiederherstellungsprobe war erfolgreich.|Testul de restaurare a reușit.|Wir machen jedes Quartal eine Wiederherstellungsprobe.|Facem un test de restaurare în fiecare trimestru.
das Wiederherstellungsziel|Wiederherstellungsziele|obiectivul de recuperare (RPO/RTO)|Das Wiederherstellungsziel liegt bei 15 Minuten Datenverlust.|Obiectivul de recuperare e de 15 minute pierdere de date.|Wir haben das Wiederherstellungsziel erreicht.|Am atins obiectivul de recuperare.
die Mandantenfähigkeit|—|arhitectura multi-tenant|Die Software unterstützt Mandantenfähigkeit.|Software-ul suportă multi-tenancy.|Mandantenfähigkeit spart Kosten.|Arhitectura multi-tenant economisește costuri.
der Mandant|Mandanten|clientul (tenant-ul)|Jeder Mandant hat ein eigenes Schema.|Fiecare client are propria schemă.|Die Daten der Mandanten sind getrennt.|Datele clienților sunt separate.
die Lastverteilung|—|distribuirea încărcării|Die Lastverteilung erfolgt über HAProxy.|Distribuirea încărcării se face prin HAProxy.|Ohne Lastverteilung ist ein Knoten überlastet.|Fără distribuire un nod e supraîncărcat.
die Ressourcenzuweisung|—|alocarea resurselor|Die Ressourcenzuweisung ist dynamisch.|Alocarea resurselor e dinamică.|Wir optimieren die Ressourcenzuweisung.|Optimizăm alocarea resurselor.
#DevOps și automatizare
die Automatisierungsplattform|Automatisierungsplattformen|platforma de automatizare|Wir führen eine Automatisierungsplattform ein.|Introducem o platformă de automatizare.|Die Automatisierungsplattform spart Stunden.|Platforma de automatizare economisește ore.
der Bereitstellungsprozess|Bereitstellungsprozesse|procesul de deploy|Der Bereitstellungsprozess ist vollständig automatisiert.|Procesul de deploy e complet automatizat.|Wir verkürzen den Bereitstellungsprozess.|Scurtăm procesul de deploy.
die Testabdeckung|—|acoperirea cu teste|Die Testabdeckung liegt bei 80 Prozent.|Acoperirea cu teste e de 80%.|Wir müssen die Testabdeckung erhöhen.|Trebuie să creștem acoperirea cu teste.
der Komponententest|Komponententests|testul unitar|Jeder Komponententest muss bestehen.|Fiecare test unitar trebuie să treacă.|Wir schreiben Komponententests.|Scriem teste unitare.
der Lasttest|Lasttests|testul de încărcare|Der Lasttest zeigt den Engpass.|Testul de încărcare arată bottleneck-ul.|Vor der Migration machen wir einen Lasttest.|Înainte de migrare facem un test de încărcare.
die Codeüberprüfung|Codeüberprüfungen|code review-ul|Jede Änderung braucht eine Codeüberprüfung.|Fiecare modificare are nevoie de code review.|Die Codeüberprüfung hat Fehler gefunden.|Code review-ul a găsit erori.
der Zweig|Zweige|ramura (branch)|Ich arbeite in einem eigenen Zweig.|Lucrez pe o ramură proprie.|Der Zweig wurde zusammengeführt.|Ramura a fost unită.
zusammenführen|er führt zusammen · hat zusammengeführt|a uni (merge)|Wir führen die Änderungen zusammen.|Unim modificările.|Die Daten wurden zusammengeführt.|Datele au fost unite.
der Konflikt (Code)|—|conflictul (de merge)|Beim Zusammenführen gab es einen Konflikt.|La merge a apărut un conflict.|Ich löse den Konflikt manuell.|Rezolv conflictul manual.
die Abhängigkeitsverwaltung|—|managementul dependențelor|Die Abhängigkeitsverwaltung ist wichtig für die Sicherheit.|Managementul dependențelor e important pentru securitate.|Wir automatisieren die Abhängigkeitsverwaltung.|Automatizăm managementul dependențelor.
das Artefakt|Artefakte|artefactul (build)|Die Pipeline erzeugt ein Artefakt.|Pipeline-ul generează un artefact.|Das Artefakt wird in der Registry gespeichert.|Artefactul e stocat în registry.
die Geheimnisverwaltung|—|gestionarea secretelor|Passwörter gehören in die Geheimnisverwaltung.|Parolele țin de gestionarea secretelor.|Wir nutzen Vault zur Geheimnisverwaltung.|Folosim Vault pentru gestionarea secretelor.
#Securitate avansată
die Sicherheitsarchitektur|Sicherheitsarchitekturen|arhitectura de securitate|Die Sicherheitsarchitektur wurde überarbeitet.|Arhitectura de securitate a fost revizuită.|Zero Trust ist eine moderne Sicherheitsarchitektur.|Zero Trust e o arhitectură de securitate modernă.
die Netzwerksegmentierung|—|segmentarea rețelei|Die Netzwerksegmentierung begrenzt Angriffe.|Segmentarea rețelei limitează atacurile.|Die Datenbanken liegen in einem eigenen Segment.|Bazele de date sunt într-un segment propriu.
die Mehrfaktor-Authentifizierung|—|autentificarea multifactor|Mehrfaktor-Authentifizierung ist Pflicht.|Autentificarea multifactor e obligatorie.|Ohne Mehrfaktor-Authentifizierung kein VPN.|Fără MFA nu există VPN.
das Sicherheitsbewusstsein|—|conștientizarea securității|Wir schulen das Sicherheitsbewusstsein der Mitarbeiter.|Instruim angajații privind securitatea.|Das Sicherheitsbewusstsein ist gestiegen.|Conștientizarea securității a crescut.
die Notfallreaktion|Notfallreaktionen|răspunsul la incident|Das Team für Notfallreaktion ist bereit.|Echipa de răspuns la incidente e pregătită.|Die Notfallreaktion hat gut funktioniert.|Răspunsul la incident a funcționat bine.
die Forensik|—|criminalistica digitală|Die Forensik analysiert den Angriff.|Criminalistica digitală analizează atacul.|Für die Forensik sichern wir die Logs.|Pentru analiza criminalistică păstrăm log-urile.
die Integritätsprüfung|Integritätsprüfungen|verificarea integrității|Die Integritätsprüfung zeigt keine Fehler.|Verificarea integrității nu arată erori.|Nach dem Backup folgt eine Integritätsprüfung.|După backup urmează verificarea integrității.
#Management IT
die Budgetplanung|—|planificarea bugetului|Die Budgetplanung für IT beginnt im Herbst.|Planificarea bugetului IT începe toamna.|Ich bin an der Budgetplanung beteiligt.|Particip la planificarea bugetului.
die Betriebskosten|—|costurile de operare|Die Betriebskosten sind gestiegen.|Costurile de operare au crescut.|Die Cloud senkt die Betriebskosten.|Cloud-ul reduce costurile de operare.
die Lizenzkosten|—|costurile de licențiere|Die Lizenzkosten für Oracle sind hoch.|Costurile de licențiere Oracle sunt mari.|Mit PostgreSQL sparen wir Lizenzkosten.|Cu PostgreSQL economisim costuri de licențiere.
die Wirtschaftlichkeit|—|eficiența economică|Wir prüfen die Wirtschaftlichkeit der Migration.|Verificăm eficiența economică a migrării.|Die Wirtschaftlichkeit ist nachgewiesen.|Eficiența economică e dovedită.
die Prozessoptimierung|Prozessoptimierungen|optimizarea proceselor|Die Prozessoptimierung spart Zeit.|Optimizarea proceselor economisește timp.|Ich arbeite an der Prozessoptimierung.|Lucrez la optimizarea proceselor.
die Kennzahl|Kennzahlen|indicatorul (KPI)|Die wichtigste Kennzahl ist die Verfügbarkeit.|Cel mai important indicator e disponibilitatea.|Wir berichten monatlich über Kennzahlen.|Raportăm lunar indicatorii.
die Risikoanalyse|Risikoanalysen|analiza riscurilor|Die Risikoanalyse zeigt drei kritische Punkte.|Analiza riscurilor arată trei puncte critice.|Vor jeder Änderung machen wir eine Risikoanalyse.|Înainte de orice modificare facem o analiză a riscurilor.
der Ansprechpartner (Kunde)|—|persoana de contact a clientului|Ich bin der Ansprechpartner für den Kunden.|Sunt persoana de contact pentru client.|Der Ansprechpartner hat gewechselt.|Persoana de contact s-a schimbat.
die Dienstgüte|—|calitatea serviciului (QoS)|Die Dienstgüte wird vertraglich festgelegt.|Calitatea serviciului e stabilită prin contract.|Wir überwachen die Dienstgüte.|Monitorizăm calitatea serviciului.
`};
