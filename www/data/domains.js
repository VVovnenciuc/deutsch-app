// Domenii de vocabular la alegere (Setări / Antrenament → Domenii). Vocabularul general (pack „daily”) e mereu activ.
// Un domeniu nou = un fișier dom_*.js + o linie aici + importul în index.js.
export const DOMAINS = [
  { id: 'med', name: 'Medicină și îngrijire', short: 'Medicină', icon: '🩺', work: 'spital, cabinet, îngrijirea bătrânilor, pacienți' },
  { id: 'bau', name: 'Construcții și meserii', short: 'Construcții', icon: '🏗️', work: 'șantier, unelte, materiale, renovări' },
  { id: 'gas', name: 'Gastronomie și hotel', short: 'Gastronomie', icon: '🍽️', work: 'bucătărie, servire, recepție, oaspeți' },
  { id: 'log', name: 'Transport și logistică', short: 'Logistică', icon: '🚚', work: 'șofer, depozit, livrări, curierat' },
  { id: 'ind', name: 'Producție și tehnică', short: 'Producție', icon: '⚙️', work: 'fabrică, mecanică, electricitate, montaj' },
  { id: 'ver', name: 'Comerț și vânzări', short: 'Comerț', icon: '🛍️', work: 'magazin, casă, clienți, furnizori' },
  { id: 'bue', name: 'Birou și contabilitate', short: 'Birou', icon: '🗂️', work: 'secretariat, corespondență, facturi, contabilitate' },
  { id: 'edu', name: 'Educație și copii', short: 'Educație', icon: '🧸', work: 'grădiniță, școală, îngrijirea copiilor, părinți' },
  { id: 'rei', name: 'Curățenie și menaj', short: 'Curățenie', icon: '🧹', work: 'curățenia clădirilor, hotel, menaj' },
  { id: 'it', name: 'IT', short: 'IT', icon: '💻', work: 'programare, servere, baze de date, securitate, suport' },
];
