# Milliy A+ Primary — Test report (v0.9.1, 2026-12-13)

## v0.9.1 (actual runs)
| Check | Result |
|---|---|
| `tsc -b` + `vite build` (same as CI) | 0 errors, build OK |
| `vitest run --maxWorkers=3` | 18 files, **237 tests passed**, 0 skipped |
| Content validation | 215 lessons; the 14 new lessons meet the batch-8 strict standard |
| Near-duplicate audit | threshold unchanged (0.6); 0 collisions (10 new math items were rewritten as different tasks to pass) |
| Source/claim registry | 208 sources (94 reviewed / 75 accessed / 39 listed); 250 claims (174 supported / 76 cautious / 0 unresolved) |
| Syllabus coverage | 88 / 88 comprehensive, 0 partial, 0 missing |

Note on the test runner: with default parallelism on the build machine, 10 tests that dynamically import the whole content
graph exceeded the 5 s default timeout (each passes in about 2 s when run alone). The timeout was **not** raised; the suite
was run with 3 workers and passed in full. No physical iPhone or Android device was tested; see IPHONE_TEST_CHECKLIST.md.

# Earlier: v0.8.6, 2026-12-06

All results below are from actual runs. Automated checks are not an expert review by a qualified teacher.

## Automated (CI runs the same on every push)
| Check | Result |
|---|---|
| `tsc --noEmit` | 0 errors |
| `vitest run` | 16 files, **204 tests passed**, 0 skipped |
| `vite build` | OK; new guard fails the build if `sw.js` precaches a file missing from the output |
| Content validation (content.test.ts) | 201 lessons; batch-8 standard: all blocks, ≥3 examples with ≥2 steps, ≥5 checks, ≥1 table/formula/widget, ≥1 source |
| Near-duplicate audit | threshold unchanged (0.6); 0 collisions |
| Source/claim registry | 178 sources (68 reviewed / 71 accessed / 39 listed), 212 claims (150 / 58 cautious / 4 unresolved); levels consistent |
| Localization (l10n.test.ts) | 14 tests: script per language, ASCII apostrophe, equal options/answer letters, KaTeX parse, i18n keys |
| Progress compatibility (compat.test.ts) | 16 tests with a representative v0.7.5 backup: merge, import, IndexedDB/mirror, unfinished exam resume, round-trip |
| Syllabus coverage (scripts/syllabus.ts) | 88 items: 58 comprehensive, 30 partial, 0 missing (mechanical method) |

Each of the six v0.8 batches was verified alone in a clean git worktree (tsc, tests, build) before its push.

## Live site, in-app browser (viewport emulation, not a device)
- All 72 new lessons opened at 320 light, 375 dark, 390 dark, 430 light, 768 dark, 1280 light:
  no horizontal overflow, no KaTeX errors, no technical text (ids, undefined, NaN).
- All 23 new widgets exercised at 375×812 dark (buttons clicked, inputs/ranges/checkboxes changed): every widget
  reacts, no buttons under 40 px high, no overflow, no undefined/NaN.

## Offline / PWA
- **Bug found and fixed in v0.8.6:** `sw.js` precached a CSS-only JS stub (`katex.min-*.js`) that Vite deletes from the
  output. The 404 made `cache.addAll` fail, so the service worker never installed and offline mode did not work.
  The stub came from code added in v0.3, so offline mode had likely been broken since then.
- After the fix, on the live site in **headless Microsoft Edge** (DevTools protocol, fresh profile): service worker
  `activated`, controls the page, 70/70 files cached; v0.7.5 progress seeded into the localStorage mirror loaded
  (onboarded, stats kept); network switched to offline → reload of a math lesson rendered fully (40 formulas, widget
  present), course page opened offline.
- The in-app browser pane does not register service workers, so offline there could not be tested.

## Not tested
- No physical iPhone or Android device; iOS Safari service-worker behaviour not verified.
- Real-browser IndexedDB failure modes and the pagehide/visibilitychange save handlers (no automated test).
- Screen readers.
