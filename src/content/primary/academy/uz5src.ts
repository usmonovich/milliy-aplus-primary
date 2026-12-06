// Batch 8 sources and claim registry for this course.
// Source.level: 'accessed' = opened; 'reviewed' = relevant sections read (give `sections`). Never mark more than was done.
// Claims: every key fact taught in a batch-8 lesson (and resolved/unresolved earlier doubts) with its evidence status.
import type { Claim, Source } from '../../../core/types';

const C = '2026-12-01';
const W = (id: string, title: string, url: string, sections?: string): Source => ({
  id, kind: 'textbook', accessed: true, checkedAt: C, title, url, level: sections ? 'reviewed' : 'accessed', sections,
});

export const UZ5_SOURCES: Source[] = [
  { id: 'uz5-imlo1995', kind: 'law', accessed: true, checkedAt: C, year: '1995', author: "O'zbekiston Respublikasi Vazirlar Mahkamasi",
    title: "Vazirlar Mahkamasining 24.08.1995 yildagi 339-son qarori, ilova: «O'zbek tilining asosiy imlo qoidalari»",
    url: 'https://lex.uz/docs/1625271', level: 'reviewed',
    sections: "17-band (Sh harflar birikmasi, s'h ajratilishi), 18-band (J harfining ikki tovushi), 19-band (Ch), 26-band (Ng), 27–30-bandlar (Q, G', X, H tavsifi), 32-band (tutuq belgisi), 37-band 3-qism (-ga, -gacha, -gan... qo'shimchalarining k/q/g bilan yozilishi), 55-band (yuklamalar imlosi), 58–59-bandlar (ko'makchi fe'llar va ko'makchilar imlosi)" },
  W('uz5-arxiv-fel', "«Fe'llarning shaxs-son qo'shimchalari bilan tuslanishi. Fe'l zamonlari» (o'quv referati, arxiv.uz)",
    'https://arxiv.uz/uz/documents/referatlar/tilshunoslik/fe-llarning-shaxs-son-qo-shimchalari-bilan-tuslanishi-fe-l-zamonlari',
    "Shaxs-son qo'shimchalarining uch guruhi haqidagi qism; «Fe'l zamonlari» bo'limi (o'tgan, hozirgi, kelasi zamon shakllari)"),
  W('uz5-infoedu-fel', "U. Esirgapov. «Fe'l zamonlari, nisbatlari va mayllari misollar bilan» (infoedu.uz)", 'https://infoedu.uz/fel-zamonlari',
    "Zamonlar va ularning qo'shimchalari; shaxs-son jadvali (o'rgatmoq); bo'lishli va bo'lishsiz shakllar"),
  W('uz5-wiki-fel', "O'zbekcha Vikipediya: «Fe'l» maqolasi", 'https://uz.wikipedia.org/wiki/Feʼl',
    "Zamon, mayl (buyruq-istak, shart, maqsad), shaxs-son va bo'lishli-bo'lishsizlik haqidagi qismlar"),
  W('uz5-wiki-komakchi', "O'zbekcha Vikipediya: «Ko'makchi» maqolasi", 'https://uz.wikipedia.org/wiki/Koʻmakchi',
    "Butun maqola: ta'rif, sof ko'makchilar, vazifadosh (funksional) ko'makchilar va ularning turkumlari"),
  W('uz5-wiki-boglovchi', "O'zbekcha Vikipediya: «Bog'lovchi» maqolasi", 'https://uz.wikipedia.org/wiki/Bogʻlovchi',
    "Butun maqola: yakka va takroriy bog'lovchilar; teng (biriktiruv, zidlov, ayiruv, inkor) va ergashtiruvchi bog'lovchilar"),
  W('uz5-wiki-qoshma', "O'zbekcha Vikipediya: «Qo'shma gap» maqolasi", 'https://uz.wikipedia.org/wiki/Qoʻshma_gap',
    "Butun maqola: ta'rif; bog'lovchisiz, bog'langan va ergashgan qo'shma gaplar, misollar"),
  W('uz5-wiki-undalma', "O'zbekcha Vikipediya: «Undalma» maqolasi", 'https://uz.wikipedia.org/wiki/Undalma',
    "Butun maqola: ta'rif, gapdagi o'rni, vergul va undov belgisi bilan ajratilishi, misollar"),
  W('uz5-wiki-kirish', "O'zbekcha Vikipediya: «Kirish so'zlar» maqolasi", 'https://uz.wikipedia.org/wiki/Kirish_soʻzlar',
    "Butun maqola: ta'rif, ma'no guruhlari, vergul bilan ajratilishi"),
  W('uz5-wiki-kochirma', "O'zbekcha Vikipediya: «Ko'chirma gap» maqolasi", 'https://uz.wikipedia.org/wiki/Koʻchirma_gap'),
  W('uz5-wiki-tinish', "O'zbekcha Vikipediya: «Tinish belgilari» maqolasi", 'https://uz.wikipedia.org/wiki/Tinish_belgilari',
    "Butun maqola: 10 ta tinish belgisi, vazifa, tuzilish va o'rniga ko'ra tasnif"),
  W('uz5-infoedu-tinish', "U. Esirgapov. «Vergul, tire va ikki nuqta qayerda qo'yiladi» (infoedu.uz)", 'https://infoedu.uz/tinish-belgilari',
    "Vergul (uyushiq bo'lak, undalma, kirish so'z, qo'shma gap), ikki nuqta, tire, qo'shtirnoq bo'limlari; ko'chirma gap sxemalari"),
  W('uz5-wiki-orfoepiya', "O'zbekcha Vikipediya: «Orfoepiya» maqolasi", 'https://uz.wikipedia.org/wiki/Orfoepiya',
    "Butun maqola: ta'rif, orfoepik me'yor, to'liq va to'liqsiz talaffuz uslubi, orfoepiya va orfografiya munosabati"),
  W('uz5-wiki-yasalish', "O'zbekcha Vikipediya: «So'z yasalishi» maqolasi", 'https://uz.wikipedia.org/wiki/Soʻz_yasalishi',
    "Butun maqola (qisqa): ta'rif, yasama so'z tarkibi (asos + yasovchi), affiksatsiya va qil- yordamida yasash"),
  { id: 'uz5-metodika', kind: 'textbook', accessed: true, checkedAt: C,
    title: "«Ona tili o'qish savodxonligi va uni o'qitish metodikasi» (o'quv qo'llanma, boshlang'ich ta'lim yo'nalishi talabalari uchun; ZiyoNET)",
    url: 'https://api.ziyonet.uz/uploads/books/10000184/OVMdKiBHasczQo7.pdf', level: 'reviewed',
    sections: "6.1 «Nutq va uni o'stirish tushunchasi» (79–87-betlar); 7-bob (93–95-betlar, nutqqa talablar); 8.1–8.3 «Bog'lanishli nutq» (105–116-betlar); 9.1–9.2 «Qayta hikoya qilish va yozma bayon» (117–130-betlar); 10.1–10.2 «Nutqiy xatolar» (131–139-betlar)" },
];

