// Batch-7 interactive lesson widgets for this course. Each widget: ({ lang }) => JSX, mobile-first (375px),
// uses only React and tailwind tokens (bg-surface-2, border-line, text-ink, text-ink-soft, brand, emerald, gold, danger).
// Do not import from ../kit (avoids a cycle). Register widgets in the exported record; ids must be unique (read-*).
import { useState, type ReactNode } from 'react';
import type { Locale } from '../../core/types';
import { GENRE_PCT, GENRE_PUPILS, ICON_KEY, MONTH_BOOKS } from '../../content/primary/academy/read4';
import { AUTUMN, BIRDS_REL, BIRDS_RU, BIRDS_UZ, CLOCK_RU, CLOCK_T, CLOCK_UZ, DAYS, DROP, WATER, type Fig } from '../../content/primary/academy/read5';

type W = (p: { lang: Locale }) => ReactNode;
const t = (lang: Locale, uz: string, ru: string) => (lang === 'uz' ? uz : ru);
const fmt = (n: number) => (Number.isFinite(n) ? String(Math.round(n * 10) / 10).replace('.', ',') : '—');

/** Reading-speed calculator: words, seconds, errors → words per minute, correct words per minute, accuracy. */
const ReadSpeed: W = ({ lang }) => {
  const [v, setV] = useState({ n: 96, s: 80, x: 3 });
  const field = (k: keyof typeof v, label: string) => (
    <label className="text-xs text-ink-soft">{label}
      <input inputMode="numeric" value={v[k]} aria-label={label}
        onChange={(e) => setV({ ...v, [k]: Math.max(0, +e.target.value.replace(/\D/g, '') || 0) })}
        className="mt-1 h-11 w-full rounded-xl border border-line bg-surface-2 px-2 text-base font-semibold text-ink" />
    </label>
  );
  const ok = v.n > 0 && v.s > 0 && v.x <= v.n;
  const speed = (v.n / v.s) * 60, good = ((v.n - v.x) / v.s) * 60, acc = ((v.n - v.x) / v.n) * 100;
  return (
    <div>
      <div className="grid grid-cols-3 gap-2">
        {field('n', t(lang, "So'zlar (N)", 'Слова (N)'))}{field('s', t(lang, 'Soniya (t)', 'Секунды (t)'))}{field('x', t(lang, 'Xatolar (X)', 'Ошибки (X)'))}
      </div>
      {ok ? (
        <div className="mt-3 grid grid-cols-1 gap-2 text-sm sm:grid-cols-3">
          <div className="rounded-xl bg-brand-soft p-2"><div className="text-ink-soft">{t(lang, "Tezlik, so'z/daqiqa", 'Скорость, слов/мин')}</div><b className="text-lg">{fmt(speed)}</b></div>
          <div className="rounded-xl bg-emerald-soft p-2"><div className="text-ink-soft">{t(lang, "To'g'ri so'z/daqiqa", 'Правильных слов/мин')}</div><b className="text-lg">{fmt(good)}</b></div>
          <div className="rounded-xl bg-surface-2 p-2"><div className="text-ink-soft">{t(lang, "To'g'rilik", 'Правильность')}</div><b className="text-lg">{fmt(acc)}%</b></div>
        </div>
      ) : <p className="mt-3 rounded-xl bg-danger-soft p-2 text-sm text-danger">{t(lang, "So'zlar va vaqt 0 dan katta, xatolar so'zlardan ko'p bo'lmasin.", 'Слова и время больше 0, ошибок не больше, чем слов.')}</p>}
      <p className="mt-2 text-sm text-ink-soft">{t(lang, 'Eslatma: tezlik faqat mazmun savoli bilan birga baholanadi.', 'Помните: скорость оценивают только вместе с вопросом на понимание.')}</p>
    </div>
  );
};

