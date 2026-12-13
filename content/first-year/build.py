"""Builds TRAYAKSH: The First Year as three books plus a Complete Edition, in A4 and US Letter.

Source text lives in src/*.md with a few extra directives:
  @part N | Title | dates | blurb        part opener page
  @chapter Label | When | Title          chapter opener (new page)
  @section Title                         unnumbered section (new page)
  @epigraph text | source
  :::kind Title ... :::                  boxes: takeaway, try, care, framework, month, checklist
"""
import html
import re
import sys
from pathlib import Path

import markdown
from weasyprint import HTML

ROOT = Path(__file__).parent
SRC = ROOT / "src"
OUT = ROOT / "out"
OUT.mkdir(exist_ok=True)

AUTHOR = "Dr Gnaneshwer Jadav"
YEAR = 2026

BOOKS = {
    "before-him": dict(
        num="Book One", title="Before Him", sub="The Nine Months Before Trayaksh",
        tag="A scientist father's evidence-based pregnancy: food, calm, sound and support",
        bg="#14788c", accent="#e0f2f6",
        files=["00_note", "01_prologue", "02_ch1", "03_ch2", "04_ch3", "05_ch4"],
        toolkit=["plants", "questions"], refs={1},
    ),
    "the-first-year": dict(
        num="Book Two", title="The First Year", sub="Birth to First Steps",
        tag="Birth, feeding, movement, travel, swimming and first steps, and what the evidence says",
        bg="#0e4d7a", accent="#e8f3fb",
        files=["00_note", "06_ch5", "07_ch6", "08_ch7", "09_ch8", "10_ch9", "11_ch10", "12_ch11"],
        toolkit=["monthly", "foods", "movement", "milestones", "letters"], refs={2},
    ),
    "parents-toolkit": dict(
        num="Book Three", title="The Parent's Toolkit", sub="Guides, Trackers and Journal Pages",
        tag="The whole method on one shelf: a stage-by-stage guide plus printable planners",
        bg="#0d5c3e", accent="#e5f5ee",
        files=["20_guide"],
        toolkit=["monthly", "tired", "questions", "plants", "foods", "movement", "milestones", "letters"],
        refs={1, 2, 3},
    ),
    "complete-edition": dict(
        num="The Complete Edition", title="The First Year", sub="Pregnancy, Birth and the First Twelve Months",
        tag="All three books in one: the story, the science and the toolkit",
        bg="#0a2f4a", accent="#d0e9f7",
        files=["00_note", "01_prologue", "02_ch1", "03_ch2", "04_ch3", "05_ch4",
               "06_ch5", "07_ch6", "08_ch7", "09_ch8", "10_ch9", "11_ch10", "12_ch11", "20_guide"],
        toolkit=["monthly", "tired", "questions", "plants", "foods", "movement", "milestones", "letters"],
        refs={1, 2, 3},
    ),
}

