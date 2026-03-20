# Pathly

Pathly is an AI-powered roadmap generator that turns vague ambition into a clear, step-by-step action plan.

Core framing:
People do not fail because they lack ambition. They fail because they do not know what to do next. Pathly turns goals into clear action.

## What this MVP includes

- Startup-style landing page with hero, input, examples, and CTA
- Roadmap generation flow with:
  - goal overview
  - ordered phases
  - skill/topic checklists
  - recommended resources
  - estimated timeline
- Progress tracking with local persistence (`localStorage`)
- Refinement + regenerate controls (`30 minutes/day`, `beginner-friendly`, `free resources`)
- Built-in roadmap chatbot for phase Q&A and contextual resource discovery
- Saved paths dashboard for multiple generated goals
- Dark mode toggle with persisted preference
- Live AI generation via Hack Club AI proxy with local fallback safety
- Typed provider architecture so generation can be swapped easily later

## Tech stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Vitest + Testing Library

## Routes

- `/` Landing page
- `/roadmap` Generated roadmap page (`?goal=<goal>` or `?id=<saved-roadmap-id>`)
- `/dashboard` Saved roadmaps view

## Mock generation behavior

Includes seeded roadmap templates for:

- Become a software engineer
- Learn UI/UX design
- Master SAT math
- Start a small online business

All other goals use a reusable fallback roadmap structure with realistic phases and resources.

## Run locally

1. Install dependencies:
```bash
npm install
```
2. Configure environment:
```bash
cp .env.example .env.local
```
Then add your key in `.env.local`:
```bash
HACKCLUB_API_KEY=your_key_here
```
3. Start dev server:
```bash
npm run dev
```
4. Open [http://localhost:3000](http://localhost:3000)

## Testing and linting

1. Run lint:
```bash
npm run lint
```
2. Run tests:
```bash
npm run test
```

## Project structure

- `src/app` routes and page shells
- `src/components` reusable UI and feature components
- `src/data` mock roadmap templates
- `src/lib/providers` generation provider abstraction
- `src/lib/storage.ts` localStorage helpers (saved paths, progress, theme)
- `src/types/roadmap.ts` shared data contracts

## API setup

Pathly calls Hack Club AI from a server route:

- `POST /api/roadmap`
- Endpoint: `https://ai.hackclub.com/proxy/v1/chat/completions`
- Model: `openai/gpt-oss-120b`

If the API is unavailable or no key is configured, the app automatically falls back to local roadmap generation so the product still works.
