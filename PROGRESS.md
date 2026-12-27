# PROGRESS — VV Deutsch

Fișier de stare pentru chat-uri noi. Citește-l întâi, apoi doar fișierele de care ai nevoie. Actualizează-l la fiecare release.

## Stare actuală
- Ultimul release: **v2.0.14** (aspectul adaptat după unslop: un singur accent galben, linia de tren, literele Barlow, sticlă la alegere).
- Conținut: 6175 cuvinte (A1 652 · A2 1338 · B1 1651 · B2 1705 · C1 829), din care 5040 generale și 1135 de domeniu · 96 lecții de gramatică · 1998 exerciții de gramatică (20–22 pe lecție) + 178 capcane + 102 cultură · 156 texte (3 pe capitol, 60 dialoguri) · 37 capitole + 15 C1 · 104 întrebări orale · 118 perechi minimale · 182+29 verbe · 16 tabele · 12 role-play · 20 sarcini Sprechen · examene A1–C1, 2 seturi pe nivel.
- Toate testele node și UI trec.

## Reguli fixe (de la Victor)
- Interfață și explicații în **română** (nu engleză).
- Exemple **generice** (persoane/țări diferite, ca în manuale), nepersonalizate.
- La fiecare release: link APK
  `https://github.com/VVovnenciuc/deutsch-app/releases/download/v2.0.N/VVDeutsch-2.0.N.apk` (până la v2.0.8: `DeutschLernen-2.0.N.apk`)
- Toate modificările cerute într-un mesaj = un singur release.

## Build și release
- Push pe `main` → `.github/workflows/build-apk.yml`: teste, build Capacitor 8, release.
- Versiune: `VER=2.0.$((run_number-30))`, scrisă în `www/js/version.js`; tag `v$VER`; `versionCode=run_number`.
- Semnare: `keystore/debug.keystore` (fix, ca update-urile să se instaleze peste).
- Commit fără release: pune `[skip ci]` în mesaj.
- Push: `git -c push.negotiate=true push`. Urmărire: `gh api repos/VVovnenciuc/deutsch-app/actions/runs --jq '.workflow_runs[0]|{id,status,conclusion}'`, apoi `gh api repos/VVovnenciuc/deutsch-app/releases/latest`.
- Eșec tranzitoriu CI: `gh run rerun <id> --failed`.

## Teste
- `node tests/run.mjs`: conținut + logică (obligatoriu înainte de push).
- `tests/ui/*.py`: Playwright (`pip install playwright --break-system-packages && playwright install chromium`). Fiecare pornește singur un server pe `www/`. Capturile ajung în `$SHOTS` (implicit `/tmp/uishots/`). AI-ul e simulat prin rutarea `api.anthropic.com`. Rulează-le doar la schimbări de interfață.
  Suite: ui, chap, swipe, wr, tx, tgt2, gram2, c1g, c1x, st, nav, xp, lib, srch, sp, voices (română / germană la citit), speak (vorbire, examen complet, plasare, recapitulare; plugin-uri native simulate), domains (vocabular la alegere), support (susținere, felicitări), backup (salvare/restaurare din fișier, plugin simulat), about („Despre aplicație”, ecranele de final), look (aspectul: bara trasă cu degetul, insula, culoarea la notare, cardul „Aspect”), reviewmode (modul de repetare, „Nu știu” la plasare), trap, cult, pron, feat, right, b1, warm, variants.
  Suitele vechi folosesc porturi fixe (8096–8111), unele comune: nu le rula în paralel dacă au același port.
  Alt Chromium decât cel al Playwright: doar `warm.py`, `variants.py`, `speak.py`, `voices.py`, `domains.py`, `support.py`, `backup.py`, `about.py`, `look.py`, `right.py` și `reviewmode.py` acceptă `CHROME=/cale/chrome`.

