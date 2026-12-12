// Independent re-solve of every computed or counted answer in the reading batch-8 lessons, plus uz/ru equivalence.
import { describe, expect, it } from 'vitest';
import type { ChoiceQuestion, OpenQuestion, RichLesson } from '../../../core/types';
import {
  AUTUMN, BALL, BIRDS_REL, BIRDS_RU, BIRDS_UZ, CAGE_RU, CAGE_UZ, CLOCK_RU, CLOCK_T, CLOCK_UZ, CTX_WORDS, DAYS, DROP, GROUPS, KITE_RU, KITE_UZ,
  LIB_RU, LIB_SUM, LIB_TRIVIAL, LIB_UZ, NEWGIRL_RU, NEWGIRL_UZ, READ5_LESSONS, SEED, SPRING_RU, SPRING_UZ, STORK_Q, STORK_RU, STORK_UZ,
  TRAP, TREE_A_RU, TREE_A_UZ, TREE_B_RU, TREE_B_UZ, TREE_VENN, USE_PCT, USE_TOTAL, WATER, words,
} from './read5';
import { READ5_CLAIMS, READ5_SOURCES } from './read5src';
import { ACADEMY } from './index';

const all = READ5_LESSONS.flatMap((l: RichLesson) => [...l.blocks.flatMap((b) => (b.kind === 'try' ? [b.q] : [])), ...l.check]);
const open = (id: string) => {
  const q = all.find((x) => x.id === id);
  expect(q, id).toBeDefined();
  return q as OpenQuestion;
};
const CYR = /[Ѐ-ӿ]/;
const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
const digits = (s: string) => (s.match(/\d+/g) ?? []).sort().join(',');

describe('read5: infographic numbers re-solved', () => {
  it('water saved: total, mean, range, icons', () => {
    expect(sum(WATER)).toBe(750);
    expect(open('a-r5-ig-c1').numeric).toBe(sum(WATER));
    expect(open('a-r5-ig-t1').numeric).toBe(sum(WATER) / WATER.length);
    expect(Math.max(...WATER) - Math.min(...WATER)).toBe(120);
    expect(open('a-r5-ig-c2').numeric).toBe(WATER[3] / DROP);
    expect(WATER[4] / DROP).toBe(7);
    WATER.forEach((v) => expect(v % DROP, 'whole icons only').toBe(0));
    expect(DAYS.uz.length).toBe(WATER.length);
    expect(DAYS.ru.length).toBe(WATER.length);
  });
  it('pie chart of use and the misleading axis', () => {
    expect(sum(USE_PCT)).toBe(100);
    expect(open('a-r5-ig-c4').numeric).toBe((USE_TOTAL * USE_PCT[0]) / 100);
    const visual = (TRAP.b - TRAP.base) / (TRAP.a - TRAP.base), real = TRAP.b / TRAP.a;
    expect(TRAP.b - TRAP.base).toBe(14);
    expect(TRAP.a - TRAP.base).toBe(6);
    expect(visual).toBeGreaterThan(2);
    expect(real).toBeLessThan(1.1);
  });
});

describe('read5: sequence, summary, counts', () => {
  it('chronological order of the clock story recomputed from event times', () => {
    expect(CLOCK_T.length).toBe(CLOCK_UZ.length);
    const order = [1, 3, 4, 5].sort((a, b) => CLOCK_T[a] - CLOCK_T[b]).map((i) => i + 1).join('-');
    expect(open('a-r5-sq-t1').answer.uz).toBe(order);
    expect(open('a-r5-sq-t1').answer.ru).toBe(order);
    const full = CLOCK_T.map((_, i) => i).sort((a, b) => CLOCK_T[a] - CLOCK_T[b] || a - b).map((i) => i + 1);
    expect(full).toEqual([2, 3, 4, 5, 1, 6]);
    expect(full[0]).not.toBe(1); // narration starts at the end: the text order is not the life order
  });
  it('planting procedure: shuffled letters sort back to the key', () => {
    expect([...SEED.shuffled].sort()).toEqual(SEED.order);
    expect(open('a-r5-sq-c3').answer.uz).toBe(SEED.order.join('-'));
  });
  it('summary length: word counts and the one-third guide', () => {
    const [su, sr] = LIB_SUM;
    expect(words(su)).toHaveLength(25);
    expect(words(sr)).toHaveLength(26);
    expect(words(su).length).toBeLessThanOrEqual(words(LIB_UZ.join(' ')).length / 3);
    expect(words(sr).length).toBeLessThanOrEqual(words(LIB_RU.join(' ')).length / 3);
    expect(open('a-r5-sm-c4').numeric).toBe((30 / 120) * 100);
    LIB_TRIVIAL.forEach((n) => expect(n).toBeLessThanOrEqual(LIB_UZ.length));
  });
  it('context words occur in the stated sentence in both languages', () => {
    CTX_WORDS.forEach((w) => {
      expect(SPRING_UZ[w.sent - 1].toLowerCase(), w.uz).toContain(w.uz);
      expect(SPRING_RU[w.sent - 1].toLowerCase(), w.ru).toContain(w.ru);
    });
    expect(new Set(CTX_WORDS.map((w) => w.type)).size).toBe(5);
  });
  it('paired texts: shared ideas', () => {
    expect(open('a-r5-ct-t1').numeric).toBe(TREE_VENN.both.length);
    TREE_VENN.both.forEach((p) => { expect(p.a).toBeLessThanOrEqual(TREE_A_UZ.length); expect(p.b).toBeLessThanOrEqual(TREE_B_UZ.length); });
  });
  it('evidence sentence, groups, process shares, relevance, similes', () => {
    expect(open('a-r5-ev-c3').numeric).toBe(5);
    expect(NEWGIRL_UZ[4]).toContain('birinchi marta jilmaydi');
    expect(NEWGIRL_RU[4]).toContain('впервые улыбнулась');
    expect(open('a-r5-br-c3').numeric).toBe(GROUPS.pupils / GROUPS.size);
    expect(STORK_Q).toHaveLength(10);
    const per = [1, 2, 3, 4].map((p) => STORK_Q.filter((q) => q.p === p).length);
    expect(per).toEqual([2, 3, 3, 2]);
    expect(open('a-r5-pp-c4').numeric).toBe((STORK_Q.length * 30) / 100);
    expect(open('a-r5-pp-c4').numeric).toBe(per[2]);
    expect(open('a-r5-pp-t1').numeric).toBe(3);
    expect(STORK_UZ[8]).toContain('uchta');
    expect(STORK_RU[8]).toContain('три');
    STORK_Q.forEach((q) => q.s.forEach((n) => expect(n).toBeLessThanOrEqual(STORK_UZ.length)));
    expect(open('a-r5-rv-t1').numeric).toBe(BIRDS_REL.feeder.length);
    expect(open('a-r5-fg-t1').numeric).toBe(AUTUMN.filter((a) => a.f === 'simile').length);
  });
});

