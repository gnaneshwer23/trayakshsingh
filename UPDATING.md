# Monthly update (about 20 minutes)

Do this on the same date each month, ideally the 24th (his birthday date).

## 1. Measure (5 min)
- Height: lying flat or standing against a wall, heels/back touching, in cm.
- Weight: on scales holding him, minus your own weight, in kg.
- Clothing: the size that fits now, as the label says (e.g. "12–18 months").
- Shoe: UK size from a shop measure.

Add a new entry at the end of `measurementLog` in `data/profile.json` (keep the old ones: they become his size history):

```json
{"measuredOn": "2027-01-24", "heightCm": 81, "weightKg": 10.6, "clothing": "12–18 months", "shoeUk": "4"}
```

The newest entry is shown as current. Any value left out is shown to agents as an age-average estimate, marked (est.).
Once a real height is logged, the booker page's shoot-date planner projects his size along his own growth curve.

## 2. Digitals (10 min)
Plain light wall, daylight, plain fitted clothes with no logos, no hat, clean face. No filters.
Camera at his eye level for close-ups, waist height for full length.

| File | Shot |
| --- | --- |
| `smile.jpg` | Head and shoulders, smiling |
| `neutral.jpg` | Head and shoulders, not smiling |
| `full.jpg` | Full length, standing |
| `profile.jpg` | Side on |
| `back.jpg` | From behind (shows hair) |
| `walk.mp4` | 15–20 s walking towards the camera, then turning to his name |

Turn location off for the camera first. Put them in `data/digitals/YYYY-MM/`.

## 3. Availability (1 min)
Add any dates he can't work to `unavailable` in `data/profile.json`, e.g.
`{"from": "2027-02-14", "to": "2027-02-21", "note": "Away"}`. Past dates drop off automatically.

## 4. Publish
Commit and push (or send everything to Claude). The deploy rebuilds the public page, the private booker page
(`/b/<token>/`), the comp card PDF and the image sizes together.

## Rotating the booker link
If the link has spread further than you want, change `bookerToken` in `data/profile.json` to a new random string
(lowercase letters and digits, 12 characters). The old link stops working on the next deploy.
