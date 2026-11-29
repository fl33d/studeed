# studeed

**A lightweight, browser-based learning platform for students.** Practise topics at your own pace, get hints and worked explanations, and keep track of progress locally.

studeed is currently a static, single-page application. It is designed to run directly in a browser without a build step, account or external AI service.

## Features

- Responsive dashboard with subject navigation, maths practice and flashcards
- Starter maths question bank covering index laws, standard form, expanding, factorising, linear equations, percentages and quadratics
- Year 10 exam-preparation workspace for Maths, English, Combined Science and Christianity RE
- Original mixed Maths questions with worked solutions, plus short Biology, Chemistry, Physics, English and Christianity recall practice
- A revision-block checklist saved locally in the current browser
- Randomised maths practice sessions, hints and worked explanations
- Progress saved in the current browser using local storage

The Year 10 exam-preparation page is a starter resource, not a complete or exam-board-verified course. Students should check their teacher's topic list and assessment timetable; the app does not infer the order or content of school exams.

## Languages and technologies

- **HTML** — page structure and application shell
- **CSS** — layout, responsive styling and visual presentation
- **TypeScript** — typed question banks, flashcards, progress state and application logic
- **JavaScript** — compiled browser output from the TypeScript source

The application logic is maintained in `src/app.ts` and compiled to `app.js`. The HTML and CSS remain in `index.html`.

## Run locally

Requires Node.js and npm to compile the TypeScript source into the browser asset.

```bash
npm install
npm run build
```

Then open `index.html` in a browser or serve the repository root with a static file server. The application source lives in `src/app.ts`; the generated `app.js` is committed so static hosting can continue serving the site without running a build at request time. Run `npm run typecheck` before committing changes.

Progress stays in that browser and does not sync between devices.

## Deployment

**Live site:** [study.fleed.app](https://study.fleed.app/)

The current site is served as a static single-page application on Cloudflare. Its committed HTML, CSS and compiled JavaScript are served directly; the TypeScript build is only needed when changing the application source. The custom domain was checked on 29 November 2026 and returned HTTP 200. DNS and hosting configuration are managed outside this repository.

## Roadmap

- [ ] Expand the question bank and verify topic coverage
- [ ] Add more subjects
- [ ] Add topic-level progress and spaced review
- [ ] Explore secure accounts and cross-device progress
- [ ] Consider an optional AI tutor through a server-side integration

## Privacy

The current version does not call an AI service and does not need an API key. Progress is stored locally in the browser. Any future server-side or AI features should be opt-in, clearly explained and designed to keep secret keys out of browser code.

studeed is an independent learning project and is not affiliated with an exam board.