# (volumes, reference). 1 = pregnancy, 2 = first year, 3 = guide only
REFS = [
    ({2}, "Ball TM, Castro-Rodriguez JA, Griffith KA, Holberg CJ, Martinez FD, Wright AL. Siblings, day-care attendance, and the risk of asthma and wheezing during childhood. <i>New England Journal of Medicine</i>. 2000;343(8):538–543."),
    ({2}, "Clark DL, Kreutzberg JR, Chee FKW. Vestibular stimulation influence on motor development in infants. <i>Science</i>. 1977;196(4295):1228–1229."),
    ({1}, "DeCasper AJ, Spence MJ. Prenatal maternal speech influences newborns' perception of speech sounds. <i>Infant Behavior and Development</i>. 1986;9(2):133–150."),
    ({2, 3}, "Du Toit G, Roberts G, Sayre PH, et al. Randomized trial of peanut consumption in infants at risk for peanut allergy (LEAP). <i>New England Journal of Medicine</i>. 2015;372:803–813."),
    ({2}, "Kaplan R, Kaplan S. <i>The Experience of Nature: A Psychological Perspective</i>. Cambridge University Press; 1989."),
    ({2}, "Kumar A, Mishra S, Singh S, et al. (Darmstadt GL, Kumar V, senior authors). Effect of sunflower seed oil emollient therapy on newborn infant survival in Uttar Pradesh, India: a community-based, cluster randomized, open-label controlled trial. <i>PLOS Medicine</i>. 2021;18(9):e1003680."),
    ({2}, "Leo I, Leone S, Dicataldo R, et al. A non-randomized pilot study on the benefits of baby swimming on motor development. <i>International Journal of Environmental Research and Public Health</i>. 2022;19(15):9262."),
    ({1}, "Mahmassani HA, Switkowski KM, Scott TM, et al. Maternal intake of lutein and zeaxanthin during pregnancy is positively associated with offspring verbal intelligence and behavior regulation in mid-childhood in the Project Viva cohort. <i>Journal of Nutrition</i>. 2021;151(3):615–627."),
    ({2}, "Mahmassani HA, Switkowski KM, Johnson EJ, et al. Early childhood lutein and zeaxanthin intake is positively associated with early childhood receptive vocabulary and mid-childhood executive function but no other cognitive or behavioral outcomes in Project Viva. <i>Journal of Nutrition</i>. 2022. doi:10.1093/jn/nxac188."),
    ({2, 3}, "Martorell R, Onis M de, Martines J, et al. WHO Motor Development Study: windows of achievement for six gross motor development milestones. <i>Acta Paediatrica Supplement</i>. 2006;450:86–95."),
    ({1, 3}, "McDonald D, Hyde E, Debelius JW, et al. American Gut: an open platform for citizen science microbiome research. <i>mSystems</i>. 2018;3(3):e00031-18."),
    ({2}, "Mullany LC, Darmstadt GL, Khatry SK, Tielsch JM. Traditional massage of newborns in Nepal: implications for trials of improved practice. <i>Journal of Tropical Pediatrics</i>. 2005;51(2):82–86."),
    ({2, 3}, "Rook GAW, Martinelli R, Brunet LR. Innate immune responses to mycobacteria and the downregulation of atopic responses. <i>Current Opinion in Allergy and Clinical Immunology</i>. 2003;3(5):337–342. (The \"Old Friends\" hypothesis.)"),
    ({2}, "Santos C, Burnay C, Button C, Cordovil R. Effects of exposure to formal aquatic activities on babies younger than 36 months: a systematic review. <i>International Journal of Environmental Research and Public Health</i>. 2023;20(8):5610."),
    ({2}, "Sarkar R, Basu S, Agrawal RK, Gupta P. Skin care for the newborn. <i>Indian Pediatrics</i>. 2010;47(7):593–598."),
    ({1}, "Shonkoff JP, Garner AS, et al. The lifelong effects of early childhood adversity and toxic stress. <i>Pediatrics</i>. 2012;129(1):e232–e246."),
    ({2}, "Sigmundsson H, Hopkins B. Baby swimming: exploring the effects of early intervention on subsequent motor abilities. <i>Child: Care, Health and Development</i>. 2010;36(3):428–430."),
    ({1}, "Suárez-Martínez C, Santaella-Pascual M, Yagüe-Guirao G, Martínez-Graciá C. Infant gut microbiota colonization: influence of prenatal and postnatal factors, focusing on diet. <i>Frontiers in Microbiology</i>. 2023;14:1236254."),
    ({1, 2}, "Vishwanathan R, Kuchan MJ, Sen S, Johnson EJ. Lutein and preterm infants with decreased concentrations of brain carotenoids. <i>Journal of Pediatric Gastroenterology and Nutrition</i>. 2014;59(5):659–665."),
    ({1, 3}, "Wastyk HC, Fragiadakis GK, Perelman D, et al. Gut-microbiota-targeted diets modulate human immune status. <i>Cell</i>. 2021;184(16):4137–4153."),
    ({2}, "Jorgensen R. <i>Early Years Swimming: Adding Capital to Young Australians</i>. Final report. Griffith Institute for Educational Research, Griffith University; 2013. (Funded by the swim school industry.)"),
    ({2, 3}, "World Health Organization. <i>WHO recommendations on maternal and newborn care for a positive postnatal experience</i>. Geneva: WHO; 2022."),
    ({1, 2, 3}, "NHS (nhs.uk). Guidance pages consulted: vitamins, supplements and nutrition in pregnancy; foods to avoid in pregnancy; sex in pregnancy; washing and bathing your baby; how to dress a newborn; keeping your baby active (tummy time); weaning and food allergies; foods to avoid giving babies and young children; travelling with a baby. Accessed December 2026."),
    ({2, 3}, "Association of Paediatric Chartered Physiotherapists. <i>Baby walkers: are they necessary?</i> Information for parents and carers. 2024."),
    ({1, 2, 3}, "Jadav G. <i>The Biology of Opportunity</i>. Forthcoming."),
]

