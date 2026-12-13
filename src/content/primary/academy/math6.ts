// Mathematics — batch 9 (v0.9): second lessons for syllabus items that had a single lesson:
// number concept and Roman numerals, mental strategies, lines and circles, nets/surface/measurement,
// three-set Venn and knights-and-knaves, trees and graphs, table method and working backward,
// pigeonhole and weighing, sequences. Every numeric / countable answer is re-solved in math6.test.ts.
import { B, cq, lesson, oq } from './build';

const S = ['math14', 'bikbayeva', 'jumayev2020', 'tojiyev2012'];
const M = (lessonId: string, src: string[]) => ({ lang: 'both' as const, lesson: lessonId, src: [...S, ...src] });

/* ======================= 1. Number concept, counting stages, Roman numerals ======================= */
const NC = 'math-counting-roman';
const NC_SRC = ['m6-positional-ru', 'm6-roman-ru', 'm6-natural-ru'];
export const MATH_COUNTING_ROMAN = lesson({
  id: NC, module: 'math-num', level: 'core', stage: 'C', minutes: 24, codes: ['2.1.1', '2.1.3'], requires: ['math-number-systems'], sourceIds: [...S, ...NC_SRC],
  title: ["Son tushunchasi, sanash bosqichlari va rim raqamlari", 'Понятие числа, этапы счёта и римские цифры'],
  blocks: [
    B.intro(["1-sinf o'quvchisi 7 ta qalamni «bir, ikki, ... yetti» deb to'g'ri sanaydi. O'qituvchi «Nechta qalam?» deb so'rasa, bola yana boshidan sanay boshlaydi. 3-sinfda esa soat siferblatidagi IX va XI ni adashtiradi. Ikkala holat ham son tushunchasi qanday shakllanishini bilmaslikdan kelib chiqadi.", 'Первоклассник правильно считает 7 карандашей: «один, два, ... семь». На вопрос «Сколько карандашей?» он снова начинает считать сначала. А в 3 классе ученик путает IX и XI на циферблате. Обе ситуации — следствие того, что учитель не учёл, как формируется понятие числа.']),
    B.definition(["**Natural son** — sanash natijasi. Uning ikki ma'nosi bor: **miqdoriy** («nechta?» — savatda 5 ta olma) va **tartib** («nechanchi?» — navbatda beshinchi). **Sanash** — narsalarni sonlar qatori bilan birma-bir moslash: har bir narsaga bitta son so'zi, tartib o'zgarmas. **Pozitsion sanoq sistemasi**da raqamning qiymati uning xonasiga bog'liq (303 da birinchi 3 — 300, oxirgisi — 3); **nopozitsion** sistemada (rim raqamlari) belgi qayerda tursa ham bir xil qiymatga ega.", '**Натуральное число** — результат счёта. У него два смысла: **количественный** («сколько?» — в корзине 5 яблок) и **порядковый** («который?» — пятый в очереди). **Счёт** — взаимно однозначное сопоставление предметов с рядом чисел: каждому предмету одно числительное, порядок числительных постоянен. В **позиционной системе** значение цифры зависит от разряда (в 303 первая 3 — 300, последняя — 3); в **непозиционной** (римские цифры) знак имеет одно значение, где бы он ни стоял.']),
    B.explain(["Son tushunchasi bosqichma-bosqich shakllanadi: 1) **sonsiz taqqoslash** — ikki guruhni juftlab solishtirish («har bir piyolaga bitta qoshiq — qoshiq yetdimi?»); 2) **narsalarni sanash** — har bir narsa faqat bir marta, son so'zlari doim bir tartibda; 3) **oxirgi son so'zi miqdorni bildiradi** («yetti» — bu hamma qalamlar soni); 4) **miqdor joylashuvga bog'liq emas** — qalamlar yoyib qo'yilsa ham 7 ta; 5) sonni raqam bilan yozish va **tartib** ma'nosida ishlatish. Tarixda ham shunga o'xshash yo'l bosilgan: chiziqchalar (tayoqchadagi kesiklar), keyin guruhlar uchun belgilar (misrliklar, rimliklar), so'ng pozitsion yozuv — bobilliklarda 60 asosli, mayyalarda 20 asosli, Hindistonda o'nli sistema; u Yevropaga arablar orqali yetib kelgani uchun «arab raqamlari» deyiladi.", 'Понятие числа формируется поэтапно: 1) **сравнение без счёта** — сопоставление двух групп парами («каждой чашке по ложке — хватило ли ложек?»); 2) **пересчёт предметов** — каждый предмет ровно один раз, числительные всегда в одном порядке; 3) **последнее числительное обозначает количество** («семь» — это число всех карандашей); 4) **количество не зависит от расположения** — разложили карандаши шире, их всё равно 7; 5) запись числа цифрами и **порядковое** употребление. Исторически путь похож: зарубки, затем знаки для групп (египтяне, римляне), потом позиционная запись — у вавилонян с основанием 60, у майя — 20, в Индии — десятичная; в Европу она пришла через арабов, поэтому цифры называют «арабскими».']),
    B.table([['Belgi', 'Знак'], ['Qiymati', 'Значение'], ['Ayirish juftligi', 'Пара для вычитания']], [
      [['I', 'I'], ['1', '1'], ['IV = 4, IX = 9', 'IV = 4, IX = 9']],
      [['V', 'V'], ['5', '5'], ["Takrorlanmaydi, oldiga qo'yilmaydi", 'Не повторяется, не ставится перед большим']],
      [['X', 'X'], ['10', '10'], ['XL = 40, XC = 90', 'XL = 40, XC = 90']],
      [['L', 'L'], ['50', '50'], ["Takrorlanmaydi, oldiga qo'yilmaydi", 'Не повторяется, не ставится перед большим']],
      [['C', 'C'], ['100', '100'], ['CD = 400, CM = 900', 'CD = 400, CM = 900']],
      [['D', 'D'], ['500', '500'], ["Takrorlanmaydi, oldiga qo'yilmaydi", 'Не повторяется, не ставится перед большим']],
      [['M', 'M'], ['1000', '1000'], ['—', '—']],
    ], ['Rim raqamlari: yettita belgi va oltita ayirish juftligi', 'Римские цифры: семь знаков и шесть пар для вычитания']),
    B.widget('placevalue', ["Xona jadvalida raqamni bir xonadan boshqasiga suring: pozitsion sistemada raqam o'zgarmasa ham, qiymati 10 marta o'zgaradi.", 'Передвиньте цифру в таблице разрядов: в позиционной системе цифра та же, а значение меняется в 10 раз.']),
    B.rule(["Rim raqamlarini yozish: 1) belgilar chapdan o'ngga kamayib boradi va qo'shiladi (CCLXXIII = 273); 2) kichik belgi kattasidan **oldin** tursa, ayriladi — faqat oltita juftlikda: IV, IX, XL, XC, CD, CM; 3) I, X, C, M ketma-ket uch martadan ortiq takrorlanmaydi, V, L, D umuman takrorlanmaydi; 4) sonni **xonalar bo'yicha** yozish qulay: minglar, yuzlar, o'nlar, birlar alohida.", 'Запись римскими цифрами: 1) знаки идут слева направо по убыванию и складываются (CCLXXIII = 273); 2) меньший знак **перед** большим вычитается — только в шести парах: IV, IX, XL, XC, CD, CM; 3) I, X, C, M подряд не более трёх раз, V, L, D не повторяются; 4) удобно записывать **по разрядам**: отдельно тысячи, сотни, десятки, единицы.']),
    B.why(["Nega pozitsion yozuv qulayroq? 303 da bitta raqam ikki xil qiymatga ega — bu xona tufayli. Shu sababli 10 ta belgi istalgan sonni yozishga yetadi va ustunda qo'shish, ko'paytirish algoritmlari ishlaydi: bir xil xonalar bir-birining ostiga yoziladi. Rim yozuvida esa 3888 = MMMDCCCLXXXVIII — 15 ta belgi; ustunda hisoblab bo'lmaydi va nol yo'q. Bo'sh xonani ko'rsatish uchun pozitsion sistemaga nol kerak bo'lgan.", 'Почему позиционная запись удобнее? В 303 одна цифра имеет два значения — благодаря разряду. Поэтому 10 знаков хватает для любого числа, и работают алгоритмы сложения и умножения столбиком: одинаковые разряды пишут друг под другом. В римской записи 3888 = MMMDCCCLXXXVIII — 15 знаков; столбиком не посчитать, и нуля нет. Чтобы показать пустой разряд, позиционной системе понадобился нуль.'], undefined, ['Xona — qiymat manbai', 'Разряд — источник значения']),
    B.example(["1994 sonini rim raqamlari bilan yozing.", 'Запишите число 1994 римскими цифрами.'], [
      ["Xonalarga ajratamiz: 1994 = 1000 + 900 + 90 + 4.", 'Разложим по разрядам: 1994 = 1000 + 900 + 90 + 4.'],
      ["Har bir xonani yozamiz: 1000 = M, 900 = CM, 90 = XC, 4 = IV.", 'Записываем каждый разряд: 1000 = M, 900 = CM, 90 = XC, 4 = IV.'],
      ["Yonma-yon qo'yamiz: MCMXCIV. Tekshirish: 1000 + (1000 − 100) + (100 − 10) + (5 − 1) = 1994.", 'Ставим рядом: MCMXCIV. Проверка: 1000 + (1000 − 100) + (100 − 10) + (5 − 1) = 1994.'],
    ], ['MCMXCIV', 'MCMXCIV']),
    B.example(["XLIX ni o'qing.", 'Прочитайте XLIX.'], [
      ["Juftliklarni ajratamiz: XL | IX.", 'Выделяем пары: XL | IX.'],
      ["XL = 50 − 10 = 40, IX = 10 − 1 = 9; jami 49.", 'XL = 50 − 10 = 40, IX = 10 − 1 = 9; всего 49.'],
    ], ['49', '49'], ["IL deb yozish xato: I faqat V va X dan oldin ayiriladi.", 'Запись IL ошибочна: I вычитается только перед V и X.']),
    B.example(["Bola 6 ta tugmani qatorga terib sanadi: «olti». O'qituvchi tugmalarni yoyib qo'yib so'radi: «Endi nechta?» Bola: «Ko'proq». Qaysi bosqich shakllanmagan va nima qilish kerak?", 'Ребёнок пересчитал 6 пуговиц в ряду: «шесть». Учитель раздвинул пуговицы и спросил: «А теперь сколько?» Ребёнок: «Больше». Какой этап не сформирован и что делать?'], [
      ["Sanash to'g'ri: har bir tugma bir marta, oxirgi so'z — «olti». Demak, 2–3-bosqichlar bor.", 'Счёт верный: каждая пуговица один раз, последнее слово — «шесть». Значит, этапы 2–3 есть.'],
      ["Bola miqdorni egallagan joy bilan baholayapti — **miqdorning joylashuvga bog'liq emasligi** hali shakllanmagan.", 'Ребёнок оценивает количество по занимаемому месту — **независимость количества от расположения** ещё не сформирована.'],
      ["Ish: ikki qatorni juftlab (har bir tugmaga bitta qopqoq) solishtirish, yoyishdan oldin va keyin qayta sanash, «nima o'zgardi, nima o'zgarmadi?» deb so'rash.", 'Работа: сопоставить два ряда парами (к каждой пуговице крышку), пересчитать до и после раздвигания, спросить «что изменилось, что нет?».'],
    ], ["Miqdorning saqlanishi bosqichi", 'Этап сохранения количества']),
    B.exception(null, [
      ["Soat siferblatlarida 4 ba'zan IIII deb yoziladi — bu an'ana, qoida emas; darsda IV yoziladi.", 'На циферблатах 4 иногда пишут IIII — это традиция, а не правило; на уроке пишут IV.'],
      ["Rim raqamlari bugun ham ishlatiladi: asrlar (XXI asr), boblar, soatlar. Katta sonlar uchun belgi ustiga chiziq qo'yib 1000 ga ko'paytirish usuli ham bo'lgan.", 'Римские цифры используются и сегодня: века (XXI век), главы, часы. Для больших чисел встречалась черта над знаком — умножение на 1000.'],
      ["Tartib son ham sanashdan kelib chiqadi, lekin u miqdor emas: «uchinchi uy» — bitta uy.", 'Порядковое число тоже связано со счётом, но это не количество: «третий дом» — это один дом.'],
    ]),
    B.mistake(null, [
      ["99 = IC. Sabab: «100 dan 1 kam» deb o'ylash. To'g'risi: xonalar bo'yicha 90 + 9 = XC + IX = XCIX.", '99 = IC. Причина: «на 1 меньше 100». Верно: по разрядам 90 + 9 = XC + IX = XCIX.'],
      ["IIII, VV, VX yozish. Tuzatish: jadvaldagi oltita juftlik va takrorlash qoidasi.", 'Писать IIII, VV, VX. Исправление: шесть пар из таблицы и правило повторения.'],
      ["Sanashda bitta narsani ikki marta sanash yoki o'tkazib yuborish. Tuzatish: sanalganini chetga surish yoki belgilash.", 'При счёте один предмет считают дважды или пропускают. Исправление: отодвигать или отмечать пересчитанные.'],
      ["«Nechta?» savoliga qayta sanash bilan javob berish. Tuzatish: sanab bo'lgach, oxirgi so'zni qo'l harakati bilan butun guruhga «bog'lash»: «hammasi — oltita».", 'Отвечать на «Сколько?» повторным пересчётом. Исправление: после счёта жестом «объединить» группу: «всего — шесть».'],
    ]),
    B.try(cq('a-m6-nc-t1', '2.1.1', { ...M(NC, NC_SRC), d: 2 }, ["Stolda 7 ta qoshiq yotibdi. Malika ularni barmog'i bilan ko'rsatib sanaydi, lekin chetdagi qoshiqqa ikki marta tegib, «sakkiz» deydi. Sanashning qaysi sharti buzildi?", 'На столе 7 ложек. Малика показывает их пальцем и считает, но к крайней ложке прикасается дважды и говорит «восемь». Какое условие счёта нарушено?'],
      [[["Har bir narsaga aynan bitta son so'zi mos keladi", 'Каждому предмету соответствует ровно одно числительное']],
       [["Oxirgi son so'zi guruh miqdorini bildiradi", 'Последнее числительное обозначает количество группы'], ["Malika oxirgi so'zni miqdor sifatida aytdi — bu buzilmagan.", 'Малика назвала последнее слово как количество — это не нарушено.']],
       [["Son so'zlarining barqaror tartibi", 'Устойчивый порядок числительных'], ["Tartib to'g'ri: bir, ikki, ... sakkiz.", 'Порядок верный: один, два, ... восемь.']],
       [["Miqdor joylashuvga bog'liq emas", 'Количество не зависит от расположения'], ["Qoshiqlar joyi o'zgarmadi.", 'Положение ложек не менялось.']]],
      'A', ["Bitta qoshiqqa ikkita son so'zi to'g'ri keldi — birma-bir moslik buzildi. Tuzatish: sanalgan qoshiqni chetga surish.", 'Одной ложке досталось два числительных — нарушено взаимно однозначное соответствие. Исправление: отодвигать пересчитанную ложку.'])),
    B.apply(["Sanash bosqichlari 1-sinf boshida, rim raqamlari 3–4-sinflarda (soat, asrlar, boblar) o'rganiladi. Rim va o'nli yozuvni solishtirish xona tushunchasini chuqurlashtiradi: o'quvchi pozitsion yozuvning afzalligini o'zi ko'radi. Olimpiada va test topshiriqlarida rim raqamlaridan gugurt cho'plari bilan tuzilgan tengliklar ham uchraydi.", 'Этапы счёта изучают в начале 1 класса, римские цифры — в 3–4 классах (часы, века, главы). Сравнение римской и десятичной записи углубляет понятие разряда: ученик сам видит преимущество позиционной записи. В олимпиадных и тестовых заданиях встречаются и равенства из спичек с римскими цифрами.']),
    B.method(["Darsni qanday o'tkazish:", 'Как провести урок:'], [
      ["1-sinf: piyola–qoshiq, qalam–qopqoq juftlash o'yinlari; sanashda barmoq bilan ko'rsatish; sanalganni chetga surish.", '1 класс: игры на сопоставление «чашка — ложка», «карандаш — колпачок»; при счёте показывать пальцем; отодвигать пересчитанное.'],
      ["Miqdorni saqlash: bir xil sondagi narsalarni turlicha joylashtirib «qayerda ko'p?» deb so'rash va sanab tekshirish.", 'Сохранение количества: одно и то же число предметов по-разному раскладывать, спрашивать «где больше?» и проверять счётом.'],
      ["Tartib va miqdor: navbatda turgan bolalar bilan «nechanchi?» va «nechta?» savollarini almashtirib berish.", 'Порядок и количество: с детьми в очереди чередовать вопросы «который?» и «сколько?».'],
      ["3–4-sinf: rim raqamlarini cho'plardan tuzish, soatni o'qish, «xonalar bo'yicha» yozish kartochkasi (M | CM | XC | IV).", '3–4 класс: выкладывать римские числа из палочек, читать часы, карточка записи «по разрядам» (M | CM | XC | IV).'],
      ["Tekshirish: yozuv ↔ son juftlarini topish, xato yozuvni tuzatish (IC → XCIX).", 'Проверка: найти пары «запись ↔ число», исправить неверную запись (IC → XCIX).'],
    ]),
    B.summary(null, [
      ["Sonning miqdor va tartib ma'nolari bor; sanash — birma-bir moslash, oxirgi son so'zi miqdorni beradi, miqdor joylashuvga bog'liq emas.", 'У числа есть количественный и порядковый смысл; счёт — взаимно однозначное сопоставление, последнее числительное даёт количество, количество не зависит от расположения.'],
      ["Pozitsion sistemada raqam qiymati xonaga bog'liq; rim sistemasi nopozitsion, nol yo'q.", 'В позиционной системе значение цифры зависит от разряда; римская система непозиционная, нуля нет.'],
      ["Rim raqamlari xonalar bo'yicha yoziladi; ayirish faqat IV, IX, XL, XC, CD, CM da.", 'Римские числа записывают по разрядам; вычитание только в IV, IX, XL, XC, CD, CM.'],
    ]),
  ],
  check: [
    cq('a-m6-nc-c1', '2.1.1', { ...M(NC, NC_SRC), d: 1 }, ["Qaysi gapda son **tartib** ma'nosida ishlatilgan?", 'В каком предложении число употреблено в **порядковом** смысле?'],
      [[["Lola yugurishda uchinchi bo'lib keldi.", 'Лола прибежала третьей.']],
       [["Savatda uchta olma bor.", 'В корзине три яблока.'], ["Bu miqdor: «nechta?»", 'Это количество: «сколько?»']],
       [["Uch kunda kitobni o'qib bo'ldim.", 'За три дня я прочитал книгу.'], ["Bu ham miqdor — kunlar soni.", 'Это тоже количество — число дней.']],
       [["Stolda uchta daftar yotibdi.", 'На столе лежат три тетради.'], ["Miqdor ma'nosi.", 'Количественный смысл.']]],
      'A', ["«Uchinchi» — «nechanchi?» savoliga javob, tartibni bildiradi.", '«Третьей» отвечает на вопрос «которой?», обозначает порядок.']),
    cq('a-m6-nc-c2', '2.1.1', { ...M(NC, NC_SRC), d: 2 }, ["Qaysi topshiriq sanashdan **oldingi** bosqichga — guruhlarni sonsiz taqqoslashga mos?", 'Какое задание соответствует этапу **до счёта** — сравнению групп без чисел?'],
      [[["Har bir quyonchaga bitta sabzi qo'ying. Sabzi yetdimi?", 'Каждому зайчику дайте по морковке. Хватило ли морковок?']],
       [["Quyonchalarni sanab, sonini yozing.", 'Пересчитайте зайчиков и запишите число.'], ["Bu sanash va yozish — keyingi bosqichlar.", 'Это счёт и запись — следующие этапы.']],
       [["Beshinchi quyonchani bo'yang.", 'Раскрасьте пятого зайчика.'], ["Bu tartib son — sanashni talab qiladi.", 'Это порядковое число — требует счёта.']],
       [["3 + 2 nechaga teng?", 'Сколько будет 3 + 2?'], ["Bu arifmetik amal.", 'Это арифметическое действие.']]],
      'A', ["Juftlash (birma-bir moslash) sonlarsiz «ko'p–kam–teng» degan xulosaga olib keladi.", 'Сопоставление парами (взаимно однозначное) даёт вывод «больше — меньше — поровну» без чисел.']),
    cq('a-m6-nc-c3', '2.1.1', { ...M(NC, NC_SRC), d: 2 }, ["Ikki qatorda 5 tadan kubik bor. Bittasi siqib, ikkinchisi keng terilgan. Bola: «Uzun qatorda ko'p». Qaysi tushuncha hali shakllanmagan?", 'В двух рядах по 5 кубиков: один сжат, другой растянут. Ребёнок: «В длинном ряду больше». Какое представление ещё не сформировано?'],
      [[["Miqdor narsalarning joylashuviga bog'liq emasligi", 'Независимость количества от расположения предметов']],
       [["Tartib son", 'Порядковое число'], ["Savol «qayerda ko'p?» — miqdor haqida.", 'Вопрос «где больше?» — о количестве.']],
       [["Raqamlarni yozish", 'Запись цифр'], ["Yozuv bu yerda talab qilinmaydi.", 'Запись здесь не требуется.']],
       [["Qo'shish amali", 'Действие сложения'], ["Hech narsa qo'shilmayapti.", 'Ничего не прибавляется.']]],
      'A', ["Bola uzunlikka qarab baholayapti; juftlash va qayta sanash bilan miqdor saqlanishini ko'rsatish kerak.", 'Ребёнок судит по длине; нужно показать сохранение количества сопоставлением пар и пересчётом.']),
    oq('a-m6-nc-c4', '2.1.1', { ...M(NC, NC_SRC), d: 3, steps: [["Chapdan Anvar 4-o'rinda: undan chapda 3 kishi.", 'Слева Анвар 4-й: левее него 3 человека.'], ["O'ngdan 6-o'rinda: undan o'ngda 5 kishi.", 'Справа 6-й: правее него 5 человек.'], ['3 + 1 + 5 = 9.', '3 + 1 + 5 = 9.']] },
      ["Qatorda bolalar turibdi. Anvar chapdan to'rtinchi, o'ngdan oltinchi. Qatorda nechta bola bor? (son)", 'Дети стоят в ряд. Анвар четвёртый слева и шестой справа. Сколько детей в ряду? (число)'], '9',
      ["Anvar ikki marta sanaladi: 4 + 6 − 1 = 9.", 'Анвар посчитан дважды: 4 + 6 − 1 = 9.'], {}, 9),
    oq('a-m6-nc-c5', '2.1.3', { ...M(NC, NC_SRC), d: 2, steps: [['2026 = 2000 + 20 + 6.', '2026 = 2000 + 20 + 6.'], ['MM + XX + VI.', 'MM + XX + VI.']] },
      ["2026 sonini rim raqamlari bilan yozing. (rim raqamlari)", 'Запишите число 2026 римскими цифрами. (римские цифры)'], 'MMXXVI',
      ["Xonalar bo'yicha: 2000 = MM, 20 = XX, 6 = VI; MMXXVI.", 'По разрядам: 2000 = MM, 20 = XX, 6 = VI; MMXXVI.']),
    cq('a-m6-nc-c6', '2.1.3', { ...M(NC, NC_SRC), d: 2 }, ['XCIX yozuvi qaysi sonni bildiradi?', 'Какое число записано как XCIX?'],
      [[['99', '99']], [['101', '101'], ["Ayirish juftliklari qo'shib o'qilgan: C + I.", 'Пары вычитания прочитаны как сложение: C + I.']], [['109', '109'], ["XC = 90, 100 emas.", 'XC = 90, а не 100.']], [['89', '89'], ["IX = 9; 80 + 9 bo'lishi uchun LXXX kerak edi.", 'IX = 9; для 80 + 9 нужно было бы LXXX.']]],
      'A', ['XC = 90, IX = 9; 90 + 9 = 99.', 'XC = 90, IX = 9; 90 + 9 = 99.']),
  ],
});

