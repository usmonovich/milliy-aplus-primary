// Independent re-solve of every numeric / countable answer in the batch-8 math lessons:
// values are recomputed from the problem data (place value, exact fractions, enumeration,
// graph degree counting, exhaustive weighing strategies, BFS over jug states), not copied.
import { describe, expect, it } from 'vitest';
import type { Question } from '../../../core/types';
import { MATH5_LESSONS } from './math5';
import { MATH5_CLAIMS, MATH5_SOURCES } from './math5src';
import { HAND_WRITTEN } from '../index';
import { W_MATH } from '../../../ui/w7/math';

const QS: Question[] = MATH5_LESSONS.flatMap((l) => [...l.blocks.flatMap((b) => (b.kind === 'try' ? [b.q] : [])), ...l.check]);
const q = (id: string) => { const x = QS.find((y) => y.id === id); if (!x) throw new Error(`missing ${id}`); return x; };
const choiceText = (id: string) => { const x = q(id); if (x.type === 'O-1' || x.type === 'Y-2') throw new Error(`${id}: choice expected`); return x.choices.find((c) => c.id === x.answer)!.text.uz; };

/* ---------- exact rational arithmetic (no floating error) ---------- */
type R = [number, number];
const g = (a: number, b: number): number => (b === 0 ? Math.abs(a) : g(b, a % b));
const r = (n: number, d = 1): R => { const k = g(n, d) * Math.sign(d); return [n / k, d / k]; };
const add = (a: R, b: R) => r(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
const sub = (a: R, b: R) => r(a[0] * b[1] - b[0] * a[1], a[1] * b[1]);
const mul = (a: R, b: R) => r(a[0] * b[0], a[1] * b[1]);
const div = (a: R, b: R) => r(a[0] * b[1], a[1] * b[0]);
const val = (a: R) => a[0] / a[1];
/** Decimal string (comma) → exact rational, by place value: digits after the comma over 10^k. */
const D = (s: string): R => { const [i, f = ''] = s.split(','); return r(Number(i + f), 10 ** f.length); };
/** Rational with a power-of-ten denominator → decimal string with comma (fails otherwise). */
const show = (a: R): string => {
  const [n0, d] = a; let k = 0; let t2 = 0; let t5 = 0; let m = d;
  while (m % 2 === 0) { m /= 2; t2++; }
  while (m % 5 === 0) { m /= 5; t5++; }
  if (m !== 1) throw new Error('not a finite decimal');
  k = Math.max(t2, t5);
  const n = n0 * 2 ** (k - t2) * 5 ** (k - t5);
  if (k === 0) return String(n);
  const s = String(n).padStart(k + 1, '0');
  return `${s.slice(0, -k)},${s.slice(-k)}`.replace(/0+$/, '').replace(/,$/, '');
};
/** Mixed number w + n/d → decimal string. */
const mixed = (w: number, n: number, d: number) => show(add(r(w), r(n, d)));
const cmp = (a: string, b: string) => Math.sign(val(sub(D(a), D(b))));
/** Joint work: times alone → time together (exact). */
const together = (...ts: number[]) => div(r(1), ts.reduce((s, t) => add(s, r(1, t)), r(0)));
const fillDrain = (fill: number, drain: number) => div(r(1), sub(r(1, fill), r(1, drain)));
/** Solve proportion a : b = c : d with one null term (via ad = bc). */
const prop = (a: number | null, b: number | null, c: number | null, d: number | null) => {
  if (a === null) return (b! * c!) / d!; if (d === null) return (b! * c!) / a; if (b === null) return (a * d) / c!; return (a * d) / b;
};
const isProp = (a: number, b: number, c: number, d: number) => a * d === b * c;
/** Split S in ratio m : n. */
const split = (S: number, m: number, n: number) => { const part = S / (m + n); expect(Number.isInteger(part)).toBe(true); return [m * part, n * part]; };
const lowest = (a: number, b: number) => `${a / g(a, b)} : ${b / g(a, b)}`;
const pct = (a: number, p: number) => (a * p) / 100;
const diagonals = (n: number) => { let c = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (j - i !== 1 && !(i === 0 && j === n - 1)) c++; return c; };
const isTriangle = (a: number, b: number, c: number) => a < b + c && b < a + c && c < a + b;


/* ---------- geometry on a unit grid (areas and perimeters by counting cells / edges) ---------- */
type Inside = (x: number, y: number) => boolean;
const cells = (W: number, H: number, f: Inside) => { let n = 0; for (let x = 0; x < W; x++) for (let y = 0; y < H; y++) if (f(x, y)) n++; return n; };
const edges = (W: number, H: number, f: Inside) => {
  const at = (x: number, y: number) => x >= 0 && y >= 0 && x < W && y < H && f(x, y);
  let n = 0; for (let x = 0; x < W; x++) for (let y = 0; y < H; y++) if (at(x, y)) n += [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([dx, dy]) => !at(x + dx, y + dy)).length;
  return n;
};
const cutCorner = (W: number, H: number, w: number, h: number): Inside => (x, y) => !(x >= W - w && y >= H - h);
/** Shoelace formula for a polygon given by vertices (exact for integer coordinates). */
const shoelace = (...p: [number, number][]) => Math.abs(p.reduce((s, [x, y], i) => { const [u, v] = p[(i + 1) % p.length]; return s + x * v - u * y; }, 0)) / 2;

/* ---------- graphs ---------- */
type E = [string, string];
const degrees = (es: E[]) => { const d: Record<string, number> = {}; for (const [a, b] of es) { d[a] = (d[a] ?? 0) + 1; d[b] = (d[b] ?? 0) + 1; } return d; };
const oddCount = (ds: number[]) => ds.filter((d) => d % 2 === 1).length;
const completeEdges = (n: number) => { let c = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) c++; return c; };
const isEulerPath = (path: string[], es: E[]) => {
  const left = es.map((e) => [...e].sort().join(''));
  for (let i = 1; i < path.length; i++) { const k = left.indexOf([path[i - 1], path[i]].sort().join('')); if (k < 0) return false; left.splice(k, 1); }
  return left.length === 0;
};
/** Exhaustive search: does an Euler path start at v? */
const eulerFrom = (v: string, es: E[]): boolean => {
  const go = (cur: string, used: boolean[], n: number): boolean => n === es.length
    || es.some((e, i) => !used[i] && e.includes(cur) && go(e[0] === cur ? e[1] : e[0], used.map((u, j) => u || j === i), n + 1));
  return go(v, es.map(() => false), 0);
};
const HOUSE: E[] = [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['A', 'O'], ['O', 'C'], ['B', 'O'], ['O', 'D'], ['D', 'E'], ['E', 'C']];
const KONIGSBERG: E[] = [['I', 'N'], ['I', 'N'], ['I', 'S'], ['I', 'S'], ['I', 'E'], ['N', 'E'], ['S', 'E']];