CSS = """
@page { size: SIZE; margin: 24mm 21mm 24mm 21mm;
  @top-center { content: string(running); font-family: 'Source Sans 3'; font-size: 7.5pt; letter-spacing: .18em; text-transform: uppercase; color: #8a93a3; }
  @bottom-center { content: counter(page); font-family: 'Source Sans 3'; font-size: 8.5pt; color: #8a93a3; } }
@page cover { margin: 0; @top-center { content: none } @bottom-center { content: none } }
@page front { @top-center { content: none } @bottom-center { content: none } }
@page opener { @top-center { content: none } }
@page tool { margin: 16mm 16mm 18mm 16mm; @top-center { content: none } }
html { font-family: 'Crimson Text', Georgia, serif; font-size: 12.2pt; line-height: 1.5; color: #1d2733; }
body { margin: 0; }
p { margin: 0 0 .62em; text-align: justify; hyphens: auto; orphans: 2; widows: 2; }
em, i { font-style: italic; }
strong { font-weight: 600; }
h1, h2, h3, h4, .sans { font-family: 'Source Sans 3', sans-serif; }
h2 { font-size: 13.5pt; font-weight: 700; color: ACCENTDARK; margin: 1.5em 0 .45em; page-break-after: avoid; letter-spacing: .01em; }
h3 { font-size: 11.5pt; font-weight: 700; margin: 1.2em 0 .3em; color: #1d2733; page-break-after: avoid; }
ul, ol { margin: .2em 0 .8em; padding-left: 1.3em; }
li { margin: 0 0 .3em; }
blockquote { margin: 1.1em 1.4em; padding: .1em 0 .1em 1em; border-left: 2.5pt solid ACCENTDARK; font-style: italic; color: #2c3a4a; }
blockquote p { text-align: left; }

/* cover */
.cover { page: cover; width: 100%; height: PAGEH; background: BG; color: white; position: relative; overflow: hidden; page-break-after: always; }
.cover .mark { position: absolute; right: -40mm; top: 22mm; width: 150mm; height: 150mm; opacity: .16; }
.cover .inner { position: absolute; left: 20mm; right: 20mm; top: 34mm; }
.cover .vol { font-family: 'Source Sans 3'; font-weight: 600; letter-spacing: .32em; font-size: 10pt; text-transform: uppercase; opacity: .85; }
.cover .t1 { font-family: 'Crimson Text'; font-weight: 700; font-size: 62pt; letter-spacing: .06em; line-height: 1; margin-top: 16mm; }
.cover .t2 { font-family: 'Crimson Text'; font-style: italic; font-size: 30pt; margin-top: 5mm; line-height: 1.1; }
.cover .t3 { font-family: 'Source Sans 3'; font-size: 13pt; margin-top: 6mm; opacity: .9; }
.cover .rule { width: 22mm; height: 1.2pt; background: white; opacity: .7; margin: 12mm 0 8mm; }
.cover .tag { font-family: 'Crimson Text'; font-size: 15pt; line-height: 1.35; max-width: 125mm; opacity: .95; }
.cover .author { position: absolute; left: 20mm; bottom: 24mm; font-family: 'Source Sans 3'; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; font-size: 11pt; }
.cover .series { position: absolute; right: 20mm; bottom: 24mm; font-family: 'Source Sans 3'; font-size: 8.5pt; letter-spacing: .14em; text-transform: uppercase; opacity: .75; text-align: right; }

/* front matter */
.front { page: front; page-break-after: always; }
.title-page { text-align: center; padding-top: 48mm; }
.title-page .t1 { font-family: 'Crimson Text'; font-weight: 700; font-size: 40pt; letter-spacing: .08em; }
.title-page .t2 { font-family: 'Crimson Text'; font-style: italic; font-size: 20pt; margin-top: 3mm; }
.title-page .t3 { font-family: 'Source Sans 3'; font-size: 11pt; color: #5a6070; margin-top: 4mm; letter-spacing: .06em; }
.title-page .by { font-family: 'Source Sans 3'; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; font-size: 10.5pt; margin-top: 40mm; }
.copyright { font-size: 9.5pt; line-height: 1.45; color: #3c4756; padding-top: 110mm; }
.copyright p { text-align: left; margin-bottom: .7em; }
.dedication { text-align: center; padding-top: 60mm; font-style: italic; font-size: 14pt; line-height: 1.6; }
.dedication p { text-align: center; }
.toc h1 { font-family: 'Source Sans 3'; font-size: 20pt; font-weight: 700; margin: 0 0 8mm; color: ACCENTDARK; }
.toc ul { list-style: none; padding: 0; margin: 0; }
.toc li { margin: 0 0 1.25mm; font-size: 10.6pt; }
.toc li.part { font-family: 'Source Sans 3'; font-weight: 700; font-size: 8pt; letter-spacing: .2em; text-transform: uppercase; color: ACCENTDARK; margin-top: 3.5mm; }
.toc li.tk { margin-top: 5mm; }
.toc a { color: inherit; text-decoration: none; }
.toc a::after { content: leader('.') target-counter(attr(href), page); color: #8a93a3; }
.toc li.part a::after { content: none; }
.toc .lab { font-family: 'Source Sans 3'; font-size: 8.5pt; color: #8a93a3; letter-spacing: .08em; text-transform: uppercase; margin-right: 2mm; }

/* openers */
.part-open { page: opener; page-break-before: always; page-break-after: always; padding-top: 55mm; text-align: center; }
.part-open .pn { font-family: 'Source Sans 3'; font-size: 10pt; letter-spacing: .35em; text-transform: uppercase; color: ACCENTDARK; }
.part-open h1 { font-family: 'Crimson Text'; font-size: 34pt; font-weight: 700; margin: 6mm 0 3mm; }
.part-open .dates { font-family: 'Source Sans 3'; color: #5a6070; font-size: 11pt; }
.part-open .blurb { font-style: italic; max-width: 115mm; margin: 14mm auto 0; font-size: 13pt; color: #2c3a4a; }
.chapter { page: opener; page-break-before: always; padding-top: 16mm; string-set: running content(text); }
.ch-label { font-family: 'Source Sans 3'; font-size: 9pt; letter-spacing: .3em; text-transform: uppercase; color: ACCENTDARK; }
.chapter h1 { font-family: 'Crimson Text'; font-weight: 700; font-size: 26pt; line-height: 1.12; margin: 3mm 0 2mm; string-set: running content(text); }
.ch-when { font-family: 'Source Sans 3'; font-size: 10.5pt; color: #5a6070; margin-bottom: 9mm; }
.section-h { page-break-before: always; font-family: 'Crimson Text'; font-weight: 700; font-size: 24pt; margin: 14mm 0 7mm; line-height: 1.15; string-set: running content(text); }
.epigraph { border: 0; margin: 0 0 10mm 0; padding: 0; max-width: 125mm; font-style: italic; color: #3c4756; }
.epigraph p { margin: 0; text-align: left; font-size: 12.5pt; }
.epigraph .src { font-style: normal; font-family: 'Source Sans 3'; font-size: 9pt; letter-spacing: .06em; color: #8a93a3; margin-top: 1.5mm; }

/* boxes */
.box { margin: 1.1em 0; padding: 4mm 5mm 2.5mm; border-radius: 2.5mm; page-break-inside: avoid; }
.box h4 { font-family: 'Source Sans 3'; font-size: 8.8pt; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; margin: 0 0 2mm; }
.box p, .box li { font-size: 11pt; text-align: left; }
.box ul { margin-bottom: .4em; }
.takeaway { background: ACCENT; border-left: 3pt solid ACCENTDARK; } .takeaway h4 { color: ACCENTDARK; }
.try { background: #fff7e6; border-left: 3pt solid #d68a00; } .try h4 { color: #a86a00; }
.care { background: #fdeeee; border-left: 3pt solid #b3261e; } .care h4 { color: #b3261e; }
.framework { background: #f2f5f7; border: 1pt solid #dfe5ea; } .framework h4 { color: #3c4756; }
.month { background: #f7fafc; border: 1pt solid #dfe5ea; padding-top: 3mm; }
.month h4 { color: ACCENTDARK; font-size: 10pt; letter-spacing: .05em; text-transform: none; }
.month h4 span { color: #5a6070; font-weight: 400; margin-left: 2mm; }
.checklist ul { list-style: none; padding-left: 0; }
.checklist li { padding-left: 7mm; position: relative; margin-bottom: 2.4mm; }
.checklist li::before { content: ''; position: absolute; left: 0; top: 1.3mm; width: 3.2mm; height: 3.2mm; border: 1pt solid #5a6070; border-radius: .6mm; }

/* toolkit pages */
.tool { page: tool; page-break-before: always; string-set: running content(text); }
.tool h1 { font-family: 'Crimson Text'; font-weight: 700; font-size: 21pt; margin: 0 0 1mm; }
.tool .hint { font-family: 'Source Sans 3'; font-size: 9pt; color: #5a6070; margin-bottom: 5mm; }
.tool table { width: 100%; border-collapse: collapse; font-family: 'Source Sans 3'; font-size: 8.8pt; }
.tool th { background: ACCENT; color: ACCENTDARK; text-align: left; padding: 2mm; font-weight: 700; border: .6pt solid #c9d3dc; }
.tool td { border: .6pt solid #c9d3dc; padding: 0 2mm; height: 8.6mm; vertical-align: middle; }
.tool td.lab { color: #3c4756; font-weight: 600; width: 34mm; }
.tool .grid { display: block; }
.tool .cell { display: inline-block; width: 30.5%; height: 11mm; border: .6pt solid #c9d3dc; border-radius: 1.5mm; margin: 0 1.2% 2.2mm 0; vertical-align: top; position: relative; }
.tool .cell span { position: absolute; left: 1.6mm; top: .8mm; font-family: 'Source Sans 3'; font-size: 7pt; color: #8a93a3; }
.lines { margin-top: 3mm; }
.lines div { border-bottom: .6pt solid #c9d3dc; height: 9mm; }
.tool .stamp { float: right; border: .8pt dashed #a8b4c0; border-radius: 2mm; width: 55mm; height: 42mm; margin: 0 0 3mm 5mm; font-family: 'Source Sans 3'; font-size: 8pt; color: #a8b4c0; text-align: center; padding-top: 18mm; box-sizing: border-box; }
.tool .meta { font-family: 'Source Sans 3'; font-size: 10pt; color: #3c4756; margin: 2mm 0; }
.refs { font-size: 9.8pt; line-height: 1.42; }
.refs li { margin-bottom: 2mm; text-align: left; }
.about p { text-align: left; }
.series-page li { margin-bottom: 3mm; }
"""

