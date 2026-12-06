// Extra checks for the Uzbek course, 5th set: script purity, structure, stem originality against the whole bank,
// source levels, claims, the sorting widgets, and an independent re-count of every countable answer.
// Automatic self-checking, not an expert review.
import { describe, expect, it } from 'vitest';
import type { Question, RichBlock } from '../../../core/types';
import { GA_ITEMS, ZAMON_ITEMS } from '../../../ui/w7/uz';
import { HAND_WRITTEN, SOURCES } from '../index';
import { UZ5_LESSONS } from './uz5';
import { UZ5_CLAIMS, UZ5_SOURCES } from './uz5src';

const CYR = /[А-Яа-яЁё]/;
const mine = UZ5_LESSONS.flatMap((l) => [...l.blocks.flatMap((b) => (b.kind === 'try' ? [b.q] : [])), ...l.check]);
const byId = (id: string) => {
  const q = mine.find((x) => x.id === id);
  expect(q, id).toBeTruthy();
  return q!;
};
const answerText = (q: Question) => (q.type === 'O-1' ? q.answer.uz : q.type === 'Y-2' ? '' : q.choices.find((c) => c.id === q.answer)!.text.uz);
const quoted = (q: Question) => q.stem.uz.match(/«([^»]+)»/)![1];
const words = (s: string) => s.toLowerCase().replace(/[.,?!]/g, '').split(/\s+/).filter(Boolean);

