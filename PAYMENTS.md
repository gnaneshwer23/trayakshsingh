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

## Complete sets (bundles)

Four discounted sets are sold the same way as single books. Each Stripe Payment Link carries a
`site_id` such as `bundle-milestones`; `private/bundles.json` lists the books that id unlocks.

| Set | site_id | Books | Price | Bought separately |
| --- | --- | --- | --- | --- |
| Big Moments: complete set | `bundle-milestones` | 38 | £24.99 | £132.62 |
| Story Books: complete set | `bundle-stories` | 20 | £14.99 | £69.80 |
| My First Colouring Book: complete set | `bundle-colouring` | 51 | £19.99 | £152.49 |
| The Whole Shelf | `bundle-everything` | 112 | £49.99 | £375.88 |

After paying, the buyer gets one streamed ZIP (A4 or US Letter where a book has both sizes),
sorted into a folder per series, plus single-book links as a fallback.

- **Change a price:** create a new Price on the product in Stripe, point the Payment Link at it
  (or make a new link), then update `price`, `value` and `href` in `src/bundles.ts`.
- **Add a book to a set:** add its id to the set's `includes` in `private/bundles.json`. Anyone who
  already bought the set gets the new book too, because the list is read on every download.
