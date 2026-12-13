// Pedagogy batch 9: structure, source/claim registry, coverage per syllabus code and the class-profile arithmetic.
import { describe, expect, it } from 'vitest';
import type { Question } from '../../../core/types';
import { SOURCES } from '../sources';
import { PED6_LESSONS } from './ped6';
import { PED6_CLAIMS, PED6_SOURCES } from './ped6src';

const all: Question[] = PED6_LESSONS.flatMap((l) => [...l.blocks.flatMap((b) => (b.kind === 'try' ? [b.q] : [])), ...l.check]);
const pct = (a: number, b: number) => Math.round((a / b) * 100);

describe('ped batch 9 lessons', () => {
  it('has 5 lessons with unique ids and full structure', () => {
    expect(PED6_LESSONS.length).toBe(5);
    expect(new Set(PED6_LESSONS.map((l) => l.id)).size).toBe(5);
    for (const l of PED6_LESSONS) {
      const k = l.blocks.map((b) => b.kind);
      const ex = l.blocks.filter((b) => b.kind === 'example');
      expect(ex.length, l.id).toBeGreaterThanOrEqual(3);
      for (const e of ex) if (e.kind === 'example') expect(e.steps.length, l.id).toBeGreaterThanOrEqual(2);
      for (const need of ['intro', 'definition', 'explain', 'rule', 'derivation', 'exception', 'mistake', 'try', 'method', 'apply', 'summary'] as const) expect(k, `${l.id} ${need}`).toContain(need);
      expect(k.includes('table') || k.includes('formula') || k.includes('interactive'), l.id).toBe(true);
      expect(l.check.length, l.id).toBeGreaterThanOrEqual(5);
    }
  });
  it('question ids are unique, use the prefix, and every choice item has its key among the options', () => {
    expect(new Set(all.map((x) => x.id)).size).toBe(all.length);
    for (const x of all) {
      expect(x.id.startsWith('a-pd6-'), x.id).toBe(true);
      if (x.type === 'Y-1' || x.type === 'V-Y-1') {
        expect(x.choices.map((c) => c.id), x.id).toContain(x.answer);
        for (const c of x.choices) if (c.id !== x.answer) expect(c.why, `${x.id} ${c.id}`).toBeTruthy();
      }
    }
  });
  it('each lesson code has at least two items and two check questions in the batch', () => {
    for (const l of PED6_LESSONS) for (const code of l.codes) {
      expect(all.filter((x) => x.code === code).length, `${l.id} ${code}`).toBeGreaterThanOrEqual(2);
      expect(l.check.filter((x) => x.code === code).length, `${l.id} ${code}`).toBeGreaterThanOrEqual(2);
    }
  });
  it('new sources: reviewed ones list sections; supported claims rest on a reviewed source', () => {
    for (const s of PED6_SOURCES) {
      expect(s.accessed, s.id).toBe(true);
      expect(s.url, s.id).toBeTruthy();
      if (s.level === 'reviewed') expect(s.sections?.length ?? 0, s.id).toBeGreaterThan(0);
    }
    const byId = new Map(SOURCES.map((s) => [s.id, s]));
    for (const l of PED6_LESSONS) for (const id of l.sourceIds ?? []) expect(byId.has(id), `${l.id} ${id}`).toBe(true);
    for (const c of PED6_CLAIMS) {
      for (const id of c.sourceIds) expect(byId.has(id), `${c.id} ${id}`).toBe(true);
      if (c.status === 'supported') expect(c.sourceIds.some((id) => byId.get(id)?.level === 'reviewed'), c.id).toBe(true);
      else expect(c.note, c.id).toBeTruthy();
    }
  });
  it('every lesson has at least two claims and one supported claim', () => {
    const ids = new Set(PED6_LESSONS.map((l) => l.id));
    for (const l of PED6_LESSONS) {
      const c = PED6_CLAIMS.filter((x) => x.lesson === l.id);
      expect(c.length, l.id).toBeGreaterThanOrEqual(2);
      expect(c.some((x) => x.status === 'supported'), l.id).toBe(true);
    }
    for (const c of PED6_CLAIMS) expect(ids.has(c.lesson), c.id).toBe(true);
    expect(new Set(PED6_CLAIMS.map((c) => c.id)).size).toBe(PED6_CLAIMS.length);
  });
  it('class-profile table and percentages match an independent computation', () => {
    const rd = PED6_LESSONS.find((l) => l.id === 'ped-rubric-diagnosis')!;
    const table = rd.blocks.find((b) => b.kind === 'table');
    expect(table?.kind).toBe('table');
    if (table && table.kind === 'table') {
      const counts = table.rows.map((r) => r.slice(1).map((c) => Number(c.uz)));
      for (const row of counts) expect(row.reduce((s, x) => s + x, 0)).toBe(25);
      const low = counts.map((r) => pct(r[0], 25));
      expect(low).toEqual([12, 44, 16, 20]);
      expect(low.filter((p) => p > 100 / 3)).toEqual([44]);
    }
    expect(pct(14, 24)).toBe(58);
    expect(pct(3, 24)).toBe(13);
  });
  it('emergency lesson keeps the source wording: no doorway, no running outside, at least yearly', () => {
    const ed = JSON.stringify(PED6_LESSONS.find((l) => l.id === 'ped-emergency-drills'));
    expect(ed).toContain('не вставать в дверной проём');
    expect(ed).toContain('не выбегать на улицу');
    expect(ed).toContain('не реже раза в год');
  });
  it('no numeric screen-time norm is taught as fact', () => {
    const df = JSON.stringify(PED6_LESSONS.find((l) => l.id === 'ped-digital-family'));
    expect(df).not.toMatch(/рекомендуется не более \d+/i);
    expect(df).toContain('Числовой нормы экранного времени этот курс не даёт');
  });
});