/** Uzbek Latin word → sounds (o', g', sh, ch, ng are one sound; the tutuq belgisi is not a sound). */
const sounds = (w: string) => {
  const s = w.toLowerCase().replace(/[ʻʼ’‘`]/g, "'");
  const out: string[] = [];
  for (let i = 0; i < s.length; i++) {
    const two = s.slice(i, i + 2);
    if (["o'", "g'", 'sh', 'ch', 'ng'].includes(two)) { out.push(two); i++; } else if (s[i] !== "'") out.push(s[i]);
  }
  return out;
};

describe('uz 5th set lessons', () => {
  it('has 12 lessons with unique ids, Uzbek-only text and full structure', () => {
    expect(UZ5_LESSONS.length).toBe(12);
    expect(new Set(UZ5_LESSONS.map((l) => l.id)).size).toBe(12);
    const qText = (q: Question) => JSON.stringify([q.stem.uz, q.explanation.uz, q.rule?.uz, q.steps?.map((s) => s.uz), q.pitfalls?.uz,
      q.type === 'O-1' ? q.answer.uz : q.type === 'Y-2' ? [] : q.choices.map((c) => [c.text.uz, c.why?.uz])]);
    const strs = (b: RichBlock) => (b.kind === 'try' ? qText(b.q) : JSON.stringify(b));
    for (const l of UZ5_LESSONS) {
      expect(CYR.test(l.title.uz), l.id).toBe(false);
      for (const b of l.blocks) expect(CYR.test(strs(b)), `${l.id} ${b.kind}`).toBe(false);
      for (const q of l.check) expect(CYR.test(qText(q)), q.id).toBe(false);
      const kinds = l.blocks.map((b) => b.kind);
      for (const k of ['intro', 'definition', 'explain', 'rule', 'derivation', 'exception', 'mistake', 'method', 'apply', 'summary', 'try']) expect(kinds, `${l.id} ${k}`).toContain(k);
      expect(kinds.includes('table') || kinds.includes('interactive'), `${l.id} visual`).toBe(true);
      expect(kinds.filter((k) => k === 'example').length, `${l.id} examples`).toBeGreaterThanOrEqual(3);
      expect(l.check.length, `${l.id} checks`).toBeGreaterThanOrEqual(5);
      for (const s of l.sourceIds) expect(SOURCES.some((x) => x.id === s), `${l.id} ${s}`).toBe(true);
    }
  });
  it('every choice of every multiple-choice item except the key carries an explanation', () => {
    for (const q of mine) {
      if (q.type === 'O-1' || q.type === 'Y-2') continue;
      for (const c of q.choices) if (c.id !== q.answer) expect(c.why?.uz, `${q.id} ${c.id}`).toBeTruthy();
    }
  });
  it('every new source was opened, dated, and names its sections when reviewed', () => {
    for (const s of UZ5_SOURCES) {
      expect(s.accessed, s.id).toBe(true);
      expect(s.url, s.id).toBeTruthy();
      expect(s.checkedAt, s.id).toBe('2026-12-01');
      expect(['accessed', 'reviewed'], s.id).toContain(s.level);
      if (s.level === 'reviewed') expect(s.sections, s.id).toBeTruthy();
    }
  });
  it('each lesson has at least two claims, one of them supported by a reviewed source', () => {
    const lvl = (id: string) => SOURCES.find((s) => s.id === id)?.level;
    for (const l of UZ5_LESSONS) {
      const cs = UZ5_CLAIMS.filter((c) => c.lesson === l.id);
      expect(cs.length, l.id).toBeGreaterThanOrEqual(2);
      expect(cs.some((c) => c.status === 'supported' && c.sourceIds.some((s) => lvl(s) === 'reviewed')), l.id).toBe(true);
    }
    for (const c of UZ5_CLAIMS) {
      for (const s of c.sourceIds) expect(SOURCES.some((x) => x.id === s), `${c.id} ${s}`).toBe(true);
      if (c.status === 'supported') expect(c.sourceIds.some((s) => lvl(s) === 'reviewed'), `${c.id} supported without a reviewed source`).toBe(true);
      else expect(c.note, `${c.id} needs a note`).toBeTruthy();
    }
    expect(new Set(UZ5_CLAIMS.map((c) => c.id)).size).toBe(UZ5_CLAIMS.length);
  });
  it('claims about earlier lessons point at lessons that exist', async () => {
    const { ACADEMY } = await import('./index');
    const ids = new Set(ACADEMY.map((l) => l.id));
    for (const c of UZ5_CLAIMS) expect(ids.has(c.lesson), `${c.id} ${c.lesson}`).toBe(true);
  });
  it('stems are not near-duplicates of any hand-written item', () => {
    const norm = (s: string) => s.toLowerCase().replace(/[^a-zа-яё0-9' ]/gi, '').split(/\s+/).filter((w) => w.length > 3);
    for (const q of mine) {
      const a = new Set(norm(q.stem.uz + ' ' + q.stem.ru));
      for (const o of HAND_WRITTEN) {
        if (o.id === q.id) continue;
        const b = new Set(norm(o.stem.uz + ' ' + o.stem.ru));
        const inter = [...a].filter((w) => b.has(w)).length;
        expect(inter / (a.size + b.size - inter || 1), `${q.id} ~ ${o.id}`).toBeLessThan(0.6);
      }
    }
  });
});

describe('uz 5th set: the -ga rule (imlo qoidalari, 37-band)', () => {
  /** k → -ka, q → -qa, every other ending (g and g' included) → -ga. */
  const ga = (stem: string) => {
    const s = stem.replace(/[ʻʼ’‘`]/g, "'");
    return s.endsWith('k') ? 1 : s.endsWith('q') ? 2 : 0;
  };
  it('the sorting widget agrees with the rule', () => {
    for (const it of GA_ITEMS) expect(ga(it.w.split(' + ')[0]), it.w).toBe(it.a);
  });
  it('the lesson keys agree with the rule', () => {
    expect(answerText(byId('a-uz8-im-t1'))).toBe("tog'ga");
    expect(answerText(byId('a-uz8-im-c1'))).toBe("bargga, terakka, qishloqqa, bog'ga");
    expect(answerText(byId('a-uz8-or-c4'))).toBe("tog'ga");
    const forms = ['barg', 'terak', 'qishloq', "bog'"].map((w) => w + ['ga', 'ka', 'qa'][ga(w)]);
    expect(forms.join(', ')).toBe(answerText(byId('a-uz8-im-c1')));
  });
});

