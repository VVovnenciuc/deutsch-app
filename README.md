# Deutsch Lernen 🇩🇪

Aplicație Android pentru învățarea limbii germane, pentru vorbitori de română.

## Ce conține (versiunea 1.2, nivelurile A1 + A2 + B1)
- **61 de lecții de gramatică** (20 A1 + 21 A2 + 20 B1), explicate în română, cu tabele, exemple audio și **713 exerciții**.
- **1402 cartonașe**: A1 = 514 zi cu zi + 100 IT; A2 = 425 + 105; B1 = 189 + 69 (prima parte). Fiecare cuvânt are articol colorat, plural / forme, **două propoziții exemplu** și pronunție.
- **Repetarea e RO → DE** (se poate schimba în Setări).
- **der · die · das**: antrenament separat pentru articole — 3 butoane, apoi „Știu” / „Am ghicit” / „Nu cunosc”.
- **Cartonașe libere**: alegi nivel, pachet, temă; comutator DE → RO / RO → DE; culoarea articolului apare după întoarcere.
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
Restul vocabularului B1, apoi B2 (lecții + vocabular) și cartonașe C1.
