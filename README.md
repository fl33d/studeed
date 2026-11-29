# studeed

**A lightweight, browser-based learning platform for students.** Practise topics at your own pace, get hints and worked explanations, and keep track of progress locally.

studeed is currently a static, single-page application. It is designed to run directly in a browser without a build step, account or external AI service.

## Features

- Responsive dashboard and simple subject navigation
- Starter maths question bank covering index laws, standard form, expanding, factorising, linear equations, percentages and quadratics
- Randomised practice sessions
- Hints and worked explanations after answers
- Progress saved in the current browser using local storage

## Languages and technologies

- **HTML** — page structure and application shell
- **CSS** — layout, responsive styling and visual presentation
- **JavaScript** — question flow, interactions, randomisation and local progress

The current implementation keeps the HTML, CSS and JavaScript together in `index.html`; they are listed separately here to make the stack clear.

## Run locally

No build tools or package installation required.

1. Clone this repository.
2. Open `index.html` in a browser.

Progress stays in that browser and does not sync between devices.

## Deployment

**Live site:** [study.fleed.app](https://study.fleed.app/)

The current site is served as a static single-page application on Cloudflare. It needs no build step: the HTML, CSS and JavaScript are served directly. The custom domain was checked on 29 November 2026 and returned HTTP 200. DNS and hosting configuration are managed outside this repository.

## Roadmap

- [ ] Expand the question bank and verify topic coverage
- [ ] Add more subjects
- [ ] Add topic-level progress and spaced review
- [ ] Explore secure accounts and cross-device progress
- [ ] Consider an optional AI tutor through a server-side integration

## Privacy

The current version does not call an AI service and does not need an API key. Progress is stored locally in the browser. Any future server-side or AI features should be opt-in, clearly explained and designed to keep secret keys out of browser code.

studeed is an independent learning project and is not affiliated with an exam board.
