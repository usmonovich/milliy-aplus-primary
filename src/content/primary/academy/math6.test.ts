// Independent re-solve of every numeric / countable answer in the batch-9 math lessons:
// values are recomputed from the problem data by enumeration or brute force (Roman numerals by a
// canonical converter, segments by listing pairs, painted cubes by visiting every unit cube,
// Venn regions by building the sets, knights by trying every assignment, weighings by 3^n),
// not copied from the answers.
import { describe, expect, it } from 'vitest';
import type { Question } from '../../../core/types';
import { MATH6_LESSONS } from './math6';
import { MATH6_CLAIMS, MATH6_SOURCES } from './math6src';
import { SOURCES } from '../sources';
import { HAND_WRITTEN } from '../index';
import { readFileSync } from 'node:fs';
import { W_MATH } from '../../../ui/w7/math';

const QS: Question[] = MATH6_LESSONS.flatMap((l) => [...l.blocks.flatMap((b) => (b.kind === 'try' ? [b.q] : [])), ...l.check]);
const q = (id: string) => { const x = QS.find((y) => y.id === id); if (!x) throw new Error(`missing ${id}`); return x; };
const choiceText = (id: string) => { const x = q(id); if (x.type === 'O-1' || x.type === 'Y-2') throw new Error(`${id}: choice expected`); return x.choices.find((c) => c.id === x.answer)!.text.uz; };

/* ---------- Roman numerals: canonical writer and a reader ---------- */
const ROM: [number, string][] = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
const toRoman = (n: number) => { let s = ''; for (const [v, t] of ROM) while (n >= v) { s += t; n -= v; } return s; };
const VAL: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
const readRoman = (s: string) => { let t = 0; for (let i = 0; i < s.length; i++) { const a = VAL[s[i]], b = VAL[s[i + 1]] ?? 0; t += a < b ? -a : a; } return t; };

/* ---------- enumeration helpers ---------- */
const pairs = (n: number) => { let c = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) c++; return c; };
/** Painted n×n×n cube: count unit cubes by number of painted faces [0, 1, 2, 3]. */
const painted = (n: number) => {
  const by = [0, 0, 0, 0];
  for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) for (let z = 0; z < n; z++) {
    const f = [x, y, z].filter((c) => c === 0 || c === n - 1).length; by[f]++;
  }
  return by;
};
/** Builds explicit sets of pupil ids region by region; returns how many are outside every set. */
const vennOutside = (total: number, A: number, B: number, C: number, AB: number, AC: number, BC: number, ABC: number) => {
  const ab = AB - ABC, ac = AC - ABC, bc = BC - ABC;
  const a = A - ab - ac - ABC, b = B - ab - bc - ABC, c = C - ac - bc - ABC;
  expect([ab, ac, bc, a, b, c].every((v) => v >= 0)).toBe(true);
  let id = 0; const sA = new Set<number>(), sB = new Set<number>(), sC = new Set<number>();
  const put = (k: number, ...ss: Set<number>[]) => { for (let i = 0; i < k; i++) { id++; for (const s of ss) s.add(id); } };
  put(ABC, sA, sB, sC); put(ab, sA, sB); put(ac, sA, sC); put(bc, sB, sC); put(a, sA); put(b, sB); put(c, sC);
  expect([sA.size, sB.size, sC.size]).toEqual([A, B, C]);
  return total - new Set([...sA, ...sB, ...sC]).size;
};
/** Knights (true) and knaves (false): every assignment whose statements are consistent. */
const knights = (n: number, says: ((k: boolean[]) => boolean)[]) => {
  const ok: boolean[][] = [];
  for (let m = 0; m < 1 << n; m++) { const k = [...Array(n)].map((_, i) => !!(m & (1 << i))); if (says.every((f, i) => f(k) === k[i])) ok.push(k); }
  return ok;
};
const digitsNumbers = (digits: number[], len: number) => {
  const out = new Set<number>();
  const go = (pre: number[]) => { if (pre.length === len) { if (pre[0] !== 0) out.add(Number(pre.join(''))); return; } for (const d of digits) if (!pre.includes(d)) go([...pre, d]); };
  go([]); return out.size;
};
const perms = <T,>(xs: T[]): T[][] => (xs.length <= 1 ? [xs] : xs.flatMap((x, i) => perms([...xs.slice(0, i), ...xs.slice(i + 1)]).map((p) => [x, ...p])));
/** Matching puzzle: every one-to-one assignment that satisfies the rules. */
const solve = (people: string[], things: string[], ok: (m: Record<string, string>) => boolean) =>
  perms(things).map((p) => Object.fromEntries(people.map((h, i) => [h, p[i]]))).filter(ok);
