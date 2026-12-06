// Batch 8 sources and claim registry for this course.
// Source.level: 'accessed' = opened; 'reviewed' = relevant sections read (give `sections`). Never mark more than was done.
// Claims: every key fact taught in a batch-8 lesson (and resolved/unresolved earlier doubts) with its evidence status.
import type { Claim, Source } from '../../../core/types';

const C = '2026-12-01';
const rv = (id: string, title: string, url: string, sections: string, extra: Partial<Source> = {}): Source =>
  ({ id, title, url, kind: 'textbook', accessed: true, checkedAt: C, level: 'reviewed', sections, ...extra });

export const MATH5_SOURCES: Source[] = [
  rv('m5-bikbayeva4', "Bikbayeva N.U. Matematika: umumiy o'rta ta'lim maktablarining 4-sinfi uchun darslik (5-nashr). Toshkent: O'qituvchi, 2020", 'https://static.oliygoh.uz/uploads/4/4-matematika.pdf',
    "Bosma sahifalar: 21, 73, 104 (bitta narsaning bahosi/narxi, miqdori va umumiy narxi jadvallari); 27–28 (o'tkir, to'g'ri va o'tmas burchakli uchburchaklar); 29 (turli tomonli, teng tomonli, teng yonli uchburchak); 118 (ish unumi); 152–160 (O'nli kasrlar: yozish, oddiy kasrga aylantirish, taqqoslash, ustun usulida qo'shish va ayirish); 172–174 (ko'pyoq, yoq, qirra, uch; to'g'ri burchakli parallelepiped); 179–186 (yuz o'lchov birliklari mm², cm², dm², m², km²; paletka; 184-bet 6-masala — birgalikda ishlash)",
    { author: 'Bikbayeva N.U.', year: '2020' }),
  rv('m5-aha5', "Matematika 5-sinf, 1-qism («AHA! Matematika»), o'zbek maktablari uchun, 2024-yil nashri", 'https://static.oliygoh.uz/uploads/darsliklar/5/matematika-5-sinf-uz-1-qism.pdf',
    "Bosma sahifalar: 96–97 (uchburchak yuzi mos to'g'ri to'rtburchak yuzining yarmi); 103–104 (to'g'ri to'rtburchak va uchburchaklardan tuzilgan murakkab shakllar yuzi — qo'shish va ayirish usullari); 140–147 (nisbat tushunchasi, «4 : 1 ni '4 ga 1' deb o'qiymiz», nisbatlarda o'lchov birliklari ko'rsatilmaydi); 146–147 (teng kuchli nisbatlar, qisqarmas ko'rinish); 157–158 (jami miqdorni nisbatga ko'ra qismlarga bo'lish, bo'laklar modeli)",
    { year: '2024' }),
  rv('m5-geo7', "Xaydarov B., Tashtemirova N., Asrorov I. Geometriya 7-sinf: darslik. Toshkent: Respublika ta'lim markazi, 2022", 'https://static.oliygoh.uz/uploads/darsliklar/7/geometriya-7-sinf-uz.pdf',
    "PDF sahifalari: 21 (aylana, radius, vatar — aylananing ikki nuqtasini tutashtiruvchi kesma, diametr — markazdan o'tuvchi vatar); 29–31 (burchak, yoyiq burchak — tomonlari bir-birini to'ldiruvchi nurlar, 180°); 45–46 (to'g'ri, o'tkir, o'tmas burchaklar; qo'shni va vertikal burchaklar); 72–73 (ko'pburchak — o'z-o'zini kesmaydigan yopiq siniq chiziq; teng tomonli, teng yonli, turli tomonli uchburchaklar); 126 (to'rtburchak burchaklari yig'indisi 360°)",
    { author: 'Xaydarov B., Tashtemirova N., Asrorov I.', year: '2022' }),
  rv('m5-decimal-ru', 'Википедия: Десятичная дробь', 'https://ru.wikipedia.org/wiki/Десятичная_дробь',
    'Вводная часть (определение, разряды); «Конечные дроби» (p/10^s, знаменатель только с множителями 2 и 5); «Произношение десятичных дробей»; «Неоднозначность представления» (нули в конце)'),
  rv('m5-decimal-en', 'Wikipedia: Decimal', 'https://en.wikipedia.org/wiki/Decimal',
    'Section 2 Decimal notation (decimal separator: dot or comma); section 3 Decimal fractions (denominator a power of ten); 6.1 History of decimal fractions (al-Kashi, Stevin 1585)'),
  rv('m5-proportion-ru', 'Википедия: Пропорция (математика)', 'https://ru.wikipedia.org/wiki/Пропорция_(математика)',
    'Вводная часть (a : b = c : d, крайние и средние члены); «Основные свойства пропорций» (ad = bc)'),
  rv('m5-percent-ru', 'Википедия: Процент', 'https://ru.wikipedia.org/wiki/Процент',
    'Вводная часть (одна сотая доля, пример 17 % от 500 кг); «Происхождение» (per centum); «Соотношение процентов и десятичных дробей»; «Процентный пункт»'),
  rv('m5-proportionality-ru', 'Википедия: Пропорциональность', 'https://ru.wikipedia.org/wiki/Пропорциональность',
    '«Коэффициент пропорциональности»; «Прямо пропорциональные величины» (y = kx, пример с массой керосина); «Обратная пропорциональность» (y = k/x)'),
  rv('m5-euler-path-ru', 'Википедия: Эйлеров путь', 'https://ru.wikipedia.org/wiki/Эйлеров_путь',
    'Определения (эйлеров путь и цикл); «В неориентированном графе» (связный граф, 0 или 2 вершины нечётной степени); упоминание задачи о кёнигсбергских мостах'),
  rv('m5-handshake-en', 'Wikipedia: Handshaking lemma', 'https://en.wikipedia.org/wiki/Handshaking_lemma',
    'Definitions and statement (degree sum = 2 × edges; number of odd-degree vertices is even); attribution to Euler 1736 (Seven Bridges of Königsberg)'),
  rv('m5-pouring-en', 'Wikipedia: Water pouring puzzle', 'https://en.wikipedia.org/wiki/Water_pouring_puzzle',
    'Rules (unmarked jugs, pour until source empty or destination full); Standard example (8, 5, 3 → 4, 4 in 7 steps); Variant with taps and sinks; solvability via Bézout: target a multiple of the gcd of capacities; history (Bachet)'),
  rv('m5-balance-en', 'Wikipedia: Balance puzzle', 'https://en.wikipedia.org/wiki/Balance_puzzle',
    'Nine-coin problem and its solution (3 × 3 = 9 coins in two weighings); table: up to 3^n coins in n weighings when the odd coin is known to be lighter; three outcomes of each weighing'),
  rv('m5-triangle-ru', 'Википедия: Треугольник', 'https://ru.wikipedia.org/wiki/Треугольник',
    'Классификация по углам и по сторонам; сумма углов 180°; неравенство треугольника; площадь прямоугольного треугольника S = ab/2'),
  rv('m5-quad-ru', 'Википедия: Четырёхугольник', 'https://ru.wikipedia.org/wiki/Четырёхугольник',
    'Классификация: параллелограмм (прямоугольник, ромб), квадрат, трапеция; квадрат — одновременно прямоугольник и ромб; сумма углов 360°'),
  rv('m5-area-ru', 'Википедия: Площадь', 'https://ru.wikipedia.org/wiki/Площадь',
    '«Определение понятия площади» → «Свойства» (аддитивность, инвариантность, нормировка); «Единицы измерения площади» (ар = 100 м², гектар = 10 000 м²); «Формулы вычисления площадей простейших фигур» (S = ah/2)'),
];

