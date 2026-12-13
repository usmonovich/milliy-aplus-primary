# Known limitations (2026-11-25, v0.2)

## Content volume (targets of the full version in brackets)
- Complete mock exams: **2 of 50** per exam language (uz, ru). Not-ready variants are not shown.
- Practice: 63 hand-written items + unlimited computed math items (target ≥ 2000). 40 of 88 codes have no hand-written practice item yet.
- Lessons: 17, one per specification block (target ~150 micro-lessons, one or more per code).
- Teacher Simulator: 8 scenarios (target ≥ 100). The new interactive layer (class mood, reactions, debrief) works for all of them;
  scenario-specific student reactions are not written yet — generic reactions by decision quality are used.
- Reference cards: 24 (target ≥ 300). Diagnostic: 15 items.

## Verification
- All items are `auto_checked` only. **No subject-matter expert has reviewed them.** See CONTENT_AUDIT.md.
- Recommended textbooks were catalogued but their full texts were not read.
- Competitor products named in the brief could not be found publicly under those names (COMPETITOR_ANALYSIS.md).

## Scoring
- Correct answers / 90, percentages, per-section/type/code results and an internal readiness index. Never an official Rasch score or certificate level.

## Platform
- No server: progress lives on the device (IndexedDB, mirrored to localStorage). Use Settings → Backup (share sheet → Files/iCloud on iPhone).
- Background push notifications are not possible without a server.
- Haptics: Android via Vibration API; iPhone only on iOS 18+ (system switch tick); elsewhere none.
- iPhone behaviour was tested in a 375×812 Chromium emulation, **not on a real iPhone/Safari**. Safari-specific fixes are in place
  (16 px inputs, no double-tap zoom, keyboard-aware tab bar, save on background, update check on return) but unverified on device.

## Not implemented yet
- Accounts, sync, payments (out of scope for the free test version). AI features (interfaces only).
- Playwright/WebKit E2E in CI.

## v0.8 (2026-12-06)
- No content is expert-reviewed by a qualified teacher. Source checks and automated audits are not an expert review.
- Unresolved claims (not taught as fact): official per-grade reading-speed norms; stress «щавЕль» not confirmed in a read source
  (old lesson ru2 still lists it as the norm); no in-force document found with assessment rules for grades 1–4 (lessons give
  no point splits); size of teacher-burnout effect on pupils. 58 further claims are taught with cautious wording.
- Several Russian rules (н- after prepositions, no comma before a single «и») rest on the 1956 Rules and standard practice;
  gramota.ru and Rosenthal could not be read (rate limit / scans).
- Some sources are Wikipedia articles (marked as such, sections recorded); stronger primary sources are preferred later.
- Exam format/date: the app defers to UZBMB announcements; reports of a move to paper are from news sites.
- Syllabus coverage is a mechanical measure (lessons, exam items, checks per item), not a judgement of depth.
- Mock variants: 3 per exam language since v0.9.0 (target 50). Variant 3 is original, auto-checked content, not reviewed by a teacher.
- Browser checks used viewport emulation in the in-app browser; no physical iPhone/Android test was performed.
  Manual steps for a real iPhone (install, offline, progress, backup): IPHONE_TEST_CHECKLIST.md.
- Syllabus coverage 88/88 (v0.9.1) is a count of lessons, exam items and checks, not a judgement of depth or expert quality.
- Offline mode (fixed in v0.8.6) was verified in headless Microsoft Edge only; iOS Safari service-worker behaviour is not verified.
- Progress compatibility is tested in Node with an in-memory IndexedDB; real-browser IndexedDB and the pagehide/visibility
  save handlers are not covered by automated tests.
