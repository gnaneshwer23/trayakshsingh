import { useMemo, useState } from 'react';
import { Ruler } from 'lucide-react';

export type Growth = {
  birthDate: string;
  heightOffsetCm: number;
  weightOffsetKg: number;
  basedOnMeasurement: boolean;
  measuredClothing: string | null;
  whoBoysMedian: [number, number, number][];
  ukClothingByHeightCm: [number, string][];
};

const MONTH_MS = 86400000 * 30.4375;

function median(table: Growth['whoBoysMedian'], age: number) {
  for (let i = 1; i < table.length; i++) {
    const [a0, h0, w0] = table[i - 1];
    const [a1, h1, w1] = table[i];
    if (age <= a1) {
      const t = (age - a0) / (a1 - a0);
      return { h: h0 + t * (h1 - h0), w: w0 + t * (w1 - w0) };
    }
  }
  const last = table[table.length - 1];
  return { h: last[1], w: last[2] };
}

function clothingFor(bands: Growth['ukClothingByHeightCm'], heightCm: number, atLeast: string | null) {
  let i = bands.findIndex(([upTo]) => heightCm <= upTo);
  if (i === -1) i = bands.length - 1;
  // never project smaller than the size he was last measured in
  const floor = atLeast ? bands.findIndex(([, label]) => label === atLeast) : -1;
  return bands[Math.max(i, floor)][1];
}

const iso = (d: Date) => d.toISOString().slice(0, 10);

/** Projects height, weight and UK clothing size for a future shoot date. */
export default function ShootPlanner({ growth }: { growth: Growth }) {
  const defaultDate = iso(new Date(Date.now() + 42 * 86400000));
  const [date, setDate] = useState(defaultDate);

  const p = useMemo(() => {
    const age = (new Date(date).getTime() - new Date(growth.birthDate).getTime()) / MONTH_MS;
    const med = median(growth.whoBoysMedian, age);
    const h = med.h + growth.heightOffsetCm;
    const w = med.w + growth.weightOffsetKg;
    return {
      age: Math.floor(age),
      heightCm: Math.round(h),
      weightKg: Math.round(w * 10) / 10,
      clothing: clothingFor(growth.ukClothingByHeightCm, h, growth.measuredClothing),
    };
  }, [date, growth]);

  return (
    <div className="rounded-lg border border-grey-light bg-white p-5">
      <label className="flex flex-wrap items-center gap-3 text-sm">
        <span className="text-grey-mid">Shoot date</span>
        <input
          type="date"
          value={date}
          min={iso(new Date())}
          onChange={(e) => setDate(e.target.value || defaultDate)}
          className="rounded-md border border-blue-border px-3 py-1.5 text-sm"
        />
      </label>
      <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          ['Age on the day', `${p.age} months`],
          ['Height', `≈ ${p.heightCm} cm`],
          ['Weight', `≈ ${p.weightKg} kg`],
          ['Clothing', p.clothing],
        ].map(([k, v]) => (
          <div key={k} className="rounded-md bg-blue-light px-3 py-3">
            <dt className="text-[10px] font-semibold tracking-[0.14em] text-blue-mid uppercase">{k}</dt>
            <dd className="mt-1 font-serif text-lg text-blue-deep">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 flex gap-2 text-xs leading-relaxed text-grey-mid">
        <Ruler className="mt-0.5 size-3.5 shrink-0" aria-hidden />
        {growth.basedOnMeasurement
          ? 'Projected from his latest measurement along the WHO growth curve. Clothing uses typical UK high-street sizing by height.'
          : 'Projected from WHO growth averages for his age until his first measurement is logged. Clothing uses typical UK high-street sizing by height.'}
      </p>
    </div>
  );
}
