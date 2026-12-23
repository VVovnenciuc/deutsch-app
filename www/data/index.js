// Registrul conținutului. Nivelurile noi se adaugă aici.
import vocabA1 from './vocab_a1.js';
import vocabA1b from './vocab_a1b.js';
import vocabItA1 from './vocab_it_a1.js';
import vocabA2 from './vocab_a2.js';
import vocabA2b from './vocab_a2b.js';
import vocabA2c from './vocab_a2c.js';
import vocabItA2 from './vocab_it_a2.js';
import vocabB1 from './vocab_b1.js';
import vocabB1b from './vocab_b1b.js';
import vocabItB1 from './vocab_it_b1.js';
import vocabB1c from './vocab_b1c.js';
import vocabB1d from './vocab_b1d.js';
import vocabB1e from './vocab_b1e.js';
import vocabItB1b from './vocab_it_b1b.js';
import vocabB1f from './vocab_b1f.js';
import vocabB1g from './vocab_b1g.js';
import vocabItB1c from './vocab_it_b1c.js';
import vocabB2a from './vocab_b2a.js';
import vocabB2b from './vocab_b2b.js';
import vocabB2c from './vocab_b2c.js';
import vocabB2d from './vocab_b2d.js';
import vocabItB2a from './vocab_it_b2a.js';
import vocabB2e from './vocab_b2e.js';
import vocabB2f from './vocab_b2f.js';
import vocabB2g from './vocab_b2g.js';
import vocabB2h from './vocab_b2h.js';
import vocabItB2b from './vocab_it_b2b.js';
import vocabB1h from './vocab_b1h.js';
import vocabB1i from './vocab_b1i.js';
import vocabB2i from './vocab_b2i.js';
import vocabB2j from './vocab_b2j.js';
import vocabB2k from './vocab_b2k.js';
import vocabB2l from './vocab_b2l.js';
import vocabB2m from './vocab_b2m.js';
import vocabB2n from './vocab_b2n.js';
import vocabB2o from './vocab_b2o.js';
import vocabB2p from './vocab_b2p.js';
import vocabB2q from './vocab_b2q.js';
import vocabB2r from './vocab_b2r.js';
import vocabB2s from './vocab_b2s.js';
import vocabItB2c from './vocab_it_b2c.js';
import vocabB2t from './vocab_b2t.js';
import vocabB2u from './vocab_b2u.js';
import vocabB2v from './vocab_b2v.js';
import vocabB2w from './vocab_b2w.js';
import vocabC1a from './vocab_c1a.js';
import vocabC1b from './vocab_c1b.js';
import vocabC1c from './vocab_c1c.js';
import vocabC1d from './vocab_c1d.js';
import vocabC1e from './vocab_c1e.js';
import vocabC1f from './vocab_c1f.js';
import vocabC1g from './vocab_c1g.js';
import vocabC1h from './vocab_c1h.js';
import vocabItC1 from './vocab_it_c1.js';
import vocabC1i from './vocab_c1i.js';
import vocabC1j from './vocab_c1j.js';
import vocabC1k from './vocab_c1k.js';
import vocabC1l from './vocab_c1l.js';
import vocabC1m from './vocab_c1m.js';
import vocabItC1b from './vocab_it_c1b.js';
import vocabA2d from './vocab_a2d.js';
import vocabB1j from './vocab_b1j.js';
import vocabA2e from './vocab_a2e.js';
import vocabB1k from './vocab_b1k.js';
import domMed from './dom_med.js';
import domBau from './dom_bau.js';
import domGas from './dom_gas.js';
import domLog from './dom_log.js';
import domInd from './dom_ind.js';
import domVer from './dom_ver.js';
import domBue from './dom_bue.js';
import domEdu from './dom_edu.js';
import domRei from './dom_rei.js';
import { DOMAINS } from './domains.js';
import grammarA1 from './grammar_a1.js';
import grammarA1b from './grammar_a1b.js';
import grammarA2 from './grammar_a2.js';
import grammarA2b from './grammar_a2b.js';
import grammarB1 from './grammar_b1.js';
import grammarB1b from './grammar_b1b.js';
import grammarB2 from './grammar_b2.js';
import grammarB2b from './grammar_b2b.js';
import grammarC1 from './grammar_c1.js';
import grammarC1b from './grammar_c1b.js';
import verbs from './verbs.js';
import chapters from './chapters.js';
import textsA1 from './texts_a1.js';
import textsA2 from './texts_a2.js';
import textsB1 from './texts_b1.js';
import textsB2 from './texts_b2.js';
import textsC1 from './texts_c1.js';
import texts2A1 from './texts2_a1.js';
import texts2A2 from './texts2_a2.js';
import texts2B1 from './texts2_b1.js';
import texts2B2 from './texts2_b2.js';
import texts2C1 from './texts2_c1.js';
import exams from './examsets.js';
import writing from './writing.js';
import { FRIENDS, TRAP_LESSONS } from './traps.js';
import { CULTURE, REGIONAL } from './culture.js';
import { PRON } from './pronunciation.js';
import extraA from './extra_a.js';
import extraB1 from './extra_b1.js';
import extraB2 from './extra_b2.js';
import extraC1 from './extra_c1.js';
import extraMisc from './extra_misc.js';
import ex3A from './ex3_a.js';
import ex3B1 from './ex3_b1.js';
import ex3B2 from './ex3_b2.js';
import ex3C1 from './ex3_c1.js';
import { ORAL } from './oral.js';
import { PHRASES2 } from './phrases2.js';
import ex2A1 from './ex2_a1.js';
import ex2A2 from './ex2_a2.js';
import ex2It from './ex2_it.js';

