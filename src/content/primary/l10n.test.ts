// Localization validation for all academy lessons, their questions and the UI dictionary (QA, v0.8).
// Rules were measured against the content that existed before batch 8; every rule below holds for that
// content except the few documented exceptions in KNOWN_*, so new violations (new lessons) fail.
//
// Conventions found in the existing content:
// - Shared courses (lang 'both'): uz is Latin Uzbek, ru is Russian.
// - Language courses are single-language: an Uzbek course shows Uzbek in BOTH fields and a Russian course
//   Russian in both. The question builder adds a localized label ("Верный ответ:" / "To'g'ri javob:") and the
//   spec competency title in the other field, so only the course-language field is checked for script.
// - Uzbek apostrophe standard: ASCII ' (o', g', tutuq belgisi) — 11 752 × o' and 2 268 × g' vs 3 strings with ‘.
// - Inline math is $…$ rendered by KaTeX (ui/lesson.tsx Rich); formula/step `tex` fields hold raw TeX.
import katex from 'katex';
import { describe, expect, it } from 'vitest';
import { DICT } from '../../core/i18n';
import type { L, Question } from '../../core/types';
import { ACADEMY, ACADEMY_QUESTIONS, courseOf } from './academy';

interface Str { key: string; lesson: string; lang: 'uz' | 'ru' | 'both'; path: string; uz: string; ru: string }
interface Tex { key: string; s: string }

const strings: Str[] = [];
const texs: Tex[] = [];
const isL = (o: unknown): o is L => !!o && typeof o === 'object' && !Array.isArray(o) && typeof (o as L).uz === 'string' && typeof (o as L).ru === 'string';

function walk(o: unknown, path: string, ctx: { lesson: string; lang: Str['lang'] }) {
  if (!o || typeof o !== 'object') return;
  if (isL(o)) { strings.push({ ...ctx, key: `${ctx.lesson}:${path}`, path, uz: o.uz, ru: o.ru }); return; }
  for (const [k, v] of Object.entries(o)) {
    if (k === 'accept') continue; // accepted answer forms are matching data, not display text
    if (k === 'tex' && typeof v === 'string') texs.push({ key: `${ctx.lesson}:${path}.tex`, s: v });
    walk(v, path ? `${path}.${k}` : k, ctx);
  }
}
for (const l of ACADEMY) walk({ title: l.title, blocks: l.blocks, check: l.check }, '', { lesson: l.id, lang: courseOf(l).lang });