MARK_SVG = """<svg class="mark" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
<g fill="none" stroke="white" stroke-width="2.2">
<circle cx="100" cy="100" r="96"/><circle cx="100" cy="100" r="70"/>
<ellipse cx="100" cy="100" rx="60" ry="30"/><circle cx="100" cy="100" r="14" fill="white"/>
<ellipse cx="100" cy="52" rx="16" ry="8"/></g></svg>"""


def esc(s):
    return html.escape(s, quote=False)


def md(text):
    return markdown.markdown(text, extensions=["sane_lists"])


class Doc:
    def __init__(self):
        self.toc = []
        self.n = 0

    def anchor(self, kind, title, label=""):
        self.n += 1
        aid = f"s{self.n}"
        self.toc.append((kind, title, label, aid))
        return aid

    def convert(self, raw):
        out, buf = [], []
        lines = raw.split("\n")
        i = 0

        def flush():
            if buf:
                out.append(md("\n".join(buf)))
                buf.clear()

        while i < len(lines):
            ln = lines[i]
            if ln.startswith("@part "):
                flush()
                n, title, dates, blurb = [x.strip() for x in ln[6:].split("|")]
                aid = self.anchor("part", f"Part {n}: {title}")
                out.append(f'<section class="part-open" id="{aid}"><div class="pn">Part {esc(n)}</div>'
                           f'<h1>{esc(title)}</h1><div class="dates">{esc(dates)}</div>'
                           f'<p class="blurb">{esc(blurb)}</p></section>')
            elif ln.startswith("@chapter "):
                flush()
                label, when, title = [x.strip() for x in ln[9:].split("|")]
                aid = self.anchor("chapter", title, label)
                out.append(f'<div class="chapter" id="{aid}"><div class="ch-label">{esc(label)}</div>'
                           f'<h1>{esc(title)}</h1><div class="ch-when">{esc(when)}</div></div>')
            elif ln.startswith("@section "):
                flush()
                title = ln[9:].strip()
                aid = self.anchor("section", title)
                out.append(f'<h1 class="section-h" id="{aid}">{esc(title)}</h1>')
            elif ln.startswith("@epigraph "):
                flush()
                text, src = [x.strip() for x in ln[10:].split("|")]
                out.append(f'<blockquote class="epigraph"><p>{esc(text)}</p><div class="src">{esc(src)}</div></blockquote>')
            elif ln.startswith(":::"):
                flush()
                head = ln[3:].strip()
                kind, _, title = head.partition(" ")
                inner = []
                i += 1
                while not lines[i].startswith(":::"):
                    inner.append(lines[i])
                    i += 1
                if kind == "month":
                    age, label = [x.strip() for x in title.split("|")]
                    h = f"<h4>{esc(age)}<span>{esc(label)}</span></h4>"
                elif title:
                    h = f"<h4>{esc(title)}</h4>"
                else:
                    h = ""
                out.append(f'<div class="box {kind}">{h}{md(chr(10).join(inner))}</div>')
            else:
                buf.append(ln)
            i += 1
        flush()
        return "\n".join(out)


