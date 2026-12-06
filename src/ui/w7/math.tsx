// Batch-7 interactive lesson widgets for this course. Each widget: ({ lang }) => JSX, mobile-first (375px),
// uses only React and tailwind tokens (bg-surface-2, border-line, text-ink, text-ink-soft, brand, emerald, gold, danger).
// Do not import from ../kit (avoids a cycle). Register widgets in the exported record; ids must be unique (math-*).
import { useState, type ReactNode } from 'react';
import type { Locale } from '../../core/types';

function Slider({ label, v, set, min, max, step = 1 }: { label: string; v: number; set: (n: number) => void; min: number; max: number; step?: number }) {
  return (
    <label className="flex items-center gap-3 text-base text-ink">
      <span className="w-28 shrink-0">{label}: <b>{v}</b></span>
      <input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(+e.target.value)} className="h-8 flex-1 accent-emerald" aria-label={label} />
    </label>
  );
}

/** Angle 0–360°: drag the slider, see the angle, its arc and its type. */
function AngleType({ lang }: { lang: Locale }) {
  const [a, setA] = useState(60);
  const uz = lang === 'uz';
  const kind =
    a === 0 ? (uz ? "Nol burchak (tomonlar ustma-ust)" : 'Нулевой угол (стороны совпали)')
      : a < 90 ? (uz ? "O'tkir burchak (90° dan kichik)" : 'Острый угол (меньше 90°)')
        : a === 90 ? (uz ? "To'g'ri burchak (90°)" : 'Прямой угол (90°)')
          : a < 180 ? (uz ? "O'tmas burchak (90° dan katta, 180° dan kichik)" : 'Тупой угол (больше 90°, меньше 180°)')
            : a === 180 ? (uz ? 'Yoyiq burchak (180°)' : 'Развёрнутый угол (180°)')
              : a < 360 ? (uz ? "180° dan katta burchak (boshlang'ich sinfda o'rganilmaydi)" : 'Угол больше 180° (в начальной школе не изучается)')
                : (uz ? "To'la burchak (360°, to'liq aylanish)" : 'Полный угол (360°, полный оборот)');
  const cx = 150, cy = 110, R = 90, r = 34;
  const rad = (a * Math.PI) / 180;
  const ex = cx + R * Math.cos(rad), ey = cy - R * Math.sin(rad);
  const ax = cx + r * Math.cos(rad), ay = cy - r * Math.sin(rad);
  const large = a > 180 ? 1 : 0;
  const arc = a >= 360 ? `M ${cx + r} ${cy} A ${r} ${r} 0 1 0 ${cx - r} ${cy} A ${r} ${r} 0 1 0 ${cx + r} ${cy}` : `M ${cx + r} ${cy} A ${r} ${r} 0 ${large} 0 ${ax} ${ay}`;
  return (
    <div>
      <svg viewBox="0 0 300 220" className="w-full" role="img" aria-label={`${a}°`}>
        <rect x="2" y="2" width="296" height="216" rx="14" className="fill-surface-2 stroke-line" />
        {a > 0 && <path d={arc} fill="none" strokeWidth="3" className="stroke-gold" />}
        {a === 90 && <path d={`M ${cx + 16} ${cy} L ${cx + 16} ${cy - 16} L ${cx} ${cy - 16}`} fill="none" strokeWidth="2" className="stroke-ink" />}
        <line x1={cx} y1={cy} x2={cx + R} y2={cy} strokeWidth="4" strokeLinecap="round" className="stroke-brand" />
        <line x1={cx} y1={cy} x2={ex} y2={ey} strokeWidth="4" strokeLinecap="round" className="stroke-emerald" />
        <circle cx={cx} cy={cy} r="5" className="fill-ink" />
        <text x={cx - 10} y={cy + 22} className="fill-ink text-[15px] font-bold" textAnchor="middle">O</text>
        <text x={150} y={206} className="fill-ink text-[18px] font-bold" textAnchor="middle">{a}°</text>
      </svg>
      <Slider label={uz ? 'Burchak' : 'Угол'} v={a} set={setA} min={0} max={360} step={5} />
      <p className="mt-2 rounded-xl bg-brand-soft p-2 text-base font-semibold text-brand">{kind}</p>
      <p className="mt-1 text-sm text-ink-soft">{uz ? `Qo'shni burchak (yoyiq burchakkacha): 180° − ${Math.min(a, 180)}° = ${180 - Math.min(a, 180)}°` : `Дополнение до развёрнутого угла: 180° − ${Math.min(a, 180)}° = ${180 - Math.min(a, 180)}°`}</p>
    </div>
  );
}

