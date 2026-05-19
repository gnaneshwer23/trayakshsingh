<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/880a2501-02a0-490e-8fcb-42a5344009ec

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Hero portrait (`src/assets/images/hero-portrait.jpg`)

- Replace `src/assets/images/hero-portrait.jpg` with your preferred crop. Use **JPEG** for the default import path as committed, or switch to PNG/WebP and update the `./assets/images/hero-portrait.*` import path in `src/App.tsx`.

- Optional alt text override in `.env.local` (shown to assistive tech instead of the default `Portrait` label):

```
VITE_HERO_PORTRAIT_ALT=Portrait
```

## Gallery images (`src/assets/images/gallery/`)

Drop or replace files named `gallery-01.jpg` through `gallery-08.jpg` (JPEG as committed; PNG/WebP works if you keep imports in `src/App.tsx` in sync with extensions). Eight WhatsApp-sourced portraits from Downloads were copied into this folder for the live grid.

**Optional alt overrides** in `.env.local` (assistive tech; defaults are `Gallery photo 1` … `Gallery photo 8`):

```
VITE_GALLERY_ALT_01=
VITE_GALLERY_ALT_02=
VITE_GALLERY_ALT_03=
VITE_GALLERY_ALT_04=
VITE_GALLERY_ALT_05=
VITE_GALLERY_ALT_06=
VITE_GALLERY_ALT_07=
VITE_GALLERY_ALT_08=
```

**Source gap:** One additional JPEG existed locally (`WhatsApp Image 2026-05-17 at 11.06.03 (1).jpeg`) but was not added so the grid stays at eight tiles; copy it over an existing slot or add a ninth tile in code if you want every variant included.

**Workspace caches:** No JPEG/PNG attachments were found under this Cursor project’s `.cursor` tree; images were resolved from `~/Downloads`.

The site exposes `#gallery` in the primary nav with a responsive grid (1 / 2 / 3 columns), lazy-loaded thumbnails, and a light fullscreen viewer on click.