/* ======================= 2. Out-of-table multiplication and mental strategies ======================= */
const MS = 'math-mental-strategies';
const MS_SRC = ['m6-distrib-ru', 'm6-commut-ru', 'm6-assoc-ru'];
export const MATH_MENTAL_STRATEGIES = lesson({
  id: MS, module: 'math-ops', level: 'core', stage: 'C+', minutes: 24, codes: ['2.1.6', '2.1.7'], requires: ['math-properties'], sourceIds: [...S, ...MS_SRC],
  title: ["Jadvaldan tashqari ko'paytirish va bo'lish: og'zaki hisob usullari", 'Внетабличное умножение и деление: приёмы устного счёта'],
  blocks: [
    B.intro(["Har biri 23 so'mdan 4 ta daftar yoki 72 ta qalamni 3 ta sinfga bo'lish — bunday hisob ko'paytirish jadvalida yo'q. O'quvchi uni ustunsiz, og'zaki bajara olishi kerak. Buning kaliti — amallar xossalari: ular «qulay qismlarga ajratish»ga ruxsat beradi.", '4 тетради по 23 или 72 карандаша на 3 класса — этого нет в таблице умножения. Ученик должен уметь считать это устно, без столбика. Ключ — свойства действий: они разрешают «разбивать на удобные части».']),
    B.definition(["**Jadvaldan tashqari ko'paytirish va bo'lish** — natija yoki ko'paytuvchilar 10 × 10 jadvalidan chiqadigan hollar: ikki xonali sonni bir xonaliga ko'paytirish (23 · 4), ikki xonalini bir xonaliga bo'lish (84 : 4). Ular uch qonunga tayanadi: **o'rin almashtirish** (a · b = b · a), **guruhlash** ((a · b) · c = a · (b · c)) va **taqsimot** (a · (b + c) = a · b + a · c) qonunlari; qo'shish uchun ham o'rin almashtirish va guruhlash o'rinli.", '**Внетабличное умножение и деление** — случаи за пределами таблицы 10 × 10: умножение двузначного на однозначное (23 · 4), деление двузначного на однозначное (84 : 4). Они опираются на три закона: **переместительный** (a · b = b · a), **сочетательный** ((a · b) · c = a · (b · c)) и **распределительный** (a · (b + c) = a · b + a · c); для сложения тоже верны переместительный и сочетательный законы.']),
    B.explain(["Ikki xonali son o'nliklar va birliklardan iborat: 23 = 20 + 3. Taqsimot qonuni bo'yicha 23 · 4 = 20 · 4 + 3 · 4 = 80 + 12 = 92 — ikkala qism ham jadval bilim bilan hisoblanadi. Bo'lishda ham shu g'oya: bo'linuvchini bo'luvchiga **qulay bo'linadigan** qo'shiluvchilarga ajratamiz: 72 : 3 = (60 + 12) : 3 = 20 + 4 = 24. Yana uch usul: **kompensatsiya** (99 · 7 = 100 · 7 − 7), **guruhlash** (25 · 7 · 4 = (25 · 4) · 7) va **ko'paytuvchini yoyish** (15 · 6 = 15 · 2 · 3).", 'Двузначное число состоит из десятков и единиц: 23 = 20 + 3. По распределительному закону 23 · 4 = 20 · 4 + 3 · 4 = 80 + 12 = 92 — обе части считаются по таблице. В делении та же идея: делимое разбиваем на слагаемые, **удобно делящиеся** на делитель: 72 : 3 = (60 + 12) : 3 = 20 + 4 = 24. Ещё три приёма: **компенсация** (99 · 7 = 100 · 7 − 7), **группировка** (25 · 7 · 4 = (25 · 4) · 7) и **разложение множителя** (15 · 6 = 15 · 2 · 3).']),
    B.formula('a\\cdot(b+c)=a\\cdot b+a\\cdot c,\\qquad (a+b):c=a:c+b:c', [
      ["Ko'paytmani yig'indiga taqsimlash — razryadlab ko'paytirishning asosi.", 'Распределение умножения относительно сложения — основа поразрядного умножения.'],
      ["Yig'indini songa bo'lish: har bir qo'shiluvchi bo'linsa, natijalar qo'shiladi.", 'Деление суммы на число: если каждое слагаемое делится, результаты складывают.'],
    ]),
    B.table([['Usul', 'Приём'], ['Misol', 'Пример'], ['Qonun', 'Закон']], [
      [["Xonalar bo'yicha ko'paytirish", 'Умножение по разрядам'], ['23 · 4 = 80 + 12 = 92', '23 · 4 = 80 + 12 = 92'], ['Taqsimot', 'Распределительный']],
      [["Qulay qo'shiluvchilarga bo'lish", 'Деление по удобным слагаемым'], ['72 : 3 = (60 + 12) : 3 = 24', '72 : 3 = (60 + 12) : 3 = 24'], ["Yig'indini bo'lish", 'Деление суммы']],
      [['Kompensatsiya', 'Компенсация'], ['99 · 7 = 700 − 7 = 693', '99 · 7 = 700 − 7 = 693'], ['Taqsimot (ayirish)', 'Распределительный (вычитание)']],
      [['Guruhlash', 'Группировка'], ['25 · 7 · 4 = 100 · 7 = 700', '25 · 7 · 4 = 100 · 7 = 700'], ["O'rin almashtirish + guruhlash", 'Переместительный + сочетательный']],
      [["Ko'paytuvchini yoyish", 'Разложение множителя'], ['15 · 6 = 30 · 3 = 90', '15 · 6 = 30 · 3 = 90'], ['Guruhlash', 'Сочетательный']],
      [["Qo'shishda yaxlitlash", 'Округление при сложении'], ['398 + 256 = 400 + 256 − 2 = 654', '398 + 256 = 400 + 256 − 2 = 654'], ['Guruhlash', 'Сочетательный']],
    ], ["Og'zaki hisob usullari va ularning asosi", 'Приёмы устного счёта и их основа']),
    B.rule(["Og'zaki hisob tartibi: 1) sonni xonalarga yoki qulay qo'shiluvchilarga ajrating (bo'lishda — har bir qism bo'luvchiga qoldiqsiz bo'linsin); 2) har bir qismni jadval bilan hisoblang; 3) natijalarni qo'shing yoki ayiring; 4) teskari amal bilan tekshiring (24 · 3 = 72).", 'Порядок устного вычисления: 1) разбейте число на разряды или удобные слагаемые (в делении — каждая часть делится на делитель без остатка); 2) вычислите каждую часть по таблице; 3) сложите или вычтите результаты; 4) проверьте обратным действием (24 · 3 = 72).']),
    B.why(["Nega 23 · 4 = 20 · 4 + 3 · 4? Ko'paytirish — teng qo'shiluvchilar yig'indisi: 23 · 4 = 23 + 23 + 23 + 23. Har bir 23 ni 20 + 3 deb yozamiz va o'rin almashtirish hamda guruhlash qonunlari bilan o'nliklarni alohida, birliklarni alohida yig'amiz: (20 + 20 + 20 + 20) + (3 + 3 + 3 + 3) = 20 · 4 + 3 · 4. Shu mulohaza taqsimot qonunining o'zi.", 'Почему 23 · 4 = 20 · 4 + 3 · 4? Умножение — сумма одинаковых слагаемых: 23 · 4 = 23 + 23 + 23 + 23. Запишем каждое 23 как 20 + 3 и по переместительному и сочетательному законам соберём отдельно десятки и единицы: (20 + 20 + 20 + 20) + (3 + 3 + 3 + 3) = 20 · 4 + 3 · 4. Это рассуждение и есть распределительный закон.']),
    B.example(['84 : 4 ni hisoblang.', 'Вычислите 84 : 4.'], [
      ["84 = 80 + 4: ikkala qism ham 4 ga bo'linadi.", '84 = 80 + 4: обе части делятся на 4.'],
      ['80 : 4 = 20, 4 : 4 = 1; 20 + 1 = 21.', '80 : 4 = 20, 4 : 4 = 1; 20 + 1 = 21.'],
      ['Tekshirish: 21 · 4 = 84.', 'Проверка: 21 · 4 = 84.'],
    ], ['21', '21']),
    B.example(['96 : 4 ni hisoblang.', 'Вычислите 96 : 4.'], [
      ["90 + 6 ga ajratish noqulay: 90 ham, 6 ham 4 ga bo'linmaydi.", 'Разбиение 90 + 6 неудобно: ни 90, ни 6 не делятся на 4.'],
      ["4 ga bo'linadigan qismlar: 96 = 80 + 16.", 'Части, делящиеся на 4: 96 = 80 + 16.'],
      ['80 : 4 = 20, 16 : 4 = 4; jami 24. Tekshirish: 24 · 4 = 96.', '80 : 4 = 20, 16 : 4 = 4; всего 24. Проверка: 24 · 4 = 96.'],
    ], ['24', '24']),
    B.example(['125 · 7 · 8 ni qulay usulda hisoblang.', 'Вычислите удобным способом 125 · 7 · 8.'], [
      ["O'rin almashtiramiz: 125 · 8 · 7.", 'Переставим: 125 · 8 · 7.'],
      ['Guruhlaymiz: (125 · 8) · 7 = 1000 · 7 = 7000.', 'Сгруппируем: (125 · 8) · 7 = 1000 · 7 = 7000.'],
    ], ['7000', '7000']),
    B.example(['48 · 5 ni hisoblang.', 'Вычислите 48 · 5.'], [
      ["5 = 10 : 2, shuning uchun 48 · 5 = 48 · 10 : 2.", '5 = 10 : 2, поэтому 48 · 5 = 48 · 10 : 2.'],
      ['480 : 2 = 240.', '480 : 2 = 240.'],
    ], ['240', '240']),
    B.exception(null, [
      ["Bo'lishda o'rin almashtirish va guruhlash qonunlari **ishlamaydi**: 24 : (4 : 2) = 12, lekin (24 : 4) : 2 = 3.", 'Для деления переместительный и сочетательный законы **не работают**: 24 : (4 : 2) = 12, но (24 : 4) : 2 = 3.'],
      ["Yig'indini bo'lish mumkin, lekin songa yig'indini bo'lib bo'lmaydi: 60 : (10 + 20) = 2, 60 : 10 + 60 : 20 = 9 esa xato.", 'Сумму делить на число можно, а число на сумму так делить нельзя: 60 : (10 + 20) = 2, а 60 : 10 + 60 : 20 = 9 — ошибка.'],
    ]),
    B.mistake(null, [
      ["23 · 4 = 20 · 4 + 3 = 83. Sabab: birliklar ko'paytirilmagan. Tuzatish: ikki qism ham ko'paytiriladi — massiv chizmasida ko'rsatish.", '23 · 4 = 20 · 4 + 3 = 83. Причина: единицы не умножены. Исправление: умножаются обе части — показать на рисунке-массиве.'],
      ["72 : 3 ni 70 + 2 ga ajratish. Sabab: doim «o'nlik + birlik» deb ajratish. Tuzatish: bo'luvchiga bo'linadigan eng katta o'nliklar sonini tanlash (60).", 'Делить 72 : 3 через 70 + 2. Причина: всегда «десятки + единицы». Исправление: выбрать наибольшее число десятков, делящееся на делитель (60).'],
      ["60 : (10 + 20) = 60 : 10 + 60 : 20. Tuzatish: bo'linuvchi emas, bo'luvchi yig'indi bo'lsa, qonun qo'llanmaydi.", '60 : (10 + 20) = 60 : 10 + 60 : 20. Исправление: если суммой является делитель, закон не применяется.'],
    ]),
    B.try(oq('a-m6-ms-t1', '2.1.6', { ...M(MS, MS_SRC), d: 1, rule: ["Xonalar bo'yicha ko'paytiring.", 'Умножайте по разрядам.'], steps: [['57 · 3 = 50 · 3 + 7 · 3.', '57 · 3 = 50 · 3 + 7 · 3.'], ['150 + 21 = 171.', '150 + 21 = 171.']] },
      ["57 · 3 ni og'zaki hisoblang. (son)", 'Вычислите устно 57 · 3. (число)'], '171',
      ['50 · 3 = 150, 7 · 3 = 21; 150 + 21 = 171.', '50 · 3 = 150, 7 · 3 = 21; 150 + 21 = 171.'], {}, 171)),
    B.apply(["Jadvaldan tashqari ko'paytirish va bo'lish 3-sinfda o'rganiladi va yozma ustun algoritmlariga tayyorlaydi: ustunda ko'paytirish ham aynan xonalar bo'yicha ko'paytirishdir. Og'zaki usullar narx, vaqt va o'lchov masalalarida tez baholash uchun kerak; testlarda «qulay usulda hisoblang» topshiriqlari ko'p uchraydi.", 'Внетабличное умножение и деление изучают в 3 классе; они готовят письменные алгоритмы: умножение столбиком — это то же поразрядное умножение. Устные приёмы нужны для быстрой прикидки в задачах на цену, время и величины; в тестах часто встречается «вычислите удобным способом».']),
    B.method(["Darsni qanday o'tkazish (3-sinf):", 'Как провести урок (3 класс):'], [
      ["Model: 23 · 4 ni katakli qog'ozda 4 × 23 to'rtburchak qilib chizish va uni 4 × 20 va 4 × 3 bo'laklarga kesish.", 'Модель: нарисовать 23 · 4 на клетчатой бумаге прямоугольником 4 × 23 и разрезать на части 4 × 20 и 4 × 3.'],
      ["Bo'lish: o'nliklar bog'lamlari va cho'plar bilan 72 ni 3 guruhga bo'lish — avval 6 ta o'nlik, keyin 12 ta birlik.", 'Деление: связками-десятками и палочками делить 72 на 3 группы — сначала 6 десятков, потом 12 единиц.'],
      ["Savollar: «Qaysi qonun yordam berdi?», «Nega 70 + 2 emas, 60 + 12?», «Qanday tekshirasan?»", 'Вопросы: «Какой закон помог?», «Почему не 70 + 2, а 60 + 12?», «Как проверишь?»'],
      ["Mashq: «Hisoblama — qulay usulni tanla» kartochkalari (guruhlash, kompensatsiya, yoyish).", 'Тренировка: карточки «Не считай — выбери удобный приём» (группировка, компенсация, разложение).'],
      ["Differensiatsiya: qiynalganlarga — faqat xonalar bo'yicha ko'paytirish; kuchlilarga — usulni o'zi tanlab, nega qulayligini tushuntirish.", 'Дифференциация: тем, кому трудно, — только поразрядное умножение; сильным — самим выбрать приём и объяснить, почему он удобен.'],
    ]),
    B.summary(null, [
      ["Jadvaldan tashqari hisob taqsimot qonuniga tayanadi: 23 · 4 = 20 · 4 + 3 · 4; (60 + 12) : 3 = 20 + 4.", 'Внетабличные вычисления опираются на распределительный закон: 23 · 4 = 20 · 4 + 3 · 4; (60 + 12) : 3 = 20 + 4.'],
      ["Bo'lishda qismlar bo'luvchiga qoldiqsiz bo'linishi kerak.", 'В делении части должны делиться на делитель без остатка.'],
      ["Kompensatsiya, guruhlash va yoyish o'rin almashtirish va guruhlash qonunlaridan kelib chiqadi; bo'lish uchun bu qonunlar ishlamaydi.", 'Компенсация, группировка и разложение следуют из переместительного и сочетательного законов; для деления эти законы не работают.'],
    ]),
  ],
  check: [
    oq('a-m6-ms-c1', '2.1.6', { ...M(MS, MS_SRC), d: 2, steps: [["91 = 70 + 21.", '91 = 70 + 21.'], ['10 + 3 = 13.', '10 + 3 = 13.']] },
      ["91 : 7 ni qulay qo'shiluvchilarga ajratib hisoblang. (son)", 'Вычислите 91 : 7, разбив делимое на удобные слагаемые. (число)'], '13',
      ["91 = 70 + 21; 70 : 7 = 10, 21 : 7 = 3; 13. Tekshirish: 13 · 7 = 91.", '91 = 70 + 21; 70 : 7 = 10, 21 : 7 = 3; 13. Проверка: 13 · 7 = 91.'], {}, 13),
    cq('a-m6-ms-c2', '2.1.6', { ...M(MS, MS_SRC), d: 2 }, ["78 : 6 ni hisoblash uchun qaysi ajratish qulay?", 'Какое разбиение удобно для вычисления 78 : 6?'],
      [[['(60 + 18) : 6', '(60 + 18) : 6']], [['(70 + 8) : 6', '(70 + 8) : 6'], ["70 ham, 8 ham 6 ga bo'linmaydi.", 'Ни 70, ни 8 не делятся на 6.']], [['(50 + 28) : 6', '(50 + 28) : 6'], ["50 va 28 6 ga bo'linmaydi.", '50 и 28 не делятся на 6.']], [['(40 + 38) : 6', '(40 + 38) : 6'], ["40 va 38 6 ga bo'linmaydi.", '40 и 38 не делятся на 6.']]],
      'A', ['60 : 6 = 10, 18 : 6 = 3; 78 : 6 = 13.', '60 : 6 = 10, 18 : 6 = 3; 78 : 6 = 13.']),
    oq('a-m6-ms-c3', '2.1.7', { ...M(MS, MS_SRC), d: 2, steps: [['4 · 25 = 100.', '4 · 25 = 100.'], ['100 · 37 = 3700.', '100 · 37 = 3700.']] },
      ["4 · 37 · 25 ni qulay usulda hisoblang. (son)", 'Вычислите удобным способом 4 · 37 · 25. (число)'], '3700',
      ["O'rin almashtirib guruhlaymiz: (4 · 25) · 37 = 100 · 37 = 3700.", 'Переставим и сгруппируем: (4 · 25) · 37 = 100 · 37 = 3700.'], {}, 3700),
    cq('a-m6-ms-c4', '2.1.7', { ...M(MS, MS_SRC), d: 2 }, ["999 + 456 ni kompensatsiya usulida hisoblang.", 'Вычислите 999 + 456 способом компенсации.'],
      [[['1455', '1455']], [['1445', '1445'], ["1 ni qaytarib ayirish o'rniga 10 ayirilgan.", 'Вместо 1 вычли 10.']], [['1355', '1355'], ["Yuzlar xonasida xato.", 'Ошибка в разряде сотен.']], [['1456', '1456'], ["1000 + 456 dan 1 ayirilmagan.", 'Из 1000 + 456 не вычли 1.']]],
      'A', ['999 = 1000 − 1: 1000 + 456 − 1 = 1455.', '999 = 1000 − 1: 1000 + 456 − 1 = 1455.']),
    cq('a-m6-ms-c5', '2.1.6', { ...M(MS, MS_SRC), d: 3 }, ["Qaysi tenglik **noto'g'ri**?", 'Какое равенство **неверно**?'],
      [[['60 : (10 + 20) = 60 : 10 + 60 : 20', '60 : (10 + 20) = 60 : 10 + 60 : 20']], [['(60 + 12) : 6 = 10 + 2', '(60 + 12) : 6 = 10 + 2'], ["To'g'ri: yig'indini songa bo'lish.", 'Верно: деление суммы на число.']], [['14 · 5 = 10 · 5 + 4 · 5', '14 · 5 = 10 · 5 + 4 · 5'], ["To'g'ri: taqsimot qonuni.", 'Верно: распределительный закон.']], [['99 · 4 = 400 − 4', '99 · 4 = 400 − 4'], ["To'g'ri: kompensatsiya.", 'Верно: компенсация.']]],
      'A', ["Chap tomon 60 : 30 = 2, o'ng tomon 6 + 3 = 9; songa yig'indini bo'lishda qism-qism bo'lib bo'lmaydi.", 'Слева 60 : 30 = 2, справа 6 + 3 = 9; число на сумму по частям делить нельзя.']),
    oq('a-m6-ms-c6', '2.1.7', { ...M(MS, MS_SRC), d: 2, steps: [['16 = 4 · 4.', '16 = 4 · 4.'], ['4 · (4 · 25) = 4 · 100 = 400.', '4 · (4 · 25) = 4 · 100 = 400.']] },
      ["16 · 25 ni ko'paytuvchini yoyish usulida hisoblang. (son)", 'Вычислите 16 · 25, разложив множитель. (число)'], '400',
      ['16 · 25 = 4 · 4 · 25 = 4 · 100 = 400.', '16 · 25 = 4 · 4 · 25 = 4 · 100 = 400.'], {}, 400),
  ],
});