/** Tree of possibilities: 2 or 3 choices in a row, the number of branches multiplies. */
function ChoiceTree({ lang }: { lang: Locale }) {
  const uz = lang === 'uz';
  const [n1, setN1] = useState(3);
  const [n2, setN2] = useState(2);
  const [n3, setN3] = useState(2);
  const [three, setThree] = useState(false);
  const levels = three ? [n1, n2, n3] : [n1, n2];
  const total = levels.reduce((p, x) => p * x, 1);
  const W = 320, H = three ? 230 : 170;
  const draw = total <= 36;
  // nodes per level: level k has prod(levels[0..k]) nodes
  const nodes: { x: number; y: number; parent?: number }[][] = [[{ x: W / 2, y: 18 }]];
  if (draw) {
    levels.forEach((n, k) => {
      const prev = nodes[k];
      const count = prev.length * n;
      const row: { x: number; y: number; parent?: number }[] = [];
      for (let i = 0; i < count; i++) row.push({ x: ((i + 0.5) * (W - 10)) / count + 5, y: 18 + (k + 1) * (three ? 65 : 70), parent: Math.floor(i / n) });
      nodes.push(row);
    });
  }
  const names = uz ? ["1-tanlov (ko'ylak)", '2-tanlov (shim)', '3-tanlov (bosh kiyim)'] : ['1-й выбор (рубашка)', '2-й выбор (брюки)', '3-й выбор (головной убор)'];
  return (
    <div>
      {draw ? (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={String(total)}>
          {nodes.slice(1).map((row, k) => row.map((p, i) => <line key={`${k}-${i}`} x1={nodes[k][p.parent!].x} y1={nodes[k][p.parent!].y} x2={p.x} y2={p.y} strokeWidth="1.5" className="stroke-line" />))}
          {nodes.map((row, k) => row.map((p, i) => <circle key={`c${k}-${i}`} cx={p.x} cy={p.y} r={k === 0 ? 7 : k === levels.length ? 4 : 6} className={k === 0 ? 'fill-ink' : k === levels.length ? 'fill-emerald' : 'fill-brand'} />))}
        </svg>
      ) : (
        <p className="rounded-xl bg-surface-2 p-3 text-base text-ink-soft">{uz ? "Shoxlar juda ko'p — daraxtni chizish o'rniga ko'paytiramiz." : 'Ветвей слишком много — вместо рисования дерева умножаем.'}</p>
      )}
      <div className="mt-2 space-y-1">
        <Slider label={names[0]} v={n1} set={setN1} min={1} max={4} />
        <Slider label={names[1]} v={n2} set={setN2} min={1} max={4} />
        {three && <Slider label={names[2]} v={n3} set={setN3} min={1} max={4} />}
      </div>
      <label className="mt-2 flex items-center gap-2 text-base text-ink">
        <input type="checkbox" checked={three} onChange={(e) => setThree(e.target.checked)} className="h-5 w-5 accent-emerald" />
        {uz ? 'Uchinchi tanlovni qo\'shish' : 'Добавить третий выбор'}
      </label>
      <p className="mt-2 rounded-xl bg-emerald-soft p-2 text-base font-semibold text-ink">{levels.join(' · ')} = {total} {uz ? 'ta imkoniyat (yashil uchlar)' : 'вариантов (зелёные концы ветвей)'}</p>
    </div>
  );
}

