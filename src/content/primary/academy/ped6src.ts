// Batch 9 (v0.9): sources and claim registry for the second-lesson pedagogy batch.
// Source.level: 'accessed' = opened; 'reviewed' = the listed sections were actually read. Never mark more than was done.
// Wikipedia pages are tertiary summaries: they are used for definitions and the state of evidence, not as norms.
import type { Claim, Source } from '../../../core/types';

const C = '2026-12-12';
const rv = (id: string, title: string, url: string, sections: string, kind: Source['kind'] = 'textbook', checkedAt = C): Source =>
  ({ id, title, url, kind, accessed: true, checkedAt, level: 'reviewed', sections });

export const PED6_SOURCES: Source[] = [
  rv('ped6-jigsaw-wiki', 'Wikipedia: Jigsaw (teaching technique)', 'https://en.wikipedia.org/wiki/Jigsaw_(teaching_technique)',
    'History (E. Aronson, 1971, Austin, Texas; mixed groups, interdependence); procedure (topic per member, individual study, same-topic "expert" meeting, return to home group and teach); Research findings incl. limits noted by Perkins & Saris (uneven readiness, time required) and Bratt (evidence on reduced prejudice not established).'),
  rv('ped6-tps-wiki', 'Wikipedia: Think-pair-share', 'https://en.wikipedia.org/wiki/Think-pair-share',
    'Lead (F. Lyman, University of Maryland, 1987); Process (question, individual thinking time, pairs, sharing with class); Advantages; Disadvantages (pairs may reinforce misconceptions — pair different opinions; disengagement). Page notes reliance on primary sources.'),
  rv('ped6-medialit-wiki', 'Wikipedia: Media literacy', 'https://en.wikipedia.org/wiki/Media_literacy',
    'Lead and definition (access, analyze, evaluate, create; reflect and act ethically); examples (sponsored content, stereotypes, propaganda); SIFT and lateral reading; author, purpose and point of view. Later sections (history, geography) only via summary — not used.'),
  rv('ped6-rti-wiki', 'Wikipedia: Response to Intervention', 'https://en.wikipedia.org/wiki/Response_to_intervention',
    'Description; Assessment and Intervention (Tier 1 core differentiated instruction for all; Tier 2 targeted small-group intervention after screening; Tier 3 more intensive, small group or one-to-one; universal screening; progress monitoring); Comparison to MTSS; Fidelity of Implementation.'),
  rv('ped6-formative-wiki', 'Wikipedia: Formative assessment', 'https://en.wikipedia.org/wiki/Formative_assessment',
    'Definition; Origin of the term; Versus summative assessment; Strategies (goals, feedback, questioning, wait time) — first part read verbatim; later sections (K–12, specific applications) only via summary and not used.'),
  rv('ped6-chared-wiki', 'Wikipedia: Character education', 'https://en.wikipedia.org/wiki/Character_education',
    'Lead (umbrella term; T. Lickona: deliberate effort to develop virtues good for the individual and society; no agreed core list of values or common evaluation standard); common programme styles; approaches (Kohlberg; values clarification and its criticism); evidence (most US programmes without proven effectiveness; no consensus).'),
  rv('ped6-extracur-wiki', 'Wikipedia: Extracurricular activity', 'https://en.wikipedia.org/wiki/Extracurricular_activity',
    'Lead (activity outside the normal curriculum, voluntary, little academic credit); Benefits of participation (correlational findings: attainment, fewer dropouts; social benefits); Importance of diversity. Page is tagged as US-focused.'),
  rv('ped6-shakeout', 'Great ShakeOut: Drop, Cover, and Hold On', 'https://www.shakeout.org/dropcoverholdon/',
    '"Drop, Cover, and Hold On!"; "Why Drop, Cover, and Hold On?"; "Wherever you are, protect yourself!" (no table: interior wall; adaptations for cane, walker and wheelchair users); "What NOT to do:" (no doorway, no running outside, no "triangle of life"); practise at least once a year as children do in school.', 'international', '2026-12-13'),
  { id: 'ped6-unicef-digital', kind: 'international', accessed: true, checkedAt: C, level: 'accessed', author: 'UNICEF Parenting',
    title: 'Digital parenting (UNICEF Parenting hub page; only card titles and blurbs were visible, no article text read)',
    url: 'https://www.unicef.org/parenting/digital-parenting' },
];

const cl = (id: string, lesson: string, claim: string, status: Claim['status'], sourceIds: string[], note?: string): Claim =>
  ({ id, lesson, claim, status, sourceIds, ...(note ? { note } : {}) });

