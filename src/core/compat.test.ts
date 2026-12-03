// Progress-compatibility regression test (QA, v0.8).
// A representative v0.7.5 user backup (fixtures/state_v075.json, export-envelope format) is loaded into the
// current code through every entry point the app has: importJSON (backup file), initStore from IndexedDB,
// initStore from the localStorage mirror. Every record must survive unchanged and stay usable by the
// current content (lesson / question / glossary / scenario ids still resolve, the unfinished exam resumes
// and finishes, stats compute). The store is browser-only, so the browser APIs it touches
// (window timers + events, document listeners, localStorage, IndexedDB) are replaced by small in-memory fakes.
import { readFileSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { State } from './store';

const KEY = 'milliy-aplus-primary/state';
const ENVELOPE = JSON.parse(readFileSync(new URL('./fixtures/state_v075.json', import.meta.url), 'utf8')) as { app: string; exportedAt: string; state: State };
const FIX = ENVELOPE.state;
const clone = <T>(x: T): T => JSON.parse(JSON.stringify(x)) as T;

/* ---------------- browser fakes ---------------- */

class MemoryStorage {
  m = new Map<string, string>();
  getItem(k: string) { return this.m.has(k) ? this.m.get(k)! : null; }
  setItem(k: string, v: string) { this.m.set(k, String(v)); }
  removeItem(k: string) { this.m.delete(k); }
  clear() { this.m.clear(); }
}

/** Minimal IndexedDB: one database with one object store, async callbacks like the real API. */
function fakeIndexedDB(kv: Map<string, unknown>) {
  const store = {
    get(k: string) {
      const r: { result?: unknown; onsuccess?: () => void; onerror?: () => void } = {};
      queueMicrotask(() => { r.result = kv.has(k) ? structuredClone(kv.get(k)) : undefined; r.onsuccess?.(); });
      return r;
    },
    put(v: unknown, k: string) { kv.set(k, structuredClone(v)); },
  };
  let created = false;
  const db = { createObjectStore: () => { created = true; return store; }, transaction: () => ({ objectStore: () => store }) };
  return {
    open() {
      const req: { result?: unknown; onupgradeneeded?: () => void; onsuccess?: () => void; onerror?: () => void } = {};
      queueMicrotask(() => {
        req.result = db;
        if (!created && !kv.size) req.onupgradeneeded?.();
        req.onsuccess?.();
      });
      return req;
    },
  };
}

let ls: MemoryStorage;
let idbData: Map<string, unknown>;

beforeEach(() => {
  vi.resetModules();
  ls = new MemoryStorage();
  idbData = new Map();
  const win = Object.assign(new EventTarget(), {
    setTimeout: globalThis.setTimeout.bind(globalThis),
    clearTimeout: globalThis.clearTimeout.bind(globalThis),
    scrollTo: () => {},
  });
  vi.stubGlobal('window', win);
  vi.stubGlobal('document', { visibilityState: 'visible', addEventListener: () => {} });
  vi.stubGlobal('localStorage', ls);
  vi.stubGlobal('indexedDB', fakeIndexedDB(idbData));
});
afterEach(() => { vi.unstubAllGlobals(); });

/** Fresh store + app logic modules (module-level state is reset for every test). */
async function fresh() {
  const store = await import('./store');
  const logic = await import('../ui/logic');
  return { store, logic };
}

/** Every record of the fixture must be present, unchanged, in the loaded state. */
function expectIntact(s: State, fix: State = FIX) {
  for (const k of Object.keys(fix) as (keyof State)[]) expect(s[k], `state.${k}`).toEqual(fix[k]);
}

/* ---------------- fixture sanity ---------------- */

describe('v0.7.5 fixture', () => {
  it('uses only fields that exist in the current State type', async () => {
    const { store } = await fresh();
    const optional: (keyof State)[] = ['activeExam', 'lastNotified', 'program', 'lastBackup', 'seenMissed'];
    const known = new Set<string>([...Object.keys(store.initialState()), ...optional]);
    expect(Object.keys(FIX).filter((k) => !known.has(k))).toEqual([]);
    // and covers every top-level field the store has
    expect([...known].filter((k) => !(k in FIX))).toEqual([]);
    expect(Object.keys(FIX.settings).sort()).toEqual(Object.keys(store.initialState().settings).sort());
    expect(Object.keys(store.initialState().profile).filter((k) => !(k in FIX.profile))).toEqual([]);
  });
});

/* ---------------- loading paths ---------------- */

describe('loading v0.7.5 progress', () => {
  it('merge() keeps every record (no reset of user progress)', async () => {
    const { store } = await fresh();
    expectIntact(store.merge(store.initialState(), clone(FIX)));
  });

  it('importJSON(v0.7.5 backup) restores everything and keeps a safety copy of the previous state', async () => {
    const { store } = await fresh();
    const before = clone(store.getState());
    expect(store.importJSON(JSON.stringify(ENVELOPE))).toBe(true);
    expectIntact(store.getState());
    expect(JSON.parse(ls.getItem(KEY + '/before-import')!)).toEqual(before);
    await store.flush();
    // persisted to both IndexedDB and the localStorage mirror
    expect(idbData.get(KEY)).toEqual(store.getState());
    expect(JSON.parse(ls.getItem(KEY)!)).toEqual(store.getState());
  });

  it('initStore() loads progress saved in IndexedDB', async () => {
    idbData.set(KEY, clone(FIX));
    const { store } = await fresh();
    await store.initStore();
    expect(store.isReady()).toBe(true);
    expectIntact(store.getState());
  });

  it('initStore() falls back to the localStorage mirror when IndexedDB is empty or unavailable', async () => {
    ls.setItem(KEY, JSON.stringify(FIX));
    const { store } = await fresh();
    await store.initStore();
    expectIntact(store.getState());

    vi.resetModules();
    vi.stubGlobal('indexedDB', undefined);
    const again = await import('./store');
    await again.initStore();
    expectIntact(again.getState());
  });

  it('initStore() prefers the copy with more recorded work when IndexedDB and the mirror diverge', async () => {
    const stale = { ...clone(FIX), answerLog: FIX.answerLog.slice(0, 2), attempts: [], xp: 10 };
    idbData.set(KEY, stale);
    ls.setItem(KEY, JSON.stringify(FIX));
    const { store } = await fresh();
    await store.initStore();
    expectIntact(store.getState());

    // reverse: a near-empty IndexedDB copy must not wipe the full mirror either
    vi.resetModules();
    idbData.clear();
    const s2 = await import('./store');
    idbData.set(KEY, s2.initialState());
    await s2.initStore();
    expectIntact(s2.getState());
  });

  it('rejected backups (other app, unknown version, broken JSON) leave current progress untouched', async () => {
    const { store } = await fresh();
    expect(store.importJSON(JSON.stringify(ENVELOPE))).toBe(true);
    const snap = clone(store.getState());
    expect(store.importJSON(JSON.stringify({ ...ENVELOPE, app: 'other-app' }))).toBe(false);
    expect(store.importJSON(JSON.stringify({ ...ENVELOPE, state: { ...FIX, v: 2 } }))).toBe(false);
    expect(store.importJSON('{"app":"milliy-aplus-primary","state":')).toBe(false);
    expect(store.importJSON('')).toBe(false);
    expect(store.getState()).toEqual(snap);
  });
});

/* ---------------- records stay usable ---------------- */

describe('v0.7.5 records stay usable with current content', () => {
  it('academy records (done and partial) resolve to ACADEMY lessons', async () => {
    const { academyLesson, courseOf } = await import('../content/primary');
    const ids = Object.keys(FIX.academy);
    for (const id of ids) {
      const l = academyLesson(id);
      expect(l, `academy lesson ${id}`).toBeDefined();
      expect(courseOf(l!)).toBeDefined();
    }
    expect(ids.filter((id) => FIX.academy[id].done).length).toBeGreaterThan(0);
    expect(ids.filter((id) => !FIX.academy[id].done && FIX.academy[id].best > 0).length).toBeGreaterThan(0);
  });

  it('classic lessons, stars, scenarios, favorites, checkpoints and achievements resolve', async () => {
    const { LESSONS, SCENARIOS, GLOSSARY } = await import('../content/primary');
    const { LEVELS } = await import('../ui/logic');
    const { ACHIEVEMENTS } = await import('./gamification');
    const lessonIds = new Set(LESSONS.map((l) => l.id));
    for (const id of [...Object.keys(FIX.lessonsDone), ...Object.keys(FIX.stars)]) expect(lessonIds.has(id), id).toBe(true);
    for (const id of Object.keys(FIX.simBest)) expect(SCENARIOS.some((s) => s.id === id), id).toBe(true);
    for (const id of FIX.favorites) expect(GLOSSARY.some((g) => g.id === id), id).toBe(true);
    for (const lv of Object.keys(FIX.checkpoints)) expect(LEVELS).toContain(lv);
    for (const a of FIX.achievements) expect(ACHIEVEMENTS.some((x) => x.id === a), a).toBe(true);
  });

  it('question ids in mistakes, review cards, reviews, reports and attempts resolve (incl. generated items)', async () => {
    const { logic } = await fresh();
    const { SPEC } = await import('../content/primary');
    const codes = new Set(SPEC.codes.map((c) => c.code));
    const qids = [
      ...Object.keys(FIX.mistakes),
      ...Object.keys(FIX.srs).filter((k) => k.startsWith('q:')).map((k) => k.slice(2)),
      ...Object.keys(FIX.reviews),
      ...FIX.reports.flatMap((r) => (r.qid ? [r.qid] : [])),
      ...FIX.attempts.flatMap((a) => a.qids),
      ...FIX.activeExam!.qids,
    ];
    for (const id of qids) expect(logic.getQ(id), id).toBeDefined();
    for (const m of Object.values(FIX.mistakes)) expect(logic.getQ(m.qid)!.code).toBe(m.code);
    for (const k of Object.keys(FIX.srs).filter((k) => k.startsWith('c:'))) expect(codes.has(k.slice(2)), k).toBe(true);
    for (const c of Object.keys(FIX.stats)) expect(codes.has(c), c).toBe(true);
  });

  it('saved exam reports still match a re-grading of the saved answers', async () => {
    const { logic } = await fresh();
    const { buildReport } = await import('./engine');
    for (const a of FIX.attempts) {
      const qs = a.qids.map((id) => logic.getQ(id)!);
      expect(buildReport(qs, a.answers, a.lang), a.id).toEqual(a.report);
    }
  });

  it('the unfinished exam resumes and can be finished without losing other progress', async () => {
    const { store, logic } = await fresh();
    store.importJSON(JSON.stringify(ENVELOPE));
    const a = store.getState().activeExam!;
    expect(a).toBeDefined();
    const qs = a.qids.map((id) => logic.getQ(id));
    expect(qs.every(Boolean)).toBe(true);
    expect(a.current).toBeLessThan(qs.length);
    for (const id of Object.keys(a.answers)) expect(a.qids).toContain(id);
    for (const id of a.flags) expect(a.qids).toContain(id);
    const { taskCount } = await import('./engine');
    expect(qs.reduce((n, q) => n + taskCount(q!), 0)).toBe(90);

    const id = logic.finishExam();
    expect(id).toBe(a.id);
    const s = store.getState();
    expect(s.activeExam).toBeUndefined();
    expect(s.attempts.map((x) => x.id)).toEqual([...FIX.attempts.map((x) => x.id), a.id]);
    const done = s.attempts[s.attempts.length - 1];
    expect(done.report!.total).toBe(90);
    expect(done.report!.correct).toBeGreaterThan(0);
    // earlier records untouched
    expect(s.attempts.slice(0, FIX.attempts.length)).toEqual(FIX.attempts);
    for (const k of ['academy', 'lessonsDone', 'stars', 'favorites', 'simBest', 'checkpoints', 'quizzes', 'reports', 'reviews', 'settings', 'profile', 'program'] as const) {
      expect(s[k], k).toEqual(FIX[k]);
    }
    expect(s.xp).toBeGreaterThanOrEqual(FIX.xp);
    for (const ach of FIX.achievements) expect(s.achievements).toContain(ach);
  });

  it('stats, streak, plan, review queue and achievements compute from v0.7.5 data', async () => {
    const { store, logic } = await fresh();
    const { SPEC } = await import('../content/primary');
    const eng = await import('./engine');
    const gam = await import('./gamification');
    store.importJSON(JSON.stringify(ENVELOPE));
    const s = store.getState();
    const r = eng.readiness(SPEC, s.stats);
    expect(r.value).toBeGreaterThan(0);
    expect(r.coverage).toBeGreaterThan(0);
    expect(eng.streak(s.activeDays, '2026-11-24')).toBe(5);
    expect(gam.xpLevel(s.xp).level).toBeGreaterThan(1);
    expect(gam.newAchievements(s, '2026-11-24')).not.toContain('first'); // already earned, not re-awarded
    expect(eng.programStatus(s.program!, '2026-11-24', s.activeDays)).toBeTruthy();
    expect(logic.dueCount()).toBeGreaterThan(0);
    expect(logic.dueReview().length).toBeGreaterThan(0);
    expect(logic.todayPlan().length).toBeGreaterThan(0);
    expect(logic.sectionAccuracy()[1]).toBeGreaterThan(0);
  });
});

/* ---------------- export / import ---------------- */

describe('export → import round trip', () => {
  it('exportJSON of v0.7.5 progress re-imports to an identical state', async () => {
    const { store } = await fresh();
    store.importJSON(JSON.stringify(ENVELOPE));
    const text = store.exportJSON();
    const env = JSON.parse(text);
    expect(env.app).toBe('milliy-aplus-primary');
    expect(typeof env.exportedAt).toBe('string');
    expectIntact(env.state, { ...FIX, lastBackup: env.state.lastBackup });
    expect(env.state.lastBackup).toBe(store.today());

    vi.resetModules();
    const other = await import('./store');
    expect(other.importJSON(text)).toBe(true);
    expect(other.getState()).toEqual(env.state);
    // a second export is byte-identical apart from the timestamp
    const again = JSON.parse(other.exportJSON());
    expect(again.state).toEqual(env.state);
  });
});

/* ---------------- forward / backward tolerance ---------------- */

describe('unknown, extra and missing fields', () => {
  it('extra fields at every level do not crash and do not disturb known records', async () => {
    const { store, logic } = await fresh();
    const st = clone(FIX) as State & Record<string, unknown>;
    const weird = {
      ...ENVELOPE, schema: 99, device: { os: 'iOS' },
      state: {
        ...st,
        futureFeature: { enabled: true, list: [1, 2, 3] },
        settings: { ...st.settings, newToggle: true },
        profile: { ...st.profile, nickname: 'x' },
        academy: { ...st.academy, 'math-place-value': { ...st.academy['math-place-value'], tries: 4 } },
        attempts: st.attempts.map((a) => ({ ...a, device: 'phone' })),
        activeExam: { ...st.activeExam!, pausedAt: 123 },
        mistakes: { ...st.mistakes, 'no-such-question': { qid: 'no-such-question', code: '1.1.1', count: 1, last: '2026-11-20', resolved: false } },
        srs: { ...st.srs, 'q:no-such-question': { key: 'q:no-such-question', box: 0, due: '2026-11-20', streak: 0, lapses: 1, lastSeen: '2026-11-20' } },
      },
    };
    expect(store.importJSON(JSON.stringify(weird))).toBe(true);
    const s = store.getState() as State & Record<string, unknown>;
    expect(s.futureFeature).toEqual({ enabled: true, list: [1, 2, 3] }); // carried forward, not dropped
    for (const k of ['lessonsDone', 'favorites', 'stars', 'checkpoints', 'quizzes', 'stats', 'answerLog', 'activeDays', 'reports', 'reviews'] as const) expect(s[k], k).toEqual(FIX[k]);
    expect(s.academy['math-place-value'].best).toBe(80);
    // app logic copes with a removed / unknown question id
    expect(() => logic.dueReview()).not.toThrow();
    expect(() => logic.todayPlan()).not.toThrow();
    expect(logic.finishExam()).toBe(FIX.activeExam!.id);
  });

  it('a partial older backup gets defaults for missing fields and keeps what it has', async () => {
    const { store, logic } = await fresh();
    const partial: Partial<State> = { v: 1, xp: 300, academy: clone(FIX.academy), favorites: ['smart'], settings: { uiLang: 'ru' } as State['settings'] };
    expect(store.importJSON(JSON.stringify({ app: 'milliy-aplus-primary', state: partial }))).toBe(true);
    const s = store.getState();
    expect(s.academy).toEqual(FIX.academy);
    expect(s.xp).toBe(300);
    expect(s.settings.uiLang).toBe('ru');
    expect(s.settings.theme).toBe('system');
    expect(s.profile.prep).toBe('standard');
    for (const k of ['stats', 'srs', 'mistakes', 'quizzes', 'stars', 'checkpoints', 'reviews', 'simBest', 'dailyDone', 'lessonsDone'] as const) expect(s[k], k).toEqual({});
    for (const k of ['answerLog', 'activeDays', 'achievements', 'attempts', 'reports'] as const) expect(s[k], k).toEqual([]);
    expect(() => logic.todayPlan()).not.toThrow();
  });
});