/** Rectangular box: change a, b, c and see volume (unit cubes), surface area and total edge length. */
function BoxVolume({ lang }: { lang: Locale }) {
  const uz = lang === 'uz';
  const [a, setA] = useState(4);
  const [b, setB] = useState(3);
  const [c, setC] = useState(2);
  const u = 22, dx = 0.5 * u, dy = 0.4 * u;
  const ox = 30, oy = 40 + b * dy + c * u;
  // front face a × c, depth b drawn obliquely
  const P = (x: number, y: number, z: number) => [ox + x * u + y * dx, oy - z * u - y * dy] as const;
  const poly = (pts: (readonly [number, number])[]) => pts.map((p) => p.join(',')).join(' ');
  const H = 40 + 6 * dy + 6 * u + 20;
  return (
    <div>
      <svg viewBox={`0 0 ${ox + 6 * u + 6 * dx + 20} ${H}`} className="w-full" role="img" aria-label={`${a}×${b}×${c}`}>
        <polygon points={poly([P(0, 0, c), P(a, 0, c), P(a, b, c), P(0, b, c)])} className="fill-emerald/30 stroke-emerald" />
        <polygon points={poly([P(a, 0, 0), P(a, b, 0), P(a, b, c), P(a, 0, c)])} className="fill-brand/20 stroke-brand" />
        <polygon points={poly([P(0, 0, 0), P(a, 0, 0), P(a, 0, c), P(0, 0, c)])} className="fill-gold/20 stroke-gold" />
        {Array.from({ length: a - 1 }, (_, i) => <line key={`x${i}`} x1={P(i + 1, 0, 0)[0]} y1={P(i + 1, 0, 0)[1]} x2={P(i + 1, 0, c)[0]} y2={P(i + 1, 0, c)[1]} className="stroke-gold" strokeWidth="0.8" />)}
        {Array.from({ length: c - 1 }, (_, i) => <line key={`z${i}`} x1={P(0, 0, i + 1)[0]} y1={P(0, 0, i + 1)[1]} x2={P(a, 0, i + 1)[0]} y2={P(a, 0, i + 1)[1]} className="stroke-gold" strokeWidth="0.8" />)}
      </svg>
      <div className="space-y-1">
        <Slider label={uz ? "Bo'yi a" : 'Длина a'} v={a} set={setA} min={1} max={6} />
        <Slider label={uz ? 'Eni b' : 'Ширина b'} v={b} set={setB} min={1} max={6} />
        <Slider label={uz ? 'Balandligi c' : 'Высота c'} v={c} set={setC} min={1} max={6} />
      </div>
      <div className="mt-2 grid grid-cols-1 gap-2 text-base sm:grid-cols-3">
        <div className="rounded-xl bg-emerald-soft p-2"><div className="text-sm text-ink-soft">{uz ? 'Hajm (birlik kubchalar)' : 'Объём (единичные кубики)'}</div><b>V = {a}·{b}·{c} = {a * b * c}</b></div>
        <div className="rounded-xl bg-brand-soft p-2"><div className="text-sm text-ink-soft">{uz ? 'Sirt yuzasi (6 ta yoq)' : 'Площадь поверхности (6 граней)'}</div><b>S = 2·({a * b}+{b * c}+{a * c}) = {2 * (a * b + b * c + a * c)}</b></div>
        <div className="rounded-xl bg-surface-2 p-2"><div className="text-sm text-ink-soft">{uz ? "12 ta qirra uzunligi yig'indisi" : 'Сумма длин 12 рёбер'}</div><b>4·({a}+{b}+{c}) = {4 * (a + b + c)}</b></div>
      </div>
      <p className="mt-2 text-sm text-ink-soft">{uz ? `Pastki qatlamda ${a}·${b} = ${a * b} ta kubcha, qatlamlar soni ${c} — shuning uchun hajm ko'paytirish bilan topiladi.` : `В нижнем слое ${a}·${b} = ${a * b} кубиков, слоёв ${c} — поэтому объём находят умножением.`}</p>
    </div>
  );
}

/* ---------------- Batch 8 widgets ---------------- */

const dec = (n: number, digits = 2) => n.toFixed(digits).replace('.', ',');
const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

function Btn({ onClick, children, active = false }: { onClick: () => void; children: ReactNode; active?: boolean }) {
  return (
    <button type="button" onClick={onClick}
      className={`min-h-[44px] rounded-xl border px-3 text-base font-semibold ${active ? 'border-brand bg-brand text-white' : 'border-line bg-surface-2 text-ink'}`}>
      {children}
    </button>
  );
}

