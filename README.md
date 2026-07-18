# Fomi — AI Content Studio (Task A)

Production-quality frontend implementation of the **Fomi** AI content generation workspace. Built as a responsive Next.js app with mock generation APIs, polished interactions, and accessibility baked in.

## Stack

- **Next.js 16** (App Router)
- **JavaScript**
- **Tailwind CSS v4** + **CSS Modules**
- **lucide-react** icons
- Mock API routes (`/api/generate`, `/api/history`)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm start
```

## Project structure

```
src/
  app/                 # App Router pages + API routes
  components/
    layout/            # Navbar, HistoryStrip
    controls/          # ControlPanel (prompt, settings, accordions)
    results/           # Results workspace grid
  data/                # Mock data + JSON
  hooks/               # useGenerate
```

## Features

- Image / Video mode toggle
- Prompt-driven generation via mocked API (realistic latency + loading skeletons)
- History strip with horizontal scroll
- Aspect ratio, model, count, advanced settings & styles
- Dark mode toggle
- Responsive layout for mobile → large desktop
- `next/image`, keyboard shortcut (`Ctrl/⌘ + Enter`), focus states, alt text

## Deploy on Vercel

1. Push this folder to a GitHub repository
2. Import the repo in [Vercel](https://vercel.com/new)
3. Framework preset: **Next.js** (auto-detected)
4. Deploy

Or with the CLI:

```bash
npx vercel
```

## Design notes

Palette and layout follow the provided mockup (`#F9F7F5` background, `#F2EAE5` panel, `#E59882` accent) with minor interaction polish (hover lifts, accordion motion, progress feedback).