export const PED6_CLAIMS: Claim[] = [
  // ped-interactive-cases
  cl('p6-ic-1', 'ped-interactive-cases', 'Jigsaw: each member takes one topic, studies it, meets same-topic peers ("experts"), then returns and teaches the home group; it combines individual accountability with a team goal.', 'supported', ['ped6-jigsaw-wiki']),
  cl('p6-ic-2', 'ped-interactive-cases', 'Think-pair-share (F. Lyman): question, individual thinking time, pair discussion, sharing with the class; a known drawback is that pairs can reinforce a shared misconception, which pairing students with different views helps to counter.', 'supported', ['ped6-tps-wiki']),
  cl('p6-ic-3', 'ped-interactive-cases', 'Jigsaw needs considerable time and works unevenly when readiness differs; its claimed effect on prejudice is contested.', 'supported', ['ped6-jigsaw-wiki']),
  cl('p6-ic-4', 'ped-interactive-cases', 'The "notice – diagnose – adjust – check" routine for problems during interactive work is a teaching heuristic of this course, not an official procedure.', 'cautious', ['spec2026', 'ped5-wiliam2005'],
    'Item 1.3.1 and 3.4.3 name the topics only; the routine is worded as advice and built on all-student response and hinge questions from the reviewed Wiliam source.'),
  // ped-digital-family
  cl('p6-df-1', 'ped-digital-family', 'Media literacy is usually described as the ability to access, analyse, evaluate and create media; SIFT with lateral reading is a common fact-checking routine.', 'supported', ['ped6-medialit-wiki', 'ped4-sift']),
  cl('p6-df-2', 'ped-digital-family', "Epstein's framework names six types of family involvement: parenting, communicating, volunteering, learning at home, decision making, collaborating with the community.", 'cautious', ['ped4-epstein'],
    "Type names agree across several secondary summaries; Epstein's primary text was not read, so only the names are taught, without definitions attributed to her."),
  cl('p6-df-3', 'ped-digital-family', 'No numeric screen-time norm for primary pupils is taught; advice to families is framed as agreed family rules, privacy and co-use.', 'cautious', ['ped6-unicef-digital'],
    'Only headings of the UNICEF hub were visible (healthy digital habits, privacy checklist, sharenting); no limits were read, so none are stated.'),
  // ped-emergency-drills
  cl('p6-ed-1', 'ped-emergency-drills', 'During an earthquake: Drop (onto hands and knees), Cover (head and neck; under a sturdy desk or next to an interior wall), Hold On until shaking stops; do not run outside and do not stand in a doorway.', 'supported', ['ped6-shakeout']),
  cl('p6-ed-2', 'ped-emergency-drills', 'Drop-Cover-Hold On should be practised at least once a year, as children do in school.', 'supported', ['ped6-shakeout']),
  cl('p6-ed-3', 'ped-emergency-drills', 'In Uzbekistan the single emergency number 112 operates nationwide; the school\'s own evacuation plan and instructions of the authorities take precedence over any general advice.', 'cautious', ['ped4-kun112'],
    '112 is taken from a news report (accessed); evacuation details are general practice and the lesson defers to the school plan.'),
  // ped-values-clubs
  cl('p6-vc-1', 'ped-values-clubs', 'Character education is an umbrella term; T. Lickona describes it as a deliberate effort to develop virtues; there is no agreed core list of values and no consensus on which programmes work.', 'supported', ['ped6-chared-wiki']),
  cl('p6-vc-2', 'ped-values-clubs', 'Extracurricular activities are voluntary and outside the curriculum; the reported benefits (attainment, fewer dropouts, friendships) come mostly from correlational studies.', 'supported', ['ped6-extracur-wiki']),
  cl('p6-vc-3', 'ped-values-clubs', 'Praise-and-reward programmes aimed at quick behavioural results are criticised; the lesson favours values practised in real joint activity and reflection.', 'cautious', ['ped6-chared-wiki', 'ped4-chernyaeva'],
    'The criticism of quick-result programme styles is in the reviewed source; the recommendation to embed values in club activity is a reasoned teaching position, not a research finding.'),
  // ped-rubric-diagnosis
  cl('p6-rd-1', 'ped-rubric-diagnosis', 'Response to Intervention: Tier 1 differentiated core teaching for all, Tier 2 targeted small-group help after screening, Tier 3 more intensive support; progress is monitored more often in Tiers 2–3.', 'supported', ['ped6-rti-wiki']),
  cl('p6-rd-2', 'ped-rubric-diagnosis', 'Formative assessment means using evidence gathered during teaching to decide next steps; feedback should point to specific errors rather than give a grade only.', 'supported', ['ped6-formative-wiki', 'ped5-wiliam2005']),
  cl('p6-rd-3', 'ped-rubric-diagnosis', 'Reading a class profile by rubric criterion and grouping pupils by the lowest criterion is a practical heuristic; the "about a third of the class" threshold for whole-class reteaching is the course\'s rule of thumb, not a standard.', 'cautious', ['ped4-depaul', 'spec2026'],
    'No source sets such a threshold; it is labelled as a rule of thumb in the lesson.'),
];