/** 10 × 10 grid: shaded cells as a decimal, a common fraction and a percent. */
function DecimalGrid({ lang }: { lang: Locale }) {
  const uz = lang === 'uz';
  const [n, setN] = useState(35);
  const tenths = Math.floor(n / 10), hundredths = n % 10;
  return (
    <div>
      <svg viewBox="0 0 220 220" className="mx-auto w-full max-w-[300px]" role="img" aria-label={dec(n / 100)}>
        {Array.from({ length: 100 }, (_, i) => {
          const col = Math.floor(i / 10), row = i % 10;
          return <rect key={i} x={10 + col * 20} y={10 + row * 20} width="20" height="20" strokeWidth="1"
            className={i < n ? (col < tenths ? 'fill-emerald/60 stroke-line' : 'fill-gold/60 stroke-line') : 'fill-surface-2 stroke-line'} />;
        })}
      </svg>
      <Slider label={uz ? 'Kataklar' : 'Клетки'} v={n} set={setN} min={0} max={100} />
      <div className="mt-2 grid grid-cols-1 gap-2 text-base sm:grid-cols-3">
        <div className="rounded-xl bg-emerald-soft p-2"><div className="text-sm text-ink-soft">{uz ? "O'nli kasr" : 'Десятичная дробь'}</div><b>{dec(n / 100)}</b></div>
        <div className="rounded-xl bg-brand-soft p-2"><div className="text-sm text-ink-soft">{uz ? 'Oddiy kasr' : 'Обыкновенная дробь'}</div><b>{n}/100</b></div>
        <div className="rounded-xl bg-surface-2 p-2"><div className="text-sm text-ink-soft">{uz ? 'Foiz' : 'Процент'}</div><b>{n} %</b></div>
      </div>
      <p className="mt-2 text-sm text-ink-soft">{uz
        ? `${tenths} ta to'liq ustun — ${tenths} ta o'ndan bir (yashil), yana ${hundredths} ta katak — ${hundredths} ta yuzdan bir (sariq).`
        : `${tenths} полных столбцов — ${tenths} десятых (зелёные), ещё ${hundredths} клеток — ${hundredths} сотых (жёлтые).`}</p>
    </div>
  );
}

/** Percentage bar: the whole is 100 %, the shaded part is p % of it. */
function PercentBar({ lang }: { lang: Locale }) {
  const uz = lang === 'uz';
  const [whole, setWhole] = useState(240);
  const [p, setP] = useState(15);
  const part = (whole * p) / 100;
  return (
    <div>
      <svg viewBox="0 0 300 70" className="w-full" role="img" aria-label={`${p}%`}>
        <rect x="5" y="10" width="290" height="30" rx="8" className="fill-surface-2 stroke-line" />
        <rect x="5" y="10" width={(290 * p) / 100} height="30" rx="8" className="fill-emerald/60" />
        {Array.from({ length: 9 }, (_, i) => <line key={i} x1={5 + 29 * (i + 1)} y1="10" x2={5 + 29 * (i + 1)} y2="40" strokeWidth="1" className="stroke-line" />)}
        <text x="5" y="60" className="fill-ink text-[12px]">0 %</text>
        <text x="295" y="60" textAnchor="end" className="fill-ink text-[12px]">100 % = {whole}</text>
      </svg>
      <Slider label={uz ? 'Butun' : 'Целое'} v={whole} set={setWhole} min={20} max={1000} step={20} />
      <Slider label={uz ? 'Foiz' : 'Процент'} v={p} set={setP} min={0} max={100} />
      <p className="mt-2 rounded-xl bg-brand-soft p-2 text-base font-semibold text-ink">
        1 % = {whole} : 100 = {dec(whole / 100)}; {p} % = {dec(whole / 100)} · {p} = {Number.isInteger(part) ? part : dec(part)}
      </p>
    </div>
  );
}

