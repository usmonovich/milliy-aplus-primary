// Section 3 — Pedagogical mastery, mock variant 3. Original items (not official
// questions), one per official code. Shared bilingual content.
import { mc } from './build';
import type { Question } from '../../core/types';

const E = { lang: 'both' as const, pool: 'exam' as const };

export const BANK_S3_V3: Question[] = [
  mc('s3-v3-311', '3.1.1', { ...E, d: 2, src: ['spec2026', 'kasbstandart'] },
    ["Qaysi dars maqsadi kuzatiladigan va o'lchanadigan natijani ifodalaydi?", 'Какая цель урока выражает наблюдаемый и измеримый результат?'],
    [
      ["O'quvchilar ertak janrini tushunadi.", 'Ученики поймут жанр сказки.'],
      ["O'quvchilar ertakni yaxshi ko'rib qoladi.", 'Ученики полюбят сказку.'],
      ["Dars oxirida o'quvchilar ikki ertakni qahramonlari va yakuni bo'yicha jadvalda solishtiradi (kamida 2 o'xshashlik va 2 farq).", 'К концу урока ученики сравнивают две сказки по героям и концовке в таблице (не менее 2 сходств и 2 различий).'],
      ["O'qituvchi ertak haqida so'zlab beradi.", 'Учитель расскажет о сказке.'],
    ], 'C',
    ["Maqsad o'quvchi faoliyati orqali, kuzatiladigan fe'l («solishtiradi») va mezon (2 o'xshashlik, 2 farq) bilan yoziladi. «Tushunadi», «yaxshi ko'radi» — kuzatib bo'lmaydi; D — o'qituvchi harakati, natija emas.",
     'Цель формулируется через действие ученика, наблюдаемым глаголом («сравнивают») и с критерием (2 сходства, 2 различия). «Поймут», «полюбят» наблюдать нельзя; D — действие учителя, а не результат.']),

  mc('s3-v3-312', '3.1.2', { ...E, src: ['spec2026', 'ibragimov'] },
    ["45 daqiqalik mustahkamlash darsi uchun vaqtning qaysi taqsimoti eng muvozanatli?", 'Какое распределение времени наиболее сбалансировано для 45-минутного урока закрепления?'],
    [
      ["Takrorlash 5, qayta aloqa bilan mashq 28, mustaqil ish va o'z-o'zini tekshirish 8, yakun 4 daqiqa.", 'Повторение 5, практика с обратной связью 28, самостоятельная работа с самопроверкой 8, итог 4 минуты.'],
      ["Tashkiliy qism 3, uy vazifasini tekshirish 25, mashq 12, yakun 5 daqiqa.", 'Оргмомент 3, проверка домашнего задания 25, практика 12, итог 5 минут.'],
      ["Yangi mavzuni tushuntirish 30, mashq 10, yakun 5 daqiqa.", 'Объяснение новой темы 30, практика 10, итог 5 минут.'],
      ["O'yinlar 40, yakun 5 daqiqa.", 'Игры 40, итог 5 минут.'],
    ], 'A',
    ["Mustahkamlash darsining asosiy vaqti o'quvchilarning faol mashqi va qayta aloqaga ajratiladi, oxirida natijani tekshirish uchun mustaqil ish bo'ladi. B da uy vazifasi vaqtni «yeb qo'yadi», C — yangi bilim darsi tuzilmasi, D da maqsadli mashq yo'q.",
     'Основное время урока закрепления отводится активной практике учеников с обратной связью, в конце — самостоятельная работа для проверки результата. В B проверка домашнего задания «съедает» время, C — структура урока нового материала, в D нет целевой практики.']),

  mc('s3-v3-313', '3.1.3', { ...E, d: 2, src: ['spec2026', 'mavlonova'] },
    ["O'qituvchi o'quvchilar topshiriqni nima sababdan bajarayotganini kuzatmoqda. Qaysi holatda harakat birinchi navbatda tashqi rag'bat bilan bog'liq?", 'Учитель наблюдает, почему ученики берутся за задания. В каком случае действие ученика вызвано прежде всего внешним стимулом?'],
    [
      ["O'quvchi qiziqqani uchun dinozavrlar haqida kitob o'qiydi.", 'Ученик читает книгу о динозаврах, потому что ему интересно.'],
      ["O'quvchi masalani yechib, o'zi «Uddaladim!» deb quvonadi.", 'Ученик решил задачу и сам радуется: «Получилось!»'],
      ["O'quvchi yangi so'zlarni bilishni xohlagani uchun lug'atni varaqlaydi.", 'Ученик листает словарь, потому что хочет узнать новые слова.'],
      ["O'quvchi barcha misollarni faqat stiker olish uchun yechadi.", 'Ученик решает все примеры только ради наклейки.'],
    ], 'D',
    ["Tashqi motivatsiya — faoliyatning o'zidan emas, tashqi rag'batdan (mukofot, baho, jazo) kelib chiqadi. Qolgan holatlarda harakat qiziqish va muvaffaqiyat hissidan kelib chiqadi — ichki motivatsiya. Tashqi rag'batlarni ichki qiziqishning o'rnini bosmaydigan qilib ishlatish kerak.",
     'Внешняя мотивация идёт не от самой деятельности, а от внешнего стимула (награды, отметки, наказания). В остальных случаях действие вызвано интересом и чувством успеха — внутренняя мотивация. Внешние стимулы используют так, чтобы они не подменяли интерес.']),

  mc('s3-v3-314', '3.1.4', { ...E, src: ['inklyuziv2020', 'inklyuziv2022'] },
    ["3-sinfda eshitish apparati bilan yuradigan o'quvchi bor. Qaysi harakat uning ta'limga to'liq qo'shilishiga ko'proq yordam beradi?", 'В 3 классе учится ученик со слуховым аппаратом. Какое действие учителя больше всего помогает его полноценному включению в урок?'],
    [
      ["Juda baland ovozda, baqirib gapirish.", 'Говорить очень громко, почти кричать.'],
      ["Gapirganda sinfga yuzlanib, og'zini yopmasdan, aniq gapirish, muhim ma'lumotni doskada yozma takrorlash va o'quvchini o'qituvchi yuzi ko'rinadigan joyga o'tqazish.", 'Говорить лицом к классу, не закрывая рот, чётко; дублировать важное письменно на доске и посадить ученика так, чтобы он видел лицо учителя.'],
      ["Uni og'zaki topshiriqlardan butunlay ozod qilish.", 'Полностью освободить его от устных заданий.'],
      ["Doskaga yozayotganda tushuntirishni davom ettirish.", 'Продолжать объяснять, стоя спиной к классу у доски.'],
    ], 'B',
    ["Eshitish qobiliyati past bola lablarni o'qish va ko'rish orqali qo'llab-quvvatlanadi, shuning uchun yuz ko'rinib turishi va yozma takror muhim. Baqirish tovushni buzadi, butunlay ozod qilish esa ta'limdan chetlatadi.",
     'Слабослышащему ребёнку помогают чтение с губ и зрительные опоры, поэтому важны видимое лицо учителя и письменный дубль. Крик искажает звук, а полное освобождение исключает ребёнка из обучения.']),

  mc('s3-v3-315', '3.1.5', { ...E, d: 2, src: ['kasbstandart'] },
    ["Kasbiy rivojlanish uchun o'qituvchi portfoliosi nima uchun kerak?", 'Для чего нужно портфолио учителя в целях профессионального развития?'],
    [
      ["Faqat sertifikat va diplomlarni saqlash uchun.", 'Только для хранения сертификатов и дипломов.'],
      ["Rahbariyatga hisobot berish uchun yilda bir marta to'ldirish.", 'Чтобы раз в год заполнить для отчёта администрации.'],
      ["Amaliyot dalillari (dars ishlanmalari, o'quvchi ishlari, kuzatuv natijalari) va ular bo'yicha refleksiyani yig'ib, o'sishni rejalashtirish uchun.", 'Чтобы собирать свидетельства практики (разработки уроков, работы учеников, результаты наблюдений) и рефлексию по ним и планировать рост.'],
      ["Boshqa o'qituvchilarning ishlanmalarini nusxalash uchun.", 'Чтобы копировать разработки других учителей.'],
    ], 'C',
    ["Portfolio dalil va refleksiya vositasi: o'qituvchi nima ishlaganini, o'quvchilarga ta'sirini va keyingi qadamni ko'radi. Faqat hujjatlar to'plami yoki rasmiy hisobot o'sishga xizmat qilmaydi.",
     'Портфолио — инструмент доказательств и рефлексии: учитель видит, что сработало, как это повлияло на учеников и каков следующий шаг. Простая папка документов или формальный отчёт росту не служат.']),

  mc('s3-v3-321', '3.2.1', { ...E, src: ['goziyev', 'nishanova'] },
    ["Psixologiyada kichik maktab yoshi (taxminan 7–10 yosh) uchun qaysi faoliyat yetakchi hisoblanadi va bu o'qituvchi uchun nimani anglatadi?", 'Какая деятельность в психологии считается ведущей для младшего школьного возраста (примерно 7–10 лет) и что это значит для учителя?'],
    [
      ["O'yin; darsni faqat o'yinlardan tuzish kerak.", 'Игра; урок нужно строить только из игр.'],
      ["Tengdoshlar bilan intim-shaxsiy muloqot.", 'Интимно-личностное общение со сверстниками.'],
      ["Mehnat faoliyati; asosiy e'tibor kasbga yo'naltirishga qaratiladi.", 'Трудовая деятельность; главное — профориентация.'],
      ["O'quv faoliyati; o'quvchilarni o'quv vazifasini qabul qilish, harakatni rejalashtirish va natijani tekshirishga o'rgatish kerak.", 'Учебная деятельность; учеников нужно учить принимать учебную задачу, планировать действия и проверять результат.'],
    ], 'D',
    ["Rivojlanish psixologiyasida (D. B. Elkonin davriylashtirishi) kichik maktab yoshida yetakchi faoliyat — o'quv faoliyati. O'yin muhim bo'lib qoladi, lekin yetakchi emas; tengdoshlar bilan intim muloqot — o'smirlik yoshiga xos.",
     'В возрастной психологии (периодизация Д. Б. Эльконина) ведущая деятельность младшего школьника — учебная. Игра остаётся важной, но не ведущей; интимно-личностное общение со сверстниками характерно для подросткового возраста.']),

  mc('s3-v3-322', '3.2.2', { ...E, src: ['goziyev'] },
    ["1-sinf o'quvchisi muhim qoidani emas, darsdagi yorqin va qiziqarli narsani yaxshi eslab qoladi. Bu xotiraning qaysi xususiyati va o'qituvchi nima qilishi kerak?", 'Первоклассник лучше запоминает не важное правило, а яркое и интересное на уроке. Какая это особенность памяти и что делать учителю?'],
    [
      ["Ixtiyorsiz xotira ustun; muhim narsani yorqin tayanch bilan bog'lash va asta-sekin eslab qolish usullarini (guruhlash, reja, tayanch rasm) o'rgatish.", 'Преобладает непроизвольная память; связывать важное с яркой опорой и постепенно учить приёмам запоминания (группировка, план, опорный рисунок).'],
      ["Ixtiyoriy xotira ustun; qoidani ko'p marta takrorlatish kifoya.", 'Преобладает произвольная память; достаточно много раз повторять правило.'],
      ["Bu diqqat buzilishi; mutaxassisga yuborish kerak.", 'Это нарушение внимания; нужно направить к специалисту.'],
      ["Xotira bu yoshda rivojlanmaydi.", 'Память в этом возрасте не развивается.'],
    ], 'A',
    ["Kichik maktab yoshida ixtiyorsiz xotira hali kuchli, ixtiyoriy xotira esa shakllanib boradi. O'qituvchi muhim mazmunni qiziqarli tayanchga bog'laydi va eslab qolishning ongli usullarini o'rgatadi; bu yoshga xos normal hodisa, buzilish emas.",
     'В младшем школьном возрасте непроизвольная память ещё сильна, а произвольная только формируется. Учитель связывает важное содержание с интересной опорой и учит осознанным приёмам запоминания; это возрастная норма, а не нарушение.']),

  mc('s3-v3-323', '3.2.3', { ...E, src: ['goziyev', 'nishanova'] },
    ["Oktabrda 1-sinf o'quvchisi darsda yaxshi o'qiydi, lekin tanaffuslarda doim yolg'iz turadi va bolalar bilan o'ynamaydi. Moslashuvning qaysi jihati qiyinlashgan va nima qilish kerak?", 'В октябре первоклассник хорошо учится на уроках, но на переменах всегда стоит один и не играет с детьми. Какая сторона адаптации затруднена и что делать?'],
    [
      ["O'quv moslashuvi; qo'shimcha topshiriqlar berish.", 'Учебная адаптация; дать дополнительные задания.'],
      ["Fiziologik moslashuv; uni darsdan ozod qilish.", 'Физиологическая адаптация; освободить от уроков.'],
      ["Ijtimoiy-psixologik moslashuv; juftlikda ishlash, sherik bilan topshiriq va tanaffusdagi tashkil etilgan o'yinlar orqali tengdoshlar bilan aloqani qo'llab-quvvatlash, ota-ona bilan suhbatlashish.", 'Социально-психологическая адаптация; поддержать контакты со сверстниками через работу в парах, поручения с партнёром и организованные игры на переменах, поговорить с родителями.'],
      ["Hech narsa qilmaslik — o'qishi yaxshi bo'lsa, muammo yo'q.", 'Ничего не делать — раз учится хорошо, проблемы нет.'],
    ], 'C',
    ["Moslashuv o'quv, ijtimoiy-psixologik va fiziologik jihatlarga ega. Bu yerda o'qish yaxshi, lekin tengdoshlar bilan aloqa yo'q — ijtimoiy jihat. Yumshoq tuzilgan hamkorlik vaziyatlari va oila bilan hamkorlik yordam beradi; e'tiborsiz qoldirish muammoni chuqurlashtirishi mumkin.",
     'Адаптация имеет учебную, социально-психологическую и физиологическую стороны. Здесь учёба в порядке, но нет контакта со сверстниками — социальная сторона. Помогают мягко организованные ситуации сотрудничества и работа с семьёй; игнорирование может усугубить трудность.']),

  mc('s3-v3-324', '3.2.4', { ...E, src: ['spec2026', 'mavlonova'] },
    ["2-sinfda his-tuyg'ularni tanib olish ko'nikmasini qaysi mashq rivojlantiradi?", 'Какое упражнение во 2 классе развивает умение распознавать эмоции?'],
    [
      ["«Hissiyotlar termometri»: o'quvchilar ertak qahramonining his-tuyg'usini nomlaydi, uni matndagi so'zlar va rasm(yuz ifodasi)dagi belgilar bilan isbotlaydi.", '«Термометр чувств»: ученики называют чувство героя сказки и доказывают его словами из текста и признаками на картинке (выражение лица).'],
      ["«Yig'lamang!» qoidasini doskaga yozib qo'yish.", 'Написать на доске правило «Не плакать!».'],
      ["Faqat matematika masalalari yechish.", 'Решать только математические задачи.'],
      ["His-tuyg'ular haqida gapirishni taqiqlash.", 'Запретить говорить о чувствах.'],
    ], 'A',
    ["Ijtimoiy-emotsional ta'limning birinchi qadami — o'z va boshqalarning his-tuyg'ularini tanib, nomlash. Qahramon misolida xavfsiz mashq qilinadi, dalil izlash esa o'qishni tushunish bilan bog'lanadi.",
     'Первый шаг социально-эмоционального обучения — распознать и назвать свои и чужие чувства. На примере героя это безопасно тренируется, а поиск доказательств связывает упражнение с пониманием текста.']),

  mc('s3-v3-325', '3.2.5', { ...E, src: ['goziyev'] },
    ["Bilimli, lekin kamgap o'quvchi umumiy muhokamada doim jim turadi. Qaysi yondashuv to'g'ri?", 'Ученик, хорошо знающий материал, но замкнутый, всегда молчит в общей дискуссии. Какой подход верен?'],
    [
      ["Uni sinf oldida majburan gapirtirish.", 'Заставлять его отвечать перед всем классом.'],
      ["«O'ylan — juftlikda muhokama qil — sinfga ayt» usulini qo'llash, javob uchun o'ylash vaqti berish va yozma javob variantini taklif qilish.", 'Применить приём «подумай — обсуди в паре — поделись с классом», давать время на обдумывание и вариант письменного ответа.'],
      ["Unga e'tibor bermaslik.", 'Не обращать на него внимания.'],
      ["Pastroq baho qo'yish.", 'Снижать отметку.'],
    ], 'B',
    ["Individual xususiyatlarni hisobga olish — o'quvchiga bilimini ko'rsatishning qulay yo'lini berish. Juftlikdagi muhokama va o'ylash vaqti xavotirni kamaytiradi, keyin umumiy muhokamaga qo'shilishni osonlashtiradi. Majburlash va bahoni pasaytirish faollikni yanada kamaytiradi.",
     'Учёт индивидуальных особенностей — дать ученику удобный путь показать знания. Обсуждение в паре и время на обдумывание снижают тревогу и облегчают выход в общую дискуссию. Принуждение и снижение отметки уменьшают активность ещё сильнее.']),

  mc('s3-v3-331', '3.3.1', { ...E, d: 2, src: ['spec2026', 'ibragimov'] },
    ["4K modelida ijodkorlikni (kreativlikni) qaysi topshiriq eng ko'p rivojlantiradi?", 'Какое задание больше всего развивает креативность по модели 4К?'],
    [
      ["Darslikdagi qoidani so'zma-so'z ko'chirish.", 'Дословно переписать правило из учебника.'],
      ["Bitta to'g'ri javobli testni yechish.", 'Решить тест с одним правильным ответом.'],
      ["O'qituvchi namunasini aynan takrorlash.", 'Точно повторить образец учителя.'],
      ["«Sinfdagi plastik shishalardan qanday foydalanish mumkin?» — kamida uchta turli g'oya o'ylab topish va eng yaxshisini asoslash.", '«Как можно использовать пластиковые бутылки в классе?» — придумать не менее трёх разных идей и обосновать лучшую.'],
    ], 'D',
    ["Ijodkorlik ochiq vazifada, bir nechta turli yechim izlashda va ularni baholashda rivojlanadi. Ko'chirish, bitta javobli test va namunani takrorlash reproduktiv faoliyat.",
     'Креативность развивается в открытой задаче, при поиске нескольких разных решений и их оценке. Переписывание, тест с одним ответом и повтор образца — репродуктивная деятельность.']),

  mc('s3-v3-332', '3.3.2', { ...E, src: ['spec2026', 'mavlonova'] },
    ["3-sinf o'quvchilari «Uyimizdagi suv» loyihasini qildi, ammo barcha stendlar internetdan ko'chirilgan matnlardan iborat. Tashkil etishda nima e'tibordan chetda qolgan?", 'Третьеклассники сделали проект «Вода в нашем доме», но все стенды — переписанные из интернета тексты. Что упущено при организации?'],
    [
      ["Stendlar dizayni.", 'Оформление стендов.'],
      ["Ko'proq manba berish.", 'Дать больше источников.'],
      ["Yo'naltiruvchi savol va o'quvchilarning o'z tadqiqoti (masalan, uyda bir kunlik suv sarfini o'lchash va solishtirish).", 'Ведущий вопрос и собственное исследование учеников (например, измерить и сравнить суточный расход воды дома).'],
      ["Loyiha muddatini qisqartirish.", 'Сократить сроки проекта.'],
    ], 'C',
    ["Loyihaviy ta'limda o'quvchilar haqiqiy savolga o'zlari ma'lumot to'plab, tahlil qilib javob topadi va mahsulot yaratadi. Savol va tadqiqot bo'lmasa, loyiha referatga aylanadi.",
     'В проектном обучении ученики отвечают на реальный вопрос, сами собирая и анализируя данные, и создают продукт. Без вопроса и исследования проект превращается в реферат.']),

  mc('s3-v3-333', '3.3.3', { ...E, d: 1, src: ['spec2026'] },
    ["Boshlang'ich sinf o'quvchilariga internetdagi xavfsizlik bo'yicha birinchi navbatda qaysi qoidani o'rgatish kerak?", 'Какое правило безопасности в интернете нужно объяснить младшим школьникам в первую очередь?'],
    [
      ["Internetdan umuman foydalanmaslik.", 'Вообще не пользоваться интернетом.'],
      ["Notanish odamlarga shaxsiy ma'lumotlarni (manzil, telefon, parol, maktab) bermaslik va g'alati xabar kelsa, kattalarga aytish.", 'Не сообщать незнакомым личные данные (адрес, телефон, пароль, школу) и рассказывать взрослым о странных сообщениях.'],
      ["Faqat qiziqarli videolarni ko'rish.", 'Смотреть только интересные видео.'],
      ["Parolni do'stlar bilan bo'lishish.", 'Делиться паролем с друзьями.'],
    ], 'B',
    ["Raqamli gigiyenaning asosiy qoidasi — shaxsiy ma'lumotni himoya qilish va muammo bo'lsa, ishonchli kattalarga murojaat qilish. Taqiqlash ko'nikma bermaydi, parolni bo'lishish xavfli.",
     'Базовое правило цифровой гигиены — защищать личные данные и обращаться к доверенному взрослому при проблеме. Запрет навыка не формирует, делиться паролем опасно.']),

  mc('s3-v3-334', '3.3.4', { ...E, src: ['spec2026', 'gafforova'] },
    ["Qaysi misol jarayon bo'yicha differensiatsiyaga mos keladi?", 'Какой пример соответствует дифференциации по процессу?'],
    [
      ["Maqsad umumiy, lekin bir guruh namunaviy yechim va tayanch jadval bilan, boshqasi mustaqil, uchinchisi o'qituvchi bilan kichik guruhda ishlaydi.", 'Цель общая, но одна группа работает с образцом решения и опорной таблицей, другая — самостоятельно, третья — с учителем в малой группе.'],
      ["Hammaga bir xil topshiriq va bir xil vaqt beriladi.", 'Всем даётся одно задание и одинаковое время.'],
      ["Kuchsiz o'quvchilarga maqsadni pasaytirish va boshqa mavzu berish.", 'Слабым ученикам снизить цель и дать другую тему.'],
      ["O'quvchilarni doimiy «kuchli» va «kuchsiz» sinflarga ajratish.", 'Постоянно разделить учеников на «сильный» и «слабый» классы.'],
    ], 'A',
    ["Jarayon bo'yicha differensiatsiyada maqsad hamma uchun bir, farq — qo'llab-quvvatlash darajasi va ishlash usulida. Maqsadni pasaytirish va doimiy ajratish o'quvchilar imkoniyatini cheklaydi.",
     'При дифференциации по процессу цель у всех одна, различается степень поддержки и способ работы. Снижение цели и постоянное разделение ограничивают возможности учеников.']),

  mc('s3-v3-335', '3.3.5', { ...E, src: ['spec2026', 'kasbstandart'] },
    ["Kuzatuvchi dars tahlilida yozdi: «Mashq bosqichida 25 o'quvchidan 18 tasi masalani mustaqil yechdi, 7 tasi bir xil xato qildi (birlikni almashtirmagan)». Bu yozuv nima uchun qimmatli?", 'Наблюдатель записал в анализе урока: «На этапе практики 18 из 25 учеников решили задачу самостоятельно, 7 сделали одну и ту же ошибку (не перевели единицы)». Чем ценна эта запись?'],
    [
      ["U o'qituvchining nutqini baholaydi.", 'Она оценивает речь учителя.'],
      ["U dars ishlanmasining hajmini baholaydi.", 'Она оценивает объём конспекта.'],
      ["U intizomni baholaydi.", 'Она оценивает дисциплину.'],
      ["U o'quvchilarning o'zlashtirishi haqida aniq dalil beradi va keyingi qadamni (7 o'quvchi bilan birliklarni almashtirishni qayta ishlash) belgilashga imkon beradi.", 'Она даёт конкретное свидетельство об усвоении учениками и позволяет определить следующий шаг (повторно отработать перевод единиц с 7 учениками).'],
    ], 'D',
    ["Samaradorlik tahlilining markazida — o'quvchilar nima o'rgangani va buning dalili. Raqamlar va tipik xato tavsifi umumiy taassurotdan («yaxshi o'tdi») ko'ra foydali, chunki ular aniq tuzatish harakatiga olib keladi.",
     'В центре анализа эффективности — чему научились ученики и какие этому есть доказательства. Числа и описание типичной ошибки полезнее общего впечатления («урок прошёл хорошо»), потому что ведут к конкретному корректирующему действию.']),

  mc('s3-v3-341', '3.4.1', { ...E, src: ['spec2026', 'gafforova'] },
    ["Chiqish chiptasi ko'rsatdi: 26 o'quvchidan 5 tasi topshiriqni bajara olmadi. Keyingi darsni qanday rejalashtirish to'g'ri?", 'Выходной билет показал: 5 из 26 учеников не справились с заданием. Как правильнее спланировать следующий урок?'],
    [
      ["Butun mavzuni hamma uchun boshidan tushuntirish.", 'Объяснить всю тему заново для всех.'],
      ["Natijaga e'tibor bermay, rejadagi keyingi mavzuga o'tish.", 'Не обращая внимания на результат, перейти к следующей теме по плану.'],
      ["5 o'quvchi bilan qisqa kichik guruh ishi (boshqa usul va model bilan), qolganlarga — mavzuni chuqurlashtiruvchi topshiriq.", 'Короткая работа малой группы с этими пятью (другим способом и на модели), остальным — задание на углубление темы.'],
      ["5 o'quvchiga qo'shimcha uy vazifasi berish.", 'Дать этим пятерым дополнительное домашнее задание.'],
    ], 'C',
    ["Dinamik rejalashtirish — dalilga qarab rejani o'zgartirish: kim nimaga muhtoj bo'lsa, o'shani oladi. Hammaga qayta tushuntirish 21 o'quvchi vaqtini oladi; e'tiborsiz o'tish 5 o'quvchida bo'shliqni qoldiradi.",
     'Динамическое планирование — изменение плана по данным: каждый получает то, что ему нужно. Повторное объяснение для всех тратит время 21 ученика; игнорирование оставляет пробел у пятерых.']),

  mc('s3-v3-342', '3.4.2', { ...E, src: ['spec2026'] },
    ["STEAM topshirig'ini oddiy fanlararo integratsiyadan nima ajratib turadi?", 'Что отличает STEAM-задание от обычной межпредметной интеграции?'],
    [
      ["Haqiqiy muammoni hal qilish uchun mahsulot (prototip) yaratish, uni sinash va takomillashtirish (muhandislik sikli).", 'Решение реальной проблемы с созданием продукта (прототипа), его испытанием и улучшением (инженерный цикл).'],
      ["Darsda ikki fan nomi aytilishi.", 'На уроке упоминаются два предмета.'],
      ["Faqat kompyuterdan foydalanish.", 'Только использование компьютера.'],
      ["Rasm chizish bilan yakunlash.", 'Завершение урока рисунком.'],
    ], 'A',
    ["STEAMda fan, texnologiya, muhandislik, san'at va matematika bitta amaliy muammo atrofida birlashadi: o'quvchilar loyihalaydi, yasaydi, sinaydi va yaxshilaydi. Fan nomlarini aytish yoki texnika ishlatishning o'zi STEAM emas.",
     'В STEAM естествознание, технологии, инженерия, искусство и математика объединяются вокруг одной практической задачи: ученики проектируют, строят, испытывают и улучшают. Упоминание предметов или использование техники само по себе не STEAM.']),

  mc('s3-v3-343', '3.4.3', { ...E, src: ['spec2026', 'kasbstandart'] },
    ["Dars boshida proyektor buzildi, tushuntirish esa slaydlarga qurilgan edi. Qaysi harakat eng to'g'ri?", 'В начале урока сломался проектор, а объяснение было построено на слайдах. Какое действие наиболее верно?'],
    [
      ["Darsni bekor qilib, o'quvchilarga mustaqil o'qishni topshirish.", 'Отменить урок и велеть ученикам читать самостоятельно.'],
      ["Maqsadni saqlagan holda doska, darslik va tarqatma materiallarga o'tish; asosiy chizmani doskaga chizish.", 'Сохранив цель, перейти на доску, учебник и раздаточный материал; основную схему нарисовать на доске.'],
      ["Proyektorni tuzatishga 20 daqiqa sarflash.", 'Потратить 20 минут на починку проектора.'],
      ["Darsni boshqa kunga ko'chirish.", 'Перенести урок на другой день.'],
    ], 'B',
    ["Kutilmagan muammoda maqsad o'zgarmaydi, vosita almashtiriladi. Tayyor zaxira reja (doska, darslik) dars vaqtini saqlaydi; texnikani tuzatishga uzoq vaqt sarflash dars maqsadiga xizmat qilmaydi.",
     'При неожиданной проблеме цель не меняется, меняется средство. Запасной вариант (доска, учебник) сохраняет время урока; долгая починка техники цели урока не служит.']),

  mc('s3-v3-344', '3.4.4', { ...E, src: ['spec2026'] },
    ["Uzoq tushuntirish paytida o'quvchilar chalg'iy boshladi. O'qituvchi darhol nima qilishi kerak?", 'Во время долгого объяснения ученики начали отвлекаться. Что учителю сделать сразу?'],
    [
      ["Hammaga «2» baho qo'yish.", 'Поставить всем «2».'],
      ["Ovozni balandlatib, tushuntirishni davom ettirish.", 'Повысить голос и продолжать объяснение.'],
      ["Chalg'iganlarni sinfdan chiqarish.", 'Выставить отвлекающихся из класса.'],
      ["Tushuntirishni to'xtatib, 1–2 daqiqalik faol vazifa berish (juftlikda bitta misol yechib, javobni kartochkada ko'rsatish).", 'Прервать объяснение и дать активное задание на 1–2 минуты (решить в паре один пример и показать ответ на карточке).'],
    ], 'D',
    ["Diqqat pasayganda faoliyat turini almashtirish va har bir o'quvchini faol harakatga jalb qilish samarali. Bu ayni vaqtda tushunishni tekshirish imkonini beradi. Baqirish va jazo diqqatni qaytarmaydi.",
     'При снижении внимания эффективно сменить вид деятельности и включить каждого ученика в активное действие. Одновременно это позволяет проверить понимание. Крик и наказания внимание не возвращают.']),

  mc('s3-v3-345', '3.4.5', { ...E, src: ['spec2026', 'tarbiya2021'] },
    ["Ikki o'quvchi to'p uchun mushtlashdi. Ularni ajratgandan keyin tiklovchi yondashuvga ko'ra o'qituvchi nima qiladi?", 'Двое учеников подрались из-за мяча. Что делает учитель после того, как их разнял, в духе восстановительного подхода?'],
    [
      ["Ikkalasini ham sinf oldida uyaltirish.", 'Пристыдить обоих перед классом.'],
      ["Kim aybdorligini aniqlab, faqat uni jazolash.", 'Выяснить, кто виноват, и наказать только его.'],
      ["Avval har biri bilan alohida, so'ng birga gaplashish: nima bo'ldi, kim qanday zarar ko'rdi, vaziyatni qanday tuzatish mumkin va kelajakda nima qilinadi.", 'Сначала поговорить с каждым отдельно, затем вместе: что случилось, кто как пострадал, как исправить ситуацию и что делать в будущем.'],
      ["Voqeani unutib, darsni davom ettirish.", 'Забыть о случившемся и продолжить урок.'],
    ], 'C',
    ["Tiklovchi yondashuv aybdorni izlash o'rniga zararni va munosabatlarni tiklashga qaratilgan: tomonlar his-tuyg'ulari va oqibatlari haqida gapiradi, birga yechim topadi. Ommaviy uyaltirish nizoni chuqurlashtiradi.",
     'Восстановительный подход направлен не на поиск виноватого, а на восстановление ущерба и отношений: стороны говорят о чувствах и последствиях и вместе ищут решение. Публичное пристыжение углубляет конфликт.']),

  mc('s3-v3-346', '3.4.6', { ...E, d: 2, src: ['kriterial2023'] },
    ["Refleksiyaning qaysi savoli o'rganish uchun eng foydali?", 'Какой вопрос рефлексии наиболее полезен для обучения?'],
    [
      ["Bugun nima qiyin bo'ldi va qiyinchilikni yengishga nima yordam berdi?", 'Что сегодня было трудным и что помогло тебе с этим справиться?'],
      ["Dars yoqdimi?", 'Понравился ли урок?'],
      ["Kayfiyating qanday?", 'Какое у тебя настроение?'],
      ["Uy vazifasi ko'pmi?", 'Много ли задали на дом?'],
    ], 'A',
    ["O'rganishga yo'naltirilgan refleksiya qiyinchilik va uni yengish strategiyasini anglashga undaydi; bu keyingi o'qishda qo'llanadi. «Yoqdimi?», kayfiyat savollari faqat emotsional holatni bildiradi.",
     'Рефлексия, направленная на учение, заставляет осознать трудность и стратегию её преодоления, которую ученик применит дальше. Вопросы «понравилось?» и о настроении отражают только эмоциональное состояние.']),

  mc('s3-v3-347', '3.4.7', { ...E, src: ['spec2026'] },
    ["Darsda yong'in signalizatsiyasi ishladi. O'qituvchining qaysi harakatlari to'g'ri?", 'Во время урока сработала пожарная сигнализация. Какие действия учителя верны?'],
    [
      ["Buyumlarni yig'ishtirib bo'lgach chiqish.", 'Выйти после того, как дети соберут вещи.'],
      ["Liftdan foydalanib tezroq tushish.", 'Быстрее спуститься на лифте.'],
      ["Bolalarni sinfda qoldirib, nima bo'lganini bilish uchun chiqish.", 'Оставить детей в классе и выйти узнать, что случилось.'],
      ["Vahima qilmay, evakuatsiya rejasi bo'yicha bolalarni belgilangan yo'ldan olib chiqish, ro'yxatni olish, yig'ilish joyida sanab chiqish va binoga qaytmaslik.", 'Без паники вывести детей по плану эвакуации назначенным маршрутом, взять список класса, пересчитать на месте сбора и не возвращаться в здание.'],
    ], 'D',
    ["Signal eshitilganda darhol evakuatsiya qilinadi: belgilangan yo'nalish, sokinlik, bolalar sonini yig'ilish joyida tekshirish; liftdan foydalanilmaydi, binoga qaytilmaydi. Buyum yig'ish vaqt yo'qotadi, bolalarni yolg'iz qoldirish xavfli.",
     'По сигналу сразу проводят эвакуацию: назначенный маршрут, спокойствие, пересчёт детей на месте сбора; лифтом не пользуются, в здание не возвращаются. Сбор вещей теряет время, оставлять детей одних опасно.']),

  mc('s3-v3-351', '3.5.1', { ...E, src: ['spec2026', 'tarbiya2021'] },
    ["O'quvchilar sinf qoidalariga rioya qilishi uchun ularni qanday joriy qilish kerak?", 'Как ввести правила класса, чтобы ученики их соблюдали?'],
    [
      ["O'qituvchi 20 ta qoidani yozib, devorga ilib qo'yadi.", 'Учитель пишет 20 правил и вешает их на стену.'],
      ["Bolalar bilan birga 4–5 ta qisqa, ijobiy shakldagi («Gapirganni tinglaymiz») qoidani ishlab chiqish, rasm bilan ko'rsatish va muntazam eslatib turish.", 'Вместе с детьми выработать 4–5 коротких правил в позитивной форме («Слушаем говорящего»), показать их картинками и регулярно к ним возвращаться.'],
      ["Faqat taqiqlar ro'yxatini e'lon qilish.", 'Объявить только список запретов.'],
      ["Qoidalarsiz ishlash.", 'Работать без правил.'],
    ], 'B',
    ["Birgalikda ishlab chiqilgan, kam sonli va ijobiy shakldagi qoidalarni bolalar yaxshiroq tushunadi va o'ziniki deb qabul qiladi. Ko'p sonli yoki faqat taqiqlovchi qoidalar eslab qolinmaydi.",
     'Правила, выработанные вместе, немногочисленные и в позитивной форме, дети лучше понимают и принимают как свои. Длинный список или одни запреты не запоминаются.']),

  mc('s3-v3-352', '3.5.2', { ...E, src: ['spec2026', 'tarbiya2021'] },
    ["Ota-onalar majlisini foydali qilish uchun nima muhim?", 'Что важно, чтобы родительское собрание было полезным?'],
    [
      ["Har bir o'quvchining baholarini barcha ota-onalar oldida o'qib berish.", 'Зачитать отметки каждого ученика перед всеми родителями.'],
      ["Faqat moliyaviy masalalarni muhokama qilish.", 'Обсуждать только финансовые вопросы.'],
      ["Sinf yutuqlari va keyingi maqsadlar haqida aniq ma'lumot, uyda yordam berish bo'yicha amaliy maslahatlar; alohida bola haqidagi masalalarni yakka suhbatda muhokama qilish.", 'Конкретная информация об успехах класса и следующих целях, практические советы, как помогать дома; вопросы об отдельном ребёнке — в индивидуальной беседе.'],
      ["Ota-onalarni bolalarning xatti-harakati uchun ayblash.", 'Обвинять родителей в поведении детей.'],
    ], 'C',
    ["Hamkorlik ishonch va konfidensiallikka tayanadi: umumiy majlisda — umumiy ma'lumot va amaliy tavsiyalar, shaxsiy masalalar — yakka tartibda. Ommaviy taqqoslash va ayblash hamkorlikni buzadi.",
     'Сотрудничество строится на доверии и конфиденциальности: на общем собрании — общая информация и практические советы, личные вопросы — индивидуально. Публичное сравнение и обвинения разрушают сотрудничество.']),

  mc('s3-v3-353', '3.5.3', { ...E, d: 2, src: ['tarbiya2021'] },
    ["Kichik maktab yoshidagi bolalarning ma'naviy-axloqiy tarbiyasida nimaga tayanish eng samarali?", 'На что эффективнее всего опираться в духовно-нравственном воспитании младших школьников?'],
    [
      ["Kattalarning shaxsiy namunasi va bolalarni haqiqiy ezgu ishlarga (yordam, g'amxo'rlik) jalb qilishga.", 'На личный пример взрослых и включение детей в реальные добрые дела (помощь, забота).'],
      ["Axloq qoidalarini yod oldirishga.", 'На заучивание правил морали.'],
      ["Jazo va tanbehga.", 'На наказания и выговоры.'],
      ["Faqat suhbat va ma'ruzalarga.", 'Только на беседы и лекции.'],
    ], 'A',
    ["Bu yoshda bolalar namunaga taqlid qiladi va axloqiy tajribani amaliy harakatda egallaydi. So'z va qoidalar faqat tajriba bilan birga ishlaydi; jazo qo'rquvni shakllantiradi, qadriyatni emas.",
     'В этом возрасте дети подражают образцу и усваивают нравственный опыт в практических делах. Слова и правила работают только вместе с опытом; наказание формирует страх, а не ценности.']),

  mc('s3-v3-354', '3.5.4', { ...E, d: 2, src: ['spec2026'] },
    ["To'garak darsdan nimasi bilan farq qiladi?", 'Чем кружок отличается от урока?'],
    [
      ["Majburiy qatnashish va baholash bilan.", 'Обязательным посещением и отметками.'],
      ["Faqat a'lochilar qatnashishi bilan.", 'Тем, что посещают только отличники.'],
      ["Davlat ta'lim dasturini qat'iy takrorlash bilan.", 'Строгим повторением государственной программы.'],
      ["Ixtiyoriylik, qiziqishga asoslanish va amaliy yo'nalganlik bilan.", 'Добровольностью, опорой на интерес и практической направленностью.'],
    ], 'D',
    ["Sinfdan tashqari ishning asosiy tamoyillari — ixtiyoriylik, o'quvchi qiziqishi va amaliy faoliyat. Baholash va majburiylik to'garakni yana bir darsga aylantiradi.",
     'Основные принципы внеклассной работы — добровольность, интерес ученика и практическая деятельность. Отметки и обязательность превращают кружок в ещё один урок.']),

  mc('s3-v3-361', '3.6.1', { ...E, src: ['kriterial2023'] },
    ["Qaysi misol formativ baholashga mos keladi?", 'Какой пример соответствует формативному оцениванию?'],
    [
      ["Chorak oxirida nazorat ishini o'tkazib, natijani jurnalga yozish.", 'Провести контрольную в конце четверти и выставить результат в журнал.'],
      ["Yil oxirida o'quvchilarni reytingga ajratish.", 'В конце года составить рейтинг учеников.'],
      ["Mini-doskalardagi javoblarni ko'rib, xato qilgan qismga darhol boshqa misol bilan qayta tushuntirish.", 'Посмотрев ответы на мини-досках, сразу объяснить ошибавшимся ещё раз на другом примере.'],
      ["Faqat baho qo'yib, izohsiz qaytarish.", 'Поставить отметку и вернуть работу без комментариев.'],
    ], 'C',
    ["Formativ baholashning mohiyati — ma'lumotni o'qitishni darhol o'zgartirish uchun ishlatish. Chorak nazorati va reyting — summativ; izohsiz baho o'quvchiga keyingi qadamni ko'rsatmaydi.",
     'Суть формативного оценивания — использовать данные, чтобы сразу изменить обучение. Четвертная контрольная и рейтинг — суммативные; отметка без комментария не показывает ученику следующий шаг.']),

  mc('s3-v3-362', '3.6.2', { ...E, src: ['kriterial2023'] },
    ["O'qituvchi hikoya yozgan o'quvchiga nimasi yaxshi (mazmun) va nimani yaxshilash kerakligini (imlo) alohida ko'rsatmoqchi. Qaysi rubrika mos?", 'Учитель хочет показать ученику, написавшему рассказ, что у него хорошо (содержание), а что нужно улучшить (орфография). Какая рубрика подходит?'],
    [
      ["Analitik rubrika — har bir mezon (mazmun, tuzilish, imlo) bo'yicha alohida daraja va deskriptor.", 'Аналитическая рубрика — отдельный уровень и дескриптор по каждому критерию (содержание, структура, орфография).'],
      ["Golistik (yaxlit) rubrika — bitta umumiy daraja.", 'Холистическая (целостная) рубрика — один общий уровень.'],
      ["Faqat «o'tdi / o'tmadi» belgisi.", 'Только отметка «зачёт / незачёт».'],
      ["Rubrikasiz, umumiy taassurot bo'yicha baho.", 'Без рубрики, по общему впечатлению.'],
    ], 'A',
    ["Analitik rubrika har bir mezonni alohida baholaydi, shuning uchun kuchli va zaif tomonlar ko'rinadi — bu qayta aloqa uchun qulay. Golistik rubrika tezroq, lekin bitta daraja ichida farqlar yo'qoladi.",
     'Аналитическая рубрика оценивает каждый критерий отдельно, поэтому видны сильные и слабые стороны — это удобно для обратной связи. Холистическая быстрее, но различия теряются в одном общем уровне.']),

  mc('s3-v3-363', '3.6.3', { ...E, src: ['kriterial2023', 'bikbayeva'] },
    ["O'quvchi ustun usulida 27 + 15 = 312 deb yozdi. Diagnostik tahlil nimani ko'rsatadi va tuzatish qanday bo'ladi?", 'Ученик записал столбиком 27 + 15 = 312. Что показывает диагностический анализ ошибки и какой должна быть коррекция?'],
    [
      ["Diqqatsizlik; ko'proq misol yechdirish.", 'Невнимательность; решать больше примеров.'],
      ["Ota-onaga xabar berish bilan cheklanish.", 'Ограничиться сообщением родителям.'],
      ["Qo'shish jadvalini bilmaydi; jadvalni yod oldirish.", 'Не знает таблицы сложения; выучить таблицу.'],
      ["Birliklar yig'indisini (12) to'liq yozib, o'nlikni keyingi xonaga o'tkazmayapti; xona jadvali va cho'plar bilan «10 birlik = 1 o'nlik» almashtirishni qayta ishlash, so'ng shunday misollar bilan tekshirish.", 'Записывает сумму единиц (12) целиком, не перенося десяток в следующий разряд; заново отработать размен «10 единиц = 1 десяток» на разрядной таблице и палочках, затем проверить на подобных примерах.'],
    ], 'D',
    ["To'g'ri javob 42. Diagnostikada xatoning turini aniqlash muhim: 7 + 5 = 12 to'g'ri hisoblangan, lekin xonadan o'tish tushunilmagan. Tuzatish shu sababga qaratiladi va natija qayta tekshiriladi.",
     'Верный ответ 42. В диагностике важно определить тип ошибки: 7 + 5 = 12 вычислено верно, но переход через разряд не понят. Коррекция направлена именно на эту причину, результат проверяется снова.']),

  mc('s3-v3-364', '3.6.4', { ...E, src: ['kriterial2023'] },
    ["Inshoni tekshirishda subyektivlikni qanday kamaytirish mumkin?", 'Как уменьшить субъективность при проверке сочинений?'],
    [
      ["Faqat o'quvchining avvalgi baholariga tayanish.", 'Ориентироваться на прежние отметки ученика.'],
      ["Mezonlarni oldindan e'lon qilish, ishlarni ism ko'rinmaydigan (kod bilan) tekshirish va bir nechta ishni hamkasb bilan birga baholab solishtirish.", 'Заранее объявить критерии, проверять работы без видимых имён (под кодом) и сверить оценки нескольких работ с коллегой.'],
      ["Chiroyli yozilgan ishlarga yuqoriroq baho qo'yish.", 'Ставить выше отметку аккуратно написанным работам.'],
      ["Tez tekshirish uchun faqat birinchi xatboshini o'qish.", 'Для скорости читать только первый абзац.'],
    ], 'B',
    ["Ob'ektivlik oldindan ma'lum mezonlar, anonim tekshirish (oldingi taassurot ta'sirini kamaytiradi) va hamkasblar bilan moderatsiya orqali oshadi. Oldingi baholar va chiroyli yozuv — tipik subyektiv omillar (galo-effekt).",
     'Объективность повышают заранее известные критерии, анонимная проверка (снижает влияние прежнего впечатления) и модерация с коллегами. Прежние отметки и аккуратный почерк — типичные субъективные факторы (гало-эффект).']),
];