/* ---------- weighing and pouring ---------- */
/** Fewest weighings that surely find one lighter coin among n (exhaustive over all first splits). */
const memo = new Map<number, number>();
const minWeigh = (n: number): number => {
  if (n <= 1) return 0; if (memo.has(n)) return memo.get(n)!;
  let best = Infinity;
  for (let a = 1; 2 * a <= n; a++) best = Math.min(best, 1 + Math.max(minWeigh(a), minWeigh(n - 2 * a)));
  memo.set(n, best); return best;
};
/** BFS over jug states (fill / empty / pour) from (0; 0): fewest actions until `goal` litres are in one jug. */
const jugs = (A: number, Bc: number) => {
  const dist = new Map<string, number>([['0,0', 0]]); const q: [number, number][] = [[0, 0]];
  while (q.length) {
    const [x, y] = q.shift()!; const d = dist.get(`${x},${y}`)!;
    const ab = Math.min(x, Bc - y), ba = Math.min(y, A - x);
    for (const [u, v] of [[A, y], [x, Bc], [0, y], [x, 0], [x - ab, y + ab], [x + ba, y - ba]]) if (!dist.has(`${u},${v}`)) { dist.set(`${u},${v}`, d + 1); q.push([u, v]); }
  }
  const steps = (goal: number) => Math.min(...[...dist].filter(([k]) => k.split(',').map(Number).includes(goal)).map(([, d]) => d));
  const amounts = new Set([...dist.keys()].flatMap((k) => k.split(',').map(Number)));
  return { steps, amounts, dist };
};
const validJugRun = (A: number, Bc: number, states: [number, number][]) => states.every(([x, y], i) => {
  if (i === 0) return x === 0 && y === 0; const [p, r2] = states[i - 1];
  const ab = Math.min(p, Bc - r2), ba = Math.min(r2, A - p);
  return [[A, r2], [p, Bc], [0, r2], [p, 0], [p - ab, r2 + ab], [p + ba, r2 - ba]].some(([u, v]) => u === x && v === y);
});
/** Masses measurable in one weighing when each weight may go on either pan or stay off. */
const masses = (ws: number[]) => { const s = new Set<number>(); const go = (i: number, m: number) => { if (i === ws.length) { if (m > 0) s.add(m); return; } for (const c of [-1, 0, 1]) go(i + 1, m + c * ws[i]); }; go(0, 0); return s; };