/** Plot "mountain" of the story about the bridge: tap a point to see the element and the sentence. */
const PLOT: { uz: [string, string]; ru: [string, string]; x: number; y: number }[] = [
  { uz: ['Ekspozitsiya', "(1) qishloq, ariq, eski ko'prik"], ru: ['Экспозиция', '(1) село, арык, старый мостик'], x: 20, y: 150 },
  { uz: ['Tugun', "(2) suv ko'prikni oqizib ketdi"], ru: ['Завязка', '(2) вода унесла мостик'], x: 80, y: 125 },
  { uz: ['Voqealar rivoji', "(3)–(5) aylanma yo'l, qaror, taxta yetmadi"], ru: ['Развитие действия', '(3)–(5) обход, решение, доски не хватило'], x: 145, y: 80 },
  { uz: ['Avj nuqtasi', "(6) Anvar o'z taxtasini olib keldi"], ru: ['Кульминация', '(6) Анвар принёс свою доску'], x: 210, y: 25 },
  { uz: ['Yechim', "(7)–(8) ko'prik tayyor, vaqtida yetib borishdi"], ru: ['Развязка', '(7)–(8) мостик готов, пришли вовремя'], x: 290, y: 135 },
];
const ReadPlot: W = ({ lang }) => {
  const [i, setI] = useState(3);
  const path = PLOT.map((p, k) => `${k ? 'L' : 'M'}${p.x} ${p.y}`).join(' ');
  return (
    <div>
      <svg viewBox="0 0 310 170" className="w-full" role="img" aria-label={t(lang, 'Syujet tog\'i', 'Горка сюжета')}>
        <path d={path} fill="none" strokeWidth="3" className="stroke-brand" />
        {PLOT.map((p, k) => (
          <g key={k} onClick={() => setI(k)} className="cursor-pointer">
            <circle cx={p.x} cy={p.y} r={k === i ? 11 : 8} className={k === i ? 'fill-emerald' : 'fill-surface-2 stroke-brand'} strokeWidth="2" />
            <text x={p.x} y={p.y + 4} textAnchor="middle" className="fill-ink text-[10px] font-bold">{k + 1}</text>
          </g>
        ))}
      </svg>
      <div className="mt-2 flex flex-wrap gap-2">
        {PLOT.map((p, k) => (
          <button key={k} type="button" onClick={() => setI(k)}
            className={`min-h-[44px] rounded-xl border px-3 text-base ${k === i ? 'border-emerald bg-emerald-soft text-ink' : 'border-line bg-surface-2 text-ink-soft'}`}>{k + 1}. {p[lang][0]}</button>
        ))}
      </div>
      <p className="mt-2 rounded-xl bg-brand-soft p-2 text-sm"><b>{PLOT[i][lang][0]}:</b> {PLOT[i][lang][1]}</p>
    </div>
  );
};

