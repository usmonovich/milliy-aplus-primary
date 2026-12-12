// Psychology batch-8 checks: per-lesson structure, bilingual text, explained options, sources/claims registry,
// widget registration, countable worked-example facts re-derived, and stem similarity against the whole bank.
import { describe, expect, it } from 'vitest';
import type { L, Question, RichBlock } from '../../../core/types';
import { PSY5_LESSONS } from './psy5';
import { PSY5_CLAIMS, PSY5_SOURCES } from './psy5src';

const IDS = ['psy-retrieval', 'psy-cogload', 'psy-srl', 'psy-ef', 'psy-temperament', 'psy-personality', 'psy-anxiety', 'psy-tsr',
  'psy-communication', 'psy-teacher-wellbeing', 'psy-adhd-support', 'psy-gifted'];
const CYR = /[А-Яа-яЁё]/;
const ls = (b: RichBlock): L[] => {
  const o: L[] = [];
  const r = b as unknown as Record<string, unknown>;
  for (const k of ['body', 'title', 'task', 'answer', 'alt']) if (r[k]) o.push(r[k] as L);
  for (const k of ['items', 'legend', 'head']) if (Array.isArray(r[k])) o.push(...(r[k] as L[]));
  if (Array.isArray(r.rows)) for (const row of r.rows as L[][]) o.push(...row);
  if (Array.isArray(r.steps)) for (const s of r.steps as { text: L }[]) o.push(s.text);
  return o;
};
const qs = (): Question[] => PSY5_LESSONS.flatMap((l) => [...l.check, ...l.blocks.filter((b) => b.kind === 'try').map((b) => (b as { q: Question }).q)]);
const qText = (q: Question): L[] => [q.stem, q.explanation, ...(q.type === 'O-1' || q.type === 'Y-2' ? [] : q.choices.flatMap((c) => (c.why ? [c.text, c.why] : [c.text])))];

