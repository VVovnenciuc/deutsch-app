// Verbe neregulate (tari, mixte, modale) + câteva verbe regulate pentru exersarea timpurilor.
// infinitiv|traducere|er (prezent)|Präteritum (er)|Perfekt (er)|nivel|grup|Konjunktiv II propriu (opțional)
// „·” marchează verbele separabile: an·fangen → ich fange an.
export const GROUPS = [
  { id: 'uni', title: 'Cele mai importante (forme unice)', pat: 'sein · haben · werden · gehen · kommen · stehen · tun', tip: 'Nu urmează niciun tipar — se învață pe de rost, primele. Apar în aproape orice propoziție.' },
  { id: 'mod', title: 'Verbele modale', pat: 'kann – konnte – hat gekonnt', tip: 'Fără Umlaut la Präteritum (konnte, musste, durfte). La ich și er forma e identică: ich kann, er kann. Perfectul cu alt verb: hat … machen können (infinitiv dublu).' },
  { id: 'mix', title: 'Verbe mixte', pat: 'denken – dachte – gedacht', tip: 'Schimbă vocala ca verbele tari, dar primesc -te și -t ca verbele regulate.' },
  { id: 'ei-ie-ie', title: 'ei – ie – ie', pat: 'bleiben – blieb – geblieben', tip: 'Cel mai mare și mai regulat grup: ei devine ie în ambele forme.' },
  { id: 'ei-i-i', title: 'ei – i – i', pat: 'schneiden – schnitt – geschnitten', tip: 'Ca grupul ei-ie-ie, dar cu i scurt (și adesea consoană dublă: litt, ritt, griff).' },
  { id: 'ie-o-o', title: 'ie (ü, e) – o – o', pat: 'fliegen – flog – geflogen', tip: 'Präteritum și Partizip II au același o.' },
  { id: 'i-a-u', title: 'i – a – u', pat: 'trinken – trank – getrunken', tip: 'Aproape toate au -nk-, -ng- sau -nd- după vocală.' },
  { id: 'i-a-o', title: 'i – a – o', pat: 'beginnen – begann – begonnen', tip: 'Grup mic, cu -nn- sau -mm-.' },
  { id: 'e-a-o', title: 'e – a – o (prezent cu i/ie)', pat: 'helfen – half – geholfen · er hilft', tip: 'La du/er, e devine i sau ie: du hilfst, er nimmt, er stiehlt.' },
  { id: 'e-a-e', title: 'e (i, ie) – a – e', pat: 'geben – gab – gegeben · er gibt', tip: 'Partizipul revine la vocala infinitivului. Aici intră și sitzen, liegen, bitten.' },
  { id: 'a-u-a', title: 'a – u – a (prezent cu ä)', pat: 'fahren – fuhr – gefahren · er fährt', tip: 'La du/er: a → ä (du fährst). Partizipul revine la a.' },
  { id: 'a-ie-a', title: 'a – ie (i) – a (prezent cu ä)', pat: 'schlafen – schlief – geschlafen · er schläft', tip: 'Präteritum cu ie (fangen: fing). La du/er: a → ä.' },
  { id: 'x-ie-x', title: 'x – ie – x', pat: 'rufen – rief – gerufen', tip: 'Doar Präteritum-ul schimbă vocala în ie; partizipul o păstrează pe cea din infinitiv.' },
];