## Arhitectură (pe scurt)
- `www/index.html`: nav cu 5 tab-uri, Azi / Curs / Antrenament (`cards`) / Profesor / Progres; în header `#srch` și `#hud`.
- `www/js/app.js` (~3600 rânduri): toate ecranele. Flux exerciții: `runSession` → `askItem` → `endScreen` / `finishWithEnd`.
- `store.js`: stare în localStorage `deutsch_state_v1` (salvare debounced); gamificare (`addXP`, `bonusOnce`, `applyFreezes`, `isActive`, `levelOf`).
- `fsrs.js`: FSRS-5. `check.js`: `check()` + `dictCheck`. `gen.js`: exerciții generate. `data.js`: încărcare date, `ruleTitle`, gen/plural.
- `conj.js`: motor de conjugare (11 timpuri + pasiv). `lexicon.js`: formă flexionată → cuvânt (dicționar la atingere).
- `ai.js`: `AI.ask(system, msgs, {json,maxTokens})`, `AI.parseJSON`, `AI.configured()`; Claude sau Gemini cu cheia utilizatorului.
- `native.js`: TTS, notificări (`@capacitor/local-notifications`). `warmAudio()` ține ieșirea audio trează (zgomot inaudibil prin WebAudio, 20 s după ultima atingere); la pornire „rece” `speak()` așteaptă până la 350 ms (`WARM_MS`).
- **Voce** (`native.js`): `speak`, `speakSeq` (replici cu voci/pauze), `startRecording/stopRecording/playRecording` (înregistrarea stă doar în memorie), `checkRecording()` (ce s-a recunoscut în ultima înregistrare), `listen()` (`@capacitor-community/speech-recognition`: dictare, role-play, telefoane cu Android sub 13), `keepAwake`. `speech.js` = funcții pure: `dialogLines` (format `Nume: replică`), `compareSpeech`. În app.js, `voiceBox(el, {text})` pune butoanele de înregistrare oriunde. 
  - **Limba citirii**: `say(text, lang)`; fără `lang`, `langOf` (`lang.js`) o deduce din vocabular. La exerciții `answerLang(item)`: cu `say` sau fără variante = germană, altfel `aLang` sau dedus (la „Ce înseamnă?” răspunsul e în română). Româna merge prin pluginul `SpeakLang` (în `plugins/voice-check`): motorul Google dacă există, verifică vocea înainte; dacă lipsește vocea română nu citește nimic și apare un mesaj, niciodată cu accent german. Test: `tests/ui/voices.py`.
  - Un singur buton „Înregistrează-te” (cerința lui Victor, v2.0.11): la oprire apar „Ascultă-te” și, dacă există `text`, ce s-a înțeles, cu greșelile marcate. Fără „Model, apoi eu” și fără „Am fost înțeles?”.
  - Pluginul local `plugins/voice-check`: Android nu dă microfonul la două procese deodată, deci înregistrează PCM 16 kHz, apoi trimite aceeași înregistrare la recunoaștere (`EXTRA_AUDIO_SOURCE`, Android 13+), întâi la motoarele Google; dacă primul găsește greșeli, întreabă și alt motor. Sub Android 13 apare „Spune-o pentru verificare”. Fără `text` (întrebări orale, examen) rămâne MediaRecorder.
  - `compareSpeech`: terminațiile contează; numerele, „zu Hause/zuhause”, „geht's” și cuvintele care sună la fel (seid/seit) nu sunt greșeli; „halb neun” = „8:30 Uhr” (telefonul scrie orele cu cifre).
  - Probat pe emulator Android 14 (GitHub Actions, voce sintetică): `com.google.android.tts` recunoaște corect în sub 1 s și păstrează greșelile de gramatică; merge doar cu `EXTRA_SEGMENTED_SESSION`. Neverificat: telefonul și vocea lui Victor.
  - Permisiunile de microfon se adaugă în workflow după `cap add android`.