describe('uz 5th set: tense sorter', () => {
  const tense = (w: string) => (/(yap|moqda|yotir)/.test(w) ? 1 : /([ay]di|[ae]?r(man)?)$/.test(w) ? 2 : /(di[mk]?|gan)$/.test(w) ? 0 : -1);
  it('every word is classified by its suffix', () => {
    for (const it of ZAMON_ITEMS) expect(tense(it.w), it.w).toBe(it.a);
  });
});

describe('uz 5th set: independent re-count of countable answers', () => {
  it('suffixes after the root', () => {
    const w = quoted(byId('a-uz8-fz-c4')).toLowerCase();
    const parts = ["o'qi", 'ma', 'yap', 'miz', 'mi'];
    expect(parts.join('')).toBe(w);
    expect(String(parts.length - 1)).toBe(answerText(byId('a-uz8-fz-c4')));
  });
  it('postpositions', () => {
    const P = new Set(['bilan', 'keyin', 'uchun', 'tomon', 'kabi', 'sari', 'orqali', 'qadar']);
    expect(String(words(quoted(byId('a-uz8-km-c5'))).filter((w) => P.has(w)).length)).toBe(answerText(byId('a-uz8-km-c5')));
  });
  it('conjunctions (a repeated one counts once)', () => {
    const C = new Set(['va', 'ham', 'lekin', 'ammo', 'biroq', 'chunki', 'yoki', 'agar']);
    expect(String(new Set(words(quoted(byId('a-uz8-bg-c5'))).filter((w) => C.has(w))).size)).toBe(answerText(byId('a-uz8-bg-c5')));
  });
  it('particles', () => {
    const ws = words(quoted(byId('a-uz8-yu-c5')));
    const n = ws.filter((w) => w === 'faqat').length + ws.filter((w) => /-(chi|ku|da|a)$/.test(w)).length + ws.filter((w) => /[^-]mi$/.test(w)).length;
    expect(String(n)).toBe(answerText(byId('a-uz8-yu-c5')));
  });
  it('derivational suffixes', () => {
    const parse = [['ish', 'root'], ['chi', 'deriv'], ['lar', 'infl'], ['imiz', 'infl'], ['ni', 'infl']];
    expect(parse.map(([m]) => m).join('')).toBe(quoted(byId('a-uz8-sy-c5')).toLowerCase());
    expect(String(parse.filter(([, k]) => k === 'deriv').length)).toBe(answerText(byId('a-uz8-sy-c5')));
  });
  it('grammatical bases = comma-separated clauses with their own subject and predicate', () => {
    expect(String(quoted(byId('a-uz8-qg-c4')).split(',').length)).toBe(answerText(byId('a-uz8-qg-c4')));
  });
  it('commas around the address and the parenthetical word', () => {
    const fixed = 'Hurmatli ustoz, bu ish, afsuski, kechikib qoldi.';
    expect(fixed.replace(/[,.]/g, '').replace(/\s+/g, ' ')).toBe(quoted(byId('a-uz8-uk-c4')));
    expect(String((fixed.match(/,/g) || []).length)).toBe(answerText(byId('a-uz8-uk-c4')));
  });
  it('marks in the quoted speech besides the quotes', () => {
    const fixed = '«Rahmat, qizim», — dedi muharrir.';
    expect(String((fixed.match(/[,.—:!?]/g) || []).length)).toBe(answerText(byId('a-uz8-kc-c5')));
  });
  it('marks with a generalising word', () => {
    const fixed = 'Olma, nok, uzum — hammasi bozorda arzon.';
    expect(fixed.replace(/[,.—]/g, '').replace(/\s+/g, ' ').toLowerCase()).toBe(quoted(byId('a-uz8-tb-c4')).toLowerCase());
    expect(String((fixed.match(/[,.—]/g) || []).length)).toBe(answerText(byId('a-uz8-tb-c4')));
  });
  it('sounds in a word with digraphs', () => {
    expect(String(sounds(quoted(byId('a-uz8-im-c4'))).length)).toBe(answerText(byId('a-uz8-im-c4')));
  });
  it('types of speech errors', () => {
    expect(String(['lugaviy-uslubiy', 'morfologik-uslubiy', 'sintaktik-uslubiy'].length)).toBe(answerText(byId('a-uz8-bn-c5')));
  });
});