# ---------------- toolkit pages ----------------
def tool(doc, title, hint, body):
    aid = doc.anchor("tool", title)
    return f'<section class="tool" id="{aid}"><h1>{esc(title)}</h1><div class="hint">{hint}</div>{body}</section>'


def t_plants(doc):
    cells = "".join(f'<div class="cell"><span>{n}</span></div>' for n in range(1, 31))
    body = (f'<div class="meta">Week starting: ______________________ &nbsp;&nbsp; Total this week: ______</div>'
            f'<div class="grid">{cells}</div>'
            '<table><tr><th>Ideas when you are stuck</th></tr>'
            '<tr><td>Herbs and spices count: coriander, cumin, turmeric, ginger, garlic, mint, cinnamon.</td></tr>'
            '<tr><td>Swap one grain: oats, barley, millet, quinoa, brown rice, rye.</td></tr>'
            '<tr><td>Use a mixed bag: frozen mixed veg, mixed beans, mixed seeds and mixed nuts.</td></tr></table>')
    pages = [tool(doc, "30 Plants a Week Tracker",
                  "Write each different plant you eat this week in a box: vegetables, fruit, grains, pulses, nuts, seeds, "
                  "herbs and spices all count. Each plant counts once per week. Print as many copies as you like.", body)]
    return "".join(pages)


