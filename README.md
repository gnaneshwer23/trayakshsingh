# Trayaksh Singh — portfolio site

Public-facing landing page and enquiry flow for **Trayaksh Singh**, a London-based baby model portfolio. The UI is a single-page marketing layout: hero, about, skills, project placeholders, profile vitals, and a contact form that POSTs to the local Express API.

The repository began from an AI Studio / Gemini-capable React template; optional Gemini usage remains available via `@google/genai` when you configure `GEMINI_API_KEY`.

## Stack

- **React 19** + **TypeScript**
- **Vite 6** (build) + **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Express** dev server (`server.ts`) with Vite middleware in development
- **Motion** (`motion/react`) with `useReducedMotion` for progressive enhancement
- **Lucide React** for SVG icons (no emoji icons)

Hero imagery is **CSS-only** (gradients, grain, monogram) — no bundled JPEGs per production preference.

## Prerequisites

- Node.js 18+ recommended

## Run locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Optional — Gemini features: copy `.env.example` to `.env.local` and set `GEMINI_API_KEY`.

3. Start the dev server:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000). The Express app serves Vite in middleware mode and exposes `POST /api/enquiry` for the contact form.

## Build for production

```bash
npm run build
npm run start
```

## Assets

Session photography can be shared separately with producers on request; the shipped hero column stays typography- and gradient-led.

## Related links

- AI Studio app (if applicable): https://ai.studio/apps/880a2501-02a0-490e-8fcb-42a5344009ec