/** Direct / inverse proportionality: table and points for k and x = 1..6. */
function PropGraph({ lang }: { lang: Locale }) {
  const uz = lang === 'uz';
  const [inverse, setInverse] = useState(false);
  const [k, setK] = useState(6);
  const xs = [1, 2, 3, 4, 6];
  const ys = xs.map((x) => (inverse ? (k * 6) / x : k * x));
  const maxY = Math.max(...ys);
  const px = (x: number) => 30 + (x / 6) * 260, py = (y: number) => 170 - (y / maxY) * 150;
  const fmt = (y: number) => (Number.isInteger(y) ? String(y) : dec(y, 1));
  return (
    <div>
      <div className="mb-2 flex flex-wrap gap-2">
        <Btn active={!inverse} onClick={() => setInverse(false)}>{uz ? "To'g'ri: y = k·x" : 'Прямая: y = k·x'}</Btn>
        <Btn active={inverse} onClick={() => setInverse(true)}>{uz ? 'Teskari: x·y = const' : 'Обратная: x·y = const'}</Btn>
      </div>
      <svg viewBox="0 0 300 190" className="w-full" role="img" aria-label="graph">
        <line x1="30" y1="170" x2="295" y2="170" strokeWidth="1.5" className="stroke-ink" />
        <line x1="30" y1="170" x2="30" y2="10" strokeWidth="1.5" className="stroke-ink" />
        {!inverse && <line x1={px(0)} y1={py(0)} x2={px(6)} y2={py(k * 6)} strokeWidth="1.5" strokeDasharray="4 3" className="stroke-brand" />}
        {xs.map((x, i) => <circle key={x} cx={px(x)} cy={py(ys[i])} r="5" className="fill-emerald" />)}
        {xs.map((x) => <text key={`t${x}`} x={px(x)} y="185" textAnchor="middle" className="fill-ink text-[11px]">{x}</text>)}
      </svg>
      <Slider label="k" v={k} set={setK} min={1} max={10} />
      <div className="mt-2 overflow-x-auto">
        <table className="w-full text-center text-base text-ink">
          <tbody>
            <tr><th className="p-1">x</th>{xs.map((x) => <td key={x} className="p-1">{x}</td>)}</tr>
            <tr><th className="p-1">y</th>{ys.map((y, i) => <td key={i} className="p-1">{fmt(y)}</td>)}</tr>
            <tr><th className="p-1">{inverse ? 'x·y' : 'y : x'}</th>{xs.map((x, i) => <td key={x} className="p-1 font-semibold text-emerald">{fmt(inverse ? x * ys[i] : ys[i] / x)}</td>)}</tr>
          </tbody>
        </table>
      </div>
      <p className="mt-1 text-sm text-ink-soft">{inverse
        ? (uz ? "Ko'paytma o'zgarmas: x necha marta ortsa, y shuncha marta kamayadi; nuqtalar egri chiziqda." : 'Произведение постоянно: x растёт во сколько-то раз — y во столько же раз убывает; точки на кривой.')
        : (uz ? "Nisbat o'zgarmas: nuqtalar koordinatalar boshidan o'tuvchi to'g'ri chiziqda." : 'Отношение постоянно: точки лежат на прямой, проходящей через начало координат.')}</p>
    </div>
  );
}

/** Joint work: times t1, t2 alone → shares per hour add up → time together. */
function WorkRate({ lang }: { lang: Locale }) {
  const uz = lang === 'uz';
  const [t1, setT1] = useState(6);
  const [t2, setT2] = useState(3);
  const L = (t1 * t2) / gcd(t1, t2); // whole job = L "buckets"
  const r1 = L / t1, r2 = L / t2;
  const together = L / (r1 + r2);
  const g = gcd(L, r1 + r2);
  const hours = Math.floor(together), minutes = Math.round((together - hours) * 60);
  return (
    <div>
      <Slider label={uz ? '1-si (soat)' : '1-й (ч)'} v={t1} set={setT1} min={1} max={12} />
      <Slider label={uz ? '2-si (soat)' : '2-й (ч)'} v={t2} set={setT2} min={1} max={12} />
      <svg viewBox="0 0 300 70" className="mt-2 w-full" role="img" aria-label="rate">
        <rect x="5" y="10" width="290" height="24" rx="6" className="fill-surface-2 stroke-line" />
        <rect x="5" y="10" width={(290 * r1) / L} height="24" className="fill-emerald/60" />
        <rect x={5 + (290 * r1) / L} y="10" width={Math.min((290 * r2) / L, 290 - (290 * r1) / L)} height="24" className="fill-gold/60" />
        <text x="5" y="55" className="fill-ink text-[12px]">{uz ? '1 soatda bajarilgan qism' : 'Часть работы за 1 час'}: 1/{t1} + 1/{t2}</text>
      </svg>
      <p className="mt-2 rounded-xl bg-brand-soft p-2 text-base font-semibold text-ink">
        1/{t1} + 1/{t2} = {(r1 + r2) / g}/{L / g} → {uz ? 'birga' : 'вместе'}: {L / g}/{(r1 + r2) / g} {uz ? 'soat' : 'ч'} ≈ {hours} {uz ? 'soat' : 'ч'} {minutes} {uz ? 'min' : 'мин'}
      </p>
      <p className="mt-1 text-sm text-ink-soft">{uz
        ? `Ishni ${L} ta «chelak» deb olsak: soatiga ${r1} va ${r2} chelak, birga ${r1 + r2}. Birgalikdagi vaqt har bir alohida vaqtdan kam.`
        : `Пусть работа — ${L} «вёдер»: в час ${r1} и ${r2}, вместе ${r1 + r2}. Совместное время меньше каждого отдельного.`}</p>
    </div>
  );
}