describe('read5: uz/ru equivalence', () => {
  it('paired passages have the same number of sentences', () => {
    const pairs: [string[], string[]][] = [
      [CLOCK_UZ, CLOCK_RU], [LIB_UZ, LIB_RU], [SPRING_UZ, SPRING_RU], [TREE_A_UZ, TREE_A_RU], [TREE_B_UZ, TREE_B_RU], [NEWGIRL_UZ, NEWGIRL_RU],
      [KITE_UZ, KITE_RU], [STORK_UZ, STORK_RU], [BIRDS_UZ, BIRDS_RU], [CAGE_UZ, CAGE_RU],
    ];
    pairs.forEach(([u, r]) => {
      expect(u.length).toBe(r.length);
      u.forEach((s) => expect(CYR.test(s), s).toBe(false));
      r.forEach((s) => expect(CYR.test(s), s).toBe(true));
    });
    [...BALL, ...AUTUMN, ...STORK_Q].forEach((x) => { expect(CYR.test(x.uz), x.uz).toBe(false); expect(CYR.test(x.ru), x.ru).toBe(true); });
  });
  it('every question: same options and answer in both languages, correct script, same numbers in the stem', () => {
    READ5_LESSONS.forEach((l) => expect(l.check.length, l.id).toBeGreaterThanOrEqual(5));
    all.forEach((q) => {
      expect(CYR.test(q.stem.uz), q.id).toBe(false);
      expect(CYR.test(q.stem.ru), q.id).toBe(true);
      expect(digits(q.stem.uz), q.id).toBe(digits(q.stem.ru));
      expect(CYR.test(q.explanation.uz), `${q.id} expl`).toBe(false);
      expect(CYR.test(q.explanation.ru), `${q.id} expl`).toBe(true);
      if (q.type === 'O-1') {
        const o = q as OpenQuestion;
        expect(CYR.test(o.answer.uz), q.id).toBe(false);
        if (o.numeric !== undefined) { expect(+o.answer.uz.replace(',', '.'), q.id).toBe(o.numeric); expect(+o.answer.ru.replace(',', '.'), q.id).toBe(o.numeric); }
        return;
      }
      const c = q as ChoiceQuestion;
      expect(c.choices, q.id).toHaveLength(4);
      expect(c.choices.map((x) => x.id), q.id).toContain(c.answer);
      c.choices.forEach((x) => {
        expect(CYR.test(x.text.uz), `${q.id} ${x.id}`).toBe(false);
        expect(CYR.test(x.text.ru), `${q.id} ${x.id}`).toBe(true);
        if (x.id !== c.answer) {
          expect(x.why, `${q.id} ${x.id}`).toBeDefined();
          expect(CYR.test(x.why!.uz), `${q.id} ${x.id}`).toBe(false);
          expect(CYR.test(x.why!.ru), `${q.id} ${x.id}`).toBe(true);
        }
      });
    });
  });
});

describe('read5: sources and claims', () => {
  it('every lesson has at least two claims, one supported by a reviewed source', () => {
    const reviewed = new Set(READ5_SOURCES.filter((s) => s.level === 'reviewed').map((s) => s.id));
    READ5_LESSONS.forEach((l) => {
      const cl = READ5_CLAIMS.filter((c) => c.lesson === l.id);
      expect(cl.length, l.id).toBeGreaterThanOrEqual(2);
      expect(cl.some((c) => c.status === 'supported' && c.sourceIds.some((s) => reviewed.has(s))), l.id).toBe(true);
    });
    READ5_CLAIMS.filter((c) => c.status !== 'supported').forEach((c) => expect(c.note, c.id).toBeTruthy());
  });
  it('reading-speed norms are not invented: no per-grade norm is taught, the claim cites an opened source', () => {
    const c = READ5_CLAIMS.find((x) => x.id === 'r5-old-speed');
    expect(c?.status).not.toBe('supported');
    expect(c?.sourceIds).toContain('r5-gazeta-rtm-2022');
    const l = ACADEMY.find((x) => x.id === 'read-skill-qualities')!;
    const text = JSON.stringify(l.blocks);
    expect(text).not.toMatch(/me'yorini amaldagi o'quv dasturi belgilaydi/);
    expect(text).not.toMatch(/(1|2|3|4)-sinf[^"]{0,20}\d+\s*[–-]\s*\d+ so'z/);
  });
});