/* ======================= 3. Lines, segments and circles: counting and construction tasks ======================= */
const LC = 'math-lines-circle';
const LC_SRC = ['m6-line-ru', 'm6-segment-ru', 'm4-circle-ru'];
export const MATH_LINES_CIRCLE = lesson({
  id: LC, module: 'math-geo', level: 'core', stage: 'C+', minutes: 22, codes: ['2.2.1', '2.2.4'], requires: ['math-circle'], sourceIds: [...S, ...LC_SRC],
  title: ["Nuqta, to'g'ri chiziq, kesma va aylana: sanash va yasash masalalari", 'Точка, прямая, отрезок и окружность: задачи на подсчёт и построение'],
  blocks: [
    B.intro(["Testda savol: «To'g'ri chiziqda 5 ta nuqta belgilangan. Nechta kesma hosil bo'ldi?» Ko'p o'quvchi «4» deydi — faqat qo'shni nuqtalar orasidagilarni sanaydi. Aylana bo'yicha ham shunday: «Aylana va to'g'ri chiziq nechta umumiy nuqtaga ega bo'lishi mumkin?» Bunday masalalar ta'riflarni aniq bilishni talab qiladi.", 'Вопрос из теста: «На прямой отмечены 5 точек. Сколько получилось отрезков?» Многие отвечают «4» — считают только отрезки между соседними точками. С окружностью так же: «Сколько общих точек могут иметь окружность и прямая?» Такие задачи требуют точного знания определений.']),
    B.definition(["**To'g'ri chiziq** cheksiz, uchlari yo'q; ikki turli nuqta orqali **faqat bitta** to'g'ri chiziq o'tadi. **Kesma** — to'g'ri chiziqning ikki nuqtasi (uchlari) va ular orasidagi barcha nuqtalar; AB va BA — bitta kesma. **Aylana** — markazdan bir xil masofadagi nuqtalar chizig'i; **doira** — aylana bilan chegaralangan tekislik qismi. **Radius** — markazni aylana nuqtasi bilan tutashtiruvchi kesma, **vatar** — aylananing ikki nuqtasini tutashtiruvchi kesma, **diametr** — markazdan o'tuvchi vatar: d = 2r.", '**Прямая** бесконечна, концов не имеет; через две различные точки проходит **ровно одна** прямая. **Отрезок** — две точки прямой (концы) и все точки между ними; AB и BA — один отрезок. **Окружность** — линия из точек, равноудалённых от центра; **круг** — часть плоскости, ограниченная окружностью. **Радиус** — отрезок от центра до точки окружности, **хорда** — отрезок, соединяющий две точки окружности, **диаметр** — хорда через центр: d = 2r.']),
    B.explain(["Sanash masalalari bitta g'oyaga tayanadi: har bir kesma **uchlari juftligi** bilan aniqlanadi. n ta nuqtadan har biri qolgan n − 1 tasi bilan juft hosil qiladi — n(n − 1) ta, lekin har bir juft ikki marta (AB va BA) sanaldi, shuning uchun kesmalar n(n − 1) : 2 ta. Xuddi shu formula uchtasi bir to'g'ri chiziqda yotmaydigan n ta nuqta orqali o'tkaziladigan to'g'ri chiziqlar soniga va n ta to'g'ri chiziqning eng ko'p kesishish nuqtalariga ham mos keladi (ikki turli to'g'ri chiziq ko'pi bilan bitta nuqtada kesishadi). Aylana va to'g'ri chiziq: markazdan to'g'ri chiziqqacha masofa d radiusdan katta bo'lsa — 0 nuqta, teng bo'lsa — 1 (urinma), kichik bo'lsa — 2 (kesuvchi).", 'Задачи на подсчёт опираются на одну идею: каждый отрезок задаётся **парой концов**. Каждая из n точек образует пару с n − 1 остальными — n(n − 1) пар, но каждая пара посчитана дважды (AB и BA), поэтому отрезков n(n − 1) : 2. Та же формула даёт число прямых через n точек, никакие три из которых не лежат на одной прямой, и наибольшее число точек пересечения n прямых (две различные прямые пересекаются не более чем в одной точке). Окружность и прямая: если расстояние d от центра до прямой больше радиуса — 0 точек, равно — 1 (касательная), меньше — 2 (секущая).']),
    B.formula('N=\\frac{n(n-1)}{2}', [
      ["n — nuqtalar soni; N — kesmalar (yoki juftliklar) soni.", 'n — число точек; N — число отрезков (или пар).'],
    ], ["Juftliklar formulasi", 'Формула числа пар']),
    B.table([["Nuqtalar soni n", 'Число точек n'], ['Kesmalar soni', 'Число отрезков'], ['Hisob', 'Расчёт']], [
      [['2', '2'], ['1', '1'], ['2 · 1 : 2', '2 · 1 : 2']],
      [['3', '3'], ['3', '3'], ['3 · 2 : 2', '3 · 2 : 2']],
      [['4', '4'], ['6', '6'], ['4 · 3 : 2', '4 · 3 : 2']],
      [['5', '5'], ['10', '10'], ['5 · 4 : 2', '5 · 4 : 2']],
      [['6', '6'], ['15', '15'], ['6 · 5 : 2', '6 · 5 : 2']],
    ], ["To'g'ri chiziqdagi nuqtalar va kesmalar", 'Точки на прямой и отрезки']),
    B.rule(["Sanash: 1) obyekt nima bilan aniqlanishini toping (kesma — ikki uch, to'g'ri chiziq — ikki nuqta); 2) juftlarni tartib bilan yozing (A bilan: AB, AC, ...; B bilan: BC, ... — oldingilarni takrorlamay); 3) yoki formuladan foydalaning; 4) kichik son uchun chizib tekshiring. Aylana: d = 2r; eng uzun vatar — diametr.", 'Подсчёт: 1) определите, чем задаётся объект (отрезок — двумя концами, прямая — двумя точками); 2) выписывайте пары по порядку (с A: AB, AC, ...; с B: BC, ... — не повторяя прежних); 3) или используйте формулу; 4) для малых чисел проверьте рисунком. Окружность: d = 2r; самая длинная хорда — диаметр.']),
    B.why(["Nega diametr eng uzun vatar? Vatar AB ning uchlari markaz O dan r masofada. Uchburchak tengsizligi bo'yicha AB ≤ AO + OB = r + r = 2r, tenglik esa faqat O kesma ustida yotganda, ya'ni vatar diametr bo'lganda bajariladi.", 'Почему диаметр — самая длинная хорда? Концы хорды AB удалены от центра O на r. По неравенству треугольника AB ≤ AO + OB = r + r = 2r, а равенство — только когда O лежит на отрезке, то есть хорда — диаметр.']),
    B.example(["To'g'ri chiziqda A, B, C, D, E nuqtalar belgilangan. Nechta kesma hosil bo'ldi?", 'На прямой отмечены точки A, B, C, D, E. Сколько получилось отрезков?'], [
      ['A bilan: AB, AC, AD, AE — 4 ta; B bilan: BC, BD, BE — 3 ta; C bilan: CD, CE — 2 ta; D bilan: DE — 1 ta.', 'С A: AB, AC, AD, AE — 4; с B: BC, BD, BE — 3; с C: CD, CE — 2; с D: DE — 1.'],
      ['4 + 3 + 2 + 1 = 10; formula: 5 · 4 : 2 = 10.', '4 + 3 + 2 + 1 = 10; по формуле: 5 · 4 : 2 = 10.'],
    ], ['10 ta', '10']),
    B.example(["AB kesma 12 sm. C — AB ning o'rtasi, D — CB ning o'rtasi. AD ni toping.", 'Отрезок AB = 12 см. C — середина AB, D — середина CB. Найдите AD.'], [
      ['AC = CB = 12 : 2 = 6 sm.', 'AC = CB = 12 : 2 = 6 см.'],
      ['CD = 6 : 2 = 3 sm.', 'CD = 6 : 2 = 3 см.'],
      ['AD = AC + CD = 6 + 3 = 9 sm.', 'AD = AC + CD = 6 + 3 = 9 см.'],
    ], ['9 sm', '9 см']),
    B.example(["Radiuslari 5 sm va 3 sm bo'lgan ikki aylana markazlari orasidagi masofa 8 sm. Ular nechta umumiy nuqtaga ega?", 'Расстояние между центрами окружностей с радиусами 5 см и 3 см равно 8 см. Сколько у них общих точек?'], [
      ["Radiuslar yig'indisi: 5 + 3 = 8 sm — markazlar orasidagi masofaga teng.", 'Сумма радиусов: 5 + 3 = 8 см — равна расстоянию между центрами.'],
      ["Demak, aylanalar tashqi tomondan urinadi — bitta umumiy nuqta (markazlarni tutashtiruvchi kesmada).", 'Значит, окружности касаются внешним образом — одна общая точка (на отрезке, соединяющем центры).'],
    ], ['1 ta', '1']),
    B.exception(null, [
      ["Agar nuqtalarning uchtasi bir to'g'ri chiziqda yotsa, ular orqali o'tkaziladigan to'g'ri chiziqlar soni formuladan kam bo'ladi: bir to'g'ri chiziqdagi 3 nuqta 3 emas, 1 ta to'g'ri chiziq beradi.", 'Если три точки лежат на одной прямой, прямых через них меньше, чем по формуле: 3 точки на одной прямой дают не 3, а 1 прямую.'],
      ["«Radius» so'zi ham kesmani, ham uning uzunligini bildiradi; aylananing radiuslari cheksiz ko'p.", 'Слово «радиус» означает и отрезок, и его длину; радиусов у окружности бесконечно много.'],
      ["Yuz doiraga tegishli, aylanaga emas: aylana — chiziq.", 'Площадь относится к кругу, а не к окружности: окружность — линия.'],
    ]),
    B.mistake(null, [
      ["Faqat qo'shni nuqtalar orasidagi kesmalarni sanash (5 nuqta → 4). Tuzatish: har bir uchdan chiquvchi kesmalarni tartib bilan yozish.", 'Считать только отрезки между соседними точками (5 точек → 4). Исправление: выписывать по порядку отрезки из каждого конца.'],
      ["AB va BA ni ikki marta sanash (5 nuqta → 20). Tuzatish: kesma uchlar juftligi bilan aniqlanadi, tartib muhim emas.", 'Считать AB и BA дважды (5 точек → 20). Исправление: отрезок задаётся парой концов, порядок не важен.'],
      ["To'g'ri chiziqning uzunligini o'lchash. Tuzatish: o'lchanadigani — kesma; to'g'ri chiziq cheksiz.", 'Измерять длину прямой. Исправление: измеряют отрезок; прямая бесконечна.'],
    ]),
    B.try(oq('a-m6-lc-t1', '2.2.4', { ...M(LC, LC_SRC), d: 2, rule: ['Vatar ikki uch bilan aniqlanadi: n(n − 1) : 2.', 'Хорда задаётся двумя концами: n(n − 1) : 2.'], steps: [['6 · 5 = 30.', '6 · 5 = 30.'], ['30 : 2 = 15.', '30 : 2 = 15.']] },
      ["Aylanada 6 ta nuqta belgilangan. Shu nuqtalarni juft-juft tutashtirib nechta vatar o'tkazish mumkin? (son)", 'На окружности отмечены 6 точек. Сколько хорд можно провести, соединяя эти точки попарно? (число)'], '15',
      ["Har bir vatar — ikki nuqta juftligi: 6 · 5 : 2 = 15.", 'Каждая хорда — пара точек: 6 · 5 : 2 = 15.'], {}, 15)),
    B.apply(["Bu mavzular 1–4-sinflarda chizg'ich va sirkul bilan ishlashda, geometrik shakllarni tanishda o'rganiladi; sanash masalalari esa olimpiada va testlarda ko'p uchraydi. Juftliklar formulasi keyinroq kombinatorikada (qo'l berib ko'rishishlar, o'yinlar soni) yana kerak bo'ladi.", 'Эти темы изучают в 1–4 классах при работе с линейкой и циркулем, при знакомстве с фигурами; задачи на подсчёт часты в олимпиадах и тестах. Формула числа пар позже снова понадобится в комбинаторике (рукопожатия, число игр).']),
    B.method(["Darsni qanday o'tkazish:", 'Как провести урок:'], [
      ["Ip va ikki mix: ikki nuqta orqali bitta to'g'ri chiziq; uchinchi nuqtani qo'shib, yangi kesmalarni rangli qalam bilan chizish.", 'Нитка и два гвоздика: через две точки одна прямая; добавить третью точку и рисовать новые отрезки цветными карандашами.'],
      ["Jadval tuzish: 2, 3, 4, 5 nuqta — kesmalar sonini o'quvchilar o'zi topadi va qonuniyatni (1, 3, 6, 10) payqaydi.", 'Таблица: 2, 3, 4, 5 точек — ученики сами находят число отрезков и замечают закономерность (1, 3, 6, 10).'],
      ["Sirkul bilan: bir xil radiusli aylanalar, diametrni chizg'ichda o'lchab d = 2r ni tekshirish.", 'С циркулем: окружности одного радиуса, измерить диаметр линейкой и проверить d = 2r.'],
      ["Ip va doira (tarelka): ip aylanani 0, 1, 2 nuqtada «kesishi» — joylashuvlarni ko'rsatish.", 'Нитка и тарелка: нитка «пересекает» окружность в 0, 1, 2 точках — показать положения.'],
      ["Tekshirish: «Nechta kesma?» kartochkalari, aylana elementlarini rasmda topish.", 'Проверка: карточки «Сколько отрезков?», найти элементы окружности на рисунке.'],
    ]),
    B.summary(null, [
      ["Ikki nuqta orqali bitta to'g'ri chiziq; ikki to'g'ri chiziq ko'pi bilan bitta nuqtada kesishadi; kesma ikki uch bilan aniqlanadi.", 'Через две точки — одна прямая; две прямые пересекаются не более чем в одной точке; отрезок задаётся двумя концами.'],
      ["n nuqtali to'g'ri chiziqda n(n − 1) : 2 ta kesma bor.", 'На прямой с n точками n(n − 1) : 2 отрезков.'],
      ["d = 2r; diametr — eng uzun vatar; to'g'ri chiziq va aylana 0, 1 yoki 2 nuqtada uchrashadi.", 'd = 2r; диаметр — самая длинная хорда; прямая и окружность имеют 0, 1 или 2 общие точки.'],
    ]),
  ],
  check: [
    oq('a-m6-lc-c1', '2.2.1', { ...M(LC, LC_SRC), d: 3, steps: [["Har ikki to'g'ri chiziq ko'pi bilan bitta nuqtada kesishadi.", 'Каждые две прямые пересекаются не более чем в одной точке.'], ['Juftlar: 4 · 3 : 2 = 6.', 'Пар: 4 · 3 : 2 = 6.']] },
      ["Tekislikda 4 ta to'g'ri chiziq o'tkazilgan. Ular eng ko'pi bilan nechta nuqtada kesishishi mumkin? (son)", 'На плоскости проведены 4 прямые. В скольких точках они могут пересекаться самое большее? (число)'], '6',
      ["Har bir juft to'g'ri chiziq ko'pi bilan bitta nuqta beradi: 4 · 3 : 2 = 6 (hech qaysi ikkitasi parallel emas, uchtasi bir nuqtadan o'tmaydi).", 'Каждая пара прямых даёт не более одной точки: 4 · 3 : 2 = 6 (никакие две не параллельны, никакие три не проходят через одну точку).'], {}, 6),
    cq('a-m6-lc-c2', '2.2.4', { ...M(LC, LC_SRC), d: 1 }, ["Aylananing radiusi 3,5 sm. Uning diametri qancha?", 'Радиус окружности 3,5 см. Чему равен её диаметр?'],
      [[['7 sm', '7 см']], [['3,5 sm', '3,5 см'], ["Bu radiusning o'zi.", 'Это сам радиус.']], [['1,75 sm', '1,75 см'], ["Radius ikkiga bo'lingan — teskari amal.", 'Радиус разделили на 2 — обратное действие.']], [['10,5 sm', '10,5 см'], ["Radius uchga ko'paytirilgan.", 'Радиус умножили на 3.']]],
      'A', ['d = 2r = 2 · 3,5 = 7 sm.', 'd = 2r = 2 · 3,5 = 7 см.']),
    cq('a-m6-lc-c3', '2.2.4', { ...M(LC, LC_SRC), d: 2 }, ["To'g'ri chiziq va aylana nechta umumiy nuqtaga ega bo'la **olmaydi**?", 'Сколько общих точек **не могут** иметь прямая и окружность?'],
      [[['3 ta', '3']], [['0 ta', '0'], ["Mumkin: to'g'ri chiziq aylanadan uzoqda.", 'Возможно: прямая проходит мимо окружности.']], [['1 ta', '1'], ['Mumkin: urinma.', 'Возможно: касательная.']], [['2 ta', '2'], ['Mumkin: kesuvchi.', 'Возможно: секущая.']]],
      'A', ["Umumiy nuqtalar 0, 1 yoki 2 bo'ladi; 3 ta bo'lishi mumkin emas.", 'Общих точек 0, 1 или 2; трёх быть не может.']),
    oq('a-m6-lc-c4', '2.2.1', { ...M(LC, LC_SRC), d: 2, steps: [['KM = MN = 16 : 2 = 8.', 'KM = MN = 16 : 2 = 8.'], ['MP = 8 : 2 = 4; KP = 8 + 4 = 12.', 'MP = 8 : 2 = 4; KP = 8 + 4 = 12.']] },
      ["KN kesma 16 sm. M — KN ning o'rtasi, P — MN ning o'rtasi. KP kesma necha santimetr? (son)", 'Отрезок KN = 16 см. M — середина KN, P — середина MN. Сколько сантиметров в отрезке KP? (число)'], '12',
      ['KM = 8, MP = 4, KP = KM + MP = 12 sm.', 'KM = 8, MP = 4, KP = KM + MP = 12 см.'], {}, 12),
    cq('a-m6-lc-c5', '2.2.4', { ...M(LC, LC_SRC), d: 3 }, ["Radiuslari 6 sm va 2 sm bo'lgan aylanalar markazlari orasidagi masofa 8 sm. Ularning umumiy nuqtalari nechta?", 'Расстояние между центрами окружностей с радиусами 6 см и 2 см равно 8 см. Сколько у них общих точек?'],
      [[['1 ta', '1']], [['2 ta', '2'], ["2 nuqta uchun masofa radiuslar yig'indisidan kichik bo'lishi kerak edi.", 'Для двух точек расстояние должно быть меньше суммы радиусов.']], [['0 ta', '0'], ["0 nuqta uchun masofa 8 sm dan katta bo'lishi kerak edi.", 'Для 0 точек расстояние должно быть больше 8 см.']], [["Cheksiz ko'p", 'Бесконечно много'], ["Faqat ustma-ust tushgan aylanalarda.", 'Только у совпадающих окружностей.']]],
      'A', ["6 + 2 = 8 — masofaga teng: aylanalar tashqi urinadi, bitta umumiy nuqta.", '6 + 2 = 8 — равно расстоянию: окружности касаются внешним образом, одна общая точка.']),
    cq('a-m6-lc-c6', '2.2.1', { ...M(LC, LC_SRC), d: 1 }, ["Ikki turli nuqta orqali nechta to'g'ri chiziq o'tkazish mumkin?", 'Сколько прямых можно провести через две различные точки?'],
      [[['Faqat bitta', 'Ровно одну']], [['Ikkita', 'Две'], ["Ikkinchi to'g'ri chiziq birinchisi bilan ustma-ust tushadi.", 'Вторая прямая совпадёт с первой.']], [["Cheksiz ko'p", 'Бесконечно много'], ["Bu bitta nuqta orqali o'tkaziladiganlar.", 'Это через одну точку.']], [['Birorta ham', 'Ни одной'], ["Doim bitta o'tkazish mumkin.", 'Одну провести можно всегда.']]],
      'A', ["Ikki turli nuqta orqali yagona to'g'ri chiziq o'tadi.", 'Через две различные точки проходит единственная прямая.']),
  ],
});