const sup = (id: string, lesson: string, claim: string, sourceIds: string[]): Claim => ({ id, lesson, claim, status: 'supported', sourceIds });
const cau = (id: string, lesson: string, claim: string, sourceIds: string[], note: string): Claim => ({ id, lesson, claim, status: 'cautious', sourceIds, note });

export const MATH5_CLAIMS: Claim[] = [
  // 1. decimals
  sup('m5c-dc-1', 'math-decimals', "O'nli kasr — maxraji 10, 100, 1000, ... bo'lgan kasrning vergulli yozuvi; maxrajdagi nollar soni verguldan keyingi raqamlar soniga teng", ['m5-bikbayeva4', 'm5-decimal-ru']),
  sup('m5c-dc-2', 'math-decimals', "O'nli kasrlar xona birliklari bo'yicha taqqoslanadi; kasr qismining oxiridagi nollar qiymatni o'zgartirmaydi (0,7 = 0,70)", ['m5-bikbayeva4', 'm5-decimal-ru']),
  sup('m5c-dc-3', 'math-decimals', "O'nli kasrlar 4-sinf darsligida (yozish, taqqoslash, qo'shish, ayirish) o'rganiladi", ['m5-bikbayeva4']),
  sup('m5c-dc-4', 'math-decimals', 'Ajratuvchi belgi: ba\'zi mamlakatlarda vergul, ingliz tilli mamlakatlarda nuqta; Stevin 1585-yilda o\'nli kasrlar haqida kitob nashr etgan', ['m5-decimal-en']),
  // 2. decimal operations
  sup('m5c-do-1', 'math-decimal-ops', "O'nli kasrlarni qo'shish va ayirish ustun usulida: butun qism butun qism ostiga, o'ndan birlar o'ndan birlar ostiga; kasr qismlari nol yozib tenglashtiriladi (4,6 = 4,60)", ['m5-bikbayeva4']),
  cau('m5c-do-2', 'math-decimal-ops', "O'nli kasrni natural songa ko'paytirish va bo'lish, 10/100/1000 ga ko'paytirishda vergulni ko'chirish qoidalari", ['m5-decimal-ru'],
    "Qoidalar o'nli kasr ta'rifidan (p/10^s) keltirib chiqarilgan va test bilan tekshirilgan; ularni bayon qiluvchi darslik bo'limi (5-sinf) ochib o'qilmagan, shuning uchun 'reviewed' manba ko'rsatilmadi."),
  // 3. ratio
  sup('m5c-ra-1', 'math-ratio-intro', "Nisbat a : b ko'rinishida yoziladi («a ga b»), nisbatlarda o'lchov birliklari ko'rsatilmaydi", ['m5-aha5']),
  sup('m5c-ra-2', 'math-ratio-intro', "Hadlarni umumiy bo'luvchiga bo'lish teng kuchli nisbat beradi (12 : 8 = 6 : 4 = 3 : 2); qisqarmas ko'rinish", ['m5-aha5']),
  sup('m5c-ra-3', 'math-ratio-intro', "Jami miqdorni m : n nisbatda bo'lish: m + n teng bo'lak, bitta bo'lak = jami : (m + n)", ['m5-aha5']),
  // 4. proportion
  sup('m5c-pp-1', 'math-proportion', "Proporsiya — ikki nisbatning tengligi a : b = c : d; a va d — chetki, b va c — o'rta hadlar; asosiy xossa: a · d = b · c", ['m5-proportion-ru']),
  cau('m5c-pp-2', 'math-proportion', "O'zbekcha atamalar: «proporsiya», «chetki hadlar», «o'rta hadlar»", ['m5-proportion-ru'],
    "Atamalarning ruscha mosliklari («крайние/средние члены») manbada tasdiqlangan; o'zbekcha shakllar proporsiya mavzusidagi o'zbek darsligi (6-sinf) bilan solishtirilmagan."),
  // 5. percent
  sup('m5c-pc-1', 'math-percent', "Foiz — yuzdan bir ulush (1 % = 1/100 = 0,01); so'z lotincha per centum — «yuzdan»; misol: 500 kg ning 17 % i 85 kg", ['m5-percent-ru']),
  sup('m5c-pc-2', 'math-percent', "Foizni o'nli kasrga aylantirish uchun 100 ga bo'linadi (25 % = 0,25); foiz punkti foizlar ayirmasini bildiradi", ['m5-percent-ru', 'm5-decimal-ru']),
  // 6. proportionality
  sup('m5c-pl-1', 'math-proportionality', "To'g'ri proporsionallik y = kx (nisbat y : x o'zgarmas), teskari proporsionallik y = k/x (ko'paytma x · y o'zgarmas); k — proporsionallik koeffitsienti", ['m5-proportionality-ru']),
  cau('m5c-pl-2', 'math-proportionality', "To'g'ri proporsional bog'liqlik grafigi koordinata boshidan o'tuvchi to'g'ri chiziq; «doimiy to'lov + har birlik uchun to'lov» bog'liqligi proporsional emas", ['m5-proportionality-ru'],
    "Grafik haqidagi gap y = kx ta'rifidan kelib chiqadi va test bilan tekshirilgan (9000/2 ≠ 13000/4), lekin manbaning grafik bo'limi alohida o'qilmagan."),
  // 7. price, quantity, cost
  sup('m5c-pq-1', 'math-price-cost', "Narx, miqdor va qiymat «bitta narsaning narxi | miqdori | umumiy narxi» jadvali bilan yechiladi; qiymat = narx × miqdor", ['m5-bikbayeva4']),
  cau('m5c-pq-2', 'math-price-cost', "Atamalar: «narx» va «baho», «qiymat» va «umumiy narx»", ['m5-bikbayeva4'],
    "4-sinf darsligining turli sahifalarida (21, 73, 104) «bahosi» va «narxi» almashinib keladi; darsda ikkala shakl qavsda berilgan. Yagona atama bo'yicha rasmiy me'yor topilmadi."),
  // 8. joint work
  sup('m5c-jw-1', 'math-joint-work', "Ish unumi — vaqt birligida bajariladigan ish; ish = unum × vaqt", ['m5-bikbayeva4']),
  sup('m5c-jw-2', 'math-joint-work', "Birgalikdagi ish masalasi darslikda bor (184-bet, 6-masala); birgalikda ishlashda unumlar qo'shiladi", ['m5-bikbayeva4']),
  // 9. polygons
  sup('m5c-pg-1', 'math-polygons', "Uchburchaklar burchaklari bo'yicha (o'tkir, to'g'ri, o'tmas burchakli) va tomonlari bo'yicha (turli tomonli, teng yonli, teng tomonli) turlarga bo'linadi; ko'pburchak — o'z-o'zini kesmaydigan yopiq siniq chiziq", ['m5-bikbayeva4', 'm5-geo7']),
  sup('m5c-pg-2', 'math-polygons', "Uchburchak burchaklari yig'indisi 180°, to'rtburchakniki 360°; uchburchak tengsizligi; kvadrat — ham to'g'ri to'rtburchak, ham romb", ['m5-triangle-ru', 'm5-quad-ru', 'm5-geo7']),
  cau('m5c-pg-3', 'math-polygons', "n-burchak diagonallari soni n(n − 3)/2", [],
    "Formula darsda sanash orqali keltirib chiqarilgan va test n = 3…12 uchun ochiq sanab tekshiradi; uni bayon qiluvchi manba ochib o'qilmagan."),
  // 10. composite areas
  sup('m5c-ca-1', 'math-area-composite', "Murakkab shakl yuzi bo'laklarga ajratib qo'shish yoki to'ldirib ayirish bilan topiladi; uchburchak yuzi mos to'g'ri to'rtburchak yuzining yarmi", ['m5-aha5']),
  sup('m5c-ca-2', 'math-area-composite', "Yuz qo'shiluvchan va siljitishda o'zgarmaydi; uchburchak yuzi S = ah/2, to'g'ri burchakli uchburchakda S = ab/2", ['m5-area-ru', 'm5-triangle-ru']),
  cau('m5c-ca-3', 'math-area-composite', "Paletka bilan taxminiy yuz: to'la kataklar + chala kataklarning yarmi", ['m5-bikbayeva4'],
    "Paletka 4-sinf darsligida (179–186-betlar) bor; chala kataklarni yarimdan hisoblash qoidasi darslik matnida aynan shu so'zlar bilan tekshirilmagan, shuning uchun darsda «keng tarqalgan taxminiy qoida» deb berilgan."),
  // 11. graphs
  sup('m5c-gr-1', 'math-graphs', "Darajalar yig'indisi qirralar sonining ikki baravariga teng; toq darajali uchlar soni juft (Eyler, 1736, Kyonigsberg ko'priklari)", ['m5-handshake-en']),
  sup('m5c-gr-2', 'math-graphs', "Bog'langan grafda Eyler yo'li toq darajali uchlar 0 yoki 2 ta bo'lganda mavjud; 2 ta bo'lsa, yo'l ularning birida boshlanib, ikkinchisida tugaydi", ['m5-euler-path-ru']),
  cau('m5c-gr-3', 'math-graphs', "O'zbekcha atamalar: «graf», «uch», «qirra», «uchning darajasi»", ['m5-euler-path-ru'],
    "Bank topshiriqlarida «uchlar», «qirralar» ishlatilgan; o'zbek tilidagi diskret matematika darsligi bilan solishtirilmagan. Ruscha mosliklar (вершина, ребро, степень) manbada tasdiqlangan."),
  // 12. weighing and pouring
  sup('m5c-wg-1', 'math-weighing', "Toshsiz tarozida har tortishning uch natijasi bor; yengil tanga ma'lum bo'lsa, n tortishda 3^n tagacha tangadan topiladi (9 tanga — 2 tortish)", ['m5-balance-en']),
  sup('m5c-wg-2', 'math-weighing', "Quyish masalasi qoidalari (belgisiz idishlar, to'lguncha yoki bo'shaguncha quyish); jo'mrak va to'kish joyi bo'lsa, olinadigan miqdor sig'imlar EKUBiga karrali", ['m5-pouring-en']),
  cau('m5c-wg-3', 'math-weighing', "Soxta tanga yengil yoki og'irligi noma'lum bo'lsa, 3^n bahosi to'g'ridan-to'g'ri qo'llanmaydi", ['m5-balance-en'],
    "Darsda faqat sifat jihatdan aytilgan; bu variantning aniq chegaralari manbaning ko'rib chiqilgan bo'limlariga kirmaydi."),
  // earlier doubts: Uzbek terminology used in batch-7 lessons
  sup('m5c-old-angle-1', 'math-angles', "«Yoyiq burchak» — tomonlari bir-birini to'ldiruvchi nurlardan iborat burchak, 180°; «o'tkir», «to'g'ri», «o'tmas» burchak atamalari", ['m5-geo7', 'm5-bikbayeva4']),
  cau('m5c-old-angle-2', 'math-angles', "«To'la burchak» (360°) atamasi", ['m5-geo7'],
    "7-sinf Geometriya (2022), 4-sinf (2020) va 5-sinf (2024) darsliklarida bu atama topilmadi; ruscha «полный угол» standart. Tavsiya: o'zbekcha matnda «to'la burchak (360°, to'liq aylanish)» qoldirilib, «darsliklarda kam uchraydi» degan izoh berilsin yoki faqat «360° li burchak, to'liq aylanish» deb yozilsin."),
  sup('m5c-old-circle-1', 'math-circle', "«Vatar» — aylananing ikki nuqtasini tutashtiruvchi kesma; markazdan o'tuvchi vatar — diametr", ['m5-geo7']),
  sup('m5c-old-solids-1', 'math-solids', "Ko'pyoq — sirti ko'pburchaklardan iborat shakl; ko'pburchaklar — yoqlar, ularning tomonlari — qirralar, uchlari — ko'pyoqning uchlari; «to'g'ri burchakli parallelepiped»", ['m5-bikbayeva4']),
  cau('m5c-old-solids-2', 'math-solids', "To'g'ri burchakli parallelepipedning nomlanishi", ['m5-aha5', 'm5-bikbayeva4'],
    "4-sinf darsligi (2020) «to'g'ri burchakli parallelepiped» deydi, 5-sinf «AHA! Matematika» (2024) mundarijasida «kuboid» atamasi ishlatilgan. Tavsiya: math-solids va math-volume darslarida «(yangi darsliklarda: kuboid)» izohini qo'shish."),
  cau('m5c-old-units-1', 'math-units', "Uzunlik birliklarining o'zbekcha qisqartmasi («sm», «dm», «mm»)", ['m5-bikbayeva4', 'm5-aha5', 'm5-geo7'],
    "Ko'rilgan barcha darsliklar (2020, 2022, 2024) xalqaro «cm», «h», «min» belgilarini ishlatadi; kursda «sm» yozilgan. Xato emas, lekin o'qituvchi darslikdagi «cm» bilan tanish bo'lishi uchun birliklar darsiga «(darsliklarda: cm)» izohi tavsiya etiladi."),
];
