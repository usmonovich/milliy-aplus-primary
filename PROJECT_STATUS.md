# Milliy A+ Primary — Project status (2026-12-13, v0.9.1)

## New in v0.9.1
- **Syllabus coverage 88 / 88 comprehensive** (was 61 after v0.9.0; partial 0, missing 0 — mechanical measure, see SYLLABUS_COVERAGE.md).
  14 second lessons for items that had one lesson: mathematics 9 (counting and Roman numerals, mental strategies, lines and circle,
  nets and surface, Venn and knights/knaves, trees and graphs, tables and working backwards, pigeonhole and weighing, sequences) and
  pedagogy 5 (interactive methods in cases, digital hygiene with families, emergency drills, values through clubs, rubric data for
  diagnosis and tiered support). Total **215 lessons**. Every new math answer is re-solved independently in math6.test.ts.
- The 4 open source questions are closed (claims: 0 unresolved). Reading lessons no longer state per-grade reading-speed norms;
  grade 1–4 assessment rests on regulation VM 140 band 33¹ without inventing a point scale.
- IPHONE_TEST_CHECKLIST.md: manual steps for home-screen install, offline mode and progress persistence. **No physical iPhone was tested.**
- All content is automatically checked only; none of it is reviewed by a qualified teacher.


## New in v0.9
- v0.9.0: **mock variant 3** for both exam languages (109 new original items: Uzbek section 1 — 28, Russian section 1 — 28,
  mathematics — 23, pedagogy and psychology — 30; computational slots come from the verified generators). Answer letters balanced
  (exams keep the official option order). Every math answer is re-solved independently in content.test.ts; variants never share an
  item; the test now requires ≥ 3 complete variants per language.
- Syllabus coverage: the 7 computational items now count the computed exam items that fill their slots in every variant (method
  note in SYLLABUS_COVERAGE.md); comprehensive 61 / 88, partial 27, missing 0.

## New in v0.8
- 72 lessons (12 per course) → **201 lessons**: Russian 33, Uzbek 33, math 40, reading 31, pedagogy 33, psychology 31.
  Published as v0.8.0 Russian, v0.8.1 pedagogy, v0.8.2 Uzbek, v0.8.3 psychology, v0.8.4 reading, v0.8.5 math + docs; each
  course verified alone in a clean worktree (tsc, full test suite, production build) before its push.
- Batch content: 227 worked examples (each ≥ 2 steps), 72 «try» tasks, 388 assessment questions (every option explained),
  63 tables, 16 formulas, 23 new interactive widgets (decimal grid, percent bar, proportionality graph, work-rate model,
  Euler-path graph, jugs; -тся/-ться, stress, complex-sentence commas; Uzbek sorters for -ga, tenses, compound sentences;
  infographic axis, event sequence, relevance, figures of speech; test blueprint, hinge question, UDL barriers;
  retrieval sort, cognitive-load check, executive-function sort, I-message builder).
- Before authoring, every course did an overlap audit (new / deeper / substitute); substitutions are listed in CURRICULUM.md.
- Syllabus coverage (SYLLABUS_COVERAGE.md, mechanical method): comprehensive 58 / 88, partial 30, missing 0 (was 40 / 44 / 4).
- Source verification: levels listed / accessed / reviewed (+ exact sections) and a claim registry (212 claims: 150 supported
  by a reviewed source, 58 cautious, 4 unresolved). See CONTENT_SOURCES.md.
- Corrections of earlier content found by source checks: Uzbek -ga after g/g' (1995 rules §37.3: bargga, tog'ga) in 6 places
  incl. a practice answer key; j = two sounds and the s'h apostrophe; Russian «стелить» note per § 44; evidence notes on
  adaptation timelines, lesson work-capacity phases, Davydov; Uzbek geometry terms (kuboid, cm, full angle).
- Exam card: format and date now point to the official UZBMB announcement (reports of a move to paper, 5–6 Dec 2026, are
  from news sites). Specification unchanged since 30.10.2026 (EXAM_SPECIFICATION.md).
- v0.8.6 offline fix: sw.js precached a CSS-only JS stub chunk that Vite deletes from the output (katex.min-*.js → 404), so
  `cache.addAll` and the whole service-worker install failed and offline mode did not work. The precache list is now built
  after Vite's CSS step, and the build fails if any precached file is missing (vite.config.ts).
- QA: progress-compatibility regression test with a representative v0.7.5 backup; localization validation; tests 204.

## New in v0.7
- 60 lessons, 10 per course, chosen by the official exam topics that had no lessons yet; written by six parallel course
  authors in separate files, each course verified alone in a clean copy of the repo and published as its own release:
  v0.7.0 Russian, v0.7.1 pedagogy, v0.7.2 psychology, v0.7.3 Uzbek, v0.7.4 math, v0.7.5 reading.
- Batch content: 190 worked examples, 342 check questions + 60 «try» tasks, 71 tables, 26 interactive widgets
  (angle, possibility tree, box volume, rubric scorer, sociometric matrix, work-capacity curve, sound schemes, plot
  mountain, charts, reading speed, etc.).
- New modules: lexis (uz, ru), spelling (uz, ru), syntax (uz, ru), literacy method (uz, ru), literary work and reading skill,
  informational text and charts, logic and non-standard problems, educational technologies, upbringing and cooperation,
  personality and psychological safety, learning difficulties.
- Sources: 108 in the catalog, 69 of them actually read (65 new in v0.7, each with url and check date). Facts that could
  not be confirmed in a read source are worded cautiously or left out; see CURRICULUM.md.