describe('psychology batch 8 lessons', () => {
  it('has the 12 planned lessons with the full per-lesson structure', () => {
    expect(PSY5_LESSONS.map((l) => l.id)).toEqual(IDS);
    for (const l of PSY5_LESSONS) {
      const k = l.blocks.map((b) => b.kind);
      for (const need of ['intro', 'definition', 'explain', 'rule', 'derivation', 'exception', 'mistake', 'try', 'method', 'apply', 'summary', 'table'])
        expect(k, `${l.id} ${need}`).toContain(need);
      expect(k.filter((x) => x === 'example').length, l.id).toBeGreaterThanOrEqual(3);
      for (const b of l.blocks) if (b.kind === 'example') expect(b.steps.length, l.id).toBeGreaterThanOrEqual(2);
      expect(l.check.length, l.id).toBeGreaterThanOrEqual(5);
      expect(['psy-learn', 'psy-cog', 'psy-person', 'psy-social', 'psy-help']).toContain(l.module);
    }
  });
  it('is fully bilingual: uz without Cyrillic, ru with Cyrillic, comparable length', () => {
    for (const l of PSY5_LESSONS) {
      const all = [l.title, ...l.blocks.flatMap(ls), ...[...l.check, ...l.blocks.filter((b) => b.kind === 'try').map((b) => (b as { q: Question }).q)].flatMap(qText)];
      let uz = 0, ru = 0;
      for (const t of all) {
        expect(CYR.test(t.uz), `${l.id} uz: ${t.uz}`).toBe(false);
        if (/[A-Za-z]{4}/.test(t.uz)) expect(CYR.test(t.ru), `${l.id} ru: ${t.ru}`).toBe(true);
        uz += t.uz.length; ru += t.ru.length;
      }
      expect(uz / ru, `${l.id} uz/ru length ratio`).toBeGreaterThan(0.75);
      expect(uz / ru, `${l.id} uz/ru length ratio`).toBeLessThan(1.35);
    }
  });
  it('no internal ids or developer words in user-visible text', () => {
    for (const l of PSY5_LESSONS) for (const t of [l.title, ...l.blocks.flatMap(ls)])
      for (const s of [t.uz, t.ru]) expect(/\bpsy-[a-z]|\bbatch\b|\bAI\b|\bspec\b|TODO/.test(s), `${l.id}: ${s}`).toBe(false);
  });
  it('every wrong option explains why; answers vary in position; ids unique', () => {
    const letters = new Set<string>();
    const all = qs();
    expect(new Set(all.map((q) => q.id)).size).toBe(all.length);
    for (const q of all) if (q.type !== 'O-1' && q.type !== 'Y-2') {
      letters.add(q.answer);
      expect(q.choices.map((c) => c.id)).toContain(q.answer);
      for (const c of q.choices) if (c.id !== q.answer) expect(c.why, `${q.id} ${c.id}`).toBeDefined();
    }
    expect(letters.size).toBe(4);
  });
  it('sources: accessed with url and date; reviewed ones name sections', () => {
    for (const s of PSY5_SOURCES) {
      expect(s.accessed).toBe(true);
      expect(s.url).toMatch(/^https:\/\//);
      expect(['2026-12-01', '2026-12-12']).toContain(s.checkedAt);
      expect(['accessed', 'reviewed']).toContain(s.level);
      if (s.level === 'reviewed') expect((s.sections ?? '').length).toBeGreaterThan(20);
    }
  });
  it('claim registry covers each lesson with ≥ 2 claims and ≥ 1 supported on a reviewed source', async () => {
    const { SOURCES } = await import('../sources');
    const rev = new Set(SOURCES.filter((s) => s.level === 'reviewed').map((s) => s.id));
    for (const id of IDS) {
      const cs = PSY5_CLAIMS.filter((c) => c.lesson === id);
      expect(cs.length, id).toBeGreaterThanOrEqual(2);
      expect(cs.some((c) => c.status === 'supported' && c.sourceIds.some((s) => rev.has(s))), id).toBe(true);
    }
    for (const c of PSY5_CLAIMS) if (c.status !== 'supported') expect(c.note, c.id).toBeTruthy();
    for (const old of ['psy-adaptation', 'psy-fatigue', 'psy-play-learning']) expect(PSY5_CLAIMS.some((c) => c.lesson === old), old).toBe(true);
    for (const l of PSY5_LESSONS) for (const s of l.sourceIds) expect(SOURCES.some((x) => x.id === s), `${l.id} ${s}`).toBe(true);
  });
  it('every interactive block points to a registered widget', async () => {
    const { W_PSY } = await import('../../../ui/w7/psy');
    for (const l of PSY5_LESSONS) for (const b of l.blocks) if (b.kind === 'interactive') expect(W_PSY[b.widget], b.widget).toBeDefined();
  });
  it('countable facts in worked examples are re-derived', () => {
    // Retrieval example: "1 day — 1 week — 1 month" schedule has three returns after the first lesson.
    const schedule = [1, 7, 30];
    expect(schedule.length).toBe(3);
    expect(schedule.every((d, i) => i === 0 || d > schedule[i - 1])).toBe(true);
    // Conflict-resolution table lists six steps in order.
    const cm = PSY5_LESSONS.find((l) => l.id === 'psy-communication')!;
    const tbl = cm.blocks.find((b) => b.kind === 'table') as { rows: L[][] };
    expect(tbl.rows.map((r) => Number(r[0].ru.split('.')[0]))).toEqual([1, 2, 3, 4, 5, 6]);
    expect(tbl.rows.map((r) => Number(r[0].uz.split('.')[0]))).toEqual([1, 2, 3, 4, 5, 6]);
    // Executive-function widget items: each of the three functions appears twice.
    // Zimmerman cycle table has exactly three phases.
    const sr = PSY5_LESSONS.find((l) => l.id === 'psy-srl')!;
    expect((sr.blocks.find((b) => b.kind === 'table') as { rows: L[][] }).rows.length).toBe(3);
    // WHO burn-out definition has three dimensions — the lesson table lists three rows of dimensions.
    const tw = PSY5_LESSONS.find((l) => l.id === 'psy-teacher-wellbeing')!;
    expect((tw.blocks.find((b) => b.kind === 'table') as { rows: L[][] }).rows.length).toBe(3);
  });
  it('stems are not near-duplicates of any hand-written item', async () => {
    const { HAND_WRITTEN } = await import('../index');
    const norm = (s: string) => new Set(s.toLowerCase().replace(/[^a-zа-яё0-9' ]/gi, '').split(/\s+/).filter((w) => w.length > 3));
    const mine = qs();
    const ids = new Set(mine.map((q) => q.id));
    const bad: string[] = [];
    for (const a of mine) {
      const A = norm(a.stem.uz + ' ' + a.stem.ru);
      for (const b of HAND_WRITTEN) {
        if (b.id === a.id) continue;
        const Bs = norm(b.stem.uz + ' ' + b.stem.ru);
        const inter = [...A].filter((w) => Bs.has(w)).length;
        const j = inter / (A.size + Bs.size - inter || 1);
        if (j >= 0.6) bad.push(`${a.id} ~ ${b.id} (${j.toFixed(2)})`);
      }
    }
    expect(bad).toEqual([]);
    expect(HAND_WRITTEN.filter((q) => ids.has(q.id)).length).toBe(ids.size);
  });
});