/* ======================= 4. Nets, surface area, volume and measurement tasks ======================= */
const NS = 'math-nets-surface';
const NS_SRC = ['m6-net-ru', 'm6-cube-ru', 'm4-litre-en'];
export const MATH_NETS_SURFACE = lesson({
  id: NS, module: 'math-geo', level: 'core', stage: 'B', minutes: 26, codes: ['2.2.5', '2.2.10', '2.2.6'], requires: ['math-solids', 'math-volume', 'math-units'], sourceIds: [...S, ...NS_SRC],
  title: ["Yoyilma, sirt yuzi, hajm va o'lchov masalalari", 'Развёртка, площадь поверхности, объём и задачи на измерение'],
  blocks: [
    B.intro(["O'quvchi qutini yasash uchun karton qirqmoqchi: qancha karton kerak? Akvariumga necha litr suv sig'adi? Kub sirti bo'yalib, mayda kubchalarga kesilsa, nechtasi bo'yalgan bo'ladi? Bu savollarning hammasi fazoviy jismni yoyilma, yoqlar, qirralar va o'lchov birliklari orqali «ko'ra olish»ni talab qiladi.", 'Ученик хочет вырезать картон для коробки: сколько картона нужно? Сколько литров воды войдёт в аквариум? Сколько маленьких кубиков окажутся окрашенными, если покрасить куб и распилить? Все эти вопросы требуют «видеть» тело через развёртку, грани, рёбра и единицы измерения.']),
    B.definition(["**Yoyilma** — ko'pyoqning yoqlariga teng ko'pburchaklar to'plami, qaysi tomonlar yopishtirilishi ko'rsatilgan holda. **Sirt yuzi** — barcha yoqlar yuzlarining yig'indisi (kv. birliklarda). **Hajm** — jism egallagan fazo miqdori (kub birliklarda). **To'g'ri burchakli parallelepiped** (quti) a × b × c: 6 yoq (3 juft teng), 12 qirra, 8 uch; **kub** — barcha qirralari teng quti: sirt 6a², hajm a³.", '**Развёртка** — набор многоугольников, равных граням многогранника, с указанием, какие стороны склеиваются. **Площадь поверхности** — сумма площадей всех граней (в кв. единицах). **Объём** — часть пространства, занимаемая телом (в куб. единицах). **Прямоугольный параллелепипед** (коробка) a × b × c: 6 граней (3 пары равных), 12 рёбер, 8 вершин; **куб** — коробка с равными рёбрами: поверхность 6a², объём a³.']),
    B.explain(["Quti yoqlari uch juft: a × b (ost va ust), a × c va b × c (yon yoqlar). Shuning uchun S = 2(ab + bc + ac), V = abc, qirralar uzunligi yig'indisi 4(a + b + c) — har o'lchamda 4 tadan qirra. Kubning yoyilmasi bitta emas — bir nechta turli yoyilma bor; lekin oltita kvadratdan iborat har qanday shakl yoyilma emas. Yoyilmada qatorda turgan to'rt kvadratning 1- va 3-, 2- va 4-si **qarama-qarshi** yoqlar. Bo'yalgan kub n × n × n ni birlik kubchalarga kessak: 8 ta burchak kubchada 3 yoq bo'yalgan; har bir qirrada (burchaklarsiz) n − 2 ta kubchada 2 yoq — jami 12(n − 2); har bir yoqning ichki qismida (n − 2)² ta kubchada 1 yoq — jami 6(n − 2)²; ichkarida (n − 2)³ ta kubcha bo'yalmagan.", 'Грани коробки — три пары: a × b (дно и крышка), a × c и b × c (боковые). Поэтому S = 2(ab + bc + ac), V = abc, сумма длин рёбер 4(a + b + c) — по 4 ребра каждого измерения. Развёртка куба не одна — есть несколько различных развёрток; но не всякая фигура из шести квадратов — развёртка. В ряду из четырёх квадратов развёртки 1-й и 3-й, 2-й и 4-й — **противоположные** грани. Окрашенный куб n × n × n режем на единичные кубики: у 8 угловых окрашены 3 грани; на каждом ребре (без углов) n − 2 кубиков с 2 гранями — всего 12(n − 2); в середине каждой грани (n − 2)² кубиков с 1 гранью — всего 6(n − 2)²; внутри (n − 2)³ неокрашенных.']),
    B.formula('S=2(ab+bc+ac),\\qquad V=abc,\\qquad L=4(a+b+c)', [
      ["S — sirt yuzi, V — hajm, L — barcha qirralar uzunligi; kub uchun S = 6a², V = a³, L = 12a.", 'S — площадь поверхности, V — объём, L — сумма длин рёбер; для куба S = 6a², V = a³, L = 12a.'],
    ]),
    B.widget('cubenet', ["Yoyilmani buklang: qaysi kvadratlar qarama-qarshi yoq bo'lishini kuzating.", 'Сложите развёртку: проследите, какие квадраты станут противоположными гранями.']),
    B.table([["Bo'yalgan yoqlar", 'Окрашено граней'], ['Qayerda', 'Где'], ['n = 3', 'n = 3'], ['n = 4', 'n = 4']], [
      [['3', '3'], ['Burchaklarda', 'В углах'], ['8', '8'], ['8', '8']],
      [['2', '2'], ["Qirralarda: 12(n − 2)", 'На рёбрах: 12(n − 2)'], ['12', '12'], ['24', '24']],
      [['1', '1'], ["Yoqlar o'rtasida: 6(n − 2)²", 'В середине граней: 6(n − 2)²'], ['6', '6'], ['24', '24']],
      [['0', '0'], ['Ichkarida: (n − 2)³', 'Внутри: (n − 2)³'], ['1', '1'], ['8', '8']],
    ], ["Bo'yalgan kub: jami n³ ta kubcha", 'Окрашенный куб: всего n³ кубиков']),
    B.rule(["Masala tartibi: 1) jism turini va o'lchamlarini aniqlang; 2) **birliklarni tenglashtiring** (1 m = 100 sm, 1 dm = 10 sm, 1 kg = 1000 g, 1 t = 1000 kg, 1 l = 1 dm³ = 1000 sm³); 3) nima so'ralganini ajrating: uzunlik (qirralar), yuz (sirt, kv. birlik) yoki hajm (kub birlik); 4) formula bilan hisoblang va birlikni yozing.", 'Порядок решения: 1) определите вид тела и размеры; 2) **уравняйте единицы** (1 м = 100 см, 1 дм = 10 см, 1 кг = 1000 г, 1 т = 1000 кг, 1 л = 1 дм³ = 1000 см³); 3) разберитесь, что спрашивают: длину (рёбра), площадь (поверхность, кв. ед.) или объём (куб. ед.); 4) вычислите по формуле и запишите единицу.']),
    B.why(["Nega bo'yalgan kubchalar jami n³ ta chiqadi? Tekshiramiz: 8 + 12(n − 2) + 6(n − 2)² + (n − 2)³. m = n − 2 deb olsak: 8 + 12m + 6m² + m³ = (m + 2)³ = n³. Demak, sanoq to'g'ri: har bir kubcha aynan bitta guruhga tushdi.", 'Почему всего получается n³ кубиков? Проверим: 8 + 12(n − 2) + 6(n − 2)² + (n − 2)³. Обозначим m = n − 2: 8 + 12m + 6m² + m³ = (m + 2)³ = n³. Значит, подсчёт верен: каждый кубик попал ровно в одну группу.']),
    B.example(["Quti o'lchamlari 5 sm × 4 sm × 3 sm. Sirt yuzi va hajmini toping.", 'Коробка 5 см × 4 см × 3 см. Найдите площадь поверхности и объём.'], [
      ['Yoqlar: 5 · 4 = 20, 4 · 3 = 12, 5 · 3 = 15 (sm²).', 'Грани: 5 · 4 = 20, 4 · 3 = 12, 5 · 3 = 15 (см²).'],
      ['S = 2(20 + 12 + 15) = 94 sm².', 'S = 2(20 + 12 + 15) = 94 см².'],
      ['V = 5 · 4 · 3 = 60 sm³.', 'V = 5 · 4 · 3 = 60 см³.'],
    ], ['94 sm²; 60 sm³', '94 см²; 60 см³']),
    B.example(["4 × 4 × 4 kub sirti bo'yalib, 64 ta birlik kubchaga kesildi. Nechta kubchada aynan bitta yoq bo'yalgan?", 'Куб 4 × 4 × 4 окрасили снаружи и распилили на 64 единичных кубика. У скольких кубиков окрашена ровно одна грань?'], [
      ['Har bir yoqning ichki qismi (n − 2)² = 2² = 4 ta kubcha.', 'Внутренняя часть каждой грани — (n − 2)² = 2² = 4 кубика.'],
      ['Yoqlar 6 ta: 6 · 4 = 24.', 'Граней 6: 6 · 4 = 24.'],
      ["Tekshirish: 8 + 24 + 24 + 8 = 64.", 'Проверка: 8 + 24 + 24 + 8 = 64.'],
    ], ['24', '24']),
    B.example(["Akvarium o'lchamlari 50 sm × 30 sm × 40 sm. Unga necha litr suv sig'adi?", 'Аквариум 50 см × 30 см × 40 см. Сколько литров воды в него войдёт?'], [
      ['V = 50 · 30 · 40 = 60 000 sm³.', 'V = 50 · 30 · 40 = 60 000 см³.'],
      ['1 l = 1 dm³ = 1000 sm³: 60 000 : 1000 = 60 l.', '1 л = 1 дм³ = 1000 см³: 60 000 : 1000 = 60 л.'],
    ], ['60 l', '60 л'], ["Yoki avval detsimetrga: 5 · 3 · 4 = 60 dm³.", 'Или сразу в дециметрах: 5 · 3 · 4 = 60 дм³.']),
    B.exception(null, [
      ["Qirra 2 marta oshsa, sirt yuzi 4 marta, hajm 8 marta oshadi — «hammasi 2 marta» emas.", 'Если ребро увеличить в 2 раза, площадь поверхности вырастет в 4 раза, объём — в 8 раз, а не «всё в 2 раза».'],
      ["Ochiq quti (qopqoqsiz) uchun sirtdan bitta yoq (ust) ayiriladi: S = 2(ab + bc + ac) − ab.", 'Для открытой коробки (без крышки) из поверхности вычитают одну грань: S = 2(ab + bc + ac) − ab.'],
      ["n = 1 da bo'yalgan kub formulalari ishlamaydi: bitta kubchaning 6 yog'i bo'yalgan.", 'При n = 1 формулы окрашенного куба не работают: у единственного кубика окрашены все 6 граней.'],
    ]),
    B.mistake(null, [
      ["Sirt va hajmni aralashtirish: S = abc. Tuzatish: yuz — kvadratlar bilan qoplash (sm²), hajm — kubchalar bilan to'ldirish (sm³).", 'Путать поверхность и объём: S = abc. Исправление: площадь — покрыть квадратами (см²), объём — заполнить кубиками (см³).'],
      ["Sirtni hisoblashda faqat uchta yoqni olish. Tuzatish: har bir yoqning juftini ko'rsatish (ost–ust, old–orqa, chap–o'ng).", 'Считать поверхность по трём граням. Исправление: показать пару каждой грани (дно–крышка, перед–зад, лево–право).'],
      ["1 m = 10 sm, 1 kg = 100 g deb hisoblash. Tuzatish: birliklar jadvali va chizg'ich, tarozi bilan amaliy tekshirish.", 'Считать 1 м = 10 см, 1 кг = 100 г. Исправление: таблица единиц и практическая проверка линейкой и весами.'],
      ["Bo'yalgan kubda burchak kubchalarini qirralar bilan birga ikki marta sanash. Tuzatish: qirradan n − 2 ta, ya'ni burchaklarsiz.", 'В окрашенном кубе считать угловые кубики дважды вместе с рёбрами. Исправление: на ребре n − 2 кубика — без углов.'],
    ]),
    B.try(oq('a-m6-ns-t1', '2.2.10', { ...M(NS, NS_SRC), d: 1, rule: ['Kub sirti S = 6a².', 'Поверхность куба S = 6a².'], steps: [['Bitta yoq: 5 · 5 = 25 sm².', 'Одна грань: 5 · 5 = 25 см².'], ['6 · 25 = 150 sm².', '6 · 25 = 150 см².']] },
      ["Kubning qirrasi 5 sm. Uning sirt yuzi necha kvadrat santimetr? (son)", 'Ребро куба 5 см. Сколько квадратных сантиметров составляет площадь его поверхности? (число)'], '150',
      ['6 · 5 · 5 = 150 sm².', '6 · 5 · 5 = 150 см².'], {}, 150)),
    B.apply(["Fazoviy jismlar, yuz va hajm 3–4-sinflarda o'lchov birliklari bilan birga o'rganiladi: karton qutini yasash, xonani bo'yash, idishga suv quyish kabi amaliy masalalar. Yoyilmalar fazoviy tasavvurni rivojlantiradi; bo'yalgan kub va yoyilmadagi qarama-qarshi yoqlar olimpiada va testlarda ko'p uchraydi.", 'Пространственные тела, площадь и объём изучают в 3–4 классах вместе с единицами измерения: склеить коробку, покрасить комнату, налить воду в сосуд. Развёртки развивают пространственное воображение; окрашенный куб и противоположные грани развёртки часты в олимпиадах и тестах.']),
    B.method(["Darsni qanday o'tkazish:", 'Как провести урок:'], [
      ["Haqiqiy quti (sharbat qutisi) ni qirqib yoyish; yoqlarni o'lchab, sirtni hisoblash va yoyilma yuzi bilan solishtirish.", 'Разрезать настоящую коробку (из-под сока) и развернуть; измерить грани, вычислить поверхность и сравнить с площадью развёртки.'],
      ["Kubchalardan quti yig'ish: hajmni sanash, keyin V = abc formulasini «kashf qilish».", 'Собрать коробку из кубиков: сосчитать объём, затем «открыть» формулу V = abc.'],
      ["Bo'yalgan kub: 27 ta kubchadan kub yig'ib, yoqlarni stiker bilan belgilash va guruhlarni sanash.", 'Окрашенный куб: собрать куб из 27 кубиков, отметить грани наклейками и сосчитать группы.'],
      ["O'lchov: 1 l li idishni 1 dm³ li kubik idish bilan solishtirish; tarozi bilan 1 kg = 1000 g ni tekshirish.", 'Измерения: сравнить литровую бутылку с кубическим сосудом 1 дм³; на весах проверить 1 кг = 1000 г.'],
      ["Tekshirish: «Yoyilmami yoki yo'q?» kartochkalari; birliklarni almashtirish mashqi.", 'Проверка: карточки «Развёртка или нет?»; упражнение на перевод единиц.'],
    ]),
    B.summary(null, [
      ["Quti: S = 2(ab + bc + ac), V = abc, qirralar 4(a + b + c); kub: 6a², a³, 12a.", 'Коробка: S = 2(ab + bc + ac), V = abc, рёбра 4(a + b + c); куб: 6a², a³, 12a.'],
      ["Kubning bir nechta yoyilmasi bor; qatordagi to'rt kvadratning 1–3 va 2–4 qarama-qarshi.", 'У куба несколько развёрток; в ряду из четырёх квадратов противоположны 1–3 и 2–4.'],
      ["Bo'yalgan kub: 8; 12(n − 2); 6(n − 2)²; (n − 2)³. Hisobdan oldin birliklarni tenglashtiring.", 'Окрашенный куб: 8; 12(n − 2); 6(n − 2)²; (n − 2)³. Перед вычислением уравняйте единицы.'],
    ]),
  ],
  check: [
    cq('a-m6-ns-c1', '2.2.5', { ...M(NS, NS_SRC), d: 2 }, ["3 × 3 × 3 kub sirti bo'yalib, 27 ta kubchaga kesildi. Nechta kubchada aynan ikki yoq bo'yalgan?", 'Куб 3 × 3 × 3 окрасили снаружи и распилили на 27 кубиков. У скольких кубиков окрашены ровно две грани?'],
      [[['12', '12']], [['8', '8'], ["Bu uch yog'i bo'yalgan burchak kubchalar.", 'Это угловые кубики с тремя окрашенными гранями.']], [['6', '6'], ["Bu bitta yog'i bo'yalganlar.", 'Это кубики с одной окрашенной гранью.']], [['24', '24'], ["Har bir qirrada 1 ta emas, 2 ta deb olingan.", 'На каждом ребре взято 2 кубика вместо 1.']]],
      'A', ["12 ta qirraning har birida burchaklarsiz 3 − 2 = 1 kubcha: 12.", 'На каждом из 12 рёбер без углов 3 − 2 = 1 кубик: 12.']),
    oq('a-m6-ns-c2', '2.2.10', { ...M(NS, NS_SRC), d: 1, steps: [['V = 6 · 5 · 2.', 'V = 6 · 5 · 2.'], ['= 60 sm³.', '= 60 см³.']] },
      ["Quti o'lchamlari 6 sm, 5 sm va 2 sm. Uning hajmi necha kub santimetr? (son)", 'Размеры коробки 6 см, 5 см и 2 см. Сколько кубических сантиметров её объём? (число)'], '60',
      ['V = abc = 6 · 5 · 2 = 60 sm³.', 'V = abc = 6 · 5 · 2 = 60 см³.'], {}, 60),
    oq('a-m6-ns-c3', '2.2.6', { ...M(NS, NS_SRC), d: 2, steps: [['5 m = 500 sm; 1 m 35 sm = 135 sm.', '5 м = 500 см; 1 м 35 см = 135 см.'], ['500 − 135 = 365.', '500 − 135 = 365.']] },
      ["Lentaning uzunligi 5 m. Undan 1 m 35 sm qirqib olindi. Necha santimetr lenta qoldi? (son)", 'Длина ленты 5 м. От неё отрезали 1 м 35 см. Сколько сантиметров ленты осталось? (число)'], '365',
      ["Avval bir xil birlikka: 500 sm − 135 sm = 365 sm (3 m 65 sm).", 'Сначала к одной единице: 500 см − 135 см = 365 см (3 м 65 см).'], {}, 365),
    cq('a-m6-ns-c4', '2.2.6', { ...M(NS, NS_SRC), d: 2 }, ["Yuk mashinasida 3 t 250 kg yuk bor edi. Omborda 1 t 500 kg tushirildi. Mashinada qancha yuk qoldi?", 'В грузовике было 3 т 250 кг груза. На складе выгрузили 1 т 500 кг. Сколько груза осталось в машине?'],
      [[['1 t 750 kg', '1 т 750 кг']], [['2 t 750 kg', '2 т 750 кг'], ["Faqat 500 kg ayirilgan, 1 t unutilgan.", 'Вычли только 500 кг, забыли 1 т.']], [['2 t 250 kg', '2 т 250 кг'], ["Kilogrammlar «kattadan kichikni» ayirilgan: 500 − 250.", 'Килограммы вычли «из большего меньшее»: 500 − 250.']], [['4 t 750 kg', '4 т 750 кг'], ["Ayirish o'rniga qo'shilgan.", 'Сложили вместо вычитания.']]],
      'A', ['1 t = 1000 kg: 3250 kg − 1500 kg = 1750 kg = 1 t 750 kg.', '1 т = 1000 кг: 3250 кг − 1500 кг = 1750 кг = 1 т 750 кг.']),
    cq('a-m6-ns-c5', '2.2.5', { ...M(NS, NS_SRC), d: 2 }, ["Kub yoyilmasida to'rt kvadrat bir qatorda turibdi: 1, 2, 3, 4. Kub buklanganda qaysi juftlik qarama-qarshi yoqlar bo'ladi?", 'В развёртке куба четыре квадрата стоят в ряд: 1, 2, 3, 4. Какая пара станет противоположными гранями?'],
      [[['1 va 3', '1 и 3']], [['1 va 2', '1 и 2'], ["Qo'shni kvadratlar umumiy qirraga ega — qo'shni yoqlar.", 'Соседние квадраты имеют общее ребро — смежные грани.']], [['2 va 3', '2 и 3'], ["Ular ham qo'shni.", 'Они тоже соседние.']], [['1 va 4', '1 и 4'], ["Halqa yopilganda 1 va 4 yopishadi — qo'shni bo'ladi.", 'При замыкании кольца 1 и 4 склеиваются — становятся соседними.']]],
      'A', ["To'rt kvadrat halqaga buklanadi: bittadan keyingi kvadrat qarama-qarshi (1–3, 2–4).", 'Четыре квадрата сворачиваются в кольцо: через один — противоположные (1–3, 2–4).']),
    oq('a-m6-ns-c6', '2.2.6', { ...M(NS, NS_SRC), d: 2, steps: [["Har o'lchamda 4 tadan qirra.", 'По 4 ребра каждого измерения.'], ['4 · (5 + 4 + 3) = 48.', '4 · (5 + 4 + 3) = 48.']] },
      ["5 sm × 4 sm × 3 sm qutining karkasini simdan yasash uchun necha santimetr sim kerak? (son)", 'Сколько сантиметров проволоки нужно на каркас коробки 5 см × 4 см × 3 см? (число)'], '48',
      ['L = 4(a + b + c) = 4 · 12 = 48 sm.', 'L = 4(a + b + c) = 4 · 12 = 48 см.'], {}, 48),
  ],
});

/* ======================= 5. Three-set Venn diagrams and knights-and-knaves statements ======================= */
const VK = 'math-venn-knights';
const VK_SRC = ['m6-venn-ru', 'm6-incexc-ru', 'm6-knights-en'];
export const MATH_VENN_KNIGHTS = lesson({
  id: VK, module: 'math-logic', level: 'advanced', stage: 'B', minutes: 26, codes: ['2.3.1', '2.3.2'], requires: ['math-statements'], sourceIds: [...S, ...VK_SRC],
  title: ["Uch to'plamli Venn diagrammalari va «ritsar–yolg'onchi» masalalari", 'Диаграммы Венна для трёх множеств и задачи о рыцарях и лжецах'],
  blocks: [
    B.intro(["Sinfda 40 o'quvchi uch to'garakka qatnashadi, ba'zilari ikki-uchtasiga. «Hech qaysi to'garakka qatnashmaydiganlar nechta?» degan savolga ko'pchilik sonlarni oddiy qo'shadi va 40 dan ortiq javob oladi. Mantiq masalalarida ham xuddi shunday: «Ritsar doim rost, yolg'onchi doim yolg'on gapiradi» — gaplardan kim kimligini aniqlash kerak. Ikkala turdagi masala ham tartibli fikrlashni talab qiladi.", 'В классе 40 учеников ходят в три кружка, некоторые — в два-три. На вопрос «Сколько не ходят ни в один?» многие просто складывают числа и получают больше 40. В логических задачах так же: «Рыцарь всегда говорит правду, лжец всегда лжёт» — по высказываниям надо понять, кто есть кто. Оба типа задач требуют упорядоченного рассуждения.']),
    B.definition(["**Venn diagrammasi** — to'plamlarning barcha mumkin bo'lgan munosabatlarini ko'rsatuvchi chizma: universal to'plam — to'rtburchak, to'plamlar — uning ichidagi doiralar. n ta to'plam uchun 2ⁿ ta soha bor: uchta to'plamda 8 ta (7 tasi doiralar ichida, 1 tasi tashqarida). **Mulohaza** — rost yoki yolg'onligini aniqlash mumkin bo'lgan gap. **Ritsar** doim rost, **yolg'onchi** doim yolg'on gapiradi (R. Smallian masalalari).", '**Диаграмма Венна** — схема всех возможных отношений множеств: универсальное множество — прямоугольник, множества — круги внутри него. Для n множеств 2ⁿ областей: для трёх — 8 (7 внутри кругов, 1 снаружи). **Высказывание** — предложение, о котором можно сказать, истинно оно или ложно. **Рыцарь** всегда говорит правду, **лжец** всегда лжёт (задачи Р. Смаллиана).']),
    B.explain(["Uch to'plamli masalani **markazdan boshlab** to'ldiramiz: avval uchala to'plamga tegishlilar, keyin faqat ikkitasiga tegishlilar (juft kesishmadan markazni ayiramiz), so'ng faqat bittasiga tegishlilar, eng oxirida tashqi soha. Formula bilan: |A ∪ B ∪ C| = |A| + |B| + |C| − |A ∩ B| − |A ∩ C| − |B ∩ C| + |A ∩ B ∩ C| — kesishmalar ikki marta sanalgani uchun ayiriladi, markaz esa uch marta qo'shilib uch marta ayirilgani uchun qayta qo'shiladi. Ritsar–yolg'onchi masalalarida esa **farazlar usuli**: «A — ritsar» deb faraz qilamiz va barcha gaplar ziddiyatsiz bajarilishini tekshiramiz; keyin «A — yolg'onchi» farazini tekshiramiz. Ziddiyatga olib kelgan faraz tashlanadi.", 'Задачу с тремя множествами заполняем **от центра**: сначала принадлежащие всем трём, потом ровно двум (из попарного пересечения вычитаем центр), затем ровно одному, в конце — внешнюю область. Формулой: |A ∪ B ∪ C| = |A| + |B| + |C| − |A ∩ B| − |A ∩ C| − |B ∩ C| + |A ∩ B ∩ C| — пересечения вычитают, потому что они посчитаны дважды, а центр трижды прибавлен и трижды вычтен, поэтому его прибавляют снова. В задачах о рыцарях и лжецах — **метод предположений**: предполагаем «A — рыцарь» и проверяем, выполняются ли все высказывания без противоречий; затем проверяем «A — лжец». Предположение, ведущее к противоречию, отбрасываем.']),
    B.formula('|A\\cup B\\cup C|=|A|+|B|+|C|-|A\\cap B|-|A\\cap C|-|B\\cap C|+|A\\cap B\\cap C|', [
      ["Ikki to'plam uchun: |A ∪ B| = |A| + |B| − |A ∩ B|.", 'Для двух множеств: |A ∪ B| = |A| + |B| − |A ∩ B|.'],
    ], ["Kiritish–chiqarish formulasi", 'Формула включений-исключений']),
    B.widget('venn', ["Doiralarga sonlarni markazdan boshlab joylashtiring va har bir to'plam jami to'g'ri chiqishini tekshiring.", 'Расставьте числа в области, начиная с центра, и проверьте, что итог по каждому множеству верен.']),
    B.rule(["Venn: 1) markaz; 2) «faqat ikkitasi» = juft kesishma − markaz; 3) «faqat bittasi» = to'plam − unga tegishli ichki sohalar; 4) tashqi = jami − barcha ichki sohalar; 5) tekshirish: har bir doira yig'indisi shartga mos. Ritsar–yolg'onchi: 1) bitta odam haqida faraz; 2) uning gapidan xulosa; 3) boshqa gaplarni tekshirish; 4) ziddiyat bo'lsa — teskari faraz; 5) javobni barcha gaplarga qo'yib tekshirish.", 'Венн: 1) центр; 2) «ровно два» = попарное пересечение − центр; 3) «ровно одно» = множество − его внутренние области; 4) внешняя = всего − все внутренние области; 5) проверка: сумма в каждом круге совпадает с условием. Рыцари и лжецы: 1) предположение об одном жителе; 2) вывод из его слов; 3) проверка остальных высказываний; 4) при противоречии — обратное предположение; 5) проверка ответа по всем высказываниям.']),
    B.why(["Nega «Ikkalamiz ham yolg'onchimiz» degan gapni faqat yolg'onchi ayta oladi? Agar gapiruvchi ritsar bo'lsa, gap rost bo'lishi kerak — demak, u yolg'onchi; ziddiyat. Demak, gapiruvchi — yolg'onchi va gap yolg'on: «ikkalasi ham yolg'onchi» noto'g'ri, ya'ni sherigi — ritsar. «Men yolg'onchiman» degan gapni esa hech kim ayta olmaydi: ritsar o'zini yolg'onchi demaydi, yolg'onchi aytsa, gap rost bo'lib qoladi.", 'Почему фразу «Мы оба лжецы» может сказать только лжец? Если говорящий рыцарь, фраза истинна — значит, он лжец; противоречие. Значит, говорящий — лжец, и фраза ложна: «оба лжецы» неверно, то есть его товарищ — рыцарь. А фразу «Я лжец» не может сказать никто: рыцарь не назовёт себя лжецом, а если скажет лжец, фраза окажется правдой.']),
    B.example(["Sinfda 30 o'quvchi: 18 nafari futbol, 15 nafari shaxmat o'ynaydi, 6 nafari ikkalasini ham. Nechta o'quvchi hech birini o'ynamaydi?", 'В классе 30 учеников: 18 играют в футбол, 15 — в шахматы, 6 — в то и другое. Сколько не играют ни во что?'], [
      ["Kamida bittasini o'ynaydiganlar: 18 + 15 − 6 = 27.", 'Играют хотя бы в одно: 18 + 15 − 6 = 27.'],
      ["Hech birini o'ynamaydiganlar: 30 − 27 = 3.", 'Не играют ни во что: 30 − 27 = 3.'],
    ], ['3', '3']),
    B.example(["40 o'quvchidan raqsga 20, musiqaga 18, rasmga 15 nafari qatnashadi; raqs va musiqa — 8, raqs va rasm — 6, musiqa va rasm — 5, uchalasiga — 3 nafar. Nechta o'quvchi hech qaysi to'garakka qatnashmaydi?", 'Из 40 учеников в танцы ходят 20, в музыку 18, в рисование 15; в танцы и музыку — 8, в танцы и рисование — 6, в музыку и рисование — 5, во все три — 3. Сколько не ходят ни в один кружок?'], [
      ['Markaz: 3. Faqat ikkitasi: raqs–musiqa 8 − 3 = 5, raqs–rasm 6 − 3 = 3, musiqa–rasm 5 − 3 = 2.', 'Центр: 3. Ровно два: танцы–музыка 8 − 3 = 5, танцы–рисование 6 − 3 = 3, музыка–рисование 5 − 3 = 2.'],
      ['Faqat bittasi: raqs 20 − 5 − 3 − 3 = 9, musiqa 18 − 5 − 2 − 3 = 8, rasm 15 − 3 − 2 − 3 = 7.', 'Ровно один: танцы 20 − 5 − 3 − 3 = 9, музыка 18 − 5 − 2 − 3 = 8, рисование 15 − 3 − 2 − 3 = 7.'],
      ['Ichkarida: 3 + 5 + 3 + 2 + 9 + 8 + 7 = 37; tashqarida 40 − 37 = 3. Formula: 20 + 18 + 15 − 8 − 6 − 5 + 3 = 37.', 'Внутри: 3 + 5 + 3 + 2 + 9 + 8 + 7 = 37; снаружи 40 − 37 = 3. Формула: 20 + 18 + 15 − 8 − 6 − 5 + 3 = 37.'],
    ], ['3', '3']),
    B.example(["Orolda A va B uchrashdi. A: «B — yolg'onchi». B: «A ikkalamiz bir xil turdamiz». Kim kim?", 'На острове встретились A и B. A: «B — лжец». B: «Мы с A одного типа». Кто есть кто?'], [
      ["Faraz: A — ritsar. Unda B — yolg'onchi; B ning gapi yolg'on bo'lishi kerak: ular har xil turda — haqiqatan ham (ritsar va yolg'onchi). Ziddiyat yo'q.", 'Предположим: A — рыцарь. Тогда B — лжец; слова B должны быть ложны: они разного типа — так и есть (рыцарь и лжец). Противоречия нет.'],
      ["Faraz: A — yolg'onchi. Unda B — ritsar va uning gapi rost: ikkalasi bir xil turda. Lekin A yolg'onchi, B ritsar — ziddiyat.", 'Предположим: A — лжец. Тогда B — рыцарь и его слова истинны: они одного типа. Но A лжец, B рыцарь — противоречие.'],
      ["Javob: A — ritsar, B — yolg'onchi.", 'Ответ: A — рыцарь, B — лжец.'],
    ], ["A — ritsar, B — yolg'onchi", 'A — рыцарь, B — лжец']),
    B.exception(null, [
      ["Ba'zi sohalar bo'sh bo'lishi mumkin (0) — bu xato emas; lekin manfiy son chiqsa, shart qarama-qarshi yoki hisob noto'g'ri.", 'Некоторые области могут быть пустыми (0) — это не ошибка; но отрицательное число означает противоречивое условие или ошибку в счёте.'],
      ["Ba'zi gaplarda gapiruvchining turini aniqlab bo'lmaydi: masalan, A: «Men ritsarman» — buni ham ritsar, ham yolg'onchi ayta oladi.", 'Иногда тип говорящего не определить: например, A: «Я рыцарь» — это может сказать и рыцарь, и лжец.'],
    ]),
    B.mistake(null, [
      ["To'plamlarni oddiy qo'shish (20 + 18 + 15 = 53 > 40). Tuzatish: kesishmalar ikki marta sanalganini Venn chizmasida ko'rsatish.", 'Просто складывать множества (20 + 18 + 15 = 53 > 40). Исправление: показать на диаграмме, что пересечения посчитаны дважды.'],
      ["Sohalarni tashqaridan to'ldirish: «faqat raqs = 20». Tuzatish: doim markazdan boshlash.", 'Заполнять с внешних областей: «только танцы = 20». Исправление: всегда начинать с центра.'],
      ["Ritsar masalasida faqat bitta farazni tekshirish. Tuzatish: ikkala farazni ham oxirigacha tekshirish va javobni barcha gaplarga qo'yish.", 'В задаче о рыцарях проверять только одно предположение. Исправление: проверить оба до конца и подставить ответ во все высказывания.'],
    ]),
    B.try(oq('a-m6-vk-t1', '2.3.1', { ...M(VK, VK_SRC), d: 2, rule: ['|A ∪ B| = |A| + |B| − |A ∩ B|.', '|A ∪ B| = |A| + |B| − |A ∩ B|.'], steps: [['14 + 12 − 5 = 21.', '14 + 12 − 5 = 21.'], ['25 − 21 = 4.', '25 − 21 = 4.']] },
      ["25 o'quvchidan 14 nafari «Gulxan», 12 nafari «Tong yulduzi» jurnalini o'qiydi, 5 nafari ikkalasini ham. Nechta o'quvchi bu jurnallarning hech birini o'qimaydi? (son)", 'Из 25 учеников 14 читают журнал «Гулхан», 12 — «Тонг юлдузи», 5 — оба. Сколько учеников не читают ни один из этих журналов? (число)'], '4',
      ["Kamida bittasini 14 + 12 − 5 = 21 nafar o'qiydi; 25 − 21 = 4.", 'Хотя бы один читают 14 + 12 − 5 = 21; 25 − 21 = 4.'], {}, 4)),
    B.apply(["Venn diagrammalari 2–4-sinflarda tasniflash va to'plamlar bilan ishlashda, mantiqiy masalalar esa to'garak va olimpiadalarda o'rganiladi. Ikkala mavzu ham «rost–yolg'on», «va», «yoki», «emas» so'zlarini aniq ishlatishga o'rgatadi — bu matnni tushunish va dalillash uchun ham muhim.", 'Диаграммы Венна используют во 2–4 классах при классификации и работе с множествами, логические задачи — на кружках и олимпиадах. Обе темы учат точно употреблять «истинно–ложно», «и», «или», «не» — это важно и для понимания текста, и для доказательства.']),
    B.method(["Darsni qanday o'tkazish:", 'Как провести урок:'], [
      ["Polga uchta gimnastika halqasi qo'yib, o'quvchilar o'z «to'garaklari» bo'yicha kerakli sohaga turadi — sohalarni jonli ko'rish.", 'Положить на пол три обруча; ученики встают в область по своим «кружкам» — живое представление областей.'],
      ["Jadval-shablon: «markaz → faqat ikkitasi → faqat bittasi → tashqi» tartibida to'ldirish kartochkasi.", 'Шаблон-карточка: заполнять в порядке «центр → ровно два → ровно один → снаружи».'],
      ["Ritsar–yolg'onchi: «faraz jadvali» — ustunlarda «A ritsar / A yolg'onchi», qatorlarda har bir gapning rost-yolg'onligi.", 'Рыцари и лжецы: «таблица предположений» — в столбцах «A рыцарь / A лжец», в строках истинность каждой фразы.'],
      ["Savollar: «Qaysi faraz ziddiyat berdi?», «Javobni har bir gapga qo'yib tekshirdingmi?»", 'Вопросы: «Какое предположение дало противоречие?», «Подставил ли ответ во все фразы?»'],
      ["Differensiatsiya: ikki to'plam va bitta gapdan boshlash; kuchlilarga — uch odamli va uch to'plamli masalalar.", 'Дифференциация: начинать с двух множеств и одной фразы; сильным — задачи с тремя жителями и тремя множествами.'],
    ]),
    B.summary(null, [
      ["Uch to'plamli Venn diagrammasida 8 soha; to'ldirish markazdan boshlanadi.", 'В диаграмме Венна для трёх множеств 8 областей; заполняют от центра.'],
      ["|A ∪ B ∪ C| = |A| + |B| + |C| − juft kesishmalar + uchlik kesishma.", '|A ∪ B ∪ C| = |A| + |B| + |C| − попарные пересечения + тройное пересечение.'],
      ["Ritsar–yolg'onchi: farazlar usuli, ziddiyatni topish va javobni barcha gaplarda tekshirish.", 'Рыцари и лжецы: метод предположений, поиск противоречия и проверка ответа по всем фразам.'],
    ]),
  ],
  check: [
    cq('a-m6-vk-c1', '2.3.1', { ...M(VK, VK_SRC), d: 1 }, ["Uch to'plamning Venn diagrammasida (tashqi sohani ham qo'shganda) nechta soha bor?", 'Сколько областей в диаграмме Венна для трёх множеств (вместе с внешней областью)?'],
      [[['8', '8']], [['7', '7'], ['Tashqi soha unutilgan.', 'Забыта внешняя область.']], [['6', '6'], ["Markaz va tashqi soha hisobga olinmagan.", 'Не учтены центр и внешняя область.']], [['9', '9'], ["2³ = 8; ortiqcha soha yo'q.", '2³ = 8; лишней области нет.']]],
      'A', ["2³ = 8: 7 tasi doiralar ichida, 1 tasi tashqarida.", '2³ = 8: 7 внутри кругов и 1 снаружи.']),
    oq('a-m6-vk-c2', '2.3.1', { ...M(VK, VK_SRC), d: 3, steps: [['25 + 20 + 10 − 8 − 5 − 4 + 2 = 40.', '25 + 20 + 10 − 8 − 5 − 4 + 2 = 40.'], ['50 − 40 = 10.', '50 − 40 = 10.']] },
      ["50 o'quvchidan ingliz tilini 25, rus tilini 20, fransuz tilini 10 nafari o'rganadi; ingliz va rus — 8, ingliz va fransuz — 5, rus va fransuz — 4, uchalasini — 2 nafar. Nechta o'quvchi bu tillarning hech birini o'rganmaydi? (son)", 'Из 50 учеников английский учат 25, русский 20, французский 10; английский и русский — 8, английский и французский — 5, русский и французский — 4, все три — 2. Сколько учеников не учат ни один из этих языков? (число)'], '10',
      ["Kamida bittasini o'rganadiganlar: 25 + 20 + 10 − 8 − 5 − 4 + 2 = 40; 50 − 40 = 10.", 'Учат хотя бы один: 25 + 20 + 10 − 8 − 5 − 4 + 2 = 40; 50 − 40 = 10.'], {}, 10),
    cq('a-m6-vk-c3', '2.3.2', { ...M(VK, VK_SRC), d: 2 }, ["Orol aholisi — ritsarlar va yolg'onchilar. «Men yolg'onchiman» degan gapni kim ayta oladi?", 'Жители острова — рыцари и лжецы. Кто может сказать «Я лжец»?'],
      [[["Hech kim", 'Никто']], [['Faqat ritsar', 'Только рыцарь'], ["Ritsar rost gapiradi va o'zini yolg'onchi demaydi.", 'Рыцарь говорит правду и не назовёт себя лжецом.']], [["Faqat yolg'onchi", 'Только лжец'], ["Yolg'onchi aytsa, gap rost bo'lib qoladi — u rost gapira olmaydi.", 'Если скажет лжец, фраза станет правдой — а он не может сказать правду.']], [['Ikkalasi ham', 'Оба'], ['Ikkalasi uchun ham ziddiyat.', 'Для обоих противоречие.']]],
      'A', ["Ritsar uchun gap yolg'on, yolg'onchi uchun rost bo'lib chiqadi — ikkala holat ham imkonsiz.", 'Для рыцаря фраза оказалась бы ложью, для лжеца — правдой; оба случая невозможны.']),
    cq('a-m6-vk-c4', '2.3.2', { ...M(VK, VK_SRC), d: 2 }, ["A va B — orol aholisi. A dedi: «Ikkalamiz ham yolg'onchimiz». Kim kim?", 'A и B — жители острова. A сказал: «Мы оба лжецы». Кто есть кто?'],
      [[["A — yolg'onchi, B — ritsar", 'A — лжец, B — рыцарь']], [["Ikkalasi ham yolg'onchi", 'Оба лжецы'], ["Unda A ning gapi rost bo'lardi — yolg'onchi rost gapirmaydi.", 'Тогда слова A были бы правдой — лжец правду не говорит.']], [["A — ritsar, B — yolg'onchi", 'A — рыцарь, B — лжец'], ["Ritsar o'zini yolg'onchi demaydi.", 'Рыцарь не назовёт себя лжецом.']], [['Ikkalasi ham ritsar', 'Оба рыцари'], ["A ritsar bo'lsa, gapi yolg'on chiqadi.", 'Если A рыцарь, его слова окажутся ложью.']]],
      'A', ["A ritsar bo'la olmaydi, demak yolg'onchi; uning gapi yolg'on — «ikkalasi yolg'onchi» emas, B — ritsar.", 'A не может быть рыцарем, значит, лжец; его слова ложны — не «оба лжецы», B — рыцарь.']),
    cq('a-m6-vk-c5', '2.3.2', { ...M(VK, VK_SRC), d: 2 }, ["«Har qanday juft son 4 ga bo'linadi» degan gapni qaysi son rad etadi (qarshi misol bo'ladi)?", 'Какое число опровергает (служит контрпримером к) утверждение «Любое чётное число делится на 4»?'],
      [[['6', '6']], [['8', '8'], ["8 juft va 4 ga bo'linadi — gapni tasdiqlaydi.", '8 чётно и делится на 4 — подтверждает утверждение.']], [['12', '12'], ["12 ham 4 ga bo'linadi.", '12 тоже делится на 4.']], [['9', '9'], ["9 toq — u gap haqida hech narsa demaydi.", '9 нечётно — об утверждении ничего не говорит.']]],
      'A', ["Qarshi misol shartni qanoatlantirib (juft), xulosani buzishi (4 ga bo'linmasligi) kerak: 6.", 'Контрпример должен удовлетворять условию (чётное) и нарушать вывод (не делиться на 4): 6.']),
    cq('a-m6-vk-c6', '2.3.2', { ...M(VK, VK_SRC), d: 4 }, ["Uch orol aholisi gapirdi. A: «B — yolg'onchi». B: «C — yolg'onchi». C: «A ham, B ham yolg'onchi». Kim ritsar?", 'Говорят три жителя острова. A: «B — лжец». B: «C — лжец». C: «И A, и B — лжецы». Кто рыцарь?'],
      [[['Faqat B', 'Только B']], [['Faqat A', 'Только A'], ["A ritsar bo'lsa, B yolg'onchi, unda C ritsar — lekin C ning gapi yolg'on chiqadi.", 'Если A рыцарь, B лжец, тогда C рыцарь — но слова C окажутся ложью.']], [['A va C', 'A и C'], ["C ritsar bo'lsa, A ham B ham yolg'onchi bo'lishi kerak.", 'Если C рыцарь, то и A, и B должны быть лжецами.']], [['Faqat C', 'Только C'], ["C ritsar bo'lsa, B yolg'onchi, A yolg'onchi; lekin unda A ning «B — yolg'onchi» gapi rost — ziddiyat.", 'Если C рыцарь, B и A лжецы; но тогда фраза A «B — лжец» истинна — противоречие.']]],
      'A', ["C ritsar bo'la olmaydi (yuqoridagi ziddiyat), demak C yolg'onchi; B ning gapi rost — B ritsar; A ning gapi yolg'on — A yolg'onchi. Tekshirish: C ning gapi «ikkalasi yolg'onchi» yolg'on (B ritsar) — to'g'ri.", 'C не может быть рыцарем (противоречие выше), значит, C лжец; слова B истинны — B рыцарь; слова A ложны — A лжец. Проверка: фраза C «оба лжецы» ложна (B рыцарь) — верно.']),
  ],
});

