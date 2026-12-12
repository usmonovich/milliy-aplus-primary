// Section 2 — Mathematics and its teaching methodology, mock variant 3.
// Original items; computational slots (2.2.6, 2.2.7, 2.2.8–10, 2.3.4, 2.3.8)
// come from generators.ts. Every numeric answer is re-solved independently in content.test.ts.
import { mc } from './build';
import type { Question } from '../../core/types';

const E = { lang: 'both' as const, pool: 'exam' as const };

export const BANK_S2_V3: Question[] = [
  mc('s2-v3-211', '2.1.1', { ...E, d: 2, src: ['bikbayeva', 'jumayev2020'] },
    ["Bola 5 ta qalamni chapdan o'ngga sanab «beshta» dedi. O'qituvchi o'ngdan sanashni so'raganda u: «Unda boshqa son chiqadi», dedi. Sanoqning qaysi tamoyili hali shakllanmagan?",
     'Ребёнок пересчитал 5 карандашей слева направо и сказал «пять». Когда учитель попросил посчитать справа налево, он ответил: «Тогда получится другое число». Какой принцип счёта ещё не сформирован?'],
    [
      ["Sonlar nomlarining barqaror tartibi", 'Устойчивый порядок числительных'],
      ["Birga-bir moslik", 'Взаимно однозначное соответствие'],
      ["Kardinallik", 'Кардинальность'],
      ["Natijaning sanash tartibiga bog'liq emasligi", 'Независимость результата от порядка пересчёта'],
    ], 'D',
    ["Bola qaysi buyumdan boshlab sanalsa ham miqdor o'zgarmasligini hali tushunmaydi. Ish usuli: bir to'plamni turli tartibda (chapdan, o'ngdan, o'rtadan) sanab, har safar natijani solishtirish.",
     'Ребёнок ещё не понимает, что количество не зависит от того, с какого предмета начат счёт. Приём: пересчитывать одно и то же множество в разном порядке (слева, справа, с середины) и каждый раз сравнивать результат.']),

  mc('s2-v3-212', '2.1.2', { ...E, d: 3, src: ['bikbayeva'] },
    ["4 305 sonida jami nechta o'nlik bor?", 'Сколько всего десятков в числе 4 305?'],
    ['0', '30', '430', '4 305'], 'C',
    ["O'nliklar xonasidagi raqam — 0, lekin sonda jami 430 ta o'nlik bor (4 305 = 430 · 10 + 5). «Xona raqami» va «jami xona birliklari» farqini xona jadvali va cho'plar bog'lami bilan ko'rsatish kerak.",
     'Цифра в разряде десятков — 0, но всего в числе 430 десятков (4 305 = 430 · 10 + 5). Различие «цифра разряда» и «всего разрядных единиц» показывают в разрядной таблице и на пучках палочек.']),

  mc('s2-v3-213', '2.1.3', { ...E, src: ['tojiyev2012'] },
    ["Qaysi yozuv rim raqamlarini yozish qoidasiga zid?", 'Какая запись нарушает правила записи римскими цифрами?'],
    ['XL', 'IC', 'XC', 'CD'], 'B',
    ["Ayirish faqat I (V va X oldida), X (L va C oldida), C (D va M oldida) uchun qo'llanadi. 99 soni IC emas, XCIX (90 + 9) deb yoziladi. XL = 40, XC = 90, CD = 400 — to'g'ri.",
     'Вычитание допускается только для I (перед V и X), X (перед L и C), C (перед D и M). Число 99 записывают не IC, а XCIX (90 + 9). XL = 40, XC = 90, CD = 400 — верно.']),

  mc('s2-v3-214', '2.1.4', { ...E, d: 3, src: ['bikbayeva', 'jumayev2005'] },
    ["O'quvchi ustun usulida 63 − 28 ni hisoblab, 45 deb yozdi. Xato sababi va to'g'ri ish qaysi?", 'Ученик вычислил столбиком 63 − 28 и записал 45. В чём причина ошибки и какая работа нужна?'],
    [
      ["Xato tasodifiy — misolni yana yechdirish kifoya.", 'Ошибка случайна — достаточно перерешать пример.'],
      ["Xonalarni noto'g'ri yozgan — ustunni chiroyli yozishga o'rgatish kerak.", 'Неверно записал разряды — нужно учить аккуратной записи столбиком.'],
      ["Qo'shish jadvalini bilmaydi — jadvalni yod oldirish kerak.", 'Не знает таблицы сложения — нужно выучить таблицу.'],
      ["Har bir xonada kattasidan kichigini ayiryapti (8 − 3, 6 − 2), o'nlikni maydalamayapti; cho'plar bog'lamini yechib, o'nlikni birliklarga almashtirishni modelda ko'rsatish kerak.", 'В каждом разряде вычитает меньшую цифру из большей (8 − 3, 6 − 2), не раздробляя десяток; нужно на модели (пучки палочек) показать размен десятка на единицы.'],
    ], 'D',
    ["To'g'ri javob: 63 − 28 = 35. 45 natijasi tipik xato: 3 dan 8 ni ayirib bo'lmagani uchun o'quvchi 8 − 3 ni hisoblagan. Bu xona qiymatini tushunmaslik belgisi; yod olish emas, predmetli model (o'nlikni maydalash) kerak.",
     'Верный ответ: 63 − 28 = 35. Результат 45 — типичная ошибка: из 3 нельзя вычесть 8, и ученик вычислил 8 − 3. Это признак непонимания разрядного значения; нужна не зубрёжка, а предметная модель (размен десятка).']),

  mc('s2-v3-215', '2.1.5', { ...E, src: ['bikbayeva'] },
    ["O'quvchi 9 · 6 = 54 ekanini biladi, lekin 54 : 9 ni topa olmaydi. Ko'paytirish va bo'lishni bog'laydigan qaysi usul eng to'g'ri?", 'Ученик знает, что 9 · 6 = 54, но не может найти 54 : 9. Какой приём лучше всего связывает умножение и деление?'],
    [
      ["Bo'lish jadvalini alohida yod oldirish.", 'Отдельно выучить таблицу деления.'],
      ["Kalkulyatordan foydalanishga ruxsat berish.", 'Разрешить пользоваться калькулятором.'],
      ["«Sonlar uchligi» (6, 9, 54): bitta faktdan ikki ko'paytirish va ikki bo'lish misolini tuzish.", '«Тройка чисел» (6, 9, 54): по одному факту составить два примера на умножение и два на деление.'],
      ["54 dan 9 ni ketma-ket ayirishni har safar bajarish.", 'Каждый раз последовательно вычитать 9 из 54.'],
    ], 'C',
    ["Bo'lish — ko'paytirishga teskari amal: 9 · 6 = 54, 6 · 9 = 54, 54 : 9 = 6, 54 : 6 = 9. Uchlik (oila) modeli bitta ma'lum faktdan to'rtta faktni chiqarishga o'rgatadi. Ketma-ket ayirish bo'lish ma'nosini tushuntirishda foydali, lekin hisoblash usuli sifatida sekin.",
     'Деление — действие, обратное умножению: 9 · 6 = 54, 6 · 9 = 54, 54 : 9 = 6, 54 : 6 = 9. Модель «тройки» учит получать четыре факта из одного известного. Последовательное вычитание полезно для смысла деления, но как способ вычисления медленно.']),

  mc('s2-v3-216', '2.1.6', { ...E, d: 3, src: ['bikbayeva', 'math14'] },
    ["O'quvchi 72 : 3 ni shunday hisobladi: 72 = 60 + 12; 60 : 3 = 20; 12 : 3 = 4; javob 24. U qaysi xossadan foydalangan?", 'Ученик вычислил 72 : 3 так: 72 = 60 + 12; 60 : 3 = 20; 12 : 3 = 4; ответ 24. Каким свойством он воспользовался?'],
    [
      ["Yig'indini songa bo'lish", 'Деление суммы на число'],
      ["Ko'paytirishning o'rin almashtirish xossasi", 'Переместительное свойство умножения'],
      ["Sonni ko'paytmaga bo'lish", 'Деление числа на произведение'],
      ["Ko'paytirishning guruhlash xossasi", 'Сочетательное свойство умножения'],
    ], 'A',
    ["(60 + 12) : 3 = 60 : 3 + 12 : 3 = 20 + 4 = 24. Bo'linuvchi har biri 3 ga bo'linadigan qulay qo'shiluvchilarga ajratilgan. Tekshirish: 24 · 3 = 72.",
     '(60 + 12) : 3 = 60 : 3 + 12 : 3 = 20 + 4 = 24. Делимое разложено на удобные слагаемые, каждое из которых делится на 3. Проверка: 24 · 3 = 72.']),

  mc('s2-v3-217', '2.1.7', { ...E, d: 2, src: ['bikbayeva'] },
    ["99 · 7 ni og'zaki hisoblashning eng qulay usuli qaysi?", 'Какой способ устного вычисления 99 · 7 самый удобный?'],
    [
      ["99 · 7 = 90 · 7 + 9 · 7 = 630 + 63 = 693", '99 · 7 = 90 · 7 + 9 · 7 = 630 + 63 = 693'],
      ["99 · 7 = 99 + 99 + 99 + 99 + 99 + 99 + 99", '99 · 7 = 99 + 99 + 99 + 99 + 99 + 99 + 99'],
      ["99 · 7 = 100 · 7 − 1 · 7 = 700 − 7 = 693", '99 · 7 = 100 · 7 − 1 · 7 = 700 − 7 = 693'],
      ["99 · 7 = 9 · 7 + 9 · 7 = 126", '99 · 7 = 9 · 7 + 9 · 7 = 126'],
    ], 'C',
    ["99 ni 100 − 1 ko'rinishida yozib, ko'paytirishning ayirishga nisbatan taqsimot xossasidan foydalanish eng qisqa yo'l: 700 − 7 = 693. A ham to'g'ri, lekin ko'proq amal kerak; D — noto'g'ri (99 ≠ 9 + 9).",
     'Записать 99 как 100 − 1 и применить распределительное свойство умножения относительно вычитания — самый короткий путь: 700 − 7 = 693. A тоже верно, но требует больше действий; D неверно (99 ≠ 9 + 9).']),

  mc('s2-v3-218', '2.1.8', { ...E, d: 2, src: ['math14'] },
    ["4-sinf o'quvchilari 4 517, 3 672, 2 845 va 7 103 sonlarini 9 ga bo'linish belgisi bo'yicha tekshirmoqda. Qaysi biri 9 ga bo'linadi?", 'Четвероклассники проверяют числа 4 517, 3 672, 2 845 и 7 103 по признаку делимости на 9. Какое из них делится на 9?'],
    ['4 517', '7 103', '2 845', '3 672'], 'D',
    ["9 ga bo'linish belgisi: raqamlar yig'indisi 9 ga bo'linadi. 3 + 6 + 7 + 2 = 18 — bo'linadi (3 672 : 9 = 408). Boshqalar: 17, 19, 11 — bo'linmaydi.",
     'Признак делимости на 9: сумма цифр делится на 9. 3 + 6 + 7 + 2 = 18 — делится (3 672 : 9 = 408). У остальных суммы 17, 19, 11 — не делятся.']),

  mc('s2-v3-219', '2.1.9', { ...E, d: 3, src: ['bikbayeva', 'math14'] },
    ["Sonning 2/5 qismi 18 ga teng. Shu sonni toping.", 'Две пятых числа равны 18. Найдите это число.'],
    ['45', '36', '90', '27'], 'A',
    ["Qismi bo'yicha butunni topish: 18 : 2 = 9 (bir ulush, 1/5), 9 · 5 = 45. Tekshirish: 45 ning 2/5 qismi = 45 : 5 · 2 = 18. Kesma modeli (5 ta teng bo'lak, 2 tasi 18) ushbu ikki qadamni ko'rinadigan qiladi.",
     'Нахождение целого по его части: 18 : 2 = 9 (одна доля, 1/5), 9 · 5 = 45. Проверка: 2/5 от 45 = 45 : 5 · 2 = 18. Модель отрезка (5 равных частей, 2 из них — 18) делает оба шага наглядными.']),

  mc('s2-v3-2110', '2.1.10', { ...E, d: 4, src: ['math14', 'sinfoniyeva'] },
    ["Ustunli diagrammada shkala 0 dan emas, 50 dan boshlangan. A ustun 60 gacha, B ustun 70 gacha yetadi. O'quvchilar: «B ustun ikki baravar baland, demak B ikki baravar ko'p» deyishdi. To'g'ri xulosa qaysi?",
     'В столбчатой диаграмме шкала начинается не с 0, а с 50. Столбик A доходит до 60, столбик B — до 70. Ученики говорят: «Столбик B вдвое выше, значит, B в два раза больше». Какой вывод верен?'],
    [
      ["B ikki baravar ko'p — ustunlar shuni ko'rsatadi.", 'B в два раза больше — это видно по столбикам.'],
      ["B A dan 10 ga ko'p; ustun balandligi faqat shkala 0 dan boshlanganda qiymatlarga proporsional bo'ladi.", 'B больше A на 10; высота столбиков пропорциональна значениям, только если шкала начинается с 0.'],
      ["A va B teng, chunki ikkalasi 50 dan yuqori.", 'A и B равны, так как оба выше 50.'],
      ["Ma'lumot yetarli emas.", 'Данных недостаточно.'],
    ], 'B',
    ["Qiymatlar 60 va 70: farq 10, nisbat 70 : 60 ≈ 1,17. Ko'rinadigan ustun qismlari 10 va 20 bo'lgani uchun «ikki baravar» illyuziyasi paydo bo'ladi. Diagrammani o'qishda avval shkalaning boshlanishini tekshirish odatini shakllantirish kerak.",
     'Значения 60 и 70: разница 10, отношение 70 : 60 ≈ 1,17. Видимые части столбиков — 10 и 20, отсюда иллюзия «вдвое». При чтении диаграмм нужно формировать привычку сначала смотреть, с чего начинается шкала.']),

  mc('s2-v3-2111', '2.1.11', { ...E, d: 3, src: ['bikbayeva', 'abduhalimov'] },
    ["Masala: «Alida 12 ta marka bor, bu Validagidan 4 ta ko'p. Valida nechta marka bor?» Ko'p o'quvchilar 16 deb javob berdi. Sabab va yordam usuli qaysi?",
     'Задача: «У Али 12 марок, это на 4 больше, чем у Вали. Сколько марок у Вали?» Многие ученики ответили 16. В чём причина и как помочь?'],
    [
      ["O'quvchilar qo'shishni yaxshi bilmaydi — misollar yechdirish kerak.", 'Ученики плохо складывают — нужно решать примеры.'],
      ["«Ko'p» so'zi doim qo'shishni bildiradi, javob 16 to'g'ri.", 'Слово «больше» всегда означает сложение, ответ 16 верен.'],
      ["Masala bilvosita shaklda: «ko'p» so'zi bu yerda ayirishni talab qiladi. Kesmalar chizmasi bilan kim ko'proq ekanini aniqlab, 12 − 4 = 8 ni topish kerak.", 'Задача в косвенной форме: слово «больше» здесь требует вычитания. Нужно по схеме из отрезков установить, у кого больше, и найти 12 − 4 = 8.'],
      ["Masala sharti noto'g'ri tuzilgan.", 'Условие задачи составлено некорректно.'],
    ], 'C',
    ["Alida ko'p, demak Validagi son kichik: 12 − 4 = 8. Kalit so'zga («ko'p» → qo'shish) tayanib yechish bilvosita masalalarda xatoga olib keladi; kesmalar sxemasi miqdorlar munosabatini ko'rsatadi. Tekshirish: 8 + 4 = 12.",
     'У Али больше, значит, у Вали меньше: 12 − 4 = 8. Решение по ключевому слову («больше» → сложение) в косвенных задачах ведёт к ошибке; схема из отрезков показывает отношение величин. Проверка: 8 + 4 = 12.']),

  mc('s2-v3-221', '2.2.1', { ...E, d: 1, src: ['math14'] },
    ["Geometriya darsida o'quvchilar nuqta, kesma, nur va to'g'ri chiziq haqida to'rtta fikr aytdi. Ulardan qaysi biri to'g'ri?", 'На уроке геометрии ученики высказали четыре утверждения о точке, отрезке, луче и прямой. Какое из них верно?'],
    [
      ["Kesmaning uchlari yo'q.", 'У отрезка нет концов.'],
      ["Ikki nuqta orqali faqat bitta to'g'ri chiziq o'tkazish mumkin.", 'Через две точки можно провести только одну прямую.'],
      ["Nurning ikkita uchi bor.", 'У луча два конца.'],
      ["To'g'ri chiziq uzunligini chizg'ich bilan o'lchash mumkin.", 'Длину прямой можно измерить линейкой.'],
    ], 'B',
    ["Ikki nuqta orqali yagona to'g'ri chiziq o'tadi. Kesmaning ikki uchi bor, nurning — bitta (boshlang'ich nuqta), to'g'ri chiziq cheksiz, shuning uchun uni o'lchab bo'lmaydi; faqat kesmani o'lchash mumkin.",
     'Через две точки проходит единственная прямая. У отрезка два конца, у луча — один (начало), прямая бесконечна, поэтому её нельзя измерить; измерить можно только отрезок.']),

  mc('s2-v3-222', '2.2.2', { ...E, d: 3, src: ['bikbayeva', 'math14'] },
    ["O'quvchilar ikki burchakni tomonlarining uzunligi bo'yicha solishtiradi: «Tomonlari uzun burchak kattaroq». Qaysi usul bu xatoni eng yaxshi tuzatadi?",
     'Ученики сравнивают два угла по длине нарисованных сторон: «У какого стороны длиннее, тот угол больше». Какой приём лучше всего исправляет эту ошибку?'],
    [
      ["Burchak ta'rifini yod oldirish.", 'Заставить выучить определение угла.'],
      ["Tomonlarni chizg'ich bilan o'lchashni o'rgatish.", 'Научить измерять стороны угла линейкой.'],
      ["Faqat to'g'ri burchakni o'rganish bilan cheklanish.", 'Ограничиться изучением только прямого угла.'],
      ["Burchaklarni ust-ustiga qo'yib (shaffof qog'ozda) va ikki qog'oz tasmadan yasalgan «burchak modeli»ni ochib-yopib, kattalik tomonlar orasidagi ochiqlikka bog'liqligini ko'rsatish.", 'Наложить углы друг на друга (на кальке) и, раздвигая модель угла из двух полосок, показать, что величина зависит от раствора между сторонами.'],
    ], 'D',
    ["Burchak kattaligi tomonlar uzunligiga emas, ularning bir-biridan qanchalik ochilganiga bog'liq; tomonlarni uzaytirish burchakni o'zgartirmaydi. Ust-ustiga qo'yish va harakatlanuvchi model buni amalda ko'rsatadi.",
     'Величина угла зависит не от длины сторон, а от того, насколько они раздвинуты; продление сторон угол не меняет. Наложение и подвижная модель показывают это на практике.']),

  mc('s2-v3-223', '2.2.3', { ...E, d: 3, src: ['math14'] },
    ["O'quvchilar to'rtburchaklar sinflanishini sxemada ko'rsatmoqda. Kvadrat, romb va to'g'ri to'rtburchak o'rtasidagi munosabat haqidagi qaysi fikr to'g'ri?", 'Ученики показывают на схеме классификацию четырёхугольников. Какое утверждение о связи квадрата, ромба и прямоугольника верно?'],
    [
      ["Har qanday kvadrat — romb.", 'Любой квадрат — ромб.'],
      ["Har qanday romb — kvadrat.", 'Любой ромб — квадрат.'],
      ["Har qanday to'g'ri to'rtburchak — kvadrat.", 'Любой прямоугольник — квадрат.'],
      ["Rombning barcha burchaklari to'g'ri.", 'У ромба все углы прямые.'],
    ], 'A',
    ["Romb — barcha tomonlari teng to'rtburchak. Kvadratning barcha tomonlari teng, demak u romb (va to'g'ri to'rtburchak). Teskarisi noto'g'ri: burchaklari to'g'ri bo'lmagan romb kvadrat emas.",
     'Ромб — четырёхугольник, у которого все стороны равны. У квадрата все стороны равны, значит, он ромб (и прямоугольник). Обратное неверно: ромб без прямых углов квадратом не является.']),

  mc('s2-v3-224', '2.2.4', { ...E, d: 3, src: ['math14'] },
    ["Radiusi 2 sm bo'lgan uchta bir xil aylana bir qatorda bir-biriga tegib turibdi va to'g'ri to'rtburchak ichiga joylashgan (to'rtburchak tomonlariga ham tegadi). To'g'ri to'rtburchakning uzunligi qancha?",
     'Три одинаковые окружности радиусом 2 см лежат в ряд, касаясь друг друга, внутри прямоугольника и касаются его сторон. Чему равна длина прямоугольника?'],
    [['6 sm', '6 см'], ['8 sm', '8 см'], ['12 sm', '12 см'], ['24 sm', '24 см']], 'C',
    ["Diametr = 2 · 2 = 4 sm. Uzunlik bo'ylab uchta diametr: 3 · 4 = 12 sm (kengligi — bitta diametr, 4 sm). Tipik xato — radiuslarni qo'shish (6 sm).",
     'Диаметр = 2 · 2 = 4 см. По длине укладываются три диаметра: 3 · 4 = 12 см (ширина — один диаметр, 4 см). Типичная ошибка — сложить радиусы (6 см).']),

  mc('s2-v3-225', '2.2.5', { ...E, d: 4, src: ['math14', 'abduhalimov'] },
    ["3 × 3 × 3 kub 27 ta birlik kubchadan yig'ilib, tashqaridan bo'yaldi. Nechta kubcha aynan ikki tomondan bo'yalgan?",
     'Куб 3 × 3 × 3 сложен из 27 единичных кубиков и покрашен снаружи. Сколько кубиков окрашено ровно с двух сторон?'],
    ['8', '1', '6', '12'], 'D',
    ["Ikki tomondan bo'yalgan kubchalar qirralarning o'rtasida turadi: 12 qirra × 1 = 12. Tekshirish: 8 (uch tomon, uchlarida) + 12 (ikki tomon) + 6 (bir tomon, yoqlar markazi) + 1 (bo'yalmagan, markaz) = 27.",
     'Кубики, окрашенные с двух сторон, стоят в середине рёбер: 12 рёбер × 1 = 12. Проверка: 8 (три грани, в вершинах) + 12 (две грани) + 6 (одна грань, центры граней) + 1 (неокрашенный, центр) = 27.']),

  mc('s2-v3-231', '2.3.1', { ...E, d: 2, src: ['math14', 'sinfoniyeva'] },
    ["1 dan 20 gacha bo'lgan sonlar orasida A — juft sonlar, B — 3 ga bo'linadigan sonlar. A va B kesishmasida nechta son bor?",
     'Среди чисел от 1 до 20: A — чётные числа, B — числа, делящиеся на 3. Сколько чисел в пересечении A и B?'],
    ['6', '3', '10', '2'], 'B',
    ["Kesishmada ham juft, ham 3 ga bo'linadigan, ya'ni 6 ga bo'linadigan sonlar: 6, 12, 18 — 3 ta. Eyler–Venn diagrammasida bu sonlar ikki doira umumiy qismiga yoziladi.",
     'В пересечении — числа, одновременно чётные и делящиеся на 3, то есть делящиеся на 6: 6, 12, 18 — три числа. На диаграмме Эйлера–Венна их записывают в общую часть двух кругов.']),

  mc('s2-v3-232', '2.3.2', { ...E, d: 3, src: ['math14'] },
    ["Mantiq darsida o'quvchilar bo'linish va figuralar haqidagi to'rt mulohazani qarshi misol izlab tekshirmoqda. Qaysi mulohaza rost?", 'На уроке логики ученики проверяют четыре высказывания о делимости и фигурах, подбирая контрпримеры. Какое высказывание истинно?'],
    [
      ["Barcha juft sonlar 10 dan katta.", 'Все чётные числа больше 10.'],
      ["Agar son 2 ga bo'linsa, u 4 ga ham bo'linadi.", 'Если число делится на 2, то оно делится и на 4.'],
      ["Agar son 4 ga bo'linsa, u 2 ga ham bo'linadi.", 'Если число делится на 4, то оно делится и на 2.'],
      ["To'g'ri to'rtburchak bo'lmagan kvadrat bor.", 'Существует квадрат, который не является прямоугольником.'],
    ], 'C',
    ["4 = 2 · 2, shuning uchun 4 ga bo'linadigan son 2 ga ham bo'linadi. B yolg'on: 6 — qarshi misol. A yolg'on: 2, 4. D yolg'on: har bir kvadrat to'g'ri to'rtburchak. Umumiy mulohazani rad etish uchun bitta qarshi misol yetarli.",
     '4 = 2 · 2, поэтому число, делящееся на 4, делится и на 2. B ложно: контрпример 6. A ложно: 2, 4. D ложно: каждый квадрат — прямоугольник. Чтобы опровергнуть общее высказывание, достаточно одного контрпримера.']),

  mc('s2-v3-233', '2.3.3', { ...E, d: 2, src: ['math14', 'abduhalimov'] },
    ["Lolada 3 ta bluzka va 4 ta yubka bor. «Bluzka + yubka» to'plamidan nechta turli kiyim tanlash mumkin?",
     'У Лолы 3 блузки и 4 юбки. Сколько разных комплектов «блузка + юбка» она может составить?'],
    ['12', '7', '3', '24'], 'A',
    ["Har bir bluzkaga 4 ta yubka mos keladi: 3 · 4 = 12 (ko'paytirish qoidasi). Imkoniyatlar daraxtida 3 ta shox, har biridan 4 tadan — jami 12 ta uch. Tipik xato — qo'shish (7).",
     'К каждой блузке подходит 4 юбки: 3 · 4 = 12 (правило произведения). В дереве возможностей 3 ветки, от каждой по 4 — всего 12 концов. Типичная ошибка — сложение (7).']),

  mc('s2-v3-235', '2.3.5', { ...E, d: 4, src: ['math14', 'abduhalimov'] },
    ["Sinfdagi 7 o'quvchining har biri «Men sinfdoshlarimdan aynan 3 tasi bilan do'stman» dedi (do'stlik o'zaro). Bunday bo'lishi mumkinmi?",
     'Каждый из 7 учеников класса сказал: «Я дружу ровно с 3 одноклассниками» (дружба взаимна). Может ли так быть?'],
    [
      ["Ha, har kim 3 kishi bilan do'st bo'lishi mumkin.", 'Да, каждый может дружить с тремя.'],
      ["Ma'lumot yetarli emas.", 'Данных недостаточно.'],
      ["Faqat o'quvchilar soni 3 ga bo'linsa mumkin.", 'Можно, только если число учеников делится на 3.'],
      ["Yo'q: graf uchlari darajalarining yig'indisi 7 · 3 = 21 — toq, lekin u har doim juft (har bir qirra ikki uchga ega).", 'Нет: сумма степеней вершин графа 7 · 3 = 21 — нечётна, а она всегда чётна (у каждого ребра два конца).'],
    ], 'D',
    ["O'quvchilar — graf uchlari, do'stlik — qirralar. Har bir qirra ikki uchning darajasiga 1 dan qo'shadi, shuning uchun darajalar yig'indisi = 2 · (qirralar soni) — juft. 21 toq, demak bunday bo'lishi mumkin emas.",
     'Ученики — вершины графа, дружба — рёбра. Каждое ребро добавляет по 1 к степеням двух вершин, поэтому сумма степеней = 2 · (число рёбер) — чётное число. 21 нечётно, значит, так быть не может.']),

  mc('s2-v3-236', '2.3.6', { ...E, d: 4, src: ['math14', 'abduhalimov'] },
    ["Sinfda 30 o'quvchi. Diktantda Ali 13 ta xato qildi, qolgan 29 o'quvchi esa undan kam. Bir xil sondagi xato qilgan o'quvchilardan eng kamida nechtasi albatta topiladi?",
     'В классе 30 учеников. В диктанте Али сделал 13 ошибок, а остальные 29 учеников — меньше. Сколько учеников с одинаковым числом ошибок найдётся наверняка (наибольшее гарантированное число)?'],
    ['3', '2', '4', '13'], 'A',
    ["Qolgan 29 o'quvchining xatolar soni 0 dan 12 gacha — 13 ta «quti». 29 = 13 · 2 + 3, ya'ni har qutiga ko'pi bilan 2 tadan joylasak, 26 tasigina sig'adi; demak qaysidir qutida kamida 3 o'quvchi. 4 ni kafolatlab bo'lmaydi: 13 · 3 = 39 ≥ 29.",
     'Число ошибок у остальных 29 учеников — от 0 до 12, это 13 «ящиков». 29 = 13 · 2 + 3: если класть не больше двух в ящик, поместится только 26; значит, в каком-то ящике не меньше трёх учеников. Четырёх гарантировать нельзя: 13 · 3 = 39 ≥ 29.']),

  mc('s2-v3-237', '2.3.7', { ...E, d: 3, src: ['math14', 'abduhalimov'] },
    ["3 litrli va 5 litrli idishlar hamda jo'mrak bor. 4 litr suvni qanday o'lchash mumkin?",
     'Есть сосуды на 3 л и 5 л и кран с водой. Как отмерить 4 л?'],
    [
      ["3 l ni ikki marta to'ldirib, 5 l ga quyish — 5 l da 4 l bo'ladi.", 'Дважды наполнить 3 л и перелить в 5 л — в 5 л будет 4 л.'],
      ["5 l ni to'ldirib, 3 l ga quyish (5 l da 2 l qoladi); 3 l ni bo'shatib, unga 2 l ni quyish; 5 l ni to'ldirib, 3 l to'lguncha quyish — 5 l idishda 4 l qoladi.", 'Наполнить 5 л, перелить в 3 л (в 5 л останется 2 л); вылить 3 л и перелить туда 2 л; наполнить 5 л и доливать 3 л до полного — в 5 л останется 4 л.'],
      ["5 l ni to'ldirib, ko'z bilan chamalab 1 l ni to'kish.", 'Наполнить 5 л и на глаз вылить 1 л.'],
      ["Bu idishlar bilan 4 l ni o'lchab bo'lmaydi.", 'Этими сосудами отмерить 4 л нельзя.'],
    ], 'B',
    ["Holatlar (5 l; 3 l): (5; 0) → (2; 3) → (2; 0) → (0; 2) → (5; 2) → (4; 3). A noto'g'ri: ikkinchi marta 5 l idishga faqat 2 l sig'adi, u to'ladi (5 l, 4 emas), 3 l da 1 l qoladi. Holatlar jadvali — bunday masalalarni yechishning asosiy vositasi.",
     'Состояния (5 л; 3 л): (5; 0) → (2; 3) → (2; 0) → (0; 2) → (5; 2) → (4; 3). A неверно: во второй раз в 5 л поместится только 2 л, сосуд заполнится (5 л, а не 4), в 3 л останется 1 л. Таблица состояний — основной инструмент решения таких задач.']),

  mc('s2-v3-239', '2.3.9', { ...E, d: 2, src: ['math14'] },
    ["Oydin, Bekzod va Sardor olma, nok va olxo'ri yedi (har biri bittadan, har xil meva). Oydin olma ham, nok ham yemadi. Bekzod olma yemadi. Olmani kim yedi?",
     'Ойдин, Бекзод и Сардор съели яблоко, грушу и сливу (каждый — один разный фрукт). Ойдин не ела ни яблоко, ни грушу. Бекзод не ел яблоко. Кто съел яблоко?'],
    [['Oydin', 'Ойдин'], ['Bekzod', 'Бекзод'], ['Sardor', 'Сардор'], ["Aniqlab bo'lmaydi", 'Определить нельзя']], 'C',
    ["Jadval: Oydin — olma «−», nok «−» → olxo'ri. Bekzod — olma «−», olxo'ri band → nok. Sardorga olma qoladi. Har bir satr va ustunda bitta «+» bo'lishi kerak — matritsa usulining asosiy qoidasi.",
     'Таблица: Ойдин — яблоко «−», груша «−» → слива. Бекзод — яблоко «−», слива занята → груша. Сардору остаётся яблоко. В каждой строке и каждом столбце ровно один «+» — главное правило матричного метода.']),
];