/* ---------- open answers ---------- */
const open: Record<string, R> = {
  // decimals
  'a-m-dc-t1': D(mixed(4, 9, 100)), 'a-m-dc-c2': D(mixed(5, 3, 1000)), 'a-m-dc-c4': add(r(3), r(7, 100)), 'a-m-dc-c6': r(val(mul(D('0,4'), r(100)))),
  // decimal operations
  'a-m-do-t1': add(D('5,07'), D('2,8')), 'a-m-do-c1': sub(D('12,4'), D('3,75')), 'a-m-do-c3': mul(D('1,25'), r(6)), 'a-m-do-c4': div(D('8,4'), r(3)), 'a-m-do-c6': div(D('52,3'), r(10)),
  // ratio
  'a-m-ra-t1': r(Math.max(...split(36, 4, 5))), 'a-m-ra-c2': r(Math.min(...split(45000, 4, 5))), 'a-m-ra-c6': r(prop(1, 3, null, 12)),
  // proportion
  'a-m-pp-t1': r(prop(9, null, 6, 8)), 'a-m-pp-c2': r(prop(5, 8, 15, null)), 'a-m-pp-c3': r(prop(null, 14, 9, 21)), 'a-m-pp-c4': r(prop(3, 5, 1200, null)),
  // percent
  'a-m-pc-t1': r(pct(360, 25)), 'a-m-pc-c1': r(pct(75, 40)), 'a-m-pc-c2': r((12 * 100) / 15), 'a-m-pc-c3': r((9 / 36) * 100),
  // proportionality
  'a-m-pl-t1': r(36 / 12), 'a-m-pl-c2': r(prop(8, 5, 96000, null)), 'a-m-pl-c3': r((12 * 9) / 18), 'a-m-pl-c5': r(prop(4, 10, 14, null)),
  // price, quantity, cost
  'a-m-pq-t1': r((60000 / 5) * 8), 'a-m-pq-c1': r(2800 * 7), 'a-m-pq-c2': r(54000 / 9), 'a-m-pq-c3': r(Math.floor(45000 / 4000)), 'a-m-pq-c4': r(15000 / (6 - 4)),
  // joint work
  'a-m-jw-t1': together(12, 6), 'a-m-jw-c1': r(480 / (480 / 12 + 480 / 24)), 'a-m-jw-c2': together(10, 15), 'a-m-jw-c3': r(150 / (18 + 12)), 'a-m-jw-c6': fillDrain(3, 6),
  // polygons
  'a-m-pg-t1': r(diagonals(5)), 'a-m-pg-c1': r(180 - 35 - 55), 'a-m-pg-c3': r(diagonals(8)), 'a-m-pg-c5': r(360 - 90 - 90 - 110),
  // composite areas
  'a-m-ca-t1': r(cells(9, 7, cutCorner(9, 7, 3, 3))), 'a-m-ca-c1': r(shoelace([0, 0], [6, 0], [0, 9])),
  'a-m-ca-c2': r(cells(8, 7, (x, y) => y < 2 || (x >= 3 && x < 5))), 'a-m-ca-c3': r(shoelace([0, 0], [10, 0], [3, 6])), 'a-m-ca-c6': r(cells(200, 80, () => true)),
  // graphs
  'a-m-gr-t1': r(completeEdges(8)), 'a-m-gr-c1': r([3, 3, 2, 2, 4].reduce((a, b) => a + b) / 2), 'a-m-gr-c4': r(completeEdges(7)), 'a-m-gr-c6': r((6 * 3) / 2),
  // weighing and pouring
  'a-m-wg-t1': r(minWeigh(81)), 'a-m-wg-c1': r(minWeigh(10)), 'a-m-wg-c4': r(jugs(5, 8).steps(2)),
};