/** Class reading data: bar chart ↔ pictogram for books per month, and a pie chart of favourite genres. */
const MONTHS = { uz: ['Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'], ru: ['Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'] };
const GENRES = { uz: ['Ertaklar', 'Sarguzasht', "She'rlar", 'Ilmiy-ommabop'], ru: ['Сказки', 'Приключения', 'Стихи', 'Научно-популярные'] };
const PIE_FILL = ['fill-brand', 'fill-emerald', 'fill-gold', 'fill-danger'];
const ReadChart: W = ({ lang }) => {
  const [view, setView] = useState<'bar' | 'pict' | 'pie'>('bar');
  const [sel, setSel] = useState(2);
  const max = 35, H = 150, bw = 46;
  const tab = (k: typeof view, label: string) => (
    <button type="button" onClick={() => setView(k)} className={`min-h-[44px] flex-1 rounded-xl border px-2 text-base ${view === k ? 'border-brand bg-brand-soft text-ink' : 'border-line bg-surface-2 text-ink-soft'}`}>{label}</button>
  );
  let acc = 0;
  const arcs = GENRE_PCT.map((p, k) => {
    const a0 = (acc / 100) * 2 * Math.PI, a1 = ((acc + p) / 100) * 2 * Math.PI; acc += p;
    const r = 70, cx = 80, cy = 80;
    const x0 = cx + r * Math.sin(a0), y0 = cy - r * Math.cos(a0), x1 = cx + r * Math.sin(a1), y1 = cy - r * Math.cos(a1);
    return <path key={k} d={`M${cx} ${cy} L${x0} ${y0} A${r} ${r} 0 ${p > 50 ? 1 : 0} 1 ${x1} ${y1} Z`} className={`${PIE_FILL[k]} stroke-surface`} strokeWidth="2" onClick={() => setSel(k)} />;
  });
  return (
    <div>
      <div className="mb-3 flex gap-2">{tab('bar', t(lang, 'Ustunli', 'Столбчатая'))}{tab('pict', t(lang, 'Piktogramma', 'Пиктограмма'))}{tab('pie', t(lang, 'Doiraviy', 'Круговая'))}</div>
      {view === 'bar' && (
        <svg viewBox="0 0 300 190" className="w-full" role="img" aria-label={t(lang, "Oylar bo'yicha o'qilgan kitoblar", 'Прочитанные книги по месяцам')}>
          {[0, 10, 20, 30].map((g) => <g key={g}><line x1="30" x2="295" y1={160 - (g / max) * H} y2={160 - (g / max) * H} className="stroke-line" /><text x="24" y={164 - (g / max) * H} textAnchor="end" className="fill-ink-soft text-[10px]">{g}</text></g>)}
          {MONTH_BOOKS.map((b, k) => (
            <g key={k}>
              <rect x={45 + k * 63} y={160 - (b / max) * H} width={bw} height={(b / max) * H} rx="4" className="fill-brand/80" />
              <text x={45 + k * 63 + bw / 2} y={154 - (b / max) * H} textAnchor="middle" className="fill-ink text-[11px] font-bold">{b}</text>
              <text x={45 + k * 63 + bw / 2} y="178" textAnchor="middle" className="fill-ink-soft text-[10px]">{MONTHS[lang][k]}</text>
            </g>
          ))}
        </svg>
      )}
      {view === 'pict' && (
        <div className="space-y-2 text-sm">
          {MONTH_BOOKS.map((b, k) => (
            <div key={k} className="flex items-center gap-2">
              <span className="w-20 shrink-0 text-ink-soft">{MONTHS[lang][k]}</span>
              <span className="flex flex-wrap gap-1" aria-label={`${b / ICON_KEY}`}>{Array.from({ length: b / ICON_KEY }, (_, j) => <span key={j} className="inline-block h-5 w-4 rounded-sm bg-emerald" />)}</span>
            </div>
          ))}
          <p className="rounded-xl bg-surface-2 p-2 text-ink-soft"><span className="mr-1 inline-block h-4 w-3 rounded-sm bg-emerald align-middle" /> = {ICON_KEY} {t(lang, 'ta kitob (shartli belgi)', 'книги (условный знак)')}</p>
        </div>
      )}
      {view === 'pie' && (
        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <svg viewBox="0 0 160 160" className="w-40" role="img" aria-label={t(lang, 'Sevimli janrlar', 'Любимые жанры')}>{arcs}</svg>
          <ul className="w-full space-y-1 text-sm">
            {GENRE_PCT.map((p, k) => (
              <li key={k}><button type="button" onClick={() => setSel(k)} className={`min-h-[40px] w-full rounded-xl px-2 text-left text-base ${sel === k ? 'bg-brand-soft' : ''}`}>
                <span className={`mr-2 inline-block h-3 w-3 rounded-full ${PIE_FILL[k].replace('fill-', 'bg-')}`} />{GENRES[lang][k]} — {p}%</button></li>
            ))}
          </ul>
        </div>
      )}
      {view === 'pie' && <p className="mt-2 text-sm text-ink-soft">{GENRES[lang][sel]}: {GENRE_PCT[sel]}% · {GENRE_PUPILS} = {(GENRE_PCT[sel] * GENRE_PUPILS) / 100} {t(lang, "o'quvchi", 'учеников')}; {t(lang, 'burchak', 'угол')} {GENRE_PCT[sel] * 3.6}°</p>}
      {view !== 'pie' && <p className="mt-2 text-sm text-ink-soft">{t(lang, "Bir xil ma'lumot — ikki ko'rinish: ustun balandligi ham, belgilar soni ham kitoblar sonini bildiradi.", 'Одни и те же данные — два вида: и высота столбика, и число значков показывают число книг.')}</p>}
    </div>
  );
};