- **Aspect** (`js/look.js`, `css/look.css` peste `app.css`): alegerile stau în `settings().look`; `initLook()` se așteaptă înainte de primul ecran, `lookCard()` face cardul din Setări. Tonul (deschis / întunecat) și petele de lumină se calculează din culoarea fundalului; accentul e mereu galben (`ACCENT`), cu text închis (`--on`). `MutationObserver` pune pictogramele, orașul și stelele la fiecare ecran nou.
  - Reguli de la Victor: nimic nou la aspect fără aprobarea lui; în Setări doar ce cere explicit; fără animație între meniuri; fără bară de derulare; fără imaginea orașului în Setări, doar opțiunile; valorile de pornire sunt cele din `store.js`.
  - Din v2.0.14 (aprobat de Victor), după skillul [unslop](https://github.com/heydamir/unslop) (CC BY 4.0, creditul e în `CREDITS`): un accent, fără strălucire și fără etichete cu majuscule, litere Barlow (`www/fonts`, OFL), `.path > .step` = stații pe linia de tren (pașii zilei, capitolele). `look.glass`: 1 = cu sticlă (implicit), 0 = suprafețe pline (`[data-glass='0']`).
  - Orașul: `js/look/scene2d.js` (ilustrație, hârtie, neon) și `js/vendor/scene3d.js` (three.js, încărcat doar la „Machetă 3D”; sursa în `tools/scene3d.src.js`, se face cu esbuild `--bundle --minify --format=esm`).
  - Seturi: `img/sets/*.json` (SVG brut, `glass` = „Un ton”, fără plăcuțe, `l`/`d`/`t`/`td` = deschis, întunecat, în text; `.m` = partea care se mișcă). Emoji-urile din text devin `img.emo` cu `alt`, deci `innerText` din teste nu le mai conține.
- **Pictograme**: `www/img/icons/*.svg` (lista în `CITESTE.md`), legătura emoji → fișier în `js/icons.js`; `watchIcons` le pune automat în `.ic`, `.tn`, `.big-emoji` și titlurile `h3.sec`. Victor le poate înlocui cu același nume. Iconița aplicației: `assets/`.
- **Examene**: `data/examsets.js` (seturi: lesen, hoeren cu `plays`, schreiben, sprechen), textele în `exams.js` + `exams2.js`. De câte ori se aud textele: B1 și C1 verificate la Goethe; A1, A2, B2 neverificate în sursă.
- Recapitulare: `recapGroup` (câte 3 capitole pe nivel). „Cuvinte de știut înainte”: `preTeach`.
- **Variante la repetare** (regula lui Victor: aleatoriu, dar nu exact exercițiul greșit, decât dacă nu există altul): `itemKey` identifică un exercițiu; `St.noteMiss` ține în `state.miss` ce a fost greșit ultima dată; `siblings(it)` din app.js dă alte exerciții pe același cuvânt / regulă / text; `Gen.pickVariant` și `Gen.pickFresh` aleg. `runSession` le aplică automat tuturor sesiunilor (nu la examene). Un tip nou de exerciții cu întrebare identică (ex. audio) are nevoie de `key` propriu și de o ramură în `siblings`.
- **Modul de repetare** (`settings.reviewMode`, Setări → „Modul de repetare a cuvintelor”): `cards` (implicit: cartonașe + `typingInReview` % tastate), `type`, `mc`, `sentence`, `mix`. `reviewItem` din app.js alege exercițiul; ce ai greșit revine în același mod, altfel întrebat (la `mc`, rezerva e DE → RO). Direcția și procentul de tastare apar doar la `cards`.
- **„Nu știu” la alegere / ordonare**: `item.dunno = true` pune butonul `#dk` în `askItem`; se notează ca greșit. Folosit la testul de plasare și la repetare, nu la examene.
- Sesiuni: lecție 12 exerciții, capcană 8, quiz cultură 6 (`LESSON_N`, `TRAP_N`, `QUIZ_N`), alese din toate, întâi cele nefăcute.
- Articole: `data/article_rules.js` (indicii după terminație + fereastra „Reguli”), forme der/dieser/er în `Gen.ART_FORMS`; `pluralOnly(w)` exclude cuvintele doar la plural.
- Exerciții suplimentare: `data/extra_*.js`, id lecție → listă, adăugate după cele de bază. Se adaugă doar la final (id-urile depind de poziție).
- Date în `www/data/`, registrate în `index.js`:
  - vocab `de|info|ro|ex|exRo|ex2|ex2Ro`
  - `irregular.js`: `inf|ro|er|prt|perf|level|group|k2`, `·` = verb separabil
  - texte noi `texts2_*` (format compact, `textdsl.js`), exerciții `ex3_*` (`ex3dsl.js`), `oral.js`, `phrases2.js`
  - grammar_*, texts_*, exams, chapters, tables, speaking, traps, culture, pronunciation.
- **Domenii de vocabular** (cerința lui Victor: general pentru toți + domenii bifate de fiecare): lista în `data/domains.js`, cuvintele în `data/dom_*.js` (A1–C1, minimum 100 pe domeniu, verificat în teste) și `vocab_it_*.js` (A1–C1). `w.pack` = `daily` (general, mereu activ) sau id de domeniu; `settings.packs[id] === true` = bifat; la instalare nouă niciunul.
  - Un cuvânt din `dom_*` care există deja nu se dublează: se leagă prin `w.doms[id] = nivel`. Alt sens → notă în paranteză (`der Maler (Handwerker)`).
  - `general: [teme]` în `vocab_it_*` = teme mutate în vocabularul general; id-urile rămân `it:…` (progresul vechi).
  - Capitolele au doar vocabular general. `unseenWords(scope)`: fără scope amestecă domeniile după `itShare` %, fără să treacă de nivelul la care e vocabularul general; `dom:id` = doar domeniul.
- CSS: `www/css/app.css`.
- **Backup prin fișier** (model: english-app 1.0.22): Setări → „Backup progres”. Pluginul local `plugins/backup-file` (`md.victor.deutsch.backupfile`): `createFile` + `write` (separate: datele mari nu au voie în apelul care deschide o activitate), `openFile` (selectorul Android, nu `<input type="file">` din WebView, care poate da conținut gol sau trunchiat); în browser: descărcare / input.
  - Fișierul `VV-Deutsch-backup-AAAA-LL-ZZ.json` (până la v2.0.8: `DeutschLernen-backup-…`; se restaurează la fel, se verifică `app`, nu numele) = `{app, version, savedAt, state}`, fără cheia AI; la restaurare cheia din telefon rămâne. `St.readBackup` acceptă și textul vechi (starea direct) și are mesaj separat pentru: gol, incomplet, alt tip, altă aplicație, memorie plină.
  - Dacă Android închide aplicația cât alegi fișierul, rezultatul vine la repornire (`onRestoredFile`).
  - Verificat pe emulator Android 14, cu fereastra reală de fișiere (6000 de cuvinte, 650 KB), inclusiv cu procesul închis în timpul alegerii. Neverificat: Google Drive, telefonul lui Victor.

- **Numele aplicației**: „VV Deutsch” din v2.0.9. `appId` (`md.victor.deutsch`), semnătura și cheia localStorage NU se schimbă: altfel actualizarea nu se instalează peste și progresul se pierde.
- **„Despre aplicație”** (`About`): povestea în `data/support.js` (`STORY`); emailul, cele 3 butoane și ghidul în `data/about.js`. Butoanele deschid `mailto:` (`Sup.feedbackLink`) cu versiunea și nivelul.
- **Ecranul de final** (`endScreen` / `finishWithEnd`): `cmp` = comparația cu data trecută (`Pr.compareScore`), `extra`, `next` = pasul următor `{label, fn, args, from}`. Folosite la lecție, test de capitol, recapitulare (doar `cmp`); examenul arată partea cea mai bună și cea mai slabă. Prima trecere a unui capitol nu are `next`, fiindcă urmează `Celebrate`, cu „Acum poți”. După o zi fără învățat, Azi arată câte cuvinte au rămas.
- **Susținere** (`data/support.js` = texte, link, niveluri, `NEXT_FEATURE`, `THANKS`, `LABS`; `js/support.js` = reguli; ecranele `About`, `Support`, `ThankYou`, `Celebrate` în app.js; test UI `support.py`):
  - `KOFI` gol = nicio cerere, niciun nivel. `CHANNEL = 'play'` ascunde Ko-fi; plata Google și AAB nu sunt făcute încă.
  - Codul de susținere e în `main` din v2.0.7, dar inactiv: ajunge să completezi `KOFI` și să faci release.
  - Cererea: la serie 30 / 100 / 365, nivel terminat, primul examen; max. o dată la 30 de zile, deloc 6 luni după un cod.
- **Felicitări** (`Celebrate`, `celebrate()`, `reached()` în app.js; praguri în `js/support.js` → `milestones`; calcule în `js/progress.js`; texte de schimbat în `data/cheers.js`):
  - Evenimente: serie 7/30/100/365, nivel terminat (80%), primul examen promovat, test de capitol trecut (variantă scurtă, fără cerere). Fiecare o singură dată (`game.cel`), doar pe ecranele principale.
  - La prima pornire după update, ce era deja atins se marchează ca văzut, fără felicitare (`game.celInit`).
  - `days[zi].words` = câte cuvinte știa în ziua aceea, pentru „acum o lună”.
  - În repo stau doar hash-urile codurilor (repo public). Codurile în clar sunt în fișierele proiectului, `ko-fi/`.
  - Funcție nouă în Laborator: adaug-o în `LABS` cu data publică și verifică `labOn(id, support)`.

## Capcane cunoscute
- Cuvinte noi: verifică duplicatele față de headword-urile existente (testul le prinde).
- Substantive cu headword scris cu literă mică: format `maschinelles Lernen (das)`.
- Clasa `.tiles` e ocupată; pentru grila de gramatică folosește `.gtiles`.
- Role-play: primul mesaj către AI trebuie să fie de la user (se adaugă automat „Beginn des Rollenspiels”).

## Amânat (doar la cererea lui Victor)
- Securitate: cheie de semnare nouă în GitHub Secrets, scoaterea `keystore/debug.keystore`, repo privat + repo public doar pentru APK, ofuscare, notă de copyright.
- Play Store: cont, 12 testeri/14 zile, AAB, politică de confidențialitate, Data safety, buton de raportare a conținutului AI, fără mărcile „Goethe” / „Menschen”.

## Idei viitoare
- Texte și role-play pe domeniu (acum domeniile au doar vocabular). Lista Goethe B1 a putut fi citită doar A–„Gegenteil”; restul cuvintelor uzuale sunt alese fără listă.
- Export progres ca PDF.
- Mai mult vocabular C1 (tranșa 4).

## Istoric release-uri
| Versiune | Conținut |
|---|---|
| v1.0.20–22 | C1 vocabular tranșele 2–3, alegere nivel la citire, țintit cu scriere/dictare |
| v1.0.23 | verbe neregulate, timpuri, hub gramatică |
| v1.0.24–25 | texte C1, examen C1, gramatică C1 |
| v1.0.26 | statistici |
| v1.0.27 | interfață nouă în 5 tab-uri |
| v1.0.28 | puncte, serie, insigne, notificări |
| v1.0.29 | bibliotecă + dicționar la atingere |
| v1.0.30 | tabele de gramatică + căutare |
| v2.0.1 | vorbire, explică greșeala, glosar AI |
| v2.0.2 | pronunția: începutul cuvântului nu se mai taie după răspuns |
| v2.0.3 | repetări aleatorii cu altă variantă după greșeală, regulile der/die/das la exersare, exerciții noi A1–C1, capcane, cultură |
| v2.0.4 | înregistrare și „Am fost înțeles?”, vorbire zilnică, dialoguri cu rol și două voci, ascultare pe drum, întrebări orale, cuvinte înainte de text, recapitulări, „Pot deja…”, 2 seturi de examen cu Sprechen, plasare până la C1, +565 cuvinte, +104 texte, +409 exerciții, pictograme ca fișiere, voce în exercițiile cu AI |
| v2.0.5 | vocabular general mereu activ + 10 domenii de bifat (9 noi + IT), ecran „Domeniile mele”, +307 cuvinte, profesor AI și capitole fără accent pe IT |
| v2.0.6 | +682 cuvinte uzuale A2–B1 (`vocab_a2e`, `vocab_b1k`), cele 9 domenii mărite la 107–115 cuvinte cu nivel C1, exemplele cu servere/baze de date înlocuite cu unele generale; în domeniu apar întâi cuvintele proprii |
| v2.0.7 | felicitări la serie, nivel, examen și capitol, cu statistică, încurajare și pasul următor; „Despre aplicație”; susținerea Ko-fi pregătită, inactivă până la link |
| v2.0.8 | backup și restaurare prin fișier (plugin Android nativ), confirmare cu ce e în fișier și ce e acum, mesaj clar la fiecare eroare; backupurile vechi ca text merg în continuare |
| v2.0.9 | numele VV Deutsch, „Despre aplicație” cu poveste, 3 butoane de email și ghid, încurajări la lecție / capitol / examen, „Bine ai revenit” |
| v2.0.10 | modul de repetare a cuvintelor la alegere (tastare, alegere multiplă, traducere propoziție, mix sau cartonașe), „Nu știu” la testul de plasare și la repetare |
| v2.0.11 | vorbire: un singur buton de înregistrare care arată imediat ce s-a înțeles, cu greșelile marcate; recunoaștere din înregistrare, cu mai multe motoare; comparare mai precisă |
| v2.0.12 | răspunsurile și propozițiile în română se citesc cu voce românească (învățare, repetare, exerciții, „Ascultare pe drum”); test de voce română în Setări |
| v2.0.13 | aspect nou: fundal animat cu 20 de culori, butoane de sticlă, bara de jos cu 5 animații care se trage cu degetul, insula din titlu, 6 orașe în 4 stiluri, 4 seturi de pictograme, culoarea notei în sticla de sus; totul în Setări → Aspect |
| v2.0.14 | aspect după unslop: galben de semnal ca singur accent, pașii zilei și capitolele ca stații pe linia de tren, orașul curat cu numele sub el, litere Barlow, pictograme fără plăcuțe; Setări: „Cu sticlă / Fără sticlă”, fără imaginea orașului |
