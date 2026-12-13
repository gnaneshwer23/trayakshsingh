"""Generate the website's product catalogue: cover thumbnails (WebP) + src/books-data.ts."""
import json, os, re, subprocess, sys, glob, io
sys.path.insert(0, "/home/claude")
from PIL import Image

REPO = "/home/claude/trayakshsingh"
IMG_DIR = f"{REPO}/public/images/books"
THUMB_W = 420

os.makedirs(IMG_DIR, exist_ok=True)


def slugify(s):
    s = s.lower().replace("’", "").replace("'", "")
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")


def save_thumb(img, rel):
    path = f"{IMG_DIR}/{rel}.webp"
    os.makedirs(os.path.dirname(path), exist_ok=True)
    img = img.convert("RGB")
    h = round(img.height * THUMB_W / img.width)
    img.resize((THUMB_W, h), Image.LANCZOS).save(path, "WEBP", quality=80, method=6)
    return f"/images/books/{rel}.webp", THUMB_W, h


def render_page(pdf, page=1, dpi=110):
    subprocess.run(["pdftoppm", "-r", str(dpi), "-png", "-f", str(page), "-l", str(page), "-singlefile", pdf, "/tmp/_shop_page"],
                   check=True)
    return Image.open("/tmp/_shop_page.png").copy()


def front_of_wrap(pdf, trim_w, trim_h, dpi=110):
    """Front panel of a KDP cover wrap (rightmost panel, bleed trimmed)."""
    im = render_page(pdf, 1, dpi)
    W, H = im.size
    b = 0.125 * dpi
    return im.crop((int(W - (trim_w + 0.125) * dpi), int(b), int(W - b), int(H - b)))


products = []

PRINTABLE_PRICE = {"milestones": "£3.49", "stories": "£3.49", "colouring": "£2.99", "little-hands": "£3.49"}
LEARN_PRICE = {"hello-baby": "£2.99", "high-contrast-cards": "£6.99", "busy-book": "£9.49", "first-words": "£4.49"}


def add(**kw):
    kw.setdefault("links", {})
    kw["formats"] = ["Printable PDF"]  # everything is sold on the website as a download
    if "Printable PDF" in kw["formats"]:
        kw["price"] = LEARN_PRICE.get(kw["id"].replace("learn-", ""), PRINTABLE_PRICE.get(kw["category"], ""))
    products.append(kw)


# 1. Big Moments ---------------------------------------------------------
import bigmoments, bigmoments2, bigmoments3, stories, stories2, themes
BM = bigmoments.BIG_MOMENTS + bigmoments2.BIG_MOMENTS2 + bigmoments3.BIG_MOMENTS3
for st in BM:
    jpg = glob.glob(f"/home/claude/bigmoments_out/{st.n:02d} */*Kindle cover*.jpg")[0]
    src, w, h = save_thumb(Image.open(jpg), f"big-moments/{st.slug}")
    add(id=f"bm-{st.n}", category="milestones", series="Big Moments", number=st.n, title=st.title,
        subtitle=st.sub, blurb=" ".join(st.blurb), ages="0–4", pages=24,
        formats=["Paperback", "Kindle", "Printable PDF"], extra="Tips for grown-ups", cover=src, w=w, h=h)

# 2. My First Story Books -------------------------------------------------
for st in stories.STORIES + stories2.STORIES2:
    jpg = glob.glob(f"/home/claude/stories_out/{st.n:02d} */*Kindle cover*.jpg")[0]
    src, w, h = save_thumb(Image.open(jpg), f"story-books/{st.slug}")
    add(id=f"story-{st.n}", category="stories", series="My First Story Books", number=st.n, title=st.title,
        subtitle=st.sub, blurb=" ".join(st.blurb), ages="0–4", pages=24,
        formats=["Paperback", "Kindle", "Printable PDF"], extra="“Can you find…?” game", cover=src, w=w, h=h)

# 3. My First Colouring Book ---------------------------------------------
for num, T in enumerate(themes.THEMES, 1):
    folder = f"/home/claude/books/My First Colouring Book - {T.name}"
    pdf = glob.glob(f"{folder}/*KDP Cover.pdf")[0]
    src, w, h = save_thumb(front_of_wrap(pdf, 8.5, 11), f"colouring/{T.slug}")
    add(id=f"colour-{num}", category="colouring", series="My First Colouring Book", number=num,
        title=T.name, subtitle=f"{len(T.items)} big pictures to colour", blurb=" ".join(T.blurb), ages="1–3",
        pages=72, formats=["Paperback", "Printable PDF"], extra="Extra-thick lines",
        cover=src, w=w, h=h)