/* ======================= 6. Trees of possibilities and graphs ======================= */
const TG = 'math-trees-graphs';
const TG_SRC = ['m6-product-ru', 'm5-handshake-en', 'm5-euler-path-ru'];
export const MATH_TREES_GRAPHS = lesson({
  id: TG, module: 'math-logic', level: 'advanced', stage: 'B', minutes: 25, codes: ['2.3.3', '2.3.5'], requires: ['math-graphs', 'math-combinatorics'], sourceIds: [...S, ...TG_SRC],
  title: ["Imkoniyatlar daraxti va graflar: sanash masalalari", 'Дерево возможностей и графы: задачи на подсчёт'],
  blocks: [
    B.intro(["«3 ta ko'ylak, 2 ta shim va 2 juft poyabzaldan nechta turli kiyim to'plami tuzish mumkin?» «7 jamoa davra tizimida o'ynasa, nechta o'yin bo'ladi?» Bunday savollarga sanab chiqish orqali javob berish qiyin: osongina bitta variant unutiladi yoki ikki marta sanaladi. Daraxt va graf — barcha variantlarni tartibli ko'rish vositasi.", '«Сколько разных комплектов можно составить из 3 рубашек, 2 брюк и 2 пар обуви?» «Сколько игр будет, если 7 команд играют по круговой системе?» Перебором отвечать трудно: легко пропустить вариант или посчитать дважды. Дерево и граф — средства упорядоченно увидеть все варианты.']),
    B.definition(["**Imkoniyatlar daraxti** — har bir tanlov bosqichi «shoxlar» bilan ko'rsatiladigan chizma; har bir to'liq yo'l (ildizdan bargacha) bitta variant. **Ko'paytirish qoidasi**: A ni n usulda, har bir tanlovdan so'ng B ni m usulda tanlash mumkin bo'lsa, (A, B) juftini n · m usulda tanlash mumkin. **Qo'shish qoidasi**: kesishmaydigan hollar sonlari qo'shiladi. **Graf** — nuqtalar (uchlar) va ularni tutashtiruvchi chiziqlar (qirralar); uchning **darajasi** — undan chiquvchi qirralar soni.", '**Дерево возможностей** — схема, где каждый этап выбора показан «ветками»; каждый полный путь (от корня до листа) — один вариант. **Правило умножения**: если A можно выбрать n способами и после каждого выбора B — m способами, то пару (A, B) — n · m способами. **Правило сложения**: числа непересекающихся случаев складывают. **Граф** — точки (вершины) и соединяющие их линии (рёбра); **степень** вершины — число выходящих из неё рёбер.']),
    B.explain(["Daraxt ko'paytirish qoidasini ko'rsatadi: 3 ta ko'ylakning har biridan 2 ta shox (shim), har biridan yana 2 ta (poyabzal) — barglar 3 · 2 · 2 = 12. Raqamlardan son tuzishda **nol birinchi o'rinda turmaydi** — birinchi bosqichda shoxlar kamroq. Grafda har bir qirra ikki uchni tutashtiradi, shuning uchun barcha darajalar yig'indisi qirralar sonining ikki baravariga teng; toq darajali uchlar soni doim juft. n ta jamoaning davra turnirida har bir jamoa n − 1 o'yin o'ynaydi: darajalar yig'indisi n(n − 1), o'yinlar n(n − 1) : 2.", 'Дерево показывает правило умножения: от каждой из 3 рубашек по 2 ветки (брюки), от каждой ещё по 2 (обувь) — листьев 3 · 2 · 2 = 12. При составлении чисел из цифр **ноль не может стоять первым** — на первом этапе веток меньше. В графе каждое ребро соединяет две вершины, поэтому сумма всех степеней равна удвоенному числу рёбер; число вершин нечётной степени всегда чётно. В круговом турнире n команд каждая играет n − 1 игр: сумма степеней n(n − 1), игр n(n − 1) : 2.']),
    B.formula('\\sum \\deg v = 2E,\\qquad E_{K_n}=\\frac{n(n-1)}{2}', [
      ["Darajalar yig'indisi = 2 × qirralar; to'liq grafda (har bir uch har biri bilan) n(n − 1) : 2 qirra.", 'Сумма степеней = 2 × число рёбер; в полном графе (каждая вершина с каждой) n(n − 1) : 2 рёбер.'],
    ]),
    B.widget('math-tree', ["Daraxtni qurishda har bir bosqich shoxlarini qo'shing — barglar soni ko'paytmaga teng chiqishini kuzating.", 'Стройте дерево, добавляя ветки на каждом этапе, — проследите, что число листьев равно произведению.']),
    B.table([["Jamoalar n", 'Команд n'], ["Har bir jamoa o'yinlari", 'Игр у каждой'], ["Jami o'yinlar", 'Всего игр']], [
      [['3', '3'], ['2', '2'], ['3', '3']],
      [['4', '4'], ['3', '3'], ['6', '6']],
      [['5', '5'], ['4', '4'], ['10', '10']],
      [['6', '6'], ['5', '5'], ['15', '15']],
      [['8', '8'], ['7', '7'], ['28', '28']],
    ], ["Davra turniri: to'liq graf qirralari", 'Круговой турнир: рёбра полного графа']),
    B.rule(["1) Tanlov bosqichlarini ajrating va tartibni aniqlang; 2) har bir bosqichda nechta variant borligini yozing (cheklovlarni — nol, takrorlanmaslik — hisobga olib); 3) bosqichlar ketma-ket bo'lsa ko'paytiring, alternativ hollar bo'lsa qo'shing; 4) graf masalasida: uchlar — obyektlar, qirralar — munosabatlar; darajalar yig'indisini tekshiring.", '1) Выделите этапы выбора и их порядок; 2) запишите число вариантов на каждом этапе (учитывая ограничения — ноль, без повторений); 3) последовательные этапы — умножайте, альтернативные случаи — складывайте; 4) в задаче на граф: вершины — объекты, рёбра — связи; проверьте сумму степеней.']),
    B.why(["Nega toq darajali uchlar soni juft? Barcha darajalar yig'indisi 2E — juft son. Juft darajalar yig'indisi juft, demak toq darajalar yig'indisi ham juft bo'lishi kerak; toq sonlar yig'indisi esa faqat ularning soni juft bo'lganda juft bo'ladi. Shuning uchun «7 shaharning har biri aynan 3 ta shahar bilan yo'l orqali bog'langan» bo'lishi mumkin emas: 7 · 3 = 21 — toq.", 'Почему число вершин нечётной степени чётно? Сумма всех степеней 2E — чётна. Сумма чётных степеней чётна, значит, и сумма нечётных должна быть чётной; а сумма нечётных чисел чётна, только если их количество чётно. Поэтому «каждый из 7 городов соединён дорогами ровно с 3 городами» невозможно: 7 · 3 = 21 — нечётно.']),
    B.example(["3 ta ko'ylak, 2 ta shim va 2 juft poyabzaldan nechta turli to'plam tuzish mumkin?", 'Сколько разных комплектов из 3 рубашек, 2 брюк и 2 пар обуви?'], [
      ["Daraxt: ko'ylak (3 shox) → shim (har biridan 2) → poyabzal (har biridan 2).", 'Дерево: рубашка (3 ветки) → брюки (от каждой 2) → обувь (от каждой 2).'],
      ['Barglar: 3 · 2 · 2 = 12.', 'Листьев: 3 · 2 · 2 = 12.'],
    ], ['12', '12']),
    B.example(["0, 1, 2 raqamlaridan raqamlari takrorlanmaydigan nechta ikki xonali son tuzish mumkin?", 'Сколько двузначных чисел с неповторяющимися цифрами можно составить из цифр 0, 1, 2?'], [
      ["O'nlar xonasi: 0 bo'la olmaydi — 2 variant (1 yoki 2).", 'Разряд десятков: не 0 — 2 варианта (1 или 2).'],
      ["Birlar xonasi: qolgan 2 raqamdan biri (nol ham mumkin) — 2 variant.", 'Разряд единиц: одна из 2 оставшихся цифр (ноль можно) — 2 варианта.'],
      ['2 · 2 = 4: 10, 12, 20, 21.', '2 · 2 = 4: 10, 12, 20, 21.'],
    ], ['4', '4']),
    B.example(["6 do'st bir-biri bilan qo'l berib ko'rishdi. Nechta qo'l berish bo'ldi? Agar har biri har biriga bittadan surat yuborsa, nechta surat yuboriladi?", '6 друзей пожали друг другу руки. Сколько было рукопожатий? А если каждый каждому отправил по фотографии — сколько фотографий?'], [
      ["Qo'l berish — tartibsiz juft: 6 · 5 : 2 = 15.", 'Рукопожатие — неупорядоченная пара: 6 · 5 : 2 = 15.'],
      ["Surat — tartibli juft (kim kimga): 6 · 5 = 30.", 'Фотография — упорядоченная пара (кто кому): 6 · 5 = 30.'],
    ], ["15 qo'l berish; 30 surat", '15 рукопожатий; 30 фотографий']),
    B.exception(null, [
      ["Tartib muhim bo'lsa (navbatchi va yordamchi), 2 ga bo'linmaydi; muhim bo'lmasa (ikki navbatchi), bo'linadi.", 'Если порядок важен (дежурный и помощник), на 2 не делят; если не важен (два дежурных) — делят.'],
      ["Bosqichdagi variantlar oldingi tanlovga bog'liq bo'lishi mumkin (takrorlanmaslik) — lekin ularning soni bir xil bo'lsa, ko'paytirish qoidasi ishlaydi.", 'Варианты на этапе могут зависеть от предыдущего выбора (без повторений) — но если их число одинаково, правило умножения работает.'],
    ]),
    B.mistake(null, [
      ["Ko'paytirish o'rniga qo'shish: 3 + 2 + 2 = 7 to'plam. Tuzatish: daraxtni chizib barglarni sanash.", 'Складывать вместо умножения: 3 + 2 + 2 = 7 комплектов. Исправление: нарисовать дерево и пересчитать листья.'],
      ["Qo'l berishlarni ikki marta sanash: 6 · 5 = 30. Tuzatish: har bir qo'l berishda ikki kishi ishtirok etadi — 2 ga bo'lish.", 'Считать рукопожатия дважды: 6 · 5 = 30. Исправление: в каждом рукопожатии участвуют двое — делить на 2.'],
      ["Nolni birinchi xonaga qo'yish (01 — ikki xonali son emas). Tuzatish: birinchi bosqichda cheklovni yozib olish.", 'Ставить ноль первым (01 — не двузначное число). Исправление: записать ограничение на первом этапе.'],
    ]),
    B.try(oq('a-m6-tg-t1', '2.3.3', { ...M(TG, TG_SRC), d: 1, rule: ["Ketma-ket tanlovlar — ko'paytirish.", 'Последовательные выборы — умножение.'], steps: [['4 · 3 = 12.', '4 · 3 = 12.'], ['12 · 2 = 24.', '12 · 2 = 24.']] },
      ["Oshxonada 4 xil sho'rva, 3 xil ikkinchi taom va 2 xil ichimlik bor. Bittadan tanlab nechta turli tushlik tuzish mumkin? (son)", 'В столовой 4 вида супа, 3 вторых блюда и 2 напитка. Сколько разных обедов (по одному из каждого) можно составить? (число)'], '24',
      ["4 · 3 · 2 = 24.", '4 · 3 · 2 = 24.'], {}, 24)),
    B.apply(["Kombinatorika va graflar 3–4-sinflarda «barcha variantlarni toping» topshiriqlari, jadval va chizmalar orqali kiritiladi; olimpiadalarda esa qo'l berishlar, turnirlar va yo'llar masalalari ko'p. Daraxt chizish — o'quvchining birinchi tizimli sanash vositasi.", 'Комбинаторику и графы вводят в 3–4 классах через задания «найдите все варианты», таблицы и схемы; на олимпиадах много задач о рукопожатиях, турнирах и дорогах. Дерево — первое средство систематического перебора у ученика.']),
    B.method(["Darsni qanday o'tkazish:", 'Как провести урок:'], [
      ["Qog'oz qo'g'irchoqlar va kiyim kartochkalari bilan to'plamlarni tuzib, keyin daraxtni chizish.", 'Составлять комплекты с бумажными куклами и карточками одежды, затем рисовать дерево.'],
      ["Qo'l berish: 4–5 o'quvchi haqiqatan qo'l beradi, qolganlar grafda chiziq chizadi va sanaydi.", 'Рукопожатия: 4–5 учеников действительно жмут руки, остальные рисуют рёбра графа и считают.'],
      ["Jadval: 3, 4, 5 jamoa — o'yinlar soni; o'quvchilar qonuniyatni payqaydi.", 'Таблица: 3, 4, 5 команд — число игр; ученики замечают закономерность.'],
      ["Savollar: «Tartib muhimmi?», «Nol qayerda tura olmaydi?», «Darajalar yig'indisi juftmi?»", 'Вопросы: «Важен ли порядок?», «Где не может стоять ноль?», «Чётна ли сумма степеней?»'],
      ["Tekshirish: kichik masalalarni ro'yxat bilan, kattasini qoida bilan yechib solishtirish.", 'Проверка: малые задачи решить перебором списком, большие — по правилу, и сравнить.'],
    ]),
    B.summary(null, [
      ["Daraxt barcha variantlarni ko'rsatadi; ketma-ket tanlovlar ko'paytiriladi, alternativ hollar qo'shiladi.", 'Дерево показывает все варианты; последовательные выборы перемножают, альтернативные случаи складывают.'],
      ["Darajalar yig'indisi 2E; toq darajali uchlar soni juft.", 'Сумма степеней 2E; число вершин нечётной степени чётно.'],
      ["Davra turniri va qo'l berishlar: n(n − 1) : 2; tartibli juftlar: n(n − 1).", 'Круговой турнир и рукопожатия: n(n − 1) : 2; упорядоченные пары: n(n − 1).'],
    ]),
  ],
  check: [
    oq('a-m6-tg-c1', '2.3.3', { ...M(TG, TG_SRC), d: 2, steps: [["1-belgi: 5, 2-belgi: 4, 3-belgi: 3.", '1-й знак: 5, 2-й: 4, 3-й: 3.'], ['5 · 4 · 3 = 60.', '5 · 4 · 3 = 60.']] },
      ["Chamadon qulfining kodi uchta belgidan iborat; har bir belgi 1, 2, 3, 4, 5 dan biri va kodda belgilar takrorlanmaydi. Nechta turli kod bor? (son)", 'Код замка чемодана состоит из трёх знаков; каждый знак — одна из цифр 1, 2, 3, 4, 5, и знаки в коде не повторяются. Сколько всего разных кодов? (число)'], '60',
      ["Daraxt: birinchi belgi 5 usulda, ikkinchisi 4, uchinchisi 3 usulda: 60.", 'Дерево: первый знак 5 способами, второй 4, третий 3: 60.'], {}, 60),
    oq('a-m6-tg-c2', '2.3.5', { ...M(TG, TG_SRC), d: 2, steps: [["Har bir jamoa 6 o'yin.", 'Каждая команда — 6 игр.'], ['7 · 6 : 2 = 21.', '7 · 6 : 2 = 21.']] },
      ["7 ta jamoa davra tizimida (har biri har biri bilan bir martadan) o'ynadi. Jami nechta o'yin bo'ldi? (son)", '7 команд сыграли по круговой системе (каждая с каждой по разу). Сколько всего было игр? (число)'], '21',
      ["Darajalar yig'indisi 7 · 6 = 42, o'yinlar 42 : 2 = 21.", 'Сумма степеней 7 · 6 = 42, игр 42 : 2 = 21.'], {}, 21),
    cq('a-m6-tg-c3', '2.3.5', { ...M(TG, TG_SRC), d: 3 }, ["Viloyatda 7 ta shahar bor. Har bir shahar aynan 3 ta shahar bilan to'g'ridan-to'g'ri yo'l orqali bog'langan bo'lishi mumkinmi?", 'В области 7 городов. Может ли каждый город быть соединён прямой дорогой ровно с 3 городами?'],
      [[["Yo'q: darajalar yig'indisi 21 toq bo'lardi", 'Нет: сумма степеней была бы 21 — нечётна']], [["Ha: 7 · 3 : 2 ta yo'l", 'Да: 7 · 3 : 2 дорог'], ["21 : 2 butun son emas — yo'llar soni chiqmaydi.", '21 : 2 — не целое: числа дорог не получится.']], [["Ha, agar shaharlar aylana bo'ylab joylashsa", 'Да, если города стоят по кругу'], ["Aylanada har biri faqat 2 ta qo'shni bilan bog'lanadi.", 'По кругу каждый соединён только с 2 соседями.']], [["Faqat yo'llar kesishsa", 'Только если дороги пересекаются'], ["Kesishish darajalar yig'indisini o'zgartirmaydi.", 'Пересечения не меняют сумму степеней.']]],
      'A', ["Darajalar yig'indisi 2E — juft; 7 · 3 = 21 toq, demak bunday graf yo'q.", 'Сумма степеней 2E — чётна; 7 · 3 = 21 нечётно, значит, такого графа нет.']),
    cq('a-m6-tg-c4', '2.3.3', { ...M(TG, TG_SRC), d: 2 }, ["Guruhdagi 5 o'quvchidan ikkitasi tanlanadi: biri navbatchi, ikkinchisi uning yordamchisi. Buni necha usulda qilish mumkin?", 'Из 5 учеников группы выбирают двоих: одного дежурным, другого его помощником. Сколькими способами это можно сделать?'],
      [[['20', '20']], [['10', '10'], ["Bu tartib muhim bo'lmaganda (ikki teng navbatchi).", 'Это если порядок не важен (два равноправных дежурных).']], [['25', '25'], ["Bir o'quvchi ikkala vazifaga tanlana olmaydi.", 'Один ученик не может занять обе роли.']], [['9', '9'], ["5 + 4 — ketma-ket tanlovlar qo'shilgan.", '5 + 4 — последовательные выборы сложены.']]],
      'A', ["Navbatchi 5 usulda, yordamchi qolgan 4 tadan: 5 · 4 = 20; rollar har xil, shuning uchun 2 ga bo'linmaydi.", 'Дежурный 5 способами, помощник из оставшихся 4: 5 · 4 = 20; роли разные, поэтому на 2 не делят.']),
    cq('a-m6-tg-c5', '2.3.5', { ...M(TG, TG_SRC), d: 2 }, ["Grafda 5 ta uch bor, ularning darajalari 4, 3, 3, 2, 2. Grafda nechta qirra bor?", 'В графе 5 вершин со степенями 4, 3, 3, 2, 2. Сколько в графе рёбер?'],
      [[['7', '7']], [['14', '14'], ["Bu darajalar yig'indisi — 2 ga bo'linmagan.", 'Это сумма степеней — не разделили на 2.']], [['5', '5'], ["Uchlar soni qirralar soni emas.", 'Число вершин — не число рёбер.']], [['6', '6'], ["Hisobda xato: 4 + 3 + 3 + 2 + 2 = 14.", 'Ошибка в счёте: 4 + 3 + 3 + 2 + 2 = 14.']]],
      'A', ["4 + 3 + 3 + 2 + 2 = 14 = 2E, E = 7.", '4 + 3 + 3 + 2 + 2 = 14 = 2E, E = 7.']),
    oq('a-m6-tg-c6', '2.3.3', { ...M(TG, TG_SRC), d: 3, steps: [["Bir harfli: 4; ikki harfli: 4 · 4 = 16.", 'Однобуквенных: 4; двухбуквенных: 4 · 4 = 16.'], ['4 + 16 = 20.', '4 + 16 = 20.']] },
      ["A, B, C, D harflaridan uzunligi 1 yoki 2 bo'lgan nechta «so'z» (harflar ketma-ketligi, harflar takrorlanishi mumkin) tuzish mumkin? (son)", 'Сколько «слов» (последовательностей букв, буквы могут повторяться) длины 1 или 2 можно составить из букв A, B, C, D? (число)'], '20',
      ["Uzunligi 1: 4; uzunligi 2: 4 · 4 = 16 (ko'paytirish); hollar kesishmaydi — qo'shamiz: 20.", 'Длины 1: 4; длины 2: 4 · 4 = 16 (умножение); случаи не пересекаются — складываем: 20.'], {}, 20),
  ],
});

