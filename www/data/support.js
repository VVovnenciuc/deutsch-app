// Susținerea aplicației: tot ce se schimbă des stă aici (texte, link, niveluri), fără să umbli în cod.
export const CHANNEL = 'github';   // 'github' = Ko-fi + cod; 'play' = fără niciun link extern (plata Google vine separat)
export const KOFI = '';            // ex. 'https://ko-fi.com/nume'. Cât e gol, nu se cere nimic și nivelurile nu apar.
export const CONTACT = 'https://github.com/VVovnenciuc/deutsch-app/issues'; // butonul „Scrie-mi”
export const NEXT_FEATURE = '📰 texte și dialoguri pe domeniile tale';       // pe ce merg banii acum

export const STORY = [
  '👋 Salut! Sunt Victor, administrator de baze de date. Am început germana de la zero și n-am găsit o aplicație care să explice în română de ce greșim tocmai noi: der/die/das, verbul la final, „Termin” care nu e „termen”…',
  'Așa că am făcut-o eu, seara, după muncă. 🌙',
  'E gratuită, fără reclame și fără abonament, și va rămâne așa.',
  'Dacă te ajută, scrie-mi ce să îmbunătățesc.',
];
export const STORY_ASK = 'Iar dacă vrei, îmi poți face cinste cu o cafea ☕ ca s-o fac și mai bună.';
export const STORY_SHORT = 'Făcută de un singur om, seara, după muncă. Fără reclame, pentru totdeauna. ❤️';

// hash = SHA-256 al codului fără liniuțe; codurile în clar NU se pun în repo (e public).
// url = linkul produsului din Ko-fi Shop (opțional; altfel se deschide magazinul).
export const TIERS = [
  { id: 'brezel', icon: '🥨', name: 'Susținător', price: '3 €', gives: 'insignă + flacără aurie', url: '', hash: 'c9552d1a7492101ad48aa6229e3e85b17524c57425f57d392c30d3315ff3945b' },
  { id: 'kaffee', icon: '☕', name: 'Mecena', price: '7 €', top: true, gives: 'insignă + flacără aurie + 🧪 Laborator: funcțiile noi cu 2 săptămâni înainte', url: '', hash: '382fbbc4e628ab92e50ea05f59f5790537dbd1185f07fa5143b91ced5a88276e' },
  { id: 'schnitzel', icon: '🍽️', name: 'Patron', price: '15 €', gives: 'tot ce are Mecena + numele tău pe pagina „Mulțumiri” (dacă vrei)', url: '', hash: '95e2cb6ba6fafec484f5f60d4d11e0d107a4a3b9f6dcd0d16b8e9cde3a22563a' },
];
export const THANKS = [];  // numele de pe pagina „Mulțumiri”, doar cu acordul lor
// Funcții în Laborator: { id, name, from: 'AAAA-LL-ZZ' }; din ziua `from` sunt pentru toți.
export const LABS = [];
