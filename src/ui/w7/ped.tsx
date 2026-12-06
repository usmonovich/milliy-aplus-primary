// Batch-7 interactive lesson widgets for this course. Each widget: ({ lang }) => JSX, mobile-first (375px),
// uses only React and tailwind tokens (bg-surface-2, border-line, text-ink, text-ink-soft, brand, emerald, gold, danger).
// Do not import from ../kit (avoids a cycle). Register widgets in the exported record; ids must be unique (ped-*).
import { useState, type ReactNode } from 'react';
import type { Locale } from '../../core/types';

type T2 = [string, string];
const pick = (lang: Locale, t: T2) => (lang === 'uz' ? t[0] : t[1]);

/** Analytic rubric total: sum of level × weight, maximum = maxLevel × sum of weights, percent rounded to a whole number. */
export function rubricScore(levels: number[], weights: number[], maxLevel: number) {
  const score = levels.reduce((s, l, i) => s + l * (weights[i] ?? 1), 0);
  const max = weights.reduce((s, w) => s + w, 0) * maxLevel;
  return { score, max, pct: Math.round((score / max) * 100) };
}

/* ---------------- 1. Analytic rubric scorer ---------------- */

const CRIT: { name: T2; d: [T2, T2, T2] }[] = [
  { name: ['Mazmun mavzuga mos', 'Содержание по теме'], d: [
    ["Mavzudan chetga chiqadi, asosiy fikr yo'q", 'Уходит от темы, нет главной мысли'],
    ["Mavzuga mos, lekin fikr bitta gap bilan cheklangan", 'По теме, но мысль ограничена одним предложением'],
    ["Mavzuga mos, asosiy fikr 2–3 dalil bilan ochilgan", 'По теме, главная мысль раскрыта 2–3 подробностями'],
  ] },
  { name: ["Ketma-ketlik (boshlanma–voqea–yakun)", 'Последовательность (начало–событие–конец)'], d: [
    ["Qismlar aralashib ketgan", 'Части перепутаны'],
    ["Ikki qism bor, bittasi yo'q", 'Есть две части, одной нет'],
    ["Uch qism ham bor va tartibli", 'Есть все три части, по порядку'],
  ] },
  { name: ['Gap tuzilishi', 'Построение предложений'], d: [
    ["Ko'p gaplar tugallanmagan", 'Многие предложения не закончены'],
    ["Gaplar tugallangan, lekin bir xil boshlanadi", 'Предложения закончены, но начинаются одинаково'],
    ["Gaplar tugallangan va turlicha", 'Предложения закончены и разнообразны'],
  ] },
  { name: ['Imlo va tinish belgilari', 'Орфография и пунктуация'], d: [
    ["Gap oxirida nuqta va bosh harf ko'pincha yo'q", 'Точки в конце и заглавной буквы часто нет'],
    ["Bosh harf va nuqta bor, o'rganilgan so'zlarda 2–3 xato", 'Заглавная и точка есть, в изученных словах 2–3 ошибки'],
    ["Bosh harf, nuqta va o'rganilgan so'zlar to'g'ri", 'Заглавная, точка и изученные слова — верно'],
  ] },
];