/** "House" graph: trace it without lifting the pencil; vertex degrees are shown. */
const HOUSE_V: Record<string, [number, number]> = { A: [50, 190], B: [210, 190], C: [210, 80], D: [50, 80], O: [130, 135], E: [130, 20] };
const HOUSE_E: [string, string][] = [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['A', 'O'], ['O', 'C'], ['B', 'O'], ['O', 'D'], ['D', 'E'], ['E', 'C']];
function EulerGraph({ lang }: { lang: Locale }) {
  const uz = lang === 'uz';
  const [path, setPath] = useState<string[]>([]);
  const [used, setUsed] = useState<number[]>([]);
  const [msg, setMsg] = useState('');
  const deg = (v: string) => HOUSE_E.filter((e) => e.includes(v)).length;
  const tap = (v: string) => {
    if (path.length === 0) { setPath([v]); setMsg(''); return; }
    const cur = path[path.length - 1];
    const k = HOUSE_E.findIndex((e, i) => !used.includes(i) && ((e[0] === cur && e[1] === v) || (e[1] === cur && e[0] === v)));
    if (k < 0) { setMsg(uz ? `${cur} dan ${v} ga ishlatilmagan chiziq yo'q.` : `Из ${cur} в ${v} нет неиспользованной линии.`); return; }
    setUsed([...used, k]); setPath([...path, v]); setMsg('');
  };
  const done = used.length === HOUSE_E.length;
  const cur = path[path.length - 1];
  const stuck = path.length > 0 && !done && !HOUSE_E.some((e, i) => !used.includes(i) && e.includes(cur));
  return (
    <div>
      <svg viewBox="0 0 260 215" className="w-full max-w-sm" role="img" aria-label={uz ? 'Uycha grafi' : 'Граф «домик»'}>
        {HOUSE_E.map(([a, b], i) => (
          <line key={i} x1={HOUSE_V[a][0]} y1={HOUSE_V[a][1]} x2={HOUSE_V[b][0]} y2={HOUSE_V[b][1]} strokeWidth={used.includes(i) ? 5 : 2}
            className={used.includes(i) ? 'stroke-emerald' : 'stroke-line'} />
        ))}
        {Object.entries(HOUSE_V).map(([v, [x, y]]) => (
          <g key={v} onClick={() => tap(v)} className="cursor-pointer">
            <circle cx={x} cy={y} r="17" className={v === cur ? 'fill-brand' : deg(v) % 2 ? 'fill-gold-soft stroke-gold' : 'fill-surface-2 stroke-line'} strokeWidth="2" />
            <text x={x} y={y + 5} textAnchor="middle" className={`text-[14px] font-bold ${v === cur ? 'fill-white' : 'fill-ink'}`}>{v}</text>
            <text x={x + 20} y={y - 12} className="fill-ink-soft text-[11px]">{deg(v)}</text>
          </g>
        ))}
      </svg>
      <div className="mt-2 flex flex-wrap gap-2">
        {Object.keys(HOUSE_V).map((v) => <Btn key={v} onClick={() => tap(v)} active={v === cur}>{v}</Btn>)}
        <Btn onClick={() => { setPath([]); setUsed([]); setMsg(''); }}>{uz ? 'Qaytadan' : 'Сначала'}</Btn>
      </div>
      <p className="mt-2 rounded-xl bg-brand-soft p-2 text-base font-semibold text-ink">
        {uz ? "Yo'l" : 'Путь'}: {path.join(' → ') || '—'} · {used.length}/{HOUSE_E.length}
        {done ? (uz ? ' — shakl chizildi!' : ' — фигура нарисована!') : stuck ? (uz ? " — yo'l berk; boshqa uchdan boshlang." : ' — тупик; начните с другой вершины.') : ''}
      </p>
      {msg && <p className="mt-1 text-sm text-ink">{msg}</p>}
      <p className="mt-1 text-sm text-ink-soft">{uz
        ? "Kichik raqam — uchning darajasi (undan chiqadigan chiziqlar soni). Toq darajali uchlar (sariq) ikkita: A va B. Chizishni shulardan birida boshlang."
        : 'Маленькое число — степень вершины (сколько линий из неё выходит). Вершин нечётной степени (жёлтые) две: A и B. Начинайте рисовать с одной из них.'}</p>
    </div>
  );
}

