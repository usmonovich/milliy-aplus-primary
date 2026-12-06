// Batch-7 interactive lesson widgets for this course. Each widget: ({ lang }) => JSX, mobile-first (375px),
// uses only React and tailwind tokens (bg-surface-2, border-line, text-ink, text-ink-soft, brand, emerald, gold, danger).
// Do not import from ../kit (avoids a cycle). Register widgets in the exported record; ids must be unique (psy-*).
import { useState, type ReactNode } from 'react';
import type { Locale } from '../../core/types';

const t = (lang: Locale, uz: string, ru: string) => (lang === 'uz' ? uz : ru);

/** Conflict or bullying? Three criteria toggles give a cautious verdict and the next step. */
function BullyCheck({ lang }: { lang: Locale }) {
  const [c, setC] = useState({ harm: false, repeat: false, power: false });
  const items: [keyof typeof c, string, string][] = [
    ['harm', "Xatti-harakat bolaga zarar yetkazmoqda va u buni istamaydi", 'Поведение причиняет вред, и ребёнок этого не хочет'],
    ['repeat', "Takrorlanmoqda yoki takrorlanishidan bola qo'rqadi", 'Повторяется, или ребёнок боится повторения'],
    ['power', "Kuchlar teng emas (yosh, jismoniy kuch, guruh, mavqe)", 'Неравенство сил (возраст, сила, группа, статус)'],
  ];
  const n = Object.values(c).filter(Boolean).length;
  const verdict = n === 3
    ? t(lang, "Bulling belgilari bor. Mediatsiya emas: avval jabrlanuvchini himoya qiling, tashabbuskor bilan alohida gaplashing, ma'muriyat va ota-onani xabardor qiling.", 'Есть признаки буллинга. Не медиация: сначала защитите пострадавшего, поговорите с инициатором отдельно, сообщите администрации и родителям.')
    : c.harm
      ? t(lang, "Zararli xatti-harakat — darhol to'xtating. Takror va kuch tengsizligini kuzating: bu nizo bo'lishi ham, bullingning boshlanishi ham mumkin.", 'Вредное поведение — остановите сразу. Наблюдайте за повторением и неравенством сил: это может быть и конфликт, и начало буллинга.')
      : t(lang, "Hozircha bu teng tomonlar o'rtasidagi nizo yoki o'yinga o'xshaydi. Kuzating; nizo bo'lsa — muzokara yoki mediatsiya.", 'Пока похоже на конфликт равных или игру. Наблюдайте; при конфликте — переговоры или медиация.');
  return (
    <div>
      <div className="space-y-2">
        {items.map(([k, uz, ru]) => (
          <label key={k} className="flex min-h-11 items-center gap-3 rounded-xl border border-line bg-surface-2 p-3 text-base text-ink">
            <input type="checkbox" checked={c[k]} onChange={() => setC({ ...c, [k]: !c[k] })} className="h-5 w-5 accent-brand" />
            <span>{t(lang, uz, ru)}</span>
          </label>
        ))}
      </div>
      <p className={`mt-3 rounded-xl p-3 text-sm ${n === 3 ? 'bg-danger/10 text-danger' : 'bg-brand-soft text-ink'}`}>{verdict}</p>
      <p className="mt-2 text-xs text-ink-soft">{t(lang, "Bu tashxis emas, faqat kuzatish uchun yo'naltiruvchi savollar.", 'Это не диагноз, а ориентир для наблюдения.')}</p>
    </div>
  );
}

