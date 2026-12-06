// Independent re-solve of the countable answers in the Russian batch-8 lessons (ru5.ts) and of the batch-8 widget
// data in src/ui/w7/ru.tsx. Expected values are computed here from the task data and the rules, not copied.
import { describe, expect, it } from 'vitest';
import type { Question } from '../../../core/types';
import { RU5_LESSONS } from './ru5';
import { RU5_CLAIMS, RU5_SOURCES } from './ru5src';
import { COMPLEX_ITEMS, STRESS_ITEMS, TSYA_ITEMS, sylChunks } from '../../../ui/w7/ru';

const ALL: Question[] = RU5_LESSONS.flatMap((l) => [...l.blocks.flatMap((b) => (b.kind === 'try' ? [b.q] : [])), ...l.check]);
const q = (id: string) => {
  const x = ALL.find((y) => y.id === id);
  if (!x) throw new Error(`${id} not found`);
  return x;
};
const open = (id: string) => {
  const x = q(id);
  if (x.type !== 'O-1') throw new Error(`${id}: open item expected`);
  return x;
};
const correct = (id: string) => {
  const x = q(id);
  if (x.type !== 'Y-1' && x.type !== 'V-Y-1') throw new Error(`${id}: choice item expected`);
  return x.choices.find((c) => c.id === x.answer)!.text.ru;
};

const VOW = 'аеёиоуыэюя';
/** Sounds: е/ё/ю/я at the start or after a vowel, ь or ъ give two sounds; ь and ъ give none. */
const soundCount = (w: string) => [...w].reduce((n, ch, i) => {
  if (ch === 'ь' || ch === 'ъ') return n;
  if ('ёюяе'.includes(ch) && (i === 0 || VOW.includes(w[i - 1]) || 'ьъ'.includes(w[i - 1]))) return n + 2;
  return n + 1;
}, 0);

/** Orthoepic norms as written in the FIPI word list (stressed vowel in upper case). */
const NORMS = ['звонИт', 'тОрты', 'свЁкла', 'красИвее', 'кУхонный', 'взялА', 'нАчал', 'шАрфы', 'столЯр', 'вОвремя', 'надОлго', 'дОсуха', 'клАла', 'крАлась', 'портфЕль'];
const stressedSyllable = (norm: string) => {
  let n = 0;
  for (const ch of norm) {
    if (VOW.includes(ch.toLowerCase())) n++;
    if (ch !== ch.toLowerCase() && VOW.includes(ch.toLowerCase())) return n;
  }
  return 0;
};

describe('ru5: structure and registry', () => {
  it('has 12 lessons with unique ids, Russian-only questions with unique ids', () => {
    expect(RU5_LESSONS.length).toBe(12);
    expect(new Set(RU5_LESSONS.map((l) => l.id)).size).toBe(12);
    expect(new Set(ALL.map((x) => x.id)).size).toBe(ALL.length);
    for (const x of ALL) {
      expect(x.lang, x.id).toBe('ru');
      expect(x.id.startsWith('a-ru5-'), x.id).toBe(true);
    }
  });
  it('every lesson cites at least one reviewed batch-8 source and has >= 2 claims', () => {
    const reviewed = new Set(RU5_SOURCES.filter((s) => s.level === 'reviewed').map((s) => s.id));
    for (const l of RU5_LESSONS) {
      expect(l.sourceIds.some((s) => reviewed.has(s)), l.id).toBe(true);
      expect(RU5_CLAIMS.filter((c) => c.lesson === l.id).length, l.id).toBeGreaterThanOrEqual(2);
      expect(RU5_CLAIMS.some((c) => c.lesson === l.id && c.status === 'supported'), l.id).toBe(true);
    }
  });
  it('claims: unique ids, known lessons and sources, supported ones rest on a reviewed source, others have a note', async () => {
    const { ACADEMY } = await import('./index');
    const { SOURCES } = await import('../sources');
    const lessons = new Set(ACADEMY.map((l) => l.id));
    expect(new Set(RU5_CLAIMS.map((c) => c.id)).size).toBe(RU5_CLAIMS.length);
    for (const c of RU5_CLAIMS) {
      expect(lessons.has(c.lesson), c.id).toBe(true);
      for (const s of c.sourceIds) expect(SOURCES.some((x) => x.id === s), `${c.id}: ${s}`).toBe(true);
      if (c.status === 'supported') expect(c.sourceIds.some((s) => SOURCES.find((x) => x.id === s)?.level === 'reviewed'), c.id).toBe(true);
      else expect(!!c.note, c.id).toBe(true);
    }
  });
});

