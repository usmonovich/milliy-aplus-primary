// Batch 8 sources and claim registry for this course.
// Source.level: 'accessed' = opened; 'reviewed' = relevant sections read (give `sections`). Never mark more than was done.
// Claims: every key fact taught in a batch-8 lesson (and resolved/unresolved earlier doubts) with its evidence status.
import type { Claim, Source } from '../../../core/types';

const C = '2026-12-01';

export const PED5_SOURCES: Source[] = [
  { id: 'ped5-vm140-nizom', kind: 'law', accessed: true, checkedAt: '2026-12-12', level: 'reviewed', year: '2017',
    title: "Vazirlar Mahkamasining 15.03.2017 yildagi 140-son qarori: Umumiy o'rta ta'lim to'g'risidagi nizom (amaldagi tahriri, oxirgi o'zgartirish 25.08.2026; lex.uz HTML matni)",
    url: 'https://lex.uz/docs/-3137130',
    sections: "1–75-bandlar matni: 11 va 15-band (boshlang'ich ta'lim — I–IV sinflar); 25–26-band (o'quv yili, 1-sinf ta'tili); 33-band (joriy, oraliq, bosqichli, yakuniy nazorat; tartibini vazirlik belgilaydi); 33¹-band (VM 130-son, 28.02.2025: mezonlarga asoslangan formativ va summativ baholash, tartibi MMTV tomonidan); 34-band (bosqichli nazoratdan so'ng keyingi sinfga o'tkazish — V–XI sinflar); 49-band (sinfdan sinfga o'tkazish tartibi vazirlik tomonidan). 76–85-bandlar o'qilmagan" },
  { id: 'ped5-mmtv-nizom', kind: 'law', accessed: true, checkedAt: C, level: 'reviewed', year: '2025',
    title: "MMTV vazirining 2025-yil 4-fevraldagi 1-mh-son buyrug'i (ro'yxat raqami 2117-2, 05.02.2025): baholash nizomiga o'zgartirish va qo'shimchalar — 5–11-sinf o'quvchilarini baholash tartibi (lex.uz HTML matni)",
    url: 'https://lex.uz/uz/docs/7362905',
    sections: "Nizom preambulasi va 1-band (qamrov: 5–11-sinflar); 61-band (formativ va summativ baholash ta'riflari); 181-band (formativ mezonlarni o'qituvchi belgilaydi); 183-band (summativ nazorat materiallari, spetsifikatsiyalar va mezonlar vazirlik tomonidan); 184-band (bob bo'yicha summativ, 1–3 marta); 185-band (chorak bo'yicha summativ, har chorak yakunida). 1–4-sinflar matnda tilga olinmagan. 186–187-bandlar to'liq o'qilmagan." },
  { id: 'ped5-talim-qonun', kind: 'law', accessed: true, checkedAt: C, level: 'reviewed', year: '2020',
    title: "O'zbekiston Respublikasining «Ta'lim to'g'risida»gi Qonuni, O'RQ-637, 23.09.2020 (amaldagi tahriri, lex.uz)",
    url: 'https://lex.uz/uz/docs/5013007',
    sections: "9-modda (ta'lim shakllari, jumladan uyda yakka tartibda); 13-modda (qayta tayyorlash va malaka oshirish shakl va muddatlari davlat ta'lim talablari bilan belgilanadi); 20-modda (inklyuziv ta'lim); 51-modda (ota-onalar huquqlari, oilada ta'lim); 55-modda (nuqsonlari bo'lgan bolalarni o'qitish, inklyuziv shakl, PTPK xulosasi). Pedagog xodimlarning malaka oshirish davriyligi topilmadi (matnning oxirgi qismi o'qilmagan)." },
  { id: 'ped5-vm638', kind: 'law', accessed: true, checkedAt: C, level: 'reviewed', year: '2021',
    title: "Vazirlar Mahkamasining 2021-yil 12-oktabrdagi 638-son qarori: alohida ta'lim ehtiyojlari bo'lgan bolalarni o'qitishga oid normativ-huquqiy hujjatlarni tasdiqlash (1-ilova: umumiy o'rta ta'lim tashkilotlarida inklyuziv ta'limni tashkil etish tartibi to'g'risida nizom)",
    url: 'https://lex.uz/docs/5679836',
    sections: "Ilovalar ro'yxati; 1-ilova (inklyuziv ta'lim nizomi): 1-band (qamrov), 3-band (inklyuziv ta'lim ta'rifi), 13-band (PTPK xulosasi va ota-ona roziligi bilan qabul), 20-band (sinfda jami 30 nafargacha, alohida ehtiyojli 3 nafargacha, istisno tuman bo'limi ruxsati bilan), 23-band (baholash nuqsonlar o'ziga xosligini hisobga olib), 29-band (tyutorlar), 30-band (o'qituvchilar va defektologlar), 31- va 34-bandlar (yillik reja va jadval, individual dasturlar), 36-band (maxsus pedagoglar). 2-ilovaning oxiri va 4, 6–8-ilovalar matni o'qilmagan." },
  { id: 'ped5-cast-udl', kind: 'international', accessed: true, checkedAt: C, level: 'reviewed', year: '2024', author: 'CAST',
    title: 'Universal Design for Learning Guidelines version 3.0 (graphic organizer and overview)',
    url: 'https://udlguidelines.cast.org/',
    sections: "Graphic organizer: three principles (Engagement, Representation, Action & Expression), rows Access / Support / Executive Function, guidelines 1–9 with names; goal statement (learner agency: purposeful & reflective, resourceful & authentic, strategic & action-oriented); release note (30 July 2024) and focus on barriers rooted in biases and systems of exclusion." },
  { id: 'ped5-wiliam2005', kind: 'international', accessed: true, checkedAt: C, level: 'reviewed', year: '2005', author: 'Leahy S., Lyon C., Thompson M., Wiliam D.',
    title: 'Classroom Assessment: Minute by Minute, Day by Day (Educational Leadership, ASCD, vol. 63, no. 3)',
    url: 'https://www.ascd.org/el/articles/classroom-assessment-minute-by-minute-day-by-day',
    sections: "Five key strategies; sections on activating students as owners of their own learning (self-assessment against agreed criteria, student-friendly rubrics) and as instructional resources for one another (peer assessment for improvement, not grading; benefit to the giver); traffic lights; comment-only feedback; all-student response (A–D cards, whiteboards); range-finding and hinge-point questions; exit passes for planning the next lesson; monthly school-based teacher learning communities." },
  { id: 'ped5-ubd', kind: 'textbook', accessed: true, checkedAt: C, level: 'reviewed', author: 'Lumen Learning (Foundations of Education), after Vanderbilt Center for Teaching; Wiggins G., McTighe J.',
    title: 'Understanding by Design (UbD): backward design',
    url: 'https://courses.lumenlearning.com/olemiss-education/chapter/understanding-by-design-ubd/',
    sections: "Three stages: identify desired results (worth being familiar with / important to know and do / enduring understandings), determine acceptable evidence, plan learning experiences and instruction; rationale: know the intended results before deciding how to teach." },
  { id: 'ped5-hidoe-integr', kind: 'official', accessed: true, checkedAt: C, level: 'reviewed', author: 'Hawaii State Department of Education (after Drake & Burns, 2004)',
    title: 'Integrated Curriculum (Learning Design: Instruction & Assessment)',
    url: 'https://learningdesign.hawaiipublicschools.org/instruction-assessment/integrated-curriculum',
    sections: "Three broad approaches (multidisciplinary, interdisciplinary, transdisciplinary) and comparison table (organizing center, role of disciplines, role of teacher, assessment, example); planning principles: purposeful planning so standards are addressed, application of previously developed knowledge, authentic not forced connections; teacher collaboration." },
  { id: 'ped5-gibbs', kind: 'textbook', accessed: true, checkedAt: C, level: 'reviewed', author: 'University of Edinburgh, Reflection Toolkit (after Gibbs G., 1988)',
    title: "Gibbs' Reflective Cycle",
    url: 'https://www.ed.ac.uk/reflection/reflectors-toolkit/reflecting-on-experience/gibbs-reflective-cycle',
    sections: "Overview (six stages: description, feelings, evaluation, analysis, conclusion, action plan; suited to repeated experiences); helpful questions for each stage; worked example; citation Gibbs G. (1988) Learning by Doing, Oxford Polytechnic." },
];