def t_foods(doc):
    allergens = ["Egg (well cooked)", "Cows' milk (in food)", "Wheat / gluten", "Peanut (smooth butter or ground)",
                 "Tree nuts (ground)", "Sesame (tahini or ground)", "Soya", "Fish", "Shellfish (well cooked)",
                 "Mustard", "Celery", "Lupin"]
    rows = "".join(f'<tr><td class="lab">{esc(a)}</td><td></td><td></td><td></td><td></td></tr>' for a in allergens)
    body = ('<table><tr><th>Food</th><th>First tried (date)</th><th>Amount</th><th>Any reaction?</th><th>Kept in diet?</th></tr>'
            f'{rows}</table>'
            '<p style="font-family:Source Sans 3;font-size:8.5pt;color:#5a6070;margin-top:3mm;text-align:left">'
            'Introduce one new allergen at a time, in a small amount, early in the day, so you can watch for a reaction. '
            'Signs such as swelling of the lips or face, difficulty breathing, or a sudden floppy, pale baby are an emergency: call 999. '
            'If your baby has eczema, a known allergy or a strong family history, talk to your GP or health visitor first. '
            'Nuts and seeds must be finely ground or smooth butters. No whole nuts under five.</p>')
    veg = "".join('<tr><td></td><td></td><td></td><td></td></tr>' for _ in range(22))
    body2 = ('<table><tr><th>Date</th><th>New food or texture</th><th>Liked / not yet / no</th><th>Try again on</th></tr>'
             f'{veg}</table>')
    return (tool(doc, "First Foods and Allergen Log", "From around six months. Babies often need many tastes before they accept a new food.", body)
            + tool(doc, "New Tastes Diary", "Keep offering. A “not yet” today is often a “yes” next week.", body2))


def t_movement(doc):
    days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
    head = "".join(f"<th>{d}</th>" for d in days)
    rows = "".join(f'<tr><td class="lab">{r}</td>' + "<td></td>" * 7 + "</tr>" for r in
                   ["Tummy time (mins)", "Floor play", "Outside time", "Reading / songs", "Bath or water play",
                    "Something new seen", "Notes"])
    week = f'<div class="meta">Week of: ______________________</div><table><tr><th></th>{head}</tr>{rows}</table>'
    return tool(doc, "Movement and Play Week", "Little and often. Aim to build up tummy time across the day, only while your baby is awake and watched.",
                week + '<div style="height:7mm"></div>' + f'<div class="meta">Week of: ______________________</div><table><tr><th></th>{head}</tr>{rows}</table>')


def t_milestones(doc):
    ms = [("Holds head steady", "around 3–4 months"), ("Rolls over", "around 4–6 months"),
          ("Sits without support", "3.8–9.2 months*"), ("Stands with help", "4.8–11.4 months*"),
          ("Crawls on hands and knees", "5.2–13.5 months* (some babies never crawl)"), ("Walks holding furniture", "5.9–13.7 months*"),
          ("Stands alone", "6.9–16.9 months*"), ("Walks alone", "8.2–17.6 months*"),
          ("First smile", "around 6–8 weeks"), ("Laughs", "around 3–4 months"), ("Babbles (ba-ba, da-da)", "around 6–9 months"),
          ("Waves / points", "around 9–12 months"), ("First word", "around 12 months, often later"), ("First tooth", "anywhere from 4 to 12 months")]
    rows = "".join(f'<tr><td class="lab">{esc(m)}</td><td style="color:#5a6070">{esc(w)}</td><td></td><td></td></tr>' for m, w in ms)
    body = (f'<table><tr><th>Milestone</th><th>Typical range</th><th>Date</th><th>Where / what happened</th></tr>{rows}</table>'
            '<p style="font-family:Source Sans 3;font-size:8.5pt;color:#5a6070;margin-top:3mm;text-align:left">'
            '* WHO Motor Development Study windows (1st to 99th percentile) for healthy children in five countries. '
            'Every baby has their own timetable. If you have any worries about your baby’s development, talk to your health visitor.</p>')
    return tool(doc, "Milestones Journal", "Not a test, a memory book. Write down the moments, and what you were doing when they happened.", body)


