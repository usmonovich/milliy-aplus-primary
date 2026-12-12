// Batch 8 sources and claim registry for this course.
// Source.level: 'accessed' = opened; 'reviewed' = relevant sections read (give `sections`). Never mark more than was done.
// Claims: every key fact taught in a batch-8 lesson (and resolved/unresolved earlier doubts) with its evidence status.
import type { Claim, Source } from '../../../core/types';

const C = '2026-12-01';

export const READ5_SOURCES: Source[] = [
  { id: 'r5-gazeta-rtm-2022', kind: 'official', accessed: true, checkedAt: '2026-12-12', level: 'reviewed', year: '2022',
    author: "Gazeta.uz (Respublika ta'lim markazi axborot xizmati rahbari M. Nurullayeva brifingi asosida)",
    title: "«Sentabrdan 1−2-sinflarga “Ona tili va o'qish savodxonligi” fanidan uyga vazifa berilmaydi» — yangilik maqolasi, 10.02.2022 (rasmiy bayonotning ikkilamchi bayoni; o'quv dasturi matnining o'zi o'qilmagan)",
    url: 'https://www.gazeta.uz/oz/2022/02/10/literacy/',
    sections: "Maqolaning to'liq matni: o'qish tezligi bo'yicha sinflar kesimida so'z soni talabi qo'yilmasligi va tushunish birlamchi ko'rsatkich ekanligi; 1–2-sinflarda uy vazifasi va uni baholash bekor qilinishi; kundalik baholar choraklik bahoga ta'sir qilmasligi" },
  { id: 'pirls26-ch1-rev', kind: 'international', accessed: true, checkedAt: C, level: 'reviewed', year: '2024',
    author: 'von Davier M., Kennedy A. (eds.); IEA, TIMSS & PIRLS International Study Center, Boston College',
    title: 'PIRLS 2026 Assessment Frameworks, Chapter 1: PIRLS 2026 Reading Assessment Framework (full-text reading of the sections listed)',
    url: 'https://timssandpirls.bc.edu/pirls2026/frameworks/downloads/P26_Ch1_Reading-Assessment.pdf',
    sections: 'Exhibit 1 (p. 8: purposes 50/50, processes 20/30/30/20); Purposes for Reading, Reading for Literary Experience, Reading to Acquire and Use Information (pp. 9–11: narrator/character perspective, flashbacks and time shifts, chronological and step-by-step organisation, lists/charts/diagrams/timelines, multimodal texts, relevance to the task, discussing reading with others); Processes of Comprehension with the four process subsections and their example-task lists (pp. 12–16: classification by exact words/paraphrase, interpretations "derived from the text ... with relevant evidence", full-credit response, justified judgment with evidence, effect of language features such as metaphors, contribution of graphic elements); Selecting Texts for PIRLS 2026 (p. 16: passages typically 500–800 words)' },
  { id: 'irrc-context-clues', kind: 'textbook', accessed: true, checkedAt: C, level: 'reviewed', year: '2023',
    author: 'Corliss J.A.; Iowa Reading Research Center, University of Iowa',
    title: 'Context Clue Graphic Organizer (three types: definition and explanation; synonym and restatement; antonym and contrast)',
    url: 'https://irrc.education.uiowa.edu/sites/irrc.education.uiowa.edu/files/2023-10/Context%20Clues%20Graphic%20Organizer_2023.pdf',
    sections: 'p. 1 introduction and note on decoding instruction; p. 2 organizer table with the three clue types and their descriptions' },
  { id: 'rule-summary', kind: 'textbook', accessed: true, checkedAt: C, level: 'reviewed',
    author: "University of Maryland, NASA Deep Impact mission education module (after Brown A.L., Campione J.C., Day J.D., 1981)",
    title: 'Appendix G: Rule-Based Summary Strategy (delete trivial, delete redundant, substitute superordinate terms, select or invent a topic sentence)',
    url: 'https://deepimpact.astro.umd.edu/educ/mod_CollabEd/7Appendix/AppendxGRuleBasedStrat.pdf',
    sections: 'p. 1: rule list and attribution; Exhibit 3.2 sample passage and the teacher think-aloud applying the rules' },
  { id: 'wiki-reciprocal', kind: 'textbook', accessed: true, checkedAt: C, level: 'reviewed', author: 'Wikipedia (English)',
    title: 'Reciprocal teaching (Palincsar A.S., Brown A.L.): predicting, questioning, clarifying, summarizing',
    url: 'https://en.wikipedia.org/wiki/Reciprocal_teaching',
    sections: 'Lead section; "Strategies" (the four strategies); role of the teacher: modelling, think-aloud, gradual transfer to student leaders, scaffolding' },
  { id: 'wiki-ru-narrator', kind: 'textbook', accessed: true, checkedAt: C, level: 'reviewed', author: 'Википедия (русская)',
    title: 'Повествователь (рассказчик): отличие от автора, повествование от первого и третьего лица, ненадёжный рассказчик',
    url: 'https://ru.wikipedia.org/wiki/Повествователь', sections: 'Вводная часть; перечень типов повествования (лицо, время, точка зрения)' },
  { id: 'wiki-uz-jonlantirish', kind: 'textbook', accessed: true, checkedAt: C, level: 'reviewed', author: "Vikipediya (o'zbek), O'zME asosida",
    title: 'Jonlantirish (badiiy tasvir usuli)', url: 'https://uz.wikipedia.org/wiki/Jonlantirish', sections: 'Kirish; Turlari' },
  { id: 'wiki-uz-mubolagha', kind: 'textbook', accessed: true, checkedAt: C, level: 'reviewed', author: "Vikipediya (o'zbek), O'zME (2000) asosida",
    title: "Mubolag'a (giperbola): tablig', ig'roq, g'uluv", url: 'https://uz.wikipedia.org/wiki/Mubolag%CA%BBa', sections: 'Kirish (ta\'rif, uch turi va misollar)' },
  { id: 'wiki-uz-sifatlash', kind: 'textbook', accessed: true, checkedAt: C, level: 'reviewed', author: "Vikipediya (o'zbek)",
    title: 'Sifatlash (epitet)', url: 'https://uz.wikipedia.org/wiki/Epitet', sections: "Maqola matni (yagona bo'lim): ta'rif, ifodalanish usullari, misollar" },
  { id: 'wiki-ru-tropes', kind: 'textbook', accessed: true, checkedAt: C, level: 'reviewed', author: 'Википедия (русская)',
    title: 'Сравнение (литература); Олицетворение; Эпитет — определения тропов',
    url: 'https://ru.wikipedia.org/wiki/Сравнение_(литература)',
    sections: 'Сравнение: вводная часть (части сравнения, способы выражения: как/будто/словно/точно, творительный падеж); Олицетворение (https://ru.wikipedia.org/wiki/Олицетворение): первое предложение-определение; Эпитет (https://ru.wikipedia.org/wiki/Эпитет): вводная часть — эпитет не равен любому прилагательному' },
];

