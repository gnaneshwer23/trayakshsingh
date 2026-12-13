// Delivers a printable after Stripe confirms the payment.
// Stripe redirects buyers to /api/download?session_id={CHECKOUT_SESSION_ID}.
// Needs the STRIPE_SECRET_KEY environment variable in Vercel: a restricted key
// with read access to Checkout Sessions and Products is enough.
import { readFile, stat } from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import { Readable } from 'node:stream';
import path from 'node:path';

type Printables = Record<string, { title: string; files: string[] }>;
type Bundles = Record<string, { title: string; includes: string[] }>;
type Paper = 'a4' | 'letter' | 'all';

const ROOT = process.cwd();
const SITE = 'Trayaksh Singh Books';

async function printables(): Promise<Printables> {
  return JSON.parse(await readFile(path.join(ROOT, 'private', 'printables.json'), 'utf8'));
}

async function bundles(): Promise<Bundles> {
  return JSON.parse(await readFile(path.join(ROOT, 'private', 'bundles.json'), 'utf8'));
}

const FOLDERS: Record<string, string> = {
  bm: 'Big Moments',
  story: 'Story Books',
  colour: 'My First Colouring Book',
  learn: 'Baby and Toddler Learning',
  lh: 'Little Hands Colouring Club',
  fy: 'TRAYAKSH The First Year',
};

// A file belongs to a paper size if its name says so; single-version books belong to both.
function forPaper(name: string, paper: Paper) {
  if (paper === 'all') return true;
  const a4 = name.includes('A4');
  const letter = name.includes('US Letter');
  if (!a4 && !letter) return true;
  return paper === 'a4' ? a4 : letter;
}

// ---- Minimal streamed ZIP (stored, no compression: PDFs are already compressed). ----
const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(buf: Uint8Array) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function zipStream(entries: { name: string; file: string }[]) {
  const enc = new TextEncoder();
  const central: Uint8Array[] = [];
  let offset = 0;
  let i = 0;
  return new ReadableStream<Uint8Array>({
    async pull(controller) {
      if (i < entries.length) {
        const { name, file } = entries[i++];
        const data = new Uint8Array(await readFile(file));
        const fname = enc.encode(name);
        const crc = crc32(data);
        const local = new DataView(new ArrayBuffer(30));
        local.setUint32(0, 0x04034b50, true);
        local.setUint16(4, 20, true);
        local.setUint16(6, 0x0800, true); // UTF-8 names
        local.setUint32(14, crc, true);
        local.setUint32(18, data.length, true);
        local.setUint32(22, data.length, true);
        local.setUint16(26, fname.length, true);
        const cen = new DataView(new ArrayBuffer(46));
        cen.setUint32(0, 0x02014b50, true);
        cen.setUint16(4, 20, true);
        cen.setUint16(6, 20, true);
        cen.setUint16(8, 0x0800, true);
        cen.setUint32(16, crc, true);
        cen.setUint32(20, data.length, true);
        cen.setUint32(24, data.length, true);
        cen.setUint16(28, fname.length, true);
        cen.setUint32(42, offset, true);
        central.push(new Uint8Array(cen.buffer), fname);
        controller.enqueue(new Uint8Array(local.buffer));
        controller.enqueue(fname);
        controller.enqueue(data);
        offset += 30 + fname.length + data.length;
        return;
      }
      const size = central.reduce((n, b) => n + b.length, 0);
      for (const b of central) controller.enqueue(b);
      const end = new DataView(new ArrayBuffer(22));
      end.setUint32(0, 0x06054b50, true);
      end.setUint16(8, entries.length, true);
      end.setUint16(10, entries.length, true);
      end.setUint32(12, size, true);
      end.setUint32(16, offset, true);
      controller.enqueue(new Uint8Array(end.buffer));
      controller.close();
    },
  });
}

