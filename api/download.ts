// Delivers a printable after Stripe confirms the payment.
// Stripe redirects buyers to /api/download?session_id={CHECKOUT_SESSION_ID}.
// Needs the STRIPE_SECRET_KEY environment variable in Vercel: a restricted key
// with read access to Checkout Sessions and Products is enough.
import { readFile } from 'node:fs/promises';
import path from 'node:path';

type Printables = Record<string, { title: string; files: string[] }>;

const ROOT = process.cwd();
const SITE = 'Trayaksh Singh Books';

async function printables(): Promise<Printables> {
  return JSON.parse(await readFile(path.join(ROOT, 'private', 'printables.json'), 'utf8'));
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
a.btn:hover{background:#1b6ca8}small{color:#7a8a9a}</style></head><body><main>${body}</main></body></html>`;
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

  const all = await printables();
  const ids: string[] = [session.metadata?.site_id, ...(session.line_items?.data ?? [])
    .map((li: any) => li.price?.product?.metadata?.site_id)]
    .filter((id, i, a) => a.indexOf(id) === i)
    .filter((id: string | undefined): id is string => Boolean(id && all[id]));
  if (!ids.length) return fail('This order does not include a printable.', 404);

  const wanted = url.searchParams.get('file');
  if (wanted !== null) {
    const [id, n] = wanted.split(':');
    const name = ids.includes(id) ? all[id].files[Number(n)] : undefined;
    if (!name) return fail('That file is not part of this order.', 404);
    const data = await readFile(path.join(ROOT, 'private', 'printables', id, name));
    return new Response(data, {
      headers: {
        'content-type': 'application/pdf',
        'content-disposition': `attachment; filename="${name.replace(/"/g, '')}"`,
        'cache-control': 'private, no-store',
      },
    });
  }

  const links = ids
    .flatMap((id) => all[id].files.map((f, n) =>
      `<a class="btn" href="/api/download?session_id=${sessionId}&amp;file=${encodeURIComponent(`${id}:${n}`)}">Download ${escape(f.replace(/\.pdf$/, ''))}</a>`))
    .join('');
  return page('Your download', `<h1>Thank you!</h1>
<p>Your printable is ready. Tap to download, then print at home on A4 or US Letter.</p>${links}
<p><small>Bookmark this page: the link keeps working. For personal use only.</small></p>
<p><a href="/#books">Back to the bookshelf</a></p>`);
}