# 4. Little Hands Colouring Club ------------------------------------------
for d in sorted(glob.glob("/home/claude/lh/out/[0-9]* */")):
    md = open(glob.glob(f"{d}*Listing.md")[0]).read()
    title = re.search(r"\*\*Title:\*\* (.+)", md).group(1).strip()
    sub = re.search(r"\*\*Subtitle:\*\* (.+)", md).group(1).strip()
    ages = re.search(r"\*\*Reading age:\*\* (.+)", md).group(1).strip()
    desc = md.split("## Description", 1)[1].strip().split("\n")[0].strip()
    n = int(os.path.basename(d.rstrip("/"))[:2])
    pdf = glob.glob(f"{d}*KDP Cover Wrap.pdf")[0]
    src, w, h = save_thumb(front_of_wrap(pdf, 8.5, 11), f"little-hands/{slugify(title)}")
    add(id=f"lh-{n}", category="little-hands", series="Little Hands Colouring Club", number=n, title=title,
        subtitle=sub, blurb=desc, ages=ages, pages=32, formats=["Paperback"], extra="Single-sided, US Letter",
        cover=src, w=w, h=h)

# 5. Baby & toddler learning ------------------------------------------------
P = "/home/claude/products"
learn = [
    ("hello-baby", "Hello Baby!", "A high-contrast book for newborns",
     "30 bold black-and-white pictures sized for a newborn’s developing eyes. Hold it 20–30 cm away during tummy time.",
     "0–6 months", 32, ["Paperback"], front_of_wrap(f"{P}/Hello Baby KDP/Hello Baby - KDP Cover.pdf", 8.5, 8.5)),
    ("high-contrast-cards", "High Contrast Baby Cards", "60 printable cards",
     "30 designs in black and white plus the same 30 with red, 5 × 7 in, with a parent guide for tummy time and cot sides.",
     "0–6 months", 32, ["Printable PDF"], render_page(f"{P}/High Contrast Baby Cards/High Contrast Baby Cards - A4.pdf")),
    ("busy-book", "My First Busy Book", "A 20-page Velcro learning binder",
     "Nine print-and-laminate activities: shadow matching, colours, shapes, feelings, big and small, and counting to five.",
     "18 months–3", 20, ["Printable PDF"], render_page(f"{P}/My First Busy Book/My First Busy Book - A4.pdf")),
    ("first-words", "100 First Words Flashcards", "Picture word cards in 8 categories",
     "Animals, food, things that go, at home, clothes, toys, outside and my body, colour-banded and ready to cut out.",
     "1–3", 19, ["Printable PDF"], render_page(f"{P}/100 First Words Flashcards/100 First Words Flashcards - A4.pdf")),
]
for k, (slug, title, sub, blurb, ages, pages, fmts, img) in enumerate(learn, 1):
    src, w, h = save_thumb(img, f"learning/{slug}")
    add(id=f"learn-{slug}", category="learning", series="Baby & Toddler Learning", number=k, title=title,
        subtitle=sub, blurb=blurb, ages=ages, pages=pages, formats=fmts, extra="", cover=src, w=w, h=h)