export const VOCAB_SOURCES = [vocabA1, vocabA1b, vocabItA1, vocabA2, vocabA2b, vocabA2c, vocabItA2, vocabA2d, vocabA2e, vocabB1, vocabB1b, vocabItB1, vocabB1c, vocabB1d, vocabB1e, vocabItB1b, vocabB1f, vocabB1g, vocabItB1c, vocabB1h, vocabB1i, vocabB1j, vocabB1k, vocabB2a, vocabB2b, vocabB2c, vocabB2d, vocabItB2a, vocabB2e, vocabB2f, vocabB2g, vocabB2h, vocabItB2b, vocabB2i, vocabB2j, vocabB2k, vocabB2l, vocabB2m, vocabB2n, vocabB2o, vocabB2p, vocabB2q, vocabB2r, vocabB2s, vocabItB2c, vocabB2t, vocabB2u, vocabB2v, vocabB2w, vocabC1a, vocabC1b, vocabC1c, vocabC1d, vocabC1e, vocabC1f, vocabC1g, vocabC1h, vocabItC1, vocabC1i, vocabC1j, vocabC1k, vocabC1l, vocabC1m, vocabItC1b, ...domMed, ...domBau, ...domGas, ...domLog, ...domInd, ...domVer, ...domBue, ...domEdu, ...domRei];
export { DOMAINS };
export const LESSON_SOURCES = [grammarA1, grammarA1b, grammarA2, grammarA2b, grammarB1, grammarB1b, grammarB2, grammarB2b, grammarC1, grammarC1b];
// exerciții suplimentare: id lecție / capcană / cultură → listă (adăugate după cele de bază)
// (seriile noi se adaugă MEREU la sfârșit: id-ul exercițiului depinde de poziție)
export const EXTRA = {};
for (const src of [extraA, extraB1, extraB2, extraC1, extraMisc, ex3A, ex3B1, ex3B2, ex3C1]) {
  for (const id in src) EXTRA[id] = [...(EXTRA[id] || []), ...src[id]];
}
export const VERBS = verbs;
export const CHAPTERS = chapters.map((c) => ({ ...c, phrases: [...c.phrases, ...(PHRASES2[c.id] || [])], oral: ORAL[c.id] || [] }));
// în ordinea capitolelor; în capitol, textul vechi rămâne primul
const chPos = Object.fromEntries(chapters.map((c, i) => [c.id, i]));
export const TEXTS = [...textsA1, ...textsA2, ...textsB1, ...textsB2, ...textsC1, ...texts2A1, ...texts2A2, ...texts2B1, ...texts2B2, ...texts2C1]
  .sort((a, b) => chPos[a.ch] - chPos[b.ch]);
export const EXAMS = exams;
export const WRITING = writing;
export { FRIENDS, TRAP_LESSONS, CULTURE, REGIONAL, PRON };
export const EX2_SOURCES = [ex2A1, ex2A2, ex2It];

// lessons/vocab: true = conținut disponibil în această versiune
export const LEVELS = [
  { id: 'A1', name: 'Începător', lessons: true, vocab: true },
  { id: 'A2', name: 'Elementar', lessons: true, vocab: true },
  { id: 'B1', name: 'Intermediar', lessons: true, vocab: true },
  { id: 'B2', name: 'Intermediar avansat', lessons: true, vocab: true },
  { id: 'C1', name: 'Avansat', lessons: true, vocab: true },
];