describe('ru5: independent re-solve of numeric and countable answers', () => {
  it('imperfective verbs have three tenses (a-ru5-as-c6)', () => {
    const tensesOf = (aspect: 'НСВ' | 'СВ') => (aspect === 'НСВ' ? ['наст.', 'прош.', 'буд. сост.'] : ['прош.', 'буд. прост.']).length;
    // «строить» answers «что делать?» → НСВ
    expect(open('a-ru5-as-c6').answer.ru).toBe(String(tensesOf('НСВ')));
  });

  // A gap «..ся» is an infinitive when it depends on a modal word; otherwise it is a 3rd-person form.
  const MODAL = ['пора', 'может', 'хочет', 'нужно', 'надо'];
  const softSigns = (text: string) => {
    const words = text.toLowerCase().replace(/\.\.ся/g, '~ся').replace(/[«»,.:!?]/g, ' ').split(/\s+/).filter(Boolean);
    return words.reduce((n, w, i) => (w.includes('~ся') && words.slice(Math.max(0, i - 3), i).some((p) => MODAL.includes(p)) ? n + 1 : n), 0);
  };
  it('ь in -ться gaps (a-ru5-sg-t1, a-ru5-sg-c4)', () => {
    for (const id of ['a-ru5-sg-t1', 'a-ru5-sg-c4']) {
      const item = open(id);
      expect(item.answer.ru, id).toBe(String(softSigns(item.stem.ru)));
    }
  });
  it('sound counts with dividing signs (a-ru5-dv-t1, a-ru5-dv-c4)', () => {
    expect(open('a-ru5-dv-t1').answer.ru).toBe(String(soundCount('подъезд')));
    expect(open('a-ru5-dv-c4').answer.ru).toBe(String(soundCount('вьюга')));
    expect(soundCount('семья')).toBe('семья'.length); // example: 5 letters, 5 sounds
  });
  it('alphabet: 33 letters = 10 vowel letters + 21 consonant letters + 2 signs; ordering task (a-ru5-dv-c6)', () => {
    const ABC = 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя';
    expect(ABC.length).toBe(33);
    expect([...ABC].filter((c) => VOW.includes(c)).length).toBe(10);
    expect([...ABC].filter((c) => !VOW.includes(c) && c !== 'ъ' && c !== 'ь').length).toBe(21);
    const sorted = ['капуста', 'лук', 'арбуз', 'дыня'].sort((a, b) => ABC.indexOf(a[0]) - ABC.indexOf(b[0]));
    expect(open('a-ru5-dv-c6').answer.ru).toBe(sorted.join(', '));
  });
  it('words with the root лес- that are not forms of «лес» (a-ru5-wf-c4)', () => {
    const FORMS = ['лес', 'леса', 'лесу', 'лесом', 'лесе', 'лесов', 'лесам', 'лесами', 'лесах'];
    const OTHER_ROOT = ['лестница']; // homonymous-looking root «лестн-» (лестница — лесенка)
    const row = ['лесом', 'лесник', 'леса', 'лесной', 'перелесок', 'лестница'];
    const n = row.filter((w) => w.includes('лес') && !FORMS.includes(w) && !OTHER_ROOT.includes(w)).length;
    expect(open('a-ru5-wf-c4').answer.ru).toBe(String(n));
  });
  it('commas in a sentence with two clauses and homogeneous predicates (a-ru5-cx-t1)', () => {
    // clauses: [гроза прошла] и [трава блестела и пахла] — conjunctions inside the second clause: single «и»
    const clauses = [{ homConj: [] as string[] }, { homConj: ['и'] }];
    const inside = clauses.reduce((s, c) => s + c.homConj.filter((x) => x === '' || x === 'а' || x === 'но').length, 0);
    expect(open('a-ru5-cx-t1').answer.ru).toBe(String(clauses.length - 1 + inside));
  });
  it('grammatical bases (a-ru5-cx-c4)', () => {
    const stem = open('a-ru5-cx-c4').stem.ru.toLowerCase();
    const predicates = ['наступил', 'растаял', 'побежали'].filter((p) => stem.includes(p));
    expect(open('a-ru5-cx-c4').answer.ru).toBe(String(predicates.length));
  });
});

