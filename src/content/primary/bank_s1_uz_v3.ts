// Section 1 (Uzbek exam language) — Ona tili va o'qish savodxonligi metodikasi,
// mock variant 3. Written in Uzbek against the official Uzbek table of the
// specification; not a translation of the Russian items.
import { match, mc, open } from './build';
import type { Question } from '../../core/types';

const U = { lang: 'uz' as const, pool: 'exam' as const };
const S = ['spec2026', 'qosimova2022'];

export const BANK_S1_UZ_V3: Question[] = [
  mc('s1uz-v3-111', '1.1.1', { ...U, d: 1, src: S },
    "Tovush va harf haqidagi qaysi fikr to'g'ri?",
    [
      "Tovushni ko'ramiz va yozamiz, harfni eshitamiz va aytamiz.",
      "Har bir so'zda tovushlar soni harflar soniga doim teng.",
      "Tovush va harf — bir narsa.",
      "Tovushni eshitamiz va aytamiz, harfni ko'ramiz va yozamiz.",
    ], 'D',
    "Tovush — nutqning eng kichik birligi, u eshitiladi va talaffuz qilinadi; harf — tovushning yozuvdagi belgisi, u ko'riladi va yoziladi. Harf birikmalari (sh, ch, ng) bir tovushni ikki belgi bilan ifodalaydi, shuning uchun tovush va harf soni har doim ham teng emas."),

  mc('s1uz-v3-112', '1.1.2', { ...U, d: 2, src: S },
    "Qaysi qatorda faqat jarangli undoshlar berilgan?",
    ['b, d, z, g', 'p, t, k, s', 'b, p, d, t', "s, sh, ch, f"], 'A',
    "Jarangli undoshlar ovoz ishtirokida hosil bo'ladi: b, d, z, g (shuningdek v, j, g'). p, t, k, s, sh, ch, f — jarangsiz. Juftlarni (b–p, d–t, z–s, g–k) kaftni bo'yinga qo'yib, tomoq titrashini sezish orqali farqlash qulay."),

  mc('s1uz-v3-113', '1.1.3', { ...U, d: 2, src: S },
    "«maktabimizda» so'zida nechta bo'g'in bor?",
    ['4', '6', '5', '3'], 'C',
    "O'zbek tilida bo'g'inlar soni unlilar soniga teng: mak-ta-bi-miz-da — 5 ta unli (a, a, i, i, a), 5 ta bo'g'in. Bo'g'inga ajratishda o'quvchi so'zni sekin, qarsak bilan aytib, unlilarni sanaydi."),

  mc('s1uz-v3-114', '1.1.4', { ...U, d: 3, src: ['spec2026', 'imlo'] },
    "Qaysi so'zda tutuq belgisi (') ikki tovushni ajratish vazifasini bajaradi?",
    ["o'quvchi", "san'at", "g'isht", "bog'"], 'B',
    "«San'at» so'zida tutuq belgisi a va a ni ajratib, unlini bo'lib talaffuz qilishni ko'rsatadi. «O'quvchi», «g'isht», «bog'» so'zlarida esa ' belgisi o' va g' harflarining tarkibiy qismi. Bu farqni harflar kassasi va kartochkalar bilan ko'rsatish kerak."),

  mc('s1uz-v3-115', '1.1.5', { ...U, src: ['spec2026', 'qosimova2009'] },
    "O'quvchilar rasmiy nutqda ham so'zlashuv shaklini ishlatadi: «boryapman» o'rniga «borvotman», «kelyapti» o'rniga «kevotti». Qaysi ish to'g'ri?",
    [
      "Adabiy va so'zlashuv shakllarini jadvalda solishtirib, qaysi vaziyatda qaysi shakl o'rinli ekanini ko'rsatish va adabiy shaklni nutqiy vaziyatlarda mashq qildirish.",
      "Sheva va so'zlashuv shakllarini kulgi qilib, taqiqlash.",
      "Hech narsa qilmaslik — bu ham to'g'ri talaffuz.",
      "Faqat yozma ishlarda tuzatish.",
    ], 'A',
    "Orfoepik ish bolaning uy nutqini kamsitmasdan, adabiy me'yorni rasmiy vaziyatlar uchun o'rgatadi. Solishtirish jadvali farqni ko'rinadigan qiladi, rolli vaziyatlar esa me'yorni og'zaki nutqda mustahkamlaydi. Kulgi va taqiq xavotir va jimlikka olib keladi."),

  mc('s1uz-v3-116', '1.1.6', { ...U, d: 1, src: ['spec2026', 'imlo'] },
    "3-sinf o'quvchilari to'rt gap yozdi. O'qituvchi atoqli otlar va gap boshi imlosini tekshirmoqda. Qaysi o'quvchi xatosiz yozgan?",
    [
      "amudaryo — katta daryo.",
      "Mening Do'stim Ali.",
      "kecha Biz Toshkentda edik.",
      "Biz yozda Samarqandga bordik.",
    ], 'D',
    "Gapning birinchi so'zi va atoqli otlar (shahar, daryo, kishi nomlari) bosh harf bilan yoziladi. «Samarqand» — shahar nomi. Boshqa gaplarda gap boshi kichik harf bilan yozilgan yoki turdosh so'z («do'st», «biz») bosh harf bilan yozilgan."),

  mc('s1uz-v3-117', '1.1.7', { ...U, d: 2, src: ['spec2026', 'imlo'] },
    "Diktantda o'quvchilar to'rt so'zni chiziqcha bilan yozdi. Ulardan qaysi biri imlo qoidasiga mos?",
    ['bir-oz', 'har-kim', 'ota-ona', 'hech-narsa'], 'C',
    "Juft so'zlar chiziqcha bilan yoziladi: ota-ona, katta-kichik. «Har kim», «hech narsa» ajratib, «biroz» qo'shib yoziladi. Juft so'zlarni ma'no jihatdan juftlik (ota va ona) orqali tushuntirish xatoni kamaytiradi."),

  mc('s1uz-v3-121', '1.2.1', { ...U, src: S },
    "Ko'p ma'noli so'zlar mavzusida o'qituvchi to'rt gap berdi. «Ko'z» so'zi qaysi gapda asl (ko'rish a'zosi) ma'nosida emas, o'xshatish asosidagi ma'noda kelgan?",
    [
      "Uning ko'zi og'riydi.",
      "Buloqning ko'zi ochildi.",
      "Mushukning ko'zlari yashil.",
      "Ko'zingni yumib, o'ylab ko'r.",
    ], 'B',
    "«Buloqning ko'zi» — suv chiqadigan joy; bu ko'chma ma'no, u «ko'z» bilan shakl o'xshashligiga asoslangan. Qolgan gaplarda — ko'rish a'zosi (to'g'ri ma'no). Ko'p ma'noli so'zlar bilan ishlashda rasm va gapda almashtirish usuli qo'llanadi."),

  mc('s1uz-v3-122', '1.2.2', { ...U, d: 2, src: S },
    "«paxtakor» so'zining tarkibi qaysi qatorda to'g'ri ajratilgan?",
    ['pax + takor', 'paxtako + r', 'paxtak + or', 'paxta + kor'], 'D',
    "O'zak — «paxta», «-kor» — so'z yasovchi qo'shimcha (biror ish bilan shug'ullanuvchi): paxta → paxtakor. So'z tarkibini aniqlashda avval o'zakdosh so'zlar (paxta, paxtazor) tanlanadi, so'ng qo'shimcha ma'nosi aniqlanadi."),

  mc('s1uz-v3-123', '1.2.3', { ...U, d: 2, src: S },
    "«Oq» o'zagidan yasalgan to'rt so'z berilgan. O'quvchi «qanday?» so'rog'iga javob beradigan so'zni topishi kerak. Bu qaysi so'z?",
    ['oq', 'oqardi', 'oqlik', 'oqartirmoq'], 'A',
    "«Oq» — narsaning belgisini bildiradi va «qanday?» so'rog'iga javob beradi — sifat. «Oqlik» — ot (nima?), «oqardi», «oqartirmoq» — fe'l (nima qildi? nima qilmoq?). So'z turkumi o'zakka emas, so'roq, umumiy ma'no va grammatik belgilarga qarab aniqlanadi."),

  mc('s1uz-v3-124', '1.2.4', { ...U, src: S },
    "Qaysi gapda ko'makchi bor?",
    [
      "Men va sen boramiz.",
      "Sen ham kel.",
      "Men sen bilan boraman.",
      "Voy, qanday chiroyli!",
    ], 'C',
    "«Sen bilan boraman» gapida «bilan» — ko'makchi: u «sen» so'zini fe'lga bog'lab, birgalikni bildiradi. «Va» — bog'lovchi, «ham» — yuklama, «voy» — undov so'z. Ko'makchini so'roq bilan aniqlash mumkin: kim bilan?"),

  mc('s1uz-v3-125', '1.2.5', { ...U, d: 2, src: S },
    "Sintaksis darsida o'quvchilar to'rt misolni tahlil qildi. Qaysi misolda bosh va tobe so'zdan iborat birikma bor?",
    ["uy va bog'", 'katta uy', 'Ali keldi.', 'uyga'], 'B',
    "So'z birikmasi — tobe bog'langan, biri ikkinchisiga ergashgan kamida ikki mustaqil so'z: katta (qanday?) uy. «Uy va bog'» — teng bog'langan so'zlar, «Ali keldi» — gap (ega va kesim bor), «uyga» — bitta so'z."),

  mc('s1uz-v3-126', '1.2.6', { ...U, d: 2, src: S },
    "«Bolalar bog'da o'ynadi» gapida «bog'da» so'zi qaysi gap bo'lagi?",
    ['ega', 'kesim', "to'ldiruvchi", 'hol'], 'D',
    "«Bog'da» — «qayerda?» so'rog'iga javob beradi va kesimga («o'ynadi») bog'lanadi — o'rin holi. Ega — «bolalar», kesim — «o'ynadi». Gap bo'lagini kesimdan so'roq berish orqali aniqlash asosiy usul."),

  mc('s1uz-v3-127', '1.2.7', { ...U, src: S },
    "«Nega daraxt ekish kerak? Birinchidan, daraxt havoni tozalaydi. Ikkinchidan, u soya beradi. Shuning uchun har birimiz daraxt ekishimiz kerak.» Bu matn qaysi turga kiradi?",
    ['muhokama (mulohaza)', 'tasvir', 'hikoya', 'xat'], 'A',
    "Matnda savol (tezis), dalillar («birinchidan», «ikkinchidan») va xulosa («shuning uchun») bor — bu muhokama. Hikoya voqealarni ketma-ket bayon qiladi, tasvir narsaning belgilarini ko'rsatadi. Muhokamaga «savol — dalil — xulosa» sxemasi orqali o'rgatiladi."),

  mc('s1uz-v3-128', '1.2.8', { ...U, src: ['spec2026', 'pirls'] },
    "O'quvchilar darslikdagi yo'riqnoma asosida tajriba o'tkazishi kerak. Ular matnni qanday o'qishi lozim?",
    [
      "Umumiy tanishish uchun ko'z yugurtirib.",
      "Sinchiklab, har bir qadamni to'liq tushunib (o'rganuvchi o'qish).",
      "Faqat bitta raqamni qidirib.",
      "Faqat sarlavhani o'qib.",
    ], 'B',
    "Yo'riqnomani bajarish uchun har bir qadamni aniq tushunish kerak — bu o'rganuvchi (sinchkov) o'qish. Ko'z yugurtirib o'qish matn haqida umumiy tasavvur beradi, qidiruv o'qishi bitta aniq ma'lumotni topadi."),

  mc('s1uz-v3-131', '1.3.1', { ...U, src: S },
    "«Klaster» usuli darsda nima uchun qo'llanadi?",
    [
      "Diktant yozdirish uchun.",
      "O'quvchilarni baholash uchun.",
      "Mavzu bo'yicha tushunchalar va ular o'rtasidagi bog'lanishlarni markazdan tarmoqlanadigan sxema ko'rinishida tuzish uchun.",
      "Matnni yod oldirish uchun.",
    ], 'C',
    "Klaster (to'plam) — markazga asosiy tushuncha yozilib, undan bog'liq tushunchalar tarmoqlanadigan grafik organayzer. U bilimlarni faollashtiradi va tizimlashtiradi; mavzu boshida ham, yakunida ham qo'llanishi mumkin."),

  mc('s1uz-v3-132', '1.3.2', { ...U, d: 3, src: ['spec2026', 'qosimova2022'] },
    "Savod o'rgatishning analitik-sintetik metodida qaysi ish sintezga misol?",
    [
      "So'zni bo'g'inlarga ajratish.",
      "Gapdan so'zlarni ajratish.",
      "So'zdagi birinchi tovushni aniqlash.",
      "Tovushlardan bo'g'in va so'z tuzish (m + a → ma, ma + ma → mama).",
    ], 'D',
    "Analiz — butunni qismlarga ajratish (gap → so'z → bo'g'in → tovush), sintez — qismlardan butunni tuzish (tovush → bo'g'in → so'z). Metodda ikkala jarayon birga, bir-birini to'ldirib boradi."),

  mc('s1uz-v3-133', '1.3.3', { ...U, src: S },
    "O'quvchi «o'» va «u» ni aralashtirib yozadi: «ko'l» o'rniga «kul» deb yozadi. Qaysi mashq eng samarali?",
    [
      "Ma'nosi farq qiladigan juft so'zlarni (ko'l — kul, to'p — tup) rasm bilan solishtirib, quloq bilan farqlash va har bir tovushni talaffuz qilishda lab holatini kuzatish.",
      "So'zni 10 marta ko'chirtirish.",
      "Qoidani yod oldirish.",
      "Xatoni izohsiz qizil ruchka bilan tuzatish.",
    ], 'A',
    "Minimal juftliklar bitta tovush ma'noni o'zgartirishini ko'rsatadi; rasm ma'noni, artikulyatsiyani kuzatish esa farqni anglatadi. Ko'chirish va qoida yod olish tovushlarni eshitib farqlashni rivojlantirmaydi."),

  mc('s1uz-v3-134', '1.3.4', { ...U, d: 3, src: S },
    "O'quvchilar «gulzor» so'zidagi «-zor» ni so'z o'zgartuvchi qo'shimcha deb hisoblaydi. Qanday tushuntirish kerak?",
    [
      "«-zor» — kelishik qo'shimchasi deb aytish.",
      "Mavzuni o'tkazib yuborish.",
      "Solishtirish: gul → gulzor (yangi ma'noli so'z: gul ko'p o'sadigan joy) va gul → gullar, gulni (ma'no o'zgarmaydi, faqat shakl). Yangi so'z hosil qiluvchi qo'shimcha — so'z yasovchi.",
      "Qo'shimchalarni ro'yxat bo'yicha yod oldirish.",
    ], 'C',
    "So'z yasovchi qo'shimcha yangi leksik ma'noli so'z hosil qiladi (gulzor, paxtakor), so'z o'zgartuvchi qo'shimcha esa so'zning shaklini o'zgartiradi (gullar, gulni). Juftlarni solishtirish farqni o'quvchining o'zi topishiga yordam beradi."),

  open('s1uz-v3-135', '1.3.5', { ...U, src: S },
    "O'qituvchi notanish so'z ma'nosini o'quvchilarga gapdagi boshqa so'zlarga tayanib topishni o'rgatmoqda. Ma'noni ochishning bu usuli qanday ataladi? (qisqa javob)",
    'kontekst orqali',
    "Bu — kontekst orqali ma'noni ochish. Boshqa usullar: ko'rgazmali (rasm, predmet), sinonim yoki antonim tanlash, izohlash, so'z tarkibini tahlil qilish.",
    { uz: ['kontekst', 'kontekstdan', 'kontekst orqali', 'kontekst asosida', "kontekst yordamida", "matn orqali", "gap orqali", "kontekstga tayanib", "kontekstga tayanish", "kontekstual usul", "kontekst usuli"] }),

  mc('s1uz-v3-136', '1.3.6', { ...U, src: S },
    "O'quvchilar «O'qituvchi sinfga kirdi» gapidagi «o'qituvchi» so'zini fe'l deb aniqlaydi, chunki unda «o'qi» bor. Qaysi ish yordam beradi?",
    [
      "So'z turkumlari ro'yxatini yod oldirish.",
      "Lug'atdan qidirish.",
      "So'zni tarkibiga ajratish bilan cheklanish.",
      "So'zga so'roq berish (kim?), umumiy ma'nosini aniqlash (shaxs) va o'zakdosh so'zlarni (o'qi — fe'l, o'qituvchi — ot) turkumlar jadvaliga joylashtirish.",
    ], 'D',
    "So'z turkumi o'zak bo'yicha emas, so'roq, umumiy ma'no va grammatik belgilar bo'yicha aniqlanadi: «o'qituvchi» bu gapda «kim?» so'rog'iga javob beradi va shaxsni bildiradi — ot. O'zakdosh so'zlar turli turkumlarga kirishi mumkin."),

  mc('s1uz-v3-137', '1.3.7', { ...U, src: ['spec2026', 'imlo'] },
    "O'quvchilar «Onajon men keldim» gapida tinish belgisini qo'ymaydi. Qaysi ish yordam beradi?",
    [
      "Gapni bir necha marta ko'chirtirish.",
      "Gapda kimga murojaat qilinayotganini so'rash, undalmani topish va uni vergul bilan ajratish: «Onajon, men keldim». So'ng undalma gap boshi, o'rtasi va oxirida kelgan misollarni solishtirish.",
      "Pauza bor joyga vergul qo'yishni o'rgatish.",
      "Undalmani gapdan olib tashlash.",
    ], 'B',
    "Undalma — so'zlovchi murojaat qilayotgan shaxs; u gapning boshqa bo'laklari bilan grammatik bog'lanmaydi va vergul bilan ajratiladi. Uni «kimga murojaat qilinyapti?» savoli bilan topish va turli o'rindagi misollar bilan mashq qilish ishonchli."),

  open('s1uz-v3-138', '1.3.8', { ...U, d: 3, src: ['spec2026', 'qosimova2022'] },
    "Intellekti, ko'rishi va eshitishi saqlangan bolada yozuvda harflarni almashtirish, tushirib qoldirish, o'rnini almashtirish kabi turg'un buzilish qanday ataladi? (bir so'z)",
    'disgrafiya',
    "Disgrafiya — yozish jarayonining turg'un buzilishi. O'qituvchi tashxis qo'ymaydi, balki ota-ona bilan birga bolani logopedga yo'naltiradi va sinfdagi ish usullarini u bilan kelishadi. O'qishdagi shunday buzilish — disleksiya.",
    { uz: ['disgrafiya', 'disgrafiyasi', 'disgrafya'] }),

  match('s1uz-v3-141', '1.4.1', { ...U, d: 4, src: ['spec2026', 'qosimova2022'] },
    "Asar tahlili unsurlari (1–3) va o'qituvchi savollari (A–F) o'rtasidagi moslikni aniqlang.",
    [
      ['Mavzu', 'B'],
      ["G'oya (asosiy fikr)", 'E'],
      ['Qahramon tavsifi', 'A'],
    ],
    [
      "U qanday odam? Buni qaysi xatti-harakatidan bildingiz?",
      'Asar nima haqida?',
      'Matnda nechta xatboshi bor?',
      "Qaysi so'zda jarangsiz undosh bor?",
      "Muallif bizni nimaga o'rgatmoqchi?",
      "Birinchi gapni iloji boricha tez o'qing.",
    ],
    "Mavzu «nima haqida?» savoliga javob beradi (B), g'oya — «muallif nimaga o'rgatmoqchi?» (E), qahramon tavsifi uning xatti-harakatlariga tayanadi (A). C, D, F asar mazmunini tahlil qilishga tegishli emas."),

  mc('s1uz-v3-142', '1.4.2', { ...U, src: S },
    "O'qituvchi o'quvchilar hikoya g'oyasini tayyor holda emas, o'zlari topishini xohlaydi. Qaysi yo'l to'g'ri?",
    [
      "Dars boshida g'oyani aytib, uni yod oldirish.",
      "Matnni yod oldirish.",
      "Qahramonlar xatti-harakatidan xulosaga olib boradigan savollar zanjirini tuzish: «Qahramon nega shunday qildi? Sen qanday qilarding? Muallif nima demoqchi?»",
      "Faqat voqealarni qayta hikoya qildirish bilan cheklanish.",
    ], 'C',
    "G'oya — qahramonlar xatti-harakati va uning oqibatlarini tahlil qilishdan chiqadigan xulosa. Faktdan baho va umumlashmaga boradigan savollar o'quvchilarga muallif fikrini o'zlari shakllantirishga imkon beradi."),

  mc('s1uz-v3-143', '1.4.3', { ...U, d: 1, src: S },
    "Qisqa, hikmatli, ko'pincha ikki qismdan iborat va ibratli ma'noga ega xalq og'zaki ijodi janri qaysi?",
    ['maqol', 'topishmoq', 'tez aytish', 'ertak'], 'A',
    "Maqol — qisqa, ohangdor, ibratli hikmat («Mehnatning tagi — rohat»). Topishmoq — narsani yashirin tasvirlab topishga undaydi, tez aytish — talaffuzni mashq qildiradi, ertak — xayoliy voqeali hikoya."),

  mc('s1uz-v3-144', '1.4.4', { ...U, src: ['spec2026', 'pirlsuz2020'] },
    "Kitobxonlik kundaligini rasmiyatchilikka aylantirmay, mustaqil o'qishni rivojlantirish uchun qanday yuritish kerak?",
    [
      "Har kuni matndan bir sahifani kundalikka ko'chirish.",
      "Qisqa yozuvlar: muallif va nom, nima esda qoldi, asosiy fikr, o'z munosabati yoki rasm; yozuvlarni sinfda muntazam muhokama qilish.",
      "Kundalikni faqat tekshiruvdan oldin to'ldirish.",
      "Faqat o'qilgan sahifalar sonini yozish.",
    ], 'B',
    "Kundalik yozuvlar qisqa, shaxsiy bo'lib, kitoblar haqidagi suhbatga asos bo'lganda foydali. Matnni ko'chirish va sahifa sanash o'qishni majburiyatga aylantiradi va qiziqishni pasaytiradi."),

  open('s1uz-v3-145', '1.4.5', { ...U, src: ['pirls', 'pirlsuz2020'] },
    "O'quvchilarga «Qahramon qaysi shaharda yashagan?» degan savol berildi. Javob hikoyaning birinchi gapida ochiq yozilgan. Bu savol PIRLS bo'yicha matnni tushunishning qaysi jarayonini tekshiradi? (qisqa javob)",
    "aniq berilgan ma'lumotni topish",
    "PIRLS jarayonlari: 1) aniq ma'lumotni topish; 2) oddiy xulosa chiqarish; 3) talqin va integratsiya; 4) matn mazmuni, tili va unsurlarini tahlil qilish va baholash. Javob matnda ochiq yozilgan — 1-jarayon.",
    { uz: ["aniq ma'lumotni topish", "aniq berilgan ma'lumotni topish", "ma'lumotni topish", "ochiq ma'lumotni topish", "aniq ma'lumotni izlash", "ma'lumotni izlash va topish", "ochiq berilgan ma'lumotni topish", "aniq ma'lumotni ajratib olish", "ma'lumot topish", "matndan aniq ma'lumotni topish"] }),
];