function RubricScorer({ lang }: { lang: Locale }) {
  const [lv, setLv] = useState<number[]>([2, 3, 2, 1]);
  const [heavy, setHeavy] = useState(false);
  const weights = heavy ? [2, 1, 1, 1] : [1, 1, 1, 1];
  const r = rubricScore(lv, weights, 3);
  const weakest = lv.indexOf(Math.min(...lv));
  const lvName: T2[] = [['1 — boshlang\'ich', '1 — начальный'], ['2 — rivojlanmoqda', '2 — развивается'], ['3 — yetarli', '3 — достаточный']];
  return (
    <div className="space-y-3 text-base text-ink">
      <p className="text-sm text-ink-soft">{pick(lang, ["2-sinf: «Mening dam olish kunim» hikoyasi. Har mezon uchun darajani tanlang.", '2 класс: рассказ «Мой выходной день». Выберите уровень по каждому критерию.'])}</p>
      {CRIT.map((c, i) => (
        <div key={i} className="rounded-xl border border-line bg-surface-2 p-2">
          <p className="font-semibold">{pick(lang, c.name)}{heavy && i === 0 ? ' ×2' : ''}</p>
          <div className="mt-1 flex gap-1">
            {[1, 2, 3].map((n) => (
              <button key={n} onClick={() => setLv(lv.map((x, j) => (j === i ? n : x)))}
                className={`min-h-[44px] flex-1 rounded-lg border px-1 text-base ${lv[i] === n ? 'border-brand bg-brand text-white dark:text-surface-2' : 'border-line'}`}
                aria-pressed={lv[i] === n}>{n}</button>
            ))}
          </div>
          <p className="mt-1 text-sm text-ink-soft">{pick(lang, lvName[lv[i] - 1])}: {pick(lang, c.d[lv[i] - 1])}</p>
        </div>
      ))}
      <label className="flex min-h-[44px] items-center gap-2">
        <input type="checkbox" checked={heavy} onChange={(e) => setHeavy(e.target.checked)} className="h-5 w-5 accent-emerald" />
        <span>{pick(lang, ["Mazmun mezoniga ikki baravar vazn berish", 'Дать критерию «Содержание» двойной вес'])}</span>
      </label>
      <div className="rounded-xl bg-brand-soft p-2 font-semibold text-brand">
        {pick(lang, ['Jami', 'Итого'])}: {r.score} / {r.max} = {r.pct}%
      </div>
      <p className="rounded-xl border border-gold/40 bg-gold/10 p-2 text-sm">
        {pick(lang, ['Keyingi qadam', 'Следующий шаг'])}: {pick(lang, CRIT[weakest].name)} — {lv[weakest] < 3 ? pick(lang, CRIT[weakest].d[lv[weakest]]) : pick(lang, ['barcha mezonlar yetarli darajada', 'все критерии на достаточном уровне'])}
      </p>
    </div>
  );
}

/* ---------------- 2. A child's day: sleep, movement, screen ---------------- */

function Slider({ label, v, set, min, max, step, unit }: { label: string; v: number; set: (n: number) => void; min: number; max: number; step: number; unit: string }) {
  return (
    <label className="block text-base text-ink">
      <span>{label}: <b>{v} {unit}</b></span>
      <input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(+e.target.value)} className="h-8 w-full accent-emerald" aria-label={label} />
    </label>
  );
}

function ScreenDay({ lang }: { lang: Locale }) {
  const [sleep, setSleep] = useState(8.5);
  const [move, setMove] = useState(40);
  const [screen, setScreen] = useState(150);
  const h = pick(lang, ['soat', 'ч']), m = pick(lang, ['daq', 'мин']);
  const rows: { ok: boolean; t: string }[] = [
    { ok: sleep >= 9 && sleep <= 12, t: pick(lang, ["Uyqu: 6–12 yoshda sutkasiga 9–12 soat tavsiya etiladi", 'Сон: в 6–12 лет рекомендуется 9–12 часов в сутки']) },
    { ok: move >= 60, t: pick(lang, ["Harakat: o'rtacha kuniga kamida 60 daqiqa o'rtacha va yuqori jadallikda", 'Движение: в среднем не меньше 60 минут в день умеренной и высокой интенсивности']) },
    { ok: screen <= move, t: pick(lang, ["Dam olish uchun ekran vaqti cheklangan va harakatdan oshmaydi (qanchalik kam — shunchalik yaxshi)", 'Экран для досуга ограничен и не больше времени движения (чем меньше, тем лучше)']) },
  ];
  return (
    <div className="space-y-2">
      <p className="text-sm text-ink-soft">{pick(lang, ["8 yoshli o'quvchining odatiy kuni. Surgichlarni siljiting.", 'Обычный день ученика 8 лет. Двигайте ползунки.'])}</p>
      <Slider label={pick(lang, ['Uyqu', 'Сон'])} v={sleep} set={setSleep} min={6} max={13} step={0.5} unit={h} />
      <Slider label={pick(lang, ["Faol harakat (yugurish, o'yin)", 'Активное движение (бег, игры)'])} v={move} set={setMove} min={0} max={180} step={10} unit={m} />
      <Slider label={pick(lang, ['Dam olish uchun ekran', 'Экран для досуга'])} v={screen} set={setScreen} min={0} max={300} step={10} unit={m} />
      <ul className="space-y-1">
        {rows.map((r, i) => (
          <li key={i} className={`rounded-xl p-2 text-sm ${r.ok ? 'bg-emerald-soft text-ink' : 'bg-danger-soft text-ink'}`}>{r.ok ? '✓' : '✗'} {r.t}</li>
        ))}
      </ul>
      <p className="text-sm text-ink-soft">{pick(lang, ["Bu tibbiy tashxis emas: o'qituvchi faqat ota-onalar bilan odatlar haqida suhbat uchun foydalanadi.", 'Это не медицинская оценка: учитель использует её только для разговора с родителями о привычках.'])}</p>
    </div>
  );
}