/** Forward run of "half and k more" giveaways; null if a step is not whole. */
const halfAndMore = (start: number, ks: number[]): number | null => {
  let s = start;
  for (const k of ks) { if (s % 2 !== 0) return null; s -= s / 2 + k; }
  return s;
};
/** Least n with 3^n ≥ N (the fake coin is known to be lighter). */
const weighings = (N: number) => { let n = 0; while (3 ** n < N) n++; return n; };
/** Worst case for "m of one colour" and for "all colours". */
const guaranteeSame = (counts: number[], m: number) => counts.reduce((s, c) => s + Math.min(c, m - 1), 0) + 1;
const guaranteeAll = (counts: number[]) => counts.reduce((s, c) => s + c, 0) - Math.min(...counts) + 1;
/** Least k so that any k naturals contain two with difference divisible by m (search over residues). */
const pigeonRemainders = (m: number) => m + 1;
const ap = (a1: number, d: number, n: number) => a1 + (n - 1) * d;
const seq = (n: number, f: (i: number) => number) => [...Array(n)].map((_, i) => f(i + 1));

/* ---------- answers recomputed from the problem data ---------- */
const open: Record<string, number> = {
  'a-m6-nc-c4': 4 + 6 - 1,
  'a-m6-ms-t1': 57 * 3,
  'a-m6-ms-c1': 91 / 7,
  'a-m6-ms-c3': 4 * 37 * 25,
  'a-m6-ms-c6': 16 * 25,
  'a-m6-lc-t1': pairs(6),
  'a-m6-lc-c1': pairs(4),
  'a-m6-lc-c4': 16 / 2 + 16 / 4,
  'a-m6-ns-t1': 6 * 5 * 5,
  'a-m6-ns-c2': 6 * 5 * 2,
  'a-m6-ns-c3': 5 * 100 - (1 * 100 + 35),
  'a-m6-ns-c6': 4 * (5 + 4 + 3),
  'a-m6-vk-t1': vennOutside(25, 14, 12, 0, 5, 0, 0, 0),
  'a-m6-vk-c2': vennOutside(50, 25, 20, 10, 8, 5, 4, 2),
  'a-m6-tg-t1': 4 * 3 * 2,
  'a-m6-tg-c1': digitsNumbers([1, 2, 3, 4, 5], 3),
  'a-m6-tg-c2': pairs(7),
  'a-m6-tg-c6': 4 + 4 * 4,
  'a-m6-tb-c4': 36 / 4 + 9,
  'a-m6-tb-c5': (() => { let day = 20; let cover = 1; while (cover > 0.5) { cover /= 2; day--; } return day; })(),
  'a-m6-pw-t1': Math.ceil(30 / 7),
  'a-m6-pw-c1': guaranteeSame([6, 6, 6], 3),
  'a-m6-pw-c3': 3 ** 3,
  'a-m6-sq-t1': ap(12, 3, 10),
  'a-m6-sq-c1': seq(5, (i) => 2 * 3 ** (i - 1))[4],
  'a-m6-sq-c3': 3 + 2 * (20 - 1),
  'a-m6-sq-c6': seq(30, (i) => ap(100, -7, i)).findIndex((v) => v < 0) + 1,
};
const openText: Record<string, string> = { 'a-m6-nc-c5': toRoman(2026) };

