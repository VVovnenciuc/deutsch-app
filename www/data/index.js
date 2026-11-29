// Registrul conținutului. Nivelurile noi se adaugă aici.
import vocabA1 from './vocab_a1.js';
import vocabA1b from './vocab_a1b.js';
import vocabItA1 from './vocab_it_a1.js';
import grammarA1 from './grammar_a1.js';
import grammarA1b from './grammar_a1b.js';
import verbs from './verbs.js';

export const VOCAB_SOURCES = [vocabA1, vocabA1b, vocabItA1];
export const LESSON_SOURCES = [grammarA1, grammarA1b];
export const VERBS = verbs;

// lessons/vocab: true = conținut disponibil în această versiune
export const LEVELS = [
  { id: 'A1', name: 'Începător', lessons: true, vocab: true },
  { id: 'A2', name: 'Elementar', lessons: false, vocab: false },
  { id: 'B1', name: 'Intermediar', lessons: false, vocab: false },
  { id: 'B2', name: 'Intermediar avansat', lessons: false, vocab: false },
  { id: 'C1', name: 'Avansat (doar vocabular)', lessons: false, vocab: false },
];