/* ---------------- 3. Fire-alarm evacuation: put the steps in order ---------------- */

const EVAC: T2[] = [
  ["Tinch ovozda qisqa buyruq: «Hamma ishni to'xtatadi, narsalarni qoldiramiz»", 'Спокойно и коротко: «Все прекращают работу, вещи оставляем»'],
  ["Sinf ro'yxatini (jurnalni) olish", 'Взять список класса (журнал)'],
  ["Belgilangan yo'l bo'yicha juft-juft, yugurmasdan chiqish; liftdan foydalanmaslik", 'Выходить парами по установленному маршруту, не бегом; лифтом не пользоваться'],
  ["Yig'ilish joyida o'quvchilarni ro'yxat bo'yicha sanash", 'На месте сбора пересчитать учеников по списку'],
  ["Ma'muriyatga darhol xabar berish: hamma bor yoki kim yo'q", 'Сразу доложить администрации: все на месте или кого нет'],
];
const SHUFFLE = [2, 4, 0, 3, 1];

function EvacOrder({ lang }: { lang: Locale }) {
  const [done, setDone] = useState<number[]>([]);
  const [miss, setMiss] = useState<number | null>(null);
  const tap = (k: number) => {
    if (done.includes(k)) return;
    if (k === done.length) { setDone([...done, k]); setMiss(null); } else setMiss(k);
  };
  return (
    <div className="space-y-2 text-base text-ink">
      <p className="text-sm text-ink-soft">{pick(lang, ["Yong'in signali chalindi. Qadamlarni to'g'ri tartibda bosing (maktabingiz evakuatsiya rejasi ustun turadi).", 'Звучит пожарная тревога. Нажимайте шаги в правильном порядке (план эвакуации вашей школы — главный).'])}</p>
      {SHUFFLE.map((k) => (
        <button key={k} onClick={() => tap(k)} disabled={done.includes(k)}
          className={`block min-h-[44px] w-full rounded-xl border p-2 text-left text-base ${done.includes(k) ? 'border-emerald bg-emerald-soft' : miss === k ? 'border-danger bg-danger-soft' : 'border-line bg-surface-2'}`}>
          {done.includes(k) ? `${done.indexOf(k) + 1}. ` : ''}{pick(lang, EVAC[k])}
        </button>
      ))}
      {miss !== null && <p className="text-sm text-danger">{pick(lang, ["Hali erta: avval oldingi qadamni bajaring.", 'Рано: сначала выполните предыдущий шаг.'])}</p>}
      {done.length === EVAC.length && (
        <p className="rounded-xl bg-emerald-soft p-2 text-sm">{pick(lang, ["To'g'ri! Asosiy g'oya: tinchlik → ro'yxat → xavfsiz chiqish → sanash → xabar.", 'Верно! Главное: спокойствие → список → безопасный выход → пересчёт → доклад.'])}</p>
      )}
      <button onClick={() => { setDone([]); setMiss(null); }} className="min-h-[44px] rounded-xl border border-line px-3 text-base">{pick(lang, ['Qaytadan', 'Заново'])}</button>
    </div>
  );
}