export default `
sein|a fi|ist|war|ist gewesen|A1|uni|wäre
haben|a avea|hat|hatte|hat gehabt|A1|uni|hätte
werden|a deveni|wird|wurde|ist geworden|A1|uni|würde
gehen|a merge (pe jos)|geht|ging|ist gegangen|A1|uni|ginge
aus·gehen|a ieși (în oraș)|geht aus|ging aus|ist ausgegangen|A1|uni
kommen|a veni|kommt|kam|ist gekommen|A1|uni|käme
an·kommen|a sosi|kommt an|kam an|ist angekommen|A1|uni
mit·kommen|a veni cu cineva|kommt mit|kam mit|ist mitgekommen|A1|uni
zurück·kommen|a se întoarce|kommt zurück|kam zurück|ist zurückgekommen|A1|uni
bekommen|a primi|bekommt|bekam|hat bekommen|A1|uni
vor·kommen|a se întâmpla / a apărea|kommt vor|kam vor|ist vorgekommen|B1|uni
stehen|a sta în picioare|steht|stand|hat gestanden|A1|uni
auf·stehen|a se trezi / a se ridica|steht auf|stand auf|ist aufgestanden|A1|uni
verstehen|a înțelege|versteht|verstand|hat verstanden|A1|uni
bestehen|a promova (un examen) / a consta|besteht|bestand|hat bestanden|B1|uni
entstehen|a lua naștere|entsteht|entstand|ist entstanden|B1|uni
tun|a face|tut|tat|hat getan|A2|uni|täte
backen|a coace|backt|backte|hat gebacken|A2|uni
schaffen|a crea (o operă)|schafft|schuf|hat geschaffen|B2|uni
können|a putea|kann|konnte|hat gekonnt|A1|mod|könnte
müssen|a trebui|muss|musste|hat gemusst|A1|mod|müsste
dürfen|a avea voie|darf|durfte|hat gedurft|A1|mod|dürfte
sollen|a trebui (la cererea cuiva)|soll|sollte|hat gesollt|A1|mod|sollte
wollen|a vrea|will|wollte|hat gewollt|A1|mod|wollte
mögen|a plăcea|mag|mochte|hat gemocht|A1|mod|möchte
wissen|a ști|weiß|wusste|hat gewusst|A1|mix|wüsste
denken|a gândi|denkt|dachte|hat gedacht|A1|mix
nach·denken|a reflecta|denkt nach|dachte nach|hat nachgedacht|A2|mix
bringen|a aduce|bringt|brachte|hat gebracht|A1|mix
mit·bringen|a aduce cu sine|bringt mit|brachte mit|hat mitgebracht|A1|mix
verbringen|a petrece (timpul)|verbringt|verbrachte|hat verbracht|A2|mix
kennen|a cunoaște|kennt|kannte|hat gekannt|A1|mix
nennen|a numi|nennt|nannte|hat genannt|A2|mix
rennen|a alerga|rennt|rannte|ist gerannt|A2|mix
brennen|a arde|brennt|brannte|hat gebrannt|B1|mix
senden|a trimite / a difuza|sendet|sandte|hat gesandt|B1|mix
wenden|a întoarce / a se adresa|wendet|wandte|hat gewandt|B2|mix
bleiben|a rămâne|bleibt|blieb|ist geblieben|A1|ei-ie-ie|bliebe
schreiben|a scrie|schreibt|schrieb|hat geschrieben|A1|ei-ie-ie
beschreiben|a descrie|beschreibt|beschrieb|hat beschrieben|A2|ei-ie-ie
unterschreiben|a semna|unterschreibt|unterschrieb|hat unterschrieben|A2|ei-ie-ie
ein·steigen|a urca (în vehicul)|steigt ein|stieg ein|ist eingestiegen|A1|ei-ie-ie
aus·steigen|a coborî (din vehicul)|steigt aus|stieg aus|ist ausgestiegen|A1|ei-ie-ie
um·steigen|a schimba (trenul)|steigt um|stieg um|ist umgestiegen|A1|ei-ie-ie
steigen|a urca / a crește|steigt|stieg|ist gestiegen|A2|ei-ie-ie
scheinen|a străluci / a părea|scheint|schien|hat geschienen|A2|ei-ie-ie
erscheinen|a apărea|erscheint|erschien|ist erschienen|B1|ei-ie-ie
entscheiden|a decide|entscheidet|entschied|hat entschieden|A2|ei-ie-ie
leihen|a împrumuta|leiht|lieh|hat geliehen|B1|ei-ie-ie
schweigen|a tăcea|schweigt|schwieg|hat geschwiegen|B1|ei-ie-ie
treiben|a practica (sport) / a mâna|treibt|trieb|hat getrieben|B1|ei-ie-ie
schreien|a striga|schreit|schrie|hat geschrien|B1|ei-ie-ie
verzeihen|a ierta|verzeiht|verzieh|hat verziehen|B1|ei-ie-ie
beweisen|a dovedi|beweist|bewies|hat bewiesen|B1|ei-ie-ie
weisen|a indica|weist|wies|hat gewiesen|B2|ei-ie-ie
meiden|a evita|meidet|mied|hat gemieden|B2|ei-ie-ie
reiben|a freca|reibt|rieb|hat gerieben|B2|ei-ie-ie
schneiden|a tăia|schneidet|schnitt|hat geschnitten|A2|ei-i-i
vergleichen|a compara|vergleicht|verglich|hat verglichen|A2|ei-i-i
beißen|a mușca|beißt|biss|hat gebissen|B1|ei-i-i
greifen|a apuca|greift|griff|hat gegriffen|B1|ei-i-i
begreifen|a pricepe|begreift|begriff|hat begriffen|B1|ei-i-i
leiden|a suferi|leidet|litt|hat gelitten|B1|ei-i-i
reiten|a călări|reitet|ritt|ist geritten|B1|ei-i-i
streiten|a se certa|streitet|stritt|hat gestritten|B1|ei-i-i
pfeifen|a fluiera|pfeift|pfiff|hat gepfiffen|B2|ei-i-i
gleichen|a semăna (cu)|gleicht|glich|hat geglichen|B2|ei-i-i
schleichen|a se furișa|schleicht|schlich|ist geschlichen|B2|ei-i-i
reißen|a rupe (brusc)|reißt|riss|hat gerissen|B2|ei-i-i
fliegen|a zbura|fliegt|flog|ist geflogen|A1|ie-o-o
verlieren|a pierde|verliert|verlor|hat verloren|A2|ie-o-o
bieten|a oferi|bietet|bot|hat geboten|A2|ie-o-o
an·bieten|a oferi (cuiva ceva)|bietet an|bot an|hat angeboten|A2|ie-o-o
verbieten|a interzice|verbietet|verbot|hat verboten|A2|ie-o-o
frieren|a-i fi frig / a îngheța|friert|fror|hat gefroren|A2|ie-o-o
riechen|a mirosi|riecht|roch|hat gerochen|A2|ie-o-o
schließen|a închide|schließt|schloss|hat geschlossen|A2|ie-o-o
ab·schließen|a încuia / a încheia|schließt ab|schloss ab|hat abgeschlossen|B1|ie-o-o
ziehen|a trage|zieht|zog|hat gezogen|A2|ie-o-o
an·ziehen|a îmbrăca|zieht an|zog an|hat angezogen|A1|ie-o-o
um·ziehen|a se muta|zieht um|zog um|ist umgezogen|A2|ie-o-o
fließen|a curge|fließt|floss|ist geflossen|B1|ie-o-o
genießen|a savura|genießt|genoss|hat genossen|B1|ie-o-o
gießen|a turna / a uda|gießt|goss|hat gegossen|B1|ie-o-o
schieben|a împinge|schiebt|schob|hat geschoben|B1|ie-o-o
schießen|a trage (cu arma) / a șuta|schießt|schoss|hat geschossen|B1|ie-o-o
wiegen|a cântări|wiegt|wog|hat gewogen|B1|ie-o-o
lügen|a minți|lügt|log|hat gelogen|B1|ie-o-o
heben|a ridica|hebt|hob|hat gehoben|B1|ie-o-o
kriechen|a se târî|kriecht|kroch|ist gekrochen|B2|ie-o-o
betrügen|a înșela|betrügt|betrog|hat betrogen|B2|ie-o-o
finden|a găsi|findet|fand|hat gefunden|A1|i-a-u|fände
statt·finden|a avea loc|findet statt|fand statt|hat stattgefunden|A2|i-a-u
singen|a cânta|singt|sang|hat gesungen|A1|i-a-u
trinken|a bea|trinkt|trank|hat getrunken|A1|i-a-u
springen|a sări|springt|sprang|ist gesprungen|A2|i-a-u
klingen|a suna|klingt|klang|hat geklungen|A2|i-a-u
sinken|a scădea / a se scufunda|sinkt|sank|ist gesunken|B1|i-a-u
binden|a lega|bindet|band|hat gebunden|B1|i-a-u
verbinden|a conecta|verbindet|verband|hat verbunden|B1|i-a-u
gelingen|a reuși (es gelingt mir)|gelingt|gelang|ist gelungen|B1|i-a-u
verschwinden|a dispărea|verschwindet|verschwand|ist verschwunden|B1|i-a-u
zwingen|a forța|zwingt|zwang|hat gezwungen|B1|i-a-u
empfinden|a simți|empfindet|empfand|hat empfunden|B2|i-a-u
stinken|a puți|stinkt|stank|hat gestunken|B2|i-a-u
beginnen|a începe|beginnt|begann|hat begonnen|A1|i-a-o
schwimmen|a înota|schwimmt|schwamm|ist geschwommen|A1|i-a-o
gewinnen|a câștiga|gewinnt|gewann|hat gewonnen|A2|i-a-o
spinnen|a toarce / a delira (fam.)|spinnt|spann|hat gesponnen|B2|i-a-o
helfen|a ajuta|hilft|half|hat geholfen|A1|e-a-o
sprechen|a vorbi|spricht|sprach|hat gesprochen|A1|e-a-o
nehmen|a lua|nimmt|nahm|hat genommen|A1|e-a-o
mit·nehmen|a lua cu sine|nimmt mit|nahm mit|hat mitgenommen|A1|e-a-o
treffen|a întâlni|trifft|traf|hat getroffen|A1|e-a-o
werfen|a arunca|wirft|warf|hat geworfen|A2|e-a-o
sterben|a muri|stirbt|starb|ist gestorben|A2|e-a-o
empfehlen|a recomanda|empfiehlt|empfahl|hat empfohlen|A2|e-a-o
besprechen|a discuta|bespricht|besprach|hat besprochen|A2|e-a-o
versprechen|a promite|verspricht|versprach|hat versprochen|A2|e-a-o
aus·sprechen|a pronunța|spricht aus|sprach aus|hat ausgesprochen|A2|e-a-o
teil·nehmen|a participa|nimmt teil|nahm teil|hat teilgenommen|A2|e-a-o
bewerben|a (se) candida (la un post)|bewirbt|bewarb|hat beworben|A2|e-a-o
brechen|a rupe|bricht|brach|hat gebrochen|B1|e-a-o
stehlen|a fura|stiehlt|stahl|hat gestohlen|B1|e-a-o
gelten|a fi valabil|gilt|galt|hat gegolten|B1|e-a-o
an·nehmen|a accepta / a presupune|nimmt an|nahm an|hat angenommen|B1|e-a-o
ab·nehmen|a slăbi / a scădea|nimmt ab|nahm ab|hat abgenommen|B1|e-a-o
unternehmen|a întreprinde|unternimmt|unternahm|hat unternommen|B1|e-a-o
befehlen|a ordona|befiehlt|befahl|hat befohlen|B2|e-a-o
verderben|a strica|verdirbt|verdarb|hat verdorben|B2|e-a-o
entsprechen|a corespunde|entspricht|entsprach|hat entsprochen|B2|e-a-o
erschrecken|a se speria|erschrickt|erschrak|ist erschrocken|B2|e-a-o
geben|a da|gibt|gab|hat gegeben|A1|e-a-e|gäbe
aus·geben|a cheltui|gibt aus|gab aus|hat ausgegeben|A2|e-a-e
auf·geben|a renunța|gibt auf|gab auf|hat aufgegeben|B1|e-a-e
lesen|a citi|liest|las|hat gelesen|A1|e-a-e
vor·lesen|a citi cu voce tare|liest vor|las vor|hat vorgelesen|A2|e-a-e
sehen|a vedea|sieht|sah|hat gesehen|A1|e-a-e
fern·sehen|a se uita la televizor|sieht fern|sah fern|hat ferngesehen|A1|e-a-e
aus·sehen|a arăta (aspect)|sieht aus|sah aus|hat ausgesehen|A1|e-a-e
essen|a mânca|isst|aß|hat gegessen|A1|e-a-e
vergessen|a uita|vergisst|vergaß|hat vergessen|A1|e-a-e
liegen|a sta culcat / a se afla|liegt|lag|hat gelegen|A1|e-a-e
sitzen|a sta așezat|sitzt|saß|hat gesessen|A1|e-a-e
bitten|a ruga|bittet|bat|hat gebeten|A2|e-a-e
messen|a măsura|misst|maß|hat gemessen|B1|e-a-e
treten|a păși / a călca|tritt|trat|ist getreten|B1|e-a-e
geschehen|a se întâmpla|geschieht|geschah|ist geschehen|B1|e-a-e
fressen|a mânca (animalele)|frisst|fraß|hat gefressen|B1|e-a-e
vertreten|a reprezenta / a ține locul|vertritt|vertrat|hat vertreten|B2|e-a-e
fahren|a merge (cu un vehicul)|fährt|fuhr|ist gefahren|A1|a-u-a
ab·fahren|a pleca (cu un vehicul)|fährt ab|fuhr ab|ist abgefahren|A1|a-u-a
ein·laden|a invita|lädt ein|lud ein|hat eingeladen|A1|a-u-a
tragen|a purta / a căra|trägt|trug|hat getragen|A2|a-u-a
waschen|a spăla|wäscht|wusch|hat gewaschen|A2|a-u-a
vor·schlagen|a propune|schlägt vor|schlug vor|hat vorgeschlagen|A2|a-u-a
schlagen|a lovi / a bate|schlägt|schlug|hat geschlagen|B1|a-u-a
wachsen|a crește|wächst|wuchs|ist gewachsen|B1|a-u-a
laden|a încărca|lädt|lud|hat geladen|B1|a-u-a
erfahren|a afla|erfährt|erfuhr|hat erfahren|B1|a-u-a
graben|a săpa|gräbt|grub|hat gegraben|B2|a-u-a
bei·tragen|a contribui|trägt bei|trug bei|hat beigetragen|B2|a-u-a
schlafen|a dormi|schläft|schlief|hat geschlafen|A1|a-ie-a
ein·schlafen|a adormi|schläft ein|schlief ein|ist eingeschlafen|A2|a-ie-a
an·fangen|a începe|fängt an|fing an|hat angefangen|A1|a-ie-a
gefallen|a plăcea|gefällt|gefiel|hat gefallen|A1|a-ie-a
fallen|a cădea|fällt|fiel|ist gefallen|A2|a-ie-a
halten|a ține / a opri|hält|hielt|hat gehalten|A2|a-ie-a
lassen|a lăsa|lässt|ließ|hat gelassen|A2|a-ie-a|ließe
verlassen|a părăsi|verlässt|verließ|hat verlassen|A2|a-ie-a
behalten|a păstra|behält|behielt|hat behalten|B1|a-ie-a
enthalten|a conține|enthält|enthielt|hat enthalten|B1|a-ie-a
raten|a ghici / a sfătui|rät|riet|hat geraten|B1|a-ie-a
braten|a prăji|brät|briet|hat gebraten|B1|a-ie-a
fangen|a prinde|fängt|fing|hat gefangen|B1|a-ie-a
empfangen|a primi (oaspeți, semnal)|empfängt|empfing|hat empfangen|B1|a-ie-a
blasen|a sufla|bläst|blies|hat geblasen|B2|a-ie-a
laufen|a alerga / a merge pe jos|läuft|lief|ist gelaufen|A1|x-ie-x
heißen|a se numi|heißt|hieß|hat geheißen|A1|x-ie-x
an·rufen|a suna (la telefon)|ruft an|rief an|hat angerufen|A1|x-ie-x
rufen|a striga / a chema|ruft|rief|hat gerufen|A2|x-ie-x
stoßen|a împinge / a se lovi|stößt|stieß|hat gestoßen|B2|x-ie-x
machen|a face|macht|machte|hat gemacht|A1|R
arbeiten|a lucra|arbeitet|arbeitete|hat gearbeitet|A1|R
kaufen|a cumpăra|kauft|kaufte|hat gekauft|A1|R
ein·kaufen|a face cumpărături|kauft ein|kaufte ein|hat eingekauft|A1|R
lernen|a învăța|lernt|lernte|hat gelernt|A1|R
spielen|a se juca|spielt|spielte|hat gespielt|A1|R
wohnen|a locui|wohnt|wohnte|hat gewohnt|A1|R
warten|a aștepta|wartet|wartete|hat gewartet|A1|R
kochen|a găti|kocht|kochte|hat gekocht|A1|R
fragen|a întreba|fragt|fragte|hat gefragt|A1|R
sagen|a spune|sagt|sagte|hat gesagt|A1|R
hören|a auzi|hört|hörte|hat gehört|A1|R
auf·hören|a înceta|hört auf|hörte auf|hat aufgehört|A2|R
suchen|a căuta|sucht|suchte|hat gesucht|A1|R
brauchen|a avea nevoie|braucht|brauchte|hat gebraucht|A1|R
öffnen|a deschide|öffnet|öffnete|hat geöffnet|A1|R
zeigen|a arăta|zeigt|zeigte|hat gezeigt|A1|R
reisen|a călători|reist|reiste|ist gereist|A1|R
studieren|a studia|studiert|studierte|hat studiert|A1|R
reparieren|a repara|repariert|reparierte|hat repariert|A2|R
besuchen|a vizita|besucht|besuchte|hat besucht|A1|R
bezahlen|a plăti|bezahlt|bezahlte|hat bezahlt|A1|R
erklären|a explica|erklärt|erklärte|hat erklärt|A2|R
erzählen|a povesti|erzählt|erzählte|hat erzählt|A2|R
antworten|a răspunde|antwortet|antwortete|hat geantwortet|A1|R
bauen|a construi|baut|baute|hat gebaut|A2|R
verkaufen|a vinde|verkauft|verkaufte|hat verkauft|A2|R
benutzen|a folosi|benutzt|benutzte|hat benutzt|A2|R
passieren|a se întâmpla|passiert|passierte|ist passiert|A2|R
`;