/** Two unmarked jugs: fill, empty, pour; the history shows every state. */
function Jugs({ lang }: { lang: Locale }) {
  const uz = lang === 'uz';
  const [a, setA0] = useState(9);
  const [b, setB0] = useState(4);
  const [hist, setHist] = useState<[number, number][]>([[0, 0]]);
  const [x, y] = hist[hist.length - 1];
  const go = (s: [number, number]) => { if (s[0] !== x || s[1] !== y) setHist([...hist, s]); };
  const setA = (n: number) => { setA0(n); setHist([[0, 0]]); };
  const setB = (n: number) => { setB0(n); setHist([[0, 0]]); };
  const pAB = Math.min(x, b - y), pBA = Math.min(y, a - x);
  const g = gcd(a, b);
  const jug = (cap: number, v: number, X: number, name: string) => (
    <g>
      <rect x={X} y={20} width="60" height={cap * 12} rx="4" className="fill-surface-2 stroke-line" strokeWidth="2" />
      <rect x={X} y={20 + (cap - v) * 12} width="60" height={v * 12} className="fill-brand/50" />
      <text x={X + 30} y={14} textAnchor="middle" className="fill-ink text-[12px] font-bold">{name}: {v}/{cap}</text>
    </g>
  );
  return (
    <div>
      <Slider label={uz ? '1-idish (l)' : '1-й сосуд (л)'} v={a} set={setA} min={2} max={10} />
      <Slider label={uz ? '2-idish (l)' : '2-й сосуд (л)'} v={b} set={setB} min={2} max={10} />
      <svg viewBox="0 0 220 150" className="mt-2 w-full max-w-xs" role="img" aria-label={uz ? 'Idishlar' : 'Сосуды'}>
        {jug(a, x, 30, 'A')}{jug(b, y, 130, 'B')}
      </svg>
      <div className="mt-2 grid grid-cols-2 gap-2">
        <Btn onClick={() => go([a, y])}>{uz ? "A ni to'ldir" : 'Наполнить A'}</Btn>
        <Btn onClick={() => go([x, b])}>{uz ? "B ni to'ldir" : 'Наполнить B'}</Btn>
        <Btn onClick={() => go([0, y])}>{uz ? "A ni bo'shat" : 'Вылить A'}</Btn>
        <Btn onClick={() => go([x, 0])}>{uz ? "B ni bo'shat" : 'Вылить B'}</Btn>
        <Btn onClick={() => go([x - pAB, y + pAB])}>A → B</Btn>
        <Btn onClick={() => go([x + pBA, y - pBA])}>B → A</Btn>
      </div>
      <div className="mt-2 flex gap-2">
        <Btn onClick={() => setHist(hist.length > 1 ? hist.slice(0, -1) : hist)}>{uz ? 'Orqaga' : 'Назад'}</Btn>
        <Btn onClick={() => setHist([[0, 0]])}>{uz ? 'Qaytadan' : 'Сначала'}</Btn>
      </div>
      <p className="mt-2 rounded-xl bg-brand-soft p-2 text-base font-semibold text-ink">
        {uz ? 'Holatlar' : 'Состояния'} ({hist.length - 1} {uz ? 'qadam' : 'шаг.'}): {hist.map(([p, r]) => `(${p}; ${r})`).join(' → ')}
      </p>
      <p className="mt-1 text-sm text-ink-soft">{uz
        ? `EKUB(${a}; ${b}) = ${g}. Bitta idishda faqat ${g} ning karralisi bo'lgan miqdorni (${Math.max(a, b)} l dan oshmagan) olish mumkin.`
        : `НОД(${a}; ${b}) = ${g}. В одном сосуде можно получить только количество, кратное ${g} (не больше ${Math.max(a, b)} л).`}</p>
    </div>
  );
}

export const W_MATH: Record<string, (p: { lang: Locale }) => ReactNode> = {
  'math-angle': AngleType,
  'math-tree': ChoiceTree,
  'math-box': BoxVolume,
  'math-decimal-grid': DecimalGrid,
  'math-percent-bar': PercentBar,
  'math-prop-graph': PropGraph,
  'math-work-rate': WorkRate,
  'math-euler-graph': EulerGraph,
  'math-jugs': Jugs,
};