/** Source-reliability checklist for two texts on the same topic. */
const CHECKS = {
  uz: ['Muallif yoki tashkilot nomi aytilganmi?', 'Maqsad — xabar berish (sotish yoki ishontirish emas)?', 'Da\'volar dalil yoki manba bilan berilganmi?', "«Hamma», «doim», «3 kunda» kabi mutlaq va'dalar yo'qmi?", "Boshqa ishonchli manba bilan mos keladimi?"],
  ru: ['Назван автор или организация?', 'Цель — сообщить (а не продать или убедить)?', 'Утверждения подкреплены доказательствами или источником?', 'Нет абсолютных обещаний вроде «все», «всегда», «за 3 дня»?', 'Совпадает ли с другим надёжным источником?'],
};
const ANSWERS = { ad: [false, false, false, false, false], nurse: [true, true, true, true, true] };
const ReadSource: W = ({ lang }) => {
  const [txt, setTxt] = useState<'ad' | 'nurse'>('ad');
  const [marks, setMarks] = useState<Record<string, boolean[]>>({ ad: [false, false, false, false, false], nurse: [false, false, false, false, false] });
  const m = marks[txt];
  const score = m.filter(Boolean).length;
  const right = m.every((x, k) => x === ANSWERS[txt][k]);
  return (
    <div>
      <div className="mb-3 flex gap-2">
        {(['ad', 'nurse'] as const).map((k) => (
          <button key={k} type="button" onClick={() => setTxt(k)} className={`min-h-[44px] flex-1 rounded-xl border px-2 text-base ${txt === k ? 'border-brand bg-brand-soft text-ink' : 'border-line bg-surface-2 text-ink-soft'}`}>
            {k === 'ad' ? t(lang, 'Reklama', 'Реклама') : t(lang, 'Hamshira maslahati', 'Совет медсестры')}</button>
        ))}
      </div>
      <ul className="space-y-2">
        {CHECKS[lang].map((q, k) => (
          <li key={k}><label className="flex min-h-[44px] items-center gap-3 rounded-xl border border-line bg-surface-2 px-3 text-base">
            <input type="checkbox" className="h-5 w-5 accent-emerald" checked={m[k]} onChange={() => setMarks({ ...marks, [txt]: m.map((x, j) => (j === k ? !x : x)) })} />
            <span>{q}</span></label></li>
        ))}
      </ul>
      <p className={`mt-3 rounded-xl p-2 text-sm ${score >= 4 ? 'bg-emerald-soft' : score >= 2 ? 'bg-surface-2' : 'bg-danger-soft'}`}>
        {t(lang, 'Belgilangan', 'Отмечено')}: <b>{score}/5</b> — {score >= 4 ? t(lang, 'ishonchli manbaga o\'xshaydi', 'похоже на надёжный источник') : score >= 2 ? t(lang, 'ehtiyot bo\'ling, tekshiring', 'осторожно, проверьте') : t(lang, 'ishonchsiz manba belgilari', 'признаки ненадёжного источника')}.
        {' '}{right ? t(lang, "Baholashingiz matnga mos.", 'Ваша оценка соответствует тексту.') : t(lang, "Matnni qayta o'qib, har bir savolni dalil bilan tekshiring.", 'Перечитайте текст и проверьте каждый пункт по доказательству.')}
      </p>
    </div>
  );
};

