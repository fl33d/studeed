# Studeed

An adaptive learning platform for GCSE students. Learn at your own pace, practise with personalised questions, and track your progress.

## Current build

The first version is a lightweight, static revision app:

- A responsive dashboard with a lowercase Studeed identity
- A starter GCSE maths question bank covering index laws, standard form, expanding, factorising, linear equations, percentages and quadratics
- Hints and worked explanations after each answer
- Randomised practice sessions
- Local progress tracking in the browser

## Run locally

No build tools or package installation required.

1. Clone this repository.
2. Open `index.html` in a browser.

Progress is stored in that browser using local storage. It does not sync between devices yet.

## Deploy with Cloudflare Pages

This repository is ready for a static Pages deployment:

1. In Cloudflare, open **Workers & Pages** and create a Pages project.
2. Connect the `fl33d/studeed` GitHub repository.
3. Use the `main` branch.
4. Leave the build command empty.
5. Set the build output directory to `/`.
6. Deploy, then add `study.fleed.online` under the Pages project's **Custom domains** once the `fleed.online` zone is active in the same Cloudflare account.

No deployment or DNS changes have been made by this repository setup.

## Roadmap

- [ ] Expand the question bank and verify topic coverage against the relevant GCSE specifications
- [ ] Add English, biology, chemistry and other subjects
- [ ] Add topic-level mastery and spaced review
- [ ] Add accounts and secure cross-device progress storage
- [ ] Add an optional AI tutor through a server-side API integration
- [ ] Add scheduled question sets and teacher/parent-friendly progress summaries

## AI and privacy

The current version does not call an AI service and does not need an API key. The AI tutor will require a separately configured model provider and a server-side endpoint; secret keys must never be exposed in browser code. Model usage may incur costs, so any integration should have explicit limits and a free-first approach.

Studeed is an independent learning project and is not affiliated with an exam board.
