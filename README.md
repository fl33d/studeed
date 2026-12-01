# studeed

**A lightweight, browser-based learning platform for students.** Practise topics at your own pace, get hints and worked explanations, and keep track of progress locally.

studeed is currently a static, single-page application. It is designed to run directly in a browser without a build step, account or external AI service.

## Features

- Responsive dashboard with Maths practice, Maths Foundations flashcards and Year 10 exam preparation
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

Tutoring combines an offline-first guided Maths session with an optional on-demand tutor. Answers, working and confidence flags are saved in the current browser. Fixed-answer Maths checks run locally. A tutor request sends only the question and any work the student chooses to submit to the same-origin `/api/tutor` endpoint; the Cloudflare Worker calls Workers AI server-side. Studeed does not send answers while the student types or store tutor requests on its own server. The coach is intended for revision, not assignments where a teacher has prohibited AI use.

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
- [ ] Consider an optional AI tutor through a server-side integration

## Privacy

The current version does not call an AI service and does not need an API key. Progress is stored locally in the browser. Any future server-side or AI features should be opt-in, clearly explained and designed to keep secret keys out of browser code.

studeed is an independent learning project and is not affiliated with an exam board.

## Interface design

The **Study atelier** direction and its alternatives are recorded in [docs/HAMOOD-SIGNATURE-REVIEW-2026-11-29.md](docs/HAMOOD-SIGNATURE-REVIEW-2026-11-29.md). The refinement keeps the existing study flows, local progress keys, and optional server-side tutoring boundary.