/** Sociometric matrix (positive criterion only): toggle choices, see choices received and mutual pairs. */
function SocioMatrix({ lang }: { lang: Locale }) {
  const names = ['Oydin', 'Sardor', 'Kamola', 'Nilufar', 'Temur'];
  const [m, setM] = useState<boolean[][]>([
    [false, true, true, false, false],
    [true, false, false, true, false],
    [true, true, false, false, false],
    [true, false, true, false, false],
    [true, true, false, false, false],
  ]);
  const toggle = (i: number, j: number) => { if (i !== j) setM(m.map((r, a) => r.map((v, b) => (a === i && b === j ? !v : v)))); };
  const received = names.map((_, j) => m.filter((r) => r[j]).length);
  let mutual = 0;
  for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) if (m[i][j] && m[j][i]) mutual++;
  return (
    <div>
      <p className="mb-2 text-xs text-ink-soft">{t(lang, "Qator — kim tanlaydi, ustun — kimni tanlaydi. Katakni bosing.", 'Строка — кто выбирает, столбец — кого выбирают. Нажмите на клетку.')}</p>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-center text-sm">
          <thead><tr><th className="p-1" />{names.map((n) => <th key={n} className="p-1 text-xs font-semibold text-ink-soft">{n.slice(0, 3)}</th>)}</tr></thead>
          <tbody>
            {names.map((n, i) => (
              <tr key={n}>
                <th className="p-1 text-left text-xs font-semibold text-ink">{n}</th>
                {names.map((_, j) => (
                  <td key={j} className="p-0.5">
                    <button type="button" onClick={() => toggle(i, j)} aria-label={`${n} → ${names[j]}`} disabled={i === j}
                      className={`h-11 w-11 rounded-lg border text-base font-bold ${i === j ? 'border-line bg-surface-2 text-ink-soft' : m[i][j] ? (m[j][i] ? 'border-emerald bg-emerald/30 text-ink' : 'border-brand bg-brand/20 text-ink') : 'border-line bg-surface-2 text-ink-soft'}`}>
                      {i === j ? '—' : m[i][j] ? '+' : ''}
                    </button>
                  </td>
                ))}
              </tr>
            ))}
            <tr><th className="p-1 text-left text-xs text-ink-soft">{t(lang, 'Oldi', 'Получил')}</th>{received.map((r, j) => <td key={j} className={`p-1 text-base font-bold ${r === 0 ? 'text-danger' : 'text-ink'}`}>{r}</td>)}</tr>
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-sm text-ink">{t(lang, "O'zaro tanlovlar (yashil):", 'Взаимные выборы (зелёные):')} <b>{mutual}</b></p>
      <p className="mt-1 text-xs text-ink-soft">{t(lang, "Natija sir saqlanadi va faqat yordam rejasi uchun ishlatiladi. 0 — yorliq emas, e'tibor kerakligi haqida signal.", 'Результаты конфиденциальны и нужны только для плана помощи. 0 — не ярлык, а сигнал, что нужно внимание.')}</p>
    </div>
  );
}

/** Schematic work-capacity curve during a lesson, with an optional short movement break. */
function WorkCurve({ lang }: { lang: Locale }) {
  const [len, setLen] = useState(35);
  const [pause, setPause] = useState(false);
  const [min, setMin] = useState(18);
  const pauseAt = Math.round(len * 0.45);
  const f = (x: number) => {
    const warm = Math.min(1, x / 6);
    let v = 40 + 50 * warm;
    const start = pause ? pauseAt + 8 : len * 0.42;
    if (x > start) v -= (x - start) * (pause ? 1.6 : 2.4);
    if (pause && x > pauseAt && x <= pauseAt + 8) v = Math.max(v, 88 - (x - pauseAt) * 0.4);
    if (x > len - 3) v += 4;
    return Math.max(15, Math.min(95, v));
  };
  const W = 300, H = 140, sx = (x: number) => 10 + (x / len) * (W - 20), sy = (v: number) => H - 10 - (v / 100) * (H - 20);
  const pts = Array.from({ length: len + 1 }, (_, x) => `${sx(x)},${sy(f(x))}`).join(' ');
  const v = f(min);
  const phase = min < 6 ? t(lang, "Ishga kirishish: tinchlantirish, maqsadni aytish, oson boshlash.", 'Врабатывание: настроить, назвать цель, начать с посильного.')
    : v >= 70 ? t(lang, "Barqaror ish qobiliyati: eng qiyin yangi materialni shu yerga qo'ying.", 'Устойчивая работоспособность: самое трудное новое — сюда.')
      : t(lang, "Charchoq belgilari: faoliyatni almashtiring, harakatli pauza, ko'rgazma, o'yin elementi.", 'Признаки утомления: смените вид работы, динамическая пауза, наглядность, игровой элемент.');
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={t(lang, 'Ish qobiliyati egri chizig\'i', 'Кривая работоспособности')}>
        <rect x="1" y="1" width={W - 2} height={H - 2} rx="12" className="fill-surface-2 stroke-line" />
        <line x1={sx(0)} x2={sx(len)} y1={sy(70)} y2={sy(70)} strokeDasharray="4 4" className="stroke-emerald" />
        {pause && <rect x={sx(pauseAt)} y="8" width={sx(2) - sx(0)} height={H - 18} className="fill-gold/40" />}
        <polyline points={pts} fill="none" strokeWidth="3" className="stroke-brand" />
        <circle cx={sx(min)} cy={sy(v)} r="6" className="fill-danger" />
      </svg>
      <div className="mt-2 space-y-2 text-sm text-ink">
        <label className="flex items-center gap-3"><span className="w-28 shrink-0">{t(lang, 'Daqiqa', 'Минута')}: <b>{min}</b></span>
          <input type="range" min={0} max={len} value={Math.min(min, len)} onChange={(e) => setMin(+e.target.value)} className="flex-1 accent-brand" /></label>
        <div className="flex flex-wrap gap-2">
          {[35, 45].map((l) => (
            <button key={l} type="button" onClick={() => { setLen(l); setMin(Math.min(min, l)); }}
              className={`min-h-11 rounded-xl border px-3 text-base ${len === l ? 'border-brand bg-brand-soft text-brand' : 'border-line bg-surface-2 text-ink'}`}>{l} {t(lang, 'daq. dars', 'мин урок')}</button>
          ))}
          <button type="button" onClick={() => setPause(!pause)}
            className={`min-h-11 rounded-xl border px-3 text-base ${pause ? 'border-gold bg-gold/20 text-ink' : 'border-line bg-surface-2 text-ink'}`}>{t(lang, 'Harakatli pauza', 'Динамическая пауза')} {pause ? '✓' : ''}</button>
        </div>
      </div>
      <p className="mt-2 rounded-xl bg-brand-soft p-3 text-sm text-ink">{phase}</p>
      <p className="mt-1 text-xs text-ink-soft">{t(lang, "Sxema: haqiqiy egri chiziq yosh, kun vaqti, dars mazmuni va bolaga qarab farq qiladi.", 'Схема: реальная кривая зависит от возраста, времени дня, содержания урока и ребёнка.')}</p>
    </div>
  );
}