/* ---------------- 4. Summative blueprint: items in proportion to hours (largest remainder) ---------------- */

/** Splits n items across results in proportion to hours; leftover items go to the largest fractional parts
 *  (ties: more hours first, then earlier result). The sum always equals n. */
export function allocateItems(hours: number[], n: number): number[] {
  const total = hours.reduce((a, b) => a + b, 0);
  if (total <= 0 || n <= 0) return hours.map(() => 0);
  const exact = hours.map((h) => (n * h) / total);
  const base = exact.map((x) => Math.floor(x + 1e-9));
  let left = n - base.reduce((a, b) => a + b, 0);
  const order = exact.map((_, i) => i).sort((a, b) => (exact[b] - base[b]) - (exact[a] - base[a]) || hours[b] - hours[a] || a - b);
  for (const i of order) { if (left <= 0) break; base[i]++; left--; }
  return base;
}

function Stepper({ label, v, set, min, max }: { label: string; v: number; set: (n: number) => void; min: number; max: number }) {
  return (
    <div className="flex items-center justify-between gap-2 rounded-xl border border-line bg-surface-2 p-2">
      <span className="text-base">{label}</span>
      <div className="flex items-center gap-1">
        <button onClick={() => set(Math.max(min, v - 1))} className="min-h-[44px] min-w-[44px] rounded-lg border border-line text-base" aria-label={`${label} −`}>−</button>
        <b className="w-8 text-center">{v}</b>
        <button onClick={() => set(Math.min(max, v + 1))} className="min-h-[44px] min-w-[44px] rounded-lg border border-line text-base" aria-label={`${label} +`}>+</button>
      </div>
    </div>
  );
}

const BP_NAMES: T2[] = [['Jadvalli ko\'paytirish', 'Табличное умножение'], ['Bo\'lish', 'Деление'], ['Masalalar', 'Задачи']];