/** Sort reading-lesson activities into before / during / after reading. */
const ACTS: { uz: string; ru: string; p: 0 | 1 | 2 }[] = [
  { uz: "Sarlavha va rasmga qarab bashorat qilish", ru: 'Прогноз по заголовку и картинке', p: 0 },
  { uz: "Notanish so'zlarni oldindan tushuntirish", ru: 'Заранее объяснить незнакомые слова', p: 0 },
  { uz: "Klaster: mavzu bo'yicha bilganlarni yozish", ru: 'Кластер: записать, что знаем о теме', p: 0 },
  { uz: "To'xtab o'qish: «Endi nima bo'ladi?»", ru: 'Чтение с остановками: «Что будет дальше?»', p: 1 },
  { uz: "INSERT belgilari bilan hoshiyaga belgi qo'yish", ru: 'Пометки на полях знаками INSERT', p: 1 },
  { uz: "Venn diagrammasida ikki qahramonni solishtirish", ru: 'Сравнить двух героев на диаграмме Венна', p: 2 },
  { uz: "Reja tuzib, qayta hikoya qilish", ru: 'Составить план и пересказать', p: 2 },
  { uz: "Bashoratni matn bilan tekshirish (oxirida)", ru: 'Проверить прогноз по тексту (в конце)', p: 2 },
];
const ReadPhases: W = ({ lang }) => {
  const [ans, setAns] = useState<(number | null)[]>(ACTS.map(() => null));
  const names = [t(lang, 'Oldin', 'До'), t(lang, 'Jarayonda', 'Во время'), t(lang, 'Keyin', 'После')];
  const done = ans.filter((a, k) => a === ACTS[k].p).length;
  return (
    <div>
      <ul className="space-y-2">
        {ACTS.map((a, k) => (
          <li key={k} className="rounded-xl border border-line bg-surface-2 p-2">
            <div className="mb-1 text-base text-ink">{a[lang]}</div>
            <div className="flex gap-1">
              {names.map((n, j) => {
                const chosen = ans[k] === j, good = chosen && j === a.p, bad = chosen && j !== a.p;
                return <button key={j} type="button" onClick={() => setAns(ans.map((x, i) => (i === k ? j : x)))}
                  className={`min-h-[40px] flex-1 rounded-lg border px-1 text-base ${good ? 'border-emerald bg-emerald-soft' : bad ? 'border-danger bg-danger-soft' : 'border-line bg-surface'}`}>{n}</button>;
              })}
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-sm text-ink-soft">{t(lang, "To'g'ri", 'Верно')}: <b>{done}/{ACTS.length}</b></p>
    </div>
  );
};

/* ---------- Batch 8 ---------- */

/** Infographic: tap a day to read litres and drops; switch the axis start (0 or 90) to see how a cut axis exaggerates. */
const ReadInfographic: W = ({ lang }) => {
  const [day, setDay] = useState<number | null>(null);
  const [cut, setCut] = useState(false);
  const base = cut ? 90 : 0, top = 220;
  const h = (v: number) => Math.max(2, ((v - base) / (top - base)) * 100);
  return (
    <div>
      <div className="mb-3 flex gap-2">
        {[false, true].map((c) => (
          <button key={String(c)} type="button" onClick={() => setCut(c)}
            className={`min-h-[44px] flex-1 rounded-xl border px-2 text-base ${cut === c ? 'border-brand bg-brand-soft text-ink' : 'border-line bg-surface-2 text-ink-soft'}`}>
            {c ? t(lang, 'Shkala 90 dan', 'Шкала от 90') : t(lang, 'Shkala 0 dan', 'Шкала от 0')}</button>
        ))}
      </div>
      <div className="flex h-40 items-end gap-1 rounded-xl border border-line bg-surface-2 p-2">
        {WATER.map((v, k) => (
          <button key={k} type="button" onClick={() => setDay(k)} aria-label={DAYS[lang][k]}
            className="flex h-full min-w-[44px] flex-1 flex-col items-center justify-end">
            <span className={`w-full rounded-t-md ${day === k ? 'bg-brand' : 'bg-emerald'}`} style={{ height: `${h(v)}%` }} />
            <span className="mt-1 text-xs text-ink-soft">{DAYS[lang][k].slice(0, 2)}</span>
          </button>
        ))}
      </div>
      <p className="mt-2 rounded-xl bg-surface-2 p-2 text-sm text-ink">
        {day === null
          ? t(lang, "Kunni bosing: litr va tomchi belgilari soni chiqadi (1 tomchi = 30 l).", 'Нажмите на день: появятся литры и число значков-капель (1 капля = 30 л).')
          : `${DAYS[lang][day]}: ${WATER[day]} ${t(lang, 'l', 'л')} = ${fmt(WATER[day] / DROP)} ${t(lang, 'tomchi', 'капли')}`}
      </p>
      <p className="mt-2 text-sm text-ink-soft">
        {cut
          ? t(lang, "O'q 90 dan boshlandi: chorshanba ustuni deyarli yo'qoldi, farqlar bo'rttirildi. Raqamlarni o'qing, ustun bo'yini emas.", 'Ось начинается с 90: столбик среды почти исчез, разница преувеличена. Читайте числа, а не высоту столбиков.')
          : t(lang, "O'q 0 dan: ustunlar bo'yi qiymatlarga mutanosib.", 'Ось от 0: высота столбиков пропорциональна значениям.')}
      </p>
    </div>
  );
};

/** Sequence: tap the sentences in the order the events happened (sentences describing the same moment may go in either order). */
const ReadSequence: W = ({ lang }) => {
  const [picked, setPicked] = useState<number[]>([]);
  const [miss, setMiss] = useState<number | null>(null);
  const S = lang === 'uz' ? CLOCK_UZ : CLOCK_RU;
  const last = picked.length ? CLOCK_T[picked[picked.length - 1]] : -1;
  const earliest = Math.min(...S.map((_, k) => k).filter((k) => !picked.includes(k)).map((k) => CLOCK_T[k]));
  const tap = (k: number) => {
    if (picked.includes(k)) return;
    if (CLOCK_T[k] >= last && CLOCK_T[k] === earliest) { setPicked([...picked, k]); setMiss(null); } else setMiss(k);
  };
  const done = picked.length === S.length;
  return (
    <div>
      <ul className="space-y-2">
        {S.map((s, k) => {
          const n = picked.indexOf(k);
          return (
            <li key={k}>
              <button type="button" onClick={() => tap(k)}
                className={`flex min-h-[44px] w-full items-start gap-2 rounded-xl border p-2 text-left text-base ${n >= 0 ? 'border-emerald bg-emerald-soft' : miss === k ? 'border-danger bg-danger-soft' : 'border-line bg-surface-2'}`}>
                <span className="w-6 shrink-0 font-semibold text-ink">{n >= 0 ? n + 1 : `(${k + 1})`}</span><span className="text-ink">{s}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="mt-2 text-sm text-ink-soft">
        {done
          ? t(lang, "Tayyor! Voqealar tartibi matn tartibidan farq qiladi: hikoya oxiridan boshlanib, orqaga qaytadi.", 'Готово! Порядок событий отличается от порядка в тексте: рассказ начинается с конца и возвращается назад.')
          : miss !== null
            ? t(lang, "Bu voqea keyinroq bo'lgan. Vaqt so'zlarini qidiring: «bir oy oldin», «o'shanda», «keyingi hafta».", 'Это случилось позже. Ищите слова времени: «месяц назад», «тогда», «на следующей неделе».')
            : t(lang, "Eng birinchi bo'lgan voqeadan boshlang.", 'Начните с самого раннего события.')}
      </p>
      <button type="button" onClick={() => { setPicked([]); setMiss(null); }} className="mt-2 min-h-[44px] rounded-xl border border-line bg-surface-2 px-3 text-base text-ink-soft">
        {t(lang, 'Qaytadan', 'Заново')}</button>
    </div>
  );
};

/** Relevance: pick a reading purpose, mark the sentences that serve it, then check. */
const ReadRelevance: W = ({ lang }) => {
  type P = keyof typeof BIRDS_REL;
  const [p, setP] = useState<P>('feeder');
  const [mark, setMark] = useState<number[]>([]);
  const [shown, setShown] = useState(false);
  const S = lang === 'uz' ? BIRDS_UZ : BIRDS_RU;
  const goals: Record<P, string> = {
    feeder: t(lang, 'Oziqlantirgich yasash', 'Сделать кормушку'),
    food: t(lang, 'Nima bilan boqish', 'Чем кормить'),
    why: t(lang, 'Nega yordam kerak', 'Зачем помогать'),
  };
  const key = BIRDS_REL[p];
  const right = mark.filter((n) => key.includes(n)).length, extra = mark.filter((n) => !key.includes(n)).length;
  return (
    <div>
      <div className="mb-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
        {(Object.keys(goals) as P[]).map((g) => (
          <button key={g} type="button" onClick={() => { setP(g); setMark([]); setShown(false); }}
            className={`min-h-[44px] rounded-xl border px-2 text-base ${p === g ? 'border-brand bg-brand-soft text-ink' : 'border-line bg-surface-2 text-ink-soft'}`}>{goals[g]}</button>
        ))}
      </div>
      <ul className="space-y-2">
        {S.map((s, k) => {
          const n = k + 1, on = mark.includes(n), good = shown && key.includes(n), bad = shown && on && !key.includes(n);
          return (
            <li key={k}>
              <button type="button" onClick={() => { setShown(false); setMark(on ? mark.filter((x) => x !== n) : [...mark, n]); }}
                className={`flex min-h-[44px] w-full gap-2 rounded-xl border p-2 text-left text-base ${bad ? 'border-danger bg-danger-soft' : good ? 'border-emerald bg-emerald-soft' : on ? 'border-brand bg-brand-soft' : 'border-line bg-surface-2'}`}>
                <span className="w-6 shrink-0 font-semibold">({n})</span><span className="text-ink">{s}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <button type="button" onClick={() => setShown(true)} className="mt-3 min-h-[44px] w-full rounded-xl border border-brand bg-brand-soft px-3 text-base text-ink">
        {t(lang, 'Tekshirish', 'Проверить')}</button>
      {shown && (
        <p className={`mt-2 rounded-xl p-2 text-sm ${right === key.length && extra === 0 ? 'bg-emerald-soft' : 'bg-surface-2'}`}>
          {t(lang, 'Kerakli', 'Нужных')}: <b>{right}/{key.length}</b>, {t(lang, 'ortiqcha', 'лишних')}: <b>{extra}</b>.{' '}
          {t(lang, "Har bir gapga savol bering: «Bu maqsadimga yordam beradimi?»", 'Задайте каждому предложению вопрос: «Помогает ли это моей цели?»')}
        </p>
      )}
    </div>
  );
};

/** Figurative language: classify each sentence as simile, personification, epithet or hyperbole. */
const ReadFigure: W = ({ lang }) => {
  const [ans, setAns] = useState<(Fig | null)[]>(AUTUMN.map(() => null));
  const names: [Fig, string][] = [
    ['simile', t(lang, "O'xshatish", 'Сравнение')], ['person', t(lang, 'Jonlantirish', 'Олицетворение')],
    ['epithet', t(lang, 'Sifatlash', 'Эпитет')], ['hyper', t(lang, "Mubolag'a", 'Гипербола')],
  ];
  const done = ans.filter((a, k) => a === AUTUMN[k].f).length;
  return (
    <div>
      <ul className="space-y-2">
        {AUTUMN.map((a, k) => (
          <li key={k} className="rounded-xl border border-line bg-surface-2 p-2">
            <div className="mb-1 text-base text-ink">{a[lang]}</div>
            <div className="grid grid-cols-2 gap-1">
              {names.map(([f, n]) => {
                const chosen = ans[k] === f, good = chosen && f === a.f, bad = chosen && f !== a.f;
                return <button key={f} type="button" onClick={() => setAns(ans.map((x, i) => (i === k ? f : x)))}
                  className={`min-h-[44px] rounded-lg border px-1 text-base ${good ? 'border-emerald bg-emerald-soft' : bad ? 'border-danger bg-danger-soft' : 'border-line bg-surface'}`}>{n}</button>;
              })}
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-sm text-ink-soft">{t(lang, "To'g'ri", 'Верно')}: <b>{done}/{AUTUMN.length}</b>.{' '}
        {t(lang, "Maslahat: «-dek», «xuddi», «kabi» — o'xshatish belgisi; jonsiz narsa odamdek ish qilsa — jonlantirish.", 'Подсказка: «как», «словно», «будто» — признак сравнения; неживое действует как человек — олицетворение.')}</p>
    </div>
  );
};

export const W_READ: Record<string, (p: { lang: Locale }) => ReactNode> = {
  'read-speed': ReadSpeed, 'read-plot': ReadPlot, 'read-chart': ReadChart, 'read-source': ReadSource, 'read-phases': ReadPhases,
  'read-infographic': ReadInfographic, 'read-sequence': ReadSequence, 'read-relevance': ReadRelevance, 'read-figure': ReadFigure,
};
