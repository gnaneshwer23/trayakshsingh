# TRAYAKSH: The First Year (source)

Edited manuscript (`src/*.md`) and the build script that typesets the three books and the Complete Edition
in A4 and US Letter. Needs Python 3, `markdown` and `weasyprint`, plus the Crimson Text and Source Sans 3 fonts.

    python3 build.py              # all books
    python3 build.py before-him   # one book

Output goes to `out/`. Copy the PDFs into `private/printables/fy-*/` to update what buyers download.
