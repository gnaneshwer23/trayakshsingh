# Taking payments

The site never handles card details. Each book links out to the shop that sells it.

| Format | Where it is sold | Who pays you |
| --- | --- | --- |
| Printable PDF | Payhip (checkout, instant download, EU/UK VAT handled by Payhip) | Payhip pays out to your Stripe or PayPal |
| Paperback | Amazon KDP | Amazon, monthly, to your bank |
| Kindle | Amazon KDP | Amazon, monthly, to your bank |

## Turning on a Buy button

Open `src/store-links.json`, find the book's id and paste its links:

```json
"bm-1": {
  "payhip": "https://payhip.com/b/AbCd",
  "amazon": "https://www.amazon.co.uk/dp/XXXXXXXXXX",
  "kindle": "https://www.amazon.co.uk/dp/YYYYYYYYYY"
}
```

Commit to `main` and Vercel redeploys. The card's "Coming soon" badge becomes "Buy · £3.49" and the book's window shows the buy buttons.
Prices shown on the site come from `make_shop_data.py`; keep them the same as on Payhip.
