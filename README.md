# CAT4 Level C Practice

A local web app for practising the CAT4 (Cognitive Abilities Test) Level C, aimed at ages 8–9.

## Subtests included

- **Verbal Classification** (Verbal Reasoning)
- **Verbal Analogies** (Verbal Reasoning)
- **Number Analogies** (Quantitative Reasoning)
- **Number Series** (Quantitative Reasoning)

Each subtest has a bank of 20 questions; a practice session randomly picks 5, 10, or 20.

Figure-based subtests (Figure Classification, Figure Matrices, Figure Analysis, Figure Recognition) are planned next — they need SVG shape graphics, so they're staged for a follow-up.

## Features

- Timed mode (45 seconds per question) or untimed practice
- Random question selection each run
- Per-session score + time
- Answer review showing wrong answers and the correct choice
- Local score history (stored in the browser only — nothing leaves the device)

## Running it

```bash
npm install
npm run dev
```

The app opens at http://localhost:5173.

## Production build

```bash
npm run build
npm run preview
```
