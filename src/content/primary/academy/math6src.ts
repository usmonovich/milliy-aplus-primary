// Batch 9 (v0.9): sources and claim registry for the second-lesson math batch.
// Source.level: 'accessed' = opened; 'reviewed' = the listed sections were actually read. Never mark more than was done.
// Pages read on 2026-12-12; where only an automatic summary of a long page was available, the source is 'accessed', not 'reviewed'.
import type { Claim, Source } from '../../../core/types';

const C = '2026-12-12';
const rv = (id: string, title: string, url: string, sections: string): Source =>
  ({ id, title, url, kind: 'textbook', accessed: true, checkedAt: C, level: 'reviewed', sections });
const ac = (id: string, title: string, url: string): Source =>
  ({ id, title, url, kind: 'textbook', accessed: true, checkedAt: C, level: 'accessed' });

export const MATH6_SOURCES: Source[] = [
  rv('m6-positional-ru', 'Википедия: Позиционная система счисления', 'https://ru.wikipedia.org/wiki/Позиционная_система_счисления',
    'Вводная часть; «История» (вавилонская 60-ричная система, майя — 20-ричная, индийская десятичная запись, путь «арабских» цифр); «Определения» (основание b > 1, значение цифры зависит от разряда); «Запись чисел»; начало «Примеров» (основания 2, 3, 8, 10, 12, 16, 20, 60)'),
  ac('m6-roman-ru', 'Википедия: Римские цифры (оглавление открыто; текст статьи доступен только в автоматическом пересказе)', 'https://ru.wikipedia.org/wiki/Римские_цифры'),
  ac('m6-natural-ru', 'Википедия: Натуральное число (оглавление открыто; раздел «История» доступен только в автоматическом пересказе)', 'https://ru.wikipedia.org/wiki/Натуральное_число'),
  rv('m6-distrib-ru', 'Википедия: Дистрибутивность (распределительный закон)', 'https://ru.wikipedia.org/wiki/Дистрибутивность',
    'Вводная часть (левая и правая дистрибутивность умножения относительно сложения; примечание о названии в учебниках для младших классов); «Следствия» (раскрытие скобок со знаком минус, пример −(2−6+17))'),
  rv('m6-commut-ru', 'Википедия: Коммутативность (переместительный закон)', 'https://ru.wikipedia.org/wiki/Коммутативность',
    'Весь текст статьи: определение x∘y = y∘x; сложение и умножение чисел коммутативны; некоммутативные примеры'),
  rv('m6-assoc-ru', 'Википедия: Ассоциативность (сочетательный закон)', 'https://ru.wikipedia.org/wiki/Ассоциативность_(математика)',
    'Весь текст статьи: определение (x∘y)∘z = x∘(y∘z); сложение и умножение ассоциативны; возведение в степень — нет; термин У. Гамильтона (1853)'),
  rv('m6-line-ru', 'Википедия: Прямая', 'https://ru.wikipedia.org/wiki/Прямая',
    '«Свойства прямой в евклидовой геометрии»: через любую точку — бесконечно много прямых; через две несовпадающие точки — единственная прямая; две несовпадающие прямые на плоскости пересекаются в единственной точке или параллельны; участки прямой между двумя её точками — отрезки'),
  rv('m6-segment-ru', 'Википедия: Отрезок', 'https://ru.wikipedia.org/wiki/Отрезок',
    '«Отрезок в геометрии» (определение: две точки прямой и все точки между ними; обозначение AB; длина), «Направленный отрезок», «Отрезок числовой прямой», «Неперекрывающиеся отрезки»'),
  rv('m6-net-ru', 'Википедия: Развёртка многогранника', 'https://ru.wikipedia.org/wiki/Развёртка_многогранника',
    'Вводная часть (развёртка — набор многоугольников, равных граням, с указанием склеиваемых сторон); «Развёртки платоновых тел…» (показанные развёртки — не единственно возможные; у куба много различных развёрток); «Свойства» (гипотеза Шепарда)'),
  rv('m6-cube-ru', 'Википедия: Куб', 'https://ru.wikipedia.org/wiki/Куб',
    'Вводная часть (поверхность из шести квадратов); карточка «Количественные данные» (площадь поверхности 6a², объём a³); «Свойства куба»'),
  rv('m6-venn-ru', 'Википедия: Диаграмма Венна', 'https://ru.wikipedia.org/wiki/Диаграмма_Венна',
    'Вводная часть (все возможные отношения множеств; универсальное множество — прямоугольник; для n фигур — все 2^n комбинаций; три круга с центрами в вершинах треугольника); «Связь диаграмм Эйлера и Венна»'),
  rv('m6-incexc-ru', 'Википедия: Формула включений-исключений', 'https://ru.wikipedia.org/wiki/Формула_включений-исключений',
    '«Формулировка» (в терминах множеств: |A∪B| = |A| + |B| − |A∩B| и общая формула для n множеств; в терминах свойств); «Доказательство»; «Применение» (задача о беспорядках)'),
  rv('m6-knights-en', 'Wikipedia: Knights and Knaves', 'https://en.wikipedia.org/wiki/Knights_and_Knaves',
    'Lead (knights always tell the truth, knaves always lie; R. Smullyan, 1978; such puzzles can be solved with Boolean algebra and truth tables); Examples: Both knaves; Same or different kinds; Identity alone; Fork in the road; Goodman\'s 1931 variant'),
  rv('m6-product-ru', 'Википедия: Правило умножения (комбинаторика)', 'https://ru.wikipedia.org/wiki/Правило_умножения_(комбинаторика)',
    'Вводная часть («правило И»: n способов выбрать A и m способов выбрать B — n·m способов выбрать пару); «Примеры»: простой (10 книг и 12 дисков — 120), размещения с повторениями (3^n слов), составной (слова длины до 3: 3 + 9 + 27 = 39)'),
  rv('m6-dirichlet-ru', 'Википедия: Принцип Дирихле (комбинаторика)', 'https://ru.wikipedia.org/wiki/Принцип_Дирихле_(комбинаторика)',
    'Вводная часть (кролики и клетки); «Другие формулировки» и «Доказательство» (обобщение: kn + 1 предметов в n ящиках — в каком-то не меньше k + 1); «Примеры применения» (5 точек в единичном квадрате; рукопожатия); «Геометрические применения»; история (1624, Дирихле с 1834)'),
  rv('m6-arith-ru', 'Википедия: Арифметическая прогрессия', 'https://ru.wikipedia.org/wiki/Арифметическая_прогрессия',
    'Вводная часть (определение, разность d); «Свойства»: «Общий член» (a_n = a_1 + (n − 1)d), «Характеристическое свойство» (член — среднее соседних), «Сумма первых n членов» (S_n = (a_1 + a_n)·n / 2)'),
  rv('m6-geom-ru', 'Википедия: Геометрическая прогрессия', 'https://ru.wikipedia.org/wiki/Геометрическая_прогрессия',
    '«Описание» (b_1 ≠ 0, каждый член — предыдущий, умноженный на q ≠ 0; b_n = b_1·q^(n−1)); «Примеры» (2, 4, 8, 16, …; 50, 25, 12,5, …; задача о зёрнах на шахматной доске)'),
];