const cl = (id: string, lesson: string, claim: string, status: Claim['status'], sourceIds: string[], note?: string): Claim =>
  ({ id, lesson, claim, status, sourceIds, note });

export const PED5_CLAIMS: Claim[] = [
  // ped-summative
  cl('p5-sm-1', 'ped-summative', "Amended assessment regulation (order 1-mh, 04.02.2025) covers grades 5–11; it distinguishes unit (bob) summative assessment, 1 to 3 times depending on weekly hours, and quarter summative assessment at the end of each quarter.", 'supported', ['ped5-mmtv-nizom']),
  cl('p5-sm-2', 'ped-summative', 'Formative criteria are set by the teacher; control materials, specifications and criteria for summative assessment are provided by the ministry.', 'supported', ['ped5-mmtv-nizom']),
  cl('p5-sm-3', 'ped-summative', 'A separate in-force document with assessment rules specifically for grades 1–4 was not found; the lesson tells teachers to follow their school\'s current instructions and not to transfer grade 5–11 rules.', 'cautious', ['ped5-vm140-nizom', 'ped5-mmtv-nizom'],
    'Resolved as far as sources allow (2026-12-12): the general regulation VM 140 (bands 1–75 read) sets the common frame for all grades — criteria-based formative and summative assessment, procedure by the ministry; order 1-mh details it for grades 5–11 only; band 34 (promotion after stage controls) names V–XI only. No grade 1–4 point split, scale or mandatory form is taught.'),
  cl('p5-sm-5', 'ped-summative', 'Regulation VM 140 (band 33¹, added 28.02.2025) introduces criteria-based formative and summative assessment in general secondary schools, whose primary stage is grades I–IV (band 11); the procedure is set by the Ministry of Preschool and School Education.', 'supported', ['ped5-vm140-nizom']),
  cl('p5-sm-4', 'ped-summative', 'Allocating items in proportion to teaching hours and the item difficulty index p = correct / total are taught as general test-design tools, not as Uzbek norms.', 'cautious', ['ped5-ubd'],
    'General assessment-design practice (alignment of evidence with results); proportional allocation is presented as one reasonable option with stated exceptions.'),
  // ped-unexpected
  cl('p5-ux-1', 'ped-unexpected', 'Teachers can use hinge-point questions, all-student response cards and exit passes to adjust instruction during and between lessons.', 'supported', ['ped5-wiliam2005']),
  cl('p5-ux-2', 'ped-unexpected', 'The STOP–IDENTIFY–CHOOSE–ACT–RECORD algorithm and the five problem types are an instructional heuristic of this course, not an official classification.', 'cautious', ['spec2026'],
    'The official item 3.4.3 names the topic only; the algorithm is an original teaching aid and is worded as such.'),
  // ped-steam
  cl('p5-st-1', 'ped-steam', 'Integration approaches: multidisciplinary, interdisciplinary and transdisciplinary (Drake & Burns, 2004), with planning principles: purposeful planning, application of prior knowledge, authentic rather than forced connections.', 'supported', ['ped5-hidoe-integr']),
  cl('p5-st-2', 'ped-steam', 'Engineering design cycle (define problem → ideas → plan → build → test → improve) is a commonly used STEAM model.', 'cautious', ['ped5-hidoe-integr'],
    'Taught as a common model; step names vary between sources and no reviewed source fixes them.'),
  // ped-self-assess
  cl('p5-sa-1', 'ped-self-assess', 'Activating students as owners of their own learning is one of five key formative-assessment strategies; with clear criteria (student-friendly rubrics) students’ self-assessments were generally accurate.', 'supported', ['ped5-wiliam2005']),
  cl('p5-sa-2', 'ped-self-assess', 'Calibration percentage K = matches / items is a classroom tool for the teacher, not a grade or norm.', 'cautious', ['ped5-wiliam2005'], 'Original computational aid; no threshold is presented as a standard.'),
  // ped-peer-assess
  cl('p5-pa-1', 'ped-peer-assess', 'Students often spot errors in others’ work more easily than in their own; peer feedback benefits the giver; peer assessment should focus on improvement, not grading.', 'supported', ['ped5-wiliam2005']),
  cl('p5-pa-2', 'ped-peer-assess', 'Anonymous work samples can be used to build shared criteria for quality.', 'supported', ['ped5-wiliam2005']),
  // ped-reflection
  cl('p5-rf-1', 'ped-reflection', "Gibbs' cycle has six stages: description, feelings, evaluation, analysis, conclusion, action plan (Gibbs, 1988).", 'supported', ['ped5-gibbs']),
  cl('p5-rf-2', 'ped-reflection', 'Law on Education, article 13: forms and terms of retraining and professional development are set by state educational requirements; no fixed periodicity is taught.', 'supported', ['ped5-talim-qonun'],
    'The exact periodicity of teacher professional development was not found in the read part of the law; the lesson tells teachers to check current documents.'),
  cl('p5-rf-3', 'ped-reflection', 'Reflection-in-action vs reflection-on-action is attributed to D. Schön.', 'cautious', ['kasbstandart'], 'Standard attribution in teacher-education literature; primary text not reviewed for this batch.'),
  // ped-dynamic-plan
  cl('p5-dy-1', 'ped-dynamic-plan', 'Range-finding questions at the start of a unit, hinge-point questions mid-lesson and exit passes for planning the next lesson give evidence for adjusting plans.', 'supported', ['ped5-wiliam2005']),
  cl('p5-dy-2', 'ped-dynamic-plan', 'Decision thresholds (e.g. 80% / 50%) are chosen by the teacher in advance; no official threshold exists in the sources read.', 'cautious', ['ped5-wiliam2005'], 'Lesson explicitly warns that thresholds are a planning tool, not a legal norm.'),
  // ped-inclusion
  cl('p5-in-1', 'ped-inclusion', 'Law on Education art. 20: inclusive education ensures equal opportunities taking into account the diversity of special educational needs and individual abilities; organised for children with physical, mental, sensory or psychological impairments; art. 55: the state ensures free education of such children in inclusive form.', 'supported', ['ped5-talim-qonun']),
  cl('p5-in-2', 'ped-inclusion', 'Regulation (CM decree 638, annex 1): admission to an inclusive class on the PMPC conclusion with parental consent; class total ≤ 30 and pupils with special needs ≤ 3 (exception with district department approval); annual plan and timetable per pupil; special pedagogues; assessment taking specifics into account.', 'supported', ['ped5-vm638'],
    'Numbers taught with the advice to check the current edition (some clauses have amendment notes).'),
  cl('p5-in-3', 'ped-inclusion', 'Exclusion / segregation / integration / inclusion scheme.', 'cautious', ['inklyuziv2022'], 'Widely used international scheme; labelled in the lesson as a common scheme, not a legal classification.'),
  // ped-udl
  cl('p5-ud-1', 'ped-udl', 'UDL Guidelines 3.0 (CAST, 30 July 2024): three principles, nine guidelines, rows Access / Support / Executive Function, goal of learner agency.', 'supported', ['ped5-cast-udl']),
  cl('p5-ud-2', 'ped-udl', 'UDL is an international recommendation, not an Uzbek legal requirement.', 'supported', ['ped5-cast-udl', 'ped5-vm638']),
  // ped-needs
  cl('p5-nd-1', 'ped-needs', 'Each pupil with special educational needs in an inclusive class has an annual plan and timetable based on the general and special (correctional) programmes, approved by the school; special pedagogues are the main specialists.', 'supported', ['ped5-vm638']),
  cl('p5-nd-2', 'ped-needs', 'Accommodation vs modification terminology and the four groups of accommodations (presentation, response, setting, timing).', 'cautious', ['ped5-cast-udl'], 'International practice; the lesson states that national documents may use other terms.'),
  // ped-backward
  cl('p5-bd-1', 'ped-backward', 'Backward design (Wiggins & McTighe, Understanding by Design) plans in three stages: identify desired results, determine acceptable evidence, plan learning experiences and instruction.', 'supported', ['ped5-ubd']),
  cl('p5-bd-2', 'ped-backward', 'Clarifying and sharing learning intentions and criteria for success is one of the key formative-assessment strategies.', 'supported', ['ped5-wiliam2005']),
  cl('p5-bd-3', 'ped-backward', 'Long-term dispositional goals (love of reading) are tracked over time rather than measured in one lesson.', 'cautious', ['ped5-ubd'], 'Pedagogical recommendation derived from the UbD logic; not a regulatory requirement.'),
  // ped-lesson-analysis
  cl('p5-la-1', 'ped-lesson-analysis', 'Teachers use evidence of student learning gathered during lessons to adjust instruction, and discuss practice in regular school-based teacher learning communities.', 'supported', ['ped5-wiliam2005']),
  cl('p5-la-2', 'ped-lesson-analysis', 'Lesson analysis follows a describe - interpret - evaluate/plan sequence, consistent with the Gibbs reflective cycle.', 'supported', ['ped5-gibbs']),
  cl('p5-la-3', 'ped-lesson-analysis', 'The indicators R (share reaching the objective) and T_o (share of active pupil time) are analytic aids, not official norms; no official threshold is implied.', 'cautious', ['ped5-wiliam2005'], 'No official Uzbek norm for these percentages was found; the lesson labels them as data for analysis only.'),
];