function escape(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

function page(title: string, body: string, status = 200) {
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>${escape(title)} · ${SITE}</title>
<style>body{font-family:Inter,system-ui,sans-serif;background:#f6f9fc;color:#1b2a3a;margin:0;padding:48px 20px}
main{max-width:560px;margin:0 auto;background:#fff;border:1px solid #dbe6f0;border-radius:12px;padding:32px}
h1{font-family:Georgia,serif;font-size:26px;margin:0 0 8px}p{line-height:1.6;color:#4a5a6a}
a.btn{display:block;margin:12px 0;padding:14px 18px;background:#0f4c75;color:#fff;border-radius:6px;text-decoration:none;font-weight:600;letter-spacing:.02em}
a.btn:hover{background:#1b6ca8}small{color:#7a8a9a}
details{margin-top:20px}summary{cursor:pointer;font-weight:600;color:#0f4c75}ul.list{padding-left:18px;line-height:1.9;font-size:14px}ul.list span{color:#1b2a3a}ul.list a{color:#0f4c75}</style></head><body><main>${body}</main></body></html>`;
  return new Response(html, { status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
}

function fail(message: string, status = 400) {
  return page('Download problem', `<h1>We couldn't open your download</h1><p>${escape(message)}</p>
<p>Email <a href="mailto:trayakshsinghjadav@gmail.com">trayakshsinghjadav@gmail.com</a> with your Stripe receipt and we'll send the file.</p>`, status);
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const sessionId = url.searchParams.get('session_id') ?? '';
  if (!/^cs_(live|test)_[A-Za-z0-9]+$/.test(sessionId)) return fail('This download link is incomplete.');

  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return fail('The shop is not fully set up yet.', 500);

  const stripe = await fetch(
    `https://api.stripe.com/v1/checkout/sessions/${sessionId}?expand[]=line_items.data.price.product`,
    { headers: { Authorization: `Bearer ${key}` } },
  );
  if (!stripe.ok) return fail('We could not find this order.', 404);
  const session = await stripe.json();
  if (session.status !== 'complete' || session.payment_status !== 'paid') {
    return fail('This order has not been paid yet. If you have just paid, refresh this page in a minute.', 402);
  }

  const [all, sets] = await Promise.all([printables(), bundles()]);
  const bought: string[] = [session.metadata?.site_id, ...(session.line_items?.data ?? [])
    .map((li: any) => li.price?.product?.metadata?.site_id)]
    .filter((id): id is string => Boolean(id));
  const setTitles = bought.filter((id) => sets[id]).map((id) => sets[id].title);
  const ids: string[] = bought
    .flatMap((id) => (sets[id] ? sets[id].includes : [id]))
    .filter((id, i, a) => a.indexOf(id) === i && Boolean(all[id]));
  if (!ids.length) return fail('This order does not include a printable.', 404);

  const zip = url.searchParams.get('zip') as Paper | null;
  if (zip === 'a4' || zip === 'letter' || zip === 'all') {
    const entries = ids.flatMap((id) => {
      const sized = all[id].files.filter((f) => forPaper(f, zip));
      // Books made in one size only (e.g. US Letter) go into every ZIP.
      return (sized.length ? sized : all[id].files)
        .map((f) => ({
          name: `${FOLDERS[id.split('-')[0]] ?? 'Printables'}/${f}`,
          file: path.join(ROOT, 'private', 'printables', id, f),
        }));
    });
    const label = zip === 'a4' ? ' (A4)' : zip === 'letter' ? ' (US Letter)' : '';
    return new Response(zipStream(entries), {
      headers: {
        'content-type': 'application/zip',
        'content-disposition': `attachment; filename="Trayaksh Singh Books${label}.zip"`,
        'cache-control': 'private, no-store',
      },
    });
  }

  const wanted = url.searchParams.get('file');
  if (wanted !== null) {
    const [id, n] = wanted.split(':');
    const name = ids.includes(id) ? all[id].files[Number(n)] : undefined;
    if (!name) return fail('That file is not part of this order.', 404);
    // Streamed, so files over Vercel's 4.5 MB response limit still download.
    const file = path.join(ROOT, 'private', 'printables', id, name);
    const { size } = await stat(file);
    return new Response(Readable.toWeb(createReadStream(file)) as ReadableStream, {
      headers: {
        'content-type': 'application/pdf',
        'content-length': String(size),
        'content-disposition': `attachment; filename="${name.replace(/"/g, '')}"`,
        'cache-control': 'private, no-store',
      },
    });
  }

  const fileLink = (id: string, n: number, label: string) =>
    `<a href="/api/download?session_id=${sessionId}&amp;file=${encodeURIComponent(`${id}:${n}`)}">${escape(label)}</a>`;
  const btn = (href: string, label: string) => `<a class="btn" href="${href}">${escape(label)}</a>`;
  const base = `/api/download?session_id=${sessionId}`;
  const paired = ids.some((id) => all[id].files.some((f) => f.includes('A4')));
  const fileCount = ids.reduce((n, id) => n + all[id].files.length, 0);

  let body: string;
  if (fileCount <= 4) {
    body = ids
      .flatMap((id) => all[id].files.map((f, n) =>
        `<a class="btn" href="${base}&amp;file=${encodeURIComponent(`${id}:${n}`)}">Download ${escape(f.replace(/\.pdf$/, ''))}</a>`))
      .join('');
  } else {
    const zips = paired
      ? btn(`${base}&amp;zip=a4`, 'Download everything (A4, ZIP)') + btn(`${base}&amp;zip=letter`, 'Download everything (US Letter, ZIP)')
      : btn(`${base}&amp;zip=all`, 'Download everything (ZIP)');
    const list = ids
      .map((id) => `<li><span>${escape(all[id].title)}</span> ${all[id].files
        .map((f, n) => fileLink(id, n, f.includes('A4') ? 'A4' : f.includes('US Letter') ? 'US Letter' : 'PDF'))
        .join(' · ')}</li>`)
      .join('');
    body = `${zips}<p><small>One ZIP file with every book, sorted into folders. On a phone, the single books below may be easier.</small></p>
<details><summary>Or download books one at a time (${ids.length})</summary><ul class="list">${list}</ul></details>`;
  }

  const what = setTitles.length ? `${escape(setTitles.join(' + '))}: ${ids.length} books are` : ids.length > 1 ? `${ids.length} books are` : 'Your printable is';
  return page('Your download', `<h1>Thank you!</h1>
<p>${what} ready to download. Print at home on A4 or US Letter. For a US Letter file on A4 paper, choose <em>Fit to page</em> in the print settings.</p>${body}
<p><small>Bookmark this page: the link keeps working. For personal use only.</small></p>
<p><a href="/books">Back to the bookshelf</a></p>`);
}
