# studeed

**A browser-based GCSE study app.** Practise topics, reveal worked solutions, use flashcards and track progress in this browser.

studeed is a static single-page app. Study progress is saved in the browser. The optional Study Coach uses a same-origin Worker endpoint when the learner chooses to submit a request.

## Features

- Home view with Maths practice, Maths Foundations flashcards and Year 10 exam preparation
- **35 original Higher Tier Maths questions** covering Units U01H–U04H:
  - U01H — rounding and error intervals, estimation, prime-factor HCF/LCM, decimal and fraction calculations, recurring decimals, negative/fractional indices and standard form
  - U02H — triple brackets, quadratic factorisation for a = 1 and a > 1, difference of two squares, algebraic fractions and rearranging formulae where the subject appears twice
  - U03H — simplifying surds, surd arithmetic, expanding surd brackets and rationalising denominators with conjugates
  - U04H — equations with unknowns on both sides, worded equations, inequalities, factorised quadratics and the quadratic formula
- Focused Practice filters for U01H, U02H, U03H and U04H, plus **Mixed Higher Practice**
- Every Maths practice question includes a hint, a step-by-step worked solution and a common-mistake warning
- **16 Maths Foundations flashcards** for the same Higher Tier units, with reveal, review-again and got-it tracking
- Year 10 Exam Prep Maths block mapped to U01H–U04H; the existing English, Combined Science and Christianity RE sections remain available
- Interactive maths keypad, answer choices and worked-answer reveal controls
- Local progress tracking for question totals, completed question IDs, flashcard recall and the exam-prep checklist

The Year 10 exam-preparation page is a starter resource, not a complete or exam-board-verified course. Students should check their teacher's topic list and assessment timetable; the app does not infer the order or content of school exams.

## Technology stack

- **TypeScript** — typed Higher Tier question and flashcard models, unit filters, session state, answer validation and progress logic.
- **JavaScript** — compiled browser output generated from the TypeScript source.
- **HTML5 and CSS3** — semantic page structure, responsive layout, accessible controls and visual presentation.
- **Browser Web Storage API (localStorage)** — question totals, completed question IDs, flashcard recall and exam-prep checklist.
- **DOM and Form APIs** — interactive keypad, answer submission, flashcard reveal and worked-answer interactions.
- **Cloudflare static hosting** — continues to serve the single-page application directly.

Tutoring is an offline-first guided session. Answers, working and confidence flags are saved in the current browser. Fixed-answer Maths checks run locally. The optional Study Coach sends a question and any work the student chooses to submit to the same-origin `/api/tutor` endpoint; the Cloudflare Worker calls Workers AI server-side. studeed does not send answers while the student types or store tutor requests on its own server. The coach is intended for revision, not assignments where a teacher has prohibited AI use.

The browser logic lives in `src/main.ts` and compiles to the committed root-level `main.js`. The Cloudflare Worker entrypoint lives in `src/worker.ts`; Wrangler serves the root-level static app and routes `/api/*` to the Worker. `.assetsignore` prevents source files and configuration from being uploaded as public assets. Cloudflare Workers AI is called only from the Worker, never directly from browser code.

## Run locally

Requires Node.js 22 or newer.

```bash
npm install
npm run typecheck
npm run build
```

Then run `npm run dev` to preview the app and its Worker locally. Run `npm run deploy` to build the browser TypeScript and deploy the Worker.

Progress stays in that browser and does not sync between devices.

## Deployment

**Live site:** [study.fleed.app](https://study.fleed.app/)

The site remains a static single-page application on Cloudflare. TypeScript is compiled to browser-ready `main.js` before release; the generated output is committed at the repository root so the existing static hosting configuration needs no runtime or asset-directory change. DNS and hosting configuration are managed outside this repository.

## Roadmap

- [x] Add Higher Tier Maths Units U01H–U04H with 35 practice questions and 16 flashcards
- [ ] Add more subjects
- [ ] Add topic-level progress and spaced review
- [ ] Explore secure accounts and cross-device progress
- [ ] Review Study Coach availability, feedback and limits against the current Worker implementation

## Privacy

Maths checking and study progress run in the browser. The optional Study Coach is separate: when the learner presses Ask coach, the selected question and any working they choose to submit are sent to the same-origin `/api/tutor` endpoint, and the Worker calls Workers AI server-side. The request is not sent while the learner types. Do not put credentials or provider keys in browser code.

studeed is an independent learning project and is not affiliated with an exam board.

## Interface design

The current ecosystem design reference is `fleed.app`; apply its restraint and visual hierarchy without copying its page structure. Keep the study-specific sage progress cues and existing learning flows. Earlier design exploration remains in [docs/HAMOOD-SIGNATURE-REVIEW-2026-11-29.md](docs/HAMOOD-SIGNATURE-REVIEW-2026-11-29.md).