/* ======================= 7. Table (matrix) method and working backward ======================= */
const TB = 'math-table-backward';
const TB_SRC = ['m6-knights-en'];
export const MATH_TABLE_BACKWARD = lesson({
  id: TB, module: 'math-logic', level: 'advanced', stage: 'B', minutes: 25, codes: ['2.3.9', '2.3.4'], requires: ['math-statements', 'math-equations'], sourceIds: [...S, ...TB_SRC],
  title: ["Jadval (matritsa) usuli va «oxiridan» yechish usuli", 'Табличный (матричный) метод и метод решения «с конца»'],
  blocks: [
    B.intro(["«Uch do'st — Anvar, Bobur va Dilshod — futbol, shaxmat va suzish bilan shug'ullanadi...» O'quvchi gaplarni qayta-qayta o'qiydi va adashadi. Boshqa masala: «Son o'yladim, 3 ga ko'paytirdim, 7 qo'shdim, 2 ga bo'ldim — 11 chiqdi». Tenglama tuzish 3-sinfga og'ir. Ikkala holatda ham ma'lumotni tartibga soluvchi usul kerak: jadval va oxiridan yechish.", '«Три друга — Анвар, Бобур и Дильшод — занимаются футболом, шахматами и плаванием...» Ученик перечитывает условия и путается. Другая задача: «Я задумал число, умножил на 3, прибавил 7, разделил на 2 — получилось 11». Составлять уравнение в 3 классе трудно. В обоих случаях нужен способ упорядочить данные: таблица и решение с конца.']),
    B.definition(["**Jadval (matritsa) usuli**: satrlarga bir to'plam (odamlar), ustunlarga ikkinchisi (sport turlari) yoziladi; mos kelsa katakka «+», mos kelmasa «−» qo'yiladi. Moslik birma-bir bo'lsa, har bir satr va har bir ustunda **aynan bitta** «+» bo'ladi. **Oxiridan yechish (teskari yo'l)**: natija ma'lum, boshlang'ich son noma'lum bo'lganda amallarni **teskari tartibda** va **teskari amallar** bilan bajarish: + ↔ −, · ↔ :.", '**Табличный (матричный) метод**: в строки записывают одно множество (людей), в столбцы — другое (виды спорта); при соответствии в клетку ставят «+», при несоответствии — «−». Если соответствие взаимно однозначное, в каждой строке и каждом столбце **ровно один** «+». **Решение с конца (обратный ход)**: когда известен результат, а начальное число нет, действия выполняют **в обратном порядке** и **обратными действиями**: + ↔ −, · ↔ :.']),
    B.explain(["Jadvalda har bir shart «−» yoki «+» ga aylanadi. «+» qo'yilganda o'sha satr va ustunning qolgan kataklariga «−» qo'yiladi; satrda yoki ustunda bitta bo'sh katak qolsa, u «+». Bu mantiq masalalarini rostlik jadvali bilan yechishning sodda ko'rinishi: barcha imkoniyatlar ro'yxati va zid kelganlarini o'chirish. Oxiridan yechishda esa jarayonni «kinoni orqaga aylantirish» kabi tasavvur qilamiz: oxirgi amal birinchi bo'lib bekor qilinadi. «Qolganining yarmi va yana 2» kabi gaplarda teskari yo'l: avval 2 ni qo'shamiz, keyin 2 ga ko'paytiramiz.", 'В таблице каждое условие превращается в «−» или «+». Поставив «+», в остальные клетки той же строки и столбца ставят «−»; если в строке или столбце осталась одна пустая клетка — там «+». Это простой вид решения логических задач таблицей истинности: перечень всех возможностей и вычёркивание противоречащих. При решении с конца представляем процесс как «кино, прокрученное назад»: последнее действие отменяется первым. В условиях вида «половину остатка и ещё 2» обратный ход: сначала прибавляем 2, потом умножаем на 2.']),
    B.table([['', ''], ['Futbol', 'Футбол'], ['Shaxmat', 'Шахматы'], ['Suzish', 'Плавание']], [
      [['Anvar', 'Анвар'], ['+', '+'], ['−', '−'], ['−', '−']],
      [['Bobur', 'Бобур'], ['−', '−'], ['−', '−'], ['+', '+']],
      [['Dilshod', 'Дильшод'], ['−', '−'], ['+', '+'], ['−', '−']],
    ], ["Jadval usuli: har bir satr va ustunda bitta «+»", 'Табличный метод: в каждой строке и столбце один «+»']),
    B.rule(["Jadval: 1) satr va ustunlarni yozing; 2) to'g'ridan-to'g'ri «emas» gaplarni «−» bilan belgilang; 3) bitta bo'sh katak qolgan satr/ustunga «+» qo'ying va uning satri va ustuniga «−»; 4) to'liq bo'lguncha takrorlang; 5) javobni barcha shartlarda tekshiring. Oxiridan: 1) amallarni tartib bilan yozing; 2) oxiridan boshlab har birini teskari amal bilan bekor qiling; 3) topilgan sonni oldinga yo'l bilan tekshiring.", 'Таблица: 1) запишите строки и столбцы; 2) прямые «не» отметьте «−»; 3) в строку/столбец с одной пустой клеткой поставьте «+», а в её строку и столбец — «−»; 4) повторяйте до заполнения; 5) проверьте ответ по всем условиям. С конца: 1) выпишите действия по порядку; 2) начиная с последнего, отменяйте каждое обратным действием; 3) проверьте найденное число прямым ходом.']),
    B.why(["Nega oxiridan yechishda tartib ham, amal ham teskari? Har bir amalni «kiyim kiyish» deb tasavvur qiling: avval paypoq, keyin poyabzal. Yechishda avval poyabzalni, keyin paypoqni yechasiz. Xuddi shunday, «· 3, + 7, : 2» zanjirini bekor qilish uchun avval « : 2» ni (· 2 bilan), keyin «+ 7» ni (− 7 bilan), so'ng «· 3» ni ( : 3 bilan) bekor qilamiz. Tartibni almashtirsak, boshqa son chiqadi.", 'Почему при решении с конца обратны и порядок, и действия? Представьте каждое действие как «одевание»: сначала носки, потом ботинки. Раздеваясь, сначала снимаете ботинки, потом носки. Так и цепочку «· 3, + 7, : 2» отменяют: сначала « : 2» (умножением на 2), затем «+ 7» (вычитанием 7), потом «· 3» (делением на 3). Если поменять порядок, получится другое число.']),
    B.example(["Malika, Nodira, Zarina va Lola fortepiano, skripka, dutor va nayda chalishadi (har biri bittasida). Malika skripka chaladi. Zarina fortepiano ham, nay ham chalmaydi. Nodira fortepiano chalmaydi. Kim qaysi cholg'uda chaladi?", 'Малика, Нодира, Зарина и Лола играют на фортепиано, скрипке, дутаре и флейте (каждая на одном). Малика играет на скрипке. Зарина не играет ни на фортепиано, ни на флейте. Нодира не играет на фортепиано. Кто на чём играет?'], [
      ["Malika — skripka: uning satri va «skripka» ustuniga «−».", 'Малика — скрипка: в её строку и столбец «скрипка» ставим «−».'],
      ["Zarina: fortepiano «−», nay «−», skripka band — demak dutor.", 'Зарина: фортепиано «−», флейта «−», скрипка занята — значит, дутар.'],
      ["Nodira: fortepiano «−», skripka va dutor band — nay. Lola — fortepiano.", 'Нодира: фортепиано «−», скрипка и дутар заняты — флейта. Лола — фортепиано.'],
    ], ["Malika — skripka, Zarina — dutor, Nodira — nay, Lola — fortepiano", 'Малика — скрипка, Зарина — дутар, Нодира — флейта, Лола — фортепиано']),
    B.example(["Son o'yladim: 3 ga ko'paytirdim, 7 ni qo'shdim, 2 ga bo'ldim — 11 chiqdi. Qaysi sonni o'yladim?", 'Я задумал число: умножил на 3, прибавил 7, разделил на 2 — получилось 11. Какое число я задумал?'], [
      ["Oxirgi amal « : 2» — teskarisi: 11 · 2 = 22.", 'Последнее действие « : 2» — обратное: 11 · 2 = 22.'],
      ["« + 7» — teskarisi: 22 − 7 = 15. « · 3» — teskarisi: 15 : 3 = 5.", '« + 7» — обратное: 22 − 7 = 15. « · 3» — обратное: 15 : 3 = 5.'],
      ['Tekshirish: 5 · 3 = 15, 15 + 7 = 22, 22 : 2 = 11.', 'Проверка: 5 · 3 = 15, 15 + 7 = 22, 22 : 2 = 11.'],
    ], ['5', '5']),
    B.example(["Sardor pulining yarmini va yana 2000 so'mni kitobga sarfladi, so'ng qolganining yarmini va yana 1000 so'mni daftarga sarfladi. Unda 3000 so'm qoldi. Avval qancha puli bor edi?", 'Сардор потратил половину денег и ещё 2000 сумов на книгу, затем половину остатка и ещё 1000 сумов на тетради. У него осталось 3000 сумов. Сколько денег было сначала?'], [
      ["Daftardan oldin: (3000 + 1000) · 2 = 8000 so'm.", 'До тетрадей: (3000 + 1000) · 2 = 8000 сумов.'],
      ["Kitobdan oldin: (8000 + 2000) · 2 = 20 000 so'm.", 'До книги: (8000 + 2000) · 2 = 20 000 сумов.'],
      ["Tekshirish: 20 000 : 2 + 2000 = 12 000 sarf, qoldi 8000; 8000 : 2 + 1000 = 5000 sarf, qoldi 3000.", 'Проверка: 20 000 : 2 + 2000 = 12 000 потрачено, осталось 8000; 8000 : 2 + 1000 = 5000 потрачено, осталось 3000.'],
    ], ["20 000 so'm", '20 000 сумов']),
    B.exception(null, [
      ["Agar shartlar yetarli bo'lmasa, jadval to'liq to'lmaydi — bir nechta javob bo'ladi; ortiqcha shartlar esa javobni tekshirishga xizmat qiladi.", 'Если условий не хватает, таблица не заполнится полностью — ответов несколько; лишние условия служат для проверки ответа.'],
      ["Oxiridan yechish har bir amal teskarilanadigan bo'lganda ishlaydi; «qoldiqli bo'lish» yoki «sonning raqamlari yig'indisi» kabi amallarda boshlang'ich son yagona bo'lmasligi mumkin.", 'Решение с конца работает, когда каждое действие обратимо; при «делении с остатком» или «сумме цифр числа» начальное число может быть не единственным.'],
    ]),
    B.mistake(null, [
      ["Teskari amallarni to'g'ri tartibda emas, berilgan tartibda bajarish: 11 : 3 ... Tuzatish: zanjirni yozib, oxiridan strelka bilan yurish.", 'Выполнять обратные действия в прямом порядке: 11 : 3 ... Исправление: записать цепочку и идти по стрелкам с конца.'],
      ["«Qolganining yarmi»ni boshlang'ich sonning yarmi deb olish. Tuzatish: har bosqichda «nimaning yarmi?» deb so'rash.", 'Принимать «половину остатка» за половину исходного числа. Исправление: на каждом шаге спрашивать «половину чего?».'],
      ["Jadvalda «+» qo'yib, uning ustuniga «−» qo'ymaslik — keyin ikkita «+» chiqadi. Tuzatish: «+» qo'yilgach darhol satr va ustunni yopish.", 'Поставить в таблице «+» и не поставить «−» в столбец — потом выходит два «+». Исправление: после «+» сразу закрывать строку и столбец.'],
    ]),
    B.try(cq('a-m6-tb-t1', '2.3.9', { ...M(TB, TB_SRC), d: 2 }, ["Aziz, Bek va Sardor qizil, yashil va ko'k uylarda yashaydi (har biri bittasida). Aziz qizil uyda ham, ko'k uyda ham yashamaydi. Bek qizil uyda yashamaydi. Sardor qaysi uyda yashaydi?", 'Азиз, Бек и Сардор живут в красном, зелёном и синем домах (каждый в одном). Азиз не живёт ни в красном, ни в синем. Бек не живёт в красном. В каком доме живёт Сардор?'],
      [[['Qizil', 'В красном']], [['Yashil', 'В зелёном'], ["Yashil uyda Aziz yashaydi.", 'В зелёном живёт Азиз.']], [["Ko'k", 'В синем'], ["Ko'k uyda Bek yashaydi.", 'В синем живёт Бек.']], [["Aniqlab bo'lmaydi", 'Определить нельзя'], ["Jadval to'liq to'ladi — javob yagona.", 'Таблица заполняется полностью — ответ единственный.']]],
      'A', ["Aziz — yashil (qizil va ko'k emas). Bek — qizil emas, yashil band — ko'k. Sardorga qizil qoladi.", 'Азиз — зелёный (не красный и не синий). Бек — не красный, зелёный занят — синий. Сардору остаётся красный.'])),
    B.apply(["Jadval usuli 3–4-sinflarda mantiqiy masalalarda, «oxiridan» yechish esa noma'lum sonni topish masalalarida va tenglamalar tushunchasidan oldin qo'llaniladi. Ikkala usul ham olimpiada va testlarda tez-tez uchraydi; ular ma'lumotni tartiblash va tekshirishga o'rgatadi.", 'Табличный метод используют в 3–4 классах в логических задачах, решение с конца — в задачах на нахождение неизвестного числа до введения уравнений. Оба метода часты в олимпиадах и тестах; они учат упорядочивать данные и проверять.']),
    B.method(["Darsni qanday o'tkazish:", 'Как провести урок:'], [
      ["Doskada katta jadval: o'quvchilar shartlarni navbat bilan o'qib, «−» va «+» qo'yadi; har bir qadamda «qaysi shartdan?» deb so'raladi.", 'Большая таблица на доске: ученики по очереди читают условия и ставят «−» и «+»; на каждом шаге вопрос «из какого условия?».'],
      ["Oxiridan: amallar zanjirini strelkalar bilan chizish (□ → · 3 → + 7 → : 2 → 11) va pastdan teskari strelkalar.", 'С конца: нарисовать цепочку стрелок (□ → · 3 → + 7 → : 2 → 11) и снизу обратные стрелки.'],
      ["«Sehrgar» o'yini: o'quvchi son o'ylaydi va amallarni bajaradi, sinf natijadan boshlang'ich sonni topadi.", 'Игра «Фокусник»: ученик задумывает число и выполняет действия, класс находит исходное число по результату.'],
      ["Tekshirish: har doim topilgan javobni barcha shartlarga yoki oldinga yo'lga qo'yish.", 'Проверка: всегда подставлять ответ во все условия или проходить прямым ходом.'],
      ["Differensiatsiya: 3 × 3 jadval va 2 amal; kuchlilarga — 4 × 4 jadval va «qolganining yarmi» masalalari.", 'Дифференциация: таблица 3 × 3 и 2 действия; сильным — 4 × 4 и задачи на «половину остатка».'],
    ]),
    B.summary(null, [
      ["Jadval usuli: «+» va «−», har bir satr va ustunda bitta «+»; javobni barcha shartlarda tekshirish.", 'Табличный метод: «+» и «−», в каждой строке и столбце один «+»; проверка ответа по всем условиям.'],
      ["Oxiridan yechish: teskari tartib va teskari amallar; topilgan sonni oldinga yo'l bilan tekshirish.", 'Решение с конца: обратный порядок и обратные действия; проверка найденного числа прямым ходом.'],
      ["«Qolganining yarmi va yana k»: avval k ni qo'shib, keyin 2 ga ko'paytirish.", '«Половина остатка и ещё k»: сначала прибавить k, потом умножить на 2.'],
    ]),
  ],
  check: [
    cq('a-m6-tb-c1', '2.3.9', { ...M(TB, TB_SRC), d: 3 }, ["Akmal, Botir, Jasur va Davronning sevimli fanlari — matematika, musiqa, rasm va jismoniy tarbiya (har biriniki boshqa). Akmal matematikani ham, jismoniy tarbiyani ham yoqtirmaydi. Botir musiqani yaxshi ko'radi. Jasur matematikani yoqtirmaydi. Davron rasmni yoqtirmaydi. Davronning sevimli fani qaysi?", 'Любимые предметы Акмаля, Ботира, Жасура и Даврона — математика, музыка, рисование и физкультура (у всех разные). Акмаль не любит ни математику, ни физкультуру. Ботир любит музыку. Жасур не любит математику. Даврон не любит рисование. Какой любимый предмет Даврона?'],
      [[['Matematika', 'Математика']], [['Jismoniy tarbiya', 'Физкультура'], ["Jismoniy tarbiya Jasurga qoladi.", 'Физкультура остаётся Жасуру.']], [['Rasm', 'Рисование'], ["Shartda Davron rasmni yoqtirmasligi aytilgan.", 'По условию Даврон не любит рисование.']], [['Musiqa', 'Музыка'], ['Musiqa — Botirniki.', 'Музыка — у Ботира.']]],
      'A', ["Botir — musiqa. Akmal: matematika, jismoniy tarbiya va musiqa emas — rasm. Jasur: matematika emas, musiqa va rasm band — jismoniy tarbiya. Davronga matematika qoladi (rasm emas — shartga mos).", 'Ботир — музыка. Акмаль: не математика, не физкультура, не музыка — рисование. Жасур: не математика, музыка и рисование заняты — физкультура. Даврону остаётся математика (не рисование — по условию).']),
    cq('a-m6-tb-c2', '2.3.9', { ...M(TB, TB_SRC), d: 2 }, ["Uch qiz — Gulnora, Feruza va Shahlo — choy, sharbat va sut ichdi (har biri boshqasini). Gulnora sut ichmadi. Feruza choy ham, sut ham ichmadi. Shahlo nima ichdi?", 'Три девочки — Гульнора, Феруза и Шахло — пили чай, сок и молоко (каждая своё). Гульнора не пила молоко. Феруза не пила ни чай, ни молоко. Что пила Шахло?'],
      [[['Sut', 'Молоко']], [['Choy', 'Чай'], ["Choyni Gulnora ichdi.", 'Чай пила Гульнора.']], [['Sharbat', 'Сок'], ['Sharbatni Feruza ichdi.', 'Сок пила Феруза.']], [["Aniqlab bo'lmaydi", 'Определить нельзя'], ["Jadval to'liq to'ladi.", 'Таблица заполняется полностью.']]],
      'A', ["Feruza — sharbat. Gulnora: sut emas, sharbat band — choy. Shahloga sut qoladi.", 'Феруза — сок. Гульнора: не молоко, сок занят — чай. Шахло остаётся молоко.']),
    cq('a-m6-tb-c3', '2.3.9', { ...M(TB, TB_SRC), d: 1 }, ["Birma-bir moslik masalasining to'liq to'ldirilgan jadvalida qanday qoida bajariladi?", 'Какое правило выполняется в полностью заполненной таблице задачи на взаимно однозначное соответствие?'],
      [[["Har bir satr va har bir ustunda aynan bitta «+»", 'В каждой строке и каждом столбце ровно один «+»']], [["Har bir satrda bitta «+», ustunlarda istalgancha", 'В каждой строке один «+», в столбцах сколько угодно'], ["Unda ikki kishiga bitta narsa tushib qolardi.", 'Тогда одному предмету соответствовали бы два человека.']], [["«−» lar soni «+» lar soniga teng", 'Число «−» равно числу «+»'], ["3 × 3 jadvalda 3 ta «+» va 6 ta «−».", 'В таблице 3 × 3 — 3 «+» и 6 «−».']], [["Diagonalda faqat «+»", 'На диагонали только «+»'], ["«+» lar joyi shartlarga bog'liq.", 'Положение «+» зависит от условий.']]],
      'A', ["Har bir kishiga bitta narsa va har bir narsaga bitta kishi — satr va ustunlarda bittadan «+».", 'Каждому человеку один предмет и каждому предмету один человек — по одному «+» в строках и столбцах.']),
    oq('a-m6-tb-c4', '2.3.4', { ...M(TB, TB_SRC), d: 2, steps: [['36 : 4 = 9.', '36 : 4 = 9.'], ['9 + 9 = 18.', '9 + 9 = 18.']] },
      ["O'ylangan sondan 9 ni ayirib, natijani 4 ga ko'paytirdilar va 36 hosil bo'ldi. Qaysi son o'ylangan? (son)", 'Из задуманного числа вычли 9, результат умножили на 4 и получили 36. Какое число задумали? (число)'], '18',
      ["Oxiridan: 36 : 4 = 9, 9 + 9 = 18. Tekshirish: (18 − 9) · 4 = 36.", 'С конца: 36 : 4 = 9, 9 + 9 = 18. Проверка: (18 − 9) · 4 = 36.'], {}, 18),
    oq('a-m6-tb-c5', '2.3.4', { ...M(TB, TB_SRC), d: 3, steps: [["Har kuni yuz ikki baravar oshadi.", 'Каждый день площадь удваивается.'], ["20-kuni to'liq bo'lsa, bir kun oldin yarmi: 19.", 'Если на 20-й день вся, то за день до этого половина: 19.']] },
      ["Ko'ldagi suv nilufari egallagan yuz har kuni ikki baravar oshadi. 20-kuni nilufar butun ko'lni qopladi. Nechanchi kuni ko'lning yarmi qoplangan edi? (son)", 'Площадь, занятая кувшинками на озере, каждый день удваивается. На 20-й день они покрыли всё озеро. В какой день была покрыта половина озера? (число)'], '19',
      ["Oxiridan bir qadam: ikki baravar oshishdan oldin — yarmi, ya'ni 19-kuni.", 'Один шаг с конца: до удвоения — половина, то есть 19-й день.'], {}, 19),
    cq('a-m6-tb-c6', '2.3.4', { ...M(TB, TB_SRC), d: 3 }, ["Nargiza olmalarining yarmini va yana 1 tasini ukasiga, so'ng qolganining yarmini va yana 1 tasini singlisiga berdi. Unda 3 ta olma qoldi. Avval nechta olma bor edi?", 'Наргиза отдала брату половину яблок и ещё 1, затем сестре половину оставшихся и ещё 1. У неё осталось 3 яблока. Сколько яблок было сначала?'],
      [[['18', '18']], [['16', '16'], ["Birinchi qadamda 1 qo'shilmagan: 8 · 2 = 16.", 'На первом шаге не прибавили 1: 8 · 2 = 16.']], [['14', '14'], ["Teskari amallar noto'g'ri: «+1» o'rniga «−1».", 'Неверные обратные действия: «−1» вместо «+1».']], [['20', '20'], ["Ikkinchi qadamda 1 ortiqcha qo'shilgan.", 'На втором шаге прибавили лишнюю 1.']]],
      'A', ["Singlisidan oldin: (3 + 1) · 2 = 8; ukasidan oldin: (8 + 1) · 2 = 18. Tekshirish: 18 → 9 + 1 = 10 berildi, 8 qoldi → 4 + 1 = 5 berildi, 3 qoldi.", 'До сестры: (3 + 1) · 2 = 8; до брата: (8 + 1) · 2 = 18. Проверка: 18 → отдала 9 + 1 = 10, осталось 8 → отдала 4 + 1 = 5, осталось 3.']),
  ],
});

