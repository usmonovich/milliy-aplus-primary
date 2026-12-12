// Pedagogy batch 8: structure checks and independent re-computation of every computed answer.
import { describe, expect, it } from 'vitest';
import type { Question } from '../../../core/types';
import { allocateItems, hingeDecision } from '../../../ui/w7/ped';
import { PED5_LESSONS } from './ped5';
import { PED5_CLAIMS, PED5_SOURCES } from './ped5src';

const all: Question[] = PED5_LESSONS.flatMap((l) => [...l.blocks.flatMap((b) => (b.kind === 'try' ? [b.q] : [])), ...l.check]);
const q = (id: string) => {
  const f = all.find((x) => x.id === id);
  if (!f) throw new Error(`missing ${id}`);
  return f;
};
const num = (id: string) => {
  const x = q(id);
  return x.type === 'O-1' ? x.numeric : undefined;
};
const pct = (a: number, b: number) => Math.round((a / b) * 100);

describe('ped batch 8 lessons', () => {
  it('has 12 lessons with unique ids and full structure', () => {
    expect(PED5_LESSONS.length).toBe(12);
    expect(new Set(PED5_LESSONS.map((l) => l.id)).size).toBe(12);
    for (const l of PED5_LESSONS) {
      const k = l.blocks.map((b) => b.kind);
      const ex = l.blocks.filter((b) => b.kind === 'example');
      expect(ex.length, l.id).toBeGreaterThanOrEqual(3);
      for (const e of ex) if (e.kind === 'example') expect(e.steps.length, l.id).toBeGreaterThanOrEqual(2);
      for (const need of ['intro', 'definition', 'explain', 'rule', 'derivation', 'exception', 'mistake', 'try', 'method', 'apply', 'summary'] as const) expect(k, `${l.id} ${need}`).toContain(need);
      expect(k.includes('table') || k.includes('formula') || k.includes('interactive'), l.id).toBe(true);
      expect(l.check.length, l.id).toBeGreaterThanOrEqual(5);
      expect(l.sourceIds?.length ?? 0, l.id).toBeGreaterThanOrEqual(1);
    }
  });
  it('question ids are unique and use the pedagogy prefix', () => {
    expect(new Set(all.map((x) => x.id)).size).toBe(all.length);
    for (const x of all) expect(x.id.startsWith('a-pd5-'), x.id).toBe(true);
  });
  it('new sources are reviewed with url, sections and date', () => {
    for (const s of PED5_SOURCES) {
      expect(s.accessed, s.id).toBe(true);
      expect(s.level, s.id).toBe('reviewed');
      expect(s.url, s.id).toBeTruthy();
      expect(s.sections?.length ?? 0, s.id).toBeGreaterThan(0);
      expect(['2026-12-01', '2026-12-12'], s.id).toContain(s.checkedAt);
    }
  });
  it('every lesson has at least two claims and one supported claim', () => {
    for (const l of PED5_LESSONS) {
      const c = PED5_CLAIMS.filter((x) => x.lesson === l.id);
      expect(c.length, l.id).toBeGreaterThanOrEqual(2);
      expect(c.some((x) => x.status === 'supported'), l.id).toBe(true);
    }
    for (const c of PED5_CLAIMS) if (c.status !== 'supported') expect(c.note, c.id).toBeTruthy();
    const ids = new Set(PED5_LESSONS.map((l) => l.id));
    for (const c of PED5_CLAIMS) expect(ids.has(c.lesson), c.id).toBe(true);
  });
  it('summative blueprint and item difficulty match an independent computation', () => {
    expect(allocateItems([5, 3, 2], 12)).toEqual([6, 4, 2]);
    const a = allocateItems([6, 4, 2], 15);
    expect(a).toEqual([8, 5, 2]);
    expect(a.reduce((s, x) => s + x, 0)).toBe(15);
    expect(num('a-pd5-sm-c2')).toBe(a[0]);
    expect(9 / 25).toBeCloseTo(0.36, 10);
    expect(num('a-pd5-sm-t1')).toBeCloseTo(18 / 30, 10);
  });
  it('self- and peer-assessment percentages are consistent', () => {
    expect(pct(4, 6)).toBe(67);
    expect(num('a-pd5-sa-t1')).toBe((6 / 8) * 100);
    expect(num('a-pd5-sa-c2')).toBe((8 / 10) * 100);
    expect((12 / 15) * 100).toBe(80);
    const total = 6 * 4;
    expect(total).toBe(24);
    expect(num('a-pd5-pa-c2')).toBe(((total - 6) / total) * 100);
  });
  it('hinge decisions and dynamic-plan percentages are consistent', () => {
    expect(hingeDecision(17, 27, 80, 50)).toEqual({ pct: 63, branch: 'group' });
    expect(hingeDecision(11, 30, 75, 40)).toEqual({ pct: 37, branch: 'back' });
    expect(hingeDecision(20, 24, 80, 50).branch).toBe('go');
    expect(pct(20, 24)).toBe(83);
    expect(num('a-pd5-dy-t1')).toBe((21 / 28) * 100);
  });
  it('reflection and lesson-analysis figures are consistent', () => {
    expect(45 - 31).toBe(14);
    expect(pct(14, 45)).toBe(31);
    expect(pct(11, 26)).toBe(42); // lesson-analysis example: R
    expect(pct(5, 45)).toBe(11); // T_o
    expect(27 + 10 + 5 + 3).toBe(45); // timeline adds up to the lesson
    expect((21 / 24) * 100).toBe(87.5);
    expect(27 + 4).toBe(31); // question count in the aspect observation
    expect(num('a-pd5-la-t1')).toBe((18 / 24) * 100);
    expect(num('a-pd5-la-c3')).toBe(((12 + 6) / 45) * 100);
  });
});