- Audit: 99 tests. Per-course test files re-solve every computed/countable answer (combinatorics by enumeration,
  pigeonhole by exhaustive search, Euler for solids, chart sums, reading speed, sociometry counts, sound/syllable counts,
  rubric totals) and check uz/ru script separation. The near-duplicate audit is faster (same rule, all collisions listed).
- Academy total: 129 lessons. Continuation point: CURRICULUM.md.

## New in v0.6
- v0.6.0: 12 lessons — reading (characters; author's position, fact/opinion; literary vs informational; PIRLS basics)
  and math (equations; unknown components; divisibility; divisibility tests; comparing fractions; operations with
  fractions; time; motion). 13 older lessons upgraded to ≥ 3 examples, a «try» task and ≥ 5 checks.
- Audit: stricter lesson standard, semantic-duplicate check (same code + same numbers), independent re-solve of the new
  numeric answers (57 tests).
- v0.6.1: 12 language lessons — Russian (animate, gender, number, cases, declension, adjective) and Uzbek (ot
  kategoriyalari, egalik, kelishik, sifat, son, fe'l), written separately in each language; all sequential with prerequisites.
- v0.6.2: 12 lessons — pedagogy (teaching methods; verbal; visual; practical; problem-based; differentiated) and
  psychology (thinking; perception; imagination; motivation; emotions; individual differences). Two new modules.
- Batch total (v0.6.0–0.6.2): 36 lessons, 183 check questions + 36 «try» tasks, 116 worked examples.
- Academy total: 69 lessons. Continuation point: CURRICULUM.md.

## New in v0.5
- 4 reading-literacy lessons with original texts and evidence-based answers; 21 new check questions.
- Audit extended: lesson structure, per-option explanations, prerequisite integrity (54 tests).
- Academy total: 33 lessons. Continuation point: CURRICULUM.md.


## New in v0.4
- 20 new full lessons (math 8, pedagogy 4, psychology 2, Russian 3, Uzbek 3), 100 new check questions with per-option explanations.
- Lessons carry internal stages (Foundation → A+) and prerequisites; courses list lessons in study order.
- Module check after each module and a final course test.
- Academy total: 29 lessons. Continuation point: CURRICULUM.md → «Continuation point».


## New in v0.3
- Interface cleaned: no internal codes, item ids, task-type codes, test counts, tariff/AI notes or developer status cards;
  long hints shortened. Reliability notes kept in one line (Settings) and in the exam report.
- Academy: courses → modules → full lessons in a new block format (definition, rule, KaTeX formulas, worked examples,
  exceptions, mistakes, interactive demos, "try it", teaching method, summary, mastery check ≥ 80 % with retry).
- First 9 full lessons (see CURRICULUM.md); interactive area grid.
- Wrong-answer feedback: why the chosen option is wrong, rule to remember, step-by-step solution, how to avoid, link to lesson.
- Tests: 51/51.


**Live test version:** https://usmonovich.github.io/milliy-aplus-primary/
**Repository:** https://github.com/usmonovich/milliy-aplus-primary (every push to `main` → tests → build → GitHub Pages)

## New in v0.2
- Learning: preparation modes (balanced / B+ / A+) that change item selection and daily plan weights; weak-topic sets (12 items);
  checkpoint exam at the end of every roadmap level; daily quiz (same 10 items for the day, all 3 sections).
- Intensive programs 7/14/30/60/90 days in 4 phases (foundation → practice → mock exams → final review); progress counts studied days,
  and after missed days the plan is rebuilt so mock exams and final review still happen; "welcome back" plan with more review.
- Exams: mock **variant 2** (uz and ru); section exams rotate through ready variants; comparison with the previous attempt
  (overall, per section, improved/regressed codes); interactive trend chart and side-by-side comparison in Statistics.
- Teacher Simulator: class mood (6 students), engagement/understanding meters, class reaction to each decision,
  collapsible analysis of the other options, debrief with the better choice for each step, stars.
- Feedback: "Report an error" (category, item id, app version, device) → copy / share / file; link under every explanation.
  Expert review mode with per-item marks exported as JSON.
- Data safety: IndexedDB + localStorage mirror, save on app switch/close, storage persistence request, backup through the share
  sheet (iPhone: Files/iCloud), restore with a safety copy, backup-age warning.
- UI: launch animation, logo, screen transitions, roadmap path with stars, celebration with confetti and stars, haptics (where supported).
- iPhone: inputs ≥ 16 px (no zoom), no double-tap zoom, tab bar hidden while the keyboard is open, update check when the app returns.
- Fixed: generated matching items were de-duplicated by their shared instruction, which blocked any second variant.

## Tests
- Current (v0.8.6): `npm test` 204/204, tsc, build; mobile widths, widget interaction and offline results — see TEST_REPORT.md.

## Content counts
- Hand-written items: 281 (exam 218: variants 1–2 × [s1 uz 28, s1 ru 28, s2 23, s3 30]; practice 63) + computed items.
- Complete mock variants: **2 of 50** per exam language.
- Lessons 17, scenarios 8, glossary 24, sources 43 (4 read). All items `auto_checked`, none expert-reviewed.

## Next steps
1. Variants 3–6 (batch of 5 → next publish), practice items for the 40 codes without any.
2. Micro-lessons per code; scenario-specific student reactions; more scenarios; glossary toward 300 cards.
3. Real-device iPhone check; WebKit E2E in CI.
See KNOWN_LIMITATIONS.md, CONTENT_AUDIT.md, COMPETITOR_ANALYSIS.md.