def t_letters(doc):
    out = []
    for m in range(1, 13):
        lines = '<div class="lines">' + "<div></div>" * 15 + "</div>"
        body = (f'<div class="stamp">Photo</div><div class="meta">Date: _______________</div>'
                f'<div class="meta">This month you loved: ______________________________</div>'
                f'<div class="meta">You learned to: ____________________________________</div>'
                f'<div class="meta">We went to: _______________________________________</div>'
                f'<div style="clear:both"></div><div class="meta" style="margin-top:4mm">Dear little one,</div>{lines}')
        title = f"Month {m}: A Letter to You"
        if m == 1:
            out.append(tool(doc, title, "One page a month. Write it for them to read when they are grown.", body))
        else:
            out.append(f'<section class="tool"><h1>{esc(title)}</h1><div class="hint">&nbsp;</div>{body}</section>')
    return "".join(out)


def t_md(doc, name):
    return doc.convert((SRC / name).read_text())


def toolkit_html(doc, items):
    parts = []
    monthly = (SRC / "21_monthly.md").read_text()
    sec = {k: v for k, v in zip(["monthly", "tired", "questions"],
                                 re.split(r"\n(?=@section )", monthly))}
    for it in items:
        if it in sec:
            parts.append(doc.convert(sec[it]))
        else:
            parts.append({"plants": t_plants, "foods": t_foods, "movement": t_movement,
                          "milestones": t_milestones, "letters": t_letters}[it](doc))
    return "".join(parts)