const S = (id: string, lesson: string, claim: string, sourceIds: string[]): Claim => ({ id, lesson, claim, status: 'supported', sourceIds });
const K = (id: string, lesson: string, claim: string, sourceIds: string[], note: string): Claim => ({ id, lesson, claim, status: 'cautious', sourceIds, note });

export const MATH6_CLAIMS: Claim[] = [
  S('m6-nc-1', 'math-counting-roman', 'In a positional system the value of a digit depends on its place; the base b > 1 sets the place values (decimal: 1, 10, 100, ...); Babylonians used base 60, the Maya base 20.', ['m6-positional-ru']),
  K('m6-nc-2', 'math-counting-roman', 'Roman numerals: I 1, V 5, X 10, L 50, C 100, D 500, M 1000; a smaller symbol before a larger one is subtracted only in IV, IX, XL, XC, CD, CM; I, X, C, M repeat at most three times; the system is non-positional and has no zero.', ['m6-roman-ru'],
    'Article body seen only in an automatic summary, so marked cautious; every Roman numeral in the lesson is re-checked by a canonical converter in math6.test.ts.'),
  K('m6-nc-3', 'math-counting-roman', 'Stages of forming the number concept in grade 1 (comparing groups by pairing, counting objects, the last number word gives the quantity, ordinal vs cardinal use of numbers).', ['m6-natural-ru'],
    'General methodological sequence; the source (summary only) supports one-to-one correspondence and the ordinal/cardinal distinction, not a prescribed order of stages.'),
  S('m6-ms-1', 'math-mental-strategies', 'Multiplication distributes over addition: a·(b + c) = a·b + a·c; addition and multiplication are commutative and associative — the basis of out-of-table multiplication and mental shortcuts.', ['m6-distrib-ru', 'm6-commut-ru', 'm6-assoc-ru']),
  K('m6-ms-2', 'math-mental-strategies', 'Dividing a two-digit number by splitting it into convenient addends (72 : 3 = (60 + 12) : 3) and compensation (99·7 = 100·7 − 7) follow from these laws.', ['m6-distrib-ru'],
    'Division by parts uses (a + b) : c = a : c + b : c, the distributive law read for division; derivation shown in the lesson, all numbers re-checked in tests.'),
  S('m6-lc-1', 'math-lines-circle', 'Through two distinct points there is exactly one line; two distinct lines in a plane meet in at most one point; a segment is two points of a line and all points between them.', ['m6-line-ru', 'm6-segment-ru']),
  K('m6-lc-2', 'math-lines-circle', 'n points on a line determine n(n − 1)/2 segments; diameter = 2·radius; a line and a circle have 0, 1 or 2 common points.', ['m6-segment-ru', 'm4-circle-ru'],
    'The counting formula is derived in the lesson (each pair of points gives one segment) and checked by enumeration in tests; circle facts come from a source opened earlier (not reviewed).'),
  S('m6-ns-1', 'math-nets-surface', 'A net is a set of polygons equal to the faces with the edges to be glued marked; a cube has several different nets; cube surface area = 6a², volume = a³.', ['m6-net-ru', 'm6-cube-ru']),
  K('m6-ns-2', 'math-nets-surface', 'Painted cube n×n×n cut into unit cubes: 8 with three painted faces, 12(n − 2) with two, 6(n − 2)² with one, (n − 2)³ with none.', ['m6-cube-ru'],
    'Derived in the lesson from the cube structure (8 vertices, 12 edges, 6 faces); verified by brute force for n = 2…6 in math6.test.ts.'),
  K('m6-ns-3', 'math-nets-surface', 'Unit conversions used in measurement tasks: 1 m = 100 cm, 1 kg = 1000 g, 1 t = 1000 kg, 1 L = 1 dm³.', ['m4-litre-en'],
    'Standard metric relations; only the litre page was opened (not reviewed). Conversions are re-computed in tests.'),
  S('m6-vk-1', 'math-venn-knights', 'A Venn diagram shows all 2^n combinations of n sets (8 regions for three); |A ∪ B| = |A| + |B| − |A ∩ B| and the inclusion–exclusion formula for more sets.', ['m6-venn-ru', 'm6-incexc-ru']),
  S('m6-vk-2', 'math-venn-knights', 'Knights always tell the truth, knaves always lie; «We are both knaves» can only be said by a knave, whose partner is then a knight.', ['m6-knights-en']),
  S('m6-tg-1', 'math-trees-graphs', 'Rule of product: n ways for A and m ways for B give n·m pairs; words of length up to 3 over 3 letters: 3 + 9 + 27 = 39 (adding over disjoint cases).', ['m6-product-ru']),
  S('m6-tg-2', 'math-trees-graphs', 'The sum of vertex degrees equals twice the number of edges; the number of odd-degree vertices is even.', ['m5-handshake-en']),
  K('m6-tg-3', 'math-trees-graphs', 'In a round robin of n teams there are n(n − 1)/2 games (edges of a complete graph).', ['m5-handshake-en'],
    'Derived in the lesson from the degree sum (each of n vertices has degree n − 1); verified by enumeration in tests.'),
  S('m6-tb-1', 'math-table-backward', 'Many elementary logic puzzles can be solved systematically with truth tables: list the cases, test each statement, discard contradictions.', ['m6-knights-en']),
  K('m6-tb-2', 'math-table-backward', 'Working backward: undo the operations in reverse order with inverse operations (+ ↔ −, · ↔ :).', ['spec2026'],
    'Standard olympiad strategy named in the exam specification; no separate method source was reviewed (the ru Wikipedia page does not exist). Every backward computation is re-run forward in tests.'),
  S('m6-pw-1', 'math-pigeonhole-weighing', 'If kn + 1 objects are put into n boxes, some box holds at least k + 1 objects.', ['m6-dirichlet-ru']),
  S('m6-pw-2', 'math-pigeonhole-weighing', 'With a balance and a known lighter fake, up to 3^n coins can be resolved in n weighings (9 coins in 2).', ['m5-balance-en']),
  S('m6-sq-1', 'math-sequences', 'Arithmetic progression: a_n = a_1 + (n − 1)d, S_n = (a_1 + a_n)·n/2; geometric: b_n = b_1·q^(n − 1).', ['m6-arith-ru', 'm6-geom-ru']),
  K('m6-sq-2', 'math-sequences', 'Recognising a rule: compare neighbouring terms (differences, then ratios, then second differences or alternating rules) and check the rule on every given term.', ['m6-arith-ru'],
    'Method advice; the second-difference step goes beyond the reviewed sections. All sequence answers are recomputed in tests.'),
];
