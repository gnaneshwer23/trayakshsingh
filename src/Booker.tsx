import { useEffect, useState } from 'react';
import { AlertTriangle, CalendarDays, CheckCircle2, Download, FileText, Mail, Phone, ShieldCheck } from 'lucide-react';
import { srcSet } from './img';
import ShootPlanner, { type Growth } from './ShootPlanner';

type BookerData = {
  displayName: string;
  firstName: string;
  location: string;
  ageMonths: number;
  ageBand: string;
  looks: { eyes: string; hair: string; heritage: string; languages: string };
  measurements: { measuredOn: string | null; heightCm: number | null; weightKg: number | null; clothing: string | null; shoeUk: string | null };
  skills: string[];
  work: Record<string, string>;
  contact: { email: string; phone: string };
  compCard: { hero: string; grid: string[]; photoSetLabel: string };
  digitals: { month: string; photos: string[]; videos: string[] }[];
  unavailable: { from: string; to?: string; note?: string }[];
  history: { measuredOn: string; ageMonths: number; heightCm?: number; weightKg?: number; clothing?: string; shoeUk?: string }[];
  growth: Growth;
  estimated: { heightCm: boolean; weightKg: boolean; clothing: boolean; shoeUk: boolean };
  estimateSource: string | null;
  measurementsAgeDays: number | null;
  stale: boolean;
  staleAfterDays: number;
  generatedOn: string;
};

const WORK_LABELS: Record<string, string> = {
  permit: 'Right to work',
  travel: 'Travel',
  chaperone: 'Chaperone',
  licence: 'Licence',
  response: 'Response time',
  usage: 'Usage & fees',
};