const CYR = /[Ѐ-ӿ]/;
const stripMath = (s: string) => s.replace(/\$[^$]*\$/g, ' ');
const ROMAN = /^[IVXLCDM]+$/;
/** Natural-language Latin words (4+ letters) outside math, Roman numerals excluded. */
const latinWords = (s: string) => (stripMath(s).match(/[A-Za-z']{4,}/g) ?? []).filter((w) => !ROMAN.test(w));
/** Words / letter combinations that only occur in Latin-script Uzbek. */
const UZ_MARKERS = /(^|[^A-Za-z'])(va|bilan|uchun|emas|yoki|bo'l\w*|so'z\w*|o'q\w*|qanday|necha|ta'lim|o'quvchi\w*)(?![A-Za-z'])|[OoGg]'[a-z]/i;
const NON_STD_APOSTROPHE = /[OoGg][ʻ‘’`ʼ]|[`ʻ]/;
const dollars = (s: string) => s.replace(/\\\$/g, '').split('$').length - 1;
const fmt = (xs: Str[]) => xs.map((x) => `${x.key}  uz=${JSON.stringify(x.uz.slice(0, 80))} ru=${JSON.stringify(x.ru.slice(0, 80))}`);

/* Known exceptions in pre-batch-8 content (reported, not failing). Keys: lessonId:path. */
const KNOWN_RU_WITHOUT_CYRILLIC = new Set([
  'ped-goals:check.2.choices.1.why', // "M — measurable." (English SMART acronym)
  'ped-rubrics:check.1.rule', // "P = S / Smax · 100%." (formula written as plain text, not $…$)
  'ped-rubrics:check.1.steps.1', // "Smax = 5 · 4 = 20."
]);
const KNOWN_APOSTROPHE = new Set([
  'uz-tovush-harf:blocks.2.rows.2.1', // [o‘] in phonetic transcription
  'uz-tovush-harf:blocks.3.items.2', // [o‘] next to o' in the same sentence
  'uz-tovush-harf:blocks.7.steps.1.text', // [g‘]
  'uz-savod:blocks.3.body', // names the tutuq belgisi (ʼ) itself — intentional
]);

describe('academy localization', () => {
  it('collects the content', () => {
    expect(strings.length).toBeGreaterThan(10000);
    expect(ACADEMY_QUESTIONS.length).toBeGreaterThan(500);
  });

  it('no empty uz/ru strings (only an empty table corner cell, empty in both languages)', () => {
    const bad = strings.filter((x) => (!x.uz.trim() || !x.ru.trim()) && !(/\.head\.\d+$/.test(x.path) && !x.uz.trim() && !x.ru.trim()));
    expect(fmt(bad)).toEqual([]);
  });

  it('shared courses: uz has no Cyrillic', () => {
    expect(fmt(strings.filter((x) => x.lang === 'both' && CYR.test(x.uz)))).toEqual([]);
  });

  it('shared courses: ru text with words is Russian (contains Cyrillic) and has no Uzbek markers', () => {
    const noCyr = strings.filter((x) => x.lang === 'both' && !CYR.test(x.ru) && latinWords(x.ru).length > 0);
    expect(fmt(noCyr.filter((x) => !KNOWN_RU_WITHOUT_CYRILLIC.has(x.key)))).toEqual([]);
    expect(fmt(strings.filter((x) => x.lang === 'both' && UZ_MARKERS.test(stripMath(x.ru))))).toEqual([]);
  });

  it('Russian course: Russian text has no Uzbek-Latin markers and contains Cyrillic when it has words', () => {
    const ru = strings.filter((x) => x.lang === 'ru');
    expect(fmt(ru.filter((x) => UZ_MARKERS.test(stripMath(x.ru))))).toEqual([]);
    expect(fmt(ru.filter((x) => !CYR.test(x.ru) && latinWords(x.ru).length > 0))).toEqual([]);
  });

  it('Uzbek course: Uzbek text has no Cyrillic', () => {
    expect(fmt(strings.filter((x) => x.lang === 'uz' && CYR.test(x.uz)))).toEqual([]);
  });

  it("Uzbek apostrophes follow the ASCII standard (o' g')", () => {
    const uzText = strings.filter((x) => x.lang !== 'ru' && NON_STD_APOSTROPHE.test(x.uz));
    expect(fmt(uzText.filter((x) => !KNOWN_APOSTROPHE.has(x.key)))).toEqual([]);
  });

  it('every question: options/answer letters consistent across uz and ru', () => {
    const LET = 'ABCDEF';
    const bad: string[] = [];
    const letterRefs = (s: string) => [...s.matchAll(/(?:^|[\s(«])([A-F])\)/g)].map((m) => m[1]).join('');
    const check = (q: Question) => {
      if (q.type === 'Y-1' || q.type === 'V-Y-1' || q.type === 'Y-2') {
        const ids = q.choices.map((c) => c.id);
        if (ids.length < 2 || ids.join('') !== LET.slice(0, ids.length)) bad.push(`${q.id}: option ids ${ids.join('')}`);
        for (const loc of ['uz', 'ru'] as const) {
          const texts = q.choices.map((c) => c.text[loc].trim());
          if (texts.some((t) => !t)) bad.push(`${q.id}: empty ${loc} option`);
          if (new Set(texts).size !== texts.length) bad.push(`${q.id}: duplicate ${loc} options`);
        }
        const answers = q.type === 'Y-2' ? q.stems.map((s) => s.answer) : [q.answer];
        for (const a of answers) if (!ids.includes(a)) bad.push(`${q.id}: answer ${a} not an option`);
        if (letterRefs(q.explanation.uz) !== letterRefs(q.explanation.ru)) bad.push(`${q.id}: explanation letters ${letterRefs(q.explanation.uz)} / ${letterRefs(q.explanation.ru)}`);
      } else if (q.type === 'O-1') {
        if (!q.answer.uz.trim() || !q.answer.ru.trim()) bad.push(`${q.id}: empty open answer`);
        if (q.numeric !== undefined && q.lang === 'both' && q.answer.uz.replace(/\s/g, '') !== q.answer.ru.replace(/\s/g, '')) bad.push(`${q.id}: numeric answer differs ${q.answer.uz} / ${q.answer.ru}`);
      }
    };
    ACADEMY_QUESTIONS.forEach(check);
    expect(bad).toEqual([]);
  });

  it('question language matches its course language', () => {
    const langOf = new Map(ACADEMY.map((l) => [l.id, courseOf(l).lang]));
    const bad = ACADEMY.flatMap((l) => [...l.check, ...l.blocks.flatMap((b) => (b.kind === 'try' ? [b.q] : []))]
      .filter((q) => q.lang !== langOf.get(l.id)).map((q) => `${l.id}/${q.id}: ${q.lang}`));
    expect(bad).toEqual([]);
  });

  it('KaTeX: balanced $ delimiters, no empty $$, every formula parses', () => {
    const bad: string[] = [];
    const parse = (key: string, tex: string) => {
      try { katex.renderToString(tex, { throwOnError: true }); } catch (e) { bad.push(`${key}: ${(e as Error).message.slice(0, 100)}`); }
    };
    for (const x of strings) for (const loc of ['uz', 'ru'] as const) {
      const s = x[loc];
      if (dollars(s) % 2) { bad.push(`${x.key} [${loc}]: odd number of $`); continue; }
      for (const m of s.matchAll(/\$([^$]*)\$/g)) {
        if (!m[1].trim()) bad.push(`${x.key} [${loc}]: empty $$`);
        else parse(`${x.key} [${loc}]`, m[1]);
      }
    }
    for (const t of texs) {
      if (dollars(t.s) % 2) { bad.push(`${t.key}: odd number of $`); continue; }
      const segs = [...t.s.matchAll(/\$([^$]*)\$/g)].map((m) => m[1]);
      for (const seg of segs.length ? segs : [t.s]) parse(t.key, seg);
    }
    expect(bad).toEqual([]);
  });
});

describe('UI dictionary (i18n.ts)', () => {
  const D = DICT as Record<string, readonly [string, string]>;
  const keys = Object.keys(D);
  const LATIN_BRAND = new Set(['appName', 'xp', 'simulator', 'xpGained']); // product names / XP abbreviation

  it('every key has non-empty uz and ru', () => {
    expect(keys.filter((k) => D[k].length !== 2 || !D[k][0]?.trim() || !D[k][1]?.trim())).toEqual([]);
  });
  it('uz has no Cyrillic, ru has Cyrillic (except brand terms)', () => {
    expect(keys.filter((k) => CYR.test(D[k][0]))).toEqual([]);
    expect(keys.filter((k) => !CYR.test(D[k][1]) && !LATIN_BRAND.has(k))).toEqual([]);
  });
  it('placeholders and |-option counts match across languages', () => {
    const ph = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join();
    expect(keys.filter((k) => ph(D[k][0]) !== ph(D[k][1]))).toEqual([]);
    expect(keys.filter((k) => D[k][0].split('|').length !== D[k][1].split('|').length)).toEqual([]);
  });
  it("uz uses the ASCII apostrophe standard", () => {
    expect(keys.filter((k) => NON_STD_APOSTROPHE.test(D[k][0]))).toEqual([]);
  });
});
