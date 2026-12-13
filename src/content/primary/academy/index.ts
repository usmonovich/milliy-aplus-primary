// Academy content package: courses, modules, full lessons and their questions.
import type { Course, Locale, Question, RichLesson } from '../../../core/types';
import { COURSES, MODULES } from './courses';
import { MATH_LESSONS } from './math';
import { SHARED_LESSONS } from './shared';
import { RU_LESSONS } from './ru';
import { UZ_LESSONS } from './uz';
import { MATH2_LESSONS } from './math2';
import { PED2_LESSONS } from './ped2';
import { RU2_LESSONS } from './ru2';
import { UZ2_LESSONS } from './uz2';
import { READ2_LESSONS } from './read2';
import { READ3_LESSONS } from './read3';
import { MATH3_LESSONS } from './math3';
import { RU3_LESSONS } from './ru3';
import { UZ3_LESSONS } from './uz3';
import { PED3_LESSONS } from './ped3';
import { PSY3_LESSONS } from './psy3';
import { READ4_LESSONS } from './read4';
import { MATH4_LESSONS } from './math4';
import { RU4_LESSONS } from './ru4';
import { UZ4_LESSONS } from './uz4';
import { PED4_LESSONS } from './ped4';
import { PSY4_LESSONS } from './psy4';
import { READ5_LESSONS } from './read5';
import { MATH5_LESSONS } from './math5';
import { MATH6_LESSONS } from './math6';
import { PED6_LESSONS } from './ped6';
import { RU5_LESSONS } from './ru5';
import { UZ5_LESSONS } from './uz5';
import { PED5_LESSONS } from './ped5';
import { PSY5_LESSONS } from './psy5';

export { COURSES, MODULES };

const ALL: RichLesson[] = [...UZ_LESSONS, ...RU_LESSONS, ...SHARED_LESSONS, ...MATH2_LESSONS, ...MATH_LESSONS, ...PED2_LESSONS, ...RU2_LESSONS, ...UZ2_LESSONS, ...READ2_LESSONS,
  ...READ3_LESSONS, ...MATH3_LESSONS, ...RU3_LESSONS, ...UZ3_LESSONS, ...PED3_LESSONS, ...PSY3_LESSONS,
  ...READ4_LESSONS, ...MATH4_LESSONS, ...RU4_LESSONS, ...UZ4_LESSONS, ...PED4_LESSONS, ...PSY4_LESSONS,
  ...READ5_LESSONS, ...MATH5_LESSONS, ...RU5_LESSONS, ...UZ5_LESSONS, ...PED5_LESSONS, ...PSY5_LESSONS, ...MATH6_LESSONS, ...PED6_LESSONS];
/** Batch-8 lessons (stricter per-lesson audit and claim registry apply). */
export const BATCH8_IDS = new Set([...READ5_LESSONS, ...MATH5_LESSONS, ...RU5_LESSONS, ...UZ5_LESSONS, ...PED5_LESSONS, ...PSY5_LESSONS, ...MATH6_LESSONS, ...PED6_LESSONS].map((l) => l.id));
const STAGES = ['F', 'C', 'C+', 'B', 'B+', 'A', 'A+'];
const modIdx = (l: RichLesson) => MODULES.findIndex((m) => m.id === l.module);
/** Study order: module order, then internal stage, then authoring order. */
export const ACADEMY: RichLesson[] = ALL.map((l, i) => ({ l, i }))
  .sort((a, b) => modIdx(a.l) - modIdx(b.l) || STAGES.indexOf(a.l.stage ?? 'C') - STAGES.indexOf(b.l.stage ?? 'C') || a.i - b.i)
  .map((x) => x.l);

/** All check and inline "try" questions of academy lessons (practice pool). */
export const ACADEMY_QUESTIONS: Question[] = ACADEMY.flatMap((l) => [
  ...l.blocks.flatMap((b) => (b.kind === 'try' ? [b.q] : [])),
  ...l.check,
]);

export const moduleOf = (l: RichLesson) => MODULES.find((m) => m.id === l.module)!;
export const courseOf = (l: RichLesson) => COURSES.find((c) => c.id === moduleOf(l).course)!;
export const academyLesson = (id: string) => ACADEMY.find((l) => l.id === id);

/** Courses available for an exam language (language courses are separate for uz and ru). */
export const coursesFor = (ex: Locale): Course[] => COURSES.filter((c) => (c.lang === 'both' || c.lang === ex) && ACADEMY.some((l) => courseOf(l).id === c.id));
export const lessonsOfCourse = (courseId: string) => ACADEMY.filter((l) => courseOf(l).id === courseId);