const S = (id: string, lesson: string, claim: string, sourceIds: string[]): Claim => ({ id, lesson, claim, status: 'supported', sourceIds });
const K = (id: string, lesson: string, claim: string, sourceIds: string[], note: string): Claim => ({ id, lesson, claim, status: 'cautious', sourceIds, note });
const U = (id: string, lesson: string, claim: string, sourceIds: string[], note: string): Claim => ({ id, lesson, claim, status: 'unresolved', sourceIds, note });
const P = 'pirls26-ch1-rev';

export const READ5_CLAIMS: Claim[] = [
  // 1 infographic
  S('r5-ig-1', 'read-infographic', 'PIRLS lists identifying specific information in a graphic (graph, table, map) as a retrieval task and describing the contribution of graphic elements as an evaluate-and-critique task.', [P]),
  S('r5-ig-2', 'read-infographic', 'Informational texts present information via lists, charts, graphs, diagrams and other multimodal formats that the reader must integrate.', [P]),
  K('r5-ig-3', 'read-infographic', 'A value axis that does not start at zero exaggerates visual differences between bars.', [], 'General data-literacy point, verified by the computation in the lesson (heights 14 vs 6), not by a cited source.'),
  // 2 sequence
  S('r5-sq-1', 'read-sequence', 'Stories may narrate events chronologically or use flashbacks or time shifts; informational texts may be organised chronologically or as step-by-step procedures.', [P]),
  K('r5-sq-2', 'read-sequence', 'Signal words (avval/keyin/nihoyat; сначала/потом/наконец) and tense forms are the main surface markers of time order.', ['pirls26-ch1-rev'], 'Linguistic description taught with examples; the framework mentions chronological ordering but not signal words.'),
  // 3 summary
  S('r5-sm-1', 'read-summary', 'A rule-based summary deletes trivial and redundant material, replaces lists by a superordinate term and selects or invents a topic sentence.', ['rule-summary']),
  K('r5-sm-2', 'read-summary', 'Young children use deletion first; generalising and inventing topic sentences develop later.', ['rule-summary'], 'Reported for the Brown–Day research line in secondary descriptions; the original 1983 article was not opened, so the developmental claim is taught as a tendency.'),
  K('r5-sm-3', 'read-summary', 'A compressed summary of a short text is usually about a third of the original or shorter.', [], 'Classroom rule of thumb, not a norm; worded as orientation only.'),
  // 4 context
  S('r5-cx-1', 'read-context-words', 'Three common context-clue types: definition/explanation, synonym/restatement, antonym/contrast.', ['irrc-context-clues']),
  S('r5-cx-2', 'read-context-words', 'Searching for definitions of words or phrases in the text is an example of the focus-and-retrieve process.', [P]),
  K('r5-cx-3', 'read-context-words', 'Example clues and general-sense (inference) clues are added to the three types in many classroom schemes.', ['irrc-context-clues'], 'The reviewed organizer lists only three types; the extra two are presented as an extension, not as the source\'s typology.'),
  // 5 compare texts
  S('r5-ct-1', 'read-compare-texts', 'Comparing and contrasting information within and across texts belongs to the interpret-and-integrate process.', [P]),
  S('r5-ct-2', 'read-compare-texts', 'Integrating multiple texts may involve different or contradictory points of view or incomplete information.', [P]),
  // 6 evidence
  S('r5-ev-1', 'read-evidence-answer', 'In PIRLS, interpretations must be derived from the text and supported with relevant evidence; personal-experience-only interpretations are not appropriate.', [P]),
  S('r5-ev-2', 'read-evidence-answer', 'An evaluate-and-critique item may ask for a judgment and the evidence to support it.', [P]),
  K('r5-ev-3', 'read-evidence-answer', 'The 0–1–2 point descriptors in the lesson are a teacher rubric, not the official PIRLS scoring guide.', [], 'Official PIRLS scoring guides were not reviewed; the lesson labels the rubric as a classroom tool.'),
  // 7 book review (substitute for critical evaluation)
  S('r5-br-1', 'read-book-review', 'Reading involves social interaction: readers discuss what they have read with others to share experiences and perspectives.', [P]),
  K('r5-br-2', 'read-book-review', 'Role-based book discussion groups (question master, word finder, connector, illustrator) are a common classroom format.', [], 'Widely used practice; its original author/model was not verified, so no attribution is given.'),
  // 8 PIRLS practice
  S('r5-pp-1', 'read-pirls-practice', 'PIRLS processes are weighted about 20/30/30/20 per cent and purposes 50/50.', [P]),
  S('r5-pp-2', 'read-pirls-practice', 'PIRLS passages typically range from 500 to 800 words.', [P]),
  S('r5-pp-3', 'read-pirls-practice', 'An item is classified as retrieve if stem and answer use exact words (or synonyms) from one place; paraphrase or several places make it a straightforward inference.', [P]),
  // 9 relevance
  S('r5-rv-1', 'read-relevance', 'Identifying and retrieving information relevant to the specific goal of reading is a focus-and-retrieve task; relevance to the assigned task must be evaluated when integrating texts.', [P]),
  K('r5-rv-2', 'read-relevance', 'Relevance depends on the reading purpose: the same sentence can be relevant to one question and irrelevant to another.', [P], 'Didactic generalisation illustrated by the lesson passage; consistent with the framework wording on reading goals.'),
  // 10 narrator
  S('r5-nr-1', 'read-narrator', 'The narrator is the figure from whose perspective a story is told; it is not always the author or the main character and may be unreliable.', ['wiki-ru-narrator']),
  S('r5-nr-2', 'read-narrator', 'A literary text may present the perspective of the narrator or a principal character, and a complex text several viewpoints.', [P]),
  // 11 figurative
  S('r5-fg-1', 'read-figurative', "Jonlantirish (олицетворение) attributes human or animate qualities to inanimate objects, natural phenomena or animals.", ['wiki-uz-jonlantirish', 'wiki-ru-tropes']),
  S('r5-fg-2', 'read-figurative', "Mubolag'a (hyperbole) is exaggeration beyond reality; Uzbek poetics distinguishes tablig', ig'roq and g'uluv.", ['wiki-uz-mubolagha']),
  S('r5-fg-3', 'read-figurative', 'A simile names both compared items and is expressed with как/будто/словно/точно (kabi, -dek, -day, singari) or the instrumental case; an epithet is a figurative modifier, not any adjective.', ['wiki-ru-tropes', 'wiki-uz-sifatlash']),
  S('r5-fg-4', 'read-figurative', 'Describing the effect of language features such as metaphors or tone is an evaluate-and-critique task.', [P]),
  // 12 strategies
  S('r5-st-1', 'read-strategies', 'Reciprocal teaching (Palincsar & Brown) uses predicting, questioning, clarifying and summarizing, with teacher modelling and gradual transfer to students.', ['wiki-reciprocal']),
  S('r5-st-2', 'read-strategies', 'Metacognitive processes and strategies let readers examine their understanding and adjust their approach (they transcend the four processes).', [P]),
  K('r5-st-3', 'read-strategies', 'Inference = text clue + background knowledge, taught through think-aloud modelling.', [P], 'Common instructional formula; the framework supports combining text and prior knowledge but does not state this formula.'),
  // earlier doubt in this course
  K('r5-old-speed', 'read-skill-qualities', 'Under the National Curriculum the subject «Ona tili va o‘qish savodxonligi» sets no per-grade words-per-minute requirement; comprehension, not speed, is the main indicator. No per-grade speed norm is taught.', ['r5-gazeta-rtm-2022'],
    'Resolved 2026-12-12 from a news report of a Republican Education Centre briefing (Feb 2022); the curriculum text itself was not found online. Earlier lesson wording («the curriculum sets a per-grade norm») was corrected. Figures circulating online (e.g. 25–30, 40–50 words) come from older programmes or articles and contradict each other; they are not taught as norms.'),
];