def build(slug, size):
    B = BOOKS[slug]
    doc = Doc()
    accentdark = B["bg"]
    pageh = "297mm" if size == "A4" else "279.4mm"
    css = (CSS.replace("SIZE", size).replace("PAGEH", pageh).replace("ACCENTDARK", accentdark)
           .replace("ACCENT;", B["accent"] + ";").replace("BG", B["bg"]))
    full_title = f"TRAYAKSH: {B['title']}"

    def load(f):
        t = (SRC / f"{f}.md").read_text()
        if f == "20_guide" and slug == "complete-edition":
            t = ("@part Three | The Protocol | For any stage | Every idea in this book in one place: what to do, "
                 "when, and why, plus the trackers and journal pages to help you do it.\n\n" + t)
        return t
    body = "".join(doc.convert(load(f)) for f in B["files"])
    # toolkit opener
    aid_tk = doc.anchor("section", "Your Toolkit")
    tk_open = (f'<section class="part-open" id="{aid_tk}"><div class="pn">Toolkit</div><h1>Your Toolkit</h1>'
               '<div class="dates">Print, pin, fill in</div><p class="blurb">These pages are made to be printed and used. '
               'Print a fresh copy of any tracker whenever you need one. They are not homework. They are a way of noticing '
               'what is working, and of keeping the memories you will want later.</p></section>')
    tk = toolkit_html(doc, B["toolkit"])
    refs = "".join(f"<li>{r}</li>" for v, r in REFS if v & B["refs"])
    aid_refs = doc.anchor("section", "Sources")
    aid_about = doc.anchor("section", "About the Author")
    back = (f'<h1 class="section-h" id="{aid_refs}">Sources</h1>'
            '<p>The main studies and guidelines this book draws on. Where research is small, early or industry-funded, the text says so. '
            'Health guidance changes; always check the latest NHS advice and talk to your midwife, health visitor or GP.</p>'
            f'<ol class="refs">{refs}</ol>'
            f'<div class="about"><h1 class="section-h" id="{aid_about}">About the Author</h1>'
            '<p><strong>Dr Gnaneshwer Jadav</strong> is a researcher, founder and educator working across healthcare, education and technology. '
            'He holds a PhD in Immunology from the Università di Verona, an MSc in Medical Biotechnology from the Università di Siena, '
            'an MBA in Healthcare Management from the University of Kent and a BPharm from Kakatiya University, and completed postdoctoral '
            'research at Linköping University in Sweden.</p>'
            '<p>He is the founder of Aksh Health, a clinical AI platform, and of Fluent Institute, an education platform working in the UK and India, '
            'and teaches and consults in product management. He has written books on product management and decision-making, and a series of '
            'picture books, story books and colouring books for his son.</p>'
            '<p>He lives in London with his wife Kapisha and their son Trayaksh. This is his first book about something that genuinely surprised him.</p></div>'
            '<div class="series-page"><h2>The TRAYAKSH: The First Year series</h2><ul>'
            '<li><strong>Book One: Before Him.</strong> The nine months before Trayaksh: food, calm, sound and support in pregnancy.</li>'
            '<li><strong>Book Two: The First Year.</strong> Birth to first steps: feeding, skin, movement, travel, swimming and nursery.</li>'
            '<li><strong>Book Three: The Parent’s Toolkit.</strong> The stage-by-stage guide plus printable trackers and journal pages.</li>'
            '<li><strong>The Complete Edition.</strong> All three in one volume.</li></ul>'
            '<p>Picture books, story books and colouring books made for Trayaksh are available at <span style="white-space:nowrap;hyphens:none">www.trayakshsingh.co.uk/books</span></p></div>')

    toc_items = []
    for kind, title, label, aid in doc.toc:
        if kind == "part":
            toc_items.append(f'<li class="part"><a href="#{aid}">{esc(title)}</a></li>')
        elif kind == "tool" and title.startswith("Month ") and not title.startswith("Month 1:"):
            continue
        else:
            lab = f'<span class="lab">{esc(label)}</span>' if label and label.startswith("Chapter") else ""
            cls = ' class="tk"' if title == "Your Toolkit" else ""
            t = "Monthly Letters (12 pages)" if title.startswith("Month 1:") else title
            toc_items.append(f'<li{cls}><a href="#{aid}">{lab}{esc(t)}</a></li>')

    series_line = "TRAYAKSH: The First Year" if slug != "complete-edition" else "All three books in one volume"
    cover = (f'<div class="cover">{MARK_SVG}<div class="inner"><div class="vol">{esc(B["num"])}</div>'
             f'<div class="t1">TRAYAKSH</div><div class="t2">{esc(B["title"])}</div><div class="t3">{esc(B["sub"])}</div>'
             f'<div class="rule"></div><div class="tag">{esc(B["tag"])}</div></div>'
             f'<div class="author">{AUTHOR}</div><div class="series">{esc(series_line)}</div></div>')
    title_page = (f'<div class="front title-page"><div class="t1">TRAYAKSH</div><div class="t2">{esc(B["title"])}</div>'
                  f'<div class="t3">{esc(B["num"])} · {esc(B["sub"])}</div><div class="by">{AUTHOR}</div></div>')
    copyright = (f'<div class="front copyright"><p><strong>{esc(full_title)}</strong> ({esc(B["num"])})<br>{esc(B["sub"])}</p>'
                 f'<p>First published {YEAR}. Copyright © {YEAR} {AUTHOR}. All rights reserved.</p>'
                 '<p>This digital edition is licensed for the personal use of the purchaser. The trackers and journal pages may be printed for '
                 'your own family’s use. Please do not share or resell the file.</p>'
                 '<p><strong>Important.</strong> This book describes one family’s experience and the research behind their choices. It is for '
                 'education and information only and is not a substitute for professional medical advice, diagnosis or treatment. Always follow '
                 'the advice of your own midwife, health visitor, GP or paediatrician. In an emergency, call 999. For urgent advice in the UK, call NHS 111.</p>'
                 '<p>Typeset in Crimson Text and Source Sans 3.</p></div>')
    dedication = ('<div class="front dedication"><p>For Kapisha,<br>who burned and healed and built a life in the same year.</p>'
                  '<p style="margin-top:10mm">And for Trayaksh,<br>who arrived early, walked early, and surprised everyone.</p></div>')
    toc = f'<div class="front toc"><h1>Contents</h1><ul>{"".join(toc_items)}</ul></div>'

    page = (f'<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>{esc(full_title)}</title>'
            f'<meta name="author" content="{AUTHOR}"><style>{css}</style></head><body>'
            f'{cover}{title_page}{copyright}{dedication}{toc}{body}{tk_open}{tk}{back}</body></html>')
    label = "A4" if size == "A4" else "US Letter"
    nice = {"before-him": "TRAYAKSH Book One - Before Him", "the-first-year": "TRAYAKSH Book Two - The First Year",
            "parents-toolkit": "TRAYAKSH Book Three - The Parents Toolkit",
            "complete-edition": "TRAYAKSH The First Year - Complete Edition"}[slug]
    path = OUT / f"{nice} - {label}.pdf"
    (OUT / f"{slug}-{label.replace(' ', '')}.html").write_text(page)
    HTML(string=page, base_url=str(ROOT)).write_pdf(path)
    return path


if __name__ == "__main__":
    which = sys.argv[1:] or list(BOOKS)
    for slug in which:
        for size in ("A4", "letter"):
            p = build(slug, size)
            print(p.name)
