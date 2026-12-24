// Pictogramele aplicației: emoji folosit în cod → fișierul din www/img/icons/.
// Ca să schimbi o imagine, înlocuiește fișierul .svg cu același nume (vezi www/img/icons/CITESTE.md).
export const ICONS = {
  '🔁': 'repetare',
  '✨': 'nou',
  '🗣️': 'vorbire',
  '📰': 'text',
  '✍️': 'scriere',
  '✅': 'gata',
  '🎯': 'tinta',
  '⌨️': 'tastare',
  '🃏': 'cartonase',
  '🧩': 'puzzle',
  '🎨': 'articole',
  '📋': 'lista',
  '📘': 'lectie',
  '⏱️': 'timpuri',
  '🔤': 'verbe',
  '📚': 'biblioteca',
  '🚗': 'pe-drum',
  '👂': 'auz',
  '📝': 'sarcina',
  '🧑‍🏫': 'profesor',
  '🪤': 'capcana',
  '🎓': 'examen',
  '🧭': 'plasare',
  '🎤': 'microfon',
  '🎭': 'teatru',
  '🎧': 'casti',
  '📖': 'citire',
  '💬': 'fraze',
  '🔄': 'recapitulare',
  '▶': 'continua',
  '➕': 'adauga',
  '🗺️': 'harta',
  '🏆': 'trofeu',
  '👍': 'bine',
  '💪': 'efort',
  '🎉': 'felicitari',
  '⏳': 'asteptare',
  '⏰': 'cap-timp',
  '♻️': 'cap-reciclare',
  '⚖️': 'cap-drept',
  '⚙️': 'cap-tehnica',
  '⚽': 'cap-timp-liber',
  '✈️': 'cap-calatorii',
  '🌍': 'cap-mediu',
  '🍲': 'cap-mancare',
  '🎙️': 'cap-retorica',
  '🎬': 'cap-film',
  '🏙️': 'cap-societate',
  '🏛️': 'cap-politica',
  '🏠': 'cap-acasa',
  '🏢': 'cap-firma',
  '🏦': 'cap-banca',
  '🐷': 'cap-expresii',
  '👋': 'cap-salut',
  '👨‍👩‍👧': 'cap-familie',
  '💊': 'cap-corp',
  '💻': 'cap-it',
  '💼': 'cap-munca',
  '📈': 'cap-economie',
  '📑': 'cap-acte',
  '📱': 'cap-telefon',
  '🔗': 'cap-conectori',
  '🔬': 'cap-stiinta',
  '🕰️': 'cap-amintiri',
  '🚌': 'cap-oras',
  '🛋️': 'cap-locuinta',
  '🛒': 'cap-cumparaturi',
  '🛡️': 'cap-securitate',
  '🤖': 'cap-ia',
  '🤝': 'cap-oameni',
  '🧑‍💻': 'cap-munca-moderna',
  '🧘': 'cap-echilibru',
  '🧠': 'cap-psihologie',
  '🩺': 'cap-sanatate',
  '☕': 'cafenea',
  '🏥': 'spital',
  '📞': 'telefon',
  '🛍️': 'magazin',
  '🛠️': 'reparatii',
  '🍽️': 'restaurant',
  '🎄': 'sarbatori',
  '💶': 'bani',
  '🚆': 'tren',
  '📊': 'statistici',
  '🧰': 'domenii',
};
const key = (s) => s.replace(/\uFE0F/g, '').trim();
const MAP = Object.fromEntries(Object.entries(ICONS).map(([e, n]) => [key(e), n]));
const img = (n, cls) => { const i = new Image(); i.src = `img/icons/${n}.svg`; i.alt = ''; i.className = cls; i.dataset.n = n; return i; };
// Înlocuiește emoji-urile din locurile de pictogramă cu imaginile din fișiere (dacă nu există imagine, rămâne emoji-ul).
export function decorate(root) {
  root.querySelectorAll('.ic, .tn, .big-emoji').forEach((el) => {
    if (el.firstElementChild) return;
    const n = MAP[key(el.textContent)]; if (n) el.replaceChildren(img(n, 'pic'));
  });
  root.querySelectorAll('h3.sec').forEach((el) => {
    const t = el.firstChild; if (!t || t.nodeType !== 3) return;
    const m = t.data.match(/^\s*(\p{Extended_Pictographic}\uFE0F?)\s*/u); const n = m && MAP[key(m[1])];
    if (n) { t.data = t.data.slice(m[0].length); el.prepend(img(n, 'pic sm')); }
  });
}
export function watchIcons(root) {
  decorate(root);
  new MutationObserver(() => decorate(root)).observe(root, { childList: true, subtree: true });
}