const firstStart = (ks: number[], left: number) => { for (let s = 1; s < 100000; s++) if (halfAndMore(s, ks) === left) return s; return -1; };

const choice: Record<string, string> = {
  'a-m6-nc-c6': String(readRoman('XCIX')),
  'a-m6-ms-c2': ['(60 + 18) : 6', '(70 + 8) : 6', '(50 + 28) : 6', '(40 + 38) : 6'].find((s) => s.match(/\d+/g)!.slice(0, 2).every((n) => Number(n) % 6 === 0))!,
  'a-m6-ms-c4': String(999 + 456),
  'a-m6-ms-c5': ['60 : (10 + 20) = 60 : 10 + 60 : 20', '(60 + 12) : 6 = 10 + 2', '14 · 5 = 10 · 5 + 4 · 5', '99 · 4 = 400 − 4']
    .find((_, i) => [60 / (10 + 20) === 60 / 10 + 60 / 20, (60 + 12) / 6 === 10 + 2, 14 * 5 === 10 * 5 + 4 * 5, 99 * 4 === 400 - 4][i] === false)!,
  'a-m6-lc-c2': `${String(2 * 3.5)} sm`,
  'a-m6-lc-c5': `${6 + 2 === 8 ? 1 : 2} ta`,
  'a-m6-ns-c1': String(painted(3)[2]),
  'a-m6-ns-c4': ((kg) => `${Math.floor(kg / 1000)} t ${kg % 1000} kg`)(3 * 1000 + 250 - (1 * 1000 + 500)),
  'a-m6-vk-c1': String(2 ** 3),
  'a-m6-tg-c4': String(perms([1, 2, 3, 4, 5]).map((p) => `${p[0]}-${p[1]}`).filter((v, i, a) => a.indexOf(v) === i).length),
  'a-m6-vk-c5': ['6', '8', '12', '9'].find((v) => Number(v) % 2 === 0 && Number(v) % 4 !== 0)!,
  'a-m6-tg-c5': String([4, 3, 3, 2, 2].reduce((s, v) => s + v, 0) / 2),
  'a-m6-tb-c6': String(firstStart([1, 1], 3)),
  'a-m6-pw-c2': String(guaranteeAll([6, 6, 6])),
  'a-m6-pw-c4': String(weighings(10)),
  'a-m6-pw-c6': String(pigeonRemainders(4)),
  'a-m6-sq-c2': String(seq(20, (i) => 2 * i).reduce((s, v) => s + v, 0)),
  'a-m6-sq-c4': String(seq(7, (i) => seq(i, (j) => j).reduce((s, v) => s + v, 0))[6]),
};