const cl = (id: string, lesson: string, claim: string, status: Claim['status'], sourceIds: string[], note?: string): Claim =>
  ({ id, lesson, claim, status, sourceIds, note });
const S = 'supported' as const, K = 'cautious' as const;

export const UZ5_CLAIMS: Claim[] = [
  // 1. Fe'l zamonlari
  cl('uz5-c-fz1', 'uz-fel-zamon', "O'tgan zamon -di, -gan, -(i)b shakllari bilan; hozirgi zamon -yap, -moqda, -yotir (-yotib) bilan; kelasi zamon -a/-y va -r/-ar bilan ifodalanadi.", S, ['uz5-infoedu-fel', 'uz5-arxiv-fel']),
  cl('uz5-c-fz2', 'uz-fel-zamon', "Shaxs-son qo'shimchalari uch guruh: 1) -m, -ng, -k, -ngiz (-di, -sa shakllaridan keyin); 2) -man, -san, -miz, -siz (-a/-y, -yap, -gan kabi shakllardan keyin); 3) buyruq-istak maylidagi qo'shimchalar.", S, ['uz5-arxiv-fel']),
  cl('uz5-c-fz3', 'uz-fel-zamon', "O'tgan zamon shakllari ma'no nozikligi bilan farqlanadi: -di — so'zlovchi guvoh bo'lgan, -gan — natija/xabar, -(i)b(di) — keyin bilingan voqea.", K, ['uz5-arxiv-fel'],
    "Turli darsliklarda o'tgan zamon turlari soni va nomlari farq qiladi (5–6 tur); darsda ma'no farqlari «odatda» so'zi bilan, qat'iy tasnif sifatida emas, beriladi."),
  // 2. Ko'makchi
  cl('uz5-c-km1', 'uz-komakchi', "Ko'makchilar sof ko'makchilar (bilan, orqali, tufayli, sayin) va vazifadosh ko'makchilarga (ot: tomon; sifat: qarshi, tashqari; fe'l: ko'ra, qarab, bo'ylab; ravish: avval, ilgari) bo'linadi.", S, ['uz5-wiki-komakchi']),
  cl('uz5-c-km2', 'uz-komakchi', "Ko'makchilar ajratib yoziladi; bilan → -la, uchun → -chun qisqargan shakllari chiziqcha bilan yoziladi.", S, ['uz5-imlo1995']),
  cl('uz5-c-km3', 'uz-komakchi', "Ko'makchilarning qaysi kelishikdagi so'z bilan kelishi (bosh/qaratqich: bilan, uchun; jo'nalish: ko'ra, qadar, qarab; chiqish: keyin, so'ng, beri, oldin).", K, ['sayfullayeva'],
    "Ochilgan manbalarda kelishik talabi bo'yicha jadval yo'q; darsda umumiy maktab grammatikasi asosida «odatda» deb berilgan, ekspert tekshiruvi kerak."),
  // 3. Bog'lovchi
  cl('uz5-c-bg1', 'uz-boglovchi', "Teng bog'lovchilar biriktiruv (va, hamda), zidlov (ammo, lekin, biroq, balki), ayiruv (yo, yoki, yoxud, goh...goh, dam...dam) va inkor (na...na) turlariga; ergashtiruvchi bog'lovchilar (chunki, shuning uchun, agar, garchi, go'yo, -ki) ga bo'linadi.", S, ['uz5-wiki-boglovchi']),
  cl('uz5-c-bg2', 'uz-boglovchi', "Bog'langan qo'shma gapda lekin, ammo, biroq oldidan va takroriy bog'lovchilar oldidan vergul qo'yiladi.", S, ['uz5-infoedu-tinish']),
  cl('uz5-c-bg3', 'uz-boglovchi', "Ikki uyushiq bo'lak yakka «va» bilan bog'langanda vergul qo'yilmaydi.", K, ['uz5-infoedu-tinish'],
    "Manbadagi misollar shunday, lekin qoida sifatida alohida yozilmagan; maktab amaliyotiga ko'ra berildi."),
  // 4. Yuklama
  cl('uz5-c-yu1', 'uz-yuklama', "-chi, -a (-ya), -ku, -u (-yu), -da, -e, -ey yuklamalari chiziqcha bilan; -mi, -oq (-yoq), -ov (-yov), -gina qo'shib yoziladi.", S, ['uz5-imlo1995']),
  cl('uz5-c-yu2', 'uz-yuklama', "Yuklamalar ma'nosiga ko'ra so'roq-taajjub, kuchaytiruv-ta'kid, ayiruv-chegaralov, aniqlov guruhlariga bo'linadi.", K, ['uz4-wiki-yuklama'],
    "Manba batch 7 da ochilgan, bu safar bo'limlari qayta o'qilmadi; guruhlar soni va nomlari darsliklarda farq qilishi mumkin."),
  // 5. So'z yasash
  cl('uz5-c-sy1', 'uz-soz-yasash', "Yasama so'z asos va so'z yasovchi qismdan iborat: huquq + shunos, tekis + la, bilim + li; zamonaviy o'zbek tilida yasama so'zlar asosan affikslar yordamida hosil qilinadi.", S, ['uz5-wiki-yasalish']),
  cl('uz5-c-sy2', 'uz-soz-yasash', "So'z yasashning boshqa usullari: so'z qo'shish (qo'shma so'z), juftlash va takrorlash, qisqartma.", K, ['uz5-wiki-yasalish', 'uz5-imlo1995'],
    "Wikipedia maqolasi faqat affiksatsiyani yoritadi; qo'shma va juft so'zlar imlosi imlo qoidalarida bor, lekin «usul» sifatidagi tasnif ochilgan manbada tasdiqlanmadi."),
  // 6. Qo'shma gap
  cl('uz5-c-qg1', 'uz-qoshma-gap', "Qo'shma gap ikki yoki undan ortiq predikativ birlikdan iborat; turlari: bog'langan (teng bog'lovchi), ergashgan (bosh va ergash gap) va bog'lovchisiz qo'shma gap.", S, ['uz5-wiki-qoshma']),
  cl('uz5-c-qg2', 'uz-qoshma-gap', "Ergash gap bosh gapga ergashtiruvchi bog'lovchi, -sa kabi fe'l shakllari, nisbiy so'zlar (qaysi... u) orqali bog'lanadi va ular orasiga vergul qo'yiladi.", S, ['uz5-wiki-qoshma', 'uz5-infoedu-tinish']),
  // 7. Undalma va kirish so'z
  cl('uz5-c-uk1', 'uz-undalma-kirish', "Undalma nutq qaratilgan shaxs yoki narsani bildiradi, gapning boshida, o'rtasida, oxirida kela oladi va vergul yoki undov belgisi bilan ajratiladi; gap bo'laklari bilan sintaktik bog'lanmaydi.", S, ['uz5-wiki-undalma']),
  cl('uz5-c-uk2', 'uz-undalma-kirish', "Kirish so'zlar gap bo'laklari bilan sintaktik bog'lanmaydi, so'roqqa javob bermaydi va vergul bilan ajratiladi (albatta, ehtimol, menimcha, afsuski, xullas).", S, ['uz5-wiki-kirish']),
  // 8. Ko'chirma gap
  cl('uz5-c-kc1', 'uz-kochirma-gap', "Ko'chirma gap qo'shtirnoqqa olinadi; muallif gapi oldin kelsa, undan keyin ikki nuqta qo'yiladi; ko'chirma oldin kelsa, qo'shtirnoqdan keyin vergul va tire qo'yiladi, so'roq/undov belgisi esa qo'shtirnoq ichida qoladi.", S, ['uz5-infoedu-tinish']),
  cl('uz5-c-kc2', 'uz-kochirma-gap', "O'zlashtirma gapda o'zganing so'zi muallif tilidan, shaxs shakllari o'zgartirilib va -ligini, deb kabi vositalar bilan beriladi; qo'shtirnoq qo'yilmaydi.", K, ['uz5-wiki-kochirma'],
    "Wikipedia maqolasi o'zlashtirma gapni faqat «o'zgartirib beriladi» deb eslatadi; o'zgartirish vositalari ochilgan manbada tasdiqlanmadi."),
  // 9. Tinish belgilari
  cl('uz5-c-tb1', 'uz-tinish-belgilar', "Hozirgi o'zbek yozuvida 10 ta tinish belgisi bor: nuqta, so'roq, undov, vergul, nuqtali vergul, ikki nuqta, tire, qavs, qo'shtirnoq, ko'p nuqta.", S, ['uz5-wiki-tinish']),
  cl('uz5-c-tb2', 'uz-tinish-belgilar', "Ega va kesim ot bilan ifodalanib, bog'lama yo'q bo'lsa, orasiga tire qo'yiladi; umumlashtiruvchi so'z uyushiq bo'laklardan oldin kelsa ikki nuqta, keyin kelsa tire qo'yiladi.", S, ['uz5-infoedu-tinish']),
  // 10. Orfoepiya
  cl('uz5-c-or1', 'uz-orfoepiya', "Orfoepiya — adabiy talaffuz me'yorlari; talaffuz va yozuv har doim mos kelmaydi (kitob — [kitop], obod — [obot]; olib keldi — [obkeldi]).", S, ['uz5-wiki-orfoepiya']),
  cl('uz5-c-or2', 'uz-orfoepiya', "Boshlang'ich sinfda o'quvchilar adabiy tilni sheva, so'zlashuv va jargondan farqlashga o'rgatiladi; og'zaki nutq orfoepiya qoidalariga muvofiq bo'lishi talab etiladi.", S, ['uz5-metodika']),
  cl('uz5-c-or3', 'uz-orfoepiya', "Shevaga xos aniq talaffuz farqlari (masalan, ayrim shevalarda so'z boshidagi y o'rnida j aytilishi, o' va u, i va e almashinishi).", K, ['uz5-wiki-orfoepiya'],
    "Sheva xususiyatlari bo'yicha ilmiy manba ochilmadi (inlibrary.uz maqolasi 403, zenodo PDF matni o'qilmadi); darsda «ba'zi hududlarda uchraydi» deb, umumiy misol sifatida berildi."),
  // 11. Imlo: murakkab holatlar
  cl('uz5-c-im1', 'uz-imlo-murakkab', "-ga, -gacha, -gan, -guncha kabi qo'shimchalar k bilan tugagan so'zga -ka (tokka), q bilan tugagan so'zga -qa (chopiqqa), qolgan barcha hollarda, jumladan g va g' dan keyin ham -ga shaklida yoziladi (bargga, bug'ga, sog'ga).", S, ['uz5-imlo1995']),
  cl('uz5-c-im2', 'uz-imlo-murakkab', "Tutuq belgisi o'zlashma so'zlarda unlining cho'ziqligini (a'lo, ba'zan) va unlini oldingi undoshdan ajratib aytishni (in'om, san'at, mas'ul) ko'rsatadi; mo'jiza, mo'tadil kabi so'zlarda qo'yilmaydi.", S, ['uz5-imlo1995']),
  cl('uz5-c-im3', 'uz-imlo-murakkab', "s va h ikki tovushni bildirsa, orasiga tutuq belgisi qo'yiladi: Is'hoq, as'hob.", S, ['uz5-imlo1995']),
  // 12. Bog'lanishli nutq
  cl('uz5-c-bn1', 'uz-boglanishli-nutq', "Bayon — o'qib berilgan namunaviy matn mazmunining tayyorgarlikdan so'ng qayta hikoya qilinishi; boshlang'ich sinfda bayon 2-sinfdan, savollar asosida boshlanadi, 3-sinfda jamoaviy 3–5 bandli reja, 4-sinfda mustaqil reja asosida yoziladi.", S, ['uz5-metodika']),
  cl('uz5-c-bn2', 'uz-boglanishli-nutq', "Qayta hikoyalash turlari: to'liq (matnga yaqin), tanlab, qisqartirib va ijodiy (shaxsni o'zgartirib, boshqa personaj tilidan, ijodiy to'ldirib); qisqartirib bayon 3-sinfda o'rgatilishi ko'zda tutilgan.", S, ['uz5-metodika']),
  cl('uz5-c-bn3', 'uz-boglanishli-nutq', "Nutqiy xatolar lug'aviy-uslubiy, morfologik-uslubiy va sintaktik-uslubiy turlarga bo'linadi; kompozitsion va mantiqiy xatolar nutqiy xato hisoblanmaydi.", S, ['uz5-metodika']),
  // Earlier doubt: «Unli va undosh tovushlar» (uz-unli-undosh) — j and g'; digraphs in «Tovush va harf».
  cl('uz5-c-old1', 'uz-unli-undosh', "J harfi ikki tovushni ifodalaydi: o'z so'zlarda til oldi jarangli qorishiq [dʒ] (jon, jahon, rivoj), o'zlashma so'zlarda til oldi jarangli sirg'aluvchi [ʒ] (jurnal, ajdar, garaj).", S, ['uz5-imlo1995'],
    "v0.8 da darsga qo'shildi: j ikki tovush ([dʒ], [ʒ]) va juftlari."),
  cl('uz5-c-old2', 'uz-unli-undosh', "G' — alohida harf va bitta tovush: chuqur til orqa jarangli sirg'aluvchi undosh; uning jarangsiz jufti — chuqur til orqa jarangsiz sirg'aluvchi x.", S, ['uz5-imlo1995'],
    "Jufti (g' — x) qoidalarda alohida aytilmagan, ikki harfning rasmiy tavsifidan (o'rni va hosil bo'lish usuli bir xil, faqat ovoz ishtiroki farqli) kelib chiqadi."),
  cl('uz5-c-old3', 'uz-tovush-harf', "Sh, ch, ng — harflar birikmasi, har biri bitta undosh tovushni ifodalaydi; o' va g' esa alohida harflar.", S, ['uz5-imlo1995'],
    "Istisno (s'h: Is'hoq) v0.8 da darsga qo'shildi."),
  cl('uz5-c-old4', 'uz-kelishik', "Imlo qoidalari 37-band 3-qismiga ko'ra faqat k → -ka, q → -qa; g va g' dan keyin -ga yoziladi: bargga, bug'ga, sog'ga.", S, ['uz5-imlo1995'],
    "v0.8 da tuzatildi: uz-kelishik, uz-ot, bank_practice p1uz-11b (to'g'ri javob D), bank_s1_uz s1uz-v1-116 va lessons.ts endi 37.3-bandga mos."),
];
