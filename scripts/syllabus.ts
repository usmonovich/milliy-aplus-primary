// Generates SYLLABUS_COVERAGE.md: one row per official specification item (spec.ts) with related academy lessons,
// assessment items, a mechanical coverage status, source-verification status and gaps. Run: npx tsx scripts/syllabus.ts
import { writeFileSync } from 'node:fs';
import { SPEC, HAND_WRITTEN, BANK, SOURCES } from '../src/content/primary';
import { ACADEMY, ACADEMY_QUESTIONS } from '../src/content/primary/academy';
import { CLAIMS } from '../src/content/primary/academy/claims';

const lvl = (id: string) => { const s = SOURCES.find((x) => x.id === id); return !s ? 'none' : s.level ?? (s.accessed ? 'accessed' : 'listed'); };
const rows: string[] = []; const tally = { missing: 0, partial: 0, comprehensive: 0 };
for (const c of SPEC.codes) {
  const ls = ACADEMY.filter((l) => l.codes.includes(c.code));
  const hand = HAND_WRITTEN.filter((q) => q.code === c.code && q.pool === 'exam').length;
  // computed items (generators.ts) fill the computational slots of every mock variant; each re-verifies its own answer
  // a Y-2 group (2.2.8–2.2.10) is one matching item stored under its first code; each of its stems tests one code of the group
  const group = c.groupId ? SPEC.codes.filter((x) => x.groupId === c.groupId).map((x) => x.code) : [c.code];
  const gen = BANK.filter((q) => group.includes(q.code) && q.pool === 'exam' && q.id.startsWith('gen-')).length;
  const exam = hand + gen;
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
  rows.push(`| ${c.code} | ${topic} | ${ls.map((l) => l.id).join(', ') || '—'} | ${status} | ${hand}${gen ? ` + ${gen} computed` : ''} / ${aq} | ${reviewed} reviewed, ${accessed} opened; claims ${cl.length - open}✓ ${open}? | ${gaps.join('; ') || '—'} |`);
}
const n = SPEC.codes.length;
writeFileSync('SYLLABUS_COVERAGE.md', `# Syllabus coverage matrix (generated ${new Date().toISOString().slice(0, 10)} by scripts/syllabus.ts)

Source of the item list: the official specification (source \`spec2026\`, UZBMB, 30.10.2026), ${n} items in src/content/primary/spec.ts.
Academy lessons: ${ACADEMY.length}.

**Status method (mechanical, not an expert judgement):**
- *missing* — no academy lesson is tagged with the item;
- *partial* — tagged lessons exist but at least one is lacking: ≥ 2 lessons, ≥ 1 exam item, ≥ 5 lesson check questions;
- *comprehensive* — ≥ 2 lessons, ≥ 1 exam item and ≥ 5 lesson check questions for the item.

Exam items = hand-written mock-exam items plus, for the 7 computational items (2.2.6–2.2.10, 2.3.4, 2.3.8), computed items from
generators.ts that fill these slots in every mock variant (each generator re-verifies its own answer). The matching group 2.2.8–2.2.10 is one item per variant whose three stems test the three codes,
so each code of the group counts that item. Until v0.8 only hand-written
items were counted, so these 7 items were reported as "no exam items" although every mock variant contained them.
"Comprehensive" means the material exists in volume; it does not mean an expert confirmed depth or correctness.

**Totals:** comprehensive ${tally.comprehensive} / ${n} (${Math.round((100 * tally.comprehensive) / n)} %), partial ${tally.partial}, missing ${tally.missing}.

Columns: assessment = hand-written exam items (+ computed exam items) / academy check+try questions. Sources = distinct sources cited by the tagged lessons by
verification level ("reviewed" = relevant sections read; "opened" = page opened; catalogue-only entries are not counted).
Claims = registered lesson claims (✓ supported by a reviewed source, ? cautious or unresolved) — registry started in v0.8.

| Item | Topic | Lessons | Status | Assessment | Sources / claims | Gaps |
|---|---|---|---|---|---|---|
${rows.join('\n')}
`);
console.log(tally, n);
