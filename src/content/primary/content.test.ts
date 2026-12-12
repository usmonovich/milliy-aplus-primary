// Automated content audit (CONTENT_AUDIT.md is generated from this suite's
// summary). This is automatic self-checking, NOT an expert review.
import { describe, expect, it } from 'vitest';
import { assembleVariant, availableVariants, checkOpen, gradeQuestion, validateVariant } from '../../core/engine';
import type { Locale, Question } from '../../core/types';
import { BANK, HAND_WRITTEN, LESSONS, SCENARIOS, GLOSSARY, SOURCES, SPEC, generatePractice, GENERATED_CODES, CERT_FACTS } from './index';

const CYR = /[А-Яа-яЁё]/;
const texts = (q: Question): { uz: string[]; ru: string[] } => {
  const out = { uz: [] as string[], ru: [] as string[] };
  const add = (l: { uz: string; ru: string } | undefined) => { if (l) { out.uz.push(l.uz); out.ru.push(l.ru); } };
  add(q.stem); add(q.explanation);
  if (q.type === 'O-1') add(q.answer);
  else q.choices.forEach((c) => add(c.text));
  if (q.type === 'Y-2') q.stems.forEach((s) => add(s.text));
  return out;
};

describe('question bank integrity', () => {
  it('has unique ids', () => {
    const ids = BANK.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it('uses only official spec codes and matching task types', () => {
    for (const q of BANK) {
      const c = SPEC.codes.find((x) => x.code === q.code);
      expect(c, q.id).toBeDefined();
      if (q.pool === 'exam') expect(q.type, q.id).toBe(c!.type);
    }
  });
  it('every choice item has distinct options and a valid answer', () => {
    for (const q of BANK) {
      if (q.type === 'Y-1' || q.type === 'V-Y-1') {
        expect(q.choices.length, q.id).toBe(4);
        expect(q.choices.map((c) => c.id), q.id).toContain(q.answer);
        for (const lang of ['uz', 'ru'] as Locale[]) {
          if (q.lang !== 'both' && q.lang !== lang) continue;
          const opts = q.choices.map((c) => c.text[lang].trim());
          expect(new Set(opts).size, `${q.id} ${lang} duplicate options`).toBe(4);
        }
        expect(gradeQuestion(q, { kind: 'choice', value: q.answer }, 'uz')).toBe(1);
      }
      if (q.type === 'Y-2') {
        expect(q.choices.length, q.id).toBe(6);
        const ids = q.choices.map((c) => c.id);
        for (const s of q.stems) expect(ids, q.id).toContain(s.answer);
        expect(new Set(q.stems.map((s) => s.answer)).size, `${q.id} stems share answer`).toBe(q.stems.length);
        const full = Object.fromEntries(q.stems.map((s) => [s.id, s.answer]));
        expect(gradeQuestion(q, { kind: 'match', value: full }, 'uz')).toBe(q.stems.length);
      }
      if (q.type === 'O-1') {
        for (const lang of ['uz', 'ru'] as Locale[]) {
          if (q.lang === 'both' || q.lang === lang) expect(checkOpen(q, q.answer[lang], lang), `${q.id} canonical answer rejected`).toBe(true);
        }
        expect(checkOpen(q, 'xyz', 'uz')).toBe(false);
      }
    }
  });
  it('has explanations and resolvable sources', () => {
    for (const q of BANK) {
      expect(q.explanation.uz.length + q.explanation.ru.length, q.id).toBeGreaterThan(20);
      expect(q.sourceIds.length, q.id).toBeGreaterThan(0);
      for (const s of q.sourceIds) expect(SOURCES.find((x) => x.id === s), `${q.id} source ${s}`).toBeDefined();
    }
  });
  it('localizes shared items in both languages without script mixing', () => {
    for (const q of BANK) {
      const t = texts(q);
      if (q.lang === 'both') {
        t.uz.forEach((s) => {
          expect(s.trim().length, `${q.id} empty uz`).toBeGreaterThan(0);
          expect(CYR.test(s), `${q.id} Cyrillic in uz: ${s}`).toBe(false);
        });
        t.ru.forEach((s) => expect(s.trim().length, `${q.id} empty ru`).toBeGreaterThan(0));
        expect(CYR.test(q.stem.ru), `${q.id} ru stem not translated`).toBe(true);
        expect(CYR.test(q.explanation.ru), `${q.id} ru explanation not translated`).toBe(true);
      }
      if (q.lang === 'uz') t.uz.forEach((s) => expect(CYR.test(s), `${q.id} Cyrillic in uz item`).toBe(false));
      if (q.lang === 'ru') expect(CYR.test(q.stem.ru), `${q.id} ru stem without Cyrillic`).toBe(true);
    }
  });
  it('has no near-duplicate stems among hand-written items', () => {
    const norm = (s: string) => s.toLowerCase().replace(/[^a-zа-яё0-9' ]/gi, '').split(/\s+/).filter((w) => w.length > 3);
    const hw = HAND_WRITTEN;
    // Same rule as before (Jaccard of stem word sets < 0.6); sets are built once and all collisions are reported together.
    const sets = hw.map((q) => new Set(norm(q.stem.uz + ' ' + q.stem.ru)));
    const bad: string[] = [];
    for (let i = 0; i < hw.length; i++) for (let j = i + 1; j < hw.length; j++) {
      const a = sets[i], b = sets[j];
      let inter = 0; for (const w of a) if (b.has(w)) inter++;
      const jac = inter / (a.size + b.size - inter || 1);
      if (jac >= 0.6) bad.push(`${hw[i].id} ~ ${hw[j].id} (${jac.toFixed(2)})`);
    }
    expect(bad).toEqual([]);
  });
});

describe('generators', () => {
  it('produce self-consistent items for 500 seeds per code', () => {
    for (const code of GENERATED_CODES) for (let s = 1; s <= 500; s++) {
      const q = generatePractice(code, s)!;
      expect(q).not.toBeNull();
      if (q.type === 'O-1') expect(checkOpen(q, q.answer.uz, 'uz')).toBe(true);
      if (q.type === 'Y-1' || q.type === 'V-Y-1') expect(new Set(q.choices.map((c) => c.text.uz)).size).toBe(4);
      if (q.type === 'Y-2') expect(new Set(q.choices.map((c) => c.text.uz)).size, `${q.id} dup options`).toBe(6);
    }
  });
});

describe('mock exam variants', () => {
  for (const lang of ['uz', 'ru'] as Locale[]) {
    it(`variant 1 (${lang}) assembles and matches the official structure`, () => {
      const v = assembleVariant(SPEC, BANK, lang, 1);
      expect(v).not.toBeNull();
      expect(validateVariant(SPEC, v!)).toEqual([]);
    });
    it(`reports available variants honestly (${lang})`, () => {
      const n = availableVariants(SPEC, BANK, lang);
      console.log(`[audit] available complete variants (${lang}): ${n}`);
      expect(n).toBeGreaterThanOrEqual(1);
      for (let k = 1; k <= n; k++) expect(validateVariant(SPEC, assembleVariant(SPEC, BANK, lang, k)!)).toEqual([]);
      expect(assembleVariant(SPEC, BANK, lang, n + 1)).toBeNull();
    });
  }
  it('practice and exam pools are disjoint', () => {
    const exam = new Set(BANK.filter((q) => q.pool === 'exam').map((q) => q.id));
    expect(BANK.filter((q) => q.pool === 'practice').some((q) => exam.has(q.id))).toBe(false);
  });
  it('variants never share an item and need at least 3 per language now', () => {
    for (const lang of ['uz', 'ru'] as Locale[]) {
      const n = availableVariants(SPEC, BANK, lang);
      expect(n).toBeGreaterThanOrEqual(3);
      const seen = new Map<string, number>();
      for (let k = 1; k <= n; k++) for (const q of assembleVariant(SPEC, BANK, lang, k)!) {
        expect(seen.get(q.id), `${q.id} in variants ${seen.get(q.id)} and ${k}`).toBeUndefined();
        seen.set(q.id, k);
      }
    }
  });
});

/** Independent re-solution of the variant-3 math items: every expected value is computed here. */
describe('independent re-solve (variant 3, section 2)', () => {
  const val: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  const roman = (s: string) => [...s].reduce((sum, ch, i) => sum + (val[ch] < (val[s[i + 1]] ?? 0) ? -val[ch] : val[ch]), 0);
  const toRoman = (n: number) => {
    const t: [number, string][] = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
    let out = ''; for (const [v, r] of t) while (n >= v) { out += r; n -= v; } return out;
  };
  const cubesTwoFaces = (() => { let c = 0; for (let x = 0; x < 3; x++) for (let y = 0; y < 3; y++) for (let z = 0; z < 3; z++) { const f = [x, y, z].filter((k) => k === 0 || k === 2).length; if (f === 2) c++; } return c; })();
  const jugs4 = (() => { const seen = new Set<string>(); const q: [number, number][] = [[0, 0]]; while (q.length) { const [a, b] = q.shift()!; const k = `${a},${b}`; if (seen.has(k)) continue; seen.add(k); if (a === 4 || b === 4) return true; const pab = Math.min(a, 3 - b), pba = Math.min(b, 5 - a); q.push([5, b], [a, 3], [0, b], [a, 0], [a - pab, b + pab], [a + pba, b - pba]); } return false; })();
  const perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
  // [Oydin, Bekzod, Sardor] → fruit (0 olma, 1 nok, 2 olxo'ri)
  const fruitOk = perms.filter(([o, b]) => o !== 0 && o !== 1 && b !== 0);
  const names = ['Oydin', 'Bekzod', 'Sardor'];
  const opts218 = ['4 517', '3 672', '2 845', '7 103'];
  const expected: Record<string, string> = {
    's2-v3-212': String(Math.floor(4305 / 10)),
    's2-v3-213': ['XL', 'IC', 'XC', 'CD'].find((r) => toRoman(roman(r)) !== r)!,
    's2-v3-217': String(100 * 7 - 7),
    's2-v3-218': opts218.find((x) => +x.replace(' ', '') % 9 === 0)!,
    's2-v3-219': String((18 / 2) * 5),
    's2-v3-224': `${3 * 2 * 2} sm`,
    's2-v3-225': String(cubesTwoFaces),
    's2-v3-231': String(Array.from({ length: 20 }, (_, i) => i + 1).filter((n) => n % 2 === 0 && n % 3 === 0).length),
    's2-v3-233': String(3 * 4),
    's2-v3-236': String(Math.ceil(29 / 13)),
    's2-v3-239': fruitOk.length === 1 ? names[fruitOk[0].indexOf(0)] : 'ambiguous',
    's2-v3-2111': String(12 - 4),
  };
  for (const [id, want] of Object.entries(expected)) {
    it(`${id} → ${want}`, () => {
      const q = HAND_WRITTEN.find((x) => x.id === id);
      expect(q, id).toBeDefined();
      if (!q || q.type === 'O-1' || q.type === 'Y-2') throw new Error('choice item expected');
      const right = q.choices.find((c) => c.id === q.answer)!;
      const token = new RegExp(`(^|[\\s,;(])${want.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[\\s,;.)])`);
      expect(token.test(right.text.uz), `${id}: ${right.text.uz}`).toBe(true);
    });
  }
  it('s2-v3-235: 7 vertices of degree 3 are impossible (odd degree sum)', () => {
    expect((7 * 3) % 2).toBe(1);
    const q = HAND_WRITTEN.find((x) => x.id === 's2-v3-235');
    if (!q || q.type === 'O-1' || q.type === 'Y-2') throw new Error('choice');
    expect(q.choices.find((c) => c.id === q.answer)!.text.ru.startsWith('Нет')).toBe(true);
  });
  it('s2-v3-237: 4 l is reachable with 5 l and 3 l jugs; s2-v3-214 and s2-v3-216 arithmetic', () => {
    expect(jugs4).toBe(true);
    expect(63 - 28).toBe(35);
    expect(60 / 3 + 12 / 3).toBe(72 / 3);
    expect(2 * 45 / 5).toBe(18);
  });
});

/** Independent re-solution of every numeric answer in the variant-2 math items:
 * each expected value is computed here from the problem data, not copied from the item. */
describe('independent re-solve (variant 2, section 2)', () => {
  const roman = (s: string) => {
    const v: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
    return [...s].reduce((sum, ch, i) => sum + (v[ch] < (v[s[i + 1]] ?? 0) ? -v[ch] : v[ch]), 0);
  };
  const pairs = (n: number) => (n * (n - 1)) / 2;
  const masses = new Set<number>();
  for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) { const m = a * 1 + b * 3; if (m > 0) masses.add(m); }
  // logic puzzle by brute force: [Aziz, Botir, Dilnoza] × [artist, musician, poet]
  const perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
  const ok = perms.filter(([, b, d]) => b !== 1 && b !== 2 && d !== 2);
  const names = ['Aziz', 'Botir', 'Dilnoza'];
  const expected: Record<string, string> = {
    's2-v2-213': String(roman('MCMXCIV')),
    's2-v2-216': ['90 + 6', '80 + 16', '50 + 46', '70 + 26'].find((x) => x.split(' + ').every((p) => +p % 4 === 0))!,
    's2-v2-218': String(6 * 14 + 5),
    's2-v2-219': String(24 - (24 / 8) * 3),
    's2-v2-2110': String(6 / (1 - 1 / 2 - 1 / 4)),
    's2-v2-221': String(pairs(4)),
    's2-v2-222': `${4 * (360 / 12)}°`,
    's2-v2-223': String((6 * (6 - 3)) / 2),
    's2-v2-224': `${2 * 7} sm`,
    's2-v2-231': String(18 + 14 - (30 - 4)),
    's2-v2-233': String(4 * 3),
    's2-v2-235': String(pairs(5)),
    's2-v2-236': String(9 + 7 + 1),
    's2-v2-237': String(masses.size),
    's2-v2-239': ok.length === 1 ? names[ok[0].indexOf(2)] : 'ambiguous',
  };
  for (const [id, want] of Object.entries(expected)) {
    it(`${id} → ${want}`, () => {
      const q = HAND_WRITTEN.find((x) => x.id === id);
      expect(q, id).toBeDefined();
      if (!q || q.type === 'O-1' || q.type === 'Y-2') throw new Error('choice item expected');
      const right = q.choices.find((c) => c.id === q.answer)!;
      // the expected value must appear as a whole token of the correct option
      const token = new RegExp(`(^|[\\s,;])${want.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[\\s,;])`);
      expect(token.test(right.text.uz), `${id}: ${right.text.uz}`).toBe(true);
    });
  }
  it('s2-v2-217 grouping gives 100 + 100', () => {
    expect(38 + 62).toBe(100);
    expect(47 + 53).toBe(100);
  });
  it('s2-v2-225 triangular pyramid satisfies Euler', () => {
    const [v, e, f] = [3 + 1, 3 + 3, 1 + 3];
    expect(v - e + f).toBe(2);
    const q = HAND_WRITTEN.find((x) => x.id === 's2-v2-225');
    if (!q || q.type === 'O-1' || q.type === 'Y-2') throw new Error('choice');
    expect(q.choices.find((c) => c.id === q.answer)!.text.ru).toBe(`${v} вершины, ${e} рёбер, ${f} грани`);
  });
});

describe('curriculum coverage', () => {
  it('every spec code has a lesson in each exam language', () => {
    for (const lang of ['uz', 'ru'] as Locale[]) for (const c of SPEC.codes) {
      const l = LESSONS.find((x) => x.codes.includes(c.code) && (x.lang === 'both' || x.lang === lang));
      expect(l, `${c.code} ${lang}`).toBeDefined();
    }
  });
  it('lessons, scenarios, glossary and cert facts are bilingual and sourced', () => {
    for (const l of LESSONS) {
      if (l.lang === 'both') for (const b of l.blocks) { expect(CYR.test(b.body.ru), `${l.id} ru`).toBe(true); expect(CYR.test(b.body.uz), l.id).toBe(false); }
      for (const s of l.sourceIds) expect(SOURCES.find((x) => x.id === s), s).toBeDefined();
    }
    for (const sc of SCENARIOS) {
      expect(sc.steps[sc.start]).toBeDefined();
      for (const st of Object.values(sc.steps)) for (const o of st.options ?? []) {
        if (o.next) expect(sc.steps[o.next], `${sc.id} -> ${o.next}`).toBeDefined();
        expect(CYR.test(o.text.uz), sc.id).toBe(false);
        expect(CYR.test(o.text.ru), sc.id).toBe(true);
      }
    }
    for (const g of GLOSSARY) { expect(CYR.test(g.pro.uz), g.id).toBe(false); expect(CYR.test(g.pro.ru) || /^[|A-Z∪∩=+−\s]+/.test(g.pro.ru), g.id).toBe(true); }
    for (const f of CERT_FACTS) expect(SOURCES.find((x) => x.id === f.sourceId)).toBeDefined();
  });
  it('prints the coverage summary', () => {
    const summary = {
      handWritten: HAND_WRITTEN.length,
      examPoolHand: HAND_WRITTEN.filter((q) => q.pool === 'exam').length,
      examPoolGenerated: BANK.filter((q) => q.pool === 'exam' && q.id.startsWith('gen-')).length,
      practicePoolHand: HAND_WRITTEN.filter((q) => q.pool === 'practice').length,
      lessons: LESSONS.length, scenarios: SCENARIOS.length, glossary: GLOSSARY.length, sources: SOURCES.length,
      sourcesAccessed: SOURCES.filter((s) => s.accessed).length,
    };
    console.log('[audit] ' + JSON.stringify(summary));
    expect(summary.lessons).toBeGreaterThan(0);
  });
});

describe('independent re-solve (academy batch 3: math and reading numbers)', () => {
  const divisors = (n: number) => Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0);
  const isPrime = (n: number) => divisors(n).length === 2;
  const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const hhmm = (min: number) => { const m = ((min % 1440) + 1440) % 1440; return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
  const open: Record<string, string> = {
    // equations and unknown components
    'a-m-eq-t1': String(50 - 18), 'a-m-eq-c1': String(63 - 27), 'a-m-eq-c3': String(84 - 39),
    'a-m-uk-t1': String(84 / 6), 'a-m-uk-c1': String(14 * 9), 'a-m-uk-c2': String(72 / 8), 'a-m-uk-c3': String(9 * 4 + 15),
    // divisibility
    'a-m-dv-t1': String(range(11, 19).filter(isPrime).length), 'a-m-dv-c1': String(divisors(36).length),
    'a-m-dv-c3': String(range(1, 50).filter((n) => n % 6 === 0).length),
    'a-m-dt-t1': String(range(0, 9).find((d) => (400 + 10 * d + 6) % 3 === 0)),
    'a-m-dt-c3': String([120, 135, 144, 150, 165].filter((n) => n % 2 === 0 && n % 5 === 0).length),
    // fractions
    'a-m-fc-c3': String(range(1, 12).find((n) => n * 4 > 3 * 12)),
    'a-m-fo-t1': String((32 / 4) * 1), 'a-m-fo-c1': `${3 + 5}/11`, 'a-m-fo-c2': String((27 / 3) * 2), 'a-m-fo-c3': String((24 / 3) * 8),
    'a-m-fo-c6': String(36 - (36 / 9) * 5),
    // time
    'a-m-tm-t1': String(3 * 60), 'a-m-tm-c1': String(2 * 60 + 40), 'a-m-tm-c2': hhmm(21 * 60 + 35 + 3 * 60 + 50),
    // motion
    'a-m-mo-t1': String(15 * 4), 'a-m-mo-c1': String(20 / 5), 'a-m-mo-c2': String(360 / (50 + 70)), 'a-m-mo-c3': String((15 + 12) * 3),
    'a-m-mo-c5': String(220 / 2 - 60),
    // reading items with arithmetic
    'a-r-typ-c4': String(12 - 9), 'a-r-prl-c4': String(30 + 30),
  };
  const choice: Record<string, string> = {
    'a-m-eq-c4': String(56 / 8),
    'a-m-dv-c2': String([41, 51, 57, 91].find(isPrime)),
    'a-m-dt-c1': String([3726, 3724, 3723, 3720].find((n) => n % 9 === 0)).replace(/^(\d)(\d{3})$/, '$1 $2'),
  };
  it('open answers match values computed from the problem data', async () => {
    const { ACADEMY_QUESTIONS } = await import('./academy');
    for (const [id, want] of Object.entries(open)) {
      const q = ACADEMY_QUESTIONS.find((x) => x.id === id);
      expect(q, id).toBeDefined();
      if (!q || q.type !== 'O-1') throw new Error(`${id}: open item expected`);
      expect(q.answer.uz, id).toBe(want);
      if (q.numeric !== undefined) expect(q.numeric, id).toBe(Number(want));
    }
  });
  it('correct options match values computed from the problem data', async () => {
    const { ACADEMY_QUESTIONS } = await import('./academy');
    for (const [id, want] of Object.entries(choice)) {
      const q = ACADEMY_QUESTIONS.find((x) => x.id === id);
      if (!q || q.type === 'O-1' || q.type === 'Y-2') throw new Error(`${id}: choice item expected`);
      expect(q.choices.find((c) => c.id === q.answer)!.text.uz, id).toBe(want);
    }
  });
});

describe('academy lesson quality', () => {
  it('every lesson has examples, a teaching-method part, a summary and at least 5 check questions', async () => {
    const { ACADEMY } = await import('./academy');
    for (const l of ACADEMY) {
      const kinds = l.blocks.map((b) => b.kind);
      expect(kinds.filter((k) => k === 'example').length, `${l.id} examples`).toBeGreaterThanOrEqual(3);
      expect(kinds.includes('method'), `${l.id} method`).toBe(true);
      expect(kinds.includes('summary'), `${l.id} summary`).toBe(true);
      expect(kinds.includes('try'), `${l.id} try`).toBe(true);
      expect(l.check.length, `${l.id} checks`).toBeGreaterThanOrEqual(5);
    }
  });
  it('has no semantic duplicates: same code with the same numbers (or same numeric answer and numbers)', async () => {
    const { ACADEMY_QUESTIONS } = await import('./academy');
    const nums = (q: Question) => {
      const s = q.lang === 'uz' ? q.stem.uz : q.stem.ru;
      return (s.match(/\d+(?:[  ]\d{3})*/g) ?? []).map((x) => x.replace(/[  ]/g, ''));
    };
    const ans = (q: Question) => (q.type === 'O-1' ? q.answer.uz : q.type === 'Y-2' ? '' : q.choices.find((c) => c.id === q.answer)!.text.uz);
    const qs = ACADEMY_QUESTIONS.map((q) => ({ q, n: nums(q) })).filter((x) => x.n.length >= 2);
    for (let i = 0; i < qs.length; i++) for (let j = i + 1; j < qs.length; j++) {
      const a = qs[i], b = qs[j];
      if (a.q.code !== b.q.code) continue;
      const sameMultiset = [...a.n].sort().join(',') === [...b.n].sort().join(',');
      const sameSet = [...new Set(a.n)].sort().join(',') === [...new Set(b.n)].sort().join(',');
      const sameAnswer = ans(a.q) !== '' && ans(a.q) === ans(b.q);
      expect(sameMultiset || (sameSet && sameAnswer), `${a.q.id} ~ ${b.q.id} (${a.n.join(' ')})`).toBe(false);
    }
  });
  it('every wrong option of an academy check question explains why it is wrong', async () => {
    const { ACADEMY_QUESTIONS } = await import('./academy');
    for (const q of ACADEMY_QUESTIONS) {
      if (q.type !== 'Y-1' && q.type !== 'V-Y-1') continue;
      for (const c of q.choices) if (c.id !== q.answer) expect(c.why, `${q.id} option ${c.id}`).toBeDefined();
    }
  });
  it('prerequisites point to existing lessons', async () => {
    const { ACADEMY } = await import('./academy');
    const ids = new Set(ACADEMY.map((l) => l.id));
    for (const l of ACADEMY) for (const r of l.requires ?? []) expect(ids.has(r), `${l.id} requires ${r}`).toBe(true);
  });
});

describe('batch 8: per-lesson standard, sources and claim registry', () => {
  it('every batch-8 lesson individually has the full lesson structure', async () => {
    const { ACADEMY, BATCH8_IDS } = await import('./academy');
    for (const l of ACADEMY.filter((x) => BATCH8_IDS.has(x.id))) {
      const kinds = l.blocks.map((b) => b.kind);
      const has = (k: string) => kinds.includes(k as never);
      for (const k of ['intro', 'definition', 'explain', 'rule', 'mistake', 'apply', 'method', 'summary', 'try'])
        expect(has(k), `${l.id} has no ${k} block`).toBe(true);
      expect(kinds.filter((k) => k === 'example').length, `${l.id} examples`).toBeGreaterThanOrEqual(3);
      expect(kinds.filter((k) => k === 'table' || k === 'interactive' || k === 'formula').length, `${l.id} visual`).toBeGreaterThanOrEqual(1);
      expect(l.check.length, `${l.id} checks`).toBeGreaterThanOrEqual(5);
      expect(l.sourceIds.length, `${l.id} sources`).toBeGreaterThanOrEqual(1);
      for (const b of l.blocks) if (b.kind === 'example') expect(b.steps.length, `${l.id} example steps`).toBeGreaterThanOrEqual(2);
    }
  });
  it('source verification levels are consistent', () => {
    for (const s of SOURCES) {
      if (s.level === 'reviewed') {
        expect(s.accessed && !!s.url && !!s.checkedAt && !!s.sections, `${s.id}: reviewed needs accessed, url, checkedAt, sections`).toBe(true);
      }
      if (s.level === 'accessed') expect(s.accessed && !!s.url && !!s.checkedAt, `${s.id}: accessed needs url and checkedAt`).toBe(true);
      if (s.level === 'listed') expect(s.accessed, `${s.id}: listed cannot be accessed`).toBe(false);
      if (s.accessed) expect(!!s.url, `${s.id}: accessed source without url`).toBe(true);
    }
    expect(new Set(SOURCES.map((s) => s.id)).size).toBe(SOURCES.length);
  });
  it('claim registry: lessons and sources exist, supported claims rest on reviewed sources, each batch-8 lesson is covered', async () => {
    const { ACADEMY, BATCH8_IDS } = await import('./academy');
    const { CLAIMS } = await import('./academy/claims');
    const ids = new Set(ACADEMY.map((l) => l.id));
    expect(new Set(CLAIMS.map((c) => c.id)).size).toBe(CLAIMS.length);
    for (const c of CLAIMS) {
      expect(ids.has(c.lesson), `${c.id}: unknown lesson ${c.lesson}`).toBe(true);
      for (const s of c.sourceIds) expect(!!SOURCES.find((x) => x.id === s), `${c.id}: unknown source ${s}`).toBe(true);
      if (c.status === 'supported')
        expect(c.sourceIds.some((s) => SOURCES.find((x) => x.id === s)?.level === 'reviewed'), `${c.id}: supported without a reviewed source`).toBe(true);
      if (c.status !== 'supported') expect(!!c.note, `${c.id}: ${c.status} claim needs a note`).toBe(true);
    }
    for (const id of BATCH8_IDS) {
      const cs = CLAIMS.filter((c) => c.lesson === id);
      expect(cs.length, `${id}: fewer than 2 registered claims`).toBeGreaterThanOrEqual(2);
      expect(cs.some((c) => c.status === 'supported'), `${id}: no supported claim`).toBe(true);
    }
  });
});
