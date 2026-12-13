// Builds everything derived from data/profile.json:
//   src/generated/public-profile.json   -> the only profile data the public page imports
//   public/b/<token>/data.json          -> full booker data (private link, never linked publicly)
//   public/b/<token>/comp-card.pdf      -> A5 two-page comp card, always in sync with the data
// Runs before every build (see vercel.json) and with `npm run profile`.
import { readFile, writeFile, mkdir, rm, readdir, copyFile } from 'node:fs/promises';
import sharp from 'sharp';
import path from 'node:path';
import { PDFDocument, StandardFonts, rgb, pushGraphicsState, popGraphicsState, rectangle, clip, endPath } from 'pdf-lib';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const p = JSON.parse(await readFile(path.join(ROOT, 'data/profile.json'), 'utf8'));
const STALE_DAYS = 35;
const today = new Date();

function monthsOld(birthDate, on = today) {
  const b = new Date(birthDate);
  let mo = (on.getFullYear() - b.getFullYear()) * 12 + (on.getMonth() - b.getMonth());
  if (on.getDate() < b.getDate()) mo -= 1;
  return mo;
}
function ageBand(months) {
  if (months < 3) return '0–3 months';
  if (months < 6) return '3–6 months';
  if (months < 9) return '6–9 months';
  if (months < 12) return '9–12 months';
  if (months < 18) return '12–18 months';
  if (months < 24) return '18–24 months';
  return `${Math.floor(months / 12)} years`;
}
// WHO Child Growth Standards, boys, median length/height (cm) and weight (kg) by month.
// Used only to fill blanks; every estimated value is labelled as an estimate.
const REF = JSON.parse(await readFile(path.join(ROOT, 'data/growth-reference.json'), 'utf8'));
const WHO_BOYS = REF.whoBoysMedian;
function whoMedianExact(ageMonths) {
  for (let i = 1; i < WHO_BOYS.length; i++) {
    const [a0, h0, w0] = WHO_BOYS[i - 1], [a1, h1, w1] = WHO_BOYS[i];
    if (ageMonths <= a1) {
      const t = (ageMonths - a0) / (a1 - a0);
      return { heightCm: h0 + t * (h1 - h0), weightKg: w0 + t * (w1 - w0) };
    }
  }
  const last = WHO_BOYS[WHO_BOYS.length - 1];
  return { heightCm: last[1], weightKg: last[2] };
}
function whoMedian(ageMonths) {
  const x = whoMedianExact(ageMonths);
  return { heightCm: Math.round(x.heightCm), weightKg: Math.round(x.weightKg * 10) / 10 };
}
const monthsBetween = (fromIso, to) => (to - new Date(fromIso)) / (86400000 * 30.4375);
const ukClothing = (mo) => (mo < 3 ? '0–3 months' : mo < 6 ? '3–6 months' : mo < 9 ? '6–9 months' : mo < 12 ? '9–12 months' : mo < 18 ? '12–18 months' : mo < 24 ? '18–24 months' : '2–3 years');
const ukShoe = (mo) => (mo < 9 ? '1–2' : mo < 12 ? '2–3' : mo < 18 ? '4' : mo < 24 ? '5' : '6–7');
const ageExact = (() => {
  const b = new Date(p.birthDate);
  return (today - b) / (86400000 * 30.4375);
})();
const est = whoMedian(ageExact);
// measurementLog: one entry per month, newest last. The latest entry is "current".
const log = [...(p.measurementLog ?? [])].filter((e) => e && e.measuredOn).sort((a, b) => a.measuredOn.localeCompare(b.measuredOn));
const raw = log.length ? log[log.length - 1] : { measuredOn: null };
const m = {
  measuredOn: raw.measuredOn,
  heightCm: raw.heightCm ?? est.heightCm,
  weightKg: raw.weightKg ?? est.weightKg,
  clothing: raw.clothing ?? ukClothing(Math.floor(ageExact)),
  shoeUk: raw.shoeUk ?? ukShoe(Math.floor(ageExact)),
};
const estimated = {
  heightCm: raw.heightCm == null,
  weightKg: raw.weightKg == null,
  clothing: raw.clothing == null,
  shoeUk: raw.shoeUk == null,
};
const anyEstimated = Object.values(estimated).some(Boolean);
// How far he sits from the WHO median at his latest real measurement; used to project sizes for future shoot dates.
let heightOffsetCm = 0, weightOffsetKg = 0;
if (raw.measuredOn) {
  const at = monthsBetween(p.birthDate, new Date(raw.measuredOn));
  const med = whoMedianExact(at);
  if (raw.heightCm != null) heightOffsetCm = Math.round((raw.heightCm - med.heightCm) * 10) / 10;
  if (raw.weightKg != null) weightOffsetKg = Math.round((raw.weightKg - med.weightKg) * 10) / 10;
}
const history = log.map((e) => ({ ...e, ageMonths: Math.floor(monthsBetween(p.birthDate, new Date(e.measuredOn))) }));
const ageDays = m.measuredOn ? Math.floor((today - new Date(m.measuredOn)) / 86400000) : null;
const stale = ageDays === null || ageDays > STALE_DAYS;
const months = monthsOld(p.birthDate);