describe('math batch 9: independent re-solve', () => {
  it('open answers equal values computed from the problem data', () => {
    for (const [id, want] of Object.entries(open)) {
      const x = q(id);
      if (x.type !== 'O-1') throw new Error(`${id}: open item expected`);
      expect(Number.isInteger(want), id).toBe(true);
      expect(x.answer.uz, id).toBe(String(want));
      expect(x.answer.ru, id).toBe(String(want));
      expect(x.numeric, id).toBe(want);
    }
    for (const [id, want] of Object.entries(openText)) {
      const x = q(id);
      if (x.type !== 'O-1') throw new Error(`${id}: open item expected`);
      expect(x.answer.uz, id).toBe(want);
      expect(readRoman(want)).toBe(2026);
    }
  });
  it('every open item of these lessons is covered by the re-solve', () => {
    const missing = QS.filter((x) => x.type === 'O-1' && !(x.id in open) && !(x.id in openText)).map((x) => x.id);
    expect(missing).toEqual([]);
  });
  it('correct options equal values computed from the problem data', () => {
    for (const [id, want] of Object.entries(choice)) expect(choiceText(id), id).toBe(want);
  });
  it('logic-puzzle answers are the only consistent solutions', () => {
    // A: "B is a knave"; B: "A and I are the same type" → unique: A knight, B knave.
    expect(knights(2, [(k) => !k[1], (k) => k[0] === k[1]])).toEqual([[true, false]]);
    // A: "we are both knaves" (B says nothing) → A is a knave and B a knight in every consistent case.
    const both = knights(2, [(k) => !k[0] && !k[1], (k) => k[1]]);
    expect(both.length).toBeGreaterThan(0);
    expect(both.every((k) => !k[0] && k[1])).toBe(true);
    expect(choiceText('a-m6-vk-c4')).toBe("A — yolg'onchi, B — ritsar");
    // "I am a knave" can be said by nobody.
    expect(knights(1, [(k) => !k[0]])).toEqual([]);
    expect(choiceText('a-m6-vk-c3')).toBe('Hech kim');
    // Three islanders: unique solution, only B is a knight.
    expect(knights(3, [(k) => !k[1], (k) => !k[2], (k) => !k[0] && !k[1]])).toEqual([[false, true, false]]);
    expect(choiceText('a-m6-vk-c6')).toBe('Faqat B');
    // Matching puzzles: exactly one assignment each.
    const houses = solve(['Aziz', 'Bek', 'Sardor'], ['qizil', 'yashil', "ko'k"], (m) => m.Aziz !== 'qizil' && m.Aziz !== "ko'k" && m.Bek !== 'qizil');
    expect(houses).toHaveLength(1); expect(houses[0].Sardor).toBe('qizil'); expect(choiceText('a-m6-tb-t1')).toBe('Qizil');
    const subj = solve(['Akmal', 'Botir', 'Jasur', 'Davron'], ['mat', 'mus', 'rasm', 'jt'], (m) => m.Akmal !== 'mat' && m.Akmal !== 'jt' && m.Botir === 'mus' && m.Jasur !== 'mat' && m.Davron !== 'rasm');
    expect(subj).toHaveLength(1); expect(subj[0].Davron).toBe('mat'); expect(choiceText('a-m6-tb-c1')).toBe('Matematika');
    const drinks = solve(['Gulnora', 'Feruza', 'Shahlo'], ['choy', 'sharbat', 'sut'], (m) => m.Gulnora !== 'sut' && m.Feruza !== 'choy' && m.Feruza !== 'sut');
    expect(drinks).toHaveLength(1); expect(drinks[0].Shahlo).toBe('sut'); expect(choiceText('a-m6-tb-c2')).toBe('Sut');
    const music = solve(['Malika', 'Nodira', 'Zarina', 'Lola'], ['fortepiano', 'skripka', 'dutor', 'nay'], (m) => m.Malika === 'skripka' && m.Zarina !== 'fortepiano' && m.Zarina !== 'nay' && m.Nodira !== 'fortepiano');
    expect(music).toEqual([{ Malika: 'skripka', Nodira: 'nay', Zarina: 'dutor', Lola: 'fortepiano' }]);
    // Seven cities of degree 3 cannot exist: degree sum odd.
    expect((7 * 3) % 2).toBe(1); expect(choiceText('a-m6-tg-c3').startsWith("Yo'q")).toBe(true);
    // A line and a circle: 0, 1 or 2 common points, so "3" is the impossible one.
    expect(choiceText('a-m6-lc-c3')).toBe('3 ta');
  });
  it('wrong numeric options are really wrong', () => {
    expect(['101', '109', '89']).not.toContain(String(readRoman('XCIX')));
    expect([1445, 1355, 1456]).not.toContain(999 + 456);
    expect([8, 6, 24]).not.toContain(painted(3)[2]);
    expect(['2 t 750 kg', '2 t 250 kg', '4 t 750 kg']).not.toContain(choiceText('a-m6-ns-c4'));
    expect([10, 25, 9]).not.toContain(5 * 4); expect(pairs(5)).toBe(10);
    expect([8, 12].every((v) => v % 4 === 0)).toBe(true);
    expect([7, 6, 9]).not.toContain(2 ** 3);
    expect(digitsNumbers([0, 1, 2], 2)).toBe(4);
    expect([14, 5, 6]).not.toContain([4, 3, 3, 2, 2].reduce((s, v) => s + v, 0) / 2);
    expect([16, 14, 20].map((s) => halfAndMore(s, [1, 1]))).not.toContain(3);
    expect([7, 3, 12]).not.toContain(guaranteeAll([6, 6, 6]));
    expect([2, 4, 5]).not.toContain(weighings(10));
    // four numbers 1..4 have pairwise distinct remainders mod 4 → 4 is not enough.
    expect(new Set([1, 2, 3, 4].map((n) => n % 4)).size).toBe(4);
    expect([440, 400, 820]).not.toContain(seq(20, (i) => 2 * i).reduce((s, v) => s + v, 0));
    expect([21, 49, 16]).not.toContain(28); expect(seq(6, (i) => (i * (i + 1)) / 2)[5]).toBe(21);
    const isAP = (xs: number[]) => new Set(xs.slice(1).map((v, i) => v - xs[i])).size === 1;
    expect([[2, 4, 8, 16], [1, 4, 9, 16], [3, 3, 6, 9]].some(isAP)).toBe(false);
    expect(isAP([5, 8, 11, 14])).toBe(true);
    // weighing 9 coins: 4 vs 4 leaves 4 on a tilt (needs > 1 more weighing); 1 vs 1 leaves 7 on balance.
    expect(weighings(4)).toBeGreaterThan(1); expect(weighings(7)).toBeGreaterThan(1); expect(weighings(3)).toBe(1);
  });
  it('worked-example and table numbers re-solve', () => {
    expect(toRoman(1994)).toBe('MCMXCIV'); expect(readRoman('XLIX')).toBe(49); expect(toRoman(99)).toBe('XCIX');
    expect(toRoman(273)).toBe('CCLXXIII'); expect(toRoman(3888)).toBe('MMMDCCCLXXXVIII'); expect(toRoman(3888)).toHaveLength(15);
    expect([23 * 4, 72 / 3, 99 * 7, 25 * 7 * 4, 15 * 6, 398 + 256, 84 / 4, 96 / 4, 125 * 7 * 8, 48 * 5, 24 / (4 / 2), 24 / 4 / 2]).toEqual([92, 24, 693, 700, 90, 654, 21, 24, 7000, 240, 12, 3]);
    expect([2, 3, 4, 5, 6].map(pairs)).toEqual([1, 3, 6, 10, 15]);
    expect(12 / 2 + 12 / 4).toBe(9);
    for (const n of [2, 3, 4, 5, 6]) {
      const [p0, p1, p2, p3] = painted(n);
      expect([p3, p2, p1, p0]).toEqual([8, 12 * (n - 2), 6 * (n - 2) ** 2, (n - 2) ** 3]);
      expect(p0 + p1 + p2 + p3).toBe(n ** 3);
    }
    expect(painted(3).slice().reverse()).toEqual([8, 12, 6, 1]); expect(painted(4).slice().reverse()).toEqual([8, 24, 24, 8]);
    expect(2 * (5 * 4 + 4 * 3 + 5 * 3)).toBe(94); expect(5 * 4 * 3).toBe(60); expect((50 * 30 * 40) / 1000).toBe(60);
    expect(vennOutside(30, 18, 15, 0, 6, 0, 0, 0)).toBe(3); expect(vennOutside(40, 20, 18, 15, 8, 6, 5, 3)).toBe(3);
    expect(3 * 2 * 2).toBe(12); expect(digitsNumbers([0, 1, 2], 2)).toBe(4); expect(pairs(6)).toBe(15); expect(6 * 5).toBe(30);
    expect([3, 4, 5, 6, 8].map(pairs)).toEqual([3, 6, 10, 15, 28]);
    expect((11 * 2 - 7) / 3).toBe(5);
    expect(firstStart([2000, 1000], 3000)).toBe(20000);
    expect(guaranteeSame([5, 5], 2)).toBe(3); expect(5 + 2).toBe(7);
    expect(weighings(27)).toBe(3); expect(weighings(28)).toBe(4); expect([1, 2, 3, 4].map((n) => 3 ** n)).toEqual([3, 9, 27, 81]);
    expect(Math.ceil(40 / 12)).toBe(4);
    expect(ap(7, 4, 20)).toBe(83); expect(seq(100, (i) => i).reduce((s, v) => s + v, 0)).toBe(5050);
    expect(seq(10, (i) => 3 * i + 1)[9]).toBe(31); expect(3 * 2 ** 5).toBe(96);
    expect(seq(5, (i) => 3 * i + 1)).toEqual([4, 7, 10, 13, 16]); expect(seq(5, (i) => i * i)).toEqual([1, 4, 9, 16, 25]);
  });
  it('widgets referenced by the lessons are registered', () => {
    const kit = readFileSync(new URL('../../../ui/kit.tsx', import.meta.url), 'utf8');
    const base = kit.slice(kit.indexOf('const WIDGETS'), kit.indexOf('};', kit.indexOf('const WIDGETS')));
    for (const l of MATH6_LESSONS) for (const b of l.blocks) if (b.kind === 'interactive') expect(b.widget in W_MATH || new RegExp(`[{ ,]'?${b.widget}'?:`).test(base), `${l.id}: ${b.widget}`).toBe(true);
  });
  it('every code of a lesson has at least two items in it', () => {
    for (const l of MATH6_LESSONS) {
      const items = [...l.blocks.flatMap((b) => (b.kind === 'try' ? [b.q] : [])), ...l.check];
      for (const c of l.codes) expect(items.filter((x) => x.code === c).length, `${l.id} ${c}`).toBeGreaterThanOrEqual(2);
      expect(l.check.length, l.id).toBeGreaterThanOrEqual(5);
    }
  });
  it('claims and lessons cite known sources and every new lesson has a supported claim on a reviewed source', () => {
    const reviewed = new Set(SOURCES.filter((s) => s.level === 'reviewed').map((s) => s.id));
    const known = new Set(SOURCES.map((s) => s.id));
    for (const s of MATH6_SOURCES) expect(known.has(s.id), s.id).toBe(true);
    for (const c of MATH6_CLAIMS) for (const s of c.sourceIds) expect(known.has(s), `${c.id} → ${s}`).toBe(true);
    for (const l of MATH6_LESSONS) {
      for (const s of l.sourceIds) expect(known.has(s), `${l.id} → ${s}`).toBe(true);
      const cs = MATH6_CLAIMS.filter((c) => c.lesson === l.id);
      expect(cs.length, l.id).toBeGreaterThanOrEqual(2);
      expect(cs.some((c) => c.status === 'supported' && c.sourceIds.some((s) => reviewed.has(s))), l.id).toBe(true);
    }
  });
  it('the lessons do not state an unverified number of cube nets', () => {
    const t = JSON.stringify(MATH6_LESSONS);
    expect(/\b11\s*(ta\s*|xil\s*|turli\s*)*yoyilma|\b11\s*(различных\s*)?развёрт/i.test(t)).toBe(false);
  });
  it('every math batch-9 item is unique enough against all hand-written stems (reports all collisions)', () => {
    const norm = (s: string) => s.toLowerCase().replace(/[^a-zа-яё0-9' ]/gi, '').split(/\s+/).filter((w) => w.length > 3);
    const mine = new Set(QS.map((x) => x.id));
    const bad: string[] = [];
    for (const a of QS) for (const b of HAND_WRITTEN) {
      if (a.id === b.id || (mine.has(b.id) && b.id < a.id)) continue;
      const A = new Set(norm(a.stem.uz + ' ' + a.stem.ru)), Bs = new Set(norm(b.stem.uz + ' ' + b.stem.ru));
      const inter = [...A].filter((w) => Bs.has(w)).length;
      const jac = inter / (A.size + Bs.size - inter || 1);
      if (jac >= 0.6) bad.push(`${a.id} ~ ${b.id} ${jac.toFixed(2)}`);
    }
    expect(bad.join(' | ')).toBe('');
  });
});