function fmtDate(iso: string | null) {
  if (!iso) return 'not yet recorded';
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function Booker() {
  const token = window.location.pathname.split('/').filter(Boolean)[1] ?? '';
  const base = `/b/${token}`;
  const [data, setData] = useState<BookerData | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!/^[a-z0-9]{8,}$/.test(token)) {
      setFailed(true);
      return;
    }
    fetch(`${base}/data.json`, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setData)
      .catch(() => setFailed(true));
  }, [base, token]);

  if (failed) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-off-white p-6 font-sans text-grey-mid">
        <p>This link is not valid. Please ask for a current booker link.</p>
      </main>
    );
  }
  if (!data) {
    return <main className="min-h-screen bg-off-white" aria-busy="true" />;
  }

  const m = data.measurements;
  const e = data.estimated;
  const tag = (x: boolean) => (x ? ' (est.)' : '');
  const stats: [string, string][] = [
    ['Age', `${data.ageMonths} months`],
    ['Height', `${m.heightCm} cm${tag(e.heightCm)}`],
    ['Weight', `${m.weightKg} kg${tag(e.weightKg)}`],
    ['Clothing', `${m.clothing}${tag(e.clothing)}`],
    ['Shoe (UK)', `${m.shoeUk}${tag(e.shoeUk)}`],
    ['Eyes', data.looks.eyes],
    ['Hair', data.looks.hair],
    ['Heritage', data.looks.heritage],
    ['Languages', data.looks.languages],
    ['Based in', data.location],
  ];
  const photos = [data.compCard.hero, ...data.compCard.grid];

  return (
    <div className="min-h-screen bg-off-white font-sans text-[#1b2a3a]">
      <header className="border-b border-grey-light bg-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-end justify-between gap-4 px-5 py-8">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] text-teal uppercase">Booker profile · private link</p>
            <h1 className="mt-2 font-serif text-3xl text-blue-deep md:text-4xl">{data.displayName}</h1>
            <p className="mt-2 text-sm text-grey-mid">
              {data.ageMonths} months · {data.location} · Guardian-led
            </p>
          </div>
          <a
            href={`${base}/comp-card.pdf`}
            download={`${data.displayName.replace(/\s+/g, '-')}-comp-card.pdf`}
            className="inline-flex items-center gap-2 rounded-[4px] bg-blue-deep px-5 py-3 text-[11px] font-semibold tracking-[0.14em] text-white uppercase hover:bg-blue-mid"
          >
            <Download className="size-4" aria-hidden />
            Comp card (PDF)
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-10 px-5 py-10">
        {data.stale ? (
          <div className="flex gap-3 rounded-lg border border-[#f0c79a] bg-[#fff6ec] p-4 text-sm text-[#7a4a12]" role="status">
            <AlertTriangle className="mt-0.5 size-5 shrink-0" aria-hidden />
            <p>
              {m.measuredOn
                ? `Measurements are ${data.measurementsAgeDays} days old (last taken ${fmtDate(m.measuredOn)}). Please confirm current sizes before booking.`
                : 'Sizes marked (est.) are age-average estimates, not measurements. Please confirm sizes with us before booking.'}
            </p>
          </div>
        ) : (
          <div className="flex gap-3 rounded-lg border border-green-border bg-green-light p-4 text-sm text-green-deep" role="status">
            <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden />
            <p>Measurements current: taken {fmtDate(m.measuredOn)}.</p>
          </div>
        )}

        <section aria-labelledby="stats-h" className="grid gap-8 md:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 id="stats-h" className="font-serif text-xl text-blue-deep">Stats</h2>
            <dl className="mt-4 divide-y divide-grey-light rounded-lg border border-grey-light bg-white">
              {stats.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 px-4 py-2.5 text-sm">
                  <dt className="text-grey-mid">{k}</dt>
                  <dd className="text-right font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 text-xs text-grey-mid">
              {data.estimateSource ? `(est.) = ${data.estimateSource}. ` : ''}Measured: {fmtDate(m.measuredOn)} · Page built {fmtDate(data.generatedOn)}
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl text-blue-deep">Skills & temperament</h2>
            <ul className="mt-4 space-y-2">
              {data.skills.map((s) => (
                <li key={s} className="flex gap-2.5 rounded-lg border border-grey-light bg-white px-4 py-2.5 text-sm">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-green-mid" aria-hidden />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="planner-h" className="grid gap-8 md:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 id="planner-h" className="font-serif text-xl text-blue-deep">Size on your shoot date</h2>
            <p className="mt-1 text-sm text-grey-mid">Babies grow fast. Pick the shoot date to see the size to pull wardrobe for.</p>
            <div className="mt-4">
              <ShootPlanner growth={data.growth} />
            </div>
          </div>
          <div>
            <h2 className="font-serif text-xl text-blue-deep">Size history</h2>
            {data.history.length ? (
              <div className="mt-4 overflow-x-auto rounded-lg border border-grey-light bg-white">
                <table className="w-full text-sm">
                  <thead className="bg-grey-xlight text-left text-[10px] tracking-[0.12em] text-grey-mid uppercase">
                    <tr>
                      <th className="px-3 py-2 font-semibold">Date</th>
                      <th className="px-3 py-2 font-semibold">Age</th>
                      <th className="px-3 py-2 font-semibold">Height</th>
                      <th className="px-3 py-2 font-semibold">Clothing</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-grey-light">
                    {[...data.history].reverse().map((h) => (
                      <tr key={h.measuredOn}>
                        <td className="px-3 py-2">{fmtDate(h.measuredOn)}</td>
                        <td className="px-3 py-2">{h.ageMonths} mo</td>
                        <td className="px-3 py-2">{h.heightCm ? `${h.heightCm} cm` : '—'}</td>
                        <td className="px-3 py-2">{h.clothing ?? '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="mt-4 rounded-lg border border-dashed border-blue-border bg-white px-4 py-6 text-sm text-grey-mid">
                Monthly measurements are logged here once recorded, so you can see how fast he is growing.
              </p>
            )}
          </div>
        </section>

        <section aria-labelledby="photos-h">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="photos-h" className="font-serif text-xl text-blue-deep">Photos</h2>
            <p className="text-xs text-grey-mid">{data.compCard.photoSetLabel}</p>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-5">
            {photos.map((src) => (
              <a key={src} href={`/images/${src}`} target="_blank" rel="noopener" className="block overflow-hidden rounded-lg bg-grey-xlight">
                <img src={`/images/${src}`} srcSet={srcSet(`/images/${src}`)} sizes="(max-width: 768px) 50vw, 20vw" alt="" loading="lazy" className="aspect-[3/4] w-full object-cover" />
              </a>
            ))}
          </div>
        </section>

        <section aria-labelledby="digitals-h">
          <h2 id="digitals-h" className="font-serif text-xl text-blue-deep">Monthly digitals</h2>
          {data.digitals.length ? (
            <div className="mt-4 space-y-6">
              {data.digitals.map((set) => (
                <div key={set.month}>
                  <p className="text-xs font-semibold tracking-[0.14em] text-teal uppercase">{set.month}</p>
                  <div className="mt-2 grid grid-cols-2 gap-3 md:grid-cols-5">
                    {set.photos.map((src) => (
                      <a key={src} href={`${base}/${src}`} target="_blank" rel="noopener" className="block overflow-hidden rounded-lg bg-grey-xlight">
                        <img src={`${base}/${src}`} alt="" loading="lazy" className="aspect-[3/4] w-full object-cover" />
                      </a>
                    ))}
                    {set.videos.map((src) => (
                      <video key={src} src={`${base}/${src}`} controls playsInline preload="metadata" className="aspect-[3/4] w-full rounded-lg bg-black object-cover" />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-3 rounded-lg border border-dashed border-blue-border bg-white px-4 py-6 text-sm text-grey-mid">
              Plain-background digitals (close-up, full length, profile, walking clip) are added here monthly, dated.
            </p>
          )}
        </section>

        <section aria-labelledby="avail-h">
          <h2 id="avail-h" className="flex items-center gap-2 font-serif text-xl text-blue-deep">
            <CalendarDays className="size-5 text-teal" aria-hidden />
            Availability
          </h2>
          {data.unavailable.length ? (
            <ul className="mt-4 divide-y divide-grey-light rounded-lg border border-grey-light bg-white">
              {data.unavailable.map((u) => (
                <li key={u.from} className="flex justify-between gap-4 px-4 py-2.5 text-sm">
                  <span>
                    Unavailable {fmtDate(u.from)}
                    {u.to && u.to !== u.from ? ` – ${fmtDate(u.to)}` : ''}
                  </span>
                  {u.note ? <span className="text-grey-mid">{u.note}</span> : null}
                </li>
              ))}
            </ul>
          ) : null}
          <p className="mt-3 text-sm text-grey-mid">
            {data.unavailable.length ? 'All other dates: ' : ''}Available on short notice, weekdays and weekends, within London and the South East. Further travel by arrangement.
          </p>
        </section>

        <section aria-labelledby="pack-h" className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 id="pack-h" className="flex items-center gap-2 font-serif text-xl text-blue-deep">
              <ShieldCheck className="size-5 text-teal" aria-hidden />
              Booking pack
            </h2>
            <dl className="mt-4 divide-y divide-grey-light rounded-lg border border-grey-light bg-white">
              {Object.entries(data.work).map(([k, v]) => (
                <div key={k} className="grid grid-cols-[110px_1fr] gap-3 px-4 py-2.5 text-sm">
                  <dt className="text-grey-mid">{WORK_LABELS[k] ?? k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="flex items-center gap-2 font-serif text-xl text-blue-deep">
              <FileText className="size-5 text-teal" aria-hidden />
              Contact
            </h2>
            <div className="mt-4 space-y-3">
              <a href={`mailto:${data.contact.email}?subject=Booking%20enquiry%20-%20${encodeURIComponent(data.firstName)}`} className="flex items-center gap-3 rounded-lg border border-grey-light bg-white px-4 py-3 text-sm hover:border-blue-border">
                <Mail className="size-4 text-blue-deep" aria-hidden />
                {data.contact.email}
              </a>
              <a href={`tel:${data.contact.phone.replace(/\s/g, '')}`} className="flex items-center gap-3 rounded-lg border border-grey-light bg-white px-4 py-3 text-sm hover:border-blue-border">
                <Phone className="size-4 text-blue-deep" aria-hidden />
                {data.contact.phone}
              </a>
              <p className="text-xs leading-relaxed text-grey-mid">
                Please don't share this link outside your agency or production. Ask us for a fresh link at any time.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
