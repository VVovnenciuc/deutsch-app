// Regulile der/die/das: ghicirea genului după terminație (indiciu la exersare) + regulile complete (fereastra „Reguli”).

// [regex pe ultimul cuvânt, genul, textul regulii] — prima potrivire câștigă
export const GENDER_HINTS = [
  [/(tag|woch|abend|morgen|januar|februar|märz|april|mai|juni|juli|august|september|oktober|november|dezember|frühling|sommer|herbst|winter|norden|süden|(?<!k)osten|westen)$/, 'm', 'Zilele, lunile, anotimpurile și punctele cardinale → der'],
  [/(?<!spr|schw)ung$|(heit|keit|schaft|ion|tät|ik|enz|anz|ie)$|...ei$|ur$/, 'f', 'Terminațiile -ung, -heit, -keit, -schaft, -ion, -tät, -ik, -enz, -anz, -ie, -ei, -ur → die'],
  [/(chen|lein|ment|um|tum)$/, 'n', 'Terminațiile -chen, -lein, -ment, -um, -tum → das'],
  [/(?<!fr|l)ist$|(ismus|ling|or|ig|ich|ant|eur)$/, 'm', 'Terminațiile -ling, -ismus, -or, -ig, -ich, -ist, -ant, -eur → der'],
  [/ing$/, 'n', 'Cuvintele din engleză în -ing → das'],
  [/e$/, 'f', 'Cuvintele în -e sunt de cele mai multe ori feminine → die'],
  [/^ge(?!ld|winn|sichts|richts|nerat|setz)/, 'n', 'Cuvintele cu Ge- sunt des neutre → das'],
  [/nis$/, 'n', 'Cuvintele în -nis sunt des neutre → das'],
  [/er$/, 'm', 'Cuvintele în -er sunt des masculine, mai ales persoane și aparate → der'],
  [/el$/, 'm', 'Cuvintele în -el sunt des masculine → der'],
];

// Fereastra „Reguli”: g = genul (culoarea), rows = [regula, exemple separate prin virgulă, excepții]
export const ARTICLE_RULES = [
  { g: 'm', title: 'der — masculin', rows: [
    ['Bărbați, meserii și animale masculine', 'der Vater, der Lehrer, der Hund', ''],
    ['Zile, luni, anotimpuri, momente ale zilei', 'der Montag, der Mai, der Sommer, der Abend', 'die Nacht, das Jahr, die Woche'],
    ['Vreme și puncte cardinale', 'der Regen, der Schnee, der Wind, der Norden', 'die Sonne, die Wolke, das Eis'],
    ['Băuturi alcoolice și mărci de mașini', 'der Wein, der Schnaps, der BMW', 'das Bier'],
    ['Terminații: -ling, -ismus, -or, -ist, -ant, -ig, -ich, -eur', 'der Frühling, der Tourismus, der Motor, der Tourist, der Honig, der Teppich', 'das Labor, das Restaurant'],
    ['Des și -er (persoane, aparate), -el', 'der Computer, der Drucker, der Schlüssel', 'die Butter, das Fenster, das Zimmer, die Gabel'],
  ] },
  { g: 'f', title: 'die — feminin', rows: [
    ['Femei, meserii cu -in', 'die Mutter, die Ärztin, die Kollegin', 'das Mädchen'],
    ['Terminații: -ung, -heit, -keit, -schaft', 'die Wohnung, die Freiheit, die Möglichkeit, die Freundschaft', ''],
    ['Terminații: -ion, -tät, -ik, -ie, -enz, -anz, -ei, -ur', 'die Station, die Universität, die Musik, die Energie, die Bäckerei, die Kultur', 'das Stadion, das Abitur'],
    ['Majoritatea cuvintelor în -e', 'die Lampe, die Straße, die Tasche', 'der Name, der Käse, der Junge, das Auge, das Ende'],
    ['Numerele ca substantive', 'die Eins, die Zehn', ''],
    ['Majoritatea florilor și a copacilor', 'die Rose, die Tulpe, die Eiche', 'der Ahorn, das Veilchen'],
  ] },
  { g: 'n', title: 'das — neutru', rows: [
    ['Diminutive cu -chen și -lein (mereu)', 'das Mädchen, das Brötchen, das Büchlein', ''],
    ['Verbe transformate în substantive', 'das Essen, das Lernen, das Schwimmen', ''],
    ['Terminații: -ment, -um, -tum', 'das Dokument, das Museum, das Eigentum', 'der Moment, der Reichtum'],
    ['Cuvinte din engleză în -ing și multe cu Ge-', 'das Training, das Meeting, das Gespräch, das Gemüse', 'die Geschichte, die Gefahr'],
    ['Culori, litere, limbi', 'das Blau, das A, das Deutsch', ''],
    ['Majoritatea țărilor și orașelor (fără articol, dar neutre)', 'das schöne Berlin, das kleine Österreich', 'die Schweiz, die Türkei, der Irak, die USA (plural)'],
  ] },
];
export const ARTICLE_USE = [
  ['Cuvinte compuse', 'Articolul e dat de ultimul cuvânt: <b>das</b> Haus + <b>die</b> Tür → <b>die</b> Haustür.'],
  ['Plural', 'La plural articolul e mereu <b>die</b>, indiferent de gen: der Tisch → <b>die</b> Tische, das Kind → <b>die</b> Kinder.'],
  ['Când folosești der/die/das', 'Pentru ceva cunoscut sau deja amintit: Ich habe ein Auto. <b>Das</b> Auto ist neu.'],
  ['Când folosești ein/eine', 'Pentru ceva nou sau oarecare: Ich suche <b>eine</b> Wohnung. Masculin și neutru: <b>ein</b>; feminin: <b>eine</b>; la plural nu există.'],
  ['Când nu pui articol', 'La meserii (Ich bin Lehrer), la majoritatea țărilor (Ich wohne in Deutschland) și la cantități nedefinite (Ich trinke Wasser).'],
  ['Pronumele potrivit', 'der → <b>er</b>, die → <b>sie</b>, das → <b>es</b>: Wo ist der Schlüssel? — <b>Er</b> ist hier.'],
];