/* ======================= 8. Pigeonhole principle and weighing: guarantees and lower bounds ======================= */
const PW = 'math-pigeonhole-weighing';
const PW_SRC = ['m6-dirichlet-ru', 'm5-balance-en'];
export const MATH_PIGEONHOLE_WEIGHING = lesson({
  id: PW, module: 'math-logic', level: 'advanced', stage: 'B+', minutes: 25, codes: ['2.3.6', '2.3.7'], requires: ['math-pigeonhole', 'math-weighing'], sourceIds: [...S, ...PW_SRC],
  title: ["Dirixle prinsipi va tortish masalalari: kafolat va eng kam qadamlar", 'Принцип Дирихле и задачи на взвешивание: гарантия и наименьшее число шагов'],
  blocks: [
    B.intro(["«Qorong'ida qutidan kamida nechta paypoq olsang, albatta bir juft bir xil rangli bo'ladi?» «27 ta tangadan bittasi yengil. Tarozida eng kamida necha marta tortib uni topish mumkin?» Ikkala savolda ham «omadli» holat emas, **eng yomon holat** hisoblanadi. Va ikkala savol bir g'oyaga borib taqaladi: quti va «quyonlar».", '«Сколько носков нужно наверняка достать из ящика в темноте, чтобы среди них была пара одного цвета?» «Из 27 монет одна лёгкая. За какое наименьшее число взвешиваний её можно найти?» В обоих вопросах считают не «удачный», а **худший случай**. И оба сводятся к одной идее: клетки и «кролики».']),
    B.definition(["**Dirixle prinsipi**: agar quyonlar katakchalardan ko'p bo'lsa, kamida bitta katakchada bittadan ortiq quyon bo'ladi. **Umumlashgan shakli**: kn + 1 ta narsa n ta qutiga joylansa, qaysidir qutida kamida k + 1 ta narsa bo'ladi. **Tortish masalasi**: pallali tarozi har bir tortishda uch natijadan birini beradi — chap og'ir, o'ng og'ir yoki teng. Soxta tanga yengilligi ma'lum bo'lsa, n marta tortishda 3ⁿ tagacha tangadan uni topish mumkin.", '**Принцип Дирихле**: если кроликов больше, чем клеток, то хотя бы в одной клетке больше одного кролика. **Обобщённая форма**: если kn + 1 предметов разложить по n ящикам, то в каком-то ящике окажется не меньше k + 1 предметов. **Задача на взвешивание**: чашечные весы при каждом взвешивании дают один из трёх исходов — левая тяжелее, правая тяжелее или равновесие. Если известно, что фальшивая монета легче, за n взвешиваний её можно найти среди до 3ⁿ монет.']),
    B.explain(["Dirixle masalasida avval «qutilar» nima ekanini topamiz (ranglar, oylar, hafta kunlari, qoldiqlar), so'ng eng yomon holatni quramiz: narsalar qutilarga iloji boricha teng taqsimlanadi. Masalan, 12 oy bo'yicha 13 o'quvchi — eng yomon holatda har oyda bittadan 12 ta, 13-chi albatta biror oyga ikkinchi bo'lib tushadi. Tortishda esa har bir tortish uch natijaga ega; n tortishda jami 3ⁿ xil natijalar ketma-ketligi bor. Har bir tanga «yengil» bo'lishi uchun o'z natijalar ketma-ketligi kerak — demak, tangalar 3ⁿ dan ko'p bo'lsa, n tortish **yetmaydi** (bu ham Dirixle prinsipi!). Shuning uchun 9 tangani 3 + 3 + 3 qilib bo'lamiz: ikkita guruhni solishtiramiz, uchinchisi tarozidan tashqarida.", 'В задаче Дирихле сначала находим, что такое «ящики» (цвета, месяцы, дни недели, остатки), затем строим худший случай: предметы распределены по ящикам как можно равномернее. Например, 13 учеников по 12 месяцам — в худшем случае 12 по одному в каждом месяце, а 13-й обязательно попадёт в какой-то месяц вторым. При взвешивании у каждого взвешивания три исхода; за n взвешиваний всего 3ⁿ различных последовательностей исходов. Каждой монете, чтобы «быть лёгкой», нужна своя последовательность — значит, если монет больше 3ⁿ, n взвешиваний **не хватит** (это тоже принцип Дирихле!). Поэтому 9 монет делим на 3 + 3 + 3: две группы сравниваем, третья вне весов.']),
    B.formula('kn+1\\to n\\Rightarrow \\ge k+1;\\qquad 3^n\\ge N', [
      ["kn + 1 ta narsa n ta qutida — qaysidir qutida kamida k + 1 ta.", 'kn + 1 предметов в n ящиках — в каком-то не меньше k + 1.'],
      ["N ta tangadan yengilini topish uchun eng kam tortishlar soni — 3ⁿ ≥ N bo'ladigan eng kichik n.", 'Наименьшее число взвешиваний для N монет — наименьшее n с 3ⁿ ≥ N.'],
    ]),
    B.table([['Tortishlar n', 'Взвешиваний n'], ['Natijalar 3ⁿ', 'Исходов 3ⁿ'], ["Eng ko'p tanga", 'Наибольшее число монет']], [
      [['1', '1'], ['3', '3'], ['3', '3']],
      [['2', '2'], ['9', '9'], ['9', '9']],
      [['3', '3'], ['27', '27'], ['27', '27']],
      [['4', '4'], ['81', '81'], ['81', '81']],
    ], ["Yengil tanga ma'lum bo'lganda", 'Когда известно, что фальшивая монета легче']),
    B.rule(["Dirixle: 1) «qutilar» va «quyonlar»ni aniqlang; 2) eng yomon holatni yozing (har qutida k tadan); 3) javob = kn + 1 (yoki «kafolat uchun» qutilar soni + 1). «Har xil rangdan bittadan» savolida esa eng yomon holat — eng ko'p rangli narsalar avval chiqadi. Tortish: 1) tangalarni uch guruhga iloji boricha teng bo'ling; 2) ikkita teng guruhni solishtiring; 3) qaysi guruhda soxta tanga borligini aniqlab, uni yana uchga bo'ling.", 'Дирихле: 1) определите «ящики» и «кроликов»; 2) запишите худший случай (по k в каждом ящике); 3) ответ = kn + 1 (или «для гарантии» число ящиков + 1). В вопросе «по одному каждого цвета» худший случай — сначала выходят предметы самых многочисленных цветов. Взвешивание: 1) разделите монеты на три как можно более равные группы; 2) сравните две равные группы; 3) определите группу с фальшивой монетой и снова делите её на три.']),
    B.why(["Nega Dirixle prinsipi to'g'ri? Teskarisini faraz qilamiz: har bir katakchada ko'pi bilan bitta quyon. Unda quyonlar katakchalar sonidan ko'p bo'lmaydi — bu shartga zid. Umumlashgan shakl ham shunday: har qutida ko'pi bilan k ta bo'lsa, jami ko'pi bilan kn ta — lekin narsalar kn + 1 ta.", 'Почему принцип Дирихле верен? Предположим обратное: в каждой клетке не больше одного кролика. Тогда кроликов не больше, чем клеток, — противоречие с условием. Обобщённая форма так же: если в каждом ящике не больше k, то всего не больше kn — а предметов kn + 1.']),
    B.example(["Sinfda 13 o'quvchi bor. Ulardan kamida ikkitasi bir oyda tug'ilganini isbotlang.", 'В классе 13 учеников. Докажите, что хотя бы двое родились в одном месяце.'], [
      ["Qutilar — 12 oy, quyonlar — 13 o'quvchi.", 'Ящики — 12 месяцев, кролики — 13 учеников.'],
      ["13 > 12, demak qaysidir oyda kamida ikki o'quvchi tug'ilgan.", '13 > 12, значит, в каком-то месяце родились не меньше двух учеников.'],
    ], ["Isbotlandi", 'Доказано']),
    B.example(["Qutida 5 ta qora va 5 ta oq paypoq bor. Qorong'ida kamida nechta paypoq olsang, a) bir xil rangli juft; b) ikkita qora paypoq albatta bo'ladi?", 'В ящике 5 чёрных и 5 белых носков. Сколько носков нужно взять в темноте, чтобы наверняка было: а) два одного цвета; б) два чёрных?'], [
      ["a) Qutilar — 2 rang. Eng yomon holat: 1 qora, 1 oq. Uchinchisi juft beradi: 3 ta.", 'а) Ящики — 2 цвета. Худший случай: 1 чёрный, 1 белый. Третий даёт пару: 3.'],
      ["b) Eng yomon holat: avval barcha 5 ta oq chiqadi, keyin 2 ta qora kerak: 5 + 2 = 7 ta.", 'б) Худший случай: сначала выходят все 5 белых, потом нужно 2 чёрных: 5 + 2 = 7.'],
    ], ['a) 3; b) 7', 'а) 3; б) 7']),
    B.example(["27 ta bir xil ko'rinishdagi tangadan bittasi yengil. Tarozida necha marta tortib uni albatta topish mumkin? 2 marta yetadimi?", 'Из 27 одинаковых на вид монет одна легче. За сколько взвешиваний её наверняка можно найти? Хватит ли двух?'], [
      ["1-tortish: 9 va 9 ni solishtiramiz. Tenglik — soxta tanga qolgan 9 tada; aks holda yengil pallada. Endi 9 ta.", '1-е взвешивание: сравниваем 9 и 9. Равновесие — фальшивая в оставшихся 9; иначе — на лёгкой чаше. Осталось 9.'],
      ["2-tortish: 3 va 3 → 3 ta qoladi; 3-tortish: 1 va 1 → topildi.", '2-е: 3 и 3 → остаётся 3; 3-е: 1 и 1 → найдена.'],
      ["2 tortish yetmaydi: 3² = 9 xil natija, 27 tanga uchun kamida 27 ta natija kerak.", 'Двух не хватит: 3² = 9 исходов, а для 27 монет нужно не меньше 27.'],
    ], ['3 marta', '3 взвешивания']),
    B.example(["40 o'quvchidan kamida nechtasi bir oyda tug'ilgani kafolatlanadi?", 'Сколько из 40 учеников гарантированно родились в одном месяце?'], [
      ["12 oyga teng taqsimlaymiz: 40 = 12 · 3 + 4.", 'Делим поровну по 12 месяцам: 40 = 12 · 3 + 4.'],
      ["Har oyda 3 tadan 36 ta; qolgan 4 ta kimnidir to'rtinchi qiladi: kamida 4 ta.", 'По 3 в каждом месяце — 36; оставшиеся 4 сделают какой-то месяц четвёртым: не меньше 4.'],
    ], ['4', '4']),
    B.exception(null, [
      ["Prinsip mavjudlikni kafolatlaydi, lekin **qaysi** quti ekanini ko'rsatmaydi.", 'Принцип гарантирует существование, но не указывает, **какой** именно ящик.'],
      ["Soxta tanga og'irmi yoki yengilmi ma'lum bo'lmasa, masala qiyinlashadi: har bir tanga ikki «holat»ga ega bo'ladi va bir xil tortishlar soni bilan kamroq tangani tekshirish mumkin.", 'Если неизвестно, тяжелее или легче фальшивая монета, задача сложнее: у каждой монеты два «состояния», и за то же число взвешиваний можно проверить меньше монет.'],
    ]),
    B.mistake(null, [
      ["O'rtacha qiymat bilan javob berish: «40 : 12 ≈ 3 kishi». Tuzatish: kafolat — butun qismdan bitta ko'p, agar qoldiq bo'lsa (4).", 'Отвечать средним значением: «40 : 12 ≈ 3 человека». Исправление: гарантия — на единицу больше целой части, если есть остаток (4).'],
      ["Omadli holatni hisoblash: «ikkita qora paypoq uchun 2 ta olish yetadi». Tuzatish: har doim eng yomon holatni yozish.", 'Считать удачный случай: «для двух чёрных хватит двух». Исправление: всегда записывать худший случай.'],
      ["Tangalarni ikki guruhga bo'lish (13 va 14). Tuzatish: tarozi uch natija beradi — uch guruh ishlatiladi.", 'Делить монеты на две группы (13 и 14). Исправление: весы дают три исхода — используют три группы.'],
    ]),
    B.try(oq('a-m6-pw-t1', '2.3.6', { ...M(PW, PW_SRC), d: 2, rule: ["Qutilar — 7 hafta kuni.", 'Ящики — 7 дней недели.'], steps: [['30 = 7 · 4 + 2.', '30 = 7 · 4 + 2.'], ['Qoldiq bor — 4 + 1 = 5.', 'Есть остаток — 4 + 1 = 5.']] },
      ["Sinfdagi 30 o'quvchidan kamida nechtasi haftaning bir kunida tug'ilgani kafolatlanadi? (son)", 'Сколько из 30 учеников класса гарантированно родились в один и тот же день недели? (число)'], '5',
      ["Har kunga 4 tadan 28 ta; qolgan 2 ta kamida bitta kunni 5 taga yetkazadi.", 'По 4 на каждый день — 28; оставшиеся 2 доведут хотя бы один день до 5.'], {}, 5)),
    B.apply(["Dirixle prinsipi va tortish masalalari 4-sinf olimpiada va to'garak mavzulari; testlarda «kamida nechta olish kerak?» va «eng kamida necha tortish?» savollari ko'p. Ular «kafolat», «eng yomon holat» va «isbot» tushunchalarini shakllantiradi.", 'Принцип Дирихле и взвешивания — темы олимпиад и кружков в 4 классе; в тестах часто «сколько нужно взять наверняка?» и «за какое наименьшее число взвешиваний?». Они формируют понятия «гарантия», «худший случай» и «доказательство».']),
    B.method(["Darsni qanday o'tkazish:", 'Как провести урок:'], [
      ["Qutilar va «quyonlar»: 4 ta stul va 5 o'quvchi — «kimdir boshqa bilan o'tirishga majbur».", 'Ящики и «кролики»: 4 стула и 5 учеников — «кому-то придётся сесть с кем-то».'],
      ["Qopdan ko'rmay olish: rangli kubiklar bilan eng yomon holatni o'ynab ko'rish.", 'Доставать из мешка не глядя: разыграть худший случай с цветными кубиками.'],
      ["Tarozi modeli: plastilin tangalar, biri ichi bo'sh; guruhlarda 9 tangani 2 tortishda topish.", 'Модель весов: монеты из пластилина, одна полая; в группах найти её среди 9 за 2 взвешивания.'],
      ["Savollar: «Nima quti, nima quyon?», «Eng yomon holat qanday?», «Nega 2 tortish yetmaydi?»", 'Вопросы: «Что ящики, что кролики?», «Каков худший случай?», «Почему двух взвешиваний мало?»'],
      ["Tekshirish: eng yomon holatni yozib, javobni bitta kam son bilan sinab ko'rish (kafolat buziladimi?).", 'Проверка: записать худший случай и испытать ответ на единицу меньше (нарушается ли гарантия?).'],
    ]),
    B.summary(null, [
      ["kn + 1 ta narsa n ta qutida — qaysidir qutida kamida k + 1 ta; javob eng yomon holatdan topiladi.", 'kn + 1 предметов в n ящиках — в каком-то не меньше k + 1; ответ находят из худшего случая.'],
      ["Tortish uch natija beradi: n tortishda 3ⁿ tagacha tangadan yengilini topish mumkin, ko'pidan esa yo'q.", 'Взвешивание даёт три исхода: за n взвешиваний можно найти лёгкую среди до 3ⁿ монет, а среди большего числа — нельзя.'],
      ["Tangalarni uch guruhga bo'ling; quyi chegara ham Dirixle prinsipidan kelib chiqadi.", 'Делите монеты на три группы; нижняя оценка тоже следует из принципа Дирихле.'],
    ]),
  ],
  check: [
    oq('a-m6-pw-c1', '2.3.6', { ...M(PW, PW_SRC), d: 2, steps: [["Eng yomon holat: har rangdan 2 tadan — 6 ta.", 'Худший случай: по 2 каждого цвета — 6.'], ['6 + 1 = 7.', '6 + 1 = 7.']] },
      ["Qutida 6 ta qizil, 6 ta ko'k va 6 ta yashil qalam bor. Ko'rmay kamida nechta qalam olsang, albatta bir xil rangli 3 ta qalam bo'ladi? (son)", 'В коробке 6 красных, 6 синих и 6 зелёных карандашей. Сколько карандашей нужно взять не глядя, чтобы наверняка было 3 одного цвета? (число)'], '7',
      ["k = 2, n = 3: kn + 1 = 7.", 'k = 2, n = 3: kn + 1 = 7.'], {}, 7),
    cq('a-m6-pw-c2', '2.3.6', { ...M(PW, PW_SRC), d: 3 }, ["O'sha qutidan (6 qizil, 6 ko'k, 6 yashil) kamida nechta qalam olsang, har uch rangdan albatta bittadan bo'ladi?", 'Из той же коробки (6 красных, 6 синих, 6 зелёных) сколько карандашей нужно взять, чтобы наверняка были все три цвета?'],
      [[['13', '13']], [['7', '7'], ["Bu bir xil rangli uchta uchun javob.", 'Это ответ для трёх одного цвета.']], [['3', '3'], ['Omadli holat hisoblangan.', 'Посчитан удачный случай.']], [['12', '12'], ["Ikki rangning hammasi chiqqandan keyin yana bitta kerak.", 'После всех карандашей двух цветов нужен ещё один.']]],
      'A', ["Eng yomon holat: 6 + 6 = 12 ta ikki rangdan; 13-chisi uchinchi rang.", 'Худший случай: 6 + 6 = 12 двух цветов; 13-й — третьего.']),
    oq('a-m6-pw-c3', '2.3.7', { ...M(PW, PW_SRC), d: 2, steps: [['3³ = 27.', '3³ = 27.'], ["Eng ko'pi 27.", 'Наибольшее 27.']] },
      ["Bitta tanga yengil ekani ma'lum. 3 marta tortib eng ko'pi bilan nechta tanga orasidan uni albatta topish mumkin? (son)", 'Известно, что одна монета легче. Среди какого наибольшего числа монет её можно наверняка найти за 3 взвешивания? (число)'], '27',
      ['Har tortish 3 natija: 3 · 3 · 3 = 27.', 'У каждого взвешивания 3 исхода: 3 · 3 · 3 = 27.'], {}, 27),
    cq('a-m6-pw-c4', '2.3.7', { ...M(PW, PW_SRC), d: 2 }, ["10 ta tangadan biri yengil. Uni albatta topish uchun eng kamida necha marta tortish kerak?", 'Из 10 монет одна легче. За какое наименьшее число взвешиваний её наверняка можно найти?'],
      [[['3', '3']], [['2', '2'], ["2 tortish 9 xil natija beradi — 10 tangaga yetmaydi.", '2 взвешивания дают 9 исходов — для 10 монет мало.']], [['4', '4'], ["3 tortish yetadi: 3³ = 27 ≥ 10.", '3 взвешиваний хватит: 3³ = 27 ≥ 10.']], [['5', '5'], ["Ortiqcha: 10 : 2 deb hisoblangan.", 'Лишнее: посчитано как 10 : 2.']]],
      'A', ["3² = 9 < 10 ≤ 27 = 3³, demak 3.", '3² = 9 < 10 ≤ 27 = 3³, значит, 3.']),
    cq('a-m6-pw-c5', '2.3.7', { ...M(PW, PW_SRC), d: 2 }, ["9 ta tangadan yengilini 2 tortishda topish uchun birinchi tortish qanday bo'lishi kerak?", 'Как надо провести первое взвешивание, чтобы найти лёгкую монету из 9 за 2 взвешивания?'],
      [[["3 ta va 3 ta tanga solishtiriladi", 'Сравнить 3 и 3 монеты']], [['4 ta va 4 ta', '4 и 4'], ["Tenglikda 1 tanga qoladi, lekin og'ishda 4 tadan topish uchun bitta tortish yetmaydi.", 'При равновесии останется 1, но при перевесе одного взвешивания для 4 монет мало.']], [['1 ta va 1 ta', '1 и 1'], ["Tenglikda 7 ta qoladi — bitta tortishda topib bo'lmaydi.", 'При равновесии останется 7 — за одно взвешивание не найти.']], [['4 ta va 5 ta', '4 и 5'], ["Har xil sondagi guruhlarni solishtirish ma'lumot bermaydi.", 'Сравнение групп разного размера ничего не даёт.']]],
      'A', ["Har qanday natijada 3 ta tanga qoladi, ikkinchi tortish: 1 va 1.", 'При любом исходе остаётся 3 монеты, второе взвешивание: 1 и 1.']),
    cq('a-m6-pw-c6', '2.3.6', { ...M(PW, PW_SRC), d: 3 }, ["Kamida nechta natural son olinsa, ulardan ayirmasi 4 ga bo'linadigan ikkitasi albatta topiladi?", 'Какое наименьшее количество натуральных чисел нужно взять, чтобы среди них наверняка нашлись два с разностью, делящейся на 4?'],
      [[['5', '5']], [['4', '4'], ["1, 2, 3, 4 — birorta ayirma 4 ga bo'linmaydi.", '1, 2, 3, 4 — ни одна разность не делится на 4.']], [['8', '8'], ["Ortiqcha: qutilar 4 ta, 5 ta yetadi.", 'Лишнее: ящиков 4, хватит 5.']], [['3', '3'], ["Kam: qoldiqlar 4 xil.", 'Мало: остатков 4 вида.']]],
      'A', ["4 ga bo'lishdagi qoldiqlar 0, 1, 2, 3 — 4 ta «quti». 5 ta sondan ikkitasining qoldig'i bir xil, ularning ayirmasi 4 ga bo'linadi.", 'Остатки от деления на 4: 0, 1, 2, 3 — 4 «ящика». Из 5 чисел у двух остатки совпадут, их разность делится на 4.']),
  ],
});