describe('ru5: spelling and orthoepy answers agree with the rules', () => {
  /** ь position in numerals by § 73: 5–20 and 30 — at the end; 50–80 and 500–900 — in the middle. */
  const soft = (n: number): 'end' | 'mid' | 'none' => ((n >= 5 && n <= 20) || n === 30 ? 'end' : [50, 60, 70, 80, 500, 600, 700, 800, 900].includes(n) ? 'mid' : 'none');
  const WORDS: [number, string][] = [[17, 'семнадцать'], [70, 'семьдесят'], [700, 'семьсот'], [80, 'восемьдесят'], [19, 'девятнадцать'], [600, 'шестьсот'], [60, 'шестьдесят'], [15, 'пятнадцать'], [50, 'пятьдесят'], [40, 'сорок'], [90, 'девяносто']];
  it('numerals used in the lesson put ь where the rule says, exactly once', () => {
    for (const [n, w] of WORDS) {
      const pos = soft(n);
      const count = [...w].filter((c) => c === 'ь').length;
      if (pos === 'none') expect(count, w).toBe(0);
      else expect(count, w).toBe(1);
      if (pos === 'end') expect(w.endsWith('ь'), w).toBe(true);
      if (pos === 'mid') expect(!w.endsWith('ь') && w.includes('ь'), w).toBe(true);
    }
    for (const [, w] of WORDS) for (const x of ALL) if (x.type === 'Y-1' || x.type === 'V-Y-1') {
      // the correct option of the numeral items never contains a misspelt form of these numerals
      const t = correct(x.id);
      expect(t.includes(w.replace('ь', '')) && !t.includes(w) && w.includes('ь'), `${x.id}: ${w}`).toBe(false);
    }
  });
  it('correct stress options are written in the FIPI norms', () => {
    const normSet = new Set(NORMS);
    for (const w of correct('a-ru5-or-c1').split(',').map((s) => s.trim())) expect(normSet.has(w), w).toBe(true);
    expect(normSet.has(correct('a-ru5-or-t1'))).toBe(true);
    expect(normSet.has(correct('a-ru5-or-c2'))).toBe(true);
    expect(normSet.has(correct('a-ru5-av-c4'))).toBe(true);
    expect(stressedSyllable('кУхонный')).toBe(1); // a-ru5-or-c6: «кухонный» — first syllable
    expect(correct('a-ru5-or-c6')).toBe('кухонный');
  });
});

describe('ru5 widgets: data agrees with the rules', () => {
  it('stress trainer uses FIPI norms; syllable chunks rebuild the word', () => {
    for (const it of STRESS_ITEMS) {
      const norm = NORMS.find((n) => n.toLowerCase() === it.word);
      expect(norm, it.word).toBeDefined();
      expect(it.stress, it.word).toBe(stressedSyllable(norm!));
      expect(sylChunks(it.word).join(''), it.word).toBe(it.word);
      expect(sylChunks(it.word).length, it.word).toBe([...it.word].filter((c) => VOW.includes(c)).length);
    }
  });
  it('-тся/-ться trainer: infinitive iff governed by a modal word; base form matches', () => {
    const MODAL = ['пора', 'может', 'хочет', 'нужно', 'надо'];
    for (const it of TSYA_ITEMS) {
      const governed = it.before.toLowerCase().split(/\s+/).some((w) => MODAL.includes(w));
      expect(it.inf, it.before).toBe(governed);
      expect(it.base.startsWith(it.stem), it.base).toBe(true);
      expect(it.base.endsWith(it.inf ? 'ть' : 'т'), it.base).toBe(true);
    }
  });
  it('complex-sentence trainer: comma iff two or more bases', () => {
    for (const it of COMPLEX_ITEMS) {
      const subjects = it.bases.map((b) => b.split(' ')[0]);
      expect(new Set(subjects).size, it.text).toBe(it.bases.length);
      expect(it.why.includes('запят') && (it.bases.length >= 2) === !/запятой нет/.test(it.why), it.text).toBe(true);
    }
  });
});