/** Classify feedback phrases: about the person, about the process/strategy, or vague. */
function FeedbackSort({ lang }: { lang: Locale }) {
  const kinds = [
    { id: 'self', uz: 'Shaxsga', ru: 'О личности' },
    { id: 'proc', uz: 'Jarayon/strategiyaga', ru: 'О процессе/стратегии' },
    { id: 'vague', uz: 'Noaniq', ru: 'Неконкретная' },
  ];
  const items: { uz: string; ru: string; k: string; why: [string, string] }[] = [
    { uz: '«Sen juda aqllisan!»', ru: '«Ты такой умный!»', k: 'self', why: ["Qobiliyat maqtovi: keyingi qiyin vazifadan qochishga undashi mumkin.", 'Похвала способностей: может подталкивать избегать трудного.'] },
    { uz: "«Avval shartni chizib olding — shuning uchun to'g'ri yechding.»", ru: '«Ты сначала начертил условие — поэтому решил верно.»', k: 'proc', why: ["Qaysi usul yordam berganini aytadi — bola uni takrorlay oladi.", 'Называет, какой способ помог, — ребёнок может его повторить.'] },
    { uz: '«Yaxshi, lekin yana harakat qil.»', ru: '«Хорошо, но постарайся ещё.»', k: 'vague', why: ["Nimani va qanday yaxshilash kerakligi aytilmagan.", 'Не сказано, что и как улучшить.'] },
    { uz: "«Gapning boshini bosh harf bilan yozding; endi oxiridagi nuqtani tekshir.»", ru: '«Начало предложения — с заглавной; теперь проверь точку в конце.»', k: 'proc', why: ["Mezon + keyingi qadam — samarali qayta aloqa.", 'Критерий + следующий шаг — эффективная обратная связь.'] },
    { uz: "«Sen matematikaga qobiliyatsizsan.»", ru: '«У тебя нет способностей к математике.»', k: 'self', why: ["Shaxsga salbiy yorliq: o'zgarmas qobiliyat haqidagi xabar.", 'Негативный ярлык: сообщение о неизменной неспособности.'] },
  ];
  const [ans, setAns] = useState<Record<number, string>>({});
  return (
    <ul className="space-y-3">
      {items.map((it, i) => (
        <li key={i} className="rounded-xl border border-line bg-surface-2 p-3">
          <p className="text-base text-ink">{t(lang, it.uz, it.ru)}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {kinds.map((k) => (
              <button key={k.id} type="button" onClick={() => setAns({ ...ans, [i]: k.id })}
                className={`min-h-11 rounded-xl border px-3 text-base ${ans[i] === k.id ? (k.id === it.k ? 'border-emerald bg-emerald/20 text-ink' : 'border-danger bg-danger/10 text-ink') : 'border-line text-ink'}`}>{t(lang, k.uz, k.ru)}</button>
            ))}
          </div>
          {ans[i] && <p className={`mt-2 text-sm ${ans[i] === it.k ? 'text-emerald' : 'text-danger'}`}>{ans[i] === it.k ? '✓ ' : '✗ '}{t(lang, it.why[0], it.why[1])}</p>}
        </li>
      ))}
    </ul>
  );
}

