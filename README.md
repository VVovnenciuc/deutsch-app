# Deutsch Lernen 🇩🇪

Aplicație Android pentru învățarea limbii germane, pentru vorbitori de română.

## Ce conține (versiunea 1.1, nivelurile A1 + A2)
- **41 de lecții de gramatică** (20 A1 + 21 A2), explicate în română, cu tabele, exemple audio și **510 exerciții** (alegere, tastare, ordinea cuvintelor).
- **1144 de cartonașe**: A1 = 514 zi cu zi + 100 IT; A2 = 425 zi cu zi + 105 IT (baze de date, replicare, backup, incidente, monitorizare, e-mailuri de birou). Fiecare are articol colorat (der/die/das), plural sau formele verbului, propoziție exemplu și pronunție.
- **Repetarea e RO → DE**: vezi româna și îți amintești germana (se poate schimba în Setări).
- **Repetare spațiată FSRS-5**: cuvintele pe care nu le știi revin des, cele știute tot mai rar, iar „✓ Știu sigur” le scoate definitiv din repetare. Exercițiile de gramatică se repetă la fel.
- **Multă tastare**: după fiecare 5 cuvinte noi faci recunoaștere și tastare RO→DE, apoi o recapitulare în context (propoziții cu spațiu liber). Cuvintele mai vechi apar și ele ca tastare la repetare.
- **Motor adaptiv offline**: urmărește greșelile pe fiecare regulă și cuvânt și generează „Antrenament țintit” (articole, plural, conjugări, regulile slabe, cuvintele care îți scapă).
- **Profesor AI (opțional)**: Claude sau Gemini, cu cheia ta API. Analizează progresul, corectează texte, face conversații (IT / zi cu zi) și creează exerciții noi pe greșelile tale.
- **Plan zilnic de ~1,5 ore**, statistici, serie de zile, backup / import al progresului.

## Instalare pe telefon
1. Deschide pagina **Releases** a acestui repo pe telefon: `https://github.com/VVovnenciuc/deutsch-app/releases/latest`.
2. Descarcă fișierul `DeutschLernen-1.0.X.apk`.
3. Deschide fișierul și permite instalarea din această sursă, dacă Android îți cere.
4. Pentru actualizări, instalează noul APK peste cel vechi. Progresul se păstrează.

Dacă nu se aude pronunția: Setări Android → Sistem → Limbi → Ieșire text-în-vorbire → instalează vocea germană (Google).

## Cum se construiește
Fiecare `push` pe `main` pornește workflow-ul **Build APK** (GitHub Actions). Acesta rulează testele, construiește APK-ul cu Capacitor 8 și îl publică la Releases.

Local (opțional, pe Linux):
```bash
npm ci
npm test               # teste de conținut și logică
npm run serve          # rulează în browser: http://localhost:8080
npx cap add android && npx cap sync android && (cd android && ./gradlew assembleDebug)
```

## Structura
- `www/js/` — aplicația (JavaScript simplu, fără bundler): `app.js` (ecrane), `fsrs.js`, `check.js`, `store.js`, `gen.js`, `ai.js`, `native.js`
- `www/data/` — conținutul: `vocab_*.js` (format `germană|plural/forme|română|exemplu|traducere`), `grammar_*.js`, `verbs.js`, `index.js` (registrul nivelurilor)
- `tests/run.mjs` — verifică tot conținutul și logica
- `keystore/debug.keystore` — cheie de semnare fixă, ca actualizările să se instaleze peste versiunea veche. E doar o cheie de test, nu una pentru Google Play.

## Urmează
B1 → B2 (lecții + vocabular), apoi cartonașe C1.