/* ---------- correct options ---------- */
const choice: Record<string, string> = {
  'a-m-dc-c1': ['$\\frac{7}{10}$', '$\\frac{7}{100}$', '$\\frac{1}{7}$', '$\\frac{70}{10}$'].find((s) => { const m = s.match(/(\d+)}{(\d+)/)!; return val(r(+m[1], +m[2])) === val(D('0,7')); })!,
  'a-m-dc-c3': ['0,601', '0,59', '0,6', '0,0607'].reduce((a, b) => (cmp(a, b) >= 0 ? a : b)),
  'a-m-do-c2': show(mul(D('0,46'), r(100))),
  'a-m-ra-c1': lowest(24, 16),
  'a-m-ra-c3': lowest(14, 14 + 16),
  'a-m-ra-c4': lowest(3 * 10, 15),
  'a-m-pp-c1': ['2 : 3 = 8 : 12', '2 : 3 = 3 : 2', '4 : 6 = 6 : 8', '5 : 10 = 10 : 5'].filter((s) => { const [a, b, c, d] = s.split(/ [:=] /).map(Number); return isProp(a, b, c, d); })[0],
  'a-m-pc-c4': ['$\\frac{1}{5}$', '$\\frac{1}{20}$', '0,02', '$\\frac{20}{10}$'].find((s) => s.includes('frac') && (() => { const m = s.match(/(\d+)}{(\d+)/)!; return +m[1] / +m[2] === 20 / 100; })())!,
  'a-m-pc-c5': `${(50000 * 120 / 100 * 80 / 100).toLocaleString('ru-RU').replace(/\s/g, ' ')} so'm`,
  'a-m-pl-c1': ['$x$: 2, 3, 5; $y$: 8, 12, 20', '$x$: 2, 3, 5; $y$: 6, 9, 16', '$x$: 2, 3, 6; $y$: 6, 4, 2', '$x$: 1, 2, 3; $y$: 3, 5, 7'].find((s) => {
    const [xs, ys] = s.split(';').map((p) => p.split(':')[1].split(',').map(Number)); return ys.every((y, i) => y * xs[0] === ys[0] * xs[i]);
  })!,
  'a-m-jw-c4': String(val(div(r(1), sub(r(1, 4), r(1, 6))))),
  'a-m-pg-c2': ['5 sm, 6 sm, 10 sm', '2 sm, 3 sm, 6 sm', '4 sm, 4 sm, 8 sm', '1 sm, 2 sm, 4 sm'].filter((s) => { const [a, b, c] = s.match(/\d+/g)!.map(Number); return isTriangle(a, b, c); })[0],
  'a-m-ca-c4': `${edges(7, 5, cutCorner(7, 5, 2, 3))} sm`,
  'a-m-gr-c2': ['2, 2, 3, 3, 4', '3, 3, 3, 3', '1, 1, 3, 3, 2', '3, 3, 3, 1, 4'].filter((s) => [0, 2].includes(oddCount(s.split(', ').map(Number))))[0],
  'a-m-wg-c2': ['3 l', '4 l', '5 l', '7 l'].filter((s) => jugs(6, 9).amounts.has(parseInt(s, 10)))[0],
  'a-m-wg-c3': String(masses([2, 5]).size),
};