# 6. TRAYAKSH: The First Year (for parents) ----------------------------------
FY = "/home/claude/firstyear/out"
FY_PRICE = {"fy-before-him": "£4.99", "fy-first-year": "£5.99", "fy-toolkit": "£4.99", "fy-complete": "£9.99"}
fy = [
    ("fy-before-him", "before-him", "Before Him", "Book One: the nine months before Trayaksh",
     "Pregnancy with intention: plant variety, dark greens and fermented food, a calmer pregnancy, sound and voice before birth, "
     "and the honest story of a burn, a positive test and nine months of preparation.",
     32, "TRAYAKSH Book One - Before Him - A4.pdf"),
    ("fy-first-year", "the-first-year", "The First Year", "Book Two: birth to first steps",
     "A caesarean birth, feeding, newborn skin, mustard oil and the 40-day confinement examined, safe movement play, travel to India, "
     "baby swimming, first foods and allergens, nursery and a first birthday.",
     54, "TRAYAKSH Book Two - The First Year - A4.pdf"),
    ("fy-toolkit", "parents-toolkit", "The Parent's Toolkit", "Book Three: guides, trackers and journal pages",
     "The stage-by-stage reference guide, a month-by-month guide to year one, a 30-plants tracker, first-foods and allergen log, "
     "play log, milestones journal and 12 monthly letter pages to print and keep.",
     34, "TRAYAKSH Book Three - The Parents Toolkit - A4.pdf"),
    ("fy-complete", "complete-edition", "TRAYAKSH: The First Year", "The Complete Edition: all three books in one",
     "A scientist father's evidence-based account of one pregnancy and one first year: what the research says, what his family "
     "decided, and what happened. Includes the parent's reference guide, month-by-month guide, trackers and 12 monthly letter pages.",
     82, "TRAYAKSH The First Year - Complete Edition - A4.pdf"),
]
for k, (pid, slug, title, sub, blurb, pages, pdf) in enumerate(fy, 1):
    src, w, h = save_thumb(render_page(f"{FY}/{pdf}", 1, 80), f"first-year/{slug}")
    products.append(dict(id=pid, category="parents", series="TRAYAKSH: The First Year", number=k, title=title, subtitle=sub,
                         blurb=blurb, ages="For parents", pages=pages, formats=["Printable PDF"], extra="A4 and US Letter",
                         cover=src, w=w, h=h, links={}, price=FY_PRICE[pid]))

CATEGORIES = [
    ("parents", "For Parents: TRAYAKSH, The First Year", "A scientist dad's evidence-based story of one pregnancy and one first year, with practical guides and printable trackers. Buy the books one at a time, or all three in the Complete Edition."),
    ("milestones", "Big Moments", "Picture books for real toddler milestones: potty, teeth, nursery, a new baby. Each ends with tips for grown-ups."),
    ("stories", "Story Books", "First picture stories with simple, repeating words to read aloud: counting, colours, bedtime and more."),
    ("colouring", "My First Colouring Book", "Big, bold pictures with extra-thick lines, one per page, made for the very first crayons."),
    ("little-hands", "Little Hands Colouring Club", "Cosy themed colouring books for older little artists, printed single-sided."),
    ("learning", "Baby & Toddler Learning", "High-contrast cards for newborns, a Velcro busy book, flashcards and a first board-style book."),
]

ts = ["// Generated by make_shop_data.py. Do not edit by hand: store links live in store-links.json.",
      "import storeLinks from './store-links.json';",
      "export interface StoreLinks { stripe?: string; payhip?: string; amazon?: string; kindle?: string; etsy?: string }",
      "export type Format = 'Printable PDF';",
      "export type CategoryId = " + " | ".join(f"'{c[0]}'" for c in CATEGORIES) + ";",
      "export interface Product {",
      "  id: string; category: CategoryId; series: string; number: number; title: string; subtitle: string;",
      "  blurb: string; ages: string; pages: number; formats: Format[]; extra: string; price?: string;",
      "  cover: string; w: number; h: number;",
      "  links: StoreLinks;",
      "}",
      "export const CATEGORIES: { id: CategoryId; name: string; description: string }[] = "
      + json.dumps([{"id": a, "name": b, "description": c} for a, b, c in CATEGORIES], ensure_ascii=False, indent=2) + ";",
      "const RAW: Product[] = " + json.dumps(products, ensure_ascii=False, indent=2) + ";",
      "const LINKS = storeLinks as Record<string, StoreLinks>;",
      "export const PRODUCTS: Product[] = RAW.map((p) => ({ ...p, links: { ...p.links, ...(LINKS[p.id] ?? {}) } }));",
      ""]
open(f"{REPO}/src/books-data.ts", "w").write("\n".join(ts))
links_path = f"{REPO}/src/store-links.json"
existing = json.load(open(links_path)) if os.path.exists(links_path) else {}
merged = {p["id"]: existing.get(p["id"], {}) for p in products}
json.dump(merged, open(links_path, "w"), ensure_ascii=False, indent=2)
open(links_path, "a").write("\n")
json.dump([{k: p.get(k, "") for k in ("id", "category", "series", "number", "title", "subtitle", "blurb", "price", "formats")}
           for p in products], open("/home/claude/shop_products.json", "w"), ensure_ascii=False, indent=1)
from collections import Counter
print(len(products), Counter(p["category"] for p in products))
