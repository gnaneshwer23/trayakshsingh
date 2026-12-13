# Taking payments

The site never handles card details. Each book links out to the shop that sells it.

| Format | Where it is sold | Who pays you |
| --- | --- | --- |
| Printable PDF | Stripe Payment Link with Managed Payments (Stripe is merchant of record and handles VAT) | Stripe, weekly to your bank |
| Paperback / Kindle | Amazon KDP | Amazon, monthly |

## How a printable sale works

1. Buyer clicks **Buy printable** and pays on Stripe's checkout page.
2. Stripe redirects them to `/api/download?session_id=...`.
3. `api/download.ts` asks Stripe whether that session is paid, reads the book's `site_id`
   from the payment link metadata, and serves the PDFs from `private/printables/<site_id>/`.
   Those files are bundled into the function only; they are never in `public/`.

## Setup (once)

- Vercel → Project → Settings → Environment Variables: `STRIPE_SECRET_KEY` = a Stripe
  restricted key with **read** access to Checkout Sessions and Products.
- Stripe Dashboard → Settings → Managed Payments: activate it.

## Turning on a Buy button

`src/store-links.json`, keyed by book id:

```json
"bm-1": { "stripe": "https://buy.stripe.com/...", "amazon": "https://www.amazon.co.uk/dp/..." }
```