describe('math batch 8: independent re-solve', () => {
  it('open answers equal values computed from the problem data', () => {
    for (const [id, want] of Object.entries(open)) {
      const x = q(id);
      if (x.type !== 'O-1') throw new Error(`${id}: open item expected`);
      expect(x.answer.uz, id).toBe(show(want));
      expect(x.answer.ru, id).toBe(show(want));
      expect(x.numeric, id).toBeCloseTo(val(want), 9);
    }
  });
  it('every open item of these lessons is covered by the re-solve', () => {
    const missing = QS.filter((x) => x.type === 'O-1' && !(x.id in open)).map((x) => x.id);
    expect(missing).toEqual([]);
  });
  it('correct options equal values computed from the problem data', () => {
    for (const [id, want] of Object.entries(choice)) expect(choiceText(id), id).toBe(want);
  });
  it('wrong numeric options are really wrong', () => {
    expect(isProp(2, 3, 3, 2) || isProp(4, 6, 6, 8) || isProp(5, 10, 10, 5)).toBe(false);
    expect([[2, 3, 6], [4, 4, 8], [1, 2, 4]].some(([a, b, c]) => isTriangle(a, b, c))).toBe(false);
    expect(lowest(8, 6)).not.toBe(lowest(24, 16));
    expect(50000 * 1.2 * 0.8).not.toBe(50000);
    expect([6 - 4, 6 + 4, (6 + 4) / 2].includes(val(div(r(1), sub(r(1, 4), r(1, 6)))))).toBe(false);
    expect([29, 19, 34]).not.toContain(edges(7, 5, cutCorner(7, 5, 2, 3)));
    expect(cells(7, 5, cutCorner(7, 5, 2, 3))).toBe(29); // the "area instead of perimeter" distractor
    for (const s of ['3, 3, 3, 3', '1, 1, 3, 3, 2', '3, 3, 3, 1, 4']) expect(oddCount(s.split(', ').map(Number)), s).toBe(4);
    expect((9 * 5) % 2).toBe(1); // nine pupils with five friends each: odd degree sum
    expect([4, 5, 7].some((v) => jugs(6, 9).amounts.has(v))).toBe(false);
    expect([3, 2, 8]).not.toContain(masses([2, 5]).size);
    expect([...masses([2, 5])].sort((a, b) => a - b)).toEqual([2, 3, 5, 7]);
    expect(jugs(5, 8).steps(2)).toBeGreaterThan(3);
  });
  it('worked-example numbers re-solve', () => {
    // decimals
    expect([mixed(3, 7, 10), mixed(3, 7, 100), mixed(3, 7, 1000)]).toEqual(['3,7', '3,07', '3,007']);
    expect(cmp('0,5', '0,45')).toBe(1); expect(cmp('0,25', '0,3')).toBe(-1);
    expect(show(add(r(2), r(5, 100)))).toBe('2,05');
    expect(show(add(add(r(12), D('0,3')), D('0,005')))).toBe('12,305');
    // decimal operations
    expect(show(add(D('3,28'), D('4,6')))).toBe('7,88'); expect(show(sub(D('7,18'), D('2,5')))).toBe('4,68');
    expect(show(mul(D('2,35'), r(4)))).toBe('9,4'); expect(show(div(D('9,6'), r(4)))).toBe('2,4');
    expect(show(mul(D('0,3'), r(4)))).toBe('1,2'); expect(show(mul(D('2,35'), r(10)))).toBe('23,5');
    expect(show(mul(D('1,2'), D('0,3')))).toBe('0,36'); expect(show(div(D('0,5'), r(100)))).toBe('0,005');
    expect(show(add(D('2,5'), D('1,25')))).toBe('3,75'); expect(show(add(D('1,25'), D('0,8')))).toBe('2,05');
    // ratio
    expect(lowest(18, 12)).toBe('3 : 2'); expect(split(35, 2, 5)).toEqual([10, 25]); expect(prop(1, 4, 3, null)).toBe(12);
    expect(lowest(40, 200)).toBe('1 : 5'); expect(split(20, 2, 3)).toEqual([8, 12]); expect(lowest(12, 8)).toBe('3 : 2');
    // proportion
    expect(isProp(3, 5, 12, 20)).toBe(true); expect(prop(null, 6, 10, 15)).toBe(4); expect(prop(4, 7, 30000, null)).toBe(52500);
    expect((30000 / 4) * 7).toBe(52500); expect(prop(6, 15, null, 10)).toBe(4);
    // percent
    expect(pct(240, 15)).toBe(36); expect((45 * 100) / 30).toBe(150); expect((18 / 24) * 100).toBe(75);
    expect(80000 * 110 / 100 * 90 / 100).toBe(79200); expect((21 / 28) * 100).toBe(75); expect(pct(500, 17)).toBe(85);
    // proportionality
    expect([1, 2, 3, 4].map((x) => 6 * x)).toEqual([6, 12, 18, 24]); expect(6 * 7).toBe(42);
    expect((6 * 10) / 15).toBe(4); expect((60 * 4) / 80).toBe(3);
    expect((5000 + 2000 * 2) / 2).not.toBe((5000 + 2000 * 4) / 4); expect([5000 + 2000 * 2, 5000 + 2000 * 4]).toEqual([9000, 13000]);
    expect((5 * 6) / 10).toBe(3); expect((4 * 8) / 8).toBe(4);
    // price
    expect(3500 * 6).toBe(21000); expect((18000 / 4) * 7).toBe(31500);
    const marker = 9600 / (8 - 5); expect([marker * 8, marker * 5]).toEqual([25600, 16000]);
    expect(100000 - (12000 * 3 + 15000 * 2)).toBe(34000);
    // joint work
    expect(1440 / (1440 / 20 + 1440 / 30)).toBe(12); expect(together(6, 3)).toEqual(r(2)); expect(200 / (15 + 10)).toBe(8);
    expect(fillDrain(4, 12)).toEqual(r(6)); expect(together(3, 6)).toEqual(r(2)); expect(12 * 72 + 12 * 48).toBe(1440);
    // polygons
    expect(diagonals(6)).toBe(9); expect(180 - 47 - 68).toBe(65); expect(isTriangle(3, 4, 8)).toBe(false); expect(diagonals(4)).toBe(2);
    for (let n = 3; n <= 12; n++) expect(diagonals(n)).toBe((n * (n - 3)) / 2);
    // composite areas: cut-out and partition agree with cell counting
    const L = cutCorner(10, 6, 4, 3);
    expect(cells(10, 6, L)).toBe(48); expect(10 * 6 - 4 * 3).toBe(48); expect(6 * 6 + 4 * 3).toBe(48);
    expect(cells(6, 6, () => true) + cells(4, 3, () => true)).toBe(cells(10, 6, L));
    expect(shoelace([0, 0], [8, 0], [0, 5])).toBe(20); expect(shoelace([0, 0], [12, 0], [5, 7])).toBe(42); expect(shoelace([0, 0], [12, 0], [-3, 7])).toBe(42);
    expect(30 + 14 / 2).toBe(37);
    expect(edges(10, 6, L)).toBe(2 * (10 + 6)); // staircase perimeter equals the outer rectangle's
    // graphs
    expect(completeEdges(6)).toBe(15);
    const dh = degrees(HOUSE);
    expect(dh).toEqual({ A: 3, B: 3, C: 4, D: 4, O: 4, E: 2 });
    expect(Object.values(dh).reduce((a, b) => a + b)).toBe(2 * HOUSE.length);
    expect(isEulerPath(['A', 'B', 'C', 'D', 'A', 'O', 'C', 'E', 'D', 'O', 'B'], HOUSE)).toBe(true);
    expect(['A', 'B', 'C', 'D', 'O', 'E'].filter((v) => eulerFrom(v, HOUSE))).toEqual(['A', 'B']);
    expect(Object.values(degrees(KONIGSBERG)).sort()).toEqual([3, 3, 3, 5]);
    expect(['I', 'N', 'S', 'E'].some((v) => eulerFrom(v, KONIGSBERG))).toBe(false);
    expect((7 * 3) % 2).toBe(1);
    const sqDiag: E[] = [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['A', 'O'], ['B', 'O'], ['C', 'O'], ['D', 'O']];
    expect(Object.values(degrees(sqDiag)).sort()).toEqual([3, 3, 3, 3, 4]);
    expect(['A', 'B', 'C', 'D', 'O'].some((v) => eulerFrom(v, sqDiag))).toBe(false);
    expect(eulerFrom('A', [['A', 'B'], ['B', 'C'], ['C', 'A']])).toBe(true);
    // weighing and pouring
    expect([minWeigh(27), minWeigh(7), minWeigh(9), minWeigh(3)]).toEqual([3, 2, 2, 1]);
    for (let n = 2; n <= 81; n++) { let k = 0; while (3 ** k < n) k++; expect(minWeigh(n), `n=${n}`).toBe(k); }
    expect(jugs(9, 4).steps(6)).toBe(8);
    expect(validJugRun(9, 4, [[0, 0], [9, 0], [5, 4], [5, 0], [1, 4], [1, 0], [0, 1], [9, 1], [6, 4]])).toBe(true);
    expect(jugs(6, 4).amounts.has(3)).toBe(false);
    expect([...jugs(6, 4).amounts].every((v) => v % g(6, 4) === 0)).toBe(true);
    expect(validJugRun(5, 8, [[0, 0], [5, 0], [0, 5], [5, 5], [2, 8]])).toBe(true);
    expect(validJugRun(9, 6, [[0, 0], [9, 0], [3, 6]])).toBe(true);
  });
  it('widgets referenced by the lessons are registered', () => {
    for (const l of MATH5_LESSONS) for (const b of l.blocks) if (b.kind === 'interactive') expect(W_MATH[b.widget], `${l.id}: ${b.widget}`).toBeDefined();
  });
  it('claims reference this course\'s lessons and every new lesson has a supported claim on a reviewed source', () => {
    const reviewed = new Set(MATH5_SOURCES.filter((s) => s.level === 'reviewed').map((s) => s.id));
    for (const l of MATH5_LESSONS) {
      const cs = MATH5_CLAIMS.filter((c) => c.lesson === l.id);
      expect(cs.length, l.id).toBeGreaterThanOrEqual(2);
      expect(cs.some((c) => c.status === 'supported' && c.sourceIds.some((s) => reviewed.has(s))), l.id).toBe(true);
    }
  });
  it('every math batch-8 item is unique enough against all hand-written stems (reports all collisions)', () => {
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