/* ======================= 9. Sequences: arithmetic, geometric and figure patterns ======================= */
const SQ = 'math-sequences';
const SQ_SRC = ['m6-arith-ru', 'm6-geom-ru'];
export const MATH_SEQUENCES = lesson({
  id: SQ, module: 'math-logic', level: 'advanced', stage: 'B+', minutes: 24, codes: ['2.3.8'], requires: ['math-patterns'], sourceIds: [...S, ...SQ_SRC],
  title: ["Ketma-ketliklar: arifmetik, geometrik va shakl qonuniyatlari", 'Последовательности: арифметические, геометрические и закономерности фигур'],
  blocks: [
    B.intro(["«7, 11, 15, 19, ... — 20-had nechaga teng?» O'quvchi 20 ta sonni ketma-ket yozib chiqadi va adashadi. «Gugurt cho'plaridan kvadratlar qatori: 10 ta kvadratga nechta cho'p kerak?» — yana chizib sanaydi. Qonuniyatni topib, formulaga aylantirish — vaqtni tejaydi va xatoni kamaytiradi.", '«7, 11, 15, 19, ... — чему равен 20-й член?» Ученик выписывает 20 чисел подряд и ошибается. «Ряд квадратов из спичек: сколько спичек на 10 квадратов?» — снова рисует и считает. Найти закономерность и превратить её в формулу — экономит время и уменьшает ошибки.']),
    B.definition(["**Ketma-ketlik** — tartiblangan sonlar (yoki shakllar) qatori: a₁, a₂, a₃, ... **Arifmetik progressiya** — har bir had oldingisiga bir xil d sonni qo'shishdan hosil bo'ladi (d — ayirma): aₙ = a₁ + (n − 1)d. **Geometrik progressiya** — har bir had oldingisini bir xil q ≠ 0 soniga ko'paytirishdan hosil bo'ladi (q — maxraj): bₙ = b₁ · qⁿ⁻¹. Arifmetik progressiyaning dastlabki n ta hadi yig'indisi Sₙ = (a₁ + aₙ) · n : 2.", '**Последовательность** — упорядоченный ряд чисел (или фигур): a₁, a₂, a₃, ... **Арифметическая прогрессия** — каждый член получается из предыдущего прибавлением одного и того же числа d (разности): aₙ = a₁ + (n − 1)d. **Геометрическая прогрессия** — каждый член получается из предыдущего умножением на одно и то же q ≠ 0 (знаменатель): bₙ = b₁ · qⁿ⁻¹. Сумма первых n членов арифметической прогрессии Sₙ = (a₁ + aₙ) · n : 2.']),
    B.explain(["Qonuniyatni qidirish tartibi: 1) qo'shni hadlarning **ayirmalari** — bir xil bo'lsa, arifmetik; 2) **nisbatlari** — bir xil bo'lsa, geometrik; 3) ayirmalarning o'zi qonuniyatli bo'lsa (3, 5, 7, 9 — **ikkinchi ayirmalar** bir xil), masalan kvadratlar 1, 4, 9, 16; 4) navbatlashuvchi qoidalar (+2, ·2, +2, ·2) yoki ikki qatorning aralashmasi. Shakl ketma-ketliklarida «yangi shakl qo'shilganda nima qo'shiladi?» deb so'raymiz: kvadratlar qatorida birinchi kvadrat 4 cho'p, har bir keyingisi 3 cho'p — 3n + 1. Gauss usuli: 1 + 2 + ... + 100 ni ikki marta, teskari tartibda yozib qo'shsak, har bir juft 101 ga teng, juftlar 100 ta: 100 · 101 : 2 = 5050.", 'Порядок поиска закономерности: 1) **разности** соседних членов — если одинаковы, арифметическая; 2) **отношения** — если одинаковы, геометрическая; 3) если сами разности закономерны (3, 5, 7, 9 — одинаковы **вторые разности**), например квадраты 1, 4, 9, 16; 4) чередующиеся правила (+2, ·2, +2, ·2) или смесь двух рядов. В последовательностях фигур спрашиваем «что добавляется с новой фигурой?»: в ряду квадратов первый — 4 спички, каждый следующий — 3, итого 3n + 1. Способ Гаусса: запишем 1 + 2 + ... + 100 дважды, второй раз в обратном порядке; каждая пара даёт 101, пар 100: 100 · 101 : 2 = 5050.']),
    B.formula('a_n=a_1+(n-1)d,\\qquad S_n=\\frac{(a_1+a_n)\\,n}{2},\\qquad b_n=b_1q^{\\,n-1}', [
      ["n — had raqami; (n − 1) — birinchi haddan keyingi qadamlar soni.", 'n — номер члена; (n − 1) — число шагов после первого члена.'],
    ]),
    B.table([['Ketma-ketlik', 'Последовательность'], ['Qoida', 'Правило'], ['Turi', 'Вид']], [
      [['7, 11, 15, 19, ...', '7, 11, 15, 19, ...'], ['+4', '+4'], ['Arifmetik', 'Арифметическая']],
      [['3, 6, 12, 24, ...', '3, 6, 12, 24, ...'], ['· 2', '· 2'], ['Geometrik', 'Геометрическая']],
      [['1, 4, 9, 16, 25, ...', '1, 4, 9, 16, 25, ...'], ['Ayirmalar 3, 5, 7, 9', 'Разности 3, 5, 7, 9'], ['Kvadratlar n²', 'Квадраты n²']],
      [['1, 3, 6, 10, 15, ...', '1, 3, 6, 10, 15, ...'], ['Ayirmalar 2, 3, 4, 5', 'Разности 2, 3, 4, 5'], ["Uchburchak sonlar", 'Треугольные числа']],
      [['4, 7, 10, 13, ...', '4, 7, 10, 13, ...'], ['3n + 1', '3n + 1'], ["Kvadratlar qatoridagi cho'plar", 'Спички в ряду квадратов']],
    ], ["Ketma-ketlik turlari", 'Виды последовательностей']),
    B.rule(["1) Kamida 3–4 qo'shni had uchun ayirma va nisbatlarni yozing; 2) qoidani so'z bilan ifodalang («har safar 4 qo'shiladi»); 3) formulaga o'tkazing (aₙ = a₁ + (n − 1)d); 4) qoidani **barcha** berilgan hadlarda tekshiring; 5) kerakli hadni yoki yig'indini hisoblang.", '1) Выпишите разности и отношения хотя бы для 3–4 соседних членов; 2) сформулируйте правило словами («каждый раз прибавляют 4»); 3) переведите в формулу (aₙ = a₁ + (n − 1)d); 4) проверьте правило на **всех** данных членах; 5) вычислите нужный член или сумму.']),
    B.why(["Nega aₙ = a₁ + (n − 1)d, n · d emas? Birinchi haddan n-hadgacha (n − 1) ta qadam bor: 1-haddan 2-hadga — bitta qadam, 3-hadga — ikkita. Har qadamda d qo'shiladi. Xuddi shunday, 10 metrli yo'lakda har 1 metrda ustun qo'yilsa, ustunlar 11 ta, oraliqlar 10 ta.", 'Почему aₙ = a₁ + (n − 1)d, а не n · d? От первого члена до n-го (n − 1) шагов: от 1-го ко 2-му — один шаг, к 3-му — два. На каждом шаге прибавляется d. Так же, если на дорожке 10 м ставить столбик через каждый метр, столбиков 11, промежутков 10.']),
    B.example(["7, 11, 15, 19, ... ketma-ketlikning 20-hadini toping.", 'Найдите 20-й член последовательности 7, 11, 15, 19, ...'], [
      ['Ayirmalar: 4, 4, 4 — arifmetik, d = 4.', 'Разности: 4, 4, 4 — арифметическая, d = 4.'],
      ['a₂₀ = 7 + 19 · 4 = 7 + 76 = 83.', 'a₂₀ = 7 + 19 · 4 = 7 + 76 = 83.'],
    ], ['83', '83']),
    B.example(["1 + 2 + 3 + ... + 100 yig'indini toping.", 'Найдите сумму 1 + 2 + 3 + ... + 100.'], [
      ["Juftlaymiz: 1 + 100 = 2 + 99 = ... = 101.", 'Объединяем в пары: 1 + 100 = 2 + 99 = ... = 101.'],
      ["Juftlar 50 ta: 50 · 101 = 5050. Formula: (1 + 100) · 100 : 2 = 5050.", 'Пар 50: 50 · 101 = 5050. По формуле: (1 + 100) · 100 : 2 = 5050.'],
    ], ['5050', '5050']),
    B.example(["Gugurt cho'plaridan kvadratlar qatori yasalmoqda: 1 kvadrat — 4 cho'p, 2 kvadrat — 7, 3 kvadrat — 10. 10 ta kvadrat uchun nechta cho'p kerak?", 'Из спичек выкладывают ряд квадратов: 1 квадрат — 4 спички, 2 — 7, 3 — 10. Сколько спичек нужно на 10 квадратов?'], [
      ["Har bir yangi kvadrat 3 cho'p qo'shadi (bitta tomoni oldingisi bilan umumiy).", 'Каждый новый квадрат добавляет 3 спички (одна сторона общая с предыдущим).'],
      ["4 + 3 · 9 = 31 yoki 3 · 10 + 1 = 31.", '4 + 3 · 9 = 31 или 3 · 10 + 1 = 31.'],
    ], ['31', '31']),
    B.example(["3, 6, 12, 24, ... ketma-ketlikning 6-hadini toping.", 'Найдите 6-й член последовательности 3, 6, 12, 24, ...'], [
      ['Nisbatlar: 2, 2, 2 — geometrik, q = 2.', 'Отношения: 2, 2, 2 — геометрическая, q = 2.'],
      ['b₆ = 3 · 2⁵ = 3 · 32 = 96.', 'b₆ = 3 · 2⁵ = 3 · 32 = 96.'],
    ], ['96', '96']),
    B.exception(null, [
      ["Bir necha haddan qoida yagona aniqlanmaydi: 1, 2, 4, ... ning davomi 8 (· 2) ham, 7 (ayirmalar 1, 2, 3) ham bo'lishi mumkin. Shuning uchun masalada qoida yoki yetarli hadlar berilishi kerak.", 'По нескольким членам правило не определяется однозначно: 1, 2, 4, ... можно продолжить и 8 (· 2), и 7 (разности 1, 2, 3). Поэтому в задаче должны быть даны правило или достаточно членов.'],
      ["d manfiy bo'lsa, arifmetik progressiya kamayadi (100, 93, 86, ...); q = 1 bo'lsa, geometrik progressiya o'zgarmas.", 'При отрицательной d арифметическая прогрессия убывает (100, 93, 86, ...); при q = 1 геометрическая постоянна.'],
    ]),
    B.mistake(null, [
      ["aₙ = a₁ + n · d (20-had: 7 + 80 = 87). Tuzatish: qadamlar soni n − 1 — «ustun va oraliq» misoli.", 'aₙ = a₁ + n · d (20-й член: 7 + 80 = 87). Исправление: шагов n − 1 — пример «столбики и промежутки».'],
      ["Ayirma va nisbatni adashtirish: 3, 6, 12 — «+3» deb davom ettirish. Tuzatish: qoidani barcha hadlarda tekshirish.", 'Путать разность и отношение: 3, 6, 12 — продолжать «+3». Исправление: проверять правило на всех членах.'],
      ["Cho'plar masalasida umumiy tomonlarni ikki marta sanash: 10 kvadrat = 40 cho'p. Tuzatish: rasmni chizib, har bir yangi shakl nima qo'shishini sanash.", 'В задаче со спичками считать общие стороны дважды: 10 квадратов = 40 спичек. Исправление: нарисовать и сосчитать, что добавляет каждая новая фигура.'],
    ]),
    B.try(oq('a-m6-sq-t1', '2.3.8', { ...M(SQ, SQ_SRC), d: 2, rule: ['aₙ = a₁ + (n − 1)d.', 'aₙ = a₁ + (n − 1)d.'], steps: [['a₁ = 12, d = 3, n − 1 = 9.', 'a₁ = 12, d = 3, n − 1 = 9.'], ['12 + 9 · 3 = 39.', '12 + 9 · 3 = 39.']] },
      ["Zaldagi birinchi qatorda 12 ta o'rindiq bor, har bir keyingi qatorda oldingisidan 3 tadan ko'p. O'ninchi qatorda nechta o'rindiq bor? (son)", 'В первом ряду зала 12 мест, в каждом следующем ряду на 3 места больше, чем в предыдущем. Сколько мест в десятом ряду? (число)'], '39',
      ["Birinchi qatordan o'ninchisigacha 9 qadam: 12 + 9 · 3 = 39.", 'От первого ряда до десятого 9 шагов: 12 + 9 · 3 = 39.'], {}, 39)),
    B.apply(["Qonuniyatlar 1–4-sinflarda raqamli va shaklli qatorlar, «davom ettiring» topshiriqlari orqali o'rganiladi; olimpiadalarda — cho'plar, yig'indilar va «n-had» masalalari. Bu mavzu algebraik tafakkurning boshlanishi: o'quvchi xususiy misollardan umumiy qoidaga o'tadi.", 'Закономерности изучают в 1–4 классах через числовые и фигурные ряды, задания «продолжите»; на олимпиадах — спички, суммы и «n-й член». Эта тема — начало алгебраического мышления: ученик переходит от частных примеров к общему правилу.']),
    B.method(["Darsni qanday o'tkazish:", 'Как провести урок:'], [
      ["Cho'plar yoki kubiklar bilan shakllar qatorini qurish, jadvalga «shakl raqami — cho'plar soni» yozish.", 'Строить ряд фигур из палочек или кубиков, записывать в таблицу «номер фигуры — число палочек».'],
      ["Ayirmalar «zinapoyasi»: sonlar ostiga ayirmalarni, ularning ostiga ikkinchi ayirmalarni yozish.", '«Лесенка» разностей: под числами записывать разности, под ними — вторые разности.'],
      ["Savollar: «Har safar nima qo'shilyapti?», «100-shaklni chizmasdan qanday topasan?», «Qoidani barcha hadlarda tekshirdingmi?»", 'Вопросы: «Что добавляется каждый раз?», «Как найти 100-ю фигуру, не рисуя?», «Проверил ли правило на всех членах?»'],
      ["Gauss hikoyasi: 1 dan 100 gacha yig'indini juftlash orqali topish.", 'История Гаусса: найти сумму от 1 до 100 объединением в пары.'],
      ["Differensiatsiya: qiynalganlarga — faqat «+d» qatorlar; kuchlilarga — ikkinchi ayirmalar va navbatlashuvchi qoidalar.", 'Дифференциация: тем, кому трудно, — только ряды «+d»; сильным — вторые разности и чередующиеся правила.'],
    ]),
    B.summary(null, [
      ["Ayirmalar bir xil — arifmetik: aₙ = a₁ + (n − 1)d; nisbatlar bir xil — geometrik: bₙ = b₁ · qⁿ⁻¹.", 'Разности одинаковы — арифметическая: aₙ = a₁ + (n − 1)d; отношения одинаковы — геометрическая: bₙ = b₁ · qⁿ⁻¹.'],
      ["Arifmetik progressiya yig'indisi: (a₁ + aₙ) · n : 2.", 'Сумма арифметической прогрессии: (a₁ + aₙ) · n : 2.'],
      ["Qoidani doim barcha berilgan hadlarda tekshiring; qadamlar soni n − 1.", 'Всегда проверяйте правило на всех данных членах; шагов n − 1.'],
    ]),
  ],
  check: [
    oq('a-m6-sq-c1', '2.3.8', { ...M(SQ, SQ_SRC), d: 2, steps: [["b₁ = 2, q = 3; qadamlar 4 ta.", 'b₁ = 2, q = 3; шагов 4.'], ['2 · 3⁴ = 2 · 81 = 162.', '2 · 3⁴ = 2 · 81 = 162.']] },
      ["Xabarni birinchi kuni 2 kishi oldi; har kuni xabarni olganlar soni oldingi kundagidan 3 marta ko'p bo'ldi. Beshinchi kuni necha kishi xabar oldi? (son)", 'В первый день сообщение получили 2 человека; каждый день получивших в 3 раза больше, чем накануне. Сколько человек получили сообщение в пятый день? (число)'], '162',
      ["Geometrik progressiya: 2, 6, 18, 54, 162 — b₅ = 2 · 3⁴ = 162.", 'Геометрическая прогрессия: 2, 6, 18, 54, 162 — b₅ = 2 · 3⁴ = 162.'], {}, 162),
    cq('a-m6-sq-c2', '2.3.8', { ...M(SQ, SQ_SRC), d: 2 }, ["2 + 4 + 6 + ... + 40 yig'indini toping.", 'Найдите сумму 2 + 4 + 6 + ... + 40.'],
      [[['420', '420']], [['440', '440'], ["Hadlar soni 21 deb olingan.", 'Число членов принято за 21.']], [['400', '400'], ["(40 · 20) : 2 — birinchi had qo'shilmagan.", '(40 · 20) : 2 — не прибавлен первый член.']], [['820', '820'], ["2 ga bo'lish unutilgan.", 'Забыли разделить на 2.']]],
      'A', ["Hadlar 40 : 2 = 20 ta; S = (2 + 40) · 20 : 2 = 420.", 'Членов 40 : 2 = 20; S = (2 + 40) · 20 : 2 = 420.']),
    oq('a-m6-sq-c3', '2.3.8', { ...M(SQ, SQ_SRC), d: 2, steps: [["1 uchburchak — 3 cho'p, har bir keyingisi + 2.", '1 треугольник — 3 спички, каждый следующий + 2.'], ['3 + 2 · 19 = 41.', '3 + 2 · 19 = 41.']] },
      ["Cho'plardan uchburchaklar qatori yasalmoqda (qo'shni uchburchaklar bitta tomoni umumiy): 1 uchburchak — 3 cho'p, 2 ta — 5, 3 ta — 7. 20 ta uchburchak uchun nechta cho'p kerak? (son)", 'Из спичек выкладывают ряд треугольников (соседние имеют общую сторону): 1 треугольник — 3 спички, 2 — 5, 3 — 7. Сколько спичек на 20 треугольников? (число)'], '41',
      ["2n + 1 = 2 · 20 + 1 = 41.", '2n + 1 = 2 · 20 + 1 = 41.'], {}, 41),
    cq('a-m6-sq-c4', '2.3.8', { ...M(SQ, SQ_SRC), d: 3 }, ["Tangalar uchburchak shaklida teriladi: 1-shaklda 1 ta, 2-shaklda 3 ta, 3-shaklda 6 ta, 4-shaklda 10 ta. 7-shaklda nechta tanga bo'ladi?", 'Монеты выкладывают треугольником: в 1-й фигуре 1 монета, во 2-й — 3, в 3-й — 6, в 4-й — 10. Сколько монет будет в 7-й фигуре?'],
      [[['28', '28']], [['21', '21'], ["Bu 6-shakl: bitta qadam kam.", 'Это 6-я фигура: на шаг меньше.']], [['49', '49'], ["7² — kvadrat sonlar qatori bilan adashtirilgan.", '7² — спутано с рядом квадратов.']], [['16', '16'], ["Ayirma doim 3 deb olingan: 10 + 3 + 3.", 'Разность принята постоянной 3: 10 + 3 + 3.']]],
      'A', ["Har bir yangi shaklga yangi qator qo'shiladi: n-shaklda 1 + 2 + ... + n = n(n + 1) : 2; 7 · 8 : 2 = 28.", 'Каждая новая фигура получает новый ряд: в n-й фигуре 1 + 2 + ... + n = n(n + 1) : 2; 7 · 8 : 2 = 28.']),
    cq('a-m6-sq-c5', '2.3.8', { ...M(SQ, SQ_SRC), d: 1 }, ['Qaysi ketma-ketlik arifmetik progressiya?', 'Какая последовательность — арифметическая прогрессия?'],
      [[['5, 8, 11, 14', '5, 8, 11, 14']], [['2, 4, 8, 16', '2, 4, 8, 16'], ["Ayirmalar 2, 4, 8 — bu geometrik.", 'Разности 2, 4, 8 — это геометрическая.']], [['1, 4, 9, 16', '1, 4, 9, 16'], ["Ayirmalar 3, 5, 7 — bir xil emas.", 'Разности 3, 5, 7 — не одинаковы.']], [['3, 3, 6, 9', '3, 3, 6, 9'], ["Ayirmalar 0, 3, 3 — bir xil emas.", 'Разности 0, 3, 3 — не одинаковы.']]],
      'A', ["Ayirmalar 3, 3, 3 — bir xil, d = 3.", 'Разности 3, 3, 3 — одинаковы, d = 3.']),
    oq('a-m6-sq-c6', '2.3.8', { ...M(SQ, SQ_SRC), d: 3, steps: [['aₙ = 100 − 7(n − 1).', 'aₙ = 100 − 7(n − 1).'], ['a₁₅ = 2, a₁₆ = −5 → 16.', 'a₁₅ = 2, a₁₆ = −5 → 16.']] },
      ["100, 93, 86, ... ketma-ketlikning nechanchi hadi birinchi bo'lib manfiy bo'ladi? (son)", 'Какой по номеру член последовательности 100, 93, 86, ... первым станет отрицательным? (число)'], '16',
      ["d = −7: a₁₅ = 100 − 7 · 14 = 2, a₁₆ = 100 − 7 · 15 = −5; birinchi manfiy — 16-had.", 'd = −7: a₁₅ = 100 − 7 · 14 = 2, a₁₆ = 100 − 7 · 15 = −5; первый отрицательный — 16-й.'], {}, 16),
  ],
});

export const MATH6_LESSONS = [MATH_COUNTING_ROMAN, MATH_MENTAL_STRATEGIES, MATH_LINES_CIRCLE, MATH_NETS_SURFACE, MATH_VENN_KNIGHTS, MATH_TREES_GRAPHS, MATH_TABLE_BACKWARD, MATH_PIGEONHOLE_WEIGHING, MATH_SEQUENCES];
