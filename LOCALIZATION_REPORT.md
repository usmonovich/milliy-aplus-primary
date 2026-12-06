# Localization report (v0.8, 2026-12-06)

Automated by `src/content/primary/l10n.test.ts` (runs in CI with every deploy) over all academy lessons, questions and UI keys.

Rules checked:
- No empty uz/ru strings (exception: empty table corner cells).
- Shared courses (math, reading, pedagogy, psychology): Uzbek text contains no Cyrillic; Russian text with words contains Cyrillic
  and no Uzbek-only markers. Russian course: no Uzbek markers. Uzbek course: no Cyrillic.
- Each question: options A, B, C…, no duplicates per language, the answer is a real option, the letters cited in explanations
  and numeric answers are identical in uz and ru; the question language matches its course.
- KaTeX: balanced `$` delimiters and every formula parses (throwOnError).
- UI dictionary (i18n.ts): both languages filled, correct script, equal `{placeholders}` and option counts.
- Uzbek apostrophe standard: ASCII `'` in o' g' (≈ 11 750 × o', 2 270 × g'); tutuq belgisi ʼ where required.
- Per-course tests of batch 8 additionally check uz/ru equivalence of options, answer letters and numbers in stems.

Known exceptions in older content (allowlisted, reported, not failing): Russian strings without Cyrillic that are formulas or
abbreviations ("M — measurable.", "Smax"); IPA-style [o‘]/[g‘] in three strings of uz-tovush-harf; product names in UI (appName, XP).
Language courses are independent curricula (Russian written in Russian, Uzbek in Uzbek); they are not translations.
Widget labels are localized through the `lang` prop; interface-only check in the browser at 375 px in both languages.
