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

- **HTML5** — semantic page structure, accessible forms and application shell
- **CSS3** — responsive layout, custom properties, component styling and mobile navigation
- **Vanilla JavaScript (ES2020+)** — question bank, unit filtering, answer validation, hints, worked feedback, flashcard reveal and progress logic
- **Browser Web Storage API (localStorage)** — question totals, completed question IDs, flashcard recall and exam-prep checklist
- **DOM and Form APIs** — interactive keypad, answer submission, accessible controls and reveal interactions
- **Cloudflare static hosting** — serves the single-page application directly

Studeed intentionally remains a dependency-free static single-page app in index.html. It requires no package manager, build step, framework, account or external maths-rendering service. The browser-local workflow remains intact.

## Run locally

No build tools or package installation required.

1. Clone this repository.
2. Open `index.html` in a browser.

Progress stays in that browser and does not sync between devices.

## Deployment

**Live site:** [study.fleed.app](https://study.fleed.app/)

The current site is served as a static single-page application on Cloudflare. It needs no build step: the HTML, CSS and JavaScript are served directly. The custom domain was checked on 29 November 2026 and returned HTTP 200. DNS and hosting configuration are managed outside this repository.

## Roadmap

- [x] Add Higher Tier Maths Units U01H–U04H with 35 practice questions and 16 flashcards
- [ ] Add more subjects
- [ ] Add topic-level progress and spaced review
- [ ] Explore secure accounts and cross-device progress
- [ ] Consider an optional AI tutor through a server-side integration

## Privacy

The current version does not call an AI service and does not need an API key. Progress is stored locally in the browser. Any future server-side or AI features should be opt-in, clearly explained and designed to keep secret keys out of browser code.

studeed is an independent learning project and is not affiliated with an exam board.