// ---- public subset: no birth date, no measurements, no routine ----
const publicProfile = {
  displayName: p.displayName,
  ageBand: ageBand(months),
  location: p.location,
  seeking: p.public.seeking,
  status: p.public.status,
  eyes: p.looks.eyes,
  hair: p.looks.hair,
  skills: p.skills,
  updated: m.measuredOn,
};
await mkdir(path.join(ROOT, 'src/generated'), { recursive: true });
await writeFile(path.join(ROOT, 'src/generated/public-profile.json'), JSON.stringify(publicProfile, null, 2) + '\n');

// ---- booker data ----
const outDir = path.join(ROOT, 'public/b', p.bookerToken);
await rm(path.join(ROOT, 'public/b'), { recursive: true, force: true });
await mkdir(outDir, { recursive: true });

// ---- monthly digitals: data/digitals/YYYY-MM/<shot>.<jpg|png|heic|mp4> ----
// Photos are resized to WebP with all metadata (incl. GPS) removed.
// Videos are copied as-is: export them with location off, or have them cleaned first.
const SHOT_ORDER = ['smile', 'closeup', 'neutral', 'full', 'profile', 'back', 'walk'];
const shotRank = (f) => {
  const i = SHOT_ORDER.findIndex((k) => f.toLowerCase().includes(k));
  return i === -1 ? 99 : i;
};
const digitals = [];
const digRoot = path.join(ROOT, 'data/digitals');
const digitalMonths = (await readdir(digRoot).catch(() => [])).filter((d) => /^\d{4}-\d{2}$/.test(d)).sort().reverse();
for (const month of digitalMonths) {
  const files = (await readdir(path.join(digRoot, month))).filter((f) => !f.startsWith('.')).sort((a, b) => shotRank(a) - shotRank(b) || a.localeCompare(b));
  const out = path.join(outDir, 'digitals', month);
  await mkdir(out, { recursive: true });
  const set = { month, photos: [], videos: [] };
  for (const f of files) {
    const base = f.replace(/\.[^.]+$/, '');
    if (/\.(jpe?g|png|heic|heif|webp)$/i.test(f)) {
      await sharp(path.join(digRoot, month, f)).rotate().resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toFile(path.join(out, `${base}.webp`));
      set.photos.push(`digitals/${month}/${base}.webp`);
    } else if (/\.mp4$/i.test(f)) {
      await copyFile(path.join(digRoot, month, f), path.join(out, f));
      set.videos.push(`digitals/${month}/${f}`);
      console.warn(`digitals: copied video ${month}/${f} unchanged; make sure it was exported with location off`);
    }
  }
  if (set.photos.length || set.videos.length) digitals.push(set);
}
const todayIso = today.toISOString().slice(0, 10);
const upcomingUnavailable = (p.unavailable ?? []).filter((u) => (u.to ?? u.from) >= todayIso);
const booker = {
  ...p,
  digitals,
  unavailable: upcomingUnavailable,
  measurementLog: undefined,
  history,
  growth: {
    birthDate: p.birthDate,
    heightOffsetCm,
    weightOffsetKg,
    basedOnMeasurement: Boolean(raw.measuredOn && raw.heightCm != null),
    measuredClothing: raw.measuredOn ? raw.clothing ?? null : null,
    whoBoysMedian: WHO_BOYS,
    ukClothingByHeightCm: REF.ukClothingByHeightCm,
  },
  measurements: m,
  estimated,
  estimateSource: anyEstimated ? 'Age-average estimate (WHO growth standards, boys median; UK retail sizing)' : null,
  bookerToken: undefined,
  _readme: undefined,
  ageMonths: months,
  ageBand: ageBand(months),
  generatedOn: today.toISOString().slice(0, 10),
  measurementsAgeDays: ageDays,
  stale,
  staleAfterDays: STALE_DAYS,
};
await writeFile(path.join(outDir, 'data.json'), JSON.stringify(booker, null, 2) + '\n');