/* ---------- Batch 8 widgets ---------- */
type Kind = { id: string; uz: string; ru: string };
type SortItem = { uz: string; ru: string; k: string; why: [string, string] };

/** Shared sorter: each item is assigned to one kind; instant feedback with the reason. */
function Sorter({ lang, kinds, items }: { lang: Locale; kinds: Kind[]; items: SortItem[] }) {
  const [ans, setAns] = useState<Record<number, string>>({});
  const right = items.filter((it, i) => ans[i] === it.k).length;
  return (
    <div>
      <ul className="space-y-3">
        {items.map((it, i) => (
          <li key={i} className="rounded-xl border border-line bg-surface-2 p-3">
            <p className="text-base text-ink">{t(lang, it.uz, it.ru)}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {kinds.map((k) => (
                <button key={k.id} type="button" onClick={() => setAns({ ...ans, [i]: k.id })}
                  className={`min-h-11 rounded-xl border px-3 text-base ${ans[i] === k.id ? (k.id === it.k ? 'border-emerald bg-emerald/20 text-ink' : 'border-danger bg-danger/10 text-ink') : 'border-line text-ink'}`}>{t(lang, k.uz, k.ru)}</button>
              ))}
            </div>
            {ans[i] && <p className={`mt-2 text-sm ${ans[i] === it.k ? 'text-emerald' : 'text-danger'}`}>{ans[i] === it.k ? '✓ ' : '✗ '}{t(lang, it.why[0], it.why[1])}</p>}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-ink-soft">{t(lang, `To'g'ri: ${right} / ${items.length}`, `Верно: ${right} / ${items.length}`)}</p>
    </div>
  );
}

/** Retrieval or re-exposure? Sort classroom activities. */
function RetrievalSort({ lang }: { lang: Locale }) {
  const kinds: Kind[] = [
    { id: 'ret', uz: 'Esga tushirish', ru: 'Припоминание' },
    { id: 're', uz: "Qayta ko'rish", ru: 'Повторный просмотр' },
  ];
  const items: SortItem[] = [
    { uz: "Kitobni yopib, qoidani o'z so'zlari bilan aytib berish", ru: 'Закрыть учебник и пересказать правило своими словами', k: 'ret', why: ["Javob xotiradan chaqirib olinadi.", 'Ответ извлекается из памяти.'] },
    { uz: "Qoidani yana bir bor o'qib chiqish", ru: 'Ещё раз прочитать правило', k: 're', why: ["Ma'lumot ko'z oldida — eslash yo'q.", 'Информация перед глазами — припоминания нет.'] },
    { uz: "Kartochka: old tomonda 7 × 8, javobni aytib, keyin orqasiga qarash", ru: 'Карточка: спереди 7 × 8, сказать ответ, затем посмотреть на обороте', k: 'ret', why: ["Avval eslash, keyin tekshiruv — eng yaxshi tartib.", 'Сначала вспомнить, потом проверить — лучший порядок.'] },
    { uz: "Lug'at so'zlarini namunadan uch marta ko'chirish", ru: 'Трижды переписать словарные слова с образца', k: 're', why: ["Ko'rib yozish — so'z xotiradan tiklanmaydi.", 'Письмо с образца — слово не восстанавливается по памяти.'] },
    { uz: "Dars boshida kechagi mavzudan 3 savol, javob daftarga", ru: 'В начале урока 3 вопроса по вчерашней теме, ответы в тетрадь', k: 'ret', why: ["Kichik baholanmaydigan test — esga tushirish va oraliq.", 'Безоценочный мини-тест — припоминание и интервал.'] },
    { uz: "Darslikdagi muhim jumlalarni marker bilan belgilash", ru: 'Выделить маркером важные фразы в учебнике', k: 're', why: ["Chizib belgilash yolg'iz o'zi kam foyda beradi.", 'Выделение само по себе мало помогает.'] },
  ];
  return <Sorter lang={lang} kinds={kinds} items={items} />;
}

/** Cognitive-load checklist: design choices raise or lower extraneous load (qualitative). */
function LoadCheck({ lang }: { lang: Locale }) {
  const opts: { uz: string; ru: string; good: boolean; why: [string, string] }[] = [
    { uz: "Yozuvlar rasm ichida, kerakli joyda", ru: 'Подписи внутри рисунка, в нужном месте', good: true, why: ["Diqqat bo'linmaydi.", 'Нет расщепления внимания.'] },
    { uz: "Slayddagi uzun matnni so'zma-so'z o'qib berish", ru: 'Дословно зачитывать длинный текст со слайда', good: false, why: ["Ortiqchalik: bir xil ma'lumot ikki marta.", 'Избыточность: одна информация дважды.'] },
    { uz: "Mavzuga aloqasiz bezak rasmlar va animatsiya", ru: 'Декоративные картинки и анимация не по теме', good: false, why: ["Resurs o'rganishga emas, bezakka ketadi.", 'Ресурс уходит не на учение, а на украшения.'] },
    { uz: "Yangi tipda avval ishlangan misol, keyin o'xshash masala", ru: 'В новом типе сначала разобранный пример, потом похожая задача', good: true, why: ["Qidiruv yuki kamayadi.", 'Снижается нагрузка поиска.'] },
    { uz: "Sxemani ko'rsatib, og'zaki tushuntirish", ru: 'Показывать схему и объяснять устно', good: true, why: ["Modallik: ko'rish va eshitish kanallari.", 'Модальность: зрительный и слуховой каналы.'] },
    { uz: "Bilimli o'quvchiga ham har safar uzun namuna", ru: 'Знающему ученику каждый раз длинный образец', good: false, why: ["Tajriba teskari effekti.", 'Эффект обратной экспертизы.'] },
  ];
  const [on, setOn] = useState<boolean[]>(opts.map(() => false));
  const plus = opts.filter((o, i) => on[i] && !o.good).length;
  const minus = opts.filter((o, i) => on[i] && o.good).length;
  const level = Math.max(0, Math.min(4, 2 + plus - minus));
  const labels: [string, string][] = [["Juda past", 'Очень низкая'], ['Past', 'Низкая'], ["O'rta", 'Средняя'], ['Yuqori', 'Высокая'], ['Juda yuqori', 'Очень высокая']];
  return (
    <div>
      <div className="space-y-2">
        {opts.map((o, i) => (
          <label key={i} className="flex min-h-11 items-start gap-3 rounded-xl border border-line bg-surface-2 p-3 text-base text-ink">
            <input type="checkbox" checked={on[i]} onChange={() => setOn(on.map((v, j) => (j === i ? !v : v)))} className="mt-1 h-5 w-5 accent-brand" />
            <span>{t(lang, o.uz, o.ru)}{on[i] && <span className={`block text-sm ${o.good ? 'text-emerald' : 'text-danger'}`}>{t(lang, o.why[0], o.why[1])}</span>}</span>
          </label>
        ))}
      </div>
      <div className="mt-3 rounded-xl border border-line p-3">
        <p className="text-sm text-ink">{t(lang, 'Begona yuk (sifat baho):', 'Посторонняя нагрузка (качественно):')} <b>{t(lang, labels[level][0], labels[level][1])}</b></p>
        <svg viewBox="0 0 100 8" className="mt-2 h-3 w-full" role="img" aria-label="load">
          <rect x="0" y="0" width="100" height="8" rx="4" className="fill-surface-2" />
          <rect x="0" y="0" width={(level + 1) * 20} height="8" rx="4" className={level >= 3 ? 'fill-danger' : level === 2 ? 'fill-gold' : 'fill-emerald'} />
        </svg>
        <p className="mt-2 text-xs text-ink-soft">{t(lang, "Bu o'lchov emas, faqat tanlovlar yo'nalishini ko'rsatadi.", 'Это не измерение, а лишь направление влияния решений.')}</p>
      </div>
    </div>
  );
}

/** Which executive function does a classroom demand mainly load? */
function EfSort({ lang }: { lang: Locale }) {
  const kinds: Kind[] = [
    { id: 'inh', uz: 'Tormozlash', ru: 'Торможение' },
    { id: 'wm', uz: 'Ishchi xotira', ru: 'Рабочая память' },
    { id: 'flex', uz: 'Moslashuvchanlik', ru: 'Гибкость' },
  ];
  const items: SortItem[] = [
    { uz: "Javobni bilsa ham, qo'l ko'tarib navbat kutish", ru: 'Знает ответ, но ждёт очереди с поднятой рукой', k: 'inh', why: ["Birinchi impulsni to'xtatish — tormozlash.", 'Сдержать первый импульс — торможение.'] },
    { uz: "Uch qismli og'zaki ko'rsatmani eslab, bajarish", ru: 'Запомнить и выполнить устную инструкцию из трёх частей', k: 'wm', why: ["Ma'lumotni ushlab turib ishlash — ishchi xotira.", 'Удерживать информацию и работать с ней — рабочая память.'] },
    { uz: "Qo'shishdan ayirish misollariga o'tganda belgini almashtirish", ru: 'Перейти от примеров на сложение к вычитанию и сменить знак', k: 'flex', why: ["Qoidani almashtirish — kognitiv moslashuvchanlik.", 'Смена правила — когнитивная гибкость.'] },
    { uz: "Sinfdagi shovqinga qaramay matnga diqqat qilish", ru: 'Сосредоточиться на тексте, несмотря на шум в классе', k: 'inh', why: ["Xalaqit beruvchi narsani e'tiborsiz qoldirish — interferensiya nazorati.", 'Игнорировать помеху — контроль интерференции.'] },
    { uz: "Masalani boshqa usul bilan yechib ko'rish", ru: 'Попробовать решить задачу другим способом', k: 'flex', why: ["Nuqtai nazarni o'zgartirish — moslashuvchanlik.", 'Смена точки зрения — гибкость.'] },
    { uz: "Ko'p xonali sonni ustun bilan qo'shganda «xayolda» birlikni saqlash", ru: 'При сложении столбиком держать «в уме» единицу', k: 'wm', why: ["Oraliq natijani ushlab turish — ishchi xotira.", 'Удерживать промежуточный результат — рабочая память.'] },
  ];
  return <Sorter lang={lang} kinds={kinds} items={items} />;
}

/** You-message or I-message? */
function IMessageSort({ lang }: { lang: Locale }) {
  const kinds: Kind[] = [
    { id: 'i', uz: '«Men» xabari', ru: '«Я»-сообщение' },
    { id: 'you', uz: '«Sen» xabari (ayblov)', ru: '«Ты»-сообщение (обвинение)' },
  ];
  const items: SortItem[] = [
    { uz: "«Sen doim xalaqit berasan!»", ru: '«Ты вечно мешаешь!»', k: 'you', why: ["Umumlashtirish va ayblov — himoyaga undaydi.", 'Обобщение и обвинение — вызывают защиту.'] },
    { uz: "«Gapirayotganimda gapni bo'lsang, men fikrimni yo'qotaman. Iltimos, qo'l ko'tar.»", ru: '«Когда ты перебиваешь, я теряю мысль. Пожалуйста, подними руку.»', k: 'i', why: ["Xatti-harakat + ta'sir + iltimos.", 'Поведение + влияние + просьба.'] },
    { uz: "«Qalamimni so'ramay olganingda xafa bo'ldim. Keyingi safar so'ra.»", ru: '«Мне обидно, когда ты берёшь мой карандаш без спроса. В следующий раз спроси.»', k: 'i', why: ["His-tuyg'u nomlangan, aniq iltimos bor.", 'Названо чувство, есть конкретная просьба.'] },
    { uz: "«Sen yolg'onchisan, hammasini buzding.»", ru: '«Ты врун, ты всё испортил.»', k: 'you', why: ["Shaxsga yorliq — nizoni kuchaytiradi.", 'Ярлык на личность — обостряет конфликт.'] },
  ];
  return <Sorter lang={lang} kinds={kinds} items={items} />;
}

export const W_PSY: Record<string, (p: { lang: Locale }) => ReactNode> = {
  'psy-bullycheck': BullyCheck,
  'psy-sociomatrix': SocioMatrix,
  'psy-workcurve': WorkCurve,
  'psy-feedback': FeedbackSort,
  'psy-retrieval-sort': RetrievalSort,
  'psy-loadcheck': LoadCheck,
  'psy-ef-sort': EfSort,
  'psy-imessage': IMessageSort,
};