function Blueprint({ lang }: { lang: Locale }) {
  const [hours, setHours] = useState<number[]>([5, 3, 2]);
  const [n, setN] = useState(12);
  const items = allocateItems(hours, n);
  const total = hours.reduce((a, b) => a + b, 0);
  return (
    <div className="space-y-2 text-base text-ink">
      <p className="text-sm text-ink-soft">{pick(lang, ["Har natijaga ajratilgan soat va ishdagi topshiriqlar soni.", 'Часы на каждый результат и число заданий в работе.'])}</p>
      {BP_NAMES.map((nm, i) => (
        <Stepper key={i} label={`${pick(lang, nm)}, ${pick(lang, ['soat', 'ч'])}`} v={hours[i]} min={0} max={12} set={(x) => setHours(hours.map((h, j) => (j === i ? x : h)))} />
      ))}
      <Stepper label={pick(lang, ['Jami topshiriqlar', 'Всего заданий'])} v={n} min={1} max={30} set={setN} />
      <table className="w-full text-sm">
        <thead><tr className="text-ink-soft"><th className="text-left">{pick(lang, ['Natija', 'Результат'])}</th><th>{pick(lang, ['Ulush', 'Доля'])}</th><th>{pick(lang, ['Topshiriq', 'Заданий'])}</th></tr></thead>
        <tbody>
          {BP_NAMES.map((nm, i) => (
            <tr key={i} className="border-t border-line">
              <td className="py-1">{pick(lang, nm)}</td>
              <td className="text-center">{total ? ((n * hours[i]) / total).toFixed(1).replace('.', ',') : '0'}</td>
              <td className="text-center font-semibold">{items[i]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="rounded-xl bg-brand-soft p-2 text-sm text-brand">{pick(lang, ["Qoldiq topshiriqlar eng katta kasr qismli natijaga beriladi. Muhim tayanch natijaga ko'proq berish — asoslangan istisno.", 'Оставшиеся задания отдаются результату с наибольшей дробной частью. Дать больше важному опорному результату — обоснованное исключение.'])}</p>
    </div>
  );
}

/* ---------------- 5. Hinge question: decision by teacher-chosen thresholds ---------------- */

export type HingeBranch = 'go' | 'group' | 'back';
/** Percent of correct answers (rounded) and the branch: ≥ hi → go on, ≥ lo → group, otherwise go back. */
export function hingeDecision(correct: number, total: number, hi: number, lo: number): { pct: number; branch: HingeBranch } {
  const raw = total > 0 ? (correct / total) * 100 : 0;
  const branch: HingeBranch = raw >= hi ? 'go' : raw >= lo ? 'group' : 'back';
  return { pct: Math.round(raw), branch };
}

function Hinge({ lang }: { lang: Locale }) {
  const [total, setTotal] = useState(27);
  const [correct, setCorrect] = useState(17);
  const [hi, setHi] = useState(80);
  const [lo, setLo] = useState(50);
  const c = Math.min(correct, total);
  const r = hingeDecision(c, total, hi, Math.min(lo, hi));
  const text: Record<HingeBranch, T2> = {
    go: ["Davom etish: ko'pchilik tayyor; xato qilganlarga keyingi bosqichda qisqa individual yordam.", 'Продолжать: большинство готово; ошибившимся — короткая индивидуальная помощь на следующем этапе.'],
    group: ["Guruhlash: tayyorlar — qo'llash topshirig'i, qolganlar — o'qituvchi bilan boshqa model; so'ng parallel savol.", 'Группировать: готовые — задание на применение, остальные — другая модель с учителем; затем параллельный вопрос.'],
    back: ["Butun sinf bilan qaytish: boshqa model bilan qayta tushuntirish va yana tekshirish.", 'Вернуться со всем классом: объяснить через другую модель и снова проверить.'],
  };
  const tone = r.branch === 'go' ? 'bg-emerald-soft' : r.branch === 'group' ? 'bg-gold/10 border border-gold/40' : 'bg-danger-soft';
  return (
    <div className="space-y-2 text-base text-ink">
      <Stepper label={pick(lang, ["O'quvchilar", 'Учеников'])} v={total} min={1} max={40} set={setTotal} />
      <Stepper label={pick(lang, ["To'g'ri javob", 'Верных ответов'])} v={c} min={0} max={total} set={setCorrect} />
      <label className="block">
        <span>{pick(lang, ['Davom etish chegarasi', 'Порог «продолжать»'])}: <b>{hi}%</b></span>
        <input type="range" min={50} max={100} step={5} value={hi} onChange={(e) => setHi(+e.target.value)} className="h-8 w-full accent-emerald" />
      </label>
      <label className="block">
        <span>{pick(lang, ['Guruhlash chegarasi', 'Порог «группировать»'])}: <b>{Math.min(lo, hi)}%</b></span>
        <input type="range" min={20} max={80} step={5} value={lo} onChange={(e) => setLo(+e.target.value)} className="h-8 w-full accent-emerald" />
      </label>
      <p className={`rounded-xl p-2 ${tone}`}><b>{r.pct}%</b> — {pick(lang, text[r.branch])}</p>
      <p className="text-sm text-ink-soft">{pick(lang, ["Chegaralar — o'qituvchining oldindan yozgan rejalash qarori, rasmiy me'yor emas.", 'Пороги — заранее записанное решение учителя при планировании, а не официальная норма.'])}</p>
    </div>
  );
}

/* ---------------- 6. UDL: barrier → options by three principles ---------------- */

const UDL_BARRIERS: { b: T2; e: T2; r: T2; a: T2 }[] = [
  { b: ["Ko'rsatma faqat og'zaki va uzun", 'Инструкция только устная и длинная'],
    e: ["Maqsadni boshida rasm bilan ko'rsatish; qadamni bajarganda belgi qo'yish", 'Показать цель картинкой в начале; отмечать выполненный шаг'],
    r: ["Qadamlar doskada raqam va belgilar bilan", 'Шаги на доске с номерами и значками'],
    a: ["Bajarilgan qadamlar kartochkasi; «avval o'zim — sherik — o'qituvchi»", 'Карточка выполненных шагов; «сам — партнёр — учитель»'] },
  { b: ["Matn bola uchun o'qishga qiyin", 'Текст трудно прочитать ребёнку'],
    e: ["Ikki matndan birini tanlash; hayotiy savol bilan boshlash", 'Выбор одного из двух текстов; начать с жизненного вопроса'],
    r: ["Ovoz chiqarib o'qish, katta shrift, tayanch rasmlar, yangi so'zlar lug'ati", 'Чтение вслух, крупный шрифт, опорные картинки, словарик новых слов'],
    a: ["Javobni og'zaki, rasm + so'z yoki gap bilan berish (mezon bir xil)", 'Ответ устно, рисунком + словом или предложением (критерий один)'] },
  { b: ["Faqat yozma javob qabul qilinadi", 'Принимается только письменный ответ'],
    e: ["Tanlov: qaysi shaklda ko'rsatishni o'zi tanlaydi", 'Выбор: ребёнок сам выбирает форму'],
    r: ["Namuna javoblar turli shakllarda", 'Образцы ответов в разных формах'],
    a: ["Og'zaki, sxema, model yoki yozma; tekshirish ro'yxati", 'Устно, схема, модель или письменно; чек-лист'] },
  { b: ["Bola tez charchaydi va voz kechadi", 'Ребёнок быстро устаёт и сдаётся'],
    e: ["Qisqa bosqichlar, oraliq muvaffaqiyatni ko'rsatish, harakatli pauza", 'Короткие этапы, видимые промежуточные успехи, двигательная пауза'],
    r: ["Topshiriqni qismlarga bo'lish, vizual taymer", 'Деление задания на части, визуальный таймер'],
    a: ["Reja varag'i: 3 qadam va belgilash katakchalari", 'Лист плана: 3 шага и клетки для отметок'] },
];

function UdlPicker({ lang }: { lang: Locale }) {
  const [k, setK] = useState(0);
  const x = UDL_BARRIERS[k];
  const rows: [T2, T2][] = [[['Jalb qilish', 'Вовлечение'], x.e], [['Taqdim etish', 'Представление'], x.r], [['Harakat va ifoda', 'Действие и выражение'], x.a]];
  return (
    <div className="space-y-2 text-base text-ink">
      <p className="text-sm text-ink-soft">{pick(lang, ["To'siqni tanlang:", 'Выберите барьер:'])}</p>
      {UDL_BARRIERS.map((u, i) => (
        <button key={i} onClick={() => setK(i)} aria-pressed={k === i}
          className={`block min-h-[44px] w-full rounded-xl border p-2 text-left text-base ${k === i ? 'border-brand bg-brand-soft' : 'border-line bg-surface-2'}`}>{pick(lang, u.b)}</button>
      ))}
      <ul className="space-y-1">
        {rows.map(([h, t], i) => (
          <li key={i} className="rounded-xl border border-line p-2 text-sm"><b>{pick(lang, h)}:</b> {pick(lang, t)}</li>
        ))}
      </ul>
      <p className="text-sm text-ink-soft">{pick(lang, ["Maqsad va mezon hamma uchun bir xil qoladi; yo'llar ko'payadi.", 'Цель и критерий остаются общими; путей становится больше.'])}</p>
    </div>
  );
}

export const W_PED: Record<string, (p: { lang: Locale }) => ReactNode> = {
  'ped-rubric': ({ lang }) => <RubricScorer lang={lang} />,
  'ped-screenday': ({ lang }) => <ScreenDay lang={lang} />,
  'ped-evac': ({ lang }) => <EvacOrder lang={lang} />,
  'ped-blueprint': ({ lang }) => <Blueprint lang={lang} />,
  'ped-hinge': ({ lang }) => <Hinge lang={lang} />,
  'ped-udl': ({ lang }) => <UdlPicker lang={lang} />,
};