// ---- comp card (A5, 2 pages) ----
const A5 = [419.53, 595.28];
const navy = rgb(0.06, 0.3, 0.46), ink = rgb(0.11, 0.16, 0.23), grey = rgb(0.45, 0.5, 0.56), line = rgb(0.86, 0.9, 0.94);
const pdf = await PDFDocument.create();
pdf.setTitle(`${p.displayName} — comp card`);
pdf.setAuthor(p.displayName);
const serif = await pdf.embedFont(StandardFonts.TimesRoman);
const sans = await pdf.embedFont(StandardFonts.Helvetica);
const sansB = await pdf.embedFont(StandardFonts.HelveticaBold);
const img = async (name) => {
  const bytes = await readFile(path.join(ROOT, 'public/images', name));
  // several site images are JPEGs with a .png extension, so sniff the bytes
  return bytes[0] === 0x89 ? pdf.embedPng(bytes) : pdf.embedJpg(bytes);
};

function cover(page, image, x, y, w, h) {
  // draw image cropped to fill the box (centre crop)
  const s = Math.max(w / image.width, h / image.height);
  const dw = image.width * s, dh = image.height * s;
  page.drawRectangle({ x, y, width: w, height: h, color: rgb(0.95, 0.96, 0.97) });
  page.pushOperators(pushGraphicsState(), rectangle(x, y, w, h), clip(), endPath());
  page.drawImage(image, { x: x + (w - dw) / 2, y: y + (h - dh) / 2, width: dw, height: dh });
  page.pushOperators(popGraphicsState());
}

// page 1: hero
{
  const page = pdf.addPage(A5);
  const [W, H] = A5;
  cover(page, await img(p.compCard.hero), 0, 92, W, H - 92);
  page.drawText(p.displayName.toUpperCase(), { x: 28, y: 52, size: 24, font: serif, color: ink });
  page.drawText(`${ageBand(months)}  ·  ${p.location}`, { x: 28, y: 32, size: 10, font: sans, color: grey });
  page.drawText('GUARDIAN-LED', { x: W - 28 - sansB.widthOfTextAtSize('GUARDIAN-LED', 8), y: 35, size: 8, font: sansB, color: navy });
}
// page 2: grid + stats
{
  const page = pdf.addPage(A5);
  const [W, H] = A5;
  const pad = 20, gap = 8, cw = (W - pad * 2 - gap) / 2, ch = 178;
  const grid = p.compCard.grid.slice(0, 4);
  for (let i = 0; i < grid.length; i++) {
    const col = i % 2, row = Math.floor(i / 2);
    cover(page, await img(grid[i]), pad + col * (cw + gap), H - pad - ch - row * (ch + gap), cw, ch);
  }
  let y = H - pad - ch * 2 - gap - 26;
  page.drawText(p.displayName.toUpperCase(), { x: pad, y, size: 13, font: serif, color: ink });
  y -= 6;
  page.drawLine({ start: { x: pad, y }, end: { x: W - pad, y }, thickness: 0.6, color: line });
  const v = (x) => (x === null || x === undefined || x === '' ? '—' : String(x));
  const rows = [
    ['Age', ageBand(months)],
    ['Height', `${m.heightCm} cm${estimated.heightCm ? '*' : ''}`],
    ['Weight', `${m.weightKg} kg${estimated.weightKg ? '*' : ''}`],
    ['Clothing', `${v(m.clothing)}${estimated.clothing ? '*' : ''}`],
    ['Shoe (UK)', `${v(m.shoeUk)}${estimated.shoeUk ? '*' : ''}`],
    ['Eyes', p.looks.eyes],
    ['Hair', p.looks.hair],
    ['Heritage', p.looks.heritage],
  ];
  y -= 16;
  rows.forEach(([k, val], i) => {
    const x = pad + (i % 2) * ((W - pad * 2) / 2);
    const yy = y - Math.floor(i / 2) * 15;
    page.drawText(k.toUpperCase(), { x, y: yy, size: 6.5, font: sansB, color: grey });
    page.drawText(val, { x: x + 52, y: yy, size: 8.5, font: sans, color: ink });
  });
  y -= 4 * 15 + 4;
  const note = anyEstimated ? '* Age-average estimate, not yet measured. Please confirm sizes.' : `Measured: ${m.measuredOn}`;
  page.drawText(`${note}   ·   ${p.compCard.photoSetLabel}`, { x: pad, y, size: 6.5, font: sans, color: stale || anyEstimated ? rgb(0.7, 0.35, 0.1) : grey });
  y -= 16;
  page.drawText(p.contact.email, { x: pad, y, size: 9, font: sansB, color: navy });
  page.drawText(p.contact.phone, { x: W - pad - sansB.widthOfTextAtSize(p.contact.phone, 9), y, size: 9, font: sansB, color: navy });
}
await writeFile(path.join(outDir, 'comp-card.pdf'), await pdf.save());

console.log(`profile: age ${months} months (${ageBand(months)}), ${anyEstimated ? `estimated sizes ${JSON.stringify(m)}` : `measured ${m.measuredOn}`}${stale ? ' — update data/profile.json' : ''}`);
console.log(`booker page: /b/${p.bookerToken}/`);
