// Registrul conținutului. Nivelurile noi se adaugă aici.
import vocabA1 from './vocab_a1.js';
import vocabA1b from './vocab_a1b.js';
import vocabItA1 from './vocab_it_a1.js';
import vocabA2 from './vocab_a2.js';
import vocabA2b from './vocab_a2b.js';
import vocabA2c from './vocab_a2c.js';
import vocabItA2 from './vocab_it_a2.js';
import grammarA1 from './grammar_a1.js';
import grammarA1b from './grammar_a1b.js';
import grammarA2 from './grammar_a2.js';
import grammarA2b from './grammar_a2b.js';
import verbs from './verbs.js';
import ex2A1 from './ex2_a1.js';
import ex2A2 from './ex2_a2.js';
import ex2It from './ex2_it.js';

export const VOCAB_SOURCES = [vocabA1, vocabA1b, vocabItA1, vocabA2, vocabA2b, vocabA2c, vocabItA2];
export const LESSON_SOURCES = [grammarA1, grammarA1b, grammarA2, grammarA2b];
export const VERBS = verbs;
export const EX2_SOURCES = [ex2A1, ex2A2, ex2It];

// lessons/vocab: true = conținut disponibil în această versiune
export const LEVELS = [
  { id: 'A1', name: 'Începător', lessons: true, vocab: true },
  { id: 'A2', name: 'Elementar', lessons: true, vocab: true },
  { id: 'B1', name: 'Intermediar', lessons: false, vocab: false },
  { id: 'B2', name: 'Intermediar avansat', lessons: false, vocab: false },
  { id: 'C1', name: 'Avansat (doar vocabular)', lessons: false, vocab: false },
];
