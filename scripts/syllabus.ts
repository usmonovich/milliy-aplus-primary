// Generates SYLLABUS_COVERAGE.md: one row per official specification item (spec.ts) with related academy lessons,
// assessment items, a mechanical coverage status, source-verification status and gaps. Run: npx tsx scripts/syllabus.ts
import { writeFileSync } from 'node:fs';
import { SPEC, HAND_WRITTEN, SOURCES } from '../src/content/primary';
import { ACADEMY, ACADEMY_QUESTIONS } from '../src/content/primary/academy';
import { CLAIMS } from '../src/content/primary/academy/claims';

const lvl = (id: string) => { const s = SOURCES.find((x) => x.id === id); return !s ? 'none' : s.level ?? (s.accessed ? 'accessed' : 'listed'); };
const rows: string[] = []; const tally = { missing: 0, partial: 0, comprehensive: 0 };
for (const c of SPEC.codes) {
  const ls = ACADEMY.filter((l) => l.codes.includes(c.code));
  const exam = HAND_WRITTEN.filter((q) => q.code === c.code && q.pool === 'exam').length;
  const aq = ACADEMY_QUESTIONS.filter((q) => q.code === c.code).length;
  const status = ls.length === 0 ? 'missing' : ls.length >= 2 && exam >= 1 && aq >= 5 ? 'comprehensive' : 'partial';
  tally[status]++;
  const src = new Set(ls.flatMap((l) => l.sourceIds));
  const reviewed = [...src].filter((s) => lvl(s) === 'reviewed').length, accessed = [...src].filter((s) => lvl(s) === 'accessed').length;
  const cl = CLAIMS.filter((x) => ls.some((l) => l.id === x.lesson));
  const open = cl.filter((x) => x.status !== 'supported').length;
  const gaps: string[] = [];
  if (!ls.length) gaps.push('no lesson');
  else if (ls.length < 2) gaps.push('single lesson');
  if (!exam) gaps.push('no exam items');
  if (aq < 5) gaps.push(`${aq} lesson checks`);
  if (ls.length && !reviewed && !accessed) gaps.push('no opened source');
  if (open) gaps.push(`${open} cautious/unresolved claims`);
  const cc = c as unknown as { topic?: { ru: string }; title?: { ru: string } }; const topic = (cc.topic ?? cc.title)?.ru ?? '';
  rows.push(`| ${c.code} | ${topic} | ${ls.map((l) => l.id).join(', ') || '—'} | ${status} | ${exam} / ${aq} | ${reviewed} reviewed, ${accessed} opened; claims ${cl.length - open}✓ ${open}? | ${gaps.join('; ') || '—'} |`);
}
const n = SPEC.codes.length;
writeFileSync('SYLLABUS_COVERAGE.md', `# Syllabus coverage matrix (generated ${new Date().toISOString().slice(0, 10)} by scripts/syllabus.ts)

Source of the item list: the official specification (source \`spec2026\`, UZBMB, 30.10.2026), ${n} items in src/content/primary/spec.ts.
Academy lessons: ${ACADEMY.length}.

**Status method (mechanical, not an expert judgement):**
- *missing* — no academy lesson is tagged with the item;
- *partial* — tagged lessons exist but at least one is lacking: ≥ 2 lessons, ≥ 1 hand-written exam item, ≥ 5 lesson check questions;
- *comprehensive* — ≥ 2 lessons, ≥ 1 exam item and ≥ 5 lesson check questions for the item.
"Comprehensive" means the material exists in volume; it does not mean an expert confirmed depth or correctness.

**Totals:** comprehensive ${tally.comprehensive} / ${n} (${Math.round((100 * tally.comprehensive) / n)} %), partial ${tally.partial}, missing ${tally.missing}.

Columns: assessment = hand-written exam items / academy check+try questions. Sources = distinct sources cited by the tagged lessons by
verification level ("reviewed" = relevant sections read; "opened" = page opened; catalogue-only entries are not counted).
Claims = registered lesson claims (✓ supported by a reviewed source, ? cautious or unresolved) — registry started in v0.8.

| Item | Topic | Lessons | Status | Assessment | Sources / claims | Gaps |
|---|---|---|---|---|---|---|
${rows.join('\n')}
`);
console.log(tally, n);
